# Builds the Instagram images (avatar + posts, 1080×1350) from HTML templates with headless Chrome.
# Run: ruby instagram/make.rb   → PNG files in instagram/
require "fileutils"
DIR = __dir__
SHOTS = File.expand_path("../site/shots", DIR)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP = File.join(DIR, ".tmp"); FileUtils.mkdir_p(TMP)

LOGO = <<~SVG
  <svg viewBox="0 0 40 40" class="lg"><circle cx="20" cy="20" r="18" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M8 26 L24 10 M24 10 l4 0 0 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="27" rx="5" ry="2.2" fill="#fff"/></svg>
SVG
CSS = <<~CSS
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@700&family=Inter:wght@500;600;700&display=swap');
  html,body{margin:0;width:1080px;height:1350px;overflow:hidden}
  body{font-family:Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#0072ce 0%,#004b8a 55%,#0b1b2b 100%);position:relative;box-sizing:border-box;padding:80px 80px 0}
  .brand{display:flex;align-items:center;gap:16px;font:700 44px "Roboto Condensed",sans-serif}.lg{width:56px;height:56px}
  .kick{margin-top:56px;font:600 30px Inter;color:#9fd2ff;text-transform:uppercase;letter-spacing:.08em}
  h1{font:700 92px/1.02 "Roboto Condensed",sans-serif;margin:14px 0 0;max-width:900px}
  p.sub{font:500 34px/1.35 Inter;color:#d7e9fb;margin:22px 0 0;max-width:880px}
  .phone{position:absolute;left:50%;transform:translateX(-50%);bottom:-140px;width:500px;height:900px;border-radius:64px;border:16px solid #0b1b2b;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.45);background:#fff}
  .phone img{width:100%;display:block}
  .wide{position:absolute;left:80px;right:80px;bottom:90px;border-radius:22px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.45);border:10px solid #0b1b2b;background:#fff;height:600px}
  .wide img{width:100%;display:block}
  .foot{position:absolute;left:80px;right:80px;bottom:36px;display:flex;justify-content:space-between;font:600 28px Inter;color:#cfe3f6}
  .tags{display:flex;gap:14px;flex-wrap:wrap;margin-top:34px}.tags span{background:rgba(255,255,255,.16);border-radius:999px;padding:12px 24px;font:600 28px Inter}
  ol{font:500 36px/1.5 Inter;margin:40px 0 0;padding-left:48px;max-width:900px}ol li{margin:10px 0}ol b{color:#fff}
  .badge{display:inline-block;background:#e8251a;border-radius:12px;padding:6px 16px;font:700 26px Inter;margin-left:12px;vertical-align:middle}
CSS

def page(body) "<!DOCTYPE html><html><head><meta charset='utf-8'><style>#{CSS}</style></head><body>#{body}</body></html>" end
def shot(name) "file://#{SHOTS}/#{name}.jpg" end
def brand() "<div class='brand'>#{LOGO}Hokiweb</div>" end
def foot(left = "hokiweb.eu", right = "@hokiweb") "<div class='foot'><span>#{left}</span><span>#{right}</span></div>" end

POSTS = {
  "post1-hokiweb" => page(brand + "<div class='kick'>Uus · New</div><h1>Eesti hoki ühes kohas</h1>
     <p class='sub'>Live-tulemused, tabelid, protokollid ja teavitused – kõik liigad täiskasvanutest U16-ni.</p>
     <div class='phone'><img src='#{shot('live')}'></div>"),
  "post2-live" => page(brand + "<div class='kick'>Live-skoor<span class='badge'>LIVE</span></div><h1>Iga värav kohe ekraanil</h1>
     <p class='sub'>Tulemused, kolmandikud ja tabel uuenevad mängu ajal ise.</p>
     <div class='phone'><img src='#{shot('app')}'></div>"),
  "post3-teavitused" => page(brand + "<div class='kick'>Teavitused · Notifications</div><h1>Värav? Saad teada kohe.</h1>
     <p class='sub'>Vali kellukesega liiga, meeskond või üksik mäng.</p>
     <div class='phone'><img src='#{shot('notify')}'></div>"),
  "post4-mangija" => page(brand + "<div class='kick'>Mängija profiil · Player profile</div><h1>Iga mängija statistika</h1>
     <p class='sub'>Number, positsioon, väravad, söödud ja väravavahtide tõrjeprotsent.</p>
     <div class='phone'><img src='#{shot('player')}'></div>"),
  "post5-turniir" => page(brand + "<div class='kick'>Turniiridele · For tournaments</div><h1>Sinu turniir Hokiwebis</h1>
     <p class='sub'>Live-protokoll, koosseisud, ajakava generaator, play-off ja PDF-protokollid.</p>
     <div class='tags'><span>Live-protokoll</span><span>Play-off</span><span>Ajakava</span><span>PDF</span></div>
     <div class='wide' style='height:560px'><img src='#{shot('console')}'></div>" + foot("infohokiweb@gmail.com", "hokiweb.eu")),
  "post6-lisa-telefoni" => page(brand + "<div class='kick'>Rakendus · App</div><h1>Lisa Hokiweb telefoni</h1>
     <ol><li>Ava <b>hokiweb.eu</b> Safaris või Chrome'is</li><li>Vajuta <b>Jaga</b> (iPhone) või <b>⋮</b> (Android)</li><li>Vali <b>Lisa avakuvale</b></li><li>Vajuta kellukest – teavitused on sees</li></ol>
     <p class='sub' style='margin-top:40px'>Tasuta. Ilma App Store'i ja Google Playta.</p>
     <img src='file://#{File.expand_path("../site/icons/icon-512.png", DIR)}' style='position:absolute;left:50%;bottom:150px;transform:translateX(-50%);width:300px;height:300px;border-radius:66px;box-shadow:0 30px 70px rgba(0,0,0,.4)'>" + foot),
}

def render(name, html, w, h)
  f = File.join(TMP, "#{name}.html"); File.write(f, html)
  out = File.join(DIR, "#{name}.png")
  system(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=#{w},#{h}",
         "--virtual-time-budget=5000", "--screenshot=#{out}", "file://#{f}", out: File::NULL, err: File::NULL)
  puts "#{name}.png"
end

avatar = "<!DOCTYPE html><html><head><style>html,body{margin:0;width:1080px;height:1080px;background:#0072ce}svg{width:1080px;height:1080px;display:block}</style></head><body>" +
  File.read(File.expand_path("../site/icons/icon.svg", DIR)) + "</body></html>"
render("avatar", avatar, 1080, 1080)
POSTS.each { |n, html| render(n, html, 1080, 1350) }
FileUtils.rm_rf(TMP)
