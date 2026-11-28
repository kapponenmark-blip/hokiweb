# Own protocols: games, rosters and events entered by the secretary.
# Stored in DATA_DIR/manual.json and turned into the same data shapes the site
# already reads (Schedule rows, GetGameReport, Standings, Leaders).
require "json"
require "securerandom"

class Manual
  OFFENCES = %w[TRIP HOOK SLASH ROUGH CROSS HOLD INTRF HI-ST BOARD CHARG ELBOW DELAY TOO-M UNSPO FIGHT MISC GA-MI].freeze

  def initialize(dir)
    @path = File.join(dir, "manual.json")
    @mx = Mutex.new
    @doc = File.exist?(@path) ? JSON.parse(File.read(@path)) : {}
    @doc["teams"] ||= {}
    @doc["games"] ||= {}
    @doc["tournaments"] ||= {}
  end

  def state() @mx.synchronize { JSON.parse(JSON.generate(@doc)) } end
  def game?(id) @mx.synchronize { @doc["games"].key?(id.to_s) } end
  def team?(id) @mx.synchronize { @doc["teams"].key?(id.to_s) } end
  def tournament?(id) @mx.synchronize { @doc["tournaments"].key?(id.to_s) } end

  # Tournaments as leagues for the site: { id, group: "cup", et, en, source: "manual" }
  def tournaments
    @mx.synchronize do
      @doc["tournaments"].values.sort_by { |t| t["created"].to_i }.map do |t|
        { "id" => t["id"].to_i, "group" => "cup", "et" => t["et"], "en" => t["en"].to_s.empty? ? t["et"] : t["en"], "source" => "manual" }
      end
    end
  end

  # ---------- secretary operations ----------
  def op(o)
    @mx.synchronize do
      case o["op"]
      when "saveTournament"
        t = o["tournament"] || {}
        et = t["et"].to_s.strip[0, 60]
        raise "name" if et.empty?
        id = t["id"].to_s.empty? ? ([900000, *@doc["tournaments"].keys.map(&:to_i)].max + 1).to_s : t["id"].to_s
        old = @doc["tournaments"][id] || { "created" => Time.now.to_i }
        @doc["tournaments"][id] = old.merge("id" => id, "et" => et, "en" => t["en"].to_s.strip[0, 60])
      when "deleteTournament"
        id = o["id"].to_s
        @doc["games"].delete_if { |_k, g| g["league"].to_s == id }
        @doc["teams"].delete_if { |_k, tm| tm["tournament"].to_s == id }
        @doc["tournaments"].delete(id)
      when "saveTeam"
        id = o.dig("team", "id").to_s.empty? ? "t-#{SecureRandom.hex(4)}" : o["team"]["id"]
        players = Array(o.dig("team", "players")).map do |p|
          { "id" => (p["id"].to_s.empty? ? "p-#{SecureRandom.hex(4)}" : p["id"]), "nr" => p["nr"].to_s[0, 3], "first" => p["first"].to_s.strip[0, 40],
            "last" => p["last"].to_s.strip[0, 40], "pos" => p["pos"].to_s.upcase[0, 2], "line" => p["line"].to_i }
        end
        tour = o.dig("team", "tournament").to_s
        tour = "" unless @doc["tournaments"].key?(tour)
        @doc["teams"][id] = { "id" => id, "name" => o.dig("team", "name").to_s.strip[0, 60], "tournament" => tour, "players" => players }
      when "deleteTeam"
        raise "teamInUse" if @doc["games"].values.any? { |g| [g["home"], g["away"]].include?(o["id"]) }
        @doc["teams"].delete(o["id"])
      when "saveGame"
        g = o["game"] || {}
        raise "bothTeams" unless @doc["teams"][g["home"]] && @doc["teams"][g["away"]] && g["home"] != g["away"]
        id = g["id"].to_s.empty? ? "m-#{SecureRandom.hex(6)}" : g["id"]
        old = @doc["games"][id] || { "events" => [], "status" => 0, "period" => 1, "shots" => { "home" => 0, "away" => 0 }, "lineup" => {} }
        @doc["games"][id] = old.merge("id" => id, "league" => g["league"].to_i, "date" => g["date"].to_s, "time" => g["time"].to_s[0, 5],
                                      "venue" => g["venue"].to_s[0, 80], "home" => g["home"], "away" => g["away"],
                                      "periodLength" => [[g["periodLength"].to_i, 5].max, 30].min.nonzero? || 20)
      when "deleteGame" then @doc["games"].delete(o["id"])
      when "status"
        g = game!(o["id"])
        g["status"] = [0, 1, 4].include?(o["status"].to_i) ? o["status"].to_i : g["status"]
        g["period"] = [[o["period"].to_i, 1].max, 4].min if o["period"]
        g["clock"] = o["clock"].to_s if o["clock"]
      when "shot"
        g = game!(o["id"]); side = side!(o["side"])
        g["shots"][side] = [g["shots"][side].to_i + o["delta"].to_i, 0].max
      when "lineup"
        g = game!(o["id"]); side = side!(o["side"])
        g["lineup"][side] = Array(o["players"]).map(&:to_s)
      when "addEvent"
        g = game!(o["id"]); e = o["event"] || {}
        side!(e["side"])
        raise "badTime" unless e["time"].to_s =~ /\A\d{1,2}:\d{2}\z/
        ev = { "id" => "e-#{SecureRandom.hex(4)}", "type" => (e["type"] == "penalty" ? "penalty" : "goal"), "side" => e["side"],
               "period" => [[e["period"].to_i, 1].max, 4].min, "time" => e["time"] }
        if ev["type"] == "goal"
          ev.merge!("scorer" => e["scorer"].to_s, "a1" => e["a1"].to_s, "a2" => e["a2"].to_s,
                    "strength" => (%w[PP SH].include?(e["strength"]) ? e["strength"] : "EQ"), "en" => !!e["en"], "ps" => !!e["ps"])
          raise "noScorer" if ev["scorer"].empty?
        else
          ev.merge!("player" => e["player"].to_s, "offence" => (OFFENCES.include?(e["offence"]) ? e["offence"] : "MISC"), "minutes" => [2, 4, 5, 10, 20].include?(e["minutes"].to_i) ? e["minutes"].to_i : 2)
        end
        g["events"] << ev
        g["status"] = 1 if g["status"].to_i.zero?
      when "deleteEvent"
        g = game!(o["id"]); g["events"].reject! { |e| e["id"] == o["eventId"] }
      else raise "unknownOp"
      end
      save
    end
    state
  end

  # ---------- data in site format ----------
  def schedule_rows(div)
    @mx.synchronize { @doc["games"].values.select { |g| g["league"].to_i == div.to_i }.map { |g| row(g) } }
  end

  def report(id)
    @mx.synchronize do
      g = @doc["games"][id.to_s] or return nil
      h, a = team(g["home"]), team(g["away"])
      players = lambda { |side, t| lineup(g, side, t).reject { |p| p["pos"] == "G" } }
      goalies = lambda { |side, t| lineup(g, side, t).select { |p| p["pos"] == "G" } }
      st = stats_for(g)
      score = { "home" => 0, "away" => 0 }
      goals = { "home" => [], "away" => [] }
      sorted(g).select { |e| e["type"] == "goal" }.each do |e|
        score[e["side"]] += 1
        t = e["side"] == "home" ? h : a
        goals[e["side"]] << { "gameTimeFormatted" => clock(e, g), "gameTimePeriod" => e["period"].to_s, "scoredBy" => pl(t, e["scorer"]), "assistBy" => pl(t, e["a1"]),
                              "assist2By" => pl(t, e["a2"]), "newScore" => "#{score['home']}:#{score['away']}", "gameStrength" => e["strength"], "isEmptyNet" => e["en"], "isPenaltyShot" => e["ps"] }
      end
      pens = %w[home away].map do |side|
        t = side == "home" ? h : a
        [side, sorted(g).select { |e| e["type"] == "penalty" && e["side"] == side }.map { |e|
          { "gameTimeFormatted" => clock(e, g), "gameTimePeriod" => e["period"].to_s, "offender" => pl(t, e["player"]), "offence" => e["offence"], "penaltyLength" => e["minutes"] * 60 } }]
      end.to_h
      fp = lambda do |side, t|
        players.call(side, t).map do |p|
          s = st[p["id"]] || {}
          { "playerJerseyNr" => p["nr"], "playerFirstname" => p["first"], "playerLastname" => p["last"], "position" => p["pos"], "lineupLine" => p["line"],
            "goals" => s["g"].to_i, "assists" => s["a"].to_i, "penaltyMinutes" => s["pim"].to_i }
        end
      end
      gk = lambda do |side, t|
        ga = score[side == "home" ? "away" : "home"]; sa = g["shots"][side == "home" ? "away" : "home"].to_i
        goalies.call(side, t).map do |p|
          { "playerJerseyNr" => p["nr"], "playerFirstname" => p["first"], "playerLastname" => p["last"], "position" => "G",
            "shotsAgainst" => sa, "saves" => [sa - ga, 0].max, "savePercentage" => sa > 0 ? format("%.1f", 100.0 * (sa - ga) / sa) : "0" }
        end
      end
      ts = lambda do |side|
        opp = side == "home" ? "away" : "home"
        { "shotsOnGoal" => g["shots"][side].to_i, "penaltyMinutes" => pens[side].sum { |x| x["penaltyLength"] / 60 },
          "powerplayGoals" => goals[side].count { |x| x["gameStrength"] == "PP" }, "powerplayOpportunities" => pens[opp].count { |x| x["penaltyLength"] <= 240 } }
      end
      gd = { "id" => g["id"], "homeTeamLongname" => h["name"], "awayTeamLongname" => a["name"], "homeTeamScore" => score["home"], "awayTeamScore" => score["away"],
             "gameStatus" => g["status"].to_i == 1 ? 1 : g["status"].to_i, "location" => { "longname" => g["venue"] } }
      { "statusId" => 1, "statusMsg" => "Ok", "data" => {
        "gameData" => gd, "homeGoals" => goals["home"], "awayGoals" => goals["away"], "homePenalties" => pens["home"], "awayPenalties" => pens["away"],
        "homeFieldPlayers" => fp.call("home", h), "awayFieldPlayers" => fp.call("away", a), "homeGoalKeepers" => gk.call("home", h), "awayGoalKeepers" => gk.call("away", a),
        "homeTeamStats" => ts.call("home"), "awayTeamStats" => ts.call("away") } }
    end
  end

  # Table for a league kept only by hand. points: { win, otWin, otLoss, loss }
  def standings(div, points)
    @mx.synchronize do
      tab = Hash.new { |hh, k| hh[k] = { "id" => k, "teamLongname" => team(k)["name"], "gamesPlayed" => 0, "gamesWon" => 0, "gamesWonInOt" => 0, "gamesLostInOt" => 0, "gamesLost" => 0, "goalsFor" => 0, "goalsAgainst" => 0, "points" => 0 } }
      @doc["games"].values.select { |g| g["league"].to_i == div.to_i && g["status"].to_i == 4 }.each do |g|
        r = row(g); hs, as = r["homeTeamScore"].to_i, r["awayTeamScore"].to_i
        ot = r["isOvertime"]
        [[g["home"], hs, as], [g["away"], as, hs]].each do |tid, f, ag|
          t = tab[tid]; t["gamesPlayed"] += 1; t["goalsFor"] += f; t["goalsAgainst"] += ag
          if f > ag then ot ? (t["gamesWonInOt"] += 1; t["points"] += points["otWin"]) : (t["gamesWon"] += 1; t["points"] += points["win"])
          elsif f < ag then ot ? (t["gamesLostInOt"] += 1; t["points"] += points["otLoss"]) : (t["gamesLost"] += 1; t["points"] += points["loss"])
          end
        end
      end
      list = tab.values.sort_by { |t| [-t["points"], -(t["goalsFor"] - t["goalsAgainst"]), -t["goalsFor"]] }
      list.each_with_index { |t, i| t["tableRank"] = i + 1; t["goalDifference"] = t["goalsFor"] - t["goalsAgainst"] }
      { "statusId" => 1, "statusMsg" => "Ok", "data" => { "rows" => list } }
    end
  end

