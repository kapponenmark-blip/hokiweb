# encoding: utf-8
# Fan carousel for Instagram and Facebook (6 slides, 1080×1350).
# Screenshots from hokiweb.eu (Unibet Hokiliiga, U19): instagram/fannid/src.
# Run: ruby instagram/fannid.rb   → PNG files in instagram/fannid/
require "fileutils"
DIR = __dir__
OUT = File.join(DIR, "fannid")
SRC = File.join(OUT, "src")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP = File.join(DIR, ".tmp-fan"); FileUtils.mkdir_p(TMP)

LOGO = '<svg viewBox="0 0 40 40" class="lg"><circle cx="20" cy="20" r="18" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M8 26 L24 10 M24 10 l4 0 0 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="27" rx="5" ry="2.2" fill="#fff"/></svg>'
LEAGUES = ["Unibet Hokiliiga", "Naiste Hokiliiga", "U19", "U16", "Turniirid"]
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
  .chips{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.chips span{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:10px 22px;font:600 27px Inter}
  .phone{position:absolute;width:460px;height:900px;border-radius:60px;border:15px solid #0b1b2b;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.45);background:#fff}
  .phone img{width:100%;display:block}
  .c{left:50%;margin-left:-245px;bottom:-200px}
  .l{left:70px;bottom:-250px;transform:rotate(-5deg)}
  .r{right:70px;bottom:-200px;transform:rotate(5deg)}
  .push{position:absolute;left:110px;right:110px;z-index:5;background:rgba(245,247,250,.97);color:#0b1b2b;border-radius:30px;padding:22px 26px;display:flex;gap:20px;align-items:center;box-shadow:0 24px 60px rgba(0,0,0,.4)}
  .push img{width:76px;height:76px;border-radius:18px;flex:none}
  .push .a{font:600 22px Inter;color:#5b6b7b;display:flex;justify-content:space-between}.push .t{font:700 30px Inter;margin-top:4px}.push .b{font:500 24px Inter;color:#3a4a5a;margin-top:2px}
  ul.ok{list-style:none;padding:0;margin:40px 0 0;font:500 36px/1.3 Inter}ul.ok li{margin:0 0 22px;padding-left:60px;position:relative}
  ul.ok li:before{content:"✓";position:absolute;left:0;top:-2px;width:42px;height:42px;border-radius:50%;background:#2fbf71;color:#fff;font:700 28px/42px Inter;text-align:center}
  .cta{position:absolute;left:80px;right:80px;bottom:90px;background:#fff;color:#0b1b2b;border-radius:28px;padding:34px 44px;display:flex;gap:30px;align-items:center;box-shadow:0 30px 70px rgba(0,0,0,.35)}
  .cta img{width:130px;height:130px;border-radius:30px}
  .cta .m{font:700 58px "Roboto Condensed",sans-serif}.cta .s{font:500 27px Inter;color:#4a5d70;margin-top:6px}
CSS

ICON = "file://#{File.expand_path('../site/icons/icon-192.png', DIR)}"
def page(body) "<!DOCTYPE html><html><head><meta charset='utf-8'><style>#{CSS}</style></head><body>#{body}</body></html>" end
def src(name) "file://#{SRC}/#{name}.jpg" end
def top(n) "<div class='top'><div class='brand'>#{LOGO}Hokiweb</div><div class='num'>#{n}/6</div></div>" end
def chips(list) "<div class='chips'>#{list.map { |x| "<span>#{x}</span>" }.join}</div>" end
def push(top_px, title, body, ago = "praegu")
  "<div class='push' style='top:#{top_px}px'><img src='#{ICON}'><div style='flex:1'><div class='a'><span>HOKIWEB</span><span>#{ago}</span></div><div class='t'>#{title}</div><div class='b'>#{body}</div></div></div>"
end

SLIDES = {
  "1-hokiweb" => page(top(1) + "<div class='kick'>Hokifännile</div><h1>Kogu Eesti hoki sinu taskus</h1>
     #{chips(LEAGUES)}
     <div class='phone c' style='bottom:-170px'><img src='#{src('u_home')}'></div>"),
  "2-meeskond" => page(top(2) + "<div class='kick'>Lemmikmeeskond</div><h1>Jälgi oma meeskonda</h1>
     <p class='sub'>Koosseis, mängud ja statistika. Vajuta „Teavita“ ja oled alati kursis.</p>
     <div class='phone c' style='bottom:-110px'><img src='#{src('u_team')}'></div>"),
  "3-teavitused" => page(top(3) + "<div class='kick'>Teavitused</div><h1>Ära maga ühtegi väravat maha</h1>
     <p class='sub'>Mängu algus, iga värav ja lõpptulemus tulevad kohe telefoni.</p>
     #{push(600, '🚨 Värav! HC Vipers 7:5 HC Everest', 'Unibet Hokiliiga · P3 29:56')}
     <div class='phone c' style='bottom:-300px'><img src='#{src('u_game')}'></div>"),
  "4-mangijad" => page(top(4) + "<div class='kick'>Lemmikmängijad</div><h1>Jälgi oma lemmikmängijaid</h1>
     <p class='sub'>Iga mängija profiil ja hooaja statistika. Leia otsingust nime järgi.</p>
     <div class='phone l'><img src='#{src('u_player2')}' style='margin-top:-95px'></div><div class='phone r'><img src='#{src('y_player')}' style='margin-top:-95px'></div>"),
  "5-tabelid" => page(top(5) + "<div class='kick'>Tabelid ja statistika</div><h1>Seis ja parimad alati värsked</h1>
     <p class='sub'>Unibet Hokiliiga tabel ja resultatiivsus uuenevad mängu ajal. Nii ka teistes liigades.</p>
     <div class='phone l'><img src='#{src('u_table2')}'></div><div class='phone r'><img src='#{src('u_stats2')}'></div>"),
  "6-rakendus" => page(top(6) + "<div class='kick'>Rakendus ja teavitused</div><h1>Hokiweb on ka äpp</h1>
     <ul class='ok'><li>Lisa telefoni avakuvale nagu äpp</li><li>Push-teavitused väravatest</li><li>Vali liiga, meeskond või üksik mäng</li><li>Tasuta ja ilma reklaamideta</li></ul>
     #{chips(LEAGUES)}
     <div class='cta'><img src='#{ICON}'><div><div class='m'>hokiweb.eu</div><div class='s'>Tasuta · ilma App Store'ita · ET/EN</div></div></div>"),
}

FileUtils.mkdir_p(OUT)
SLIDES.each do |name, html|
  f = File.join(TMP, "#{name}.html"); File.write(f, html)
  out = File.join(OUT, "#{name}.png")
  system(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1080,1350",
         "--virtual-time-budget=5000", "--screenshot=#{out}", "file://#{f}", out: File::NULL, err: File::NULL)
  puts "fannid/#{name}.png"
end
FileUtils.rm_rf(TMP)
