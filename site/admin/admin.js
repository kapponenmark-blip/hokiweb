{
/* ---------- i18n ---------- */
const T = {
  et: { secretary: "Sekretär", tournaments: "Turniirid", games: "Mängud", teams: "Meeskonnad", site: "Sait", logout: "Logi välja", loading: "Laadin…",
    newTournament: "Uus turniir", editTournament: "Muuda turniiri", nameEt: "Nimi eesti keeles", nameEn: "Nimi inglise keeles (valikuline)", create: "Loo", save: "Salvesta", cancel: "Tühista", back: "Tagasi",
    noTournaments: "Turniire veel pole.", teamsN: "meeskonda", gamesN: "mängu", deleteTournament: "Kustuta turniir", confirmDelTour: "Kustutada turniir koos selle meeskondade ja mängudega?",
    openTeams: "Meeskonnad", openGames: "Mängud", edit: "Muuda",
    newGame: "Uus mäng", editGame: "Muuda mängu", league: "Liiga / turniir", date: "Kuupäev", time: "Aeg", venue: "Areen", venuePh: "Näiteks Tondiraba jäähall", home: "Kodumeeskond", away: "Võõrsil", periodLen: "Kolmandik, min",
    needTeams: "Lisa sellele liigale/turniirile vähemalt kaks meeskonda (vahekaart „Meeskonnad“).", noGames: "Mänge veel pole.", allLeagues: "Kõik",
    addTeam: "Lisa meeskond", newTeam: "Uus meeskond", team: "Meeskond", teamName: "Nimi", tournament: "Turniir", noTournament: "— ilma turniirita (liigamängud) —", players: "mängijat",
    rosterHelp: "Koosseis — üks mängija rea kohta: number; eesnimi; perekonnanimi; positsioon (G, D, F); viisik", deleteTeam: "Kustuta meeskond", confirmDelTeam: "Kustutada meeskond?", noTeams: "Meeskondi veel pole.",
    allGames: "‹ Kõik mängud", onSite: "Saidil", deleteGame: "Kustuta mäng", confirmDelGame: "Kustutada mäng koos kõigi sündmustega?",
    notStarted: "Pole alanud", final: "Lõpp", period: "Kolmandik", p1: "1.", p2: "2.", p3: "3.", ot: "LA",
    start: "Alusta mängu", backLive: "Tagasi otse", finish: "Lõpeta mäng", reset: "Lähtesta olek", confirmFinish: "Lõpetada mäng?",
    goal: "Värav", penalty: "Karistus", shots: "Pealelöögid", lineupFor: "Mängu koosseis", of: "/", events: "Sündmused", noEvents: "Sündmusi veel pole.", confirmDelEv: "Kustutada sündmus?",
    periodF: "Kolmandik", timeInPeriod: "Aeg kolmandikus (mm:ss)", scorer: "Värava löönud", assist1: "Söödu 1", assist2: "Söödu 2", choose: "— vali —", strength: "Koosseis",
    eq: "Võrdsed koosseisud", pp: "Arvuline ülekaal", sh: "Arvuline vähemus", en: "Tühi värav", ps: "Karistusvise", player: "Mängija", offence: "Rikkumine", minutes: "Minutid", record: "Salvesta",
    gChange: "Väravavahi vahetus", inNet: "Väravas", emptyNet: "Tühi värav (väravavaht välja)", newGoalie: "Uus väravavaht / tühi värav", goalieEv: "Väravavaht", netEmpty: "tühi värav", gChangeHelp: "Pealelöögid ja lastud väravad arvestatakse sellele väravavahile, kes on parajasti väravas.",
    startGoalie: "Alustav väravavaht", pickGoalie: "Vali alustav väravavaht – muidu ei arvestata tõrjeid.", noGoalie: "Koosseisus pole väravavahti.",
    coach: "Peatreener", coachPh: "Ees- ja perekonnanimi", rosterT: "Koosseis", nr: "Nr", first: "Eesnimi", last: "Perekonnanimi", pos: "Pos.", line: "Viisik",
    addPlayer: "+ Lisa mängija", pasteList: "Kleebi nimekiri", applyPaste: "Lisa nimekirjast", pasteHelp: "Üks mängija rea kohta: number; eesnimi; perekonnanimi; positsioon (G, D, F); viisik. Sobib ka kopeerimine Excelist.", posG: "Väravavaht", posD: "Kaitsja", posF: "Ründaja", delPlayer: "Eemalda mängija",
    gen: "Ajakava generaator", genTitle: "Ajakava generaator", genTeams: "Meeskonnad", genCycles: "Ringe", genCycle1: "1 ring (igaüks igaühega)", genCycle2: "2 ringi (kodus ja võõrsil)", genStart: "Alguskuupäev", genEnd: "Lõppkuupäev (valikuline)", genDays: "Mängupäevad",
    genFirst: "Esimese mängu algus", genLast: "Viimase mängu algus (hiljemalt)", genSlot: "Ühe mängu aeg koos pausiga, min", genRinks: "Väljakud (komaga eraldatud)", genRinksPh: "Tondiraba 1, Tondiraba 2", genMaxDay: "Mänge meeskonnale päevas", genPreview: "Näita eelvaadet", genSave: "Salvesta kõik mängud",
    genNeed2: "Vali vähemalt kaks meeskonda.", genNoSlots: "Valitud päevadel ja kellaaegadel pole ühtegi vaba aega.", genUnplaced: "Kõik mängud ei mahtunud lõppkuupäevaks:", genGames: "mängu", genSaved: "Mängud salvestatud.", genExisting: "Turniiril on juba mänge – uued lisatakse olemasolevatele.",
    wd: ["E", "T", "K", "N", "R", "L", "P"],
    signIn: "Logi sisse", email: "E-post", password: "Parool", wrongLogin: "Vale e-post või parool.", notAdmin: "Sellel kasutajal pole sekretäri õigusi.",
    err: { teamInUse: "Meeskond osaleb mängudes – kustuta enne mängud.", bothTeams: "Vali kaks erinevat meeskonda.", badTime: "Vale aeg (mm:ss).", noScorer: "Vali värava löönud mängija.", gameNotFound: "Mängu ei leitud.", name: "Sisesta nimi.", unknownOp: "Tundmatu toiming.", badSide: "Vale pool." } },
  en: { secretary: "Secretary", tournaments: "Tournaments", games: "Games", teams: "Teams", site: "Site", logout: "Log out", loading: "Loading…",
    newTournament: "New tournament", editTournament: "Edit tournament", nameEt: "Name in Estonian", nameEn: "Name in English (optional)", create: "Create", save: "Save", cancel: "Cancel", back: "Back",
    noTournaments: "No tournaments yet.", teamsN: "teams", gamesN: "games", deleteTournament: "Delete tournament", confirmDelTour: "Delete the tournament with its teams and games?",
    openTeams: "Teams", openGames: "Games", edit: "Edit",
    newGame: "New game", editGame: "Edit game", league: "League / tournament", date: "Date", time: "Time", venue: "Venue", venuePh: "E.g. Tondiraba Ice Hall", home: "Home", away: "Away", periodLen: "Period, min",
    needTeams: "Add at least two teams to this league/tournament first (Teams tab).", noGames: "No games yet.", allLeagues: "All",
    addTeam: "Add team", newTeam: "New team", team: "Team", teamName: "Name", tournament: "Tournament", noTournament: "— no tournament (league games) —", players: "players",
    rosterHelp: "Roster — one player per line: number; first name; last name; position (G, D, F); line", deleteTeam: "Delete team", confirmDelTeam: "Delete the team?", noTeams: "No teams yet.",
    allGames: "‹ All games", onSite: "On site", deleteGame: "Delete game", confirmDelGame: "Delete the game with all its events?",
    notStarted: "Not started", final: "Final", period: "Period", p1: "1st", p2: "2nd", p3: "3rd", ot: "OT",
    start: "Start game", backLive: "Back to live", finish: "End game", reset: "Reset status", confirmFinish: "End the game?",
    goal: "Goal", penalty: "Penalty", shots: "Shots", lineupFor: "Game lineup", of: "of", events: "Events", noEvents: "No events yet.", confirmDelEv: "Delete the event?",
    periodF: "Period", timeInPeriod: "Time in period (mm:ss)", scorer: "Scorer", assist1: "Assist 1", assist2: "Assist 2", choose: "— choose —", strength: "Strength",
    eq: "Even strength", pp: "Power play", sh: "Short-handed", en: "Empty net", ps: "Penalty shot", player: "Player", offence: "Offence", minutes: "Minutes", record: "Record",
    gChange: "Goalie change", inNet: "In goal", emptyNet: "Empty net (goalie pulled)", newGoalie: "New goalie / empty net", goalieEv: "Goalie", netEmpty: "empty net", gChangeHelp: "Shots and goals against are counted for the goalie who is in goal at that moment.",
    startGoalie: "Starting goalie", pickGoalie: "Choose the starting goalie – otherwise saves are not counted.", noGoalie: "No goalie in the lineup.",
    coach: "Head coach", coachPh: "First and last name", rosterT: "Roster", nr: "No.", first: "First name", last: "Last name", pos: "Pos.", line: "Line",
    addPlayer: "+ Add player", pasteList: "Paste a list", applyPaste: "Add from list", pasteHelp: "One player per line: number; first name; last name; position (G, D, F); line. Copying from Excel works too.", posG: "Goalie", posD: "Defence", posF: "Forward", delPlayer: "Remove player",
    gen: "Schedule generator", genTitle: "Schedule generator", genTeams: "Teams", genCycles: "Rounds", genCycle1: "1 round (everyone plays everyone)", genCycle2: "2 rounds (home and away)", genStart: "Start date", genEnd: "End date (optional)", genDays: "Game days",
    genFirst: "First game starts", genLast: "Last game starts (latest)", genSlot: "Time per game incl. break, min", genRinks: "Rinks (comma separated)", genRinksPh: "Tondiraba 1, Tondiraba 2", genMaxDay: "Games per team per day", genPreview: "Show preview", genSave: "Save all games",
    genNeed2: "Choose at least two teams.", genNoSlots: "There are no free time slots on the chosen days and times.", genUnplaced: "Not all games fit before the end date:", genGames: "games", genSaved: "Games saved.", genExisting: "The tournament already has games – new ones are added to them.",
    wd: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    signIn: "Sign in", email: "E-mail", password: "Password", wrongLogin: "Wrong e-mail or password.", notAdmin: "This user has no secretary rights.",
    err: { teamInUse: "The team plays in games – delete the games first.", bothTeams: "Choose two different teams.", badTime: "Wrong time (mm:ss).", noScorer: "Choose the scorer.", gameNotFound: "Game not found.", name: "Enter a name.", unknownOp: "Unknown operation.", badSide: "Wrong side." } }
};
const OFF = {
  et: { TRIP: "Jalaga tõkestamine", HOOK: "Kepiga haakimine", SLASH: "Kepiga löömine", ROUGH: "Jõhkrus", CROSS: "Tõukamine kepiga", HOLD: "Kinnihoidmine", INTRF: "Segamine", "HI-ST": "Kõrge kepp", BOARD: "Vastu piiret", CHARG: "Rünnak", ELBOW: "Küünarnukk", DELAY: "Mängu viivitamine", "TOO-M": "Liiga palju mängijaid", UNSPO: "Ebasportlik käitumine", FIGHT: "Kaklus", MISC: "Distsiplinaarkaristus", "GA-MI": "Mängust eemaldamine" },
  en: { TRIP: "Tripping", HOOK: "Hooking", SLASH: "Slashing", ROUGH: "Roughing", CROSS: "Cross-checking", HOLD: "Holding", INTRF: "Interference", "HI-ST": "High-sticking", BOARD: "Boarding", CHARG: "Charging", ELBOW: "Elbowing", DELAY: "Delay of game", "TOO-M": "Too many men", UNSPO: "Unsportsmanlike conduct", FIGHT: "Fighting", MISC: "Misconduct", "GA-MI": "Game misconduct" }
};
let lang = (() => { try { return localStorage.getItem("eh-admin-lang") || "et"; } catch (e) { return "et"; } })();
if (!T[lang]) lang = "et";
const t = k => T[lang][k] != null ? T[lang][k] : k;
const errText = m => (T[lang].err[m]) || m;

const $ = s => document.querySelector(s);
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const A = { doc: { teams: {}, games: {}, tournaments: {} }, leagues: [], offences: [], view: "tournaments", game: null, form: null, editTeam: null, editTour: null, filter: "", err: "" };

/* ---------- Supabase: sign-in, load, operations ---------- */
const C = window.CONFIG;
const sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, { auth: { persistSession: true } });
const OFFENCES = ["TRIP", "HOOK", "SLASH", "ROUGH", "CROSS", "HOLD", "INTRF", "HI-ST", "BOARD", "CHARG", "ELBOW", "DELAY", "TOO-M", "UNSPO", "FIGHT", "MISC", "GA-MI"];
A.offences = OFFENCES;
A.user = null;
const rid = p => p + Math.random().toString(16).slice(2, 10) + Date.now().toString(16).slice(-4);
const fail = code => { throw new Error(code); };
const chk = r => { if (r.error) throw new Error(r.error.message); return r.data; };

