-- ===== v8: categories, likes, comments, reports =====
-- Run AFTER admin.sql. Safe to run more than once.

alter table public.profiles add column if not exists weight_kg int;
alter table public.sessions add column if not exists sail_m2 real;
alter table public.sessions add column if not exists board text;
alter table public.sessions add column if not exists max_peak real;

create table if not exists public.session_likes (
  session_id bigint not null references public.sessions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  primary key (session_id, user_id)
);
create table if not exists public.session_comments (
  id bigint generated always as identity primary key,
  session_id bigint not null references public.sessions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  user_id uuid references public.profiles(id) on delete set null,
  kind text not null,            -- session | thread | comment
  target_id text not null,
  reason text,
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.session_likes enable row level security;
alter table public.session_comments enable row level security;
alter table public.reports enable row level security;

drop policy if exists "likes read" on public.session_likes;
create policy "likes read" on public.session_likes for select using (true);
drop policy if exists "likes insert own" on public.session_likes;
create policy "likes insert own" on public.session_likes for insert to authenticated
  with check (auth.uid() = user_id and public.is_approved());
drop policy if exists "likes delete own" on public.session_likes;
create policy "likes delete own" on public.session_likes for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "comments read" on public.session_comments;
create policy "comments read" on public.session_comments for select using (true);
drop policy if exists "comments insert own" on public.session_comments;
create policy "comments insert own" on public.session_comments for insert to authenticated
  with check (auth.uid() = user_id and public.is_approved());
drop policy if exists "comments delete own or admin" on public.session_comments;
create policy "comments delete own or admin" on public.session_comments for delete to authenticated
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "reports insert" on public.reports;
create policy "reports insert" on public.reports for insert to authenticated
  with check (auth.uid() = user_id and public.is_approved());
drop policy if exists "reports admin read" on public.reports;
create policy "reports admin read" on public.reports for select to authenticated using (public.is_admin());
drop policy if exists "reports admin update" on public.reports;
create policy "reports admin update" on public.reports for update to authenticated using (public.is_admin());
drop policy if exists "reports admin delete" on public.reports;
create policy "reports admin delete" on public.reports for delete to authenticated using (public.is_admin());

grant select on public.session_likes, public.session_comments to anon;
grant select, insert, update, delete on public.session_likes, public.session_comments, public.reports to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

alter table public.sessions add column if not exists lat real;   -- spot position (for the spots map)
alter table public.sessions add column if not exists lon real;
