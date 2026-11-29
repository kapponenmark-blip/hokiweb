// Hokiweb push notifications: goals, game start and final.
// Called by database triggers (games, kv Schedule-*, push_subs) with a shared secret.
// Recipients: subscribed to the league, to one of the two teams, or to this game.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const SUBJECT = "https://kapponenmark-blip.github.io/hokiweb/";
const LEAGUES: Record<string, { et: string; en: string }> = {
  "21573": { et: "Unibet Hokiliiga", en: "Unibet Hockey League" },
  "21609": { et: "Naiste Hokiliiga", en: "Women's Hockey League" },
  "21589": { et: "U19", en: "U19" },
  "21594": { et: "U16", en: "U16" },
};
const T = {
  et: { goal: "Värav!", start: "Mäng algas", final: "Lõpp", ot: "LA", so: "KV", welcome: "Teavitused on sisse lülitatud", welcomeBody: "Saad teate väravatest, mängude algusest ja lõpust." },
  en: { goal: "Goal!", start: "Game started", final: "Final", ot: "OT", so: "SO", welcome: "Notifications are on", welcomeBody: "You will get goals, game starts and final scores." },
};
type Lang = "et" | "en";

async function config() {
  const { data, error } = await sb.from("push_config").select("*").eq("id", 1).single();
  if (error) throw error;
  if (!data.vapid_public || !data.vapid_private) {
    const k = webpush.generateVAPIDKeys();
    await sb.from("push_config").update({ vapid_public: k.publicKey, vapid_private: k.privateKey }).eq("id", 1);
    data.vapid_public = k.publicKey; data.vapid_private = k.privateKey;
  }
  return data;
}

async function leagueName(div: string, lang: Lang) {
  if (LEAGUES[div]) return LEAGUES[div][lang];
  const { data } = await sb.from("tournaments").select("et,en").eq("id", div).maybeSingle();
  return data ? (lang === "en" && data.en ? data.en : data.et) : "";
}

type Ev = { kind: "goal" | "start" | "final"; div: string; home: string; away: string; homeId: string; awayId: string; hs: number; as: number; ot?: boolean; so?: boolean; extra?: string; gameId: string };
const q = (s: string) => `"${String(s).replace(/["\\]/g, "")}"`;

async function send(ev: Ev) {
  const teams = [`${ev.div}:${ev.homeId}`, `${ev.div}:${ev.awayId}`].map(q).join(",");
  const { data: subs } = await sb.from("push_subs").select("*").or(`leagues.cs.{${ev.div}},teams.ov.{${teams}},games.cs.{${q(ev.gameId)}}`);
  if (!subs || !subs.length) return 0;
  let sent = 0;
  for (const s of subs) {
    const lang: Lang = s.lang === "en" ? "en" : "et";
    const t = T[lang], ln = await leagueName(ev.div, lang);
    const score = `${ev.home} ${ev.hs}:${ev.as} ${ev.away}`;
    const title = ev.kind === "goal" ? `🚨 ${t.goal} ${score}` : ev.kind === "start" ? `🏒 ${t.start}: ${ev.home} – ${ev.away}` : `${t.final}: ${score}${ev.so ? " " + t.so : ev.ot ? " " + t.ot : ""}`;
    const body = [ln, ev.extra].filter(Boolean).join(" · ");
    const ok = await push(s, { title, body, tag: `g-${ev.gameId}`, url: `./#g${ev.div}-${encodeURIComponent(ev.gameId)}` });
    if (ok) sent++;
  }
  return sent;
}

async function push(s: { endpoint: string; keys: { p256dh: string; auth: string } }, payload: Record<string, unknown>) {
  try {
    await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, JSON.stringify(payload), { TTL: 3600, urgency: "high" });
    return true;
  } catch (e) {
    const code = (e as { statusCode?: number }).statusCode;
    if (code === 404 || code === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint);
    console.log("push failed", code, String((e as Error).message || e).slice(0, 200));
    return false;
  }
}

