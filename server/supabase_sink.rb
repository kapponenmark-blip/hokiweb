# Sends collected data to Supabase (table kv), trimmed to the fields the site uses.
# Enabled when SUPABASE_URL and SUPABASE_SECRET_KEY are set (secret key: never in the browser).
require "net/http"
require "uri"
require "json"
require "digest"

class SupabaseSink
  def initialize(url, key)
    @uri = URI(url.sub(%r{/+\z}, "") + "/rest/v1/kv")
    @key = key
    @sent = {}           # key -> digest of last sent payload
    @queue = Queue.new
    @worker = Thread.new { loop { k, p = @queue.pop; send_now(k, p) } }
  end

  def push(key, payload)
    trimmed = Trim.call(key, payload) or return
    digest = Digest::SHA1.hexdigest(JSON.generate(trimmed))
    return if @sent[key] == digest
    @sent[key] = digest
    @queue << [key, trimmed]
  end

  # Wait until everything queued is sent (used by the one-shot GitHub run).
  def flush(timeout = 120)
    deadline = Time.now + timeout
    sleep 0.2 while !@queue.empty? && Time.now < deadline
    sleep 1
  end

  # Keys already stored in Supabase that start with prefix (e.g. "GetGameReport-").
  def existing(prefix)
    u = @uri.dup
    u.query = URI.encode_www_form("select" => "key", "key" => "like.#{prefix}*")
    res = request(Net::HTTP::Get.new(u))
    res.is_a?(Net::HTTPSuccess) ? JSON.parse(res.body).map { |r| r["key"] } : []
  rescue StandardError
    []
  end

  private

  def send_now(key, payload)
    u = @uri.dup
    u.query = "on_conflict=key"
    req = Net::HTTP::Post.new(u)
    req["Content-Type"] = "application/json"
    req["Prefer"] = "resolution=merge-duplicates,return=minimal"
    req.body = JSON.generate([{ "key" => key, "payload" => payload, "updated_at" => Time.now.utc.iso8601 }])
    res = request(req)
    unless res.is_a?(Net::HTTPSuccess)
      @sent.delete(key)
      log "supabase #{key}: HTTP #{res.code} #{res.body.to_s[0, 160]}"
    end
  rescue StandardError => e
    @sent.delete(key)
    log "supabase #{key}: #{e.message}"
  end

  def request(req)
    req["apikey"] = @key
    req["Authorization"] = "Bearer #{@key}" unless @key.start_with?("sb_")
    Net::HTTP.start(@uri.host, @uri.port, use_ssl: true, open_timeout: 10, read_timeout: 30) { |h| h.request(req) }
  end
end