def team_details(id, div)
  lead = rows_of(leaders(div)) # computes its own lock
  @mx.synchronize do
    t = @doc["teams"][id.to_s] or return { "statusId" => -8, "statusMsg" => "No data", "data" => nil }
    roster = t["players"].map { |p| { "id" => p["id"], "playerJerseyNr" => p["nr"], "playerFirstname" => p["first"], "playerLastname" => p["last"], "position" => p["pos"] == "D" || p["pos"] == "G" ? p["pos"] : "F", "nation" => "" } }
    stats = lead.select { |x| x["teamShortname"] == t["name"] }
    games = @doc["games"].values.select { |g| [g["home"], g["away"]].include?(id) }.sort_by { |g| g["date"].split(".").reverse.join + g["time"] }.map do |g|
      r = row(g); home = g["home"] == id
      my, op = home ? [r["homeTeamScore"], r["awayTeamScore"]] : [r["awayTeamScore"], r["homeTeamScore"]]
      { "id" => g["id"], "isHomeGame" => home ? 1 : 0, "opponentTeamLongname" => team(home ? g["away"] : g["home"])["name"], "scheduledDate" => { "value" => g["date"] }, "scheduledTime" => g["time"],
        "status" => g["status"].to_i, "score" => g["status"].to_i > 0 ? "#{my}:#{op}" : "", "gameVictoryState" => g["status"].to_i == 4 ? (my > op ? "W" : my < op ? "L" : "") : "", "isOvertime" => r["isOvertime"] ? 1 : 0 }
    end
    { "statusId" => 1, "statusMsg" => "Ok", "data" => { "teamData" => { "id" => id, "teamLongname" => t["name"] }, "teamRoster" => roster, "playerStats" => stats, "goalkeeperStats" => [], "games" => games } }
  end