async function load() {
  const [t, tm, g] = await Promise.all([sb.from("tournaments").select("*").order("created_at"), sb.from("teams").select("*"), sb.from("games").select("*")]);
  const tours = chk(t), teams = chk(tm), games = chk(g);
  A.doc = {
    tournaments: Object.fromEntries(tours.map(x => [String(x.id), { id: String(x.id), et: x.et, en: x.en || "", created: Date.parse(x.created_at) }])),
    teams: Object.fromEntries(teams.map(x => [x.id, { id: x.id, name: x.name, tournament: x.tournament == null ? "" : String(x.tournament), coach: x.coach || "", players: x.players || [] }])),
    games: Object.fromEntries(games.map(x => [x.id, { id: x.id, league: x.league, date: x.date, time: x.time, venue: x.venue || "", home: x.home, away: x.away, periodLength: x.period_length, status: x.status, period: x.period, shots: x.shots || { home: 0, away: 0 }, lineup: x.lineup || {}, events: x.events || [] }]))
  };
  A.leagues = C.leagues.concat(tours.map(x => ({ id: x.id, et: x.et, en: x.en || x.et })));
}

const gameRow = g => ({ id: g.id, league: +g.league, date: g.date, time: g.time, venue: g.venue, home: g.home, away: g.away, period_length: +g.periodLength || 20, status: g.status, period: g.period, shots: g.shots, lineup: g.lineup, events: g.events, updated_at: new Date().toISOString() });
async function saveGame(g) { chk(await sb.from("games").upsert(gameRow(g))); }

