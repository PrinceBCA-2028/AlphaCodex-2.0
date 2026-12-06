-- AlphaCodex profiles for Supabase Auth.
-- Run this in the Supabase SQL Editor before enabling registration.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 120),
  username text not null check (username ~ '^[a-z0-9_]{3,30}$'),
  email text not null,
  avatar_url text,
  experience_level text not null default 'Beginner'
    check (experience_level in ('Beginner', 'Intermediate', 'Advanced')),
  preferred_language text not null default 'JavaScript'
    check (char_length(preferred_language) between 1 and 60),
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists experience_level text not null default 'Beginner'
    check (experience_level in ('Beginner', 'Intermediate', 'Advanced'));
alter table public.profiles
  add column if not exists preferred_language text not null default 'JavaScript'
    check (char_length(preferred_language) between 1 and 60);

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username));

alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (full_name, username, avatar_url) on table public.profiles to authenticated;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_full_name text;
  profile_username text;
  profile_level text;
  profile_language text;
begin
  profile_full_name := nullif(trim(new.raw_user_meta_data ->> 'full_name'), '');
  profile_username := lower(nullif(trim(new.raw_user_meta_data ->> 'username'), ''));
  profile_level := coalesce(new.raw_user_meta_data ->> 'experience_level', 'Beginner');
  profile_language := coalesce(new.raw_user_meta_data ->> 'preferred_language', 'JavaScript');

  if profile_full_name is null or char_length(profile_full_name) > 120 then
    raise exception 'A valid full name is required for the profile.';
  end if;
  if profile_username is null or profile_username !~ '^[a-z0-9_]{3,30}$' then
    raise exception 'A valid username is required for the profile.';
  end if;
  if new.email is null then
    raise exception 'An email address is required for the profile.';
  end if;
  if profile_level not in ('Beginner', 'Intermediate', 'Advanced') then
    raise exception 'A valid experience level is required for the profile.';
  end if;
  if char_length(profile_language) not between 1 and 60 then
    raise exception 'A valid preferred language is required for the profile.';
  end if;

  insert into public.profiles (id, full_name, username, email, experience_level, preferred_language)
  values (new.id, profile_full_name, profile_username, lower(new.email), profile_level, profile_language)
  on conflict (id) do update
    set full_name = excluded.full_name,
        username = excluded.username,
        email = excluded.email,
        experience_level = excluded.experience_level,
        preferred_language = excluded.preferred_language;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
  after update of email, raw_user_meta_data on auth.users
  for each row execute function public.handle_new_auth_user();
