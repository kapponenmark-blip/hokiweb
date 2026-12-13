# encoding: utf-8
# Tournament offer carousel for Instagram and Facebook (7 slides, 1080×1350).
# Screenshots come from the demo tournament: instagram/turniir/src and site/shots.
# Run: ruby instagram/turniir.rb   → PNG files in instagram/turniir/
require "fileutils"
DIR = __dir__
OUT = File.join(DIR, "turniir")
SRC = File.join(OUT, "src")
SHOTS = File.expand_path("../site/shots", DIR)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP = File.join(DIR, ".tmp"); FileUtils.mkdir_p(TMP)

LOGO = '<svg viewBox="0 0 40 40" class="lg"><circle cx="20" cy="20" r="18" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M8 26 L24 10 M24 10 l4 0 0 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="27" rx="5" ry="2.2" fill="#fff"/></svg>'
CSS = <<~CSS
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@700&family=Inter:wght@500;600;700&display=swap');
  html,body{margin:0;width:1080px;height:1350px;overflow:hidden}
  body{font-family:Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#0072ce 0%,#004b8a 55%,#0b1b2b 100%);position:relative;box-sizing:border-box;padding:80px 80px 0}
  .top{display:flex;justify-content:space-between;align-items:center}
  .brand{display:flex;align-items:center;gap:16px;font:700 44px "Roboto Condensed",sans-serif}.lg{width:56px;height:56px}
  .num{font:600 26px Inter;color:#9fd2ff}
  .kick{margin-top:50px;font:600 30px Inter;color:#9fd2ff;text-transform:uppercase;letter-spacing:.08em}
  h1{font:700 88px/1.02 "Roboto Condensed",sans-serif;margin:14px 0 0;max-width:920px}
  p.sub{font:500 34px/1.35 Inter;color:#d7e9fb;margin:22px 0 0;max-width:900px}
  .phone{position:absolute;left:50%;transform:translateX(-50%);bottom:-150px;width:480px;height:880px;border-radius:62px;border:16px solid #0b1b2b;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.45);background:#fff}
  .phone img{width:100%;display:block}
  .wide{position:absolute;left:70px;right:70px;bottom:-30px;border-radius:24px 24px 0 0;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.45);border:10px solid #0b1b2b;border-bottom:0;background:#fff}
  .wide img{width:101.5%;display:block}
  .chips{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}.chips span{background:rgba(255,255,255,.16);border-radius:999px;padding:12px 24px;font:600 28px Inter}
  ul.ok{list-style:none;padding:0;margin:44px 0 0;font:500 36px/1.3 Inter}ul.ok li{margin:0 0 22px;padding-left:60px;position:relative}
  ul.ok li:before{content:"✓";position:absolute;left:0;top:-2px;width:42px;height:42px;border-radius:50%;background:#2fbf71;color:#fff;font:700 28px/42px Inter;text-align:center}
  .cta{position:absolute;left:80px;right:80px;bottom:90px;background:#fff;color:#0b1b2b;border-radius:28px;padding:36px 44px;box-shadow:0 30px 70px rgba(0,0,0,.35)}
  .cta .l{font:600 28px Inter;color:#004b8a}.cta .m{font:700 50px "Roboto Condensed",sans-serif;margin-top:8px}.cta .s{font:500 26px Inter;color:#4a5d70;margin-top:10px}
CSS

def page(body) "<!DOCTYPE html><html><head><meta charset='utf-8'><style>#{CSS}</style></head><body>#{body}</body></html>" end
def src(name) "file://#{SRC}/#{name}.jpg" end
def shot(name) "file://#{SHOTS}/#{name}.jpg" end
def top(n) "<div class='top'><div class='brand'>#{LOGO}Hokiweb</div><div class='num'>#{n}/7</div></div>" end

SLIDES = {
  "1-turniir" => page(top(1) + "<div class='kick'>Turniiridele</div><h1>Korraldad hokiturniiri?</h1>
     <p class='sub'>Hokiweb teeb sinu turniirile oma lehe: live-seis, tabelid, play-off ja protokollid.</p>
     <div class='phone' style='bottom:-110px'><img src='#{src('table')}' style='margin-top:-20px'></div>"),
  "2-live" => page(top(2) + "<div class='kick'>Live-protokoll</div><h1>Sekretär sisestab, fännid näevad kohe</h1>
     <p class='sub'>Väravad, söödud, karistused, pealelöögid ja väravavahi vahetus otse telefonist.</p>
     <div class='wide' style='height:760px'><img src='#{shot('console')}'></div>"),
  "3-playoff" => page(top(3) + "<div class='kick'>Alagrupid ja play-off</div><h1>Tabel ja paarid tekivad ise</h1>
     <p class='sub'>Alagruppide tabelid, play-off paarid tabeli järgi, järgmine ring võitjatest.</p>
     <div class='wide' style='height:640px'><img src='#{src('bracket')}' style='margin-top:-16px'></div>"),
  "4-pdf" => page(top(4) + "<div class='kick'>PDF-protokoll</div><h1>Iga mängu protokoll valmis</h1>
     <p class='sub'>Väravad, karistused, koosseisud, väravavahid ja allkirjaread. Prindi või saada.</p>
     <div class='wide' style='height:760px'><img src='#{src('pdf')}' style='margin-top:-60px'></div>"),
  "5-kujundus" => page(top(5) + "<div class='kick'>Sinu kujundus</div><h1>Sinu logo, värv ja toetajad</h1>
     <p class='sub'>Turniiri lehel ja protokollides. Toetajate logod on alati nähtaval.</p>
     <div class='phone' style='bottom:-110px'><img src='#{src('sponsors')}' style='margin-top:-200px'></div>"),
  "6-haldus" => page(top(6) + "<div class='kick'>Lihtne haldus</div><h1>Koosseisud, ajakava ja sekretärid</h1>
     <p class='sub'>Ajakava generaator, koosseisude redaktor ja oma sisselogimine igale sekretärile.</p>
     <div class='wide' style='height:760px'><img src='#{shot('generator')}'></div>"),
  "7-pakkumine" => page(top(7) + "<div class='kick'>Sinu turniir Hokiwebis</div><h1>Küsi pakkumist</h1>
     <ul class='ok'><li>Live-protokoll ja teavitused fännidele</li><li>Alagrupid, play-off ja statistika</li><li>PDF-protokollid</li><li>Sinu logo, värv ja toetajad</li><li>Eesti ja inglise keeles</li></ul>
     <div class='cta'><div class='l'>Kirjuta meile</div><div class='m'>infohokiweb@gmail.com</div><div class='s'>või saada sõnum siia · hokiweb.eu</div></div>"),
}

FileUtils.mkdir_p(OUT)
SLIDES.each do |name, html|
  f = File.join(TMP, "#{name}.html"); File.write(f, html)
  out = File.join(OUT, "#{name}.png")
  system(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1080,1350",
         "--virtual-time-budget=5000", "--screenshot=#{out}", "file://#{f}", out: File::NULL, err: File::NULL)
  puts "turniir/#{name}.png"
end
FileUtils.rm_rf(TMP)
