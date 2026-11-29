// Hokiweb: admins add or remove secretaries of a tournament.
// Creating a sign-in needs the service role key, so it runs here and not in the browser.
// Only a signed-in admin (row in public.admins) may call it.
import { createClient } from "npm:@supabase/supabase-js@2.49.1";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const svc = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const emailOk = (e: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(e);

async function isAdmin(email: string) {
  const { data } = await svc.from("admins").select("email");
  return (data || []).some((a: { email: string }) => String(a.email || "").toLowerCase() === email);
}

async function findUser(email: string) {
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await svc.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const u = data.users.find(x => (x.email || "").toLowerCase() === email);
    if (u) return u;
    if (data.users.length < 200) return null;
  }
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: who } = await svc.auth.getUser(token);
    const me = (who?.user?.email || "").toLowerCase();
    if (!me) return json({ error: "notSignedIn" }, 401);
    if (!(await isAdmin(me))) return json({ error: "notAdmin" }, 403);

    const b = await req.json();
    const tour = Number(b.tournament);
    if (!Number.isInteger(tour)) return json({ error: "badTournament" }, 400);

    if (b.action === "list") {
      const { data, error } = await svc.from("secretaries").select("email,created_at").eq("tournament", tour).order("created_at");
      if (error) throw error;
      return json({ ok: true, list: data });
    }
    const email = String(b.email || "").trim().toLowerCase();
    if (!emailOk(email)) return json({ error: "badEmail" }, 400);

    if (b.action === "add") {
      const { data: t } = await svc.from("tournaments").select("id").eq("id", tour).maybeSingle();
      if (!t) return json({ error: "badTournament" }, 400);
      let created = false;
      const user = await findUser(email);
      if (!user) {
        const pw = String(b.password || "");
        if (pw.length < 8) return json({ error: "shortPassword" }, 400);
        const { error } = await svc.auth.admin.createUser({ email, password: pw, email_confirm: true });
        if (error) throw error;
        created = true;
      }
      const { error } = await svc.from("secretaries").upsert({ email, tournament: tour });
      if (error) throw error;
      return json({ ok: true, created });
    }
    if (b.action === "remove") {
      const { error } = await svc.from("secretaries").delete().eq("email", email).eq("tournament", tour);
      if (error) throw error;
      // no tournaments left and not an admin: remove the sign-in too
      const { count } = await svc.from("secretaries").select("email", { count: "exact", head: true }).eq("email", email);
      if (!count && !(await isAdmin(email))) { const u = await findUser(email); if (u) await svc.auth.admin.deleteUser(u.id); }
      return json({ ok: true });
    }
    return json({ error: "unknownOp" }, 400);
  } catch (e) {
    console.log("secretaries error", String((e as Error).message || e));
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