async function runOp(o) {
  const D = A.doc;
  const game = () => D.games[o.id] || fail("gameNotFound");
  switch (o.op) {
    case "saveTournament": {
      const et = String(o.tournament.et || "").trim().slice(0, 60); if (!et) fail("name");
      const id = o.tournament.id || String(Math.max(900000, ...Object.keys(D.tournaments).map(Number)) + 1);
      chk(await sb.from("tournaments").upsert({ id: +id, et, en: String(o.tournament.en || "").trim().slice(0, 60) || null }));
      break;
    }
    case "deleteTournament":
      chk(await sb.from("games").delete().eq("league", +o.id));
      chk(await sb.from("teams").delete().eq("tournament", +o.id));
      chk(await sb.from("tournaments").delete().eq("id", +o.id));
      break;
    case "saveTeam": {
      const tm = o.team;
      const players = (tm.players || []).map(p => ({ id: p.id || rid("p-"), nr: String(p.nr || "").slice(0, 3), first: String(p.first || "").slice(0, 40), last: String(p.last || "").slice(0, 40), pos: String(p.pos || "F").toUpperCase().slice(0, 2), line: +p.line || 0 }));
      const tour = tm.tournament && D.tournaments[tm.tournament] ? +tm.tournament : null;
      chk(await sb.from("teams").upsert({ id: tm.id || rid("t-"), name: String(tm.name || "").trim().slice(0, 60), tournament: tour, coach: String(tm.coach || "").trim().slice(0, 80) || null, players }));
      break;
    }
    case "deleteTeam":
      if (Object.values(D.games).some(g => g.home === o.id || g.away === o.id)) fail("teamInUse");
      chk(await sb.from("teams").delete().eq("id", o.id));
      break;
    case "saveGame": {
      const g = o.game;
      if (!D.teams[g.home] || !D.teams[g.away] || g.home === g.away) fail("bothTeams");
      const old = (g.id && D.games[g.id]) || { events: [], status: 0, period: 1, shots: { home: 0, away: 0 }, lineup: {} };
      await saveGame(Object.assign({}, old, { id: g.id || rid("m-"), league: g.league, date: g.date, time: String(g.time).slice(0, 5), venue: String(g.venue || "").slice(0, 80), home: g.home, away: g.away, periodLength: Math.min(30, Math.max(5, +g.periodLength || 20)) }));
      break;
    }
    case "deleteGame": chk(await sb.from("games").delete().eq("id", o.id)); break;
    case "status": { const g = game(); if ([0, 1, 4].includes(+o.status)) g.status = +o.status; if (o.period) g.period = Math.min(4, Math.max(1, +o.period)); await saveGame(g); break; }
    case "shot": {
      const g = game(), def = o.side === "home" ? "away" : "home";
      g.shots = Object.assign({ home: 0, away: 0 }, g.shots);
      const before = +g.shots[o.side] || 0;
      g.shots[o.side] = Math.max(0, before + (+o.delta));
      if (g.shots[o.side] !== before) { // per goalie: the one in the defending net ("EN" = empty net)
        const by = g.shots.by = Object.assign({ home: {}, away: {} }, g.shots.by); const m = by[def] = Object.assign({}, by[def]);
        const cur = inNetNow(g, def), k = cur ? cur.id : "EN";
        if (+o.delta > 0) m[k] = (+m[k] || 0) + 1;
        else { const from = (+m[k] || 0) > 0 ? k : Object.keys(m).find(x => +m[x] > 0); if (from) m[from] = +m[from] - 1; }
      }
      await saveGame(g); break;
    }
    case "goalie": { const g = game(); g.lineup = Object.assign({}, g.lineup); g.lineup.goalie = Object.assign({}, g.lineup.goalie, { [o.side]: o.player || "" }); await saveGame(g); break; }
    case "lineup": { const g = game(); g.lineup = Object.assign({}, g.lineup, { [o.side]: o.players }); await saveGame(g); break; }
    case "addEvent": {
      const g = game(), e = o.event || {};
      if (!/^\d{1,2}:\d{2}$/.test(e.time || "")) fail("badTime");
      const ev = { id: rid("e-"), type: ["penalty", "goalie"].includes(e.type) ? e.type : "goal", side: e.side, period: Math.min(4, Math.max(1, +e.period || 1)), time: e.time };
      if (ev.type === "goal") { if (!e.scorer) fail("noScorer"); Object.assign(ev, { scorer: e.scorer, a1: e.a1 || "", a2: e.a2 || "", strength: ["PP", "SH"].includes(e.strength) ? e.strength : "EQ", en: !!e.en, ps: !!e.ps }); }
      else if (ev.type === "goalie") Object.assign(ev, { player: lineup(g, ev.side).some(p => p.id === e.player && p.pos === "G") ? e.player : "" });
      else Object.assign(ev, { player: e.player, offence: OFFENCES.includes(e.offence) ? e.offence : "MISC", minutes: [2, 4, 5, 10, 20].includes(+e.minutes) ? +e.minutes : 2 });
      g.events = (g.events || []).concat([ev]);
      if (!g.status) g.status = 1;
      await saveGame(g);
      break;
    }
    case "deleteEvent": { const g = game(); g.events = g.events.filter(x => x.id !== o.eventId); await saveGame(g); break; }
    default: fail("unknownOp");
  }
}
async function op(body) {
  A.err = "";
  try { await runOp(body); await load(); return true; }
  catch (e) { A.err = errText(e.message); try { await load(); } catch (x) {} return false; }
  finally { render(); }
}

/* ---------- sign-in screen ---------- */
function vLogin() {
  return `<form id="loginForm" class="card" style="max-width:420px;margin:40px auto"><h2>${t("signIn")}</h2>
    <label>${t("email")}<input type="email" name="email" autocomplete="username" required autofocus></label>
    <label style="margin-top:10px">${t("password")}<input type="password" name="password" autocomplete="current-password" required></label>
    <div class="row" style="margin-top:14px"><button class="btn" type="submit">${t("signIn")}</button></div></form>`;
}
async function start() {
  const { data } = await sb.auth.getSession();
  A.user = data.session ? data.session.user : null;
  if (A.user) {
    const r = await sb.rpc("is_admin");
    if (r.error || !r.data) { await sb.auth.signOut(); A.user = null; A.err = t("notAdmin"); }
  }
  if (A.user) await load();
  render();
}

