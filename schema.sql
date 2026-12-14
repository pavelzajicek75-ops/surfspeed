-- SpeedLog database schema for Supabase (paste into SQL Editor and click Run)

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  country text,                       -- ISO 3166-1 alpha-2, e.g. CZ
  created_at timestamptz not null default now()
);

create table if not exists public.sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text,
  location text,
  sport text not null default 'windsurf',   -- windsurf | foil | wing | kite
  session_date date not null,
  max_2s real,
  max_10s real,
  best_hour real,
  best_mile real,
  best_alpha real,
  distance_km real,
  duration_s integer,
  track jsonb,                               -- downsampled [[lat, lon, knots], ...]
  created_at timestamptz not null default now()
);

create index if not exists sessions_date_idx  on public.sessions (session_date desc);
create index if not exists sessions_user_idx  on public.sessions (user_id);
create index if not exists sessions_2s_idx    on public.sessions (max_2s desc nulls last);
create index if not exists sessions_10s_idx   on public.sessions (max_10s desc nulls last);

-- Row Level Security: everybody can read, only the owner can write
alter table public.profiles enable row level security;
alter table public.sessions enable row level security;

drop policy if exists "profiles readable" on public.profiles;
create policy "profiles readable" on public.profiles for select using (true);
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update using (auth.uid() = id);

drop policy if exists "sessions readable" on public.sessions;
create policy "sessions readable" on public.sessions for select using (true);
drop policy if exists "sessions insert own" on public.sessions;
create policy "sessions insert own" on public.sessions for insert with check (auth.uid() = user_id);
drop policy if exists "sessions update own" on public.sessions;
create policy "sessions update own" on public.sessions for update using (auth.uid() = user_id);
drop policy if exists "sessions delete own" on public.sessions;
create policy "sessions delete own" on public.sessions for delete using (auth.uid() = user_id);

-- Create a profile automatically after sign-up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, country)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), split_part(new.email, '@', 1)),
    upper(nullif(new.raw_user_meta_data->>'country', ''))
  );
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ===== Photos (v2) =====
alter table public.sessions add column if not exists photo_url text;
alter table public.profiles add column if not exists avatar_url text;

insert into storage.buckets (id, name, public) values ('photos', 'photos', true)
on conflict (id) do nothing;

drop policy if exists "photos read" on storage.objects;
create policy "photos read" on storage.objects for select using (bucket_id = 'photos');
drop policy if exists "photos upload own folder" on storage.objects;
create policy "photos upload own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "photos delete own" on storage.objects;
create policy "photos delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);

-- ===== Rider profiles + forum (v3) =====
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists home_spot text;
alter table public.profiles add column if not exists gear_text text;
alter table public.profiles add column if not exists photo_gear text;     -- photo of my gear
alter table public.profiles add column if not exists photo_action text;   -- me in action
-- avatar_url (added above) = portrait of the rider -> 3 photos per rider: me / gear / action

create table if not exists public.forum_threads (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  category text not null default 'general',          -- general | gear | spots | tech | gps
  title text not null check (char_length(title) between 3 and 140),
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now(),
  last_post_at timestamptz not null default now()
);
create table if not exists public.forum_posts (
  id bigint generated always as identity primary key,
  thread_id bigint not null references public.forum_threads(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now()
);
create index if not exists forum_threads_last_idx on public.forum_threads (last_post_at desc);
create index if not exists forum_posts_thread_idx on public.forum_posts (thread_id, created_at);

alter table public.forum_threads enable row level security;
alter table public.forum_posts enable row level security;

-- Forum is for REGISTERED users only (role "authenticated"); anonymous visitors see nothing.
drop policy if exists "threads read members" on public.forum_threads;
create policy "threads read members" on public.forum_threads for select to authenticated using (true);
drop policy if exists "threads insert own" on public.forum_threads;
create policy "threads insert own" on public.forum_threads for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "threads delete own" on public.forum_threads;
create policy "threads delete own" on public.forum_threads for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "posts read members" on public.forum_posts;
create policy "posts read members" on public.forum_posts for select to authenticated using (true);
drop policy if exists "posts insert own" on public.forum_posts;
create policy "posts insert own" on public.forum_posts for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "posts delete own" on public.forum_posts;
create policy "posts delete own" on public.forum_posts for delete to authenticated using (auth.uid() = user_id);

-- Bump the thread when someone replies
create or replace function public.bump_thread()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.forum_threads set last_post_at = now() where id = new.thread_id;
  return new;
end $$;
drop trigger if exists on_forum_post on public.forum_posts;
create trigger on_forum_post after insert on public.forum_posts
  for each row execute function public.bump_thread();

-- ===== v5: manual (no-GPS) sessions, wind info, "big day" photos =====
alter table public.sessions add column if not exists source text not null default 'gpx';   -- 'gpx' | 'manual'
alter table public.sessions add column if not exists wind_avg real;
alter table public.sessions add column if not exists wind_gust real;
alter table public.sessions add column if not exists big_day boolean not null default false;
alter table public.sessions add column if not exists notes text;
alter table public.sessions add column if not exists photos jsonb not null default '[]'::jsonb;
create index if not exists sessions_bigday_idx on public.sessions (big_day, session_date desc);

-- ===== v5.1: API access grants (newer Supabase projects do not expose new tables automatically) =====
grant usage on schema public to anon, authenticated;
grant select on all tables in schema public to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
-- ===== v6: account approval by an administrator =====
-- Safe to run more than once.

alter table public.profiles add column if not exists is_admin boolean not null default false;
do $$ begin
  if not exists (select 1 from information_schema.columns
                 where table_schema = 'public' and table_name = 'profiles' and column_name = 'approved') then
    alter table public.profiles add column approved boolean not null default false;
    update public.profiles set approved = true;   -- everybody who already exists stays approved
  end if;
end $$;

-- e-mail kept in a private table (profiles are public, so the e-mail must not live there)
create table if not exists public.profile_private (
  id uuid primary key references public.profiles(id) on delete cascade,
  email text
);
insert into public.profile_private (id, email)
  select p.id, u.email from public.profiles p join auth.users u on u.id = p.id
  on conflict (id) do nothing;
alter table public.profile_private enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;

create or replace function public.is_approved() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce((select approved from public.profiles where id = auth.uid()), false) $$;

-- new users start as NOT approved; their e-mail is stored privately
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, country)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), split_part(new.email, '@', 1)),
    upper(nullif(new.raw_user_meta_data->>'country', ''))
  );
  insert into public.profile_private (id, email) values (new.id, new.email);
  return new;
