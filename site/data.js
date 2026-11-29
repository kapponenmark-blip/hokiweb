/* Data layer: reads everything from Supabase and answers in the same shapes the
 * site already uses (hockeydata-style). Own tournaments/protocols are computed here.
 *   - kv:            data collected from ehs.eestihoki.ee (Schedule-<div>, Standings-<div>, ...)
 *   - tournaments, teams, games: entered in the secretary panel (live via Realtime)
 */
{
const C = window.CONFIG;
const sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, { auth: { persistSession: true } });
const M = { tournaments: [], teams: {}, games: {} };      // own data
const KV = {};                                           // key -> { payload, updated_at }
const listeners = [];
const emit = () => listeners.forEach(f => { try { f(); } catch (e) { console.error(e); } });
const ok = data => ({ statusId: 1, statusMsg: "Ok", data });
const none = () => ({ statusId: -8, statusMsg: "No data", data: null });

async function loadOwn() {
  const [t, tm, g] = await Promise.all([
    sb.from("tournaments").select("*").order("created_at"),
    sb.from("teams").select("*"),
    sb.from("games").select("*")
  ]);
  if (t.error || tm.error || g.error) throw new Error((t.error || tm.error || g.error).message);
  M.tournaments = t.data;
  M.teams = Object.fromEntries(tm.data.map(x => [x.id, x]));
  M.games = Object.fromEntries(g.data.map(x => [x.id, x]));
}

/* ---------- kv: fetch on demand, refresh only what changed ---------- */
async function kv(key) {
  if (KV[key]) return KV[key].payload;
  const { data, error } = await sb.from("kv").select("key,payload,updated_at").eq("key", key).maybeSingle();
  if (error) throw new Error(error.message);
  KV[key] = data ? { payload: data.payload, updated_at: data.updated_at } : { payload: null, updated_at: null };
  return KV[key].payload;
}
async function pollKv() {
  const keys = Object.keys(KV);
  if (!keys.length) return;
  const { data, error } = await sb.from("kv").select("key,updated_at").in("key", keys);
  if (error) return;
  const changed = data.filter(r => KV[r.key] && KV[r.key].updated_at !== r.updated_at).map(r => r.key);
  if (!changed.length) return;
  const res = await sb.from("kv").select("key,payload,updated_at").in("key", changed);
  if (res.error) return;
  res.data.forEach(r => { KV[r.key] = { payload: r.payload, updated_at: r.updated_at }; });
  emit();
}

