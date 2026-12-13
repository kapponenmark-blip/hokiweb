{
const C = Object.assign({ leagues: [] }, window.CONFIG); // leagues, tvUrl and intervals come from /api/status
let DEMO = false;

/* ---------- i18n ---------- */
const T = {
  et: { brand: "Hokiweb", today: "Täna ja live", next: "Järgmised mängud", loading: "Laadin…", tabTable: "Tabel", tabSchedule: "Ajakava", tabStats: "Statistika",
    source: "Andmed", streams: "Otseülekanded", adult: "Täiskasvanud", youth: "Noored", cup: "Turniirid", own: "Oma protokollid",
    team: "Meeskond", gp: "M", w: "V", otw: "VL", otl: "KL", l: "K", goals: "Väravad", diff: "+/-", pts: "P",
    legend: "M – mänge, V – võit, VL – võit lisaajal/karistusvisetega, KL – kaotus lisaajal, K – kaotus, P – punktid",
    upcoming: "Tulemas", played: "Mängitud", all: "Kõik", allTeams: "Kõik meeskonnad",
    scorers: "Resultatiivsus", goalies: "Väravavahid", player: "Mängija", g: "V", a: "S", p: "P", pm: "+/-", pim: "KM",
    sv: "T%", gaa: "LVK", so: "Nullid", sa: "Pealel.",
    watch: "Vaata", watchLive: "Vaata otse", replay: "Järelvaatamine", live: "LIVE", final: "Lõpp", ot: "LA", so2: "KV",
    period: "kolmandik", overtime: "Lisaaeg", goalsH: "Väravad", pens: "Karistused", lineups: "Koosseisud", stats: "Mängu statistika",
    shots: "Pealelöögid", pimT: "Karistusminutid", pp: "Arvuline ülekaal", gk: "Väravavahid", line: "viisik", def: "Kaitse", fwd: "Rünnak",
    noGames: "Mänge pole.", noData: "Andmed puuduvad.", error: "Andmeid ei õnnestunud laadida.", noReport: "Mängu protokoll ilmub mängu alguses.",
    updated: "Uuendatud", emptyNet: "tühi värav", pen: "karistusvise",
    demo: "Demorežiim: näidisandmed seisuga 28.11.2026. Server töötab näidisallikaga; päris andmed tulevad pärast andmeallika ühendamist.",
    privacy: "Privaatsus ja andmed", privContact: "Küsimuste korral kirjuta:",
    privText: "<p>Hokiweb on fänniprojekt, mis koondab Eesti hoki tulemused, tabelid ja koosseisud ühte kohta eesti ja inglise keeles.</p><p>Liigade andmed pärinevad saidilt <a href=\"https://ehs.eestihoki.ee/\">ehs.eestihoki.ee</a>. Otseülekanded on saadaval saidil <a href=\"https://www.eestihoki.tv/\">eestihoki.tv</a>.</p><p>Sait ei kogu külastajate isikuandmeid ega kasuta jälgimisküpsiseid. Mängijate nimed ja statistika on avalikud võistlusandmed.</p><p>Kuu parima hääletusel hoiame hääletuse ajal ainult anonüümset seadme- ja võrgutunnust (räsi), et vältida korduvat hääletamist. Pärast hääletuse lõppu jäävad alles ainult kogusummad.</p><p>Kui oled andmete omanik või soovid, et mõni andmestik või kogu sait eemaldataks, kirjuta meile – teeme seda viivitamata.</p>",
about: "Hokiweb kohta", vote: "🏆 Kuu parim", aboutTitle: "Hokiweb", aboutSub: "Eesti hoki ühes kohas – live, statistika ja teavitused eesti ja inglise keeles.",
aboutFeat: [["live", "Live-skoor", "Kõik liigad täiskasvanutest U16-ni: tulemused, tabelid, ajakava ja protokollid uuenevad mängu ajal ise."], ["player", "Mängija profiil", "Iga mängija number, positsioon, sünniaasta ja hooaja statistika. Väravavahtidel tõrjeprotsent."], ["phone", "Rakendus telefoni", "Lisa Hokiweb avakuvale – avaneb täisekraanil nagu päris rakendus, ilma App Store'ita."], ["bell", "Teavitused", "Värav, mängu algus ja lõpp otse telefoni. Vali ise liiga, meeskond või üksik mäng."]],
tourTitle: "Sinu turniir Hokiwebis", tourSub: "Korraldad turniiri, laagrit või liigat? Teeme sellele oma lehe Hokiwebis.",
tourFeat: ["<b>Live-protokoll</b> – sekretär sisestab väravad, söödud, karistused, pealelöögid ja väravavahi vahetused telefonist või arvutist.", "<b>Koosseisud</b> – mugav koosseisude redaktor, treenerid, nimekirja kleepimine Excelist.", "<b>Ajakava generaator</b> – sisesta kuupäevad, kellaajad ja väljakud, mängud jaotatakse ise.", "<b>Tabel ja statistika</b> – edetabel, resultatiivsus ja väravavahtide statistika arvutatakse automaatselt.", "<b>Teavitused</b> – vanemad ja fännid saavad teate oma meeskonna väravatest.", "<b>Alagrupid ja play-off</b> – alagruppide tabelid, play-off tabel tabeli järgi ristamisi, järgmine ring luuakse võitjatest ise.", "<b>Protokoll PDF-ina</b> – iga mängu ametlik protokoll allkirjaväljadega, valmis printimiseks.", "<b>Sinu kujundus</b> – turniiri logo, värv ja toetajate logod turniirilehel ja protokollides.", "<b>Oma sekretärid</b> – igale turniirile eraldi sisselogimised, kes näevad ainult oma turniiri.", "<b>Kaks keelt</b> – kogu turniirileht eesti ja inglise keeles."],
tourShots: [["console", "Live-protokoll ja väravavahi vahetus"], ["roster", "Koosseisude redaktor"], ["generator", "Ajakava generaator"], ["stats", "Väravavahtide statistika"]],
tourCta: "Küsi pakkumist", tourMail: "Kirjuta meile:", tourSubject: "Turniir Hokiwebis", getApp: "Lisa telefoni", promo: "Korraldad turniiri? Live-protokollid, koosseisud ja ajakava generaator Hokiwebis.", promoBtn: "Loe lähemalt",
groupN: "Alagrupp", noGroup: "Ilma alagrupita", tabPlayoff: "Play-off", winnerOf: "Võitja:", sponsors: "Toetajad", pdf: "Protokoll (PDF)",
stR16: "1/8-finaal", stQF: "Veerandfinaal", stSF: "Poolfinaal", stF: "Finaal", st3P: "Pronksimäng",
inNetNow: "Väravas praegu", emptyNetNow: "Tühi värav",
share: "Jaga", copied: "Link kopeeritud", h2h: "Omavahelised mängud", h2hNone: "Sel hooajal pole meeskonnad veel omavahel kohtunud.", h2hGames: "mängu", search: "Otsing", searchPh: "Mängija või meeskond", searchHint: "Kirjuta vähemalt kaks tähte – otsime kõigist liigadest.", searchNone: "Midagi ei leitud.", teamsH: "Meeskonnad", playersH: "Mängijad",
notifyFor: "Teavita:", thisGame: "See mäng", themeDark: "Tume teema", themeLight: "Hele teema",
install: "Lisa telefoni", appTitle: "Hokiweb rakendus", appSub: "Tasuta, ilma App Store'i ja Google Playta – lisa sait avakuvale.", installNow: "Paigalda Hokiweb",
iosT: "iPhone ja iPad", iosSteps: "<ol><li>Ava see sait <b>Safaris</b>.</li><li>Vajuta allservas nuppu <b>Jaga</b> (ruut noolega üles).</li><li>Keri alla ja vali <b>Lisa avakuvale</b>, siis <b>Lisa</b>.</li><li>Ava Hokiweb avakuvalt. Teavituste jaoks vajuta kellukest (vaja iOS 16.4 või uuemat).</li></ol>",
androidT: "Android", androidSteps: "<ol><li>Ava see sait <b>Chrome'is</b>.</li><li>Vajuta ülal paremal <b>⋮</b> menüüd.</li><li>Vali <b>Lisa avaekraanile</b> või <b>Installi rakendus</b>.</li><li>Ava Hokiweb avaekraanilt ja vajuta kellukest, et teavitused sisse lülitada.</li></ol>",
pcT: "Arvuti", pcSteps: "<ol><li><b>Chrome / Edge:</b> vajuta aadressiribal paigaldamise ikooni (monitor noolega) või menüüs <b>Installi Hokiweb</b>.</li><li><b>Safari (Mac):</b> menüü <b>Fail → Lisa Docki</b>.</li></ol>",
featT: "Mida rakendus oskab",
feats: ["<b>Live-tulemused</b> – kõik liigad täiskasvanutest U16-ni, värskeneb ise.", "<b>Teavitused</b> – väravad, mängu algus ja lõpp: vali liiga, meeskond või üksik mäng kellukesega.", "<b>Protokollid</b> – väravad, söödud, karistused, pealelöögid ja koosseisud.", "<b>Tabelid ja statistika</b> – edetabelid, resultatiivsus ja väravavahid.", "<b>Meeskonnad ja mängijad</b> – koosseisud, logod ja mängijaprofiilid statistikaga.", "<b>Otseülekanded</b> – üks puudutus viib eestihoki.tv ülekandeni.", "<b>Tume ja hele teema</b> – vaheta ülal nupust.", "<b>Täisekraan</b> – avaneb nagu tavaline rakendus, ilma brauseri ribadeta."],
    bellOn: "Teavita", bellOff: "Lülita teavitused välja", bellActive: "Teavitused sees", notifTitle: "Teavitused",
    iosHint: "<p>iPhone'is töötavad teavitused ainult avakuvale lisatud rakenduses.</p><p>1. Vajuta Safaris nuppu <b>Jaga</b> (ruut noolega).<br>2. Vali <b>Lisa avakuvale</b>.<br>3. Ava Hokiweb avakuvalt ja vajuta kellukest uuesti.</p><p>Vajalik on iOS 16.4 või uuem.</p>",
    noPush: "<p>See brauser ei toeta teavitusi. Proovi Chrome'i, Edge'i, Firefoxi või Safarit (iPhone'is avakuvalt).</p>", pushDenied: "<p>Teavitused on keelatud. Luba need brauseri või telefoni seadetes (Seaded → Teavitused → Hokiweb) ja proovi uuesti.</p>", pushError: "<p>Teavituste sisselülitamine ei õnnestunud.</p>",
    coach: "Peatreener", posG: "Väravavaht", posD: "Kaitsja", posF: "Ründaja", position: "Positsioon", seasonStats: "Hooaja statistika", playerNoData: "Mängija andmed pole veel saadaval.", noStats: "Statistika puudub.",
    ga: "LV", ppg: "ÜV", shg: "VV", gwg: "VVV",
    roster: "Koosseis", born: "Sünd.", nation: "Riik", defenders: "Kaitsjad", forwards: "Ründajad", gamesT: "Mängud", vs: "vs", at: "@", W: "V", L: "K", admin: "Sekretäri sisselogimine", teamNoData: "Meeskonna andmed puuduvad.",
    demoGame: "Demo: kõik mängud avavad sama näidisprotokolli (Viru Sputnik – Narva PSK, 03.10.2026)." },
en: { brand: "Hokiweb", today: "Today & live", next: "Upcoming games", loading: "Loading…", tabTable: "Standings", tabSchedule: "Schedule", tabStats: "Stats",
  source: "Data", streams: "Live streams", adult: "Senior", youth: "Youth", cup: "Tournaments", own: "Own reports",
  team: "Team", gp: "GP", w: "W", otw: "OTW", otl: "OTL", l: "L", goals: "Goals", diff: "+/-", pts: "PTS",
  legend: "GP – games played, W – wins, OTW – overtime/shootout wins, OTL – overtime losses, L – losses, PTS – points",
  upcoming: "Upcoming", played: "Played", all: "All", allTeams: "All teams",
  scorers: "Scoring leaders", goalies: "Goaltenders", player: "Player", g: "G", a: "A", p: "P", pm: "+/-", pim: "PIM",
  sv: "SV%", gaa: "GAA", so: "SO", sa: "SA",
  watch: "Watch", watchLive: "Watch live", replay: "Replay", live: "LIVE", final: "Final", ot: "OT", so2: "SO",
  period: "period", overtime: "Overtime", goalsH: "Goals", pens: "Penalties", lineups: "Lineups", stats: "Game stats",
  shots: "Shots on goal", pimT: "Penalty minutes", pp: "Power play", gk: "Goaltenders", line: "line", def: "Defence", fwd: "Forwards",
  noGames: "No games.", noData: "No data.", error: "Could not load data.", noReport: "The game sheet appears when the game starts.",
  updated: "Updated", emptyNet: "empty net", pen: "penalty shot",
  demo: "Demo mode: sample data as of 28.11.2026. The server runs on the demo source; live data appears once a data source is connected.",
  privacy: "Privacy and data", privContact: "For any questions write to:",
  privText: "<p>Hokiweb is a fan project that brings Estonian hockey results, standings and lineups together in one place, in Estonian and English.</p><p>League data comes from <a href=\"https://ehs.eestihoki.ee/\">ehs.eestihoki.ee</a>. Live streams are available at <a href=\"https://www.eestihoki.tv/\">eestihoki.tv</a>.</p><p>The site does not collect visitors' personal data and uses no tracking cookies. Player names and statistics are public competition data.</p><p>For the player-of-the-month vote we keep, while voting is open, only an anonymous device and network identifier (hashed) to prevent repeat voting. After voting closes only the totals remain.</p><p>If you own the data or want any data set or the whole site removed, write to us – we will do it right away.</p>",
about: "About Hokiweb", vote: "🏆 Player of the month", aboutTitle: "Hokiweb", aboutSub: "Estonian hockey in one place – live scores, stats and notifications in Estonian and English.",
aboutFeat: [["live", "Live scores", "Every league from seniors down to U16: scores, standings, schedules and game sheets update by themselves during the game."], ["player", "Player profiles", "Every player's number, position, birth year and season stats. Save percentage for goalies."], ["phone", "Phone app", "Add Hokiweb to your Home Screen – it opens full screen like a real app, no App Store needed."], ["bell", "Notifications", "Goals, game starts and final scores straight to your phone. Pick a league, a team or a single game."]],
tourTitle: "Your tournament on Hokiweb", tourSub: "Running a tournament, camp or league? We will make it its own page on Hokiweb.",
tourFeat: ["<b>Live game sheet</b> – the secretary enters goals, assists, penalties, shots and goalie changes from a phone or computer.", "<b>Rosters</b> – an easy roster editor, coaches, pasting lists from Excel.", "<b>Schedule generator</b> – enter dates, times and rinks, the games are placed for you.", "<b>Standings and stats</b> – the table, scoring leaders and goalie stats are calculated automatically.", "<b>Notifications</b> – parents and fans get their team's goals on their phones.", "<b>Groups and playoffs</b> – group tables, a playoff bracket seeded from the standings, the next round is created from the winners.", "<b>Game sheet as PDF</b> – an official sheet for every game with signature lines, ready to print.", "<b>Your design</b> – tournament logo, colour and sponsor logos on the tournament page and game sheets.", "<b>Your own secretaries</b> – separate sign-ins per tournament that see only their tournament.", "<b>Two languages</b> – the whole tournament page in Estonian and English."],
tourShots: [["console", "Live game sheet and goalie change"], ["roster", "Roster editor"], ["generator", "Schedule generator"], ["stats", "Goalie stats"]],
tourCta: "Ask for an offer", tourMail: "Write to us:", tourSubject: "Tournament on Hokiweb", getApp: "Get the app", promo: "Running a tournament? Live game sheets, rosters and a schedule generator on Hokiweb.", promoBtn: "Learn more",
groupN: "Group", noGroup: "No group", tabPlayoff: "Playoffs", winnerOf: "Winner:", sponsors: "Sponsors", pdf: "Game sheet (PDF)",
stR16: "Round of 16", stQF: "Quarterfinal", stSF: "Semifinal", stF: "Final", st3P: "Bronze game",
inNetNow: "In goal now", emptyNetNow: "Empty net",
share: "Share", copied: "Link copied", h2h: "Head-to-head", h2hNone: "The teams have not met yet this season.", h2hGames: "games", search: "Search", searchPh: "Player or team", searchHint: "Type at least two letters – we search every league.", searchNone: "Nothing found.", teamsH: "Teams", playersH: "Players",
notifyFor: "Notify:", thisGame: "This game", themeDark: "Dark theme", themeLight: "Light theme",
install: "Get the app", appTitle: "Hokiweb app", appSub: "Free, no App Store or Google Play – add the site to your Home Screen.", installNow: "Install Hokiweb",
iosT: "iPhone and iPad", iosSteps: "<ol><li>Open this site in <b>Safari</b>.</li><li>Tap <b>Share</b> at the bottom (the square with an arrow up).</li><li>Scroll down, choose <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open Hokiweb from the Home Screen. For notifications tap a bell (iOS 16.4 or newer).</li></ol>",
androidT: "Android", androidSteps: "<ol><li>Open this site in <b>Chrome</b>.</li><li>Tap the <b>⋮</b> menu at the top right.</li><li>Choose <b>Add to Home screen</b> or <b>Install app</b>.</li><li>Open Hokiweb from the Home screen and tap a bell to turn notifications on.</li></ol>",
pcT: "Computer", pcSteps: "<ol><li><b>Chrome / Edge:</b> click the install icon in the address bar (a monitor with an arrow) or <b>Install Hokiweb</b> in the menu.</li><li><b>Safari (Mac):</b> menu <b>File → Add to Dock</b>.</li></ol>",
featT: "What the app does",
feats: ["<b>Live scores</b> – every league from seniors down to U16, updates by itself.", "<b>Notifications</b> – goals, game starts and final scores: pick a league, a team or a single game with the bell.", "<b>Game sheets</b> – goals, assists, penalties, shots and lineups.", "<b>Standings and stats</b> – tables, scoring leaders and goaltenders.", "<b>Teams and players</b> – rosters, logos and player profiles with stats.", "<b>Live streams</b> – one tap opens the eestihoki.tv stream.", "<b>Dark and light theme</b> – switch with the button at the top.", "<b>Full screen</b> – opens like a normal app, without browser bars."],
  bellOn: "Notify me", bellOff: "Turn notifications off", bellActive: "Notifications on", notifTitle: "Notifications",
  iosHint: "<p>On iPhone notifications work only in the app added to the Home Screen.</p><p>1. In Safari tap <b>Share</b> (the square with an arrow).<br>2. Choose <b>Add to Home Screen</b>.<br>3. Open Hokiweb from the Home Screen and tap the bell again.</p><p>iOS 16.4 or newer is needed.</p>",
  noPush: "<p>This browser does not support notifications. Try Chrome, Edge, Firefox or Safari (on iPhone from the Home Screen).</p>", pushDenied: "<p>Notifications are blocked. Allow them in the browser or phone settings (Settings → Notifications → Hokiweb) and try again.</p>", pushError: "<p>Could not turn notifications on.</p>",
  coach: "Head coach", posG: "Goaltender", posD: "Defenceman", posF: "Forward", position: "Position", seasonStats: "Season stats", playerNoData: "Player data is not available yet.", noStats: "No stats.",
  ga: "GA", ppg: "PPG", shg: "SHG", gwg: "GWG",
  roster: "Roster", born: "Born", nation: "Nat.", defenders: "Defence", forwards: "Forwards", gamesT: "Games", vs: "vs", at: "@", W: "W", L: "L", admin: "Secretary login", teamNoData: "No team data.",
  demoGame: "Demo: every game opens the same sample game sheet (Viru Sputnik – Narva PSK, 03.10.2026)." }
};
const OFF = {
  et: { TRIP: "Jalaga tõkestamine", HOOK: "Kepiga haakimine", SLASH: "Kepiga löömine", ROUGH: "Jõhkrus", CROSS: "Tõukamine kepiga", HOLD: "Kinnihoidmine", INTRF: "Segamine", "HI-ST": "Kõrge kepp", BOARD: "Vastu piiret", CHARG: "Rünnak", FIGHT: "Kaklus", "GA-MI": "Mängust eemaldamine", MISC: "Distsiplinaarkaristus", ELBOW: "Küünarnukk", DELAY: "Mängu viivitamine", "TOO-M": "Liiga palju mängijaid", UNSPO: "Ebasportlik käitumine" },
  en: { TRIP: "Tripping", HOOK: "Hooking", SLASH: "Slashing", ROUGH: "Roughing", CROSS: "Cross-checking", HOLD: "Holding", INTRF: "Interference", "HI-ST": "High-sticking", BOARD: "Boarding", CHARG: "Charging", FIGHT: "Fighting", "GA-MI": "Game misconduct", MISC: "Misconduct", ELBOW: "Elbowing", DELAY: "Delay of game", "TOO-M": "Too many men", UNSPO: "Unsportsmanlike conduct" }
};

let lang = (() => { try { return localStorage.getItem("eh-lang") || C.defaultLang; } catch (e) { return C.defaultLang; } })();
if (!T[lang]) lang = "et"; // an old saved choice (e.g. ru) falls back to Estonian
const t = k => (T[lang] && T[lang][k]) || T.et[k] || k;
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = s => document.querySelector(s);
const lname = l => l[lang] || l.et;
// team logo: collected logos for ehs teams, initials for own teams
const logo = (id, name, cls) => /^\d+$/.test(String(id || ""))
  ? `<img class="lg ${cls || ""}" src="logos/${esc(id)}.png" alt="" loading="lazy" onerror="this.remove()">`
  : `<span class="lg ini ${cls || ""}" aria-hidden="true">${esc(String(name || "?").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase())}</span>`;
const plink = (pid, teamId, text) => pid ? `<button type="button" class="plink" data-player="${esc(pid)}" data-pteam="${esc(teamId)}">${text}</button>` : text;

/* ---------- API: data.js reads Supabase and answers in the old shapes ---------- */
async function api(svc, params) {
  const d = await window.DATA.api(svc, params);
  if (!d || !(d.statusId > 0)) throw new Error((d && d.statusMsg) || "error");
  return d;
}
const rows = r => (r && r.data && r.data.rows) || [];

/* ---------- helpers ---------- */
const pad = n => String(n).padStart(2, "0");
const now = new Date();
const todayStr = () => { const d = new Date(); return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear(); };
const parseD = s => { const [d, m, y] = String(s || "").split("."); return new Date(+y, +m - 1, +d); };
const dKey = g => (g.scheduledDate && g.scheduledDate.value) || "";
const sortKey = g => parseD(dKey(g)).getTime() + (g.scheduledTime ? (+g.scheduledTime.slice(0, 2) * 60 + +g.scheduledTime.slice(3, 5)) * 60000 : 0);
const isFinal = g => g.gameStatus === 4;
const isLive = g => (g.labels && g.labels.includes("LIVE")) || (g.gameStatus > 0 && g.gameStatus !== 4 && dKey(g) === todayStr());
const locale = () => (lang === "en" ? "en-GB" : "et-EE");
const dayLabel = s => new Intl.DateTimeFormat(locale(), { weekday: "long", day: "numeric", month: "long" }).format(parseD(s));
const shortDay = s => new Intl.DateTimeFormat(locale(), { weekday: "short", day: "numeric", month: "numeric" }).format(parseD(s));
const clock = sec => { sec = +sec || 0; return pad(Math.floor(sec / 60)) + ":" + pad(sec % 60); };
function liveLabel(g) {
  const ph = /^P(\d)$/.exec(g.liveTimeGamePhase || "");
  if (ph) return +ph[1] >= 4 ? t("overtime") : ph[1] + ". " + t("period");
  const lt = +g.liveTime || 0;
  if (!lt) return t("live");
  if (lt > 3600) return t("overtime") + " · " + clock(lt);
  return Math.min(3, Math.ceil(lt / 1200)) + ". " + t("period") + " · " + clock(lt);
}
const suffix = g => (g.isShootOut ? " " + t("so2") : g.isOvertime ? " " + t("ot") : "");
const tvIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2.5v11l9-5.5z"/></svg>';
const tvLink = (g, cls) => isFinal(g) ? "" : `<a class="tv ${cls || ""}" href="${esc(C.tvUrl)}" target="_blank" rel="noopener">${tvIcon}${isLive(g) ? t("watchLive") : t("watch")}</a>`;
const leagueById = id => C.leagues.find(l => String(l.id) === String(id));

/* ---------- state ---------- */
const S = { league: null, tab: "table", filter: "upcoming", team: "", sched: {}, last: null };
function readHash() {
  const m = /^#l(\d+)(?:-(table|schedule|stats|playoff))?$/.exec(location.hash);
  if (m && leagueById(m[1])) { S.league = +m[1]; S.tab = m[2] || "table"; }
}
const gameUrl = (div, id) => location.origin + location.pathname + "#g" + div + "-" + encodeURIComponent(id);
async function openFromHash() {
  const m = /^#g(\d+)-(.+)$/.exec(location.hash); if (!m) return false;
  const div = +m[1], id = decodeURIComponent(m[2]);
  if (leagueById(div)) { S.league = div; S.tab = "schedule"; }
  if (!S.sched[div]) { try { S.sched[div] = rows(await api("Schedule", { divisionId: div })).map(g => Object.assign(g, { divisionId: g.divisionId || div })); } catch (e) {} }
  writeHash(); renderNav(); renderLeague();
  TM.id = null; openGame(id, div);
  return true;
}
function writeHash() { const h = "#l" + S.league + "-" + S.tab; if (location.hash !== h) history.replaceState(null, "", location.pathname + location.search + h); }

/* ---------- static text, nav ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => { el.textContent = t(el.dataset.i); });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  if (typeof paintTheme === "function") paintTheme();
  const sb = $("#searchBtn"); if (sb) { sb.innerHTML = searchIcon; sb.setAttribute("aria-label", t("search")); sb.title = t("search"); }
  const il = $("#installLink"); if (il && typeof standalone === "function") il.hidden = standalone();
  $("#demoBar").hidden = !DEMO; if (DEMO) $("#demoBar").textContent = t("demo");
}
function renderNav() {
  let html = "", grp = "";
  C.leagues.forEach(l => {
    if (l.group !== grp) { grp = l.group; html += `<span class="grp">${esc(t(grp))}</span>`; }
    const live = (S.sched[l.id] || []).some(isLive);
    html += `<a href="#l${esc(l.id)}-${S.tab}" data-league="${esc(l.id)}"${String(l.id) === String(S.league) ? ' aria-current="page"' : ""}>${live ? '<span class="dot" aria-hidden="true"></span>' : ""}${esc(lname(l))}</a>`;
  });
  $("#leagueNav").innerHTML = html;
}

/* ---------- live / today strip ---------- */
function gameCard(g) {
  const l = leagueById(g.divisionId), live = isLive(g), fin = isFinal(g);
  const hs = g.homeTeamScore, as = g.awayTeamScore, has = live || fin;
  const hl = fin && hs < as, al = fin && as < hs;
  const status = live ? `<span class="badge live">${esc(liveLabel(g))}</span>` : fin ? `<span class="badge fin">${t("final")}${esc(suffix(g))}</span>` : `<span>${esc(shortDay(dKey(g)))} ${esc(g.scheduledTime)}</span>`;
  return `<div class="gc${live ? " live" : ""}" role="button" tabindex="0" data-game="${esc(g.id)}" data-div="${esc(g.divisionId)}">
    <div class="gc-top"><span>${esc(l ? lname(l) : "")}</span>${status}</div>
    <div class="gc-row${hl ? " lose" : ""}"><span class="tn">${logo(g.homeTeamId, g.homeTeamLongName)}${esc(g.homeTeamLongName)}</span><span class="score">${has ? esc(hs) : ""}</span></div>
    <div class="gc-row${al ? " lose" : ""}"><span class="tn">${logo(g.awayTeamId, g.awayTeamLongName)}${esc(g.awayTeamLongName)}</span><span class="score">${has ? esc(as) : ""}</span></div>
    <div class="gc-foot"><span>${esc((g.location && g.location.longname) || "")}</span>${tvLink(g)}</div></div>`;
}
function renderStrip() {
  const all = Object.values(S.sched).flat();
  const today = todayStr();
  let list = all.filter(g => isLive(g) || dKey(g) === today);
  let title = t("today");
  if (!list.length) {
    title = t("next");
    const nowMs = Date.now();
    list = all.filter(g => !isFinal(g) && sortKey(g) >= nowMs - 3 * 3600e3).sort((a, b) => sortKey(a) - sortKey(b)).slice(0, 10);
  }
  list.sort((a, b) => (isLive(b) - isLive(a)) || sortKey(a) - sortKey(b));
  $("#boardTitle").textContent = title;
  $("#strip").innerHTML = list.length ? list.map(gameCard).join("") : `<p class="empty">${t("noGames")}</p>`;
  $("#updated").textContent = S.last ? t("updated") + " " + pad(S.last.getHours()) + ":" + pad(S.last.getMinutes()) + ":" + pad(S.last.getSeconds()) : "";
}

/* ---------- league views ---------- */
async function renderTable() {
  const r = await api("Standings", { divisionId: S.league });
  const list = rows(r);
  if (!list.length) return `<div class="card err">${t("noData")}</div>`;
  const groups = [...new Set(list.map(x => x.group || ""))];
  if (groups.length > 1 || groups[0]) return groups.map(gr => `<h3 class="grp-h">${gr ? t("groupN") + " " + esc(gr) : t("noGroup")}</h3>` + standTable(list.filter(x => (x.group || "") === gr), true)).join("") + `<p class="legend">${t("legend")}</p>`;
  return standTable(list) + `<p class="legend">${t("legend")}</p>`;
}
function standTable(list) {
  return `<div class="card scroll"><table>
    <thead><tr><th class="t">#</th><th class="t">${t("team")}</th><th>${t("gp")}</th><th>${t("w")}</th><th>${t("otw")}</th><th>${t("otl")}</th><th>${t("l")}</th><th class="hide-s">${t("goals")}</th><th>${t("diff")}</th><th>${t("pts")}</th></tr></thead>
    <tbody>${list.map(x => {
      const d = (+x.goalsFor || 0) - (+x.goalsAgainst || 0);
      return `<tr><td class="t"><span class="rank">${esc(x.tableRank)}</span></td><td class="t"><button type="button" class="tlink" data-team="${esc(x.id)}">${logo(x.id, x.teamLongname)}${esc(x.teamLongname)}</button></td><td>${esc(x.gamesPlayed)}</td><td>${esc(x.gamesWon)}</td><td>${esc(x.gamesWonInOt)}</td><td>${esc(x.gamesLostInOt)}</td><td>${esc(x.gamesLost)}</td><td class="hide-s">${esc(x.goalsFor)}:${esc(x.goalsAgainst)}</td><td>${d > 0 ? "+" + d : d}</td><td class="pts">${esc(x.points)}</td></tr>`;
    }).join("")}</tbody></table></div>`;
}
function schedRow(g) {
  const live = isLive(g), fin = isFinal(g);
  const res = live || fin ? `${esc(g.homeTeamScore)}:${esc(g.awayTeamScore)}<small>${live ? esc(liveLabel(g)) : t("final") + esc(suffix(g))}</small>` : `<small>–</small>`;
  return `<div class="gm${live ? " live" : ""}" role="button" tabindex="0" data-game="${esc(g.id)}" data-div="${esc(g.divisionId || S.league)}">
    <span class="time">${esc(g.scheduledTime)}${bellOn("game", g.id) ? `<i class="gbell" title="${esc(t("bellActive"))}">${bellIcon(true)}</i>` : ""}</span><span class="h">${esc(g.homeTeamLongName)}${logo(g.homeTeamId, g.homeTeamLongName)}</span><span class="res">${res}</span><span class="a">${logo(g.awayTeamId, g.awayTeamLongName)}${esc(g.awayTeamLongName)}</span>
    ${tvLink(g, "tvs") || "<span></span>"}<span class="loc">${g.stage ? `<b class="stg">${esc(stageName(g.stage))}</b> · ` : ""}${esc((g.location && g.location.longname) || "")}</span></div>`;
}
async function renderSchedule() {
  let list = S.sched[S.league];
  if (!list) { list = rows(await api("Schedule", { divisionId: S.league })); S.sched[S.league] = list; }
  const teams = [...new Set(list.flatMap(g => [g.homeTeamLongName, g.awayTeamLongName]))].sort();
  if (S.team && !teams.includes(S.team)) S.team = "";
  let f = list.filter(g => !S.team || g.homeTeamLongName === S.team || g.awayTeamLongName === S.team);
  if (S.filter === "upcoming") f = f.filter(g => !isFinal(g));
  if (S.filter === "played") f = f.filter(g => isFinal(g) || isLive(g)).reverse();
  const days = [];
  f.forEach(g => { const k = dKey(g); let d = days[days.length - 1]; if (!d || d.k !== k) days.push(d = { k, g: [] }); d.g.push(g); });
  const seg = ["upcoming", "played", "all"].map(k => `<button type="button" data-filter="${k}" aria-pressed="${S.filter === k}">${t(k)}</button>`).join("");
  return `<div class="filters"><div class="seg">${seg}</div>
    <select id="teamSel" aria-label="${t("team")}"><option value="">${t("allTeams")}</option>${teams.map(x => `<option${x === S.team ? " selected" : ""}>${esc(x)}</option>`).join("")}</select></div>
    ${days.length ? days.map(d => `<div class="day"><h3>${esc(dayLabel(d.k))}</h3><div class="card">${d.g.map(schedRow).join("")}</div></div>`).join("") : `<div class="card err">${t("noGames")}</div>`}`;
}
async function renderStats() {
  const [fp, gk] = await Promise.all([api("LeaderFieldPlayers", { divisionId: S.league }).catch(() => null), api("LeaderGoalkeepers", { divisionId: S.league }).catch(() => null)]);
  const p = rows(fp).slice(0, 20), g = rows(gk).filter(x => +x.shotsAgainst > 0).slice(0, 12);
  const nm = x => plink(x.id, x.teamId, `${esc(x.playerFirstname)} ${esc(x.playerLastname)}`);
  const tp = p.length ? `<table><thead><tr><th class="t">${t("player")}</th><th class="t hide-s">${t("team")}</th><th>${t("gp")}</th><th>${t("g")}</th><th>${t("a")}</th><th>${t("p")}</th><th class="hide-s">${t("pm")}</th><th>${t("pim")}</th></tr></thead><tbody>
    ${p.map(x => `<tr><td class="t">${nm(x)}<div class="note">#${esc(x.playerJerseyNr)} · ${esc(x.teamShortname)}</div></td><td class="t hide-s">${esc(x.teamShortname)}</td><td>${esc(x.gamesPlayed)}</td><td>${esc(x.goals)}</td><td>${esc(x.assists)}</td><td class="pts">${esc(x.points)}</td><td class="hide-s">${esc(x.plusMinus)}</td><td>${esc(x.penaltyMinutes)}</td></tr>`).join("")}</tbody></table>` : `<p class="err">${t("noData")}</p>`;
  const tg = g.length ? `<table><thead><tr><th class="t">${t("player")}</th><th>${t("gp")}</th><th class="hide-s">${t("sa")}</th><th>${t("sv")}</th><th>${t("gaa")}</th><th>${t("so")}</th></tr></thead><tbody>
    ${g.map(x => `<tr><td class="t">${nm(x)}<div class="note">#${esc(x.playerJerseyNr)} · ${esc(x.teamShortname)}</div></td><td>${esc(x.gamesPlayed)}</td><td class="hide-s">${esc(x.shotsAgainst)}</td><td class="pts">${esc(x.savePercentage)}</td><td>${esc(x.goalsAgainstAverage)}</td><td>${esc(x.shutOuts)}</td></tr>`).join("")}</tbody></table>` : `<p class="err">${t("noData")}</p>`;
  return `<div class="two"><div class="card scroll"><h3>${t("scorers")}</h3>${tp}</div><div class="card scroll"><h3>${t("goalies")}</h3>${tg}</div></div>`;
}
/* ---------- playoff bracket ---------- */
const STAGES = ["R16", "QF", "SF", "F"];
const stageName = st => { const [k, n] = String(st || "").split(":"); return t("st" + k) + (n && k !== "F" && k !== "3P" ? " " + n : ""); };
async function renderPlayoff() {
  let list = S.sched[S.league];
  if (!list) { list = rows(await api("Schedule", { divisionId: S.league })); S.sched[S.league] = list; }
  const po = list.filter(g => g.stage);
  const present = STAGES.filter(k => po.some(g => g.stage.split(":")[0] === k));
  if (!present.length) return `<div class="card err">${t("noData")}</div>`;
  const first = STAGES.indexOf(present[0]);
  let slots = Math.max(...po.filter(g => g.stage.startsWith(present[0] + ":")).map(g => +g.stage.split(":")[1] || 1));
  slots = Math.pow(2, Math.ceil(Math.log2(Math.max(1, slots))));
  const winner = gs => { const f = gs.filter(isFinal); if (!f.length) return null; const g = f[f.length - 1]; return +g.homeTeamScore > +g.awayTeamScore ? String(g.homeTeamId) : +g.awayTeamScore > +g.homeTeamScore ? String(g.awayTeamId) : null; };
  const card = (st, n, prev) => {
    const gs = po.filter(g => g.stage === st + ":" + n).sort((a, b) => sortKey(a) - sortKey(b));
    if (!gs.length) return `<div class="pcard tbd"><div class="pst">${esc(stageName(st + ":" + n))}</div><div class="pt">${prev ? esc(t("winnerOf") + " " + stageName(prev + ":" + (2 * n - 1))) : "?"}</div><div class="pt">${prev ? esc(t("winnerOf") + " " + stageName(prev + ":" + (2 * n))) : "?"}</div></div>`;
    const g = gs[gs.length - 1], w = winner(gs), done = isFinal(g) || isLive(g);
    const line = (id, name, sc) => `<div class="pt${w === String(id) ? " win" : w ? " lose" : ""}">${logo(id, name)}<span class="pn">${esc(name)}</span><b>${done ? esc(sc) : ""}</b></div>`;
    return `<div class="pcard${isLive(g) ? " live" : ""}" role="button" tabindex="0" data-game="${esc(g.id)}" data-div="${esc(S.league)}"><div class="pst">${esc(stageName(g.stage))} · ${isLive(g) ? esc(liveLabel(g)) : isFinal(g) ? t("final") + esc(suffix(g)) : esc(shortDay(dKey(g)) + " " + (g.scheduledTime || ""))}</div>
      ${line(g.homeTeamId, g.homeTeamLongName, g.homeTeamScore)}${line(g.awayTeamId, g.awayTeamLongName, g.awayTeamScore)}</div>`;
  };
  let cols = "", n = slots;
  for (let i = first; i < STAGES.length; i++, n = Math.max(1, n / 2)) {
    const st = STAGES[i];
    cols += `<div class="pcol"><h3>${t("st" + st)}</h3>${Array.from({ length: n }, (_, k) => card(st, k + 1, i > first ? STAGES[i - 1] : null)).join("")}
      ${st === "F" && po.some(g => g.stage.startsWith("3P")) ? `<h3 style="margin-top:18px">${t("st3P")}</h3>${card("3P", 1, null)}` : ""}</div>`;
    if (st === "F") break;
  }
  return `<div class="bracket scroll">${cols}</div>`;
}
/* ---------- tournament branding: logo, colour, sponsors ---------- */
const safeImg = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || ""));
const safeUrl = u => /^https?:\/\/[^\s"'<>]+$/i.test(String(u || ""));
function sponsorStrip(l) {
  const sp = (l.sponsors || []).filter(x => x && (x.name || safeImg(x.logo)));
  if (!sp.length) return "";
  return `<div class="sp-h">${t("sponsors")}</div><div class="sp-row">${sp.map(x => { const inner = safeImg(x.logo) ? `<img src="${esc(x.logo)}" alt="${esc(x.name || "")}" loading="lazy">` : `<span>${esc(x.name)}</span>`; return safeUrl(x.url) ? `<a href="${esc(x.url)}" target="_blank" rel="noopener sponsored">${inner}</a>` : `<span class="sp">${inner}</span>`; }).join("")}</div>`;
}
let viewToken = 0;
async function renderLeague() {
  const l = leagueById(S.league);
  $("#leagueTitle").innerHTML = l ? (safeImg(l.logo) ? `<img class="tour-logo" src="${esc(l.logo)}" alt="">` : "") + esc(lname(l)) : "";
  const band = document.querySelector(".band.league"); band.style.setProperty("--accent", /^#[0-9a-f]{6}$/i.test((l && l.color) || "") ? l.color : "");
  band.classList.toggle("branded", !!(l && /^#[0-9a-f]{6}$/i.test(l.color || "")));
  const sp = $("#sponsorBar"); sp.innerHTML = l ? sponsorStrip(l) : ""; sp.hidden = !sp.innerHTML;
  const hasPo = !!(l && l.source === "manual" && Object.values(window.DATA.own.games).some(g => +g.league === +l.id && g.stage));
  const pt = document.querySelector('#tabs [data-tab="playoff"]'); if (pt) pt.hidden = !hasPo;
  if (S.tab === "playoff" && !hasPo) S.tab = "table";
  $("#leagueBell").innerHTML = l ? bellBtn("league", l.id) : "";
  document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === S.tab)));
  const my = ++viewToken, v = $("#view");
  if (!v.innerHTML) v.innerHTML = `<p class="err">${t("loading")}</p>`;
  try {
    const html = await (S.tab === "schedule" ? renderSchedule() : S.tab === "stats" ? renderStats() : S.tab === "playoff" ? renderPlayoff() : renderTable());
    if (my === viewToken) v.innerHTML = html;
  } catch (e) { if (my === viewToken) v.innerHTML = `<div class="card err">${t("error")} (${esc(e.message)})</div>`; }
}

/* ---------- game sheet ---------- */
const G = { id: null, div: null, timer: null };
const pName = p => p ? `${esc(p.playerFirstname)} ${esc(p.playerLastname)}` : "";
function lineup(fp, gk, teamId) {
  const lines = {};
  (fp || []).forEach(p => { const k = +p.lineupLine || 0; (lines[k] = lines[k] || { d: [], f: [] })[/D$/.test(p.position) ? "d" : "f"].push(p); });
  const chip = p => p.id && teamId != null ? `<button type="button" class="chip" data-player="${esc(p.id)}" data-pteam="${esc(teamId)}"><i>${esc(p.playerJerseyNr)}</i>${esc(p.playerLastname)}${+p.goals || +p.assists ? `<em>${esc(p.goals)}+${esc(p.assists)}</em>` : ""}</button>`
    : `<span><i>${esc(p.playerJerseyNr)}</i>${esc(p.playerLastname)}${+p.goals || +p.assists ? `<em>${esc(p.goals)}+${esc(p.assists)}</em>` : ""}</span>`;
  const order = { LD: 0, RD: 1, LF: 0, C: 1, RF: 2 };
  const srt = a => a.sort((x, y) => (order[x.position] ?? 5) - (order[y.position] ?? 5));
  let h = `<div class="ln"><b>${t("gk")}</b><div class="pl">${(gk || []).map(p => { const inner = `${+p.inNet ? `<span class="netdot" title="${esc(t("inNetNow"))}"></span>` : ""}<i>${esc(p.playerJerseyNr)}</i>${esc(p.playerLastname)}${+p.shotsAgainst ? `<em>${esc(p.savePercentage)}%</em>` : ""}`; return p.id && teamId != null ? `<button type="button" class="chip${+p.inNet ? " innet" : ""}" data-player="${esc(p.id)}" data-pteam="${esc(teamId)}">${inner}</button>` : `<span>${inner}</span>`; }).join("")}</div></div>`;
  Object.keys(lines).sort((a, b) => (+a || 9) - (+b || 9)).forEach(k => {
    const L = lines[k];
    h += `<div class="ln"><b>${+k ? esc(k) + ". " + t("line") : "—"}</b><div class="pl">${srt(L.d).map(chip).join("")}${srt(L.f).map(chip).join("")}</div></div>`;
  });
  return h;
}
function events(d, kind) {
  const H = d["home" + kind] || [], A = d["away" + kind] || [];
  const all = H.map(e => [e, "home"]).concat(A.map(e => [e, "away"])).sort((a, b) => String(a[0].gameTimeFormatted).padStart(6, "0").localeCompare(String(b[0].gameTimeFormatted).padStart(6, "0")));
  if (!all.length) return `<p class="note">—</p>`;
  const hn = d.gameData.homeTeamLongname, an = d.gameData.awayTeamLongname;
  return all.map(([e, side]) => {
    const team = side === "home" ? hn : an;
    if (kind === "Goals") {
      const as = [e.assistBy, e.assist2By].filter(Boolean).map(pName).join(", ");
      const tags = [e.gameStrength && e.gameStrength !== "EQ" ? e.gameStrength : "", e.isEmptyNet ? t("emptyNet") : "", e.isPenaltyShot ? t("pen") : ""].filter(Boolean).join(", ");
      return `<div class="ev ${side}"><span class="tt">${esc(e.gameTimeFormatted)}</span><span class="sc">${esc(e.newScore)}</span><span class="who">${pName(e.scoredBy)} <small>(${esc(team)})</small>${as ? `<br><small>${as}</small>` : ""}${tags ? ` <small>· ${esc(tags)}</small>` : ""}</span></div>`;
    }
    const off = (OFF[lang] && OFF[lang][e.offence]) || e.offence || "";
    return `<div class="ev ${side}"><span class="tt">${esc(e.gameTimeFormatted)}</span><span class="sc">${esc(Math.round((+e.penaltyLength || 0) / 60))}'</span><span class="who">${pName(e.offender)} <small>(${esc(team)})</small><br><small>${esc(off)}</small></span></div>`;
  }).join("");
}
function sheet(d, g) {
  const gd = d.gameData || {}, hs = d.homeTeamStats || {}, as = d.awayTeamStats || {};
  const sg = g || {};
  const live = g ? isLive(g) : (gd.gameStatus > 0 && gd.gameStatus !== 4);
  const per = [sg.periodResults1, sg.periodResults2, sg.periodResults3, sg.periodResultsOT].filter(x => x && x !== "");
  if (sg.shootout) per.push(t("so2") + ": " + (sg.shootout === "home" ? sg.homeTeamLongName : sg.awayTeamLongName));
  const lg = leagueById(sg.divisionId || G.div);
  const meta = [lg ? lname(lg) : gd.divisionLongname, sg.stage ? stageName(sg.stage) : "", sg.scheduledDate ? dayLabel(dKey(sg)) : "", sg.scheduledTime, (sg.location && sg.location.longname) || (gd.location && gd.location.longname)].filter(Boolean).map(esc).join(" · ");
  const status = live ? `<span class="badge live">${esc(liveLabel(sg))}</span>` : gd.gameStatus === 4 ? `<span class="badge fin">${t("final")}${esc(suffix(sg))}</span>` : "";
  const tv = `<a class="tv" href="${esc(C.tvUrl)}" target="_blank" rel="noopener">${tvIcon}${live ? t("watchLive") : gd.gameStatus === 4 ? t("replay") : t("watch")}</a>`;
  const started = gd.gameStatus > 0;
  return `<div class="g-head"><div class="g-meta">${meta}</div>
    <div class="g-score"><div class="tm" id="gTitle">${logo(sg.homeTeamId, gd.homeTeamLongname || sg.homeTeamLongName, "big-lg")}${esc(gd.homeTeamLongname || sg.homeTeamLongName)}</div><div class="big">${started ? esc(gd.homeTeamScore) + ":" + esc(gd.awayTeamScore) : "–:–"}</div><div class="tm">${esc(gd.awayTeamLongname || sg.awayTeamLongName)}${logo(sg.awayTeamId, gd.awayTeamLongname || sg.awayTeamLongName, "big-lg")}</div></div>
    <div class="g-per">${status}${per.map(x => `<span>${esc(x)}</span>`).join("")}</div><div class="g-acts">${tv}${G.id ? `<button type="button" class="tv share" data-share="1">${shareIcon}<span>${t("share")}</span></button>${lg && lg.source === "manual" ? `<a class="tv share" href="print.html#g${esc(sg.divisionId || G.div)}-${encodeURIComponent(G.id)}" target="_blank" rel="noopener">${pdfIcon}<span>${t("pdf")}</span></a>` : ""}` : ""}</div>
    ${G.id ? (() => { const dv = sg.divisionId || G.div; return `<div class="g-bells"><span>${t("notifyFor")}</span>${gd.gameStatus !== 4 ? bellBtn("game", G.id, t("thisGame")) : ""}${sg.homeTeamId != null ? bellBtn("team", dv + ":" + sg.homeTeamId, sg.homeTeamLongName || gd.homeTeamLongname) : ""}${sg.awayTeamId != null ? bellBtn("team", dv + ":" + sg.awayTeamId, sg.awayTeamLongName || gd.awayTeamLongname) : ""}</div>`; })() : ""}</div>
    ${DEMO && !sg.manual ? `<div class="g-sec note">${t("demoGame")}</div>` : ""}
    ${started ? `<div class="g-sec"><h3>${t("goalsH")}</h3>${events(d, "Goals")}</div>
    <div class="g-sec"><h3>${t("stats")}</h3><div class="tstat">
      <div>${esc(hs.shotsOnGoal)}</div><div>${t("shots")}</div><div>${esc(as.shotsOnGoal)}</div>
      <div>${esc(hs.penaltyMinutes)}</div><div>${t("pimT")}</div><div>${esc(as.penaltyMinutes)}</div>
      <div>${esc(hs.powerplayGoals)}/${esc(hs.powerplayOpportunities)}</div><div>${t("pp")}</div><div>${esc(as.powerplayGoals)}/${esc(as.powerplayOpportunities)}</div></div></div>` : ""}
    <div class="g-sec"><h3>${t("lineups")}</h3>${(d.homeFieldPlayers || []).length || (d.awayFieldPlayers || []).length ? `<div class="lineups">
      <div><h4>${esc(gd.homeTeamLongname)}</h4>${lineup(d.homeFieldPlayers, d.homeGoalKeepers, sg.homeTeamId)}</div>
      <div><h4>${esc(gd.awayTeamLongname)}</h4>${lineup(d.awayFieldPlayers, d.awayGoalKeepers, sg.awayTeamId)}</div></div>` : `<p class="note">${t("noReport")}</p>`}</div>
    ${started ? `<div class="g-sec"><h3>${t("pens")}</h3>${events(d, "Penalties")}</div>` : ""}
    ${h2h(sg)}
    ${lg && lg.sponsors && lg.sponsors.length ? `<div class="g-sec sponsors">${sponsorStrip(lg)}</div>` : ""}`;
}
const netIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 20V8l3-4h12l3 4v12M3 8h18M7 4v16M17 4v16M3 14h18"/></svg>';
function netLine(n, sg) {
  const one = (x, teamId) => !x ? `<span class="nt">–</span>` : x.empty ? `<span class="nt empty">${t("emptyNetNow")}</span>`
    : `<button type="button" class="nt" data-player="${esc(x.id)}" data-pteam="${esc(teamId)}"><i>#${esc(x.nr)}</i> ${esc(x.first)} ${esc(x.last)}</button>`;
  return `<div class="g-net"><span class="nl">${netIcon}${t("inNetNow")}</span><div class="nr">${one(n.home, sg.homeTeamId)}<span class="sep">·</span>${one(n.away, sg.awayTeamId)}</div></div>`;
}
const pdfIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M6 2h9l5 5v15H6z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M14 2v6h6M9 13h6M9 17h6"/></svg>';
/* ---------- head-to-head: the two teams' other games this season ---------- */
function h2h(sg) {
  if (!sg || sg.homeTeamId == null) return "";
  const div = sg.divisionId || G.div, a = String(sg.homeTeamId), b = String(sg.awayTeamId);
  const list = (S.sched[div] || []).filter(g => String(g.id) !== String(sg.id) && ((String(g.homeTeamId) === a && String(g.awayTeamId) === b) || (String(g.homeTeamId) === b && String(g.awayTeamId) === a))).sort((x, y) => sortKey(x) - sortKey(y));
  if (!list.length) return `<div class="g-sec"><h3>${t("h2h")}</h3><p class="note">${t("h2hNone")}</p></div>`;
  const w = { [a]: 0, [b]: 0 }; let gf = { [a]: 0, [b]: 0 };
  list.filter(isFinal).forEach(g => { const hs = +g.homeTeamScore, as = +g.awayTeamScore, h = String(g.homeTeamId), aw = String(g.awayTeamId); gf[h] += hs; gf[aw] += as; if (hs > as) w[h]++; else if (as > hs) w[aw]++; });
  const played = list.filter(isFinal).length;
  const sum = played ? `<div class="h2h-sum"><div><b>${w[a]}</b><span>${esc(sg.homeTeamLongName)}</span></div><div class="mid">${played} ${t("h2hGames")}<br>${gf[a]}:${gf[b]}</div><div><b>${w[b]}</b><span>${esc(sg.awayTeamLongName)}</span></div></div>` : "";
  return `<div class="g-sec"><h3>${t("h2h")}</h3>${sum}<div class="card">${list.map(g => `<div class="gm tg" role="button" tabindex="0" data-game="${esc(g.id)}" data-div="${esc(div)}">
      <span class="time">${esc(dKey(g).slice(0, 5))}</span><span class="h">${esc(g.homeTeamLongName)} – ${esc(g.awayTeamLongName)}</span>
      <span class="res">${isFinal(g) || isLive(g) ? `${esc(g.homeTeamScore)}:${esc(g.awayTeamScore)}<small>${isLive(g) ? esc(liveLabel(g)) : t("final") + esc(suffix(g))}</small>` : `<small>${esc(g.scheduledTime || "")}</small>`}</span></div>`).join("")}</div></div>`;
}
const shareIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>';
async function shareGame(btn) {
  const g = findGame(G.id, G.div) || {};
  const url = gameUrl(G.div, G.id);
  const text = g.homeTeamLongName ? (isFinal(g) || isLive(g) ? `${g.homeTeamLongName} ${g.homeTeamScore}:${g.awayTeamScore} ${g.awayTeamLongName}${isLive(g) ? " (" + liveLabel(g) + ")" : ""}` : `${g.homeTeamLongName} – ${g.awayTeamLongName}, ${dKey(g)} ${g.scheduledTime || ""}`) : "Hokiweb";
  if (navigator.share) { try { await navigator.share({ title: "Hokiweb", text, url }); } catch (e) {} return; }
  try { await navigator.clipboard.writeText(text + " " + url); const sp = btn.querySelector("span"); sp.textContent = t("copied"); setTimeout(() => { sp.textContent = t("share"); }, 2000); } catch (e) { prompt(t("share"), url); }
}
const findGame = (id, div) => (S.sched[div] || []).find(g => String(g.id) === String(id));
async function loadGame() {
  const g = findGame(G.id, G.div);
  try {
    const r = await api("GetGameReport", { divisionId: G.div, gameId: G.id });
    $("#gBody").innerHTML = sheet(r.data || {}, g);
  } catch (e) {
    const gd = g ? { homeTeamLongname: g.homeTeamLongName, awayTeamLongname: g.awayTeamLongName, gameStatus: g.gameStatus, homeTeamScore: g.homeTeamScore, awayTeamScore: g.awayTeamScore } : {};
    $("#gBody").innerHTML = sheet({ gameData: gd }, g);
  }
  clearTimeout(G.timer);
  if (g && isLive(g) && $("#game").open) G.timer = setTimeout(loadGame, C.refreshLive * 1000);
}
/* ---------- team: roster, stats, games ---------- */
const TM = { id: null, div: null, tab: "roster", data: null };
const isDef = p => p.position === "D" || /D$/.test(p.position || "");
const wl = g => { const v = String(g.gameVictoryState || ""); if (!v || +g.status !== 4) return ""; const win = /W/.test(v); const ex = /SO/.test(v) || +g.isShootout ? " " + t("so2") : /OT/.test(v) || +g.isOvertime ? " " + t("ot") : ""; return `<small class="wl ${win ? "w" : "l"}">${t(win ? "W" : "L")}${ex}</small>`; };
function teamView() {
  const d = TM.data || {}, td = d.teamData || {};
  const lg = leagueById(TM.div);
  const tabs = ["roster", "stats", "games"].map(k => `<button type="button" role="tab" data-ttab="${k}" aria-selected="${TM.tab === k}">${t(k === "roster" ? "roster" : k === "stats" ? "tabStats" : "gamesT")}</button>`).join("");
  let body = "";
  if (!d.teamRoster && !d.playerStats) body = `<p class="note">${t("teamNoData")}</p>`;
  else if (TM.tab === "roster") {
    const R = d.teamRoster || [];
    const grp = [["gk", R.filter(p => p.position === "G")], ["defenders", R.filter(isDef)], ["forwards", R.filter(p => p.position !== "G" && !isDef(p))]];
    body = grp.filter(g => g[1].length).map(([k, list]) => `<h3>${t(k)}</h3><div class="card scroll"><table><thead><tr><th class="t">#</th><th class="t">${t("player")}</th><th>${t("born")}</th><th>${t("nation")}</th></tr></thead><tbody>
      ${list.slice().sort((a, b) => (+a.playerJerseyNr || 999) - (+b.playerJerseyNr || 999)).map(p => `<tr><td class="t">${esc(p.playerJerseyNr)}</td><td class="t">${plink(p.id, TM.id, `${esc(p.playerFirstname)} ${esc(p.playerLastname)}`)}</td><td>${esc(((p.birthdate && p.birthdate.value) || "").slice(0, 4))}</td><td>${esc(p.nation)}</td></tr>`).join("")}</tbody></table></div>`).join("") || `<p class="note">${t("noData")}</p>`;
  } else if (TM.tab === "stats") {
    const P = (d.playerStats || []).slice().sort((a, b) => b.points - a.points || b.goals - a.goals), G = (d.goalkeeperStats || []).filter(x => +x.gamesPlayed > 0);
    body = (P.length ? `<div class="card scroll"><table><thead><tr><th class="t">${t("player")}</th><th>${t("gp")}</th><th>${t("g")}</th><th>${t("a")}</th><th>${t("p")}</th><th class="hide-s">${t("pm")}</th><th>${t("pim")}</th></tr></thead><tbody>
      ${P.map(x => `<tr><td class="t">${plink(x.id, TM.id, `${esc(x.playerFirstname)} ${esc(x.playerLastname)}`)} <span class="note">#${esc(x.playerJerseyNr)}</span></td><td>${esc(x.gamesPlayed)}</td><td>${esc(x.goals)}</td><td>${esc(x.assists)}</td><td class="pts">${esc(x.points)}</td><td class="hide-s">${esc(x.plusMinus)}</td><td>${esc(x.penaltyMinutes)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="note">${t("noData")}</p>`)
      + (G.length ? `<h3>${t("goalies")}</h3><div class="card scroll"><table><thead><tr><th class="t">${t("player")}</th><th>${t("gp")}</th><th>${t("sa")}</th><th>${t("sv")}</th><th>${t("gaa")}</th></tr></thead><tbody>
      ${G.map(x => `<tr><td class="t">${plink(x.id, TM.id, `${esc(x.playerFirstname)} ${esc(x.playerLastname)}`)}</td><td>${esc(x.gamesPlayed)}</td><td>${esc(x.shotsAgainst)}</td><td class="pts">${esc(x.savePercentage)}</td><td>${esc(x.goalsAgainstAverage)}</td></tr>`).join("")}</tbody></table></div>` : "");
  } else {
    const list = d.games || [];
    body = list.length ? `<div class="card">${list.map(g => `<div class="gm tg" role="button" tabindex="0" data-game="${esc(g.id)}" data-div="${esc(TM.div)}">
      <span class="time">${esc(((g.scheduledDate && g.scheduledDate.value) || "").slice(0, 5))}</span>
      <span class="h">${g.isHomeGame ? t("vs") : t("at")} ${esc(g.opponentTeamLongname)}</span>
      <span class="res">${+g.status > 0 ? esc(g.score || "–") : "–"}${wl(g)}</span></div>`).join("")}</div>` : `<p class="note">${t("noGames")}</p>`;
  }
  return `<div class="g-head"><div class="g-meta">${esc(lg ? lname(lg) : "")}</div><div class="tteam" id="gTitle">${logo(TM.id, td.teamLongname, "big-lg")}${esc(td.teamLongname || "")}</div>${td.coach ? `<div class="g-meta" style="margin:8px 0 0">${t("coach")}: ${esc(td.coach)}</div>` : ""}<div style="margin-top:12px">${bellBtn("team", TM.div + ":" + TM.id)}</div></div>
    <div class="g-sec"><div class="tabs" role="tablist">${tabs}</div>${body}</div>`;
}
/* ---------- player profile ---------- */
const PL = { id: null };
const posName = p => p === "G" ? t("posG") : /D$/.test(p || "") ? t("posD") : p ? t("posF") : "";
async function openPlayer(pid, teamId, div) {
  const fromTeam = TM.id && String(TM.id) === String(teamId) ? { ...TM } : null;
  PL.id = pid; clearTimeout(G.timer); G.id = null;
  $("#gBody").innerHTML = `<div class="g-head"><div class="g-meta">${t("loading")}</div></div>`;
  const dlg = $("#game"); if (!dlg.open) dlg.showModal();
  let p = null; try { p = await window.DATA.player(div, teamId, pid); } catch (e) { p = null; }
  if (PL.id !== pid) return;
  const lg = leagueById(div);
  const back = fromTeam ? `<button type="button" class="back" data-backteam="${esc(teamId)}">‹ ${esc(p ? p.team : "")}</button>` : "";
  if (!p) { $("#gBody").innerHTML = `<div class="g-head">${back}<div class="g-meta">${t("playerNoData")}</div></div>`; return; }
  const sk = p.skater, gk = p.goalie;
  const cell = (v, l) => `<div><b>${esc(v == null || v === "" ? "–" : v)}</b><span>${l}</span></div>`;
  const stats = gk ? `<div class="pstats">${cell(gk.gamesPlayed, t("gp"))}${cell(gk.shotsAgainst, t("sa"))}${cell(gk.goalsAgainst, t("ga"))}${cell(gk.savePercentage, t("sv"))}${cell(gk.goalsAgainstAverage, t("gaa"))}${gk.shutOuts != null ? cell(gk.shutOuts, t("so")) : ""}</div>`
    : sk ? `<div class="pstats">${cell(sk.gamesPlayed, t("gp"))}${cell(sk.goals, t("g"))}${cell(sk.assists, t("a"))}${cell(sk.points, t("p"))}${sk.plusMinus !== "" && sk.plusMinus != null ? cell(sk.plusMinus, t("pm")) : ""}${cell(sk.penaltyMinutes, t("pim"))}${sk.powerplayGoals != null ? cell(sk.powerplayGoals, t("ppg")) : ""}${sk.shorthandedGoals != null ? cell(sk.shorthandedGoals, t("shg")) : ""}${sk.gameWinningGoals != null ? cell(sk.gameWinningGoals, t("gwg")) : ""}</div>`
    : `<p class="note">${t("noStats")}</p>`;
  $("#gBody").innerHTML = `<div class="g-head">${back}
      <div class="g-meta">${logo(teamId, p.team)} ${esc(p.team)} · ${esc(lg ? lname(lg) : "")}</div>
      <div class="pnum">${esc(p.nr)}</div>
      <div class="tteam" id="gTitle">${esc(p.first)} ${esc(p.last)}</div>
      <div class="g-meta" style="margin-top:6px">${esc(posName(p.pos))}</div></div>
    <div class="g-sec"><div class="pinfo">${cell(p.born, t("born"))}${cell(p.nation, t("nation"))}${cell(posName(p.pos), t("position"))}</div></div>
    <div class="g-sec"><h3>${t("seasonStats")}</h3>${stats}</div>`;
}
async function openTeam(id, div) {
  Object.assign(TM, { id, div, tab: "roster", data: null });
  clearTimeout(G.timer); G.id = null;
  $("#gBody").innerHTML = `<div class="g-head"><div class="g-meta">${t("loading")}</div></div>`;
  const dlg = $("#game"); if (!dlg.open) dlg.showModal();
  try { const r = await api("GetTeamDetails", { divisionId: div, teamId: id }); TM.data = r.data || {}; } catch (e) { TM.data = {}; }
  if (TM.id === id) $("#gBody").innerHTML = teamView();
}

function openGame(id, div) {
  G.id = id; G.div = div;
  $("#gBody").innerHTML = `<div class="g-head"><div class="g-meta">${t("loading")}</div></div>`;
  const dlg = $("#game"); if (!dlg.open) dlg.showModal();
  loadGame();
}

/* ---------- notifications: bells next to leagues and teams ---------- */
const PUSH = { prefs: (() => { try { return JSON.parse(localStorage.getItem("eh-push")) || {}; } catch (e) { return {}; } })() };
["leagues", "teams", "games"].forEach(k => { if (!Array.isArray(PUSH.prefs[k])) PUSH.prefs[k] = []; });
const bellList = kind => kind === "league" ? PUSH.prefs.leagues : kind === "team" ? PUSH.prefs.teams : PUSH.prefs.games;
const bellIcon = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M10 21h4"/></svg>`;
const bellOn = (kind, key) => bellList(kind).map(String).includes(String(key));
const bellBtn = (kind, key, label) => { const on = bellOn(kind, key); return `<button type="button" class="bell${on ? " on" : ""}" data-bell="${kind}" data-key="${esc(key)}"${label ? ` data-label="${esc(label)}"` : ""} aria-pressed="${on}" title="${esc(t(on ? "bellOff" : "bellOn"))}">${bellIcon(on)}<span>${label ? esc(label) : t(on ? "bellActive" : "bellOn")}</span></button>`; };
const standalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function pushHelp(msg) {
  TM.id = null; G.id = null; PL.id = null; clearTimeout(G.timer);
  $("#gBody").innerHTML = `<div class="g-head"><div class="tteam" id="gTitle">${t("notifTitle")}</div></div><div class="g-sec privacy">${msg}</div>`;
  if (!$("#game").open) $("#game").showModal();
}
const b64u = s => { const p = "=".repeat((4 - s.length % 4) % 4); const r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from([...r].map(c => c.charCodeAt(0))); };
async function savePush(sub) {
  try { localStorage.setItem("eh-push", JSON.stringify(PUSH.prefs)); } catch (e) {}
  const j = sub.toJSON();
  const r = await window.DATA.client.rpc("push_subscribe", { p_endpoint: j.endpoint, p_keys: j.keys, p_leagues: PUSH.prefs.leagues.map(Number), p_teams: PUSH.prefs.teams, p_lang: lang, p_games: PUSH.prefs.games.slice(-300) });
  if (r.error) throw new Error(r.error.message);
}
async function toggleBell(kind, key) {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    return pushHelp(isIOS() && !standalone() ? t("iosHint") : t("noPush"));
  }
  try {
    if (Notification.permission === "default") await Notification.requestPermission();
    if (Notification.permission !== "granted") return pushHelp(t("pushDenied"));
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      const k = await window.DATA.client.rpc("push_public_key");
      if (k.error || !k.data) throw new Error(k.error ? k.error.message : "no key");
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(k.data) });
    }
    const list = bellList(kind);
    const i = list.map(String).indexOf(String(key));
    if (i >= 0) list.splice(i, 1); else list.push(kind === "league" ? +key : String(key));
    await savePush(sub);
  } catch (e) { pushHelp(t("pushError") + " (" + esc(e.message) + ")"); }
  document.querySelectorAll(`[data-bell]`).forEach(b => { b.outerHTML = bellBtn(b.dataset.bell, b.dataset.key, b.dataset.label); });
  if (kind === "game") renderLeague();
}
// language changed: send the new language with the subscription
async function refreshPushLang() {
  if (!("serviceWorker" in navigator) || !(PUSH.prefs.leagues.length || PUSH.prefs.teams.length || PUSH.prefs.games.length)) return;
  try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); if (sub) await savePush(sub); } catch (e) {}
}

