-- Eesti hoki live — database for Supabase.
-- Run once: Supabase → SQL Editor → New query → paste everything → Run.
-- Then, at the very bottom, put the secretary's e-mail and run that line too.

-- ---------- data collected from ehs.eestihoki.ee (written by the collector) ----------
create table if not exists public.kv (
  key        text primary key,          -- e.g. Schedule-21573, GetGameReport-<id>
  payload    jsonb not null,
  updated_at timestamptz not null default now()
);

-- ---------- own tournaments and protocols (written by the secretary) ----------
create table if not exists public.tournaments (
  id         bigint primary key,
  et         text not null,
  en         text,
  created_at timestamptz not null default now()
);

create table if not exists public.teams (
  id         text primary key,
  name       text not null,
  tournament bigint references public.tournaments(id) on delete cascade,
  players    jsonb not null default '[]',
  coach      text
);

create table if not exists public.games (
  id            text primary key,
  league        bigint not null,        -- a league id from config or a tournament id
  date          text not null,          -- dd.mm.yyyy
  time          text not null,          -- hh:mm
  venue         text,
  home          text not null references public.teams(id),
  away          text not null references public.teams(id),
  period_length int  not null default 20,
  status        int  not null default 0, -- 0 not started, 1 live, 4 final
  period        int  not null default 1,
  shots         jsonb not null default '{"home":0,"away":0}',
  lineup        jsonb not null default '{}',
  events        jsonb not null default '[]',
  updated_at    timestamptz not null default now()
);

-- ---------- who is a secretary ----------
create table if not exists public.admins (
  email text primary key
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- ---------- access rules: everyone reads, only secretaries write ----------
alter table public.kv          enable row level security;
alter table public.tournaments enable row level security;
alter table public.teams       enable row level security;
alter table public.games       enable row level security;
alter table public.admins      enable row level security;   -- no policies: not readable from the site

drop policy if exists "read kv" on public.kv;
create policy "read kv" on public.kv for select to anon, authenticated using (true);

drop policy if exists "read tournaments" on public.tournaments;
create policy "read tournaments" on public.tournaments for select to anon, authenticated using (true);
drop policy if exists "write tournaments" on public.tournaments;
create policy "write tournaments" on public.tournaments for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "read teams" on public.teams;
create policy "read teams" on public.teams for select to anon, authenticated using (true);
drop policy if exists "write teams" on public.teams;
create policy "write teams" on public.teams for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "read games" on public.games;
create policy "read games" on public.games for select to anon, authenticated using (true);
drop policy if exists "write games" on public.games;
create policy "write games" on public.games for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.kv, public.tournaments, public.teams, public.games to anon, authenticated;
grant insert, update, delete on public.tournaments, public.teams, public.games to authenticated;
grant select, insert, update, delete on public.kv, public.tournaments, public.teams, public.games, public.admins to service_role;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
-- the collector writes kv with the secret key, which bypasses these rules

-- ---------- live updates for own games ----------
do $$
begin
  begin alter publication supabase_realtime add table public.games;       exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.teams;       exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.tournaments; exception when duplicate_object then null; end;
end $$;

-- ---------- the secretary: put the e-mail of the user you created in Authentication → Users ----------
-- insert into public.admins (email) values ('secretary@example.com');

-- ---------- push notifications (added later; see also supabase/functions/notify) ----------
-- Applied in the project as migrations: teams_coach, push_notifications, push_welcome_and_init,
-- notify_hook_not_callable. Tables push_subs and push_config; functions push_public_key(),
-- push_subscribe(), push_unsubscribe(); triggers on games, kv (Schedule-*) and push_subs call
-- the Edge Function "notify" through pg_net with the secret from push_config.

-- Push: subscriptions to single games (migration push_game_subscriptions).
-- push_subscribe(endpoint, keys, leagues, teams, lang, games text[] default '{}');
-- the Edge Function source is in supabase/functions/notify/index.ts.
alter table public.push_subs add column if not exists games text[] not null default '{}';

-- Groups, playoffs, officials, tournament design, per-tournament secretaries
-- (migration tournament_secretaries_playoff_branding):
--   teams.grp, games.stage ('QF:1', 'SF:2', 'F:1', '3P:1' …), games.officials,
--   tournaments.logo / color / sponsors, table secretaries(email, tournament),
--   can_edit(tournament) and my_role(); write policies use can_edit;
--   public storage bucket "brand" (folder = tournament id).
-- Secretary sign-ins are created by the Edge Function supabase/functions/secretaries.
-- games.shootout ('home' | 'away'): winner of a tied game's shootout, adds one goal to the final score (migration games_shootout).
