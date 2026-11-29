# Eesti hoki live — server.
# Collects data from a source into its own store (JSON files) on a schedule
# and serves the site plus a small read-only API from that store.
#
#   SOURCE=demo        ruby server/server.rb      # snapshot data, no key needed
#   SOURCE=hockeydata HD_API_KEY=... HD_REFERER=your-domain.ee ruby server/server.rb
#
# Env: PORT (8080), DATA_DIR (./data), SOURCE (demo), HD_API_KEY, HD_REFERER, HD_API_BASE
ENV["TZ"] ||= "Europe/Tallinn"
Encoding.default_external = Encoding::UTF_8
Encoding.default_internal = Encoding::UTF_8
require "json"
require "net/http"
require "uri"
require "fileutils"
require "time"

ROOT = File.expand_path("..", __dir__)
CONF = JSON.parse(File.read(File.join(__dir__, "config.json")))
LEAGUES = CONF["leagues"].map { |l| l["id"].to_i } # leagues from config (collected)
MANUAL_LEAGUES = CONF["leagues"].select { |l| l["source"] == "manual" }.map { |l| l["id"].to_i }
COLLECT_LEAGUES = LEAGUES - MANUAL_LEAGUES
POINTS = { "win" => 2, "otWin" => 2, "otLoss" => 1, "loss" => 0 }.merge(CONF["points"] || {})
IV = CONF["intervals"]
BASE_DATA = ENV["DATA_DIR"] || File.join(ROOT, "data")
# each source keeps its own copy; own protocols (manual.json) are shared
DATA_DIR = File.join(BASE_DATA, (ENV["SOURCE"] || "demo").gsub(/[^a-z]/, ""))
SITE_DIR = File.join(ROOT, "site")
FileUtils.mkdir_p(DATA_DIR)
FileUtils.mkdir_p(BASE_DATA)
$stdout.sync = true
def log(msg) puts "[#{Time.now.strftime('%F %T')}] #{msg}" end

# ---------- sources ----------
class DemoSource
  NAME = "demo"
  def fetch(svc, params)
    file = svc == "GetGameReport" ? "GetGameReport.json" : svc == "GetTeamDetails" ? "GetTeamDetails-#{params['teamId']}.json" : "#{svc}-#{params['divisionId']}.json"
    path = File.join(__dir__, "demo", file)
    return JSON.parse(File.read(path)) if File.exist?(path)
    { "statusId" => -8, "statusMsg" => "No data", "data" => nil }
  end
end