/* ---------- theme: light / dark (default follows the device) ---------- */
const themeNow = () => document.documentElement.dataset.theme || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const sunIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
const moonIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
function paintTheme() {
  const dark = themeNow() === "dark", b = $("#themeBtn");
  if (b) { b.innerHTML = dark ? sunIcon : moonIcon; const l = t(dark ? "themeLight" : "themeDark"); b.setAttribute("aria-label", l); b.title = l; }
}
function toggleTheme() {
  const next = themeNow() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("eh-theme", next); } catch (e) {}
  paintTheme();
}

/* ---------- search: players and teams in every league ---------- */
const fold = v => String(v == null ? "" : v).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const searchIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M15.5 15.5 21 21"/></svg>';
let SX = null;
function openSearch() {
  TM.id = null; G.id = null; PL.id = null; clearTimeout(G.timer);
  $("#gBody").innerHTML = `<div class="g-head search-head"><div class="tteam" id="gTitle">${t("search")}</div>
      <input type="search" id="searchIn" class="search-in" placeholder="${esc(t("searchPh"))}" autocomplete="off" enterkeyhint="search"></div>
    <div class="g-sec" id="searchRes"><p class="note">${t("searchHint")}</p></div>`;
  if (!$("#game").open) $("#game").showModal();
  setTimeout(() => $("#searchIn") && $("#searchIn").focus(), 50);
  window.DATA.searchIndex().then(ix => { SX = ix; if ($("#searchIn") && $("#searchIn").value) runSearch(); }).catch(() => {});
}
function runSearch() {
  const box = $("#searchRes"), q = fold(($("#searchIn") || {}).value || "").trim();
  if (!box) return;
  if (q.length < 2) { box.innerHTML = `<p class="note">${t("searchHint")}</p>`; return; }
  if (!SX) { box.innerHTML = `<p class="note">${t("loading")}</p>`; return; }
  const words = q.split(/\s+/);
  const hit = str => { const f = fold(str); return words.every(w => f.includes(w)); };
  const ln = div => { const l = leagueById(div); return l ? lname(l) : ""; };
  const teams = SX.teams.filter(x => leagueById(x.div) && hit(x.name)).slice(0, 12);
  const pl = SX.players.filter(x => leagueById(x.div) && hit(`${x.first} ${x.last} ${x.team} ${x.nr}`)).sort((a, b) => fold(a.last).localeCompare(fold(b.last))).slice(0, 40);
  box.innerHTML = (!teams.length && !pl.length) ? `<p class="note">${t("searchNone")}</p>`
    : (teams.length ? `<h3>${t("teamsH")}</h3><div class="card sres">${teams.map(x => `<button type="button" class="srow" data-steam="${esc(x.id)}" data-sdiv="${esc(x.div)}">${logo(x.id, x.name)}<span><b>${esc(x.name)}</b><small>${esc(ln(x.div))}</small></span><span class="go">›</span></button>`).join("")}</div>` : "")
    + (pl.length ? `<h3>${t("playersH")}</h3><div class="card sres">${pl.map(x => `<button type="button" class="srow" data-splayer="${esc(x.id)}" data-pteam="${esc(x.teamId)}" data-sdiv="${esc(x.div)}"><span class="snr">${esc(x.nr)}</span><span><b>${esc(x.first)} ${esc(x.last)}</b><small>${esc(x.team)} · ${esc(ln(x.div))}${x.pos ? " · " + esc(posName(x.pos)) : ""}</small></span><span class="go">›</span></button>`).join("")}</div>` : "");
}
document.addEventListener("input", e => { if (e.target.id === "searchIn") runSearch(); });

