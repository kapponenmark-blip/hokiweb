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
    group: "Alagrupp", groupPh: "nt A", stage: "Etapp", stageNone: "Põhiturniir / alagrupp", stR16: "1/8-finaal", stQF: "Veerandfinaal", stSF: "Poolfinaal", stF: "Finaal", st3P: "Pronksimäng", officials: "Kohtunikud", officialsPh: "Peakohtunik, joonekohtunikud", pdf: "Protokoll (PDF)",
    byGroup: "Igaüks igaühega alagrupi sees", poTitle: "Play-off", poTeams: "Play-off meeskondi", poSeed: "Paigutus tabeli järgi (alagruppide puhul ristamisi)", poDate: "Kuupäev", poMake: "Näita paare", poSave: "Salvesta play-off mängud", poNext: "Loo järgmine ring", poNotDone: "Praeguse ringi kõik mängud pole veel lõppenud (või mõni lõppes viigiga).", poDone: "Play-off on valmis – finaal on mängitud.", poExists: "Play-off on juba alustatud:", poNeed: "Play-off jaoks on vaja vähemalt kahte meeskonda tabelis.", poSaved: "Play-off mängud salvestatud.",
    brand: "Turniiri kujundus", color: "Turniiri värv", logo: "Logo", upload: "Laadi pilt üles", removeImg: "Eemalda", sponsors: "Toetajad", spName: "Nimi", spUrl: "Veebileht (https://…)", addSponsor: "+ Lisa toetaja", brandHelp: "Logo ja toetajad on näha turniiri lehel ja mängude protokollides. Pilt kuni 1 MB (PNG, JPG, WEBP).", uploadErr: "Pildi üleslaadimine ei õnnestunud.",
    secs: "Sekretärid", secsHelp: "Sekretär saab sisse logida ja hallata ainult seda turniiri: meeskonnad, mängud, protokollid.", secEmail: "E-post", secPw: "Parool (vähemalt 8 märki, uuele kasutajale)", secAdd: "Lisa sekretär", secNone: "Sekretäre pole.", secRemove: "Eemalda", confirmSecRemove: "Eemaldada sekretär sellest turniirist?", secAdded: "Sekretär lisatud.", secCreated: "Uus kasutaja loodud – anna sekretärile e-post ja parool.",
    shootout: "Karistusvisete seeria – võitja", soNone: "Pole", confirmTie: "Seis on viigis. Kas karistusvisete seeria võitja on valitud? Play-offis ja tabelis on vaja võitjat.", soWin: "KV võitja",
    gChange: "Väravavahi vahetus", inNet: "Väravas", emptyNet: "Tühi värav (väravavaht välja)", newGoalie: "Uus väravavaht / tühi värav", goalieEv: "Väravavaht", netEmpty: "tühi värav", gChangeHelp: "Pealelöögid ja lastud väravad arvestatakse sellele väravavahile, kes on parajasti väravas.",
    startGoalie: "Alustav väravavaht", pickGoalie: "Vali alustav väravavaht – muidu ei arvestata tõrjeid.", noGoalie: "Koosseisus pole väravavahti.",
    coach: "Peatreener", coachPh: "Ees- ja perekonnanimi", rosterT: "Koosseis", nr: "Nr", first: "Eesnimi", last: "Perekonnanimi", pos: "Pos.", line: "Viisik",
    addPlayer: "+ Lisa mängija", pasteList: "Kleebi nimekiri", applyPaste: "Lisa nimekirjast", pasteHelp: "Üks mängija rea kohta: number; eesnimi; perekonnanimi; positsioon (G, D, F); viisik. Sobib ka kopeerimine Excelist.", posG: "Väravavaht", posD: "Kaitsja", posF: "Ründaja", delPlayer: "Eemalda mängija",
    gen: "Ajakava generaator", genTitle: "Ajakava generaator", genTeams: "Meeskonnad", genCycles: "Ringe", genCycle1: "1 ring (igaüks igaühega)", genCycle2: "2 ringi (kodus ja võõrsil)", genStart: "Alguskuupäev", genEnd: "Lõppkuupäev (valikuline)", genDays: "Mängupäevad",
    genFirst: "Esimese mängu algus", genLast: "Viimase mängu algus (hiljemalt)", genSlot: "Ühe mängu aeg koos pausiga, min", genRinks: "Väljakud (komaga eraldatud)", genRinksPh: "Tondiraba 1, Tondiraba 2", genMaxDay: "Mänge meeskonnale päevas", genPreview: "Näita eelvaadet", genSave: "Salvesta kõik mängud",
    genNeed2: "Vali vähemalt kaks meeskonda.", genNoSlots: "Valitud päevadel ja kellaaegadel pole ühtegi vaba aega.", genUnplaced: "Kõik mängud ei mahtunud lõppkuupäevaks:", genGames: "mängu", genSaved: "Mängud salvestatud.", genExisting: "Turniiril on juba mänge – uued lisatakse olemasolevatele.",
    wd: ["E", "T", "K", "N", "R", "L", "P"],
    signIn: "Logi sisse", email: "E-post", password: "Parool", wrongLogin: "Vale e-post või parool.", notAdmin: "Sellel kasutajal pole sekretäri õigusi.",
    err: { teamInUse: "Meeskond osaleb mängudes – kustuta enne mängud.", bothTeams: "Vali kaks erinevat meeskonda.", badTime: "Vale aeg (mm:ss).", noScorer: "Vali värava löönud mängija.", gameNotFound: "Mängu ei leitud.", name: "Sisesta nimi.", unknownOp: "Tundmatu toiming.", badSide: "Vale pool.", badEmail: "Vale e-posti aadress.", shortPassword: "Uuel kasutajal peab olema parool (vähemalt 8 märki).", badTournament: "Turniiri ei leitud." } },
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
    group: "Group", groupPh: "e.g. A", stage: "Stage", stageNone: "Regular / group stage", stR16: "Round of 16", stQF: "Quarterfinal", stSF: "Semifinal", stF: "Final", st3P: "Bronze game", officials: "Officials", officialsPh: "Referee, linesmen", pdf: "Game sheet (PDF)",
    byGroup: "Round robin inside each group", poTitle: "Playoffs", poTeams: "Playoff teams", poSeed: "Seeded by the standings (crossed between groups)", poDate: "Date", poMake: "Show pairs", poSave: "Save playoff games", poNext: "Create next round", poNotDone: "Not all games of the current round are finished yet (or one ended in a tie).", poDone: "The playoffs are complete – the final has been played.", poExists: "The playoffs have started:", poNeed: "The playoffs need at least two teams in the standings.", poSaved: "Playoff games saved.",
    brand: "Tournament design", color: "Tournament colour", logo: "Logo", upload: "Upload image", removeImg: "Remove", sponsors: "Sponsors", spName: "Name", spUrl: "Website (https://…)", addSponsor: "+ Add sponsor", brandHelp: "The logo and sponsors show on the tournament page and in the game sheets. Image up to 1 MB (PNG, JPG, WEBP).", uploadErr: "The image could not be uploaded.",
    secs: "Secretaries", secsHelp: "A secretary can sign in and manage only this tournament: teams, games, game sheets.", secEmail: "E-mail", secPw: "Password (at least 8 characters, for a new user)", secAdd: "Add secretary", secNone: "No secretaries.", secRemove: "Remove", confirmSecRemove: "Remove the secretary from this tournament?", secAdded: "Secretary added.", secCreated: "New user created – give the secretary the e-mail and password.",
    shootout: "Shootout – winner", soNone: "None", confirmTie: "The score is tied. Has the shootout winner been chosen? The standings and playoffs need a winner.", soWin: "SO winner",
    gChange: "Goalie change", inNet: "In goal", emptyNet: "Empty net (goalie pulled)", newGoalie: "New goalie / empty net", goalieEv: "Goalie", netEmpty: "empty net", gChangeHelp: "Shots and goals against are counted for the goalie who is in goal at that moment.",
    startGoalie: "Starting goalie", pickGoalie: "Choose the starting goalie – otherwise saves are not counted.", noGoalie: "No goalie in the lineup.",
    coach: "Head coach", coachPh: "First and last name", rosterT: "Roster", nr: "No.", first: "First name", last: "Last name", pos: "Pos.", line: "Line",
    addPlayer: "+ Add player", pasteList: "Paste a list", applyPaste: "Add from list", pasteHelp: "One player per line: number; first name; last name; position (G, D, F); line. Copying from Excel works too.", posG: "Goalie", posD: "Defence", posF: "Forward", delPlayer: "Remove player",
    gen: "Schedule generator", genTitle: "Schedule generator", genTeams: "Teams", genCycles: "Rounds", genCycle1: "1 round (everyone plays everyone)", genCycle2: "2 rounds (home and away)", genStart: "Start date", genEnd: "End date (optional)", genDays: "Game days",
    genFirst: "First game starts", genLast: "Last game starts (latest)", genSlot: "Time per game incl. break, min", genRinks: "Rinks (comma separated)", genRinksPh: "Tondiraba 1, Tondiraba 2", genMaxDay: "Games per team per day", genPreview: "Show preview", genSave: "Save all games",
    genNeed2: "Choose at least two teams.", genNoSlots: "There are no free time slots on the chosen days and times.", genUnplaced: "Not all games fit before the end date:", genGames: "games", genSaved: "Games saved.", genExisting: "The tournament already has games – new ones are added to them.",
    wd: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    signIn: "Sign in", email: "E-mail", password: "Password", wrongLogin: "Wrong e-mail or password.", notAdmin: "This user has no secretary rights.",
    err: { teamInUse: "The team plays in games – delete the games first.", bothTeams: "Choose two different teams.", badTime: "Wrong time (mm:ss).", noScorer: "Choose the scorer.", gameNotFound: "Game not found.", name: "Enter a name.", unknownOp: "Unknown operation.", badSide: "Wrong side.", badEmail: "Wrong e-mail address.", shortPassword: "A new user needs a password (at least 8 characters).", badTournament: "Tournament not found." } }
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
    tournaments: Object.fromEntries(tours.filter(x => mayEdit(x.id)).map(x => [String(x.id), { id: String(x.id), et: x.et, en: x.en || "", created: Date.parse(x.created_at), logo: x.logo || "", color: x.color || "", sponsors: Array.isArray(x.sponsors) ? x.sponsors : [] }])),
    teams: Object.fromEntries(teams.filter(x => A.role.admin || mayEdit(x.tournament)).map(x => [x.id, { id: x.id, name: x.name, tournament: x.tournament == null ? "" : String(x.tournament), coach: x.coach || "", grp: x.grp || "", players: x.players || [] }])),
    games: Object.fromEntries(games.filter(x => A.role.admin || mayEdit(x.league)).map(x => [x.id, { id: x.id, league: x.league, stage: x.stage || "", officials: x.officials || "", shootout: x.shootout || "", date: x.date, time: x.time, venue: x.venue || "", home: x.home, away: x.away, periodLength: x.period_length, status: x.status, period: x.period, shots: x.shots || { home: 0, away: 0 }, lineup: x.lineup || {}, events: x.events || [] }]))
  };
  A.leagues = (A.role.admin ? C.leagues : []).concat(tours.filter(x => mayEdit(x.id)).map(x => ({ id: x.id, et: x.et, en: x.en || x.et })));
}