# Official hockeydata API. Needs a key issued for your own domain (HD_REFERER).
class HockeydataSource
  NAME = "hockeydata"
  def initialize
    @key = ENV["HD_API_KEY"].to_s
    @referer = ENV["HD_REFERER"].to_s
    @base = ENV["HD_API_BASE"] || "https://api.hockeydata.net/data/ebel/"
    abort("SOURCE=hockeydata needs HD_API_KEY and HD_REFERER") if @key.empty? || @referer.empty?
  end
  def fetch(svc, params)
    uri = URI(@base + svc)
    uri.query = URI.encode_www_form({ "apiKey" => @key, "lang" => "en", "referer" => @referer }.merge(params))
    res = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 10, read_timeout: 20) do |h|
      h.get(uri.request_uri, "Referer" => "https://#{@referer}/", "User-Agent" => "eesti-hoki-live/1.0")
    end
    raise "HTTP #{res.code}" unless res.is_a?(Net::HTTPSuccess)
    JSON.parse(res.body.sub(/\A[^({]*\(/, "").sub(/\);?\s*\z/, ""))
  end
end

# ---------- store: memory + JSON files, survives restarts ----------
class Store
  def initialize(dir)
    @dir, @m, @mx = dir, {}, Mutex.new
    Dir[File.join(dir, "*.json")].each do |f|
      begin
        @m[File.basename(f, ".json")] = JSON.parse(File.read(f))
      rescue StandardError
        nil
      end
    end
  end
  def get(key) @mx.synchronize { @m[key] } end
  def put(key, payload)
    rec = { "at" => Time.now.to_i, "payload" => payload }
    @mx.synchronize do
      @m[key] = rec
      tmp = File.join(@dir, ".#{key}.tmp")
      File.write(tmp, JSON.generate(rec))
      File.rename(tmp, File.join(@dir, "#{key}.json"))
    end
    SINK.push(key, payload) if defined?(SINK) && SINK
    rec
  end
end
STORE = Store.new(DATA_DIR)
require_relative "manual"
MANUAL = Manual.new(BASE_DATA)
# Config leagues plus tournaments created in the secretary panel.
def all_leagues() CONF["leagues"] + MANUAL.tournaments end
def league?(div) LEAGUES.include?(div) || MANUAL.tournament?(div) end
def manual_league?(div) MANUAL_LEAGUES.include?(div) || MANUAL.tournament?(div) end
STATE = { "lastUpdate" => nil, "lastError" => nil }

def today_str() Time.now.strftime("%d.%m.%Y") end
def live?(g)
  Array(g["labels"]).include?("LIVE") || (g["gameStatus"].to_i > 0 && g["gameStatus"].to_i != 4 && g.dig("scheduledDate", "value") == today_str)
end
def rows(payload) (payload && payload["data"] && payload["data"]["rows"]) || [] end

require_relative "ehs_source"
require_relative "supabase_sink"
# Send collected data to Supabase when configured (site on GitHub Pages reads it from there).
SINK = ENV["SUPABASE_URL"].to_s.empty? || ENV["SUPABASE_SECRET_KEY"].to_s.empty? ? nil : SupabaseSink.new(ENV["SUPABASE_URL"], ENV["SUPABASE_SECRET_KEY"])
SOURCE = case ENV["SOURCE"] || "demo"
         when "hockeydata" then HockeydataSource.new
         when "ehs" then EhsSource.new(CONF["ehs"])
         else DemoSource.new
         end

# Fetch from source and store; keep the last good copy if the source fails.
def collect(svc, params, key)
  payload = SOURCE.fetch(svc, params)
  if payload["statusId"].to_i > 0
    STORE.put(key, payload)
  elsif payload["statusId"].to_i == -8 # source says "no data" for this division
    STORE.put(key, { "statusId" => 1, "statusMsg" => "Ok", "data" => { "rows" => [] } })
  else
    raise "#{svc} #{params}: #{payload['statusMsg']}"
  end
rescue StandardError => e
  STATE["lastError"] = "#{Time.now.strftime('%T')} #{e.message}"
  log "error: #{e.message}"
  nil
end

# ---------- collector ----------
def run_collector
  last_tables = 0
  finished_seen = {}
  loop do
    begin
      any_live = false
      need_tables = Time.now.to_i - last_tables >= IV["tables"]
      COLLECT_LEAGUES.each do |d|
        rec = collect("Schedule", { "divisionId" => d }, "Schedule-#{d}") || STORE.get("Schedule-#{d}")
        rows(rec && rec["payload"]).each do |g|
          if live?(g)
            any_live = true
            collect("GetGameReport", { "divisionId" => d, "gameId" => g["id"] }, "GetGameReport-#{g['id']}")
          elsif g["gameStatus"].to_i == 4 && !finished_seen[g["id"]]
            need_tables = true if last_tables > 0 # a game just ended: refresh tables now
            finished_seen[g["id"]] = true
          end
        end
      end
      if need_tables
        COLLECT_LEAGUES.each do |d|
          %w[Standings LeaderFieldPlayers LeaderGoalkeepers].each { |svc| collect(svc, { "divisionId" => d }, "#{svc}-#{d}") }
        end
        last_tables = Time.now.to_i
      end
      STATE["lastUpdate"] = Time.now.iso8601
      log "collected (#{SOURCE.class::NAME})#{any_live ? ' — live games' : ''}"
    rescue StandardError => e
      STATE["lastError"] = e.message
      log "collector: #{e.message}"
    end
    sleep(any_live ? IV["live"] : IV["idle"])
  end
end

# One collection pass and exit (GitHub Actions): COLLECT_ONCE=1
if ENV["COLLECT_ONCE"] == "1"
  abort "COLLECT_ONCE needs SOURCE=ehs" unless SOURCE.respond_to?(:run_once)
  log "one pass, sending to Supabase: #{SINK ? 'yes' : 'no'}"
  SOURCE.run_once
  SINK&.flush
  log "done"
  exit 0
end

# ---------- HTTP ----------
# WEBrick is needed only for the web server (not part of Ruby 3+, so not loaded for COLLECT_ONCE).
require "webrick"
SERVICES = %w[Schedule Standings LeaderFieldPlayers LeaderGoalkeepers GetGameReport GetTeamDetails].freeze

# Team page: roster, player stats, games. Cached for an hour.
def team_details(div, team)
  key = "GetTeamDetails-#{div}-#{team}"
  rec = STORE.get(key)
  rec = collect("GetTeamDetails", { "divisionId" => div, "teamId" => team }, key) || rec if rec.nil? || Time.now.to_i - rec["at"] > 3600
  rec
end

def json(res, code, obj)
  res.status = code
  res["Content-Type"] = "application/json; charset=utf-8"
  res["Cache-Control"] = "no-store"
  res.body = JSON.generate(obj)
end

def report(div, id)
  key = "GetGameReport-#{id}"
  rec = STORE.get(key)
  sched = rows(STORE.get("Schedule-#{div}")&.fetch("payload", nil)).find { |g| g["id"].to_s == id }
  ttl = if sched.nil? then 120
        elsif live?(sched) then IV["reportLive"]
        elsif sched["gameStatus"].to_i == 4 then 6 * 3600
        else 300
        end
  rec = collect("GetGameReport", { "divisionId" => div, "gameId" => id }, key) || rec if rec.nil? || Time.now.to_i - rec["at"] > ttl
  rec
end

# Password for the whole site (personal use). Any user name, this password.
SITE_PASSWORD = ENV["SITE_PASSWORD"].to_s
# Secretary panel (/admin). Disabled while empty.
SECRETARY_PASSWORD = ENV["SECRETARY_PASSWORD"].to_s
require_relative "auth"
log "WARNING: SOURCE=ehs without SITE_PASSWORD - keep this site private" if SOURCE.is_a?(EhsSource) && SITE_PASSWORD.empty?

server = WEBrick::HTTPServer.new(Port: (ENV["PORT"] || 8080).to_i, BindAddress: "0.0.0.0", DocumentRoot: SITE_DIR,
                                 AccessLog: [], Logger: WEBrick::Log.new($stderr, WEBrick::Log::WARN),
                                 RequestCallback: ->(req, res) { Auth.guard(req, res) })
Auth.mount(server)
server.mount_proc("/favicon.ico") { |_req, res| res.status = 204 }

server.mount_proc("/api/status") do |_req, res|
  json(res, 200, { "source" => SOURCE.class::NAME, "demo" => SOURCE.is_a?(DemoSource), "tvUrl" => CONF["tvUrl"],
                   "leagues" => all_leagues, "intervals" => IV }.merge(STATE))
end

server.mount_proc("/api/hd") do |req, res|
  svc = req.path.split("/").last.to_s
  div = req.query["divisionId"].to_s.to_i
  id = req.query["gameId"].to_s
  team = req.query["teamId"].to_s
  if !SERVICES.include?(svc) || !league?(div) || (svc == "GetGameReport" && id !~ /\A[\w-]{1,64}\z/) || (svc == "GetTeamDetails" && team !~ /\A[\w-]{1,40}\z/)
    next json(res, 400, { "statusId" => -1, "statusMsg" => "Bad request" })
  end
if svc == "GetTeamDetails" && MANUAL.team?(team)
  next json(res, 200, MANUAL.team_details(team, div))
end
if svc == "GetGameReport" && MANUAL.game?(id)
  next json(res, 200, MANUAL.report(id))
end
if manual_league?(div)
  payload = case svc
            when "Schedule" then { "statusId" => 1, "statusMsg" => "Ok", "data" => { "rows" => MANUAL.schedule_rows(div) } }
            when "Standings" then MANUAL.standings(div, POINTS)
            when "LeaderFieldPlayers" then MANUAL.leaders(div)
            else { "statusId" => 1, "statusMsg" => "Ok", "data" => { "rows" => [] } }
            end
  next json(res, 200, payload)
end
rec = svc == "GetTeamDetails" ? team_details(div, team) : svc == "GetGameReport" ? report(div, id) : (STORE.get("#{svc}-#{div}") || collect(svc, { "divisionId" => div }, "#{svc}-#{div}"))
if rec && svc == "Schedule"
  extra = MANUAL.schedule_rows(div)
  rec = rec.merge("payload" => rec["payload"].merge("data" => rec["payload"]["data"].merge("rows" => rows(rec["payload"]) + extra))) if extra.any?
end
if rec
    json(res, 200, rec["payload"].merge("storedAt" => Time.at(rec["at"]).iso8601))
  else
    json(res, 503, { "statusId" => -2, "statusMsg" => "Not collected yet" })
  end
end

server.mount_proc("/api/admin") do |req, res|
  begin
    if req.request_method == "POST"
      json(res, 200, { "ok" => true, "state" => MANUAL.op(JSON.parse(req.body.to_s)) })
    else
      json(res, 200, { "ok" => true, "state" => MANUAL.state, "leagues" => all_leagues, "offences" => Manual::OFFENCES })
    end
  rescue StandardError => e
    json(res, 400, { "ok" => false, "error" => e.message })
  end
end

trap("INT") { server.shutdown }
trap("TERM") { server.shutdown }
Thread.new { SOURCE.respond_to?(:run) ? SOURCE.run : run_collector }
log "Eesti hoki live on port #{server.config[:Port]}, source: #{SOURCE.class::NAME}, data: #{DATA_DIR}"
server.start