/* ---------- about: what Hokiweb does, tournament pages on request ---------- */
const FICON = {
  live: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4"/></svg>',
  player: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="currentColor"/><path fill="currentColor" d="M4 21a8 8 0 0 1 16 0z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M10 18h4"/></svg>',
  bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M10 21h4"/></svg>'
};
const SHOT = { live: "live", player: "player", phone: "app", bell: "notify" };
// screenshot from the demo tournament; tap opens it full size
const shotImg = (f, alt, kind) => `<a class="shot ${kind}" href="shots/${f}.jpg" target="_blank" rel="noopener"><img src="shots/${f}.jpg" alt="${esc(alt)}" loading="lazy"></a>`;
function openAbout() {
  TM.id = null; G.id = null; PL.id = null; clearTimeout(G.timer);
  const mail = C.contactEmail || "";
  const href = mail ? `mailto:${esc(mail)}?subject=${encodeURIComponent(t("tourSubject"))}` : "";
  $("#gBody").innerHTML = `<div class="g-head about-head"><img src="icons/icon-192.png" alt="" width="72" height="72" style="border-radius:16px"><div class="tteam" id="gTitle" style="margin-top:8px">${t("aboutTitle")}</div><div class="g-meta">${t("aboutSub")}</div></div>
    <div class="g-sec"><div class="fgrid">${t("aboutFeat").map(([ic, h, p]) => `<div class="fcard">${shotImg(SHOT[ic], h, "phone")}<span class="fic">${FICON[ic]}</span><b>${h}</b><p>${p}</p></div>`).join("")}</div>
      ${standalone() ? "" : `<button type="button" class="bell" id="aboutInstall" style="margin-top:14px">${FICON.phone}<span>${t("getApp")}</span></button>`}</div>
    <div class="g-sec tour"><h3>${t("tourTitle")}</h3><p class="tour-sub">${t("tourSub")}</p><div class="tshots">${t("tourShots").map(([f, cap]) => `<figure>${shotImg(f, cap, f === "stats" ? "phone" : "wide")}<figcaption>${cap}</figcaption></figure>`).join("")}</div>
      <ul class="feat">${t("tourFeat").map(x => `<li>${x}</li>`).join("")}</ul>
      ${mail ? `<div class="tour-cta"><a class="tv" href="${href}">${t("tourCta")}</a><span>${t("tourMail")} <a href="${href}">${esc(mail)}</a></span></div>` : ""}</div>`;
  if (!$("#game").open) $("#game").showModal();
}

