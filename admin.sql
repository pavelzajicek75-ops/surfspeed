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
