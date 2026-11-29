/* Site settings (public — everything here is visible in the browser anyway). */
window.CONFIG = {
  supabaseUrl: "https://rznoiubjbcjivrzveumr.supabase.co",
  supabaseKey: "sb_publishable_dt8HduGuZBNI8lZLp4nsjA_5amE3AC4", // publishable key: read-only for visitors
  contactEmail: "infohokiweb@gmail.com",                 // shown on the Privacy page, e.g. "info@example.com"
  tvUrl: "https://www.eestihoki.tv/",
  defaultLang: "et",                // "et" or "en"
  refreshLive: 30,                  // seconds — redraw while games are live
  refreshIdle: 120,
  pollSeconds: 20,                  // how often to check Supabase for new ehs data
  points: { win: 2, otWin: 2, otLoss: 1, loss: 0 },
  // Leagues collected from ehs.eestihoki.ee (same ids as server/config.json).
  // Tournaments created in the secretary panel are added automatically.
  leagues: [
    { id: 21573, group: "adult", et: "Unibet Hokiliiga", en: "Unibet Hockey League" },
    { id: 21609, group: "adult", et: "Naiste Hokiliiga", en: "Women's Hockey League" },
    { id: 21589, group: "youth", et: "U19", en: "U19" },
    { id: 21594, group: "youth", et: "U16", en: "U16" }
  ]
};
