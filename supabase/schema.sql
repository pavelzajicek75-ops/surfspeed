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