/* ---------- helpers ---------- */
const tours = () => Object.values(A.doc.tournaments || {}).sort((a, b) => (a.created || 0) - (b.created || 0));
const isTour = id => !!(A.doc.tournaments || {})[String(id)];
const tourName = tr => (lang === "en" && tr.en) ? tr.en : tr.et;
const leagueName = id => { const tr = (A.doc.tournaments || {})[String(id)]; if (tr) return tourName(tr); const l = A.leagues.find(x => String(x.id) === String(id)) || {}; return l[lang] || l.et || id; };
const allTeams = () => Object.values(A.doc.teams).sort((a, b) => a.name.localeCompare(b.name));
const teamsFor = league => allTeams().filter(x => isTour(league) ? String(x.tournament) === String(league) : !x.tournament);
const team = id => A.doc.teams[id] || { name: "?", players: [] };
const pname = p => p ? `${p.nr ? "#" + p.nr + " " : ""}${p.first} ${p.last}`.trim() : "";
const isoToEt = v => { const [y, m, d] = String(v).split("-"); return d ? `${d}.${m}.${y}` : ""; };
const etToIso = v => { const [d, m, y] = String(v || "").split("."); return y ? `${y}-${m}-${d}` : ""; };
const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const dsort = g => etToIso(g.date) + " " + g.time;
const score = g => { const s = { home: 0, away: 0 }; g.events.forEach(e => { if (e.type === "goal") s[e.side]++; }); return s; };
const lineup = (g, side) => { const tm = team(g[side]); const ids = (g.lineup && g.lineup[side]) || []; return ids.length ? tm.players.filter(p => ids.includes(p.id)) : tm.players; };
const opts = (list, sel, empty) => (empty != null ? `<option value="">${esc(empty)}</option>` : "") + list.map(p => `<option value="${esc(p.id)}"${p.id === sel ? " selected" : ""}>${esc(p.label || pname(p))}</option>`).join("");
const statusChip = g => g.status === 1 ? '<span class="chip live">LIVE</span>' : g.status === 4 ? `<span class="chip">${t("final")}</span>` : `<span class="chip">${t("notStarted")}</span>`;
const leagueOpts = sel => A.leagues.map(l => `<option value="${esc(l.id)}"${String(l.id) === String(sel) ? " selected" : ""}>${esc(leagueName(l.id))}</option>`).join("");

/* ---------- views ---------- */
function vTournaments() {
  const f = A.editTour;
  const list = tours();
  return `<h2>${t("tournaments")}</h2>
  <form id="tourForm" class="card"><h3>${f ? t("editTournament") : t("newTournament")}</h3><div class="row">
    <label>${t("nameEt")}<input name="et" required value="${esc(f ? f.et : "")}"></label>
    <label>${t("nameEn")}<input name="en" value="${esc(f ? f.en : "")}"></label>
    <button class="btn" type="submit">${f ? t("save") : t("create")}</button>
    ${f ? `<button class="btn ghost" type="button" data-act="cancelTour">${t("cancel")}</button><button class="btn red" type="button" data-act="deleteTour" style="margin-left:auto">${t("deleteTournament")}</button>` : ""}
  </div></form>
  <div class="card list">${list.length ? list.map(tr => {
    const nt = allTeams().filter(x => String(x.tournament) === String(tr.id)).length, ng = Object.values(A.doc.games).filter(g => String(g.league) === String(tr.id)).length;
    return `<div class="item" style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:12px 4px;border-bottom:1px solid var(--line)">
      <span><b>${esc(tourName(tr))}</b><br><span class="muted">${nt} ${t("teamsN")} · ${ng} ${t("gamesN")}</span></span>
      <span class="row"><button class="btn ghost" type="button" data-tteams="${esc(tr.id)}">${t("openTeams")}</button><button class="btn ghost" type="button" data-tgames="${esc(tr.id)}">${t("openGames")}</button><button class="btn ghost" type="button" data-tgen="${esc(tr.id)}">${t("gen")}</button><button class="btn ghost" type="button" data-tedit="${esc(tr.id)}">${t("edit")}</button></span></div>`;
  }).join("") : `<p class="muted">${t("noTournaments")}</p>`}</div>`;
}

function vGames() {
  const f = A.form || {};
  const league = f.league || A.filter || (A.leagues[0] && A.leagues[0].id);
  const tl = teamsFor(league).map(x => ({ id: x.id, label: x.name }));
  const games = Object.values(A.doc.games).filter(g => !A.filter || String(g.league) === String(A.filter)).sort((a, b) => dsort(b).localeCompare(dsort(a)));
  return `<h2>${t("games")}</h2>
  <div class="card"><h3>${f.id ? t("editGame") : t("newGame")}</h3>
    <form id="gameForm" class="row">
      <label>${t("league")}<select name="league" data-gleague>${leagueOpts(league)}</select></label>
      ${tl.length < 2 ? `<p class="muted" style="flex-basis:100%">${t("needTeams")}</p>` : `
      <label>${t("date")}<input type="date" name="date" required value="${esc(etToIso(f.date) || todayIso())}"></label>
      <label>${t("time")}<input type="time" name="time" required value="${esc(f.time || "18:00")}"></label>
      <label>${t("venue")}<input name="venue" value="${esc(f.venue || "")}" placeholder="${esc(t("venuePh"))}"></label>
      <label>${t("home")}<select name="home">${opts(tl, f.home)}</select></label>
      <label>${t("away")}<select name="away">${opts(tl, f.away || (tl[1] && tl[1].id))}</select></label>
      <label>${t("periodLen")}<select name="periodLength">${[20, 15, 12, 10].map(n => `<option${+f.periodLength === n ? " selected" : ""}>${n}</option>`).join("")}</select></label>
      <button class="btn" type="submit">${f.id ? t("save") : t("create")}</button>`}
      ${f.id ? `<button class="btn ghost" type="button" data-act="cancelForm">${t("cancel")}</button>` : ""}
    </form>
  </div>
  <div class="row" style="margin-bottom:10px"><label style="flex:0 1 320px">${t("league")}<select data-gfilter><option value="">${t("allLeagues")}</option>${leagueOpts(A.filter)}</select></label></div>
  <div class="card list">${games.length ? games.map(g => { const s = score(g); return `<button class="item" type="button" data-open="${esc(g.id)}">
      <span class="muted">${esc(g.date)}<br>${esc(g.time)}</span>
      <span><b>${esc(team(g.home).name)} – ${esc(team(g.away).name)}</b><br><span class="muted">${esc(leagueName(g.league))}${g.venue ? " · " + esc(g.venue) : ""}</span></span>
      <span>${g.status ? `<b>${s.home}:${s.away}</b> ` : ""}${statusChip(g)}</span></button>`; }).join("") : `<p class="muted">${t("noGames")}</p>`}</div>`;
}

