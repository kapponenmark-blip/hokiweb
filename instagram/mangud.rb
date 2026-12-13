# encoding: utf-8
# "Nädala mängud" – weekly story, every Monday: all games of the week (Mon–Sun) by day,
# the current standings of the leagues that play, and a link frame (frames 1080×1920).
# Run: ruby instagram/mangud.rb [YYYY-MM-DD]   (any day of the week; default today)
#   → PNG files and tekst.txt in instagram/mangud/. Exit 2 = no games this week.
require_relative "story_lib"

day = ARGV[0] ? Date.parse(ARGV[0]) : Date.today
FROM, TO = Story.week_of(day)
WEEK = Story.range(FROM, TO)
TITLE = "Nädala mängud"
OUT = File.join(__dir__, "mangud")
KV = Story.kv

games = Story.games(KV, FROM, TO).reject { |_, r| r["gameStatus"] == 4 && Story.gdate(r) < day }
if games.empty?
  warn "No games #{WEEK}"
  exit 2
end

PER_FRAME = 8
row = lambda do |div, r|
  where = r.dig("location", "longname")
  "<div class='fx'><span class='t'>#{r['scheduledTime']}</span><span class='m'>#{Story.esc r['homeTeamLongName']} – #{Story.esc r['awayTeamLongName']}</span>" \
  "<span class='i'>#{Story::LEAGUES[div]}#{where ? " · #{Story.esc where}" : ''}</span></div>"
end
chunks = games.each_slice(PER_FRAME).to_a

frames = []
chunks.each_with_index do |chunk, k|
  html_rows = chunk.group_by { |_, r| Story.gdate(r) }.map do |d, list|
    "<div class='l'>#{Story.short(d)}</div>" + list.map { |div, r| row.call(div, r) }.join
  end.join
  head = k.zero? ? "<div class='tag'>#{WEEK}</div><h1 class='s'>Nädala<br>mängud</h1>" : "<div class='tag'>#{WEEK} · jätk</div>"
  frames << ["mangud-#{k + 1}", lambda { |i, n| Story.page(Story.top(TITLE, i, n) + head + "<div class='res'>#{html_rows}</div>" + Story.foot(WEEK)) }]
end

# Standings of the leagues that play this week (adult leagues first, at most 2).
divs = games.map(&:first).uniq.sort_by { |d| Story::LEAGUES.keys.index(d) }.first(2)
tables = divs.map do |div|
  rows = KV.dig("Standings-#{div}", "data", "rows") || []
  next nil if rows.empty?
  "<div class='l'>#{Story::LEAGUES[div]}</div><div class='card' style='margin-top:4px;padding:20px 30px'>" +
    rows.map { |t| "<div style='display:flex;justify-content:space-between;padding:6px 0'><span><b>#{t['tableRank']}.</b> #{Story.esc t['teamLongname']}</span><span>#{t['gamesPlayed']} m · <b>#{t['points']} p</b></span></div>" }.join +
    "</div>"
end.compact
unless tables.empty?
  frames << ["tabel", lambda { |i, n| Story.page(Story.top(TITLE, i, n) + "<div class='tag'>Enne nädalat</div><h2>Tabeli seis</h2><div class='res'>#{tables.join}</div>" + Story.foot(WEEK)) }]
end
frames << ["link", lambda { |i, n| Story.cta(TITLE, i, n, WEEK, "Live-tulemused ja teavitused igast väravast") }]

n = frames.size
Story.render(OUT, frames.each_with_index.map { |(nm, f), k| ["#{k + 1}-#{nm}", f.call(k + 1, n)] })
txt = games.map { |div, r| "#{r['scheduledDate']['value']} #{r['scheduledTime']} #{Story::LEAGUES[div]}: #{r['homeTeamLongName']} – #{r['awayTeamLongName']} (#{r.dig('location', 'longname')})" }
File.write(File.join(OUT, "tekst.txt"), "Nädala mängud #{WEEK} – #{n} kaadrit\nLingikleebis viimasele kaadrile: https://hokiweb.eu, tekst \"Kõik mängud\"\n\n" + txt.join("\n") + "\n")
puts "#{n} frames, #{games.size} games, week #{WEEK}"
