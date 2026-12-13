# encoding: utf-8
# "Kuu parim" – monthly fan vote stories (frames 1080×1920), data from Supabase table fan_polls.
#   ruby instagram/kuu.rb vote      → announcement: candidates of the newest polls + link to hokiweb.eu/haaleta
#   ruby instagram/kuu.rb results   → winners of the newest closed polls
# Player names only for Unibet Hokiliiga and Naiste Hokiliiga; youth leagues are mentioned without names.
# Output: PNG files and tekst.txt in instagram/kuu/. Exit 2 = nothing to show (no open / no closed polls).
require_relative "story_lib"
require "time"

MODE = ARGV[0]
abort "usage: ruby instagram/kuu.rb vote|results" unless %w[vote results].include?(MODE)
OUT = File.join(__dir__, "kuu")
MONTHS = %w[jaanuari veebruari märtsi aprilli mai juuni juuli augusti septembri oktoobri novembri detsembri]
NOM = %w[Jaanuar Veebruar Märts Aprill Mai Juuni Juuli August September Oktoober November Detsember]

def polls
  uri = URI("https://rznoiubjbcjivrzveumr.supabase.co/rest/v1/fan_polls?select=*&test=eq.false&order=month.desc")
  req = Net::HTTP::Get.new(uri)
  req["apikey"] = Story::SB_KEY; req["Authorization"] = "Bearer #{Story::SB_KEY}"; req["Accept-Encoding"] = "identity"
  res = Net::HTTP.start(uri.host, uri.port, use_ssl: true) { |h| h.request(req) }
  raise "Supabase: HTTP #{res.code}" unless res.code == "200"
  JSON.parse(res.body)
end

all = polls
now = Time.now
list = if MODE == "vote"
  all.select { |p| p["results"].nil? && Time.parse(p["closes_at"]) > now }
else
  all.reject { |p| p["results"].nil? }
end
if list.empty?
  warn "No #{MODE == 'vote' ? 'open' : 'closed'} polls"
  exit 2
end
month = list.map { |p| p["month"] }.max
list = list.select { |p| p["month"] == month }.sort_by { |p| Story::LEAGUES.keys.index(p["division"]) || 9 }
mdate = Date.parse(month)
mname = MONTHS[mdate.month - 1]
TITLE = "Kuu parim"
FOOT = "#{NOM[mdate.month - 1]} #{mdate.year}"
closes = Time.parse(list.first["closes_at"]).getlocal("+02:00")
until_txt = "#{closes.day}.#{closes.month}"

def stat(c)
  if c["pos"] == "G"
    pct = c["sa"].to_i > 0 ? (100.0 * c["sv"] / c["sa"]).round(1).to_s.sub(".", ",") : "–"
    "väravavaht · #{c['gp']} m · #{pct}%"
  else
    "#{c['gp']} m · #{c['g']}+#{c['a']} = #{c['pts']} p"
  end
end
def cand_row(c, extra = "")
  "<div class='fx' style='grid-template-columns:1fr auto'><span class='m'>#{Story.esc c['first']} #{Story.esc c['last']}</span><span class='t' style='font-size:34px;text-align:right'>#{extra}</span>" \
  "<span class='i'>#{Story.esc c['team']} · #{stat(c)}</span></div>"
end

named = list.select { |p| Story::NAMED.include?(p["division"]) }
youth = list.reject { |p| Story::NAMED.include?(p["division"]) }.map { |p| Story::LEAGUES[p["division"]] }
frames = []
txt = []

