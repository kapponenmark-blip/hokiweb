# Facebook cover (1640×624, shown 820×312 on desktop; phones show only the middle ~1110 px).
# Everything important sits inside the centre safe zone. Run: ruby instagram/facebook.rb
require "fileutils"
DIR = __dir__
SHOTS = File.expand_path("../site/shots", DIR)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT_DIR = File.join(DIR, "facebook"); FileUtils.mkdir_p(OUT_DIR)

feat = [
  ["🔴", "Live-skoor"], ["🔔", "Teavitused"], ["📊", "Mängijad ja statistika"],
  ["🏆", "Turniirid ja play-off"], ["📲", "Rakendus telefoni"],
]
html = <<~HTML
  <!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@700&family=Inter:wght@500;600;700&display=swap');
  html,body{margin:0;width:1640px;height:624px;overflow:hidden}
  body{font-family:Inter,sans-serif;color:#fff;background:linear-gradient(120deg,#0b1b2b 0%,#004b8a 45%,#0072ce 100%);position:relative}
  .safe{position:absolute;left:265px;width:1110px;top:0;bottom:0}
  .txt{position:absolute;left:0;top:92px;width:600px}
  .brand{display:flex;align-items:center;gap:16px;font:700 64px "Roboto Condensed",sans-serif}.brand svg{width:76px;height:76px}
  h1{font:700 52px/1.1 "Roboto Condensed",sans-serif;margin:18px 0 0;color:#e6f2fd}
  .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
  .chips span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:9px 16px;font:600 20px Inter;white-space:nowrap}
  .url{margin-top:24px;font:700 26px Inter;color:#9fd2ff}
  .ph{position:absolute;border-radius:34px;border:9px solid #0b1b2b;overflow:hidden;box-shadow:0 26px 60px rgba(0,0,0,.45);background:#fff}
  .ph img{width:100%;display:block}
  .p1{width:250px;height:520px;left:650px;top:70px;transform:rotate(-4deg)}
  .p2{width:250px;height:520px;left:850px;top:40px;transform:rotate(4deg)}
  .glow{position:absolute;right:-200px;top:-200px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(79,179,232,.35),transparent 65%)}
  </style></head><body><div class="glow"></div>
  <div class="safe">
    <div class="txt">
      <div class="brand"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M8 26 L24 10 M24 10 l4 0 0 4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="27" rx="5" ry="2.2" fill="#fff"/></svg>Hokiweb</div>
      <h1>Eesti hoki ühes kohas</h1>
      <div class="chips">#{feat.map { |i, t| "<span>#{i} #{t}</span>" }.join}</div>
      <div class="url">hokiweb.eu</div>
    </div>
    <div class="ph p1"><img src="file://#{SHOTS}/live.jpg"></div>
    <div class="ph p2"><img src="file://#{SHOTS}/notify.jpg"></div>
  </div></body></html>
HTML
f = File.join(OUT_DIR, ".cover.html"); File.write(f, html)
out = File.join(OUT_DIR, "facebook-cover.png")
system(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1640,624",
       "--virtual-time-budget=5000", "--screenshot=#{out}", "file://#{f}", out: File::NULL, err: File::NULL)
File.delete(f)
FileUtils.cp(File.join(DIR, "avatar.png"), File.join(OUT_DIR, "facebook-profile.png"))
puts out