/* ---------- install the app: instructions and what it can do ---------- */
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; });
window.addEventListener("appinstalled", () => { installEvt = null; const l = $("#installLink"); if (l) l.hidden = true; });
function openInstall() {
  TM.id = null; G.id = null; PL.id = null; clearTimeout(G.timer);
  const ios = isIOS(), android = /Android/i.test(navigator.userAgent);
  const steps = [["iosT", "iosSteps"], ["androidT", "androidSteps"], ["pcT", "pcSteps"]];
  if (android) steps.unshift(steps.splice(1, 1)[0]);
  const btn = installEvt ? `<button type="button" class="tv" id="installNow" style="margin-top:14px">${t("installNow")}</button>` : "";
  $("#gBody").innerHTML = `<div class="g-head"><img src="icons/icon-192.png" alt="" width="72" height="72" style="border-radius:16px"><div class="tteam" id="gTitle" style="margin-top:8px">${t("appTitle")}</div><div class="g-meta">${t("appSub")}</div>${btn}</div>
    <div class="g-sec privacy">${steps.map(([h, b]) => `<h3>${t(h)}</h3>${t(b)}`).join("")}</div>
    <div class="g-sec privacy"><h3>${t("featT")}</h3><ul class="feat">${t("feats").map(x => `<li>${x}</li>`).join("")}</ul></div>`;
  if (!$("#game").open) $("#game").showModal();
}