if MODE == "vote"
  frames << ["kaas", lambda { |i, n|
    Story.page(Story.top(TITLE, i, n) + "<div class='tag'>Fännide hääletus</div><h1>Kuu<br>parim</h1>
      <p class='sub'>Kes oli <b>#{mname} parim</b>? Vali iga liiga parim mängija – hääletus on avatud kuni <b>#{until_txt}</b>.</p>
      <div class='card'><div class='h'>Liigad</div>#{list.map { |p| Story::LEAGUES[p['division']] }.join(' · ')}</div>" + Story.foot(FOOT))
  }]
  named.each do |p|
    lg = Story::LEAGUES[p["division"]]
    frames << ["kandidaadid-#{p['division']}", lambda { |i, n|
      Story.page(Story.top(TITLE, i, n) + "<div class='tag'>#{lg}</div><h2>Kandidaadid</h2>
        <div class='res'>#{p['candidates'].map { |c| cand_row(c) }.join}</div>" + Story.foot(FOOT))
    }]
    txt << "#{lg}: " + p["candidates"].map { |c| "#{c['first']} #{c['last']} (#{c['team']}, #{stat(c)})" }.join("; ")
  end
  heading = "Hääleta hokiweb.eu/haaleta" + (youth.empty? ? "" : "<br><span style='font-size:44px'>ka #{youth.join(' ja ')}</span>")
  frames << ["link", lambda { |i, n|
    Story.page(Story.top(TITLE, i, n) + "<div class='tag'>Hääletus kuni #{until_txt}</div><h2>#{heading}</h2>
      <ul class='ok'><li>Üks hääl igas liigas</li><li>Tulemused pärast hääletuse lõppu</li><li>Võitjad avalikustame siin</li></ul>
      <div class='hint'>☝️ Vajuta lingile</div>
      <div class='cta'><div class='m'>hokiweb.eu/haaleta</div><div class='s'>Fännide valik · #{FOOT.downcase}</div></div>" + Story.foot(FOOT))
  }]
  sticker = ["https://hokiweb.eu/haaleta/", "Hääleta"]
else
  winners = named.map do |p|
    res = p["results"] || []
    total = res.sum { |r| r["votes"].to_i }
    next nil if total.zero?
    top = res.map { |r| r["votes"].to_i }.max
    ids = res.select { |r| r["votes"].to_i == top }.map { |r| r["id"] }
    ws = p["candidates"].select { |c| ids.include?(c["id"]) }
    [p, ws, (100.0 * top / total).round, total]
  end.compact
  if winners.empty? && youth.empty?
    warn "No votes"
    exit 2
  end
  frames << ["kaas", lambda { |i, n|
    Story.page(Story.top(TITLE, i, n) + "<div class='tag'>Fännide valik</div><h1>#{mname.capitalize}<br>parim</h1>
      <p class='sub'>Aitäh kõigile, kes hääletasid! Siin on fännide valitud #{mname} parimad.</p>" + Story.foot(FOOT))
  }]
  winners.each do |p, ws, pct, total|
    lg = Story::LEAGUES[p["division"]]
    w = ws.first
    frames << ["voitja-#{p['division']}", lambda { |i, n|
      Story.page(Story.top(TITLE, i, n) + "<div class='tag'>#{lg}</div><div class='big' style='font-size:230px'>#{pct}<small>%</small></div>
        <div class='unit'>fännide häältest</div>
        <div class='who'>#{ws.map { |c| Story.esc("#{c['first']} #{c['last']}") }.join(' ja ')}<span>#{Story.esc w['team']} · #{stat(w)}</span></div>
        <p class='sub'>#{ws.size > 1 ? 'Viik! ' : ''}Kokku <b>#{total}</b> häält.</p>" + Story.foot(FOOT))
    }]
    txt << "#{lg}: #{ws.map { |c| "#{c['first']} #{c['last']}" }.join(' ja ')} – #{pct}% (#{total} häält)"
  end
  frames << ["link", lambda { |i, n|
    Story.page(Story.top(TITLE, i, n) + "<div class='tag'>Kõik tulemused</div><h2>#{youth.empty? ? 'Vaata kõiki tulemusi' : "Vaata ka #{youth.join(' ja ')} tulemusi"}</h2>
      <ul class='ok'><li>Kõigi kandidaatide häälte jaotus</li><li>Uus hääletus iga kuu 1. päeval</li></ul>
      <div class='hint'>☝️ Vajuta lingile</div>
      <div class='cta'><div class='m'>hokiweb.eu/haaleta</div><div class='s'>Fännide valik · #{FOOT.downcase}</div></div>" + Story.foot(FOOT))
  }]
  sticker = ["https://hokiweb.eu/haaleta/", "Kõik tulemused"]
end

n = frames.size
Story.render(OUT, frames.each_with_index.map { |(nm, f), k| ["#{k + 1}-#{nm}", f.call(k + 1, n)] })
File.write(File.join(OUT, "tekst.txt"), "Kuu parim (#{MODE}) – #{FOOT} – #{n} kaadrit\n" \
  "Lingikleebis viimasele kaadrile: #{sticker[0]}, tekst \"#{sticker[1]}\"\n\n" + txt.join("\n") + "\n")
puts "#{n} frames (#{MODE}), #{FOOT}"