end $$;

-- nobody except an admin (or the SQL editor) can change approved / is_admin
create or replace function public.profiles_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    new.approved := old.approved;
    new.is_admin := old.is_admin;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard_trg on public.profiles;
create trigger profiles_guard_trg before update on public.profiles
  for each row execute function public.profiles_guard();

-- policies
drop policy if exists "profiles readable" on public.profiles;
create policy "profiles readable" on public.profiles for select
  using (approved or auth.uid() = id or public.is_admin());
drop policy if exists "profiles admin update" on public.profiles;
create policy "profiles admin update" on public.profiles for update using (public.is_admin());

drop policy if exists "private read" on public.profile_private;
create policy "private read" on public.profile_private for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "sessions insert own" on public.sessions;
create policy "sessions insert own" on public.sessions for insert
  with check (auth.uid() = user_id and public.is_approved());
drop policy if exists "sessions admin delete" on public.sessions;
create policy "sessions admin delete" on public.sessions for delete using (public.is_admin());

drop policy if exists "threads read members" on public.forum_threads;
create policy "threads read members" on public.forum_threads for select to authenticated using (public.is_approved());
drop policy if exists "threads insert own" on public.forum_threads;
create policy "threads insert own" on public.forum_threads for insert to authenticated
  with check (auth.uid() = user_id and public.is_approved());
drop policy if exists "threads admin delete" on public.forum_threads;
create policy "threads admin delete" on public.forum_threads for delete to authenticated using (public.is_admin());

drop policy if exists "posts read members" on public.forum_posts;
create policy "posts read members" on public.forum_posts for select to authenticated using (public.is_approved());
drop policy if exists "posts insert own" on public.forum_posts;
create policy "posts insert own" on public.forum_posts for insert to authenticated
  with check (auth.uid() = user_id and public.is_approved());
drop policy if exists "posts admin delete" on public.forum_posts;
create policy "posts admin delete" on public.forum_posts for delete to authenticated using (public.is_admin());

drop policy if exists "photos upload own folder" on storage.objects;
create policy "photos upload own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text and public.is_approved());

grant select on public.profile_private to authenticated;
grant execute on function public.is_admin(), public.is_approved() to anon, authenticated;

-- ===== FIRST ADMIN: run this ONE line separately, with YOUR e-mail (the one you registered with) =====
-- update public.profiles set is_admin = true, approved = true
--   where id = (select id from auth.users where email = 'TVUJ@EMAIL.CZ');

alter table public.sessions add column if not exists max_peak real;  -- v7: peak (1 s) speed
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

alter table public.sessions add column if not exists lat real;
alter table public.sessions add column if not exists lon real;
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

-- ===== v10: first account becomes administrator automatically =====
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare first_user boolean;
begin
  select not exists (select 1 from public.profiles where is_admin) into first_user;
  insert into public.profiles (id, display_name, country, approved, is_admin)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), split_part(new.email, '@', 1)),
    upper(nullif(new.raw_user_meta_data->>'country', '')),
    first_user, first_user
  );
  insert into public.profile_private (id, email) values (new.id, new.email)
    on conflict (id) do nothing;
  return new;
end $$;

-- if nobody is admin yet, the oldest account becomes admin (so running this file fixes you right away)
update public.profiles set is_admin = true, approved = true
 where id = (select id from public.profiles order by created_at limit 1)
   and not exists (select 1 from public.profiles where is_admin);