function vTeams() {
  const tm = A.editTeam;
  const tourOpts = sel => `<option value="">${esc(t("noTournament"))}</option>` + tours().map(tr => `<option value="${esc(tr.id)}"${String(tr.id) === String(sel) ? " selected" : ""}>${esc(tourName(tr))}</option>`).join("");
  if (tm) {
    const posSel = (p, i) => { const cur = /^[GD]$/.test(p.pos || "") ? p.pos : "F"; return `<select data-pi="${i}" data-pf="pos" aria-label="${esc(t("pos"))}">${["G", "D", "F"].map(v => `<option value="${v}"${cur === v ? " selected" : ""}>${v} · ${esc(t("pos" + v))}</option>`).join("")}</select>`; };
    const lineSel = (p, i) => `<select data-pi="${i}" data-pf="line" aria-label="${esc(t("line"))}"><option value="0">—</option>${[1, 2, 3, 4].map(n => `<option value="${n}"${+p.line === n ? " selected" : ""}>${n}</option>`).join("")}</select>`;
    const rows = (tm.players || []).map((p, i) => `<tr>
        <td><input class="nr" data-pi="${i}" data-pf="nr" inputmode="numeric" value="${esc(p.nr)}" aria-label="${esc(t("nr"))}"></td>
        <td><input data-pi="${i}" data-pf="first" value="${esc(p.first)}" aria-label="${esc(t("first"))}"></td>
        <td><input data-pi="${i}" data-pf="last" value="${esc(p.last)}" aria-label="${esc(t("last"))}"></td>
        <td>${posSel(p, i)}</td><td>${lineSel(p, i)}</td>
        <td><button class="x" type="button" data-delp="${i}" aria-label="${esc(t("delPlayer"))}">×</button></td></tr>`).join("");
    return `<h2>${tm.id ? t("team") : t("newTeam")}</h2><form id="teamForm" class="card"><div class="row">
      <label>${t("teamName")}<input name="name" data-tf="name" required value="${esc(tm.name || "")}"></label>
      <label>${t("tournament")}<select name="tournament" data-tf="tournament">${tourOpts(tm.tournament)}</select></label>
      <label>${t("coach")}<input name="coach" data-tf="coach" value="${esc(tm.coach || "")}" placeholder="${esc(t("coachPh"))}"></label></div>
      <h3 style="margin-top:16px">${t("rosterT")} <span class="muted">(${(tm.players || []).length})</span></h3>
      <div class="roster"><table><thead><tr><th>${t("nr")}</th><th>${t("first")}</th><th>${t("last")}</th><th>${t("pos")}</th><th>${t("line")}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="row" style="margin-top:8px"><button class="btn ghost" type="button" data-act="addPlayer">${t("addPlayer")}</button><button class="btn ghost" type="button" data-act="togglePaste">${t("pasteList")}</button></div>
      ${A.paste ? `<label style="margin-top:10px">${t("pasteHelp")}<textarea id="pasteBox" placeholder="30; Dmitri; Rovda; G&#10;77; Maksim; Anohhin; D; 1"></textarea></label>
        <div class="row" style="margin-top:8px"><button class="btn ghost" type="button" data-act="applyPaste">${t("applyPaste")}</button></div>` : ""}
      <div class="row" style="margin-top:10px"><button class="btn" type="submit">${t("save")}</button><button class="btn ghost" type="button" data-act="closeTeam">${t("back")}</button>
      ${tm.id ? `<button class="btn red" type="button" data-act="deleteTeam" style="margin-left:auto">${t("deleteTeam")}</button>` : ""}</div></form>`;
  }
  const list = allTeams().filter(x => A.filter === "" ? true : A.filter === "-" ? !x.tournament : String(x.tournament) === String(A.filter));
  return `<h2>${t("teams")}</h2><div class="row" style="margin-bottom:12px;align-items:end">
      <label style="flex:0 1 320px">${t("tournament")}<select data-tfilter><option value="">${t("allLeagues")}</option><option value="-"${A.filter === "-" ? " selected" : ""}>${esc(t("noTournament"))}</option>${tours().map(tr => `<option value="${esc(tr.id)}"${String(tr.id) === String(A.filter) ? " selected" : ""}>${esc(tourName(tr))}</option>`).join("")}</select></label>
      <button class="btn" type="button" data-act="newTeam">${t("addTeam")}</button></div>
    <div class="card list">${list.map(x => `<button class="item" type="button" data-team="${esc(x.id)}"><span></span><span><b>${esc(x.name)}</b><br><span class="muted">${x.players.length} ${t("players")}${x.tournament && isTour(x.tournament) ? " · " + esc(leagueName(x.tournament)) : ""}</span></span><span>›</span></button>`).join("") || `<p class="muted">${t("noTeams")}</p>`}</div>`;
}

