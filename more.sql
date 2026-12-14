-- ===== v9: invites, teams, challenges, follows =====
-- Run AFTER admin.sql and extra.sql. Safe to run more than once.

create table if not exists public.invites (
  code text primary key,
  created_by uuid references public.profiles(id) on delete set null,
  max_uses int not null default 10,
  uses int not null default 0,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.invites enable row level security;
drop policy if exists "invites admin all" on public.invites;
create policy "invites admin all" on public.invites for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- a signed-in user redeems a code and becomes approved (only the function can do this)
create or replace function public.redeem_invite(p_code text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  update public.invites set uses = uses + 1
    where code = p_code and uses < max_uses and (expires_at is null or expires_at > now());
  if not found then return false; end if;
  update public.profiles set approved = true where id = auth.uid();
  return true;
end $$;
grant execute on function public.redeem_invite(text) to authenticated;

create table if not exists public.teams (
  id bigint generated always as identity primary key,
  name text not null unique check (char_length(name) between 2 and 40),
  description text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.team_members (
  team_id bigint not null references public.teams(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  primary key (team_id, user_id)
);
create table if not exists public.challenges (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  starts date not null,
  ends date not null,
  created_at timestamptz not null default now()
);
create table if not exists public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  followed_id uuid not null references public.profiles(id) on delete cascade,
  primary key (follower_id, followed_id)
);
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.challenges enable row level security;
alter table public.follows enable row level security;

drop policy if exists "teams read" on public.teams;
create policy "teams read" on public.teams for select using (true);
drop policy if exists "teams insert" on public.teams;
create policy "teams insert" on public.teams for insert to authenticated with check (auth.uid() = created_by and public.is_approved());
drop policy if exists "teams delete" on public.teams;
create policy "teams delete" on public.teams for delete to authenticated using (auth.uid() = created_by or public.is_admin());

drop policy if exists "tm read" on public.team_members;
create policy "tm read" on public.team_members for select using (true);
drop policy if exists "tm insert" on public.team_members;
create policy "tm insert" on public.team_members for insert to authenticated with check (auth.uid() = user_id and public.is_approved());
drop policy if exists "tm delete" on public.team_members;
create policy "tm delete" on public.team_members for delete to authenticated using (auth.uid() = user_id or public.is_admin());

drop policy if exists "challenges read" on public.challenges;
create policy "challenges read" on public.challenges for select using (true);
drop policy if exists "challenges admin" on public.challenges;
create policy "challenges admin" on public.challenges for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "follows read" on public.follows;
create policy "follows read" on public.follows for select using (true);
drop policy if exists "follows insert" on public.follows;
create policy "follows insert" on public.follows for insert to authenticated with check (auth.uid() = follower_id and public.is_approved());
drop policy if exists "follows delete" on public.follows;
create policy "follows delete" on public.follows for delete to authenticated using (auth.uid() = follower_id);

grant select on public.teams, public.team_members, public.challenges, public.follows to anon;
grant select, insert, update, delete on public.invites, public.teams, public.team_members, public.challenges, public.follows to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
