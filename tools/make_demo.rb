# Turns tools/demo-data.js (compact snapshot of 28.11.2026) into hockeydata-shaped
# JSON files in server/demo/, which the server's "demo" source serves.
# Usage: ruby tools/make_demo.rb
require "json"
require "fileutils"

root = File.expand_path("..", __dir__)
js = File.read(File.join(root, "tools/demo-data.js"), encoding: "utf-8")
out = File.join(root, "server/demo")
FileUtils.mkdir_p(out)

def obj_literal(s) # JS object/array literal with unquoted keys -> Ruby
  JSON.parse(s.gsub(/([{,]\s*)([A-Za-z_]\w*)\s*:/, '\1"\2":').gsub(/(\n\s*)(\d+):/, '\1"\2":'))
end
def take(js, re)
  m = js.match(re) or abort("pattern not found: #{re}")
  m[1]
end

st = obj_literal(take(js, /const ST = (\{.*?\n  \});/m))
sc = obj_literal(take(js, /const SC = (\{.*?\n  \});/m))
ld = JSON.parse(take(js, /const LD = (\[.*?\]);\n/m))
gk = JSON.parse(take(js, /const GK = (\[.*?\]);\n/m))

ok = ->(data) { { "statusId" => 1, "statusMsg" => "Ok", "data" => data } }
write = ->(name, obj) { File.write(File.join(out, name), JSON.generate(obj)) }

st.each do |d, rows|
  write.("Standings-#{d}.json", ok.("rows" => rows.each_with_index.map { |r, i|
    { "id" => r[0], "tableRank" => i + 1, "teamLongname" => r[1], "gamesPlayed" => r[2], "gamesWon" => r[3], "gamesWonInOt" => r[4],
      "gamesLostInOt" => r[5], "gamesLost" => r[6], "goalsFor" => r[7], "goalsAgainst" => r[8], "goalDifference" => r[7] - r[8], "points" => r[9] }
  }))
end
sc.each do |d, rows|
  write.("Schedule-#{d}.json", ok.("rows" => rows.map { |r|
    pr = r[12].to_s.empty? ? [] : r[12].delete("()").split(",")
    live = r[10] > 0 && r[10] < 4
    { "id" => r[0], "divisionId" => d.to_i, "scheduledDate" => { "value" => r[1] }, "scheduledTime" => r[2], "location" => { "longname" => r[3] },
      "homeTeamId" => r[4], "homeTeamLongName" => r[5], "awayTeamId" => r[6], "awayTeamLongName" => r[7], "homeTeamScore" => r[8], "awayTeamScore" => r[9],
      "gameStatus" => r[10], "isOvertime" => r[11] == 1, "isShootOut" => r[11] == 2, "periodResults" => r[12],
      "periodResults1" => pr[0].to_s, "periodResults2" => pr[1].to_s, "periodResults3" => pr[2].to_s, "periodResultsOT" => pr[3].to_s,
      "liveTime" => live ? 2950 : 0, "labels" => live ? ["LIVE"] : [] }
  }))
end
write.("LeaderFieldPlayers-21573.json", ok.("rows" => ld.map { |r|
  { "playerJerseyNr" => r[0], "playerFirstname" => r[1], "playerLastname" => r[2], "teamShortname" => r[3], "position" => r[4], "gamesPlayed" => r[5],
    "goals" => r[6], "assists" => r[7], "points" => r[8], "plusMinus" => r[9], "penaltyMinutes" => r[10] }
}))
write.("LeaderGoalkeepers-21573.json", ok.("rows" => gk.map { |r|
  { "playerJerseyNr" => r[0], "playerFirstname" => r[1], "playerLastname" => r[2], "teamShortname" => r[3], "gamesPlayed" => r[4],
    "shotsAgainst" => r[5], "goalsAgainst" => r[6], "goalsAgainstAverage" => r[7], "savePercentage" => r[8], "shutOuts" => r[9] }
}))

# game report
P = ->(s) { n, f, l = s.split("|"); { "playerJerseyNr" => n.to_i, "playerFirstname" => f, "playerLastname" => l } }
fp = ->(a) { a.map { |s| n, f, l, pos, line, g, as, pim = s.split("|"); { "playerJerseyNr" => n, "playerFirstname" => f, "playerLastname" => l, "position" => pos, "lineupLine" => line.to_i, "goals" => g.to_i, "assists" => as.to_i, "penaltyMinutes" => pim.to_i } } }
gl = ->(a) { a.map { |t, per, s, a1, a2, ns, str| { "gameTimeFormatted" => t, "gameTimePeriod" => per, "scoredBy" => P.(s), "assistBy" => a1 && P.(a1), "assist2By" => a2 && P.(a2), "newScore" => ns, "gameStrength" => str } } }
pn = ->(a) { a.map { |t, per, o, off, len| { "gameTimeFormatted" => t, "gameTimePeriod" => per, "offender" => P.(o), "offence" => off, "penaltyLength" => len } } }
rep = { "gameData" => obj_literal(take(js, /gameData: (\{.*?\}),\n/m)) }
%w[homeGoals awayGoals].each { |k| rep[k] = gl.(JSON.parse(take(js, /#{k}: gl\((\[.*?\])\),\n/m))) }
%w[homePenalties awayPenalties].each { |k| rep[k] = pn.(JSON.parse(take(js, /#{k}: pn\((\[.*?\])\),\n/m))) }
%w[homeFieldPlayers awayFieldPlayers].each { |k| rep[k] = fp.(JSON.parse(take(js, /#{k}: fp\((\[.*?\])\),\n/m))) }
%w[homeGoalKeepers awayGoalKeepers homeTeamStats awayTeamStats].each { |k| rep[k] = obj_literal(take(js, /#{k}: (.*?),?\n/)) }
write.("GetGameReport.json", ok.(rep))
puts Dir[File.join(out, "*.json")].map { |f| File.basename(f) }.sort