// starting goalie: chosen one, or the only goalie in the lineup
const startGoalie = (g, side) => { const gs = lineup(g, side).filter(p => p.pos === "G"); const sel = ((g.lineup || {}).goalie || {})[side]; return gs.find(p => p.id === sel) || (gs.length === 1 ? gs[0] : null); };
const evSecs = (e, g) => { const [m, x] = String(e.time).split(":").map(Number); return (e.period - 1) * (+g.periodLength || 20) * 60 + m * 60 + x; };
// goalie in net now: the last goalie change, otherwise the starter (null = empty net)
function inNetNow(g, side) {
  const ch = (g.events || []).filter(e => e.type === "goalie" && e.side === side).sort((a, b) => evSecs(a, g) - evSecs(b, g));
  if (!ch.length) return startGoalie(g, side);
  const id = ch[ch.length - 1].player;
  return id ? lineup(g, side).find(p => p.id === id) || null : null;
}
function goalieSel(g, sd) {
  const gs = lineup(g, sd).filter(p => p.pos === "G");
  if (!gs.length) return `<p class="muted">${t("noGoalie")}</p>`;
  const cur = startGoalie(g, sd);
  return `<label>${t("startGoalie")}<select data-goalie="${sd}">${cur ? "" : `<option value="">${esc(t("choose"))}</option>`}${gs.map(p => `<option value="${esc(p.id)}"${cur && cur.id === p.id ? " selected" : ""}>${esc(pname(p))}</option>`).join("")}</select></label>
    ${cur ? "" : `<p class="err" style="margin:0">${t("pickGoalie")}</p>`}
    ${cur && g.status === 1 ? (() => { const n = inNetNow(g, sd); return `<p class="muted" style="margin:0">${t("inNet")}: <b style="color:var(--ink)">${n ? esc(pname(n)) : esc(t("netEmpty"))}</b></p>`; })() : ""}`;
}
function vGame() {
  const g = A.doc.games[A.game];
  if (!g) { A.view = "games"; return vGames(); }
  const s = score(g), h = team(g.home), a = team(g.away);
  const per = n => `<button type="button" data-period="${n}" aria-pressed="${g.period === n}">${t(n === 4 ? "ot" : "p" + n)}</button>`;
  const f = A.form && A.form.gameId === g.id ? A.form : null;
  const evs = g.events.slice().sort((x, y) => (x.period - y.period) || x.time.localeCompare(y.time, undefined, { numeric: true }));
  const pl = (side, id) => pname((team(g[side]).players || []).find(p => p.id === id));
  const side = sd => {
    const tm = sd === "home" ? h : a;
    return `<div class="side card"><h3>${esc(tm.name)}</h3>
      <div class="act"><button class="btn" type="button" data-ev="goal" data-side="${sd}">${t("goal")}</button><button class="btn dark" type="button" data-ev="penalty" data-side="${sd}">${t("penalty")}</button><button class="btn ghost" type="button" data-ev="goalie" data-side="${sd}">${t("gChange")}</button></div>
      ${goalieSel(g, sd)}
      <div class="shots"><span class="muted">${t("shots")}</span><button type="button" data-shot="${sd}" data-d="-1" aria-label="−1">−</button><b>${g.shots[sd] || 0}</b><button type="button" data-shot="${sd}" data-d="1" aria-label="+1">+</button></div>
      <details><summary class="muted">${t("lineupFor")} (${lineup(g, sd).length} ${t("of")} ${tm.players.length})</summary><div class="ck" data-lineup="${sd}">
        ${tm.players.map(p => `<label><input type="checkbox" value="${esc(p.id)}"${lineup(g, sd).some(x => x.id === p.id) ? " checked" : ""}>${esc(pname(p))} <span class="muted">${esc(p.pos)}</span></label>`).join("")}</div></details></div>`;
  };
  let form = "";
  if (f) {
    const lu = lineup(g, f.side).filter(p => f.type === "penalty" || p.pos !== "G");
    const cg = f.type === "goalie" ? inNetNow(g, f.side) : null;
    form = `<form id="evForm" class="card"><h3>${f.type === "goal" ? t("goal") : f.type === "goalie" ? t("gChange") : t("penalty")} — ${esc(team(g[f.side]).name)}</h3>${f.type === "goalie" ? `<p class="muted" style="margin:0 0 8px">${t("gChangeHelp")}</p>` : ""}<div class="row">
      <label>${t("periodF")}<select name="period">${[1, 2, 3, 4].map(n => `<option value="${n}"${n === g.period ? " selected" : ""}>${n === 4 ? t("ot") : n}</option>`).join("")}</select></label>
      <label>${t("timeInPeriod")}<input name="time" required inputmode="numeric" pattern="\\d{1,2}:\\d{2}" placeholder="07:45"></label>
      ${f.type === "goalie" ? `
      <label>${t("newGoalie")}<select name="player">${lineup(g, f.side).filter(p => p.pos === "G" && (!cg || p.id !== cg.id)).map(p => `<option value="${esc(p.id)}">${esc(pname(p))}</option>`).join("")}${cg ? `<option value="">${esc(t("emptyNet"))}</option>` : ""}</select></label>` : f.type === "goal" ? `
      <label>${t("scorer")}<select name="scorer" required>${opts(lu, "", t("choose"))}</select></label>
      <label>${t("assist1")}<select name="a1">${opts(lu, "", "—")}</select></label>
      <label>${t("assist2")}<select name="a2">${opts(lu, "", "—")}</select></label>
      <label>${t("strength")}<select name="strength"><option value="EQ">${t("eq")}</option><option value="PP">${t("pp")}</option><option value="SH">${t("sh")}</option></select></label>
      <label style="flex:0 0 auto;flex-direction:row;display:flex;gap:6px;align-items:center"><input type="checkbox" name="en" style="width:20px">${t("en")}</label>
      <label style="flex:0 0 auto;flex-direction:row;display:flex;gap:6px;align-items:center"><input type="checkbox" name="ps" style="width:20px">${t("ps")}</label>` : `
      <label>${t("player")}<select name="player" required>${opts(lu, "", t("choose"))}</select></label>
      <label>${t("offence")}<select name="offence">${A.offences.map(o => `<option value="${esc(o)}">${esc(OFF[lang][o] || o)}</option>`).join("")}</select></label>
      <label>${t("minutes")}<select name="minutes">${[2, 4, 5, 10, 20].map(n => `<option>${n}</option>`).join("")}</select></label>`}
    </div><div class="row" style="margin-top:10px"><button class="btn" type="submit">${t("record")}</button><button class="btn ghost" type="button" data-act="cancelEv">${t("cancel")}</button></div></form>`;
  }
  return `<div class="row" style="margin-bottom:10px"><button class="btn ghost" type="button" data-view="games">${t("allGames")}</button>
      <button class="btn ghost" type="button" data-act="editGame">${t("edit")}</button>
      <a class="btn ghost" style="display:inline-flex;align-items:center;text-decoration:none" href="../#l${esc(g.league)}-schedule" target="_blank">${t("onSite")}</a>
      <button class="btn ghost" type="button" data-act="deleteGame" style="margin-left:auto;color:var(--red)">${t("deleteGame")}</button></div>
    <div class="board"><div class="muted" style="color:#9fb3c8">${esc(leagueName(g.league))} · ${esc(g.date)} ${esc(g.time)}${g.venue ? " · " + esc(g.venue) : ""}</div>
      <div class="sc"><div class="tm" style="text-align:right">${esc(h.name)}</div><div class="big">${s.home}:${s.away}</div><div class="tm" style="text-align:left">${esc(a.name)}</div></div>
      <div>${statusChip(g)}</div>
      <div class="seg" role="group" aria-label="${esc(t("period"))}">${[1, 2, 3, 4].map(per).join("")}</div>
      <div class="row" style="justify-content:center;margin-top:12px">
        ${g.status !== 1 ? `<button class="btn" type="button" data-status="1">${g.status === 4 ? t("backLive") : t("start")}</button>` : ""}
        ${g.status === 1 ? `<button class="btn red" type="button" data-status="4">${t("finish")}</button>` : ""}
        ${g.status !== 0 ? `<button class="btn ghost" style="color:#fff;border-color:#22405f" type="button" data-status="0">${t("reset")}</button>` : ""}
      </div></div>
    ${form}
    <div class="sides">${side("home")}${side("away")}</div>
    <div class="card"><h3>${t("events")}</h3>${evs.length ? evs.map(e => `<div class="ev ${e.side}"><span class="muted">${e.period === 4 ? t("ot") : e.period}</span><span>${esc(e.time)}</span>
      <span class="who">${e.type === "goalie" ? `<b>${t("goalieEv")}</b> ${e.player ? esc(pl(e.side, e.player)) : esc(t("netEmpty"))}` : e.type === "goal" ? `<b>${t("goal")}</b> ${esc(pl(e.side, e.scorer))}${e.a1 ? `<br><span class="muted">${esc([pl(e.side, e.a1), pl(e.side, e.a2)].filter(Boolean).join(", "))}</span>` : ""}${e.strength !== "EQ" ? ` <span class="chip">${esc(e.strength)}</span>` : ""}`
        : `<b>${esc(e.minutes)}'</b> ${esc(pl(e.side, e.player))}<br><span class="muted">${esc(OFF[lang][e.offence] || e.offence)}</span>`} <span class="muted">· ${esc(team(g[e.side]).name)}</span></span>
      <button class="x" type="button" data-del="${esc(e.id)}" aria-label="×">×</button></div>`).join("") : `<p class="muted">${t("noEvents")}</p>`}</div>`;
}