# Keep only what the site reads: smaller database, less traffic.
module Trim
  module_function

  def pick(h, keys) h.is_a?(Hash) ? keys.each_with_object({}) { |k, o| o[k] = h[k] if h.key?(k) } : nil end
  def player(p) pick(p, %w[playerJerseyNr playerFirstname playerLastname]) end
  def ok(data) { "statusId" => 1, "statusMsg" => "Ok", "data" => data } end

  SCHED = %w[id divisionId scheduledTime homeTeamId homeTeamLongName awayTeamId awayTeamLongName homeTeamScore awayTeamScore gameStatus
             isOvertime isShootOut periodResults1 periodResults2 periodResults3 periodResultsOT liveTime liveTimeGamePhase labels].freeze

  def call(key, payload)
    return nil unless payload.is_a?(Hash) && payload["statusId"].to_i > 0
    d = payload["data"] || {}
    case key
    when /\ASchedule-/
      ok("rows" => Array(d["rows"]).map { |g| pick(g, SCHED).merge("scheduledDate" => { "value" => g.dig("scheduledDate", "value") }, "location" => { "longname" => g.dig("location", "longname") }) })
    when /\AStandings-/
      ok("rows" => Array(d["rows"]).map { |r| pick(r, %w[id tableRank teamLongname gamesPlayed gamesWon gamesWonInOt gamesLostInOt gamesLost goalsFor goalsAgainst goalDifference points]) })
    when /\ALeaderFieldPlayers-/
      ok("rows" => Array(d["rows"]).first(40).map { |r| pick(r, %w[id teamId playerJerseyNr playerFirstname playerLastname teamShortname position gamesPlayed goals assists points plusMinus penaltyMinutes]) })
    when /\ALeaderGoalkeepers-/
      ok("rows" => Array(d["rows"]).first(20).map { |r| pick(r, %w[id teamId playerJerseyNr playerFirstname playerLastname teamShortname gamesPlayed shotsAgainst goalsAgainst goalsAgainstAverage savePercentage shutOuts]) })
    when /\AGetGameReport-/
      gd = d["gameData"] || {}
      goal = ->(x) { pick(x, %w[gameTimeFormatted gameTimePeriod newScore gameStrength isEmptyNet isPenaltyShot]).merge("scoredBy" => player(x["scoredBy"]), "assistBy" => player(x["assistBy"]), "assist2By" => player(x["assist2By"])) }
      pen = ->(x) { pick(x, %w[gameTimeFormatted gameTimePeriod offence penaltyLength]).merge("offender" => player(x["offender"])) }
      fp = ->(x) { pick(x, %w[id playerJerseyNr playerFirstname playerLastname position lineupLine goals assists penaltyMinutes]) }
      gk = ->(x) { pick(x, %w[id playerJerseyNr playerFirstname playerLastname position shotsAgainst saves savePercentage]) }
      ts = ->(x) { pick(x || {}, %w[shotsOnGoal penaltyMinutes powerplayGoals powerplayOpportunities]) }
      ok("gameData" => pick(gd, %w[id homeTeamLongname awayTeamLongname homeTeamScore awayTeamScore gameStatus]).merge("location" => { "longname" => gd.dig("location", "longname") }),
         "homeGoals" => Array(d["homeGoals"]).map(&goal), "awayGoals" => Array(d["awayGoals"]).map(&goal),
         "homePenalties" => Array(d["homePenalties"]).map(&pen), "awayPenalties" => Array(d["awayPenalties"]).map(&pen),
         "homeFieldPlayers" => Array(d["homeFieldPlayers"]).map(&fp), "awayFieldPlayers" => Array(d["awayFieldPlayers"]).map(&fp),
         "homeGoalKeepers" => Array(d["homeGoalKeepers"]).map(&gk), "awayGoalKeepers" => Array(d["awayGoalKeepers"]).map(&gk),
         "homeTeamStats" => ts.(d["homeTeamStats"]), "awayTeamStats" => ts.(d["awayTeamStats"]))
    when /\AGetTeamDetails-/
      ok("teamData" => pick(d["teamData"], %w[id teamLongname]),
         "teamRoster" => Array(d["teamRoster"]).map { |p| pick(p, %w[id playerJerseyNr playerFirstname playerLastname position nation]).merge("birthdate" => { "value" => p.dig("birthdate", "value").to_s[0, 4] }) },
         "playerStats" => Array(d["playerStats"]).map { |r| pick(r, %w[id playerJerseyNr playerFirstname playerLastname gamesPlayed goals assists points plusMinus penaltyMinutes powerplayGoals shorthandedGoals gameWinningGoals]) },
         "goalkeeperStats" => Array(d["goalkeeperStats"]).map { |r| pick(r, %w[id playerJerseyNr playerFirstname playerLastname gamesPlayed shotsAgainst goalsAgainst savePercentage goalsAgainstAverage]) },
         "games" => Array(d["games"]).map { |g| pick(g, %w[id isHomeGame opponentTeamLongname scheduledTime status score gameVictoryState isOvertime isShootout]).merge("scheduledDate" => { "value" => g.dig("scheduledDate", "value") }) })
    end
  end
end