/* ---------- refresh loop ---------- */
let loopT = null;
async function refreshAll() {
  clearTimeout(loopT);
  const res = await Promise.allSettled(C.leagues.map(l => api("Schedule", { divisionId: l.id })));
  res.forEach((r, i) => { if (r.status === "fulfilled") S.sched[C.leagues[i].id] = rows(r.value).map(g => Object.assign(g, { divisionId: g.divisionId || C.leagues[i].id })); });
  if (res.every(r => r.status === "rejected")) $("#strip").innerHTML = `<p class="empty">${t("error")} (${esc(res[0].reason && res[0].reason.message)})</p>`;
  else { S.last = new Date(); renderStrip(); }
  renderNav();
  if (S.tab === "schedule" || S.tab === "table") renderLeague();
  const anyLive = Object.values(S.sched).flat().some(isLive);
  loopT = setTimeout(refreshAll, (anyLive ? C.refreshLive : C.refreshIdle) * 1000);
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const lb = e.target.closest("[data-lang]"); if (lb) { lang = lb.dataset.lang; try { localStorage.setItem("eh-lang", lang); } catch (x) {} refreshPushLang(); applyLang(); renderNav(); renderStrip(); renderLeague(); if ($("#game").open) { if (TM.id) $("#gBody").innerHTML = teamView(); else if (G.id) loadGame(); else if ($(".about-head")) openAbout(); else if ($("#installNow") || $(".feat")) openInstall(); } return; }
  if (e.target.closest("a.tv")) return;
  const lg = e.target.closest("[data-league]"); if (lg) { e.preventDefault(); S.league = +lg.dataset.league; S.team = ""; writeHash(); renderNav(); $("#view").innerHTML = ""; renderLeague(); return; }
  const tb = e.target.closest("[data-tab]"); if (tb) { S.tab = tb.dataset.tab; writeHash(); renderNav(); renderLeague(); return; }
  const fb = e.target.closest("[data-filter]"); if (fb) { S.filter = fb.dataset.filter; renderLeague(); return; }
  const tt = e.target.closest("[data-ttab]"); if (tt) { TM.tab = tt.dataset.ttab; $("#gBody").innerHTML = teamView(); return; }
  if (e.target.closest("#themeBtn")) { toggleTheme(); return; }
  if (e.target.closest("#aboutLink, #promoBtn")) { e.preventDefault(); openAbout(); return; }
  if (e.target.closest("#aboutInstall")) { openInstall(); return; }
  if (e.target.closest("#installLink")) { e.preventDefault(); openInstall(); return; }
  if (e.target.closest("#installNow")) { if (installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; $("#game").close(); }); } return; }
  const sh = e.target.closest("[data-share]"); if (sh) { shareGame(sh); return; }
  if (e.target.closest("#searchBtn")) { openSearch(); return; }
  const sr = e.target.closest("[data-steam]"); if (sr) { openTeam(sr.dataset.steam, +sr.dataset.sdiv); return; }
  const sp = e.target.closest("[data-splayer]"); if (sp) { TM.id = null; openPlayer(sp.dataset.splayer, sp.dataset.pteam, +sp.dataset.sdiv); return; }
  const bb = e.target.closest("[data-bell]"); if (bb) { toggleBell(bb.dataset.bell, bb.dataset.key); return; }
  const pl = e.target.closest("[data-player]"); if (pl) { openPlayer(pl.dataset.player, pl.dataset.pteam, pl.closest("#view") ? S.league : TM.id ? TM.div : (G.div || S.league)); return; }
  const bt = e.target.closest("[data-backteam]"); if (bt) { PL.id = null; $("#gBody").innerHTML = teamView(); return; }
  const tl = e.target.closest("[data-team]"); if (tl) { openTeam(tl.dataset.team, S.league); return; }
  const gm = e.target.closest("[data-game]"); if (gm) { TM.id = null; openGame(gm.dataset.game, gm.dataset.div); return; }
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".gc[data-game], .gm[data-game]")) { e.preventDefault(); openGame(e.target.dataset.game, e.target.dataset.div); } });
document.addEventListener("change", e => { if (e.target.id === "teamSel") { S.team = e.target.value; renderLeague(); } });
$("#gClose").addEventListener("click", () => $("#game").close());
$("#privacyLink").addEventListener("click", e => {
  e.preventDefault(); TM.id = null; G.id = null; clearTimeout(G.timer);
  const mail = C.contactEmail ? `<p>${t("privContact")} <a href="mailto:${esc(C.contactEmail)}">${esc(C.contactEmail)}</a></p>` : "";
  $("#gBody").innerHTML = `<div class="g-head"><div class="tteam" id="gTitle">${t("privacy")}</div></div><div class="g-sec privacy">${t("privText")}${mail}</div>`;
  if (!$("#game").open) $("#game").showModal();
});
$("#game").addEventListener("click", e => { if (e.target === $("#game")) $("#game").close(); });
$("#game").addEventListener("close", () => { clearTimeout(G.timer); TM.id = null; PL.id = null; });
window.addEventListener("hashchange", () => { if (/^#g/.test(location.hash)) { openFromHash(); return; } readHash(); renderNav(); $("#view").innerHTML = ""; renderLeague(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshAll(); });

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
(async function boot() {
  applyLang();
  try {
    await window.DATA.init();
    C.leagues = window.DATA.leagues();
    window.DATA.onChange(() => { // new data from Supabase: re-read leagues and redraw
      C.leagues = window.DATA.leagues();
      if (!leagueById(S.league)) S.league = C.leagues[0].id;
      refreshAll();
      if ($("#game").open && G.id && !TM.id) loadGame();
    });
  } catch (e) {
    $("#strip").innerHTML = `<p class="empty">${t("error")} (${esc(e.message)})</p>`;
    return;
  }
  if (!C.leagues.length) return;
  const pageLeague = +document.documentElement.dataset.pageLeague; // league pages (/unibet-hokiliiga/ …) open their league
  S.league = leagueById(pageLeague) ? pageLeague : C.leagues[0].id;
  const deep = /^#g/.test(location.hash);
  readHash(); applyLang(); renderNav(); if (!deep) renderLeague(); refreshAll();
  if (deep) openFromHash();
})();
}