/* ---------- schedule generator: round robin over days, times and rinks ---------- */
function vGen() {
  const G = A.gen, tr = A.doc.tournaments[G.tour];
  if (!tr) { A.view = "tournaments"; return vTournaments(); }
  const teams = allTeams().filter(x => String(x.tournament) === String(G.tour));
  const has = Object.values(A.doc.games).some(g => String(g.league) === String(G.tour));
  const v = G.form || { cycles: 1, start: todayIso(), end: "", days: [5, 6], first: "10:00", last: "18:00", slot: 90, rinks: "", maxDay: 1, periodLength: 20, teams: teams.map(x => x.id) };
  const pv = G.preview;
  return `<div class="row" style="margin-bottom:10px"><button class="btn ghost" type="button" data-view="tournaments">‹ ${t("tournaments")}</button></div>
  <h2>${t("genTitle")}: ${esc(tourName(tr))}</h2>
  ${has ? `<p class="muted">${t("genExisting")}</p>` : ""}
  <form id="genForm" class="card">
    <h3>${t("genTeams")}</h3>
    ${teams.length < 2 ? `<p class="muted">${t("needTeams")}</p>` : `<div class="ck">${teams.map(x => `<label><input type="checkbox" name="team" value="${esc(x.id)}"${v.teams.includes(x.id) ? " checked" : ""}>${esc(x.name)}</label>`).join("")}</div>`}
    <div class="row" style="margin-top:12px">
      <label>${t("genCycles")}<select name="cycles"><option value="1"${+v.cycles === 1 ? " selected" : ""}>${t("genCycle1")}</option><option value="2"${+v.cycles === 2 ? " selected" : ""}>${t("genCycle2")}</option></select></label>
      <label>${t("genStart")}<input type="date" name="start" required value="${esc(v.start)}"></label>
      <label>${t("genEnd")}<input type="date" name="end" value="${esc(v.end)}"></label>
    </div>
    <h3 style="margin-top:12px">${t("genDays")}</h3>
    <div class="ck" style="grid-template-columns:repeat(7,minmax(0,1fr))">${T[lang].wd.map((w, i) => `<label><input type="checkbox" name="day" value="${i}"${v.days.includes(i) ? " checked" : ""}>${w}</label>`).join("")}</div>
    <div class="row" style="margin-top:12px">
      <label>${t("genFirst")}<input type="time" name="first" required value="${esc(v.first)}"></label>
      <label>${t("genLast")}<input type="time" name="last" required value="${esc(v.last)}"></label>
      <label>${t("genSlot")}<input type="number" name="slot" min="30" max="240" step="5" required value="${esc(v.slot)}"></label>
    </div>
    <div class="row" style="margin-top:12px">
      <label style="flex:2 1 260px">${t("genRinks")}<input name="rinks" required value="${esc(v.rinks)}" placeholder="${esc(t("genRinksPh"))}"></label>
      <label>${t("genMaxDay")}<select name="maxDay">${[1, 2, 3].map(n => `<option${+v.maxDay === n ? " selected" : ""}>${n}</option>`).join("")}</select></label>
      <label>${t("periodLen")}<select name="periodLength">${[20, 15, 12, 10].map(n => `<option${+v.periodLength === n ? " selected" : ""}>${n}</option>`).join("")}</select></label>
    </div>
    <div class="row" style="margin-top:14px"><button class="btn" type="submit">${t("genPreview")}</button></div>
  </form>
  ${G.msg ? `<div class="err" style="background:#e3f4e8;color:#0d4a22">${esc(G.msg)}</div>` : ""}
  ${pv ? `<div class="card"><h3>${pv.games.length} ${t("genGames")}</h3>
    ${pv.unplaced ? `<p class="err">${t("genUnplaced")} ${pv.unplaced}</p>` : ""}
    <div class="roster"><table><thead><tr><th>${t("date")}</th><th>${t("time")}</th><th>${t("venue")}</th><th>${t("home")}</th><th>${t("away")}</th></tr></thead><tbody>
    ${pv.games.map(g => `<tr><td>${esc(g.date)}</td><td>${esc(g.time)}</td><td>${esc(g.venue)}</td><td>${esc(team(g.home).name)}</td><td>${esc(team(g.away).name)}</td></tr>`).join("")}</tbody></table></div>
    ${pv.games.length ? `<div class="row" style="margin-top:12px"><button class="btn" type="button" data-act="genSave">${t("genSave")}</button></div>` : ""}</div>` : ""}`;
}

function roundRobin(ids, cycles) {
  const arr = ids.slice(); if (arr.length % 2) arr.push(null);
  const n = arr.length, rounds = [];
  let a = arr.slice();
  for (let r = 0; r < n - 1; r++) {
    const games = [];
    for (let i = 0; i < n / 2; i++) {
      let h = a[i], w = a[n - 1 - i];
      if (h === null || w === null) continue;
      if ((r + i) % 2 === 1) [h, w] = [w, h]; // spread home games
      games.push([h, w]);
    }
    rounds.push(games);
    a = [a[0], a[n - 1]].concat(a.slice(1, n - 1));
  }
  return cycles === 2 ? rounds.concat(rounds.map(g => g.map(([h, w]) => [w, h]))) : rounds;
}

