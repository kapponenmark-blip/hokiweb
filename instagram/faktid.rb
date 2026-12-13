# encoding: utf-8
# "Hooaeg numbrites" – season facts carousel (6 slides, 1080×1350).
# Numbers from Supabase kv (Schedule-*, Leader*), state on the date in DATE. Update FACTS before rebuilding.
# Run: ruby instagram/faktid.rb   → PNG files in instagram/faktid/
require "fileutils"
DIR = __dir__
OUT = File.join(DIR, "faktid")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP = File.join(DIR, ".tmp-fakt"); FileUtils.mkdir_p(TMP)
DATE = "30.11.2026"

LOGO = '<svg viewBox="0 0 40 40" class="lg"><circle cx="20" cy="20" r="18" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M8 26 L24 10 M24 10 l4 0 0 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="27" rx="5" ry="2.2" fill="#fff"/></svg>'
CSS = <<~CSS
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@700&family=Inter:wght@500;600;700&display=swap');
  html,body{margin:0;width:1080px;height:1350px;overflow:hidden}
  body{font-family:Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#0072ce 0%,#004b8a 55%,#0b1b2b 100%);position:relative;box-sizing:border-box;padding:80px}
  .top{display:flex;justify-content:space-between;align-items:center}
  .brand{display:flex;align-items:center;gap:16px;font:700 44px "Roboto Condensed",sans-serif}.lg{width:56px;height:56px}
  .num{font:600 26px Inter;color:#9fd2ff}
  .tag{display:inline-block;margin-top:70px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:10px 24px;font:600 28px Inter}
  .big{font:700 330px/0.9 "Roboto Condensed",sans-serif;margin-top:40px;letter-spacing:-.02em;background:linear-gradient(180deg,#fff 0%,#9fd2ff 100%);-webkit-background-clip:text;color:transparent}
  .big small{font-size:150px}
  .unit{font:700 64px/1.05 "Roboto Condensed",sans-serif;margin-top:10px;max-width:920px}
  p.sub{font:500 34px/1.4 Inter;color:#d7e9fb;margin:30px 0 0;max-width:900px}
  p.sub b{color:#fff}
  .card{position:absolute;left:80px;right:80px;bottom:150px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:28px;padding:30px 36px;font:500 30px/1.4 Inter;color:#e6f2fd}
  .card b{color:#fff}
  .foot{position:absolute;left:80px;right:80px;bottom:60px;display:flex;justify-content:space-between;font:600 26px Inter;color:#9fd2ff}
  h1{font:700 96px/1.0 "Roboto Condensed",sans-serif;margin:24px 0 0}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:50px}
  .grid div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:26px;padding:26px 30px}
  .grid b{display:block;font:700 92px/1 "Roboto Condensed",sans-serif}.grid span{font:500 27px/1.3 Inter;color:#d7e9fb}
  .cta{position:absolute;left:80px;right:80px;bottom:130px;background:#fff;color:#0b1b2b;border-radius:28px;padding:32px 44px;box-shadow:0 30px 70px rgba(0,0,0,.35)}
  .cta .m{font:700 60px "Roboto Condensed",sans-serif}.cta .s{font:500 27px Inter;color:#4a5d70;margin-top:6px}
CSS

def page(body) "<!DOCTYPE html><html><head><meta charset='utf-8'><style>#{CSS}</style></head><body>#{body}</body></html>" end
def top(n) "<div class='top'><div class='brand'>#{LOGO}Hokiweb</div><div class='num'>#{n}/6</div></div>" end
def foot(left = "Seis #{DATE}") "<div class='foot'><span>#{left}</span><span>hokiweb.eu</span></div>" end

SLIDES = {
  "1-hooaeg" => page(top(1) + "<div class='tag'>Kas teadsid?</div><h1>Hooaeg numbrites</h1>
     <div class='grid'><div><b>59</b><span>mängitud mängu</span></div><div><b>548</b><span>väravat</span></div>
     <div><b>9,3</b><span>väravat mängus keskmiselt</span></div><div><b>4</b><span>liigat: Unibet Hokiliiga, Naiste Hokiliiga, U19, U16</span></div></div>" + foot),
  "2-u19" => page(top(2) + "<div class='tag'>U19</div><div class='big'>13,6</div><div class='unit'>väravat mängus</div>
     <p class='sub'>U19 on hooaja kõige väravarikkam liiga. Keskmiselt lüüakse seal peaaegu kaks korda rohkem kui Unibet Hokiliigas.</p>
     <div class='card'>Rekordmäng: <b>HC Everest 14:8 HC Panter</b> – kokku <b>22 väravat</b> ühes mängus.</div>" + foot),
  "3-narva" => page(top(3) + "<div class='tag'>Unibet Hokiliiga</div><div class='big'>35</div><div class='unit'>väravat – Narva PSK on liiga resultatiivseim</div>
     <p class='sub'>Narvast on ka liiga kaks parimat punktikogujat. Liidril on <b>17 punkti</b> (7+10) <b>8 mänguga</b>.</p>
     <div class='card'>Kõige tugevam kaitse: <b>Viru Sputnik</b> – vaid <b>12 lastud väravat</b> 6 mänguga.</div>" + foot),
  "4-pogorelova" => page(top(4) + "<div class='tag'>Naiste Hokiliiga</div><div class='big'>95,9<small>%</small></div><div class='unit'>tõrjeprotsent</div>
     <p class='sub'><b>Arina Pogorelova</b> (HK Roosa Panter) on kõigi nelja liiga parim väravavaht: 169 pealelöögist läks sisse vaid 7.</p>" + foot),
  "5-savosto" => page(top(5) + "<div class='tag'>U19</div><div class='big'>26</div><div class='unit'>punkti vaid 5 mänguga</div>
     <p class='sub'><b>Daniil Savosto</b> (Narva PSK) on U19 resultatiivseim mängija: 13 väravat ja 13 söötu – üle viie punkti mängus.</p>
     <div class='card'>Lisaks: 59 mängust on lisaajale läinud <b>vaid üks</b>.</div>" + foot),
  "6-jalgi" => page(top(6) + "<div class='tag'>Statistika</div><h1>Kõik numbrid ühes kohas</h1>
     <p class='sub'>Tabelid, resultatiivsus, väravavahtide tõrjeprotsent ja iga mängija profiil – uuenevad mängu ajal.</p>
     <div class='cta'><div class='m'>hokiweb.eu</div><div class='s'>Tasuta · ilma reklaamideta · teavitused telefoni</div></div>" + foot("Seis #{DATE}")),
}

FileUtils.mkdir_p(OUT)
SLIDES.each do |name, html|
  f = File.join(TMP, "#{name}.html"); File.write(f, html)
  out = File.join(OUT, "#{name}.png")
  system(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1080,1350",
         "--virtual-time-budget=5000", "--screenshot=#{out}", "file://#{f}", out: File::NULL, err: File::NULL)
  puts "faktid/#{name}.png"
end
FileUtils.rm_rf(TMP)
