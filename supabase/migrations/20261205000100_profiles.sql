-- GEDI migration 0001: user profiles
--
-- Supabase Auth stores login identities in the private `auth.users` table.
-- Application data about a person (name, language, ...) lives in
-- `public.profiles`, one row per auth user, created automatically on sign-up.

-- Reusable trigger function that keeps `updated_at` current on any table.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id                 uuid primary key references auth.users (id) on delete cascade,
  email              text not null,
  full_name          text not null default '' check (char_length(full_name) <= 200),
  phone              text check (char_length(phone) <= 30),
  preferred_language text not null default 'fr' check (preferred_language in ('fr', 'en')),
  avatar_path        text check (char_length(avatar_path) <= 500),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

comment on table public.profiles is 'Application profile for each Supabase Auth user.';

create index profiles_email_idx on public.profiles (lower(email));

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Create a profile whenever a new auth user is created.
-- SECURITY DEFINER lets the trigger insert even though normal users cannot.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 200)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep the profile email in sync when a user changes their login email.
create or replace function public.handle_user_email_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles set email = coalesce(new.email, '') where id = new.id;
  return new;
end;
$$;

create trigger on_auth_user_email_changed
  after update of email on auth.users
  for each row
  when (old.email is distinct from new.email)
  execute function public.handle_user_email_change();

-- Trigger functions must not be callable directly through the API.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_user_email_change() from public, anon, authenticated;

-- Row Level Security: deny everything by default, then allow specific actions.
alter table public.profiles enable row level security;

-- Column-level privileges: signed-in users may only ever change these columns.
-- id, email and timestamps are managed by the database.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, phone, preferred_language, avatar_path) on public.profiles to authenticated;

create policy "profiles: users can read their own profile"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()));

create policy "profiles: users can update their own profile"
  on public.profiles for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- No INSERT or DELETE policies: profiles are created by the trigger above and
-- removed only when the auth user is deleted (ON DELETE CASCADE).
