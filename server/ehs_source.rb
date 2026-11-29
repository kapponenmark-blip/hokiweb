# Source "ehs": reads the public pages of ehs.eestihoki.ee in headless Chrome,
# like a visitor, and stores the data those pages load. For personal use:
# keep the site behind SITE_PASSWORD and the intervals modest.
require_relative "chrome"

class EhsSource
  NAME = "ehs"
  DATA_RE = %r{api\.hockeydata\.net/data(?:_af)?/[^/]+/(\w+)}

  def initialize(conf)
    @conf = conf
    @base = conf["base"]
    @aliases = conf["aliases"] || {}
    @mx = Mutex.new
    @chrome = nil
    @last_load = Time.at(0)
  end

  # On-demand request from the API (game sheet opened, or data not collected yet).
  def fetch(svc, params)
    div = params["divisionId"].to_s
    if svc == "GetTeamDetails"
      load_page(format(@conf["team"], params["teamId"], div))
      rec = STORE.get("GetTeamDetails-#{div}-#{params['teamId']}")
      return rec ? rec["payload"] : { "statusId" => -8, "statusMsg" => "No data", "data" => nil }
    end
    if svc == "GetGameReport"
      load_page(format(@conf["report"], params["gameId"], div))
    else
      load_page(@conf["pages"][div] || "/")
    end
    rec = STORE.get(svc == "GetGameReport" ? "GetGameReport-#{params['gameId']}" : "#{svc}-#{div}")
    rec ? rec["payload"] : { "statusId" => -8, "statusMsg" => "No data", "data" => nil }
  end

  # Collector loop: live game pages often, league pages now and then.
  def run
    last_tables = Time.at(0)
    last_idle = Time.at(0)
    finished = {}
    first = true
    loop do
      live = []
      begin
        live = live_games
        if live.any?
          live.first(4).each { |g| load_page(format(@conf["report"], g["id"], g["divisionId"])) }
          live = live_games # statuses refreshed by the report pages
        elsif Time.now - last_idle >= IV["idle"]
          load_page("/")
          last_idle = Time.now
        end
        ended = all_games.select { |g| g["gameStatus"].to_i == 4 && !finished[g["id"]] }
        ended.each { |g| finished[g["id"]] = true }
        if Time.now - last_tables >= IV["tables"] || (!first && ended.any?)
          @conf["pages"].values.uniq.each { |p| load_page(p) unless p == "/" && Time.now - last_idle < 15 }
          last_tables = Time.now
          all_games.each { |g| finished[g["id"]] = true if g["gameStatus"].to_i == 4 } # do not re-trigger on games just loaded
        end
        first = false
        prefetch(4, 2, ended) if defined?(SINK) && SINK && live.empty?
        STATE["lastUpdate"] = Time.now.iso8601
        log "collected (ehs)#{live.any? ? " — #{live.size} live" : ''}"
      rescue StandardError => e
        STATE["lastError"] = "#{Time.now.strftime('%T')} #{e.message}"
        log "ehs: #{e.message}"
        restart_chrome
      end
      sleep(live.any? ? (@conf["liveInterval"] || 45) : 30)
    end
  end

  # One pass for the scheduled GitHub run: league pages, live games, some backfill.
  def run_once
    @conf["pages"].values.uniq.each { |p| load_page(p) }
    live_games.first(6).each { |g| load_page(format(@conf["report"], g["id"], g["divisionId"])) }
    prefetch((ENV["BACKFILL"] || 15).to_i, (ENV["TEAMS"] || 8).to_i, [])
  ensure
    restart_chrome
  end

  # Static site has no server to load things on click: fetch game sheets of
  # finished games and team pages in advance, a few per pass.
  def prefetch(max_reports, max_teams, ended)
    return unless SINK # backfill only makes sense when sending to Supabase
    @have ||= SINK.existing("GetGameReport-").map { |k| k.sub("GetGameReport-", "") }.to_h { |id| [id, true] }
    @team_at ||= {}
    todo = ended.map { |g| g["id"] } # just finished: fetch the final sheet
    todo += all_games.select { |g| g["gameStatus"].to_i == 4 && !@have[g["id"]] }.sort_by { |g| -dkey(g) }.map { |g| g["id"] }
    todo.uniq.first(max_reports).each do |id|
      g = all_games.find { |x| x["id"] == id } or next
      load_page(format(@conf["report"], id, g["divisionId"]))
      @have[id] = true
    end
    teams = LEAGUES.flat_map { |d| rows(STORE.get("Standings-#{d}")&.fetch("payload", nil)).map { |r| [d, r["id"]] } }
    teams.select { |d, t| Time.now - (@team_at["#{d}-#{t}"] || Time.at(0)) > 6 * 3600 }.first(max_teams).each do |d, t|
      load_page(format(@conf["team"], t, d))
      @team_at["#{d}-#{t}"] = Time.now
    end
  rescue StandardError => ex
    log "prefetch: #{ex.message}"
  end

  private

  def dkey(g) d, m, y = g.dig("scheduledDate", "value").to_s.split("."); "#{y}#{m}#{d}".to_i end

  def all_games
    LEAGUES.flat_map { |d| rows(STORE.get("Schedule-#{d}")&.fetch("payload", nil)).map { |g| g.merge("divisionId" => g["divisionId"] || d) } }
  end

  def live_games() all_games.select { |g| live?(g) } end

  def load_page(path)
    @mx.synchronize do
      gap = 2 - (Time.now - @last_load) # be gentle: at least 2 s between page loads
      sleep(gap) if gap > 0
      @chrome ||= Chrome.new.start
      res = @chrome.capture(@base + path, DATA_RE)
      @last_load = Time.now
      n = res.count { |r| store_response(r) }
      log "ehs page #{path}: #{n} data blocks"
      n
    end
  rescue StandardError
    restart_chrome
    raise
  end

  def restart_chrome
    @chrome&.stop
  rescue StandardError
    nil
  ensure
    @chrome = nil
  end

  def store_response(r)
    u = URI(r["url"])
    svc = u.path.split("/").last
    q = URI.decode_www_form(u.query.to_s).to_h
    payload = JSON.parse(r["body"].sub(/\A[^({]*\(/, "").sub(/\);?\s*\z/, ""))
    return false unless payload["statusId"].to_i > 0
    if svc == "GetTeamDetails"
      d, tm = (@aliases[q["divisionId"].to_s] || q["divisionId"]).to_i, q["teamId"].to_s
      STORE.put("GetTeamDetails-#{d}-#{tm}", payload) if LEAGUES.include?(d) && tm =~ /\A\d{1,10}\z/
      return true
    end
    if svc == "GetGameReport"
      STORE.put("GetGameReport-#{q['gameId']}", payload) if q["gameId"].to_s =~ /\A[\w-]{1,64}\z/
      return true
    end
    div = q["divisionId"].to_s
    if svc == "Schedule" && div == "eesti"
      # one list with every federation game: split it per league
      by = rows(payload).group_by { |g| g["divisionId"].to_i }
      by.each { |d, list| STORE.put("Schedule-#{d}", payload.merge("data" => payload["data"].merge("rows" => list))) if LEAGUES.include?(d) && !full_schedule_fresh?(d) }
      return true
    end
    d = (@aliases[div] || div).to_i
    return false unless LEAGUES.include?(d) && %w[Schedule Standings LeaderFieldPlayers LeaderGoalkeepers].include?(svc)
    STORE.put("#{svc}-#{d}", payload)
    true
  rescue JSON::ParserError
    false
  end

  # A league's own schedule (with scorers) was stored in the last few seconds: keep it.
  def full_schedule_fresh?(d)
    rec = STORE.get("Schedule-#{d}")
    rec && Time.now.to_i - rec["at"] < 3
  end
end