/* ---------- own protocols → site format (port of server/manual.rb) ---------- */
const team = id => M.teams[id] || { name: "?", players: [] };
const pl = (t, pid) => { const p = (t.players || []).find(x => x.id === pid); return p ? { playerJerseyNr: +p.nr || p.nr, playerFirstname: p.first, playerLastname: p.last } : null; };
const lineup = (g, side, t) => { const ids = (g.lineup && g.lineup[side]) || []; return ids.length ? t.players.filter(p => ids.includes(p.id)) : t.players; };
const secs = (e, g) => { const [m, s] = String(e.time).split(":").map(Number); return (e.period - 1) * (g.period_length || 20) * 60 + m * 60 + s; };
const clock = (e, g) => { const t = secs(e, g); return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
const sorted = g => (g.events || []).slice().sort((a, b) => secs(a, g) - secs(b, g));
function statsFor(g) {
  const st = {};
  const s = id => (st[id] = st[id] || { g: 0, a: 0, pim: 0 });
  (g.events || []).forEach(e => {
    if (e.type === "goal") { s(e.scorer).g++; [e.a1, e.a2].forEach(x => { if (x) s(x).a++; }); }
    else if (e.type === "penalty") s(e.player).pim += +e.minutes || 0;
  });
  return st;
}
function row(g) {
  const h = team(g.home), a = team(g.away);
  const per = [[0, 0], [0, 0], [0, 0], [0, 0]];
  (g.events || []).forEach(e => { if (e.type === "goal") per[e.period - 1][e.side === "home" ? 0 : 1]++; });
  let hs = per.reduce((x, p) => x + p[0], 0), as = per.reduce((x, p) => x + p[1], 0);
  // shootout: tied after overtime, the winner gets one goal in the final score
  const so = hs === as && (g.shootout === "home" || g.shootout === "away") ? g.shootout : "";
  if (so === "home") hs++; else if (so === "away") as++;
  const ot = per[3][0] + per[3][1] > 0 || g.period === 4 || !!so;
  const live = g.status === 1;
  const plen = (g.period_length || 20) * 60;
  const last = Math.max(0, ...(g.events || []).map(e => secs(e, g)));
  return { id: g.id, divisionId: +g.league, scheduledDate: { value: g.date }, scheduledTime: g.time, location: { longname: g.venue },
    homeTeamId: g.home, homeTeamLongName: h.name, awayTeamId: g.away, awayTeamLongName: a.name,
    homeTeamScore: g.status > 0 ? hs : null, awayTeamScore: g.status > 0 ? as : null, gameStatus: g.status,
    isOvertime: ot, isShootOut: !!so, shootout: so, periodResults1: per[0].join(":"), periodResults2: per[1].join(":"), periodResults3: per[2].join(":"), periodResultsOT: ot ? per[3].join(":") : "",
    liveTime: live ? Math.max(last, (g.period - 1) * plen + 1) : 0, liveTimeGamePhase: live ? "P" + g.period : null,
    labels: live ? ["LIVE"] : g.status === 4 ? ["FINISHED"] : [], manual: true, stage: g.stage || "", officials: g.officials || "" };
}
/* ---------- goalies: who was in net, shots and goals against each ---------- */
// starter = chosen in the console (or the only goalie); "goalie" events change it ("" = net empty)
function goalieStats(g, side, t) {
  const opp = side === "home" ? "away" : "home";
  const gs = lineup(g, side, t).filter(p => p.pos === "G");
  const sel = ((g.lineup || {}).goalie || {})[side];
  const starter = gs.find(p => p.id === sel) || (gs.length === 1 ? gs[0] : null);
  const changes = sorted(g).filter(e => e.type === "goalie" && e.side === side);
  const inNet = sec => { let cur = starter ? starter.id : ""; changes.forEach(c => { if (secs(c, g) < sec) cur = c.player || ""; }); return cur; };
  const st = {}, S = id => (st[id] = st[id] || { sa: 0, ga: 0, toi: 0 });
  if (starter) S(starter.id);
  changes.forEach(c => { if (c.player) S(c.player); });
  sorted(g).filter(e => e.type === "goal" && e.side === opp && !e.en).forEach(e => { const id = inNet(secs(e, g)); if (id) S(id).ga++; });
  // shots: the console counts them for the goalie in net; shots without a goalie (older games) go to the starter
  const by = (((g.shots || {}).by || {})[side]) || {};
  let counted = 0;
  Object.keys(by).forEach(id => { const n = +by[id] || 0; counted += n; if (id && id !== "EN" && st[id]) st[id].sa += n; else if (id && id !== "EN") S(id).sa += n; });
  const rest = (+(g.shots || {})[opp] || 0) - counted;
  if (rest > 0 && starter) S(starter.id).sa += rest;
  // time in net
  const plen = (g.period_length || 20) * 60;
  const lastEv = Math.max(0, ...(g.events || []).map(e => secs(e, g)));
  const ot = (g.events || []).some(e => e.period === 4) || g.period === 4;
  const end = g.status === 4 ? (ot ? Math.max(3 * plen, lastEv) : 3 * plen) : Math.max(lastEv, ((g.period || 1) - 1) * plen);
  let cur = starter ? starter.id : "", from = 0;
  changes.concat([{ end: true }]).forEach(c => { const at = c.end ? end : Math.min(secs(c, g), end); if (cur) S(cur).toi += Math.max(0, at - from); if (!c.end) { cur = c.player || ""; from = at; } });
  Object.values(st).forEach(x => { x.sa = Math.max(x.sa, x.ga); });
  const now = changes.length ? (changes[changes.length - 1].player || "") : (starter ? starter.id : null);
  return { gs, starter, st, now };
}
const svp = x => x.sa > 0 ? (100 * (x.sa - x.ga) / x.sa).toFixed(1) : "0";
function report(g) {
  const h = team(g.home), a = team(g.away), st = statsFor(g);
  const score = { home: 0, away: 0 }, goals = { home: [], away: [] };
  sorted(g).filter(e => e.type === "goal").forEach(e => {
    score[e.side]++;
    const t = e.side === "home" ? h : a;
    goals[e.side].push({ gameTimeFormatted: clock(e, g), gameTimePeriod: String(e.period), scoredBy: pl(t, e.scorer), assistBy: pl(t, e.a1), assist2By: pl(t, e.a2),
      newScore: score.home + ":" + score.away, gameStrength: e.strength, isEmptyNet: e.en, isPenaltyShot: e.ps });
  });
  const pens = {};
  ["home", "away"].forEach(side => {
    const t = side === "home" ? h : a;
    pens[side] = sorted(g).filter(e => e.type === "penalty" && e.side === side).map(e => ({ gameTimeFormatted: clock(e, g), gameTimePeriod: String(e.period), offender: pl(t, e.player), offence: e.offence, penaltyLength: e.minutes * 60 }));
  });
  const fp = (side, t) => lineup(g, side, t).filter(p => p.pos !== "G").map(p => { const s = st[p.id] || {}; return { id: p.id, playerJerseyNr: p.nr, playerFirstname: p.first, playerLastname: p.last, position: p.pos, lineupLine: p.line, goals: s.g || 0, assists: s.a || 0, penaltyMinutes: s.pim || 0 }; });
const gk = (side, t) => { const G = goalieStats(g, side, t);
  return G.gs.map(p => { const x = G.st[p.id], start = G.starter && p.id === G.starter.id;
    return { id: p.id, playerJerseyNr: p.nr, playerFirstname: p.first, playerLastname: p.last, position: "G", isStartingPlayer: start ? 1 : 0, played: x ? 1 : 0, inNet: G.now === p.id ? 1 : 0,
      shotsAgainst: x ? x.sa : 0, goalsAgainst: x ? x.ga : 0, saves: x ? x.sa - x.ga : 0, savePercentage: x ? svp(x) : "0" }; })
      .sort((a, b) => (b.isStartingPlayer - a.isStartingPlayer) || (b.played - a.played)); };
  const net = (side, t) => { const G = goalieStats(g, side, t); if (G.now === null) return null; if (!G.now) return { empty: true }; const p = (t.players || []).find(x => x.id === G.now); return p ? { id: p.id, nr: p.nr, first: p.first, last: p.last } : null; };
  const ts = side => { const opp = side === "home" ? "away" : "home"; return { shotsOnGoal: +(g.shots || {})[side] || 0, penaltyMinutes: pens[side].reduce((x, p) => x + p.penaltyLength / 60, 0),
    powerplayGoals: goals[side].filter(x => x.gameStrength === "PP").length, powerplayOpportunities: pens[opp].filter(x => x.penaltyLength <= 240).length }; };
  const rw = row(g);
  return ok({ gameData: { id: g.id, homeTeamLongname: h.name, awayTeamLongname: a.name, homeTeamScore: g.status > 0 ? rw.homeTeamScore : score.home, awayTeamScore: g.status > 0 ? rw.awayTeamScore : score.away, shootout: rw.shootout, gameStatus: g.status, location: { longname: g.venue }, inNet: { home: net("home", h), away: net("away", a) } },
    homeGoals: goals.home, awayGoals: goals.away, homePenalties: pens.home, awayPenalties: pens.away,
    homeFieldPlayers: fp("home", h), awayFieldPlayers: fp("away", a), homeGoalKeepers: gk("home", h), awayGoalKeepers: gk("away", a),
    homeTeamStats: ts("home"), awayTeamStats: ts("away") });
}
const gamesIn = div => Object.values(M.games).filter(g => +g.league === +div);
function standings(div) {
  const P = Object.assign({ win: 2, otWin: 2, otLoss: 1, loss: 0 }, C.points || {});
  const tab = {};
  const T = id => (tab[id] = tab[id] || { id, teamLongname: team(id).name, group: team(id).grp || "", gamesPlayed: 0, gamesWon: 0, gamesWonInOt: 0, gamesLostInOt: 0, gamesLost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 });
  Object.values(M.teams).filter(t => +t.tournament === +div).forEach(t => T(t.id));
  gamesIn(div).filter(g => g.status === 4 && !g.stage).forEach(g => {
    const r = row(g);
    [[g.home, r.homeTeamScore, r.awayTeamScore], [g.away, r.awayTeamScore, r.homeTeamScore]].forEach(([id, f, ag]) => {
      const t = T(id); t.gamesPlayed++; t.goalsFor += f; t.goalsAgainst += ag;
      if (f > ag) { if (r.isOvertime) { t.gamesWonInOt++; t.points += P.otWin; } else { t.gamesWon++; t.points += P.win; } }
      else if (f < ag) { if (r.isOvertime) { t.gamesLostInOt++; t.points += P.otLoss; } else { t.gamesLost++; t.points += P.loss; } }
    });
  });
  const list = Object.values(tab).sort((x, y) => (y.points - x.points) || ((y.goalsFor - y.goalsAgainst) - (x.goalsFor - x.goalsAgainst)) || (y.goalsFor - x.goalsFor));
  const rank = {};
  list.sort((x, y) => String(x.group).localeCompare(String(y.group))); // stable: keeps points order inside a group
  list.forEach(t => { rank[t.group] = (rank[t.group] || 0) + 1; t.tableRank = rank[t.group]; t.goalDifference = t.goalsFor - t.goalsAgainst; });
  return ok({ rows: list });
}
function leaders(div, teamId) {
  const acc = {};
  gamesIn(div).filter(g => g.status > 0).forEach(g => {
    const st = statsFor(g);
    ["home", "away"].forEach(side => {
      if (teamId && g[side] !== teamId) return;
      const t = team(g[side]);
      lineup(g, side, t).filter(p => p.pos !== "G").forEach(p => {
        const x = acc[p.id] = acc[p.id] || { id: p.id, teamId: g[side], playerJerseyNr: p.nr, playerFirstname: p.first, playerLastname: p.last, teamShortname: t.name, position: p.pos, gamesPlayed: 0, goals: 0, assists: 0, points: 0, plusMinus: "", penaltyMinutes: 0 };
        const s = st[p.id] || {};
        x.gamesPlayed++; x.goals += s.g || 0; x.assists += s.a || 0; x.penaltyMinutes += s.pim || 0; x.points = x.goals + x.assists;
      });
    });
  });
  return Object.values(acc).filter(x => teamId || x.points > 0 || x.penaltyMinutes > 0).sort((a, b) => (b.points - a.points) || (b.goals - a.goals) || (a.gamesPlayed - b.gamesPlayed));
}
function goalieLeaders(div, teamId) {
  const acc = {};
  gamesIn(div).filter(g => g.status > 0).forEach(g => {
    ["home", "away"].forEach(side => {
      if (teamId && g[side] !== teamId) return;
      const t = team(g[side]), G = goalieStats(g, side, t), opp = side === "home" ? "away" : "home";
      Object.keys(G.st).forEach(pid => {
        const p = (t.players || []).find(x => x.id === pid); if (!p) return;
        const x = acc[pid] = acc[pid] || { id: pid, teamId: g[side], playerJerseyNr: p.nr, playerFirstname: p.first, playerLastname: p.last, teamShortname: t.name, gamesPlayed: 0, shotsAgainst: 0, goalsAgainst: 0, toi: 0, shutOuts: 0 };
        const s = G.st[pid]; x.gamesPlayed++; x.shotsAgainst += s.sa; x.goalsAgainst += s.ga; x.toi += s.toi;
        if (g.status === 4 && s.ga === 0 && G.starter && G.starter.id === pid && Object.keys(G.st).length === 1) x.shutOuts++;
      });
    });
  });
  return Object.values(acc).map(x => Object.assign(x, { savePercentage: svp({ sa: x.shotsAgainst, ga: x.goalsAgainst }), goalsAgainstAverage: x.toi > 0 ? (x.goalsAgainst * 3600 / x.toi).toFixed(2) : "0.00" }))
    .sort((a, b) => (+b.savePercentage - +a.savePercentage) || (b.gamesPlayed - a.gamesPlayed));
}
function teamDetails(id, div) {
  const t = M.teams[id]; if (!t) return none();
  const games = Object.values(M.games).filter(g => g.home === id || g.away === id).sort((a, b) => (a.date.split(".").reverse().join("") + a.time).localeCompare(b.date.split(".").reverse().join("") + b.time)).map(g => {
    const r = row(g), home = g.home === id; const my = home ? r.homeTeamScore : r.awayTeamScore, op = home ? r.awayTeamScore : r.homeTeamScore;
    return { id: g.id, isHomeGame: home ? 1 : 0, opponentTeamLongname: team(home ? g.away : g.home).name, scheduledDate: { value: g.date }, scheduledTime: g.time, status: g.status,
      score: g.status > 0 ? my + ":" + op : "", gameVictoryState: g.status === 4 ? (my > op ? "W" : my < op ? "L" : "") + (r.isShootOut ? "SO" : "") : "", isOvertime: r.isOvertime ? 1 : 0, isShootout: r.isShootOut ? 1 : 0 };
  });
  return ok({ teamData: { id, teamLongname: t.name, coach: t.coach || "" }, teamRoster: t.players.map(p => ({ id: p.id, playerJerseyNr: p.nr, playerFirstname: p.first, playerLastname: p.last, position: p.pos === "D" || p.pos === "G" ? p.pos : "F", nation: "" })),
    playerStats: leaders(div, id), goalkeeperStats: goalieLeaders(div, id), games });
}

/* ---------- public API (same calls the site used against the server) ---------- */
const isTour = div => M.tournaments.some(t => +t.id === +div);
async function api(svc, p) {
  const div = +p.divisionId;
  if (svc === "GetGameReport" && M.games[p.gameId]) return report(M.games[p.gameId]);
  if (svc === "GetTeamDetails" && M.teams[p.teamId]) return teamDetails(p.teamId, div);
  if (isTour(div)) {
    if (svc === "Schedule") return ok({ rows: gamesIn(div).map(row) });
    if (svc === "Standings") return standings(div);
    if (svc === "LeaderFieldPlayers") return ok({ rows: leaders(div) });
    if (svc === "LeaderGoalkeepers") return ok({ rows: goalieLeaders(div) });
    return ok({ rows: [] });
  }
  const key = svc === "GetGameReport" ? "GetGameReport-" + p.gameId : svc === "GetTeamDetails" ? `GetTeamDetails-${div}-${p.teamId}` : `${svc}-${div}`;
  const payload = await kv(key);
  if (svc === "Schedule") {
    const own = gamesIn(div).map(row);
    const base = payload && payload.data ? payload.data.rows || [] : [];
    return ok({ rows: base.concat(own) });
  }
  return payload && payload.statusId > 0 ? payload : none();
}

/* ---------- player profile: from team pages (ehs) or own rosters ---------- */
const same = (a, b) => String(a) === String(b);
async function player(div, teamId, playerId) {
  const out = { id: playerId, teamId, divisionId: div };
  if (M.teams[teamId]) {
    const t = M.teams[teamId], p = (t.players || []).find(x => same(x.id, playerId));
    if (!p) return null;
    const s = leaders(div, teamId).find(x => same(x.id, playerId)) || {};
    return Object.assign(out, { first: p.first, last: p.last, nr: p.nr, pos: p.pos, born: "", nation: "", team: t.name,
      goalie: p.pos === "G" ? goalieLeaders(div, teamId).find(x => same(x.id, playerId)) || null : null,
      skater: p.pos === "G" ? null : { gamesPlayed: s.gamesPlayed || 0, goals: s.goals || 0, assists: s.assists || 0, points: s.points || 0, penaltyMinutes: s.penaltyMinutes || 0 } });
  }
  const td = await api("GetTeamDetails", { divisionId: div, teamId });
  const data = td && td.statusId > 0 ? td.data : null;
  let r = data && (data.teamRoster || []).find(x => same(x.id, playerId));
  let s = data && (data.playerStats || []).find(x => same(x.id, playerId));
  let g = data && (data.goalkeeperStats || []).find(x => same(x.id, playerId));
  if (!r && !s && !g) { // team page not collected yet: fall back to the league leader lists
    const lf = await kv("LeaderFieldPlayers-" + div), lg = await kv("LeaderGoalkeepers-" + div);
    s = lf && ((lf.data || {}).rows || []).find(x => same(x.id, playerId));
    g = lg && ((lg.data || {}).rows || []).find(x => same(x.id, playerId));
    if (!s && !g) return null;
  }
  const b = r || s || g;
  return Object.assign(out, { first: b.playerFirstname, last: b.playerLastname, nr: b.playerJerseyNr, pos: (r && r.position) || (g ? "G" : (s && s.position) || ""),
    born: r && r.birthdate ? String(r.birthdate.value || "").slice(0, 4) : "", nation: (r && r.nation) || "",
    team: (data && data.teamData && data.teamData.teamLongname) || (s && s.teamShortname) || (g && g.teamShortname) || "",
    skater: s || null, goalie: g && +g.gamesPlayed > 0 ? g : null });
}
/* ---------- search: teams and players of every league (rosters from team pages) ---------- */
let SI = null;
async function searchIndex() {
  if (SI) return SI;
  const teams = [], players = [];
  const { data } = await sb.from("kv").select("key,team:payload->data->teamData,roster:payload->data->teamRoster").like("key", "GetTeamDetails-%");
  (data || []).forEach(r => {
    const m = /^GetTeamDetails-(\d+)-(.+)$/.exec(r.key); if (!m || !r.team) return;
    const div = +m[1], tid = m[2], name = r.team.teamLongname || "";
    teams.push({ div, id: tid, name });
    (r.roster || []).forEach(p => players.push({ div, teamId: tid, team: name, id: p.id, nr: p.playerJerseyNr, first: p.playerFirstname, last: p.playerLastname, pos: p.position }));
  });
  Object.values(M.teams).filter(t => t.tournament != null).forEach(t => {
    teams.push({ div: +t.tournament, id: t.id, name: t.name });
    (t.players || []).forEach(p => players.push({ div: +t.tournament, teamId: t.id, team: t.name, id: p.id, nr: p.nr, first: p.first, last: p.last, pos: p.pos }));
  });
  SI = { teams, players };
  setTimeout(() => { SI = null; }, 10 * 60 * 1000); // rosters change rarely; refresh every 10 min
  return SI;
}
function leagues() {
  return C.leagues.concat(M.tournaments.map(t => ({ id: +t.id, group: "cup", et: t.et, en: t.en || t.et, source: "manual", logo: t.logo || "", color: t.color || "", sponsors: Array.isArray(t.sponsors) ? t.sponsors : [] })));
}

async function init() {
  await loadOwn();
  sb.channel("own").on("postgres_changes", { event: "*", schema: "public" }, payload => {
    const t = payload.table, n = payload.new, o = payload.old;
    if (t === "games") { if (payload.eventType === "DELETE") delete M.games[o.id]; else M.games[n.id] = n; }
    else if (t === "teams") { if (payload.eventType === "DELETE") delete M.teams[o.id]; else M.teams[n.id] = n; }
    else if (t === "tournaments") { loadOwn().then(emit); return; }
    emit();
  }).subscribe();
  setInterval(pollKv, (C.pollSeconds || 20) * 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { pollKv(); loadOwn().then(emit).catch(() => {}); } });
}

window.DATA = { init, api, leagues, player, searchIndex, onChange: f => listeners.push(f), client: sb, own: M };
}
