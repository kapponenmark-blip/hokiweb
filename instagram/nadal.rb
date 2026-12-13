# encoding: utf-8
# "Nädala tegijad" – weekly story, every Sunday evening (frames 1080×1920).
# Picks the week's highlights from Supabase data by itself:
#   cover with all results · best single-game performer per adult league · up to 2 team facts
#   (comeback, two quick goals, biggest win) · link frame.
# Youth leagues (U19, U16) appear only as team results, never with player names.
# Run: ruby instagram/nadal.rb [YYYY-MM-DD]   (any day of the week; default today)
#   → PNG files and tekst.txt (facts to check) in instagram/nadal/. Exit 2 = no finished games.
require_relative "story_lib"
include Story

day = ARGV[0] ? Date.parse(ARGV[0]) : Date.today
FROM, TO = Story.week_of(day)
WEEK = Story.range(FROM, TO)
TITLE = "Nädala tegijad"
OUT = File.join(__dir__, "nadal")
KV = Story.kv

def name(p) p && "#{p['playerFirstname']} #{p['playerLastname']}".strip end
def score_line(r) "#{r['homeTeamLongName']} #{r['homeTeamScore']}:#{r['awayTeamScore']} #{r['awayTeamLongName']}" end

played = Story.games(KV, FROM, TO).select { |_, r| r["gameStatus"] == 4 && KV["GetGameReport-#{r['id']}"] }
if played.empty?
  warn "No finished games #{WEEK}"
  exit 2
end

# Goals of a game in time order: [{team:, side:, g:}]
def goals(r)
  d = KV["GetGameReport-#{r['id']}"]["data"]
  list = (d["homeGoals"] || []).map { |g| { side: :h, team: r["homeTeamLongName"], g: g } } +
         (d["awayGoals"] || []).map { |g| { side: :a, team: r["awayTeamLongName"], g: g } }
  list.sort_by { |x| Story.secs(x[:g]["gameTimeFormatted"]) }
end

facts_txt = []

# --- 1. Cover: all results ---
slides = []
by_league = played.group_by { |div, _| div }
rows = Story::LEAGUES.keys.select { |d| by_league[d] }.map do |div|
  "<div class='l'>#{Story::LEAGUES[div]}</div>" +
    by_league[div].map { |_, r| Story.result(r["homeTeamLongName"], r["homeTeamScore"], r["awayTeamScore"], r["awayTeamLongName"], played.size > 6 ? "sm" : "") }.join
end
facts_txt << "Tulemused: " + played.map { |div, r| "#{Story::LEAGUES[div]}: #{score_line(r)}" }.join("; ")

# --- 2. Best single-game performer per adult league ---
perf = []
Story::NAMED.each do |div|
  lines = []
  (by_league[div] || []).each do |_, r|
    d = KV["GetGameReport-#{r['id']}"]["data"]
    [["homeFieldPlayers", r["homeTeamLongName"]], ["awayFieldPlayers", r["awayTeamLongName"]]].each do |k, team|
      (d[k] || []).each do |p|
        g = p["goals"].to_i; a = p["assists"].to_i
        lines << { div: div, r: r, team: team, name: name(p), g: g, a: a, pts: g + a } if g + a > 0
      end
    end
  end
  lines.sort_by! { |x| [-x[:pts], -x[:g]] }
  best = lines.first
  next unless best && best[:pts] >= 3
  other = lines.find { |x| x[:name] != best[:name] && x[:pts] >= 3 }
  perf << [best, other]
end