// ---------- own tournaments (table games) ----------
async function fromGames(o: any, n: any) {
  if (!o) return [];
  const { data: tm } = await sb.from("teams").select("id,name,players").in("id", [n.home, n.away]);
  const team = (id: string) => (tm || []).find((x: any) => x.id === id) || { name: "?", players: [] };
  const goals = (n.events || []).filter((e: any) => e.type === "goal");
  let hs = goals.filter((e: any) => e.side === "home").length, as = goals.length - hs;
  const so = hs === as && (n.shootout === "home" || n.shootout === "away");
  const goalsOnly = { hs, as }; // goal alerts show the score without the shootout goal
  if (so) { if (n.shootout === "home") hs++; else as++; }
  const base = { div: String(n.league), home: team(n.home).name, away: team(n.away).name, homeId: n.home, awayId: n.away, hs, as, gameId: n.id };
  const out: Ev[] = [];
  if ((o.status || 0) === 0 && n.status === 1) out.push({ ...base, kind: "start" });
  const oldIds = new Set((o.events || []).map((e: any) => e.id));
  for (const e of goals.filter((e: any) => !oldIds.has(e.id))) {
    const p = (team(n[e.side]).players || []).find((x: any) => x.id === e.scorer);
    const per = e.period === 4 ? "OT" : `P${e.period}`;
    out.push({ ...base, hs: goalsOnly.hs, as: goalsOnly.as, kind: "goal", extra: [p ? `#${p.nr} ${p.first} ${p.last}` : "", `${per} ${e.time}`].filter(Boolean).join(", ") });
  }
  if (o.status !== 4 && n.status === 4) out.push({ ...base, kind: "final", so, ot: n.period === 4 || goals.some((e: any) => e.period === 4) });
  return out;
}

// ---------- ehs leagues (kv Schedule-<div>) ----------
function fromSchedule(o: any, n: any) {
  if (!o || !n || !String(n.key).startsWith("Schedule-")) return [];
  const div = String(n.key).slice(9);
  const rows = (x: any) => ((x.payload || {}).data || {}).rows || [];
  const before = new Map(rows(o).map((g: any) => [String(g.id), g]));
  const out: Ev[] = [];
  for (const g of rows(n)) {
    const p: any = before.get(String(g.id));
    if (!p) continue;
    const base = { div, home: g.homeTeamLongName, away: g.awayTeamLongName, homeId: String(g.homeTeamId), awayId: String(g.awayTeamId), hs: +g.homeTeamScore || 0, as: +g.awayTeamScore || 0, gameId: String(g.id) };
    const wasOn = +p.gameStatus > 0, isFinal = +g.gameStatus === 4, wasFinal = +p.gameStatus === 4;
    if (!wasOn && +g.gameStatus > 0 && !isFinal) out.push({ ...base, kind: "start" });
    const before2 = (+p.homeTeamScore || 0) + (+p.awayTeamScore || 0), now2 = base.hs + base.as;
    if (wasOn && !wasFinal && now2 > before2) {
      const min = g.liveTime ? `${Math.floor(+g.liveTime / 60)}:${String(+g.liveTime % 60).padStart(2, "0")}` : "";
      out.push({ ...base, kind: "goal", extra: min });
    }
    if (!wasFinal && isFinal && wasOn) out.push({ ...base, kind: "final", so: !!g.isShootOut, ot: !!g.isOvertime });
  }
  return out;
}

Deno.serve(async (req) => {
  try {
    const cfg = await config();
    if (req.headers.get("x-hook-secret") !== cfg.hook_secret) return new Response("forbidden", { status: 403 });
    webpush.setVapidDetails(SUBJECT, cfg.vapid_public, cfg.vapid_private);
    const b = await req.json();
    if (b.table === "init") return Response.json({ ok: true, publicKey: cfg.vapid_public });
    if (b.table === "push_subs") { // welcome message to a new subscriber
      const s = b.new; const t = T[s.lang === "en" ? "en" : "et"];
      const ok = await push(s, { title: t.welcome, body: t.welcomeBody, tag: "welcome", url: "./" });
      return Response.json({ ok });
    }
    const evs = b.table === "games" ? await fromGames(b.old, b.new) : b.table === "kv" ? fromSchedule(b.old, b.new) : [];
    let sent = 0;
    for (const ev of evs) sent += await send(ev);
    return Response.json({ ok: true, events: evs.length, sent });
  } catch (e) {
    console.log("notify error", String((e as Error).message || e));
    return Response.json({ ok: false, error: String((e as Error).message || e) }, { status: 500 });
  }
});