end

def rows_of(payload) payload["data"]["rows"] end

def leaders(div)
    @mx.synchronize do
      acc = {}
      @doc["games"].values.select { |g| g["league"].to_i == div.to_i && g["status"].to_i > 0 }.each do |g|
        st = stats_for(g)
        %w[home away].each do |side|
          t = team(g[side])
          lineup(g, side, t).reject { |p| p["pos"] == "G" }.each do |p|
            x = acc[p["id"]] ||= { "playerJerseyNr" => p["nr"], "playerFirstname" => p["first"], "playerLastname" => p["last"], "teamShortname" => t["name"], "position" => p["pos"],
                                   "gamesPlayed" => 0, "goals" => 0, "assists" => 0, "points" => 0, "plusMinus" => "", "penaltyMinutes" => 0 }
            s = st[p["id"]] || {}
            x["gamesPlayed"] += 1; x["goals"] += s["g"].to_i; x["assists"] += s["a"].to_i; x["penaltyMinutes"] += s["pim"].to_i
            x["points"] = x["goals"] + x["assists"]
          end
        end
      end
      rows = acc.values.select { |x| x["points"] > 0 || x["penaltyMinutes"] > 0 }.sort_by { |x| [-x["points"], -x["goals"], x["gamesPlayed"]] }
      { "statusId" => 1, "statusMsg" => "Ok", "data" => { "rows" => rows } }
    end
  end

  private

  def save
    tmp = @path + ".tmp"
    File.write(tmp, JSON.pretty_generate(@doc))
    File.rename(tmp, @path)
  end

  def game!(id) @doc["games"][id.to_s] or raise "gameNotFound" end
  def side!(s) %w[home away].include?(s) ? s : raise("badSide") end
  def team(id) @doc["teams"][id] || { "name" => "?", "players" => [] } end
  def pl(t, pid)
    p = t["players"].find { |x| x["id"] == pid } or return nil
    { "playerJerseyNr" => p["nr"].to_i, "playerFirstname" => p["first"], "playerLastname" => p["last"] }
  end
  def lineup(g, side, t)
    ids = Array(g.dig("lineup", side))
    ids.empty? ? t["players"] : t["players"].select { |p| ids.include?(p["id"]) }
  end
  def secs(e, g)
    m, s = e["time"].split(":").map(&:to_i)
    (e["period"].to_i - 1) * g["periodLength"].to_i * 60 + m * 60 + s
  end
  def clock(e, g) t = secs(e, g); format("%02d:%02d", t / 60, t % 60) end
  def sorted(g) g["events"].sort_by { |e| secs(e, g) } end
  def stats_for(g)
    st = Hash.new { |h, k| h[k] = { "g" => 0, "a" => 0, "pim" => 0 } }
    g["events"].each do |e|
      if e["type"] == "goal"
        st[e["scorer"]]["g"] += 1
        [e["a1"], e["a2"]].each { |x| st[x]["a"] += 1 unless x.to_s.empty? }
      else
        st[e["player"]]["pim"] += e["minutes"].to_i
      end
    end
    st
  end
  def row(g)
    h, a = team(g["home"]), team(g["away"])
    per = Array.new(4) { [0, 0] }
    g["events"].each { |e| per[e["period"].to_i - 1][e["side"] == "home" ? 0 : 1] += 1 if e["type"] == "goal" }
    hs, as = per.sum { |x| x[0] }, per.sum { |x| x[1] }
    ot = per[3].sum > 0 || g["period"].to_i == 4
    live = g["status"].to_i == 1
    last = g["events"].map { |e| secs(e, g) }.max.to_i
    plen = g["periodLength"].to_i * 60
    { "id" => g["id"], "divisionId" => g["league"].to_i, "scheduledDate" => { "value" => g["date"] }, "scheduledTime" => g["time"],
      "location" => { "longname" => g["venue"] }, "homeTeamId" => g["home"], "homeTeamLongName" => h["name"], "awayTeamId" => g["away"], "awayTeamLongName" => a["name"],
      "homeTeamScore" => g["status"].to_i > 0 ? hs : nil, "awayTeamScore" => g["status"].to_i > 0 ? as : nil, "gameStatus" => g["status"].to_i,
      "isOvertime" => ot, "isShootOut" => false, "periodResults" => "(#{per.first(ot ? 4 : 3).map { |x| x.join(':') }.join(',')})",
      "periodResults1" => per[0].join(":"), "periodResults2" => per[1].join(":"), "periodResults3" => per[2].join(":"), "periodResultsOT" => ot ? per[3].join(":") : "",
      "liveTime" => live ? [last, (g["period"].to_i - 1) * plen + 1].max : 0, "liveTimeGamePhase" => live ? "P#{g['period']}" : nil,
      "labels" => live ? ["LIVE"] : (g["status"].to_i == 4 ? ["FINISHED"] : []), "manual" => true }
  end
end