-- ===== v12: administrator can reset a member's password; member then picks a new one =====
alter table public.profile_private add column if not exists must_change boolean not null default false;

create or replace function public.admin_reset_password(p_user uuid, p_pass text)
returns void language plpgsql security definer set search_path = public, extensions, auth as $$
begin
  if not public.is_admin() then raise exception 'Only for administrators'; end if;
  if length(coalesce(p_pass, '')) < 8 then raise exception 'Password too short'; end if;
  update auth.users
     set encrypted_password = crypt(p_pass, gen_salt('bf')),
         email_confirmed_at = coalesce(email_confirmed_at, now())
   where id = p_user;
  update public.profile_private set must_change = true where id = p_user;
end $$;

create or replace function public.clear_must_change()
returns void language sql security definer set search_path = public as
$$ update public.profile_private set must_change = false where id = auth.uid() $$;

revoke all on function public.admin_reset_password(uuid, text) from public, anon;
revoke all on function public.clear_must_change() from public, anon;
grant execute on function public.admin_reset_password(uuid, text) to authenticated;
grant execute on function public.clear_must_change() to authenticated;

-- ===== v18: analysis of the best runs (GPSResults style) =====
alter table public.sessions add column if not exists runs jsonb;

-- ===== v26: equipment, device and data quality =====
alter table public.sessions add column if not exists fin text;
alter table public.sessions add column if not exists mount text;
alter table public.sessions add column if not exists device text;
alter table public.sessions add column if not exists doppler boolean;
alter table public.sessions add column if not exists rate_s real;

-- ===== v33: security hardening (safe to run repeatedly) =====
-- photos: only images, max 5 MB each (protects the free 1 GB storage)
update storage.buckets set file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp']
where id = 'photos';

-- text length limits (NOT VALID = old rows are left alone, new ones are checked)
do $$ begin
  begin alter table public.session_comments add constraint cmt_len check (char_length(body) <= 1000) not valid; exception when others then null; end;
  begin alter table public.forum_posts      add constraint post_len check (char_length(body) <= 5000) not valid; exception when others then null; end;
  begin alter table public.forum_threads    add constraint thr_len  check (char_length(title) <= 150 and char_length(body) <= 5000) not valid; exception when others then null; end;
  begin alter table public.sessions         add constraint notes_len check (char_length(coalesce(notes,'')) <= 2000) not valid; exception when others then null; end;
  begin alter table public.sessions         add constraint sess_vals check (coalesce(max_2s,0) between 0 and 80 and coalesce(max_10s,0) between 0 and 80) not valid; exception when others then null; end;
end $$;

-- simple anti-spam: limit how many rows one member can create per hour
create or replace function public.rate_limit() returns trigger
language plpgsql security definer set search_path = public as $$
declare lim int := tg_argv[0]::int; cnt int;
begin
  if auth.uid() is null or public.is_admin() then return new; end if;
  execute format('select count(*) from public.%I where user_id = $1 and created_at > now() - interval ''1 hour''', tg_table_name)
    into cnt using auth.uid();
  if cnt >= lim then raise exception 'Too many actions, try again later'; end if;
  return new;
end $$;
do $$ begin
  begin create trigger rl_sessions before insert on public.sessions for each row execute function public.rate_limit(40); exception when others then null; end;
  begin create trigger rl_comments before insert on public.session_comments for each row execute function public.rate_limit(40); exception when others then null; end;
  begin create trigger rl_posts before insert on public.forum_posts for each row execute function public.rate_limit(40); exception when others then null; end;
  begin create trigger rl_threads before insert on public.forum_threads for each row execute function public.rate_limit(10); exception when others then null; end;
end $$;

-- ===== v36: materials (carbon, monofilm ...) =====
alter table public.sessions add column if not exists sail_type text;
alter table public.sessions add column if not exists mast text;
alter table public.sessions add column if not exists board_mat text;
alter table public.sessions add column if not exists fin_mat text;

-- ===== v38: every member can delete THEIR OWN activities (admin can delete any) =====
drop policy if exists "sessions admin delete" on public.sessions;
drop policy if exists "sessions delete own" on public.sessions;
drop policy if exists "sessions delete own or admin" on public.sessions;
create policy "sessions delete own or admin" on public.sessions for delete
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "threads admin delete" on public.forum_threads;
drop policy if exists "threads delete own or admin" on public.forum_threads;
create policy "threads delete own or admin" on public.forum_threads for delete to authenticated
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "posts admin delete" on public.forum_posts;
drop policy if exists "posts delete own or admin" on public.forum_posts;
create policy "posts delete own or admin" on public.forum_posts for delete to authenticated
  using (auth.uid() = user_id or public.is_admin());

-- ===== v39: administrator may also correct any session's data =====
drop policy if exists "sessions admin update" on public.sessions;
create policy "sessions admin update" on public.sessions for update using (public.is_admin());

-- ===== v42: exact start time of the session (from the GPS file) =====
alter table public.sessions add column if not exists started_at timestamptz;