perf.each do |best, other|
  r = best[:r]
  mine = goals(r).select { |x| name(x[:g]["scoredBy"]) == best[:name] }
  extra = []
  if best[:g] >= 3
    times = mine.map { |x| Story.secs(x[:g]["gameTimeFormatted"]) }
    span = times.each_cons(3).map { |a| a.last - a.first }.min
    extra << (span && span <= 600 ? "Kübaratrikk – kolm väravat <b>#{(span / 60.0).round(1).to_s.sub('.', ',').sub(',0', '')} minutiga</b>." : "<b>Kübaratrikk!</b>")
  end
  ps = mine.count { |x| x[:g]["isPenaltyShot"] }
  extra << (ps == 1 ? "Üks väravatest tuli karistusviskest." : "#{ps} väravat tuli karistusviskest.") if ps > 0
  card = ""
  lead = KV.dig("LeaderFieldPlayers-#{best[:div]}", "data")
  lead = lead.is_a?(Hash) ? (lead["rows"] || lead.values.first) : lead
  if lead && !lead.empty?
    maxp = lead.map { |p| p["points"].to_i }.max
    top = lead.select { |p| p["points"].to_i == maxp }
    me = top.find { |p| "#{p['playerFirstname']} #{p['playerLastname']}".strip == best[:name] }
    if me
      word = top.size == 1 ? "on nüüd liiga punktiliider" : "jagab nüüd liiga punktiliidri kohta"
      card = "<div class='card'><div class='h'>Hooaeg</div>#{Story.esc best[:name]} #{word}: <b>#{maxp} punkti</b> (#{me['goals']}+#{me['assists']}).</div>"
      facts_txt << "Liider: #{best[:name]} #{word}, #{maxp} p (#{me['goals']}+#{me['assists']})"
    end
  end
  if card.empty? && other
    card = "<div class='card'><div class='h'>Ka silma jäi</div><b>#{Story.esc other[:name]}</b> (#{Story.esc other[:team]}) – #{Story.n(other[:g], 'värav', 'väravat')} + #{Story.n(other[:a], 'sööt', 'söötu')}.</div>"
    facts_txt << "Ka silma jäi: #{other[:name]} (#{other[:team]}) #{other[:g]}+#{other[:a]}"
  end
  slides << ["perf-#{best[:div]}", lambda { |i, n|
    Story.page(Story.top(TITLE, i, n) + "<div class='tag'>#{Story::LEAGUES[best[:div]]}</div><div class='big'>#{best[:pts]}</div>
      <div class='unit'>#{best[:pts] == 1 ? 'punkt' : 'punkti'} ühes mängus</div>
      <div class='who'>#{Story.esc best[:name]}<span>#{Story.esc best[:team]} · #{Story.n(best[:g], 'värav', 'väravat')} + #{Story.n(best[:a], 'sööt', 'söötu')}</span></div>
      <p class='sub'>Mäng: <b>#{Story.esc score_line(r)}</b>. #{extra.join(' ')}</p>#{card}" + Story.foot(WEEK))
  }]
  facts_txt << "#{Story::LEAGUES[best[:div]]}: #{best[:name]} (#{best[:team]}) #{best[:g]}+#{best[:a]}=#{best[:pts]} – #{score_line(r)}; #{extra.join(' ').gsub(/<\/?b>/, '')}"
end

# --- 3. Team facts: comeback, two quick goals, biggest win ---
cands = []
played.each do |div, r|
  hs, as = r["homeTeamScore"].to_i, r["awayTeamScore"].to_i
  next if hs == as
  gl = goals(r)
  win = hs > as ? :h : :a
  winner = win == :h ? r["homeTeamLongName"] : r["awayTeamLongName"]
  shots = (d = KV["GetGameReport-#{r['id']}"]["data"]) && d["homeTeamStats"] && d["awayTeamStats"] ?
          "#{d['homeTeamStats']['shotsOnGoal']}:#{d['awayTeamStats']['shotsOnGoal']}" : nil
  # comeback
  h = a = 0; worst = 0; at = nil; decider = nil
  gl.each do |x|
    before = win == :h ? h - a : a - h
    x[:side] == :h ? h += 1 : a += 1
    diff = win == :h ? h - a : a - h
    if -diff >= worst && -diff > 0 then worst = -diff; at = "#{h}:#{a}" end
    decider = x if before == 0 && diff == 1
  end
  if worst >= 2
    who = Story::NAMED.include?(div) && decider ? " Võiduvärava lõi <b>#{Story.esc name(decider[:g]['scoredBy'])}</b> (#{decider[:g]['gameTimeFormatted']})." : ""
    cands << { pri: 1, div: div, r: r, big: "#{at} → #{hs}:#{as}", unit: "nädala tagasitulek",
               sub: "<b>#{Story.esc winner}</b> oli #{worst} väravaga taga, aga võitis.#{who}#{shots ? " Pealelöögid #{shots}." : ''}" }
  end
  # two goals by one team within 30 s
  gl.each_cons(2) do |x, y|
    next unless x[:side] == y[:side]
    dt = Story.secs(y[:g]["gameTimeFormatted"]) - Story.secs(x[:g]["gameTimeFormatted"])
    next unless dt <= 30
    cands << { pri: 2, dt: dt, div: div, r: r, big: "#{dt}<small> s</small>", unit: "kahe värava vahel",
               sub: "<b>#{Story.esc x[:team]}</b> lõi kaks väravat järjest: #{x[:g]['gameTimeFormatted']} ja #{y[:g]['gameTimeFormatted']}. Mäng: <b>#{Story.esc score_line(r)}</b>." }
  end
  # biggest win
  if (hs - as).abs >= 6
    cands << { pri: 3, m: (hs - as).abs, div: div, r: r, big: "#{hs}:#{as}", unit: "nädala suurim võit",
               sub: "<b>#{Story.esc r['homeTeamLongName']} – #{Story.esc r['awayTeamLongName']}</b>.#{shots ? " Pealelöögid #{shots}." : ''}" }
  end
end
used = []
cands.sort_by { |c| [c[:pri], c[:dt] || 0, -(c[:m] || 0)] }.each do |c|
  break if used.size >= 2
  next if used.any? { |u| u[:r]["id"] == c[:r]["id"] || u[:pri] == c[:pri] }
  used << c
end
used.each_with_index do |c, k|
  big_style = c[:big].length > 6 ? " style='font-size:200px'" : ""
  slides << ["fakt-#{k + 1}", lambda { |i, n|
    Story.page(Story.top(TITLE, i, n) + "<div class='tag'>#{Story::LEAGUES[c[:div]]}</div><div class='big'#{big_style}>#{c[:big]}</div>
      <div class='unit'>#{c[:unit]}</div><p class='sub'>#{c[:sub]}</p>" + Story.foot(WEEK))
  }]
  facts_txt << "Fakt: #{Story::LEAGUES[c[:div]]} – #{c[:big].gsub(/<[^>]+>/, '')} #{c[:unit]}: #{c[:sub].gsub(/<\/?b>/, '')}"
end

# --- assemble ---
all = [["cover", lambda { |i, n|
  Story.page(Story.top(TITLE, i, n) + "<div class='tag'>#{WEEK}</div><h1#{played.size > 6 ? " class='s'" : ''}>Nädala<br>tegijad</h1><div class='res'>#{rows.join}</div>" + Story.foot(WEEK))
}]] + slides + [["link", lambda { |i, n| Story.cta(TITLE, i, n, WEEK, "Kõik tulemused, tabelid ja statistika ühes kohas") }]]
n = all.size
frames = all.each_with_index.map { |(nm, f), k| ["#{k + 1}-#{nm}", f.call(k + 1, n)] }
Story.render(OUT, frames)
File.write(File.join(OUT, "tekst.txt"), "Nädala tegijad #{WEEK} – #{n} kaadrit\nLingikleebis viimasele kaadrile: https://hokiweb.eu, tekst \"Kõik tulemused\"\n\n" + facts_txt.join("\n") + "\n")
puts "#{n} frames, week #{WEEK}"
