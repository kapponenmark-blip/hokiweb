# encoding: utf-8
# Shared code for the weekly stories (1080×1920): data from Supabase kv, layout, rendering.
# Used by instagram/nadal.rb (Sunday, "Nädala tegijad") and instagram/mangud.rb (Monday, "Nädala mängud").
require "fileutils"
require "json"
require "date"
require "net/http"
require "uri"

module Story
  ROOT = File.expand_path("..", __dir__)
  CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  # Public (publishable) key – the same one the site uses in the browser.
  SB_URL = "https://rznoiubjbcjivrzveumr.supabase.co/rest/v1/kv?select=key,payload"
  SB_KEY = "sb_publishable_dt8HduGuZBNI8lZLp4nsjA_5amE3AC4"
  LEAGUES = { 21573 => "Unibet Hokiliiga", 21609 => "Naiste Hokiliiga", 21589 => "U19", 21594 => "U16" }
  # Player names are shown only for adult leagues (no youth players by name).
  NAMED = [21573, 21609]
  WD = %w[P E T K N R L] # Estonian weekday initials, Sunday first

  def self.kv
    uri = URI(SB_URL)
    req = Net::HTTP::Get.new(uri)
    req["apikey"] = SB_KEY
    req["Accept-Encoding"] = "identity"
    req["Authorization"] = "Bearer #{SB_KEY}"
    res = Net::HTTP.start(uri.host, uri.port, use_ssl: true) { |h| h.request(req) }
    raise "Supabase: HTTP #{res.code}" unless res.code == "200"
    out = {}
    JSON.parse(res.body).each { |x| out[x["key"]] = x["payload"] }
    out
  end

  def self.week_of(d) mon = d - ((d.wday + 6) % 7); [mon, mon + 6] end
  def self.gdate(r) Date.strptime(r["scheduledDate"]["value"], "%d.%m.%Y") end
  def self.secs(t) m, s = t.split(":").map(&:to_i); m * 60 + s end
  def self.range(a, b) a.month == b.month ? "#{a.day}.–#{b.day}.#{b.month}.#{b.year}" : "#{a.day}.#{a.month}.–#{b.day}.#{b.month}.#{b.year}" end
  def self.short(d) "#{WD[d.wday]} #{d.day}.#{d.month}" end
  def self.n(x, one, many) "#{x} #{x == 1 ? one : many}" end

  # All games of the week, by league: [[div, row], ...]
  def self.games(kv, from, to)
    LEAGUES.keys.flat_map do |div|
      rows = kv.dig("Schedule-#{div}", "data", "rows") || []
      rows.select { |r| d = gdate(r); d >= from && d <= to }.map { |r| [div, r] }
    end.sort_by { |_, r| [gdate(r), r["scheduledTime"].to_s] }
  end

  LOGO = '<svg viewBox="0 0 40 40" class="lg"><circle cx="20" cy="20" r="18" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M8 26 L24 10 M24 10 l4 0 0 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="27" rx="5" ry="2.2" fill="#fff"/></svg>'
  CSS = <<~CSS
    @import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@700&family=Inter:wght@500;600;700&display=swap');
    html,body{margin:0;width:1080px;height:1920px;overflow:hidden}
    body{font-family:Inter,sans-serif;color:#fff;background:linear-gradient(165deg,#0072ce 0%,#004b8a 50%,#0b1b2b 100%);position:relative;box-sizing:border-box;padding:250px 80px 0}
    .top{display:flex;justify-content:space-between;align-items:center}
    .brand{display:flex;align-items:center;gap:16px;font:700 46px "Roboto Condensed",sans-serif}.lg{width:58px;height:58px}
    .wk{font:600 28px Inter;color:#9fd2ff}
    .tag{display:inline-block;margin-top:70px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:12px 28px;font:600 30px Inter}
    h1{font:700 150px/0.95 "Roboto Condensed",sans-serif;margin:30px 0 0;text-transform:uppercase}
    h1.s{font-size:120px}
    h2{font:700 78px/1.02 "Roboto Condensed",sans-serif;margin:26px 0 0}
    .big{font:700 360px/0.88 "Roboto Condensed",sans-serif;margin-top:40px;letter-spacing:-.02em;background:linear-gradient(180deg,#fff 0%,#9fd2ff 100%);-webkit-background-clip:text;color:transparent;white-space:nowrap}
    .big small{font-size:170px}
    .unit{font:700 66px/1.05 "Roboto Condensed",sans-serif;margin-top:14px}
    .who{margin-top:46px;font:700 60px/1.1 "Roboto Condensed",sans-serif}.who span{display:block;font:600 32px Inter;color:#9fd2ff;margin-top:8px}
    p.sub{font:500 36px/1.4 Inter;color:#d7e9fb;margin:30px 0 0}
    p.sub b{color:#fff}
    .card{margin-top:44px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);border-radius:30px;padding:32px 38px;font:500 33px/1.4 Inter;color:#e6f2fd}
    .card b{color:#fff}.card .h{font:600 26px Inter;color:#9fd2ff;text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px}
    .res{margin-top:36px;display:flex;flex-direction:column;gap:14px}
    .res .l{font:600 26px Inter;color:#9fd2ff;text-transform:uppercase;letter-spacing:.08em;margin:10px 0 0}
    .g{display:grid;grid-template-columns:1fr 170px 1fr;align-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:24px;padding:22px 28px;font:600 32px Inter}
    .g .s{text-align:center;font:700 52px "Roboto Condensed",sans-serif}.g .a{text-align:right}.g .w{color:#fff}.g .x{color:#b7d3ee}
    .g.sm{padding:16px 26px;font-size:29px}.g.sm .s{font-size:44px}
    .fx{display:grid;grid-template-columns:120px 1fr;gap:6px 18px;align-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:24px;padding:18px 26px}
    .fx .t{font:700 46px "Roboto Condensed",sans-serif;grid-row:span 2}
    .fx .m{font:600 31px Inter}.fx .i{font:500 24px Inter;color:#9fd2ff}
    .foot{position:absolute;left:80px;right:80px;top:1630px;display:flex;justify-content:space-between;font:600 28px Inter;color:#9fd2ff}
    .cta{position:absolute;left:80px;right:80px;top:1260px;background:#fff;color:#0b1b2b;border-radius:30px;padding:40px 48px;box-shadow:0 30px 70px rgba(0,0,0,.35)}
    .cta .m{font:700 84px "Roboto Condensed",sans-serif}.cta .s{font:500 30px Inter;color:#4a5d70;margin-top:6px}
    .hint{position:absolute;left:0;right:0;top:1080px;text-align:center;font:600 34px Inter;color:#9fd2ff}
    ul.ok{list-style:none;padding:0;margin:50px 0 0;font:500 40px/1.3 Inter}ul.ok li{margin:0 0 26px;padding-left:66px;position:relative}
    ul.ok li:before{content:"✓";position:absolute;left:0;top:0;width:46px;height:46px;border-radius:50%;background:#2fbf71;color:#fff;font:700 30px/46px Inter;text-align:center}
  CSS

  def self.page(body) "<!DOCTYPE html><html><head><meta charset='utf-8'><style>#{CSS}</style></head><body>#{body}</body></html>" end
  def self.top(title, i, total) "<div class='top'><div class='brand'>#{LOGO}Hokiweb</div><div class='wk'>#{title} · #{i}/#{total}</div></div>" end
  def self.foot(left) "<div class='foot'><span>#{left}</span><span>hokiweb.eu</span></div>" end
  def self.esc(s) s.to_s.gsub("&", "&amp;").gsub("<", "&lt;").gsub(">", "&gt;") end

  def self.result(h, hs, as, a, cls = "")
    hw = hs > as
    "<div class='g #{cls}'><span class='#{hw ? 'w' : 'x'}'>#{esc h}</span><span class='s'>#{hs}:#{as}</span><span class='a #{hw ? 'x' : 'w'}'>#{esc a}</span></div>"
  end

  # Last frame. The middle (y≈900–1040) stays empty: Business Suite puts the link sticker in the centre.
  def self.cta(title, i, total, foot_left, heading)
    page(top(title, i, total) + "<div class='tag'>Hokiweb</div><h2>#{heading}</h2>
      <ul class='ok'><li>Unibet Hokiliiga, Naiste Hokiliiga, U19, U16</li><li>Tabelid uuenevad mängu ajal</li><li>Teavitused väravatest telefoni</li></ul>
      <div class='hint'>☝️ Vajuta lingile</div>
      <div class='cta'><div class='m'>hokiweb.eu</div><div class='s'>Tasuta · ilma reklaamideta · ET/EN</div></div>" + foot(foot_left))
  end

  # slides: [[name, html], ...] → PNG files in out_dir (old PNGs there are removed first).
  def self.render(out_dir, slides)
    FileUtils.mkdir_p(out_dir)
    Dir[File.join(out_dir, "*.png")].each { |f| File.delete(f) }
    tmp = File.join(out_dir, ".tmp"); FileUtils.mkdir_p(tmp)
    slides.each do |name, html|
      f = File.join(tmp, "#{name}.html"); File.write(f, html)
      out = File.join(out_dir, "#{name}.png")
      system(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1080,1920",
             "--virtual-time-budget=5000", "--screenshot=#{out}", "file://#{f}", out: File::NULL, err: File::NULL)
      puts out
    end
    FileUtils.rm_rf(tmp)
  end
end