// role: admin sees everything; a secretary only the tournaments given to them
A.role = { admin: false, tournaments: [] };
const mayEdit = id => A.role.admin || (id != null && id !== "" && A.role.tournaments.map(String).includes(String(id)));
const gameRow = g => ({ id: g.id, stage: g.stage || null, officials: g.officials || null, shootout: g.shootout === "home" || g.shootout === "away" ? g.shootout : null, league: +g.league, date: g.date, time: g.time, venue: g.venue, home: g.home, away: g.away, period_length: +g.periodLength || 20, status: g.status, period: g.period, shots: g.shots, lineup: g.lineup, events: g.events, updated_at: new Date().toISOString() });
async function saveGame(g) { chk(await sb.from("games").upsert(gameRow(g))); }

async function runOp(o) {
  const D = A.doc;
  const game = () => D.games[o.id] || fail("gameNotFound");
  switch (o.op) {
    case "saveTournament": {
      const et = String(o.tournament.et || "").trim().slice(0, 60); if (!et) fail("name");
      const tr = o.tournament, en = String(tr.en || "").trim().slice(0, 60) || null;
      if (tr.id) {
        const sp = (tr.sponsors || []).map(x => ({ name: String(x.name || "").trim().slice(0, 60), url: /^https?:\/\//i.test(x.url || "") ? String(x.url).trim().slice(0, 300) : "", logo: /^https:\/\//.test(x.logo || "") ? x.logo : "" })).filter(x => x.name || x.logo).slice(0, 12);
        chk(await sb.from("tournaments").update({ et, en, color: /^#[0-9a-f]{6}$/i.test(tr.color || "") ? tr.color : null, logo: /^https:\/\//.test(tr.logo || "") ? tr.logo : null, sponsors: sp }).eq("id", +tr.id));
      } else {
        const { data: all } = await sb.from("tournaments").select("id");
        const id = Math.max(900000, ...(all || []).map(x => +x.id)) + 1;
        chk(await sb.from("tournaments").insert({ id, et, en }));
      }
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
      if (!A.role.admin && !tour) fail("badTournament");
      chk(await sb.from("teams").upsert({ id: tm.id || rid("t-"), name: String(tm.name || "").trim().slice(0, 60), tournament: tour, coach: String(tm.coach || "").trim().slice(0, 80) || null, grp: String(tm.grp || "").trim().toUpperCase().slice(0, 3) || null, players }));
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
      await saveGame(Object.assign({}, old, { id: g.id || rid("m-"), league: g.league, date: g.date, time: String(g.time).slice(0, 5), venue: String(g.venue || "").slice(0, 80), home: g.home, away: g.away, periodLength: Math.min(30, Math.max(5, +g.periodLength || 20)), stage: /^(R16|QF|SF|F|3P):\d{1,2}$/.test(g.stage || "") ? g.stage : "", officials: String(g.officials || "").trim().slice(0, 160) }));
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
    case "shootout": { const g = game(); g.shootout = o.side === "home" || o.side === "away" ? o.side : ""; await saveGame(g); break; }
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
    const r = await sb.rpc("my_role");
    A.role = r.data && !r.error ? { admin: !!r.data.admin, tournaments: r.data.tournaments || [] } : { admin: false, tournaments: [] };
    if (!A.role.admin && !A.role.tournaments.length) { await sb.auth.signOut(); A.user = null; A.err = t("notAdmin"); }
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
  ${f || A.role.admin ? `<form id="tourForm" class="card"><h3>${f ? t("editTournament") : t("newTournament")}</h3><div class="row">
    <label>${t("nameEt")}<input name="et" required value="${esc(f ? f.et : "")}"></label>
    <label>${t("nameEn")}<input name="en" value="${esc(f ? f.en : "")}"></label>
    <button class="btn" type="submit">${f ? t("save") : t("create")}</button>
    ${f ? `<button class="btn ghost" type="button" data-act="cancelTour">${t("cancel")}</button>${A.role.admin ? `<button class="btn red" type="button" data-act="deleteTour" style="margin-left:auto">${t("deleteTournament")}</button>` : ""}` : ""}
  </div>${f && f.id ? brandForm(f) : ""}</form>${f && f.id && A.role.admin ? secsPanel(f) : ""}` : ""}
  <div class="card list">${list.length ? list.map(tr => {
    const nt = allTeams().filter(x => String(x.tournament) === String(tr.id)).length, ng = Object.values(A.doc.games).filter(g => String(g.league) === String(tr.id)).length;
    return `<div class="item" style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:12px 4px;border-bottom:1px solid var(--line)">
      <span><b>${esc(tourName(tr))}</b><br><span class="muted">${nt} ${t("teamsN")} · ${ng} ${t("gamesN")}</span></span>
      <span class="row"><button class="btn ghost" type="button" data-tteams="${esc(tr.id)}">${t("openTeams")}</button><button class="btn ghost" type="button" data-tgames="${esc(tr.id)}">${t("openGames")}</button><button class="btn ghost" type="button" data-tgen="${esc(tr.id)}">${t("gen")}</button><button class="btn ghost" type="button" data-tedit="${esc(tr.id)}">${t("edit")}</button></span></div>`;
  }).join("") : `<p class="muted">${t("noTournaments")}</p>`}</div>`;
}

function brandForm(f) {
  const img = (url, key) => url ? `<img src="${esc(url)}" alt="" class="bimg"><button class="btn ghost" type="button" data-rmimg="${key}">${t("removeImg")}</button>` : "";
  return `<h3 style="margin-top:18px">${t("brand")}</h3><p class="muted" style="margin:0 0 8px">${t("brandHelp")}</p>
    <div class="row" style="align-items:end">
      <label style="flex:0 0 160px">${t("color")}<input type="color" data-tc="color" value="${esc(/^#[0-9a-f]{6}$/i.test(f.color || "") ? f.color : "#0072ce")}" style="min-height:44px;padding:4px"></label>
      <div style="flex:1 1 260px"><span class="muted">${t("logo")}</span><div class="row" style="align-items:center">${img(f.logo, "logo")}<label class="btn ghost upl">${t("upload")}<input type="file" accept="image/png,image/jpeg,image/webp" data-upload="logo" hidden></label></div></div>
    </div>
    <h3 style="margin-top:14px">${t("sponsors")}</h3>
    ${(f.sponsors || []).map((x, i) => `<div class="row sprow" style="align-items:end">
      <label>${t("spName")}<input data-sp="${i}" data-spf="name" value="${esc(x.name || "")}"></label>
      <label>${t("spUrl")}<input data-sp="${i}" data-spf="url" value="${esc(x.url || "")}" inputmode="url"></label>
      <div class="row" style="flex:0 0 auto;align-items:center">${img(x.logo, "sp" + i)}<label class="btn ghost upl">${t("upload")}<input type="file" accept="image/png,image/jpeg,image/webp" data-upload="sp" data-si="${i}" hidden></label>
      <button class="x" type="button" data-delsp="${i}" aria-label="×">×</button></div></div>`).join("")}
    <div class="row" style="margin-top:8px"><button class="btn ghost" type="button" data-act="addSponsor">${t("addSponsor")}</button></div>
    <div class="row" style="margin-top:14px"><button class="btn" type="submit">${t("save")}</button></div>`;
}
function secsPanel(f) {
  const S = A.secs && A.secs.tour === f.id ? A.secs : null;
  if (!S) { loadSecs(f.id); return `<div class="card"><h3>${t("secs")}</h3><p class="muted">${t("loading")}</p></div>`; }
  return `<div class="card"><h3>${t("secs")}</h3><p class="muted" style="margin:0 0 8px">${t("secsHelp")}</p>
    ${S.msg ? `<div class="err" style="background:#e3f4e8;color:#0d4a22">${esc(S.msg)}</div>` : ""}
    ${S.list.length ? S.list.map(x => `<div class="row" style="align-items:center;border-bottom:1px solid var(--line);padding:6px 0"><span style="flex:1">${esc(x.email)}</span><button class="btn ghost" type="button" data-rmsec="${esc(x.email)}" style="color:var(--red)">${t("secRemove")}</button></div>`).join("") : `<p class="muted">${t("secNone")}</p>`}
    <form id="secForm" class="row" style="margin-top:10px;align-items:end">
      <label>${t("secEmail")}<input type="email" name="email" required autocomplete="off"></label>
      <label>${t("secPw")}<input type="text" name="password" minlength="8" autocomplete="new-password"></label>
      <button class="btn" type="submit">${t("secAdd")}</button></form></div>`;
}
async function secsCall(body) {
  const r = await sb.functions.invoke("secretaries", { body });
  if (r.error) { let m = r.error.message; try { const j = await r.error.context.json(); m = j.error || m; } catch (e) {} throw new Error(m); }
  return r.data;
}
async function loadSecs(tour) {
  try { const r = await secsCall({ action: "list", tournament: +tour }); A.secs = { tour, list: r.list || [], msg: "" }; }
  catch (e) { A.secs = { tour, list: [], msg: "" }; A.err = errText(e.message); }
  render();
}
// image upload into the public "brand" bucket, folder = tournament id
async function uploadImg(file, tour) {
  if (!file || file.size > 1048576 || !/^image\/(png|jpeg|webp)$/.test(file.type)) throw new Error(t("uploadErr"));
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const path = `${tour}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const r = await sb.storage.from("brand").upload(path, file, { contentType: file.type, upsert: false });
  if (r.error) throw new Error(t("uploadErr") + " " + r.error.message);
  return sb.storage.from("brand").getPublicUrl(path).data.publicUrl;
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
      ${(() => { const cur = f.stage || ""; const o = [["", t("stageNone")]]; ["R16:8", "QF:4", "SF:2", "F:1", "3P:1"].forEach(x => { const [k, n] = x.split(":"); for (let i = 1; i <= +n; i++) o.push([k + ":" + i, t("st" + k) + (+n > 1 ? " " + i : "")]); }); return `<label>${t("stage")}<select name="stage">${o.map(([v, l]) => `<option value="${v}"${v === cur ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`; })()}
      <label style="flex:2 1 260px">${t("officials")}<input name="officials" value="${esc(f.officials || "")}" placeholder="${esc(t("officialsPh"))}"></label>
      <button class="btn" type="submit">${f.id ? t("save") : t("create")}</button>`}
      ${f.id ? `<button class="btn ghost" type="button" data-act="cancelForm">${t("cancel")}</button>` : ""}
    </form>
  </div>
  <div class="row" style="margin-bottom:10px"><label style="flex:0 1 320px">${t("league")}<select data-gfilter><option value="">${t("allLeagues")}</option>${leagueOpts(A.filter)}</select></label></div>
  <div class="card list">${games.length ? games.map(g => { const s = score(g); return `<button class="item" type="button" data-open="${esc(g.id)}">
      <span class="muted">${esc(g.date)}<br>${esc(g.time)}</span>
      <span><b>${esc(team(g.home).name)} – ${esc(team(g.away).name)}</b><br><span class="muted">${esc(leagueName(g.league))}${g.stage ? " · " + esc(stageLabel(g.stage)) : ""}${g.venue ? " · " + esc(g.venue) : ""}</span></span>
      <span>${g.status ? `<b>${s.home}:${s.away}</b>${g.shootout && s.home === s.away ? ` <span class="muted">(${t("soWin")}: ${esc(team(g[g.shootout]).name)})</span>` : ""} ` : ""}${statusChip(g)}</span></button>`; }).join("") : `<p class="muted">${t("noGames")}</p>`}</div>`;
}

function vTeams() {
  const tm = A.editTeam;
  const tourOpts = sel => (A.role.admin ? `<option value="">${esc(t("noTournament"))}</option>` : "") + tours().map(tr => `<option value="${esc(tr.id)}"${String(tr.id) === String(sel) ? " selected" : ""}>${esc(tourName(tr))}</option>`).join("");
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
      <label>${t("coach")}<input name="coach" data-tf="coach" value="${esc(tm.coach || "")}" placeholder="${esc(t("coachPh"))}"></label>
      <label style="flex:0 0 120px">${t("group")}<input name="grp" data-tf="grp" maxlength="3" value="${esc(tm.grp || "")}" placeholder="${esc(t("groupPh"))}"></label></div>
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
    <div class="card list">${list.map(x => `<button class="item" type="button" data-team="${esc(x.id)}"><span></span><span><b>${esc(x.name)}</b><br><span class="muted">${x.players.length} ${t("players")}${x.grp ? " · " + t("group") + " " + esc(x.grp) : ""}${x.tournament && isTour(x.tournament) ? " · " + esc(leagueName(x.tournament)) : ""}</span></span><span>›</span></button>`).join("") || `<p class="muted">${t("noTeams")}</p>`}</div>`;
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
      <a class="btn ghost" style="display:inline-flex;align-items:center;text-decoration:none" href="../print.html#g${esc(g.league)}-${encodeURIComponent(g.id)}" target="_blank">${t("pdf")}</a>
      <button class="btn ghost" type="button" data-act="deleteGame" style="margin-left:auto;color:var(--red)">${t("deleteGame")}</button></div>
    <div class="board"><div class="muted" style="color:#9fb3c8">${esc(leagueName(g.league))} · ${esc(g.date)} ${esc(g.time)}${g.venue ? " · " + esc(g.venue) : ""}</div>
      <div class="sc"><div class="tm" style="text-align:right">${esc(h.name)}</div><div class="big">${s.home}:${s.away}</div><div class="tm" style="text-align:left">${esc(a.name)}</div></div>
      <div>${statusChip(g)}</div>
      <div class="seg" role="group" aria-label="${esc(t("period"))}">${[1, 2, 3, 4].map(per).join("")}</div>
      ${g.status !== 0 && g.period === 4 && s.home === s.away ? `<div class="so"><div class="muted" style="color:#9fb3c8;margin-top:12px">${t("shootout")}</div><div class="seg" role="group" aria-label="${esc(t("shootout"))}">
        <button type="button" data-so="" aria-pressed="${!g.shootout}">${t("soNone")}</button><button type="button" data-so="home" aria-pressed="${g.shootout === "home"}">${esc(h.name)}</button><button type="button" data-so="away" aria-pressed="${g.shootout === "away"}">${esc(a.name)}</button></div></div>` : ""}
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
      ${teams.some(x => x.grp) ? `<label style="flex:0 0 auto;flex-direction:row;display:flex;gap:8px;align-items:center"><input type="checkbox" name="byGroup" style="width:20px"${v.byGroup !== false ? " checked" : ""}>${t("byGroup")}</label>` : ""}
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
    ${pv.games.length ? `<div class="row" style="margin-top:12px"><button class="btn" type="button" data-act="genSave">${t("genSave")}</button></div>` : ""}</div>` : ""}
  ${poCard(G)}`;
}

/* ---------- playoffs: seeded bracket from the standings, next round from the winners ---------- */
const PO = ["R16", "QF", "SF", "F"];
const stageLabel = st => { const [k, n] = String(st || "").split(":"); return t("st" + k) + (n && k !== "F" && k !== "3P" ? " " + n : ""); };
const winnerOf = g => { if (!g || g.status !== 4) return null; const s = score(g); return s.home > s.away ? g.home : s.away > s.home ? g.away : g.shootout === "home" ? g.home : g.shootout === "away" ? g.away : null; };
const loserOf = g => { const w = winnerOf(g); return w ? (w === g.home ? g.away : g.home) : null; };
// standings of the regular / group games: [[group, [teamId…]]…]
function poTable(tour) {
  const tab = {};
  allTeams().filter(x => String(x.tournament) === String(tour)).forEach(x => { tab[x.id] = { id: x.id, grp: x.grp || "", p: 0, gd: 0, gf: 0 }; });
  Object.values(A.doc.games).filter(g => String(g.league) === String(tour) && g.status === 4 && !g.stage).forEach(g => {
    const s = Object.assign({}, score(g)), ot = g.events.some(e => e.type === "goal" && e.period === 4) || g.period === 4 || (s.home === s.away && !!g.shootout);
    if (s.home === s.away && g.shootout) s[g.shootout]++;
    [[g.home, s.home, s.away], [g.away, s.away, s.home]].forEach(([id, f, a]) => { const x = tab[id]; if (!x) return; x.gf += f; x.gd += f - a; x.p += f > a ? 2 : (f < a && ot ? 1 : 0); });
  });
  const by = {}; Object.values(tab).forEach(x => (by[x.grp] = by[x.grp] || []).push(x));
  return Object.keys(by).sort().map(k => [k, by[k].sort((a, b) => b.p - a.p || b.gd - a.gd || b.gf - a.gf).map(x => x.id)]);
}
const SEED = { 2: [1, 2], 4: [1, 4, 2, 3], 8: [1, 8, 4, 5, 2, 7, 3, 6], 16: [1, 16, 8, 9, 4, 13, 5, 12, 2, 15, 7, 10, 3, 14, 6, 11] };
function poPairs(tour, n) {
  const tb = poTable(tour);
  const seeds = []; // groups interleaved by place: A1, B1, A2, B2 … gives crossed pairs
  for (let r = 0; seeds.length < n && tb.some(([, l]) => l[r]); r++) tb.forEach(([, l]) => { if (l[r] && seeds.length < n) seeds.push(l[r]); });
  if (seeds.length < n) return null;
  const order = SEED[n], st = { 2: "F", 4: "SF", 8: "QF", 16: "R16" }[n], out = [];
  for (let i = 0; i < n / 2; i++) out.push({ stage: st + ":" + (i + 1), home: seeds[order[2 * i] - 1], away: seeds[order[2 * i + 1] - 1] });
  return out;
}
function poState(tour) {
  const po = Object.values(A.doc.games).filter(g => String(g.league) === String(tour) && g.stage);
  if (!po.length) return { started: false };
  const cur = PO.slice().reverse().find(k => po.some(g => g.stage.startsWith(k + ":")));
  const games = po.filter(g => g.stage.startsWith(cur + ":"));
  const slot = s => +s.split(":")[1];
  const last = n => { const l = games.filter(g => slot(g.stage) === n).sort((a, b) => dsort(a).localeCompare(dsort(b))); return l[l.length - 1]; };
  const nSlots = Math.max(...games.map(g => slot(g.stage)));
  const done = Array.from({ length: nSlots }, (_, i) => winnerOf(last(i + 1))).every(Boolean);
  if (cur === "F") return { started: true, cur, done, final: true };
  const next = PO[PO.indexOf(cur) + 1], pairs = [];
  if (done) {
    for (let i = 1; i <= nSlots / 2; i++) pairs.push({ stage: next + ":" + i, home: winnerOf(last(2 * i - 1)), away: winnerOf(last(2 * i)) });
    if (cur === "SF") pairs.push({ stage: "3P:1", home: loserOf(last(1)), away: loserOf(last(2)) });
  }
  return { started: true, cur, done, pairs };
}
function poCard(G) {
  const tour = G.tour, teams = allTeams().filter(x => String(x.tournament) === String(tour));
  const P = G.po || { n: [16, 8, 4, 2].find(k => k <= teams.length) || 2, date: todayIso(), first: "12:00", slot: 90, rinks: (G.form && G.form.rinks) || "" };
  const st = poState(tour);
  let body = "";
  if (st.started && st.final && st.done) body = `<p class="muted">${t("poDone")}</p>`;
  else if (st.started && !st.done) body = `<p class="muted">${t("poExists")} ${esc(t("st" + st.cur))}. ${t("poNotDone")}</p>`;
  const fields = `<div class="row" style="margin-top:8px">
      ${st.started ? "" : `<label>${t("poTeams")}<select name="n">${[2, 4, 8, 16].filter(k => k <= teams.length).map(k => `<option${+P.n === k ? " selected" : ""}>${k}</option>`).join("")}</select></label>`}
      <label>${t("poDate")}<input type="date" name="date" required value="${esc(P.date)}"></label>
      <label>${t("genFirst")}<input type="time" name="first" required value="${esc(P.first)}"></label>
      <label>${t("genSlot")}<input type="number" name="slot" min="30" max="240" step="5" required value="${esc(P.slot)}"></label>
      <label style="flex:2 1 220px">${t("genRinks")}<input name="rinks" required value="${esc(P.rinks)}" placeholder="${esc(t("genRinksPh"))}"></label></div>`;
  const pv = G.poPreview;
  return `<form id="poForm" class="card"><h3>${t("poTitle")}</h3>${st.started ? "" : `<p class="muted" style="margin:0">${t("poSeed")}</p>`}${body}
    ${(!st.started || (st.done && !st.final)) ? fields + `<div class="row" style="margin-top:12px"><button class="btn" type="submit">${st.started ? t("poNext") : t("poMake")}</button></div>` : ""}
    ${pv ? `<div class="roster" style="margin-top:12px"><table><thead><tr><th>${t("stage")}</th><th>${t("date")}</th><th>${t("time")}</th><th>${t("venue")}</th><th>${t("home")}</th><th>${t("away")}</th></tr></thead><tbody>
      ${pv.map(g => `<tr><td>${esc(stageLabel(g.stage))}</td><td>${esc(g.date)}</td><td>${esc(g.time)}</td><td>${esc(g.venue)}</td><td>${esc(team(g.home).name)}</td><td>${esc(team(g.away).name)}</td></tr>`).join("")}</tbody></table></div>
      <div class="row" style="margin-top:12px"><button class="btn" type="button" data-act="poSave">${t("poSave")}</button></div>` : ""}</form>`;
}
function poPreview(form) {
  const fd = new FormData(form), G = A.gen;
  const P = G.po = { n: +fd.get("n") || (G.po && G.po.n) || 4, date: fd.get("date"), first: fd.get("first"), slot: +fd.get("slot") || 90, rinks: String(fd.get("rinks") || "") };
  A.err = ""; G.poPreview = null;
  const st = poState(G.tour);
  const pairs = st.started ? (st.done && !st.final ? st.pairs : null) : poPairs(G.tour, P.n);
  if (!pairs || !pairs.length) { A.err = st.started ? t("poNotDone") : t("poNeed"); return render(); }
  const rinks = P.rinks.split(",").map(x => x.trim()).filter(Boolean); if (!rinks.length) { A.err = t("genNoSlots"); return render(); }
  const [h0, m0] = String(P.first).split(":").map(Number);
  // bronze game before the final; games share the time slots across the rinks
  const ordered = pairs.slice().sort((a, b) => (a.stage.startsWith("3P") ? -1 : 0) - (b.stage.startsWith("3P") ? -1 : 0));
  G.poPreview = ordered.map((p, i) => { const m = h0 * 60 + m0 + Math.floor(i / rinks.length) * P.slot; return Object.assign({ date: isoToEt(P.date), time: String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"), venue: rinks[i % rinks.length] }, p); });
  render();
}
async function poSave() {
  const G = A.gen;
  try {
    const pl = (G.form && G.form.periodLength) || 20;
    const rows = G.poPreview.map(g => ({ id: rid("m-"), league: +G.tour, date: g.date, time: g.time, venue: g.venue, home: g.home, away: g.away, stage: g.stage, period_length: pl,
      status: 0, period: 1, shots: { home: 0, away: 0 }, lineup: {}, events: [], updated_at: new Date().toISOString() }));
    chk(await sb.from("games").insert(rows));
    await load(); G.poPreview = null; G.msg = t("poSaved") + " (" + rows.length + ")";
  } catch (e) { A.err = errText(e.message); }
  render();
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
    slot: +fd.get("slot"), rinks: String(fd.get("rinks")), maxDay: +fd.get("maxDay"), periodLength: +fd.get("periodLength"), byGroup: !!fd.get("byGroup") };
  A.gen.form = v; A.gen.msg = ""; A.gen.preview = null; A.err = "";
  const rinks = v.rinks.split(",").map(x => x.trim()).filter(Boolean);
  const toMin = x => { const [h, m] = String(x).split(":").map(Number); return h * 60 + m; };
  const times = []; for (let m = toMin(v.first); m <= toMin(v.last); m += Math.max(15, v.slot)) times.push(String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"));
  if (v.teams.length < 2) { A.err = t("genNeed2"); return render(); }
  if (!rinks.length || !times.length || !v.days.length) { A.err = t("genNoSlots"); return render(); }
  let rounds;
  const grpOf = id => (team(id).grp || "");
  const grps = [...new Set(v.teams.map(grpOf))];
  if (v.byGroup && grps.length > 1) { // each group plays inside itself; rounds of all groups run side by side
    const per = grps.map(gr => roundRobin(v.teams.filter(id => grpOf(id) === gr), v.cycles));
    rounds = []; for (let i = 0; i < Math.max(...per.map(p => p.length)); i++) rounds.push(per.flatMap(p => p[i] || []));
  } else rounds = roundRobin(v.teams, v.cycles);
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
  if (d.act === "poSave") { await poSave(); return; }
  if (d.act === "addSponsor") { (A.editTour.sponsors = A.editTour.sponsors || []).push({ name: "", url: "", logo: "" }); render(); return; }
  if (d.delsp != null) { A.editTour.sponsors.splice(+d.delsp, 1); render(); return; }
  if (d.rmimg) { if (d.rmimg === "logo") A.editTour.logo = ""; else A.editTour.sponsors[+d.rmimg.slice(2)].logo = ""; render(); return; }
  if (d.rmsec) { if (confirm(t("confirmSecRemove"))) { try { await secsCall({ action: "remove", tournament: +A.editTour.id, email: d.rmsec }); A.secs = null; } catch (x) { A.err = errText(x.message); render(); } render(); } return; }
  if (d.act === "logout") { await sb.auth.signOut(); A.user = null; render(); return; }
  if (d.alang) { lang = d.alang; try { localStorage.setItem("eh-admin-lang", lang); } catch (x) {} render(); }
  else if (d.view) { A.view = d.view; A.form = null; A.editTeam = null; A.editTour = null; A.err = ""; if (d.view !== "game") A.filter = ""; render(); }
  else if (d.open) { A.view = "game"; A.game = d.open; A.form = null; render(); }
  else if (d.tteams) { A.view = "teams"; A.filter = d.tteams; A.editTeam = null; render(); }
  else if (d.tgames) { A.view = "games"; A.filter = d.tgames; A.form = null; render(); }
  else if (d.tedit) { A.editTour = JSON.parse(JSON.stringify(A.doc.tournaments[d.tedit])); A.secs = null; render(); window.scrollTo(0, 0); }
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
  else if (d.so !== undefined && g) op({ op: "shootout", id: g.id, side: d.so });
  else if (d.period) op({ op: "status", id: g.id, status: g.status, period: +d.period });
  else if (d.status) { if (d.status === "4") { const sc = score(g); if (sc.home === sc.away && !g.shootout ? !confirm(t("confirmTie")) : !confirm(t("confirmFinish"))) return; } op({ op: "status", id: g.id, status: +d.status }); }
  else if (d.shot) op({ op: "shot", id: g.id, side: d.shot, delta: +d.d });
  else if (d.del) { if (confirm(t("confirmDelEv"))) op({ op: "deleteEvent", id: g.id, eventId: d.del }); }
});
// live roster editing (no re-render, keeps the cursor in place)
document.addEventListener("input", e => {
  const el = e.target;
  if (el.dataset.pi != null && A.editTeam) { const p = A.editTeam.players[+el.dataset.pi]; if (p) p[el.dataset.pf] = el.dataset.pf === "line" ? +el.value : el.value; }
  else if (el.dataset.tf && A.editTeam) A.editTeam[el.dataset.tf] = el.value;
  else if (el.dataset.sp != null && A.editTour) A.editTour.sponsors[+el.dataset.sp][el.dataset.spf] = el.value;
  else if (el.dataset.tc && A.editTour) A.editTour.color = el.value;
  else if (el.closest && el.closest("#tourForm") && A.editTour && (el.name === "et" || el.name === "en")) A.editTour[el.name] = el.value;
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
  if (e.target.matches("[data-upload]") && A.editTour) {
    const el = e.target, file = el.files && el.files[0];
    uploadImg(file, A.editTour.id).then(url => { if (el.dataset.upload === "logo") A.editTour.logo = url; else A.editTour.sponsors[+el.dataset.si].logo = url; A.err = ""; render(); })
      .catch(x => { A.err = x.message; render(); });
    return;
  }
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
    if (await op({ op: "saveTournament", tournament: Object.assign({}, A.editTour || {}, { id: A.editTour ? A.editTour.id : "", et: f.et, en: f.en }) })) { A.editTour = null; render(); }
  } else if (e.target.id === "secForm") {
    try { const r = await secsCall({ action: "add", tournament: +A.editTour.id, email: f.email, password: f.password || "" }); A.secs = null; await loadSecs(A.editTour.id); A.secs.msg = r.created ? t("secCreated") : t("secAdded"); A.err = ""; } catch (x) { A.err = errText(x.message); }
    render();
  } else if (e.target.id === "poForm") {
    poPreview(e.target);
  } else if (e.target.id === "gameForm") {
    const ok = await op({ op: "saveGame", game: { id: (A.form && A.form.id) || "", league: f.league, date: isoToEt(f.date), time: f.time, venue: f.venue, home: f.home, away: f.away, periodLength: f.periodLength, stage: f.stage, officials: f.officials } });
    if (ok) { A.form = null; render(); }
  } else if (e.target.id === "teamForm") {
    const players = (A.editTeam.players || []).filter(p => String(p.first || "").trim() || String(p.last || "").trim());
    if (await op({ op: "saveTeam", team: { id: A.editTeam.id || "", name: f.name, tournament: f.tournament || "", coach: f.coach, grp: f.grp, players } })) { A.editTeam = null; A.paste = false; render(); }
  } else if (e.target.id === "genForm") {
    genPreview(e.target);
  } else if (e.target.id === "evForm") {
    const ev = Object.assign({ type: A.form.type, side: A.form.side }, f, { en: !!f.en, ps: !!f.ps });
    if (await op({ op: "addEvent", id: A.game, event: ev })) { A.form = null; render(); }
  }
});
start().catch(e => { $("#app").innerHTML = `<div class="err">${esc(e.message)}</div>`; });
}