function genPreview(form) {
  const fd = new FormData(form);
  const v = { teams: fd.getAll("team"), cycles: +fd.get("cycles"), start: fd.get("start"), end: fd.get("end"), days: fd.getAll("day").map(Number), first: fd.get("first"), last: fd.get("last"),
    slot: +fd.get("slot"), rinks: String(fd.get("rinks")), maxDay: +fd.get("maxDay"), periodLength: +fd.get("periodLength") };
  A.gen.form = v; A.gen.msg = ""; A.gen.preview = null; A.err = "";
  const rinks = v.rinks.split(",").map(x => x.trim()).filter(Boolean);
  const toMin = x => { const [h, m] = String(x).split(":").map(Number); return h * 60 + m; };
  const times = []; for (let m = toMin(v.first); m <= toMin(v.last); m += Math.max(15, v.slot)) times.push(String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"));
  if (v.teams.length < 2) { A.err = t("genNeed2"); return render(); }
  if (!rinks.length || !times.length || !v.days.length) { A.err = t("genNoSlots"); return render(); }
  const rounds = roundRobin(v.teams, v.cycles);
  const start = new Date(v.start + "T12:00:00"), end = v.end ? new Date(v.end + "T12:00:00") : null;
  const busy = {}, perDay = {}, used = {}, out = [];
  let unplaced = 0;
  rounds.flat().forEach(([h, w]) => {
    let placed = false;
    for (let d = 0; d < 366 && !placed; d++) {
      const day = new Date(start); day.setDate(start.getDate() + d);
      if (end && day > end) break;
      const wd = (day.getDay() + 6) % 7; // 0 = Monday
      if (!v.days.includes(wd)) continue;
      const iso = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
      if ((perDay[h + iso] || 0) >= v.maxDay || (perDay[w + iso] || 0) >= v.maxDay) continue;
      for (const tm of times) {
        if (busy[h + iso + tm] || busy[w + iso + tm]) continue;
        const rink = rinks.find(r => !used[iso + tm + r]);
        if (!rink) continue;
        used[iso + tm + rink] = busy[h + iso + tm] = busy[w + iso + tm] = true;
        perDay[h + iso] = (perDay[h + iso] || 0) + 1; perDay[w + iso] = (perDay[w + iso] || 0) + 1;
        out.push({ date: isoToEt(iso), sort: iso + tm, time: tm, venue: rink, home: h, away: w });
        placed = true; break;
      }
    }
    if (!placed) unplaced++;
  });
  out.sort((x, y) => x.sort.localeCompare(y.sort));
  A.gen.preview = { games: out, unplaced };
  render();
}

async function genSave() {
  const G = A.gen, v = G.form;
  try {
    const rows = G.preview.games.map(g => ({ id: rid("m-"), league: +G.tour, date: g.date, time: g.time, venue: g.venue, home: g.home, away: g.away, period_length: v.periodLength || 20,
      status: 0, period: 1, shots: { home: 0, away: 0 }, lineup: {}, events: [], updated_at: new Date().toISOString() }));
    chk(await sb.from("games").insert(rows));
    await load();
    G.preview = null; G.msg = t("genSaved") + " (" + rows.length + ")";
  } catch (e) { A.err = errText(e.message); }
  render();
}

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => { el.textContent = t(el.dataset.i); });
  document.querySelectorAll("[data-alang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.alang === lang)));
  document.querySelectorAll("header [data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === (A.view === "game" ? "games" : A.view))));
  const open = [...document.querySelectorAll("details[open] [data-lineup]")].map(x => x.dataset.lineup);
  document.querySelectorAll("header [data-view], header [data-act=logout]").forEach(b => { b.hidden = !A.user; });
  if (!A.user) { $("#app").innerHTML = (A.err ? `<div class="err">${esc(A.err)}</div>` : "") + vLogin(); return; }
  const body = A.view === "gen" ? vGen() : A.view === "teams" ? vTeams() : A.view === "game" ? vGame() : A.view === "games" ? vGames() : vTournaments();
  $("#app").innerHTML = (A.err ? `<div class="err">${esc(A.err)}</div>` : "") + body;
  open.forEach(s => { const el = document.querySelector(`[data-lineup="${s}"]`); if (el) el.closest("details").open = true; });
  const tf = $("#evForm [name=time]"); if (tf) tf.focus();
}

/* ---------- events ---------- */
document.addEventListener("click", async e => {
  const b = e.target.closest("button,[data-open]"); if (!b) return;
  const d = b.dataset, g = A.doc.games[A.game];
  if (d.act === "addPlayer") { addPlayer(); return; }
  if (d.delp != null) { A.editTeam.players.splice(+d.delp, 1); render(); return; }
  if (d.act === "togglePaste") { A.paste = !A.paste; render(); if (A.paste) $("#pasteBox").focus(); return; }
  if (d.act === "applyPaste") {
    const parsed = $("#pasteBox").value.split("\n").map(l => l.split(/[;\t]/).map(x => x.trim())).filter(x => x.length >= 2 && (x[1] || x[2]))
      .map(([nr, first, last, pos, line]) => ({ id: "", nr: nr || "", first: first || "", last: last || "", pos: /^[GD]$/i.test(pos || "") ? pos.toUpperCase() : "F", line: +line || 0 }));
    A.editTeam.players = (A.editTeam.players || []).filter(p => p.first || p.last).concat(parsed); A.paste = false; render(); return;
  }
  if (d.tgen) { A.view = "gen"; A.gen = { tour: d.tgen, preview: null, msg: "" }; render(); window.scrollTo(0, 0); return; }
  if (d.act === "genSave") { await genSave(); return; }
  if (d.act === "logout") { await sb.auth.signOut(); A.user = null; render(); return; }
  if (d.alang) { lang = d.alang; try { localStorage.setItem("eh-admin-lang", lang); } catch (x) {} render(); }
  else if (d.view) { A.view = d.view; A.form = null; A.editTeam = null; A.editTour = null; A.err = ""; if (d.view !== "game") A.filter = ""; render(); }
  else if (d.open) { A.view = "game"; A.game = d.open; A.form = null; render(); }
  else if (d.tteams) { A.view = "teams"; A.filter = d.tteams; A.editTeam = null; render(); }
  else if (d.tgames) { A.view = "games"; A.filter = d.tgames; A.form = null; render(); }
  else if (d.tedit) { A.editTour = Object.assign({}, A.doc.tournaments[d.tedit]); render(); window.scrollTo(0, 0); }
  else if (d.act === "cancelTour") { A.editTour = null; render(); }
  else if (d.act === "deleteTour") { if (confirm(t("confirmDelTour")) && await op({ op: "deleteTournament", id: A.editTour.id })) { A.editTour = null; render(); } }
  else if (d.team) { A.editTeam = JSON.parse(JSON.stringify(team(d.team))); render(); }
  else if (d.act === "newTeam") { A.editTeam = { name: "", players: [], tournament: A.filter && A.filter !== "-" ? A.filter : "" }; render(); }
  else if (d.act === "closeTeam") { A.editTeam = null; render(); }
  else if (d.act === "deleteTeam") { if (confirm(t("confirmDelTeam")) && await op({ op: "deleteTeam", id: A.editTeam.id })) { A.editTeam = null; render(); } }
  else if (d.act === "cancelForm") { A.form = null; render(); }
  else if (d.act === "editGame") { A.form = Object.assign({}, g); A.view = "games"; render(); }
  else if (d.act === "deleteGame") { if (confirm(t("confirmDelGame")) && await op({ op: "deleteGame", id: g.id })) { A.view = "games"; render(); } }
  else if (d.act === "cancelEv") { A.form = null; render(); }
  else if (d.ev) { A.form = { gameId: g.id, type: d.ev, side: d.side }; render(); }
  else if (d.period) op({ op: "status", id: g.id, status: g.status, period: +d.period });
  else if (d.status) { if (d.status === "4" && !confirm(t("confirmFinish"))) return; op({ op: "status", id: g.id, status: +d.status }); }
  else if (d.shot) op({ op: "shot", id: g.id, side: d.shot, delta: +d.d });
  else if (d.del) { if (confirm(t("confirmDelEv"))) op({ op: "deleteEvent", id: g.id, eventId: d.del }); }
});
// live roster editing (no re-render, keeps the cursor in place)
document.addEventListener("input", e => {
  const el = e.target;
  if (el.dataset.pi != null && A.editTeam) { const p = A.editTeam.players[+el.dataset.pi]; if (p) p[el.dataset.pf] = el.dataset.pf === "line" ? +el.value : el.value; }
  else if (el.dataset.tf && A.editTeam) A.editTeam[el.dataset.tf] = el.value;
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.dataset && e.target.dataset.pi != null && e.target.tagName === "INPUT") { e.preventDefault(); addPlayer(); }
});
function addPlayer() {
  const ps = A.editTeam.players = A.editTeam.players || [];
  const last = ps[ps.length - 1];
  ps.push({ id: "", nr: "", first: "", last: "", pos: last && last.pos !== "G" ? last.pos : "F", line: last ? +last.line || 0 : 0 });
  render();
  const inputs = document.querySelectorAll('input[data-pf="nr"]'); if (inputs.length) inputs[inputs.length - 1].focus();
}
document.addEventListener("change", e => {
  const box = e.target.closest("[data-lineup]");
  if (box) return op({ op: "lineup", id: A.game, side: box.dataset.lineup, players: [...box.querySelectorAll("input:checked")].map(i => i.value) });
  if (e.target.matches("[data-goalie]")) return op({ op: "goalie", id: A.game, side: e.target.dataset.goalie, player: e.target.value });
  if (e.target.matches("[data-gleague]")) { A.form = Object.assign({}, A.form || {}, { league: e.target.value, home: "", away: "" }); render(); }
  if (e.target.matches("[data-gfilter],[data-tfilter]")) { A.filter = e.target.value; render(); }
});
document.addEventListener("submit", async e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (e.target.id === "loginForm") {
    A.err = "";
    const r = await sb.auth.signInWithPassword({ email: f.email, password: f.password });
    if (r.error) { A.err = t("wrongLogin"); render(); return; }
    return start();
  } else if (e.target.id === "tourForm") {
    if (await op({ op: "saveTournament", tournament: { id: A.editTour ? A.editTour.id : "", et: f.et, en: f.en } })) { A.editTour = null; render(); }
  } else if (e.target.id === "gameForm") {
    const ok = await op({ op: "saveGame", game: { id: (A.form && A.form.id) || "", league: f.league, date: isoToEt(f.date), time: f.time, venue: f.venue, home: f.home, away: f.away, periodLength: f.periodLength } });
    if (ok) { A.form = null; render(); }
  } else if (e.target.id === "teamForm") {
    const players = (A.editTeam.players || []).filter(p => String(p.first || "").trim() || String(p.last || "").trim());
    if (await op({ op: "saveTeam", team: { id: A.editTeam.id || "", name: f.name, tournament: f.tournament || "", coach: f.coach, players } })) { A.editTeam = null; A.paste = false; render(); }
  } else if (e.target.id === "genForm") {
    genPreview(e.target);
  } else if (e.target.id === "evForm") {
    const ev = Object.assign({ type: A.form.type, side: A.form.side }, f, { en: !!f.en, ps: !!f.ps });
    if (await op({ op: "addEvent", id: A.game, event: ev })) { A.form = null; render(); }
  }
});
start().catch(e => { $("#app").innerHTML = `<div class="err">${esc(e.message)}</div>`; });
}
