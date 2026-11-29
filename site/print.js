/* Printable game sheet (A4). Open print.html#g<league>-<gameId>; the browser's print dialog saves it as PDF. */
{
const C = window.CONFIG;
const lang = (() => { try { const l = localStorage.getItem("eh-lang"); return l === "en" ? "en" : "et"; } catch (e) { return "et"; } })();
const T = {
  et: { sheet: "Mängu protokoll", final: "Lõpptulemus", live: "Mäng käib", notStarted: "Pole alanud", periods: "Kolmandikud", ot: "LA", so: "VV", venue: "Areen", date: "Kuupäev", officials: "Kohtunikud",
    lineup: "Koosseis", nr: "Nr", player: "Mängija", pos: "Pos", g: "V", a: "S", pim: "KM", goalies: "Väravavahid", sa: "Pealelöögid", ga: "LV", sv: "T%",
    goals: "Väravad", time: "Aeg", team: "Meeskond", score: "Seis", scorer: "Värava autor", assists: "Söödud", str: "Koosseis", pens: "Karistused", min: "Min", offence: "Rikkumine",
    stats: "Statistika", shots: "Pealelöögid", pp: "Arvuline ülekaal", none: "—", sign: "Allkirjad", ref: "Peakohtunik", sec: "Sekretär", coachH: "Kodumeeskonna treener", coachA: "Võõrsil meeskonna treener",
    printed: "Koostatud", print: "Prindi / salvesta PDF", notFound: "Mängu ei leitud.", en: "tühi värav", ps: "karistusvise" },
  en: { sheet: "Official game sheet", final: "Final score", live: "In progress", notStarted: "Not started", periods: "Periods", ot: "OT", so: "SO", venue: "Venue", date: "Date", officials: "Officials",
    lineup: "Lineup", nr: "No", player: "Player", pos: "Pos", g: "G", a: "A", pim: "PIM", goalies: "Goaltenders", sa: "Shots", ga: "GA", sv: "SV%",
    goals: "Goals", time: "Time", team: "Team", score: "Score", scorer: "Scorer", assists: "Assists", str: "Str.", pens: "Penalties", min: "Min", offence: "Offence",
    stats: "Team stats", shots: "Shots on goal", pp: "Power play", none: "—", sign: "Signatures", ref: "Referee", sec: "Scorekeeper", coachH: "Home coach", coachA: "Away coach",
    printed: "Generated", print: "Print / save as PDF", notFound: "Game not found.", en: "empty net", ps: "penalty shot" }
};
const OFF = {
  et: { TRIP: "Jalaga tõkestamine", HOOK: "Kepiga haakimine", SLASH: "Kepiga löömine", ROUGH: "Jõhkrus", CROSS: "Tõukamine kepiga", HOLD: "Kinnihoidmine", INTRF: "Segamine", "HI-ST": "Kõrge kepp", BOARD: "Vastu piiret", CHARG: "Rünnak", ELBOW: "Küünarnukk", DELAY: "Mängu viivitamine", "TOO-M": "Liiga palju mängijaid", UNSPO: "Ebasportlik käitumine", FIGHT: "Kaklus", MISC: "Distsiplinaarkaristus", "GA-MI": "Mängust eemaldamine" },
  en: { TRIP: "Tripping", HOOK: "Hooking", SLASH: "Slashing", ROUGH: "Roughing", CROSS: "Cross-checking", HOLD: "Holding", INTRF: "Interference", "HI-ST": "High-sticking", BOARD: "Boarding", CHARG: "Charging", ELBOW: "Elbowing", DELAY: "Delay of game", "TOO-M": "Too many men", UNSPO: "Unsportsmanlike conduct", FIGHT: "Fighting", MISC: "Misconduct", "GA-MI": "Game misconduct" }
};
const ST = { et: { R16: "1/8-finaal", QF: "Veerandfinaal", SF: "Poolfinaal", F: "Finaal", "3P": "Pronksimäng" }, en: { R16: "Round of 16", QF: "Quarterfinal", SF: "Semifinal", F: "Final", "3P": "Bronze game" } };
const t = k => T[lang][k];
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nm = p => p ? `${esc(p.playerFirstname)} ${esc(p.playerLastname)}` : "";
const pos = p => p === "G" ? "G" : /D$/.test(p || "") ? "D" : p ? "F" : "";
document.documentElement.lang = lang;

async function main() {
  const box = document.getElementById("sheet");
  const m = /^#g(\d+)-(.+)$/.exec(location.hash);
  if (!m) { box.innerHTML = `<p>${t("notFound")}</p>`; return; }
  const div = +m[1], id = decodeURIComponent(m[2]);
  await window.DATA.init();
  const leagues = window.DATA.leagues(), lg = leagues.find(l => +l.id === div);
  if (!lg || lg.source !== "manual") { box.innerHTML = `<p>${t("notFound")}</p>`; return; } // only own tournaments
  const sch = await window.DATA.api("Schedule", { divisionId: div });
  const g = ((sch && sch.data && sch.data.rows) || []).find(x => String(x.id) === String(id)) || {};
  const rep = await window.DATA.api("GetGameReport", { divisionId: div, gameId: id });
  const d = (rep && rep.statusId > 0 && rep.data) || {};
  const gd = d.gameData || {};
  if (!gd.homeTeamLongname && !g.homeTeamLongName) { box.innerHTML = `<p>${t("notFound")}</p>`; return; }
  const home = gd.homeTeamLongname || g.homeTeamLongName, away = gd.awayTeamLongname || g.awayTeamLongName;
  const st = +(gd.gameStatus != null ? gd.gameStatus : g.gameStatus) || 0;
  const per = [g.periodResults1, g.periodResults2, g.periodResults3, g.periodResultsOT].filter(Boolean);
  const stage = g.stage ? (ST[lang][g.stage.split(":")[0]] || "") + (/^(QF|SF|R16):/.test(g.stage) ? " " + g.stage.split(":")[1] : "") : "";
  const logo = lg && /^https:\/\//.test(lg.logo || "") ? `<img class="tlogo" src="${esc(lg.logo)}" alt="">` : "";
  document.title = `${home} – ${away} · ${t("sheet")}`;

  const lineupT = (fp, gk, name) => `<div class="col"><h3>${esc(name)}</h3>
    <table><thead><tr><th>${t("nr")}</th><th class="l">${t("player")}</th><th>${t("pos")}</th><th>${t("g")}</th><th>${t("a")}</th><th>${t("pim")}</th></tr></thead><tbody>
    ${(gk || []).map(p => `<tr><td>${esc(p.playerJerseyNr)}</td><td class="l">${nm(p)}</td><td>G</td><td></td><td></td><td></td></tr>`).join("")}
    ${(fp || []).slice().sort((a, b) => (+a.lineupLine || 9) - (+b.lineupLine || 9) || (+a.playerJerseyNr || 0) - (+b.playerJerseyNr || 0)).map(p => `<tr><td>${esc(p.playerJerseyNr)}</td><td class="l">${nm(p)}</td><td>${pos(p.position)}</td><td>${+p.goals || ""}</td><td>${+p.assists || ""}</td><td>${+p.penaltyMinutes || ""}</td></tr>`).join("")}
    ${!(fp || []).length && !(gk || []).length ? `<tr><td colspan="6">${t("none")}</td></tr>` : ""}</tbody></table>
    ${(gk || []).length ? `<table class="gk"><thead><tr><th class="l">${t("goalies")}</th><th>${t("sa")}</th><th>${t("ga")}</th><th>${t("sv")}</th></tr></thead><tbody>
      ${gk.map(p => { const sa = +p.shotsAgainst || 0, sv = p.saves != null ? +p.saves : null; return `<tr><td class="l">#${esc(p.playerJerseyNr)} ${nm(p)}</td><td>${sa || ""}</td><td>${sa ? (sv != null ? sa - sv : esc(p.goalsAgainst)) : ""}</td><td>${sa ? esc(p.savePercentage) : ""}</td></tr>`; }).join("")}</tbody></table>` : ""}</div>`;

  const goals = [].concat((d.homeGoals || []).map(x => Object.assign({ side: home }, x)), (d.awayGoals || []).map(x => Object.assign({ side: away }, x)))
    .sort((a, b) => String(a.gameTimeFormatted).localeCompare(String(b.gameTimeFormatted), undefined, { numeric: true }));
  const pens = [].concat((d.homePenalties || []).map(x => Object.assign({ side: home }, x)), (d.awayPenalties || []).map(x => Object.assign({ side: away }, x)))
    .sort((a, b) => String(a.gameTimeFormatted).localeCompare(String(b.gameTimeFormatted), undefined, { numeric: true }));
  const hs = d.homeTeamStats || {}, as = d.awayTeamStats || {};

  box.innerHTML = `
  <header class="top"><div><div class="brand">Hokiweb</div><div class="sub">${esc(lg ? (lg[lang] || lg.et) : "")}${stage ? " · " + esc(stage) : ""}</div></div>${logo}<div class="ttl">${t("sheet")}</div></header>
  <section class="score">
    <div class="tm">${esc(home)}</div>
    <div class="big">${st > 0 ? esc(gd.homeTeamScore != null ? gd.homeTeamScore : g.homeTeamScore) + " : " + esc(gd.awayTeamScore != null ? gd.awayTeamScore : g.awayTeamScore) : "– : –"}</div>
    <div class="tm">${esc(away)}</div>
    <div class="meta">${st === 4 ? t("final") + (g.isShootOut ? " (" + t("so") + ")" : g.isOvertime ? " (" + t("ot") + ")" : "") : st > 0 ? t("live") : t("notStarted")}${per.length ? ` · ${t("periods")}: ${per.map(esc).join(", ")}` : ""}</div>
  </section>
  <table class="info"><tr><th>${t("date")}</th><td>${esc((g.scheduledDate && g.scheduledDate.value) || "")} ${esc(g.scheduledTime || "")}</td><th>${t("venue")}</th><td>${esc((g.location && g.location.longname) || (gd.location && gd.location.longname) || "")}</td></tr>
    ${g.officials ? `<tr><th>${t("officials")}</th><td colspan="3">${esc(g.officials)}</td></tr>` : ""}</table>
  <h2>${t("goals")}</h2>
  <table><thead><tr><th>${t("time")}</th><th>${t("score")}</th><th class="l">${t("team")}</th><th class="l">${t("scorer")}</th><th class="l">${t("assists")}</th><th>${t("str")}</th></tr></thead><tbody>
    ${goals.length ? goals.map(x => `<tr><td>${esc(x.gameTimeFormatted)}</td><td><b>${esc(x.newScore)}</b></td><td class="l">${esc(x.side)}</td><td class="l">${nm(x.scoredBy)}</td><td class="l">${[nm(x.assistBy), nm(x.assist2By)].filter(Boolean).join(", ")}</td><td>${esc([x.gameStrength && x.gameStrength !== "EQ" ? x.gameStrength : "", x.isEmptyNet ? t("en") : "", x.isPenaltyShot ? t("ps") : ""].filter(Boolean).join(", "))}</td></tr>`).join("") : `<tr><td colspan="6">${t("none")}</td></tr>`}</tbody></table>
  <h2>${t("pens")}</h2>
  <table><thead><tr><th>${t("time")}</th><th class="l">${t("team")}</th><th class="l">${t("player")}</th><th>${t("min")}</th><th class="l">${t("offence")}</th></tr></thead><tbody>
    ${pens.length ? pens.map(x => `<tr><td>${esc(x.gameTimeFormatted)}</td><td class="l">${esc(x.side)}</td><td class="l">${x.offender ? "#" + esc(x.offender.playerJerseyNr) + " " + nm(x.offender) : ""}</td><td>${Math.round((+x.penaltyLength || 0) / 60)}</td><td class="l">${esc(OFF[lang][x.offence] || x.offence || "")}</td></tr>`).join("") : `<tr><td colspan="5">${t("none")}</td></tr>`}</tbody></table>
  <h2>${t("stats")}</h2>
  <table class="ts"><thead><tr><th class="l"></th><th>${esc(home)}</th><th>${esc(away)}</th></tr></thead><tbody>
    <tr><td class="l">${t("shots")}</td><td>${esc(hs.shotsOnGoal)}</td><td>${esc(as.shotsOnGoal)}</td></tr>
    <tr><td class="l">${t("pim")}</td><td>${esc(hs.penaltyMinutes)}</td><td>${esc(as.penaltyMinutes)}</td></tr>
    <tr><td class="l">${t("pp")}</td><td>${esc(hs.powerplayGoals)}/${esc(hs.powerplayOpportunities)}</td><td>${esc(as.powerplayGoals)}/${esc(as.powerplayOpportunities)}</td></tr></tbody></table>
  <h2>${t("lineup")}</h2>
  <div class="cols">${lineupT(d.homeFieldPlayers, d.homeGoalKeepers, home)}${lineupT(d.awayFieldPlayers, d.awayGoalKeepers, away)}</div>
  <h2>${t("sign")}</h2>
  <div class="sign"><div>${t("ref")}</div><div>${t("sec")}</div><div>${t("coachH")}</div><div>${t("coachA")}</div></div>
  <footer>${t("printed")}: Hokiweb · ${new Date().toLocaleString(lang === "en" ? "en-GB" : "et-EE")}</footer>`;
  document.getElementById("printBtn").textContent = t("print");
  document.getElementById("printBtn").hidden = false;
  const imgs = [...document.images].map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; }));
  await Promise.all(imgs.filter(Boolean));
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  setTimeout(() => window.print(), 300);
}
document.getElementById("printBtn").addEventListener("click", () => window.print());
main().catch(e => { document.getElementById("sheet").innerHTML = `<p>${esc(e.message)}</p>`; });
}
