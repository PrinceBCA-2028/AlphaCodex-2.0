-- AlphaCodex profiles: Supabase Auth integration.
-- Safe to re-run. Review any preflight errors and the final verification row.
-- This script does not delete auth users or profile rows and does not disable RLS.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null
    constraint profiles_full_name_length
    check (char_length(btrim(full_name)) between 1 and 120),
  username text not null
    constraint profiles_username_format
    check (username ~ '^[a-z0-9_]{3,30}$'),
  email text not null,
  avatar_url text,
  experience_level text not null default 'Beginner'
    constraint profiles_experience_level_valid
    check (experience_level in ('Beginner', 'Intermediate', 'Advanced')),
  preferred_language text not null default 'JavaScript'
    constraint profiles_preferred_language_length
    check (char_length(preferred_language) between 1 and 60),
  created_at timestamptz not null default now()
);

-- Add missing columns to an existing profiles table without replacing its rows.
alter table public.profiles add column if not exists id uuid;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists experience_level text default 'Beginner';
alter table public.profiles add column if not exists preferred_language text default 'JavaScript';
alter table public.profiles add column if not exists created_at timestamptz;

-- Refuse incompatible identifiers or ambiguous existing keys instead of
-- silently changing identity mappings or deleting profile data.
do $$
declare
  id_type oid;
  primary_key_columns smallint[];
  id_attnum smallint;
begin
  select a.atttypid, a.attnum
    into id_type, id_attnum
  from pg_attribute as a
  where a.attrelid = 'public.profiles'::regclass
    and a.attname = 'id'
    and not a.attisdropped;

  if id_type is distinct from 'uuid'::regtype then
    raise exception 'public.profiles.id must be UUID. No data was changed; inspect and migrate the existing id values before retrying.';
  end if;

  if exists (select 1 from public.profiles where id is null) then
    raise exception 'public.profiles contains rows with a null id. Assign each row to its matching auth.users UUID before retrying; no rows were deleted.';
  end if;

  if exists (
    select 1
    from public.profiles as p
    left join auth.users as u on u.id = p.id
    where u.id is null
  ) then
    raise exception 'public.profiles contains ids with no matching auth.users row. Resolve those records before adding the Auth foreign key; no rows were deleted.';
  end if;

  select con.conkey
    into primary_key_columns
  from pg_constraint as con
  where con.conrelid = 'public.profiles'::regclass
    and con.contype = 'p';

  if primary_key_columns is null then
    if exists (
      select 1
      from public.profiles
      group by id
      having count(*) > 1
    ) then
      raise exception 'public.profiles has duplicate ids and cannot receive a primary key. Resolve duplicate rows without deleting user data, then retry.';
    end if;

    alter table public.profiles add constraint profiles_pkey primary key (id);
  elsif primary_key_columns <> array[id_attnum]::smallint[] then
    raise exception 'public.profiles has a primary key that is not id. Review the existing schema before retrying.';
  end if;
end;
$$;

-- Add the Auth foreign key if the table does not already have one on id.
do $$
declare
  id_attnum smallint;
begin
  select a.attnum
    into id_attnum
  from pg_attribute as a
  where a.attrelid = 'public.profiles'::regclass
    and a.attname = 'id'
    and not a.attisdropped;

  if not exists (
    select 1
    from pg_constraint as con
    where con.conrelid = 'public.profiles'::regclass
      and con.confrelid = 'auth.users'::regclass
      and con.contype = 'f'
      and con.conkey = array[id_attnum]::smallint[]
      and con.confkey = array[
        (select a.attnum
         from pg_attribute as a
         where a.attrelid = 'auth.users'::regclass
           and a.attname = 'id'
           and not a.attisdropped)
      ]::smallint[]
  ) then
    alter table public.profiles
      add constraint profiles_auth_user_fkey
      foreign key (id) references auth.users (id) on delete cascade;
  end if;
end;
$$;

-- A username conflict is resolved to a deterministic UUID-derived username.
-- Advisory transaction locks serialize concurrent reservations of the same
-- username, while the unique index below remains the final integrity guard.
create or replace function public.alpha_unique_profile_username(
  requested_username text,
  profile_id uuid
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  candidate text;
  fallback_base text;
  attempt integer;
begin
  if profile_id is null then
    raise exception 'A profile UUID is required to generate a username.';
  end if;

  candidate := lower(nullif(btrim(coalesce(requested_username, '')), ''));
  if candidate ~ '^[a-z0-9_]{3,30}$' then
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtext('alphacodex:profiles:username:' || candidate),
      0
    );

    if not exists (
      select 1
      from public.profiles as p
      where lower(p.username) = candidate
        and p.id <> profile_id
    ) then
      return candidate;
    end if;
  end if;

  fallback_base := 'u' || left(replace(profile_id::text, '-', ''), 29);
  for attempt in 0..999 loop
    if attempt = 0 then
      candidate := fallback_base;
    else
      candidate := left(fallback_base, 30 - char_length(attempt::text)) || attempt::text;
    end if;

    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtext('alphacodex:profiles:username:' || candidate),
      0
    );

    if not exists (
      select 1
      from public.profiles as p
      where lower(p.username) = candidate
        and p.id <> profile_id
    ) then
      return candidate;
    end if;
  end loop;

  raise exception 'Unable to reserve a unique fallback username for profile %.', profile_id;
end;
$$;

revoke all on function public.alpha_unique_profile_username(text, uuid)
  from public, anon, authenticated;

-- Backfill one Auth user at a time. If another transaction claims a username
-- after it is selected, retry that user's insert with a UUID-derived fallback.
-- The bounded retry leaves any unexpected uniqueness failure visible.
-- ON CONFLICT (id) makes concurrent reruns idempotent without replacing rows.
do $$
declare
  auth_user record;
  profile_username text;
  insert_attempt integer;
begin
  for auth_user in
    with missing_profiles as (
      select
        u.id,
        coalesce(
          nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
          nullif(btrim(u.raw_user_meta_data ->> 'name'), ''),
          nullif(split_part(u.email, '@', 1), '')
        ) as full_name,
        lower(nullif(btrim(u.raw_user_meta_data ->> 'username'), '')) as metadata_username,
        lower(u.email) as email,
        nullif(btrim(u.raw_user_meta_data ->> 'avatar_url'), '') as avatar_url,
        case
          when u.raw_user_meta_data ->> 'experience_level'
            in ('Beginner', 'Intermediate', 'Advanced')
            then u.raw_user_meta_data ->> 'experience_level'
          else 'Beginner'
        end as experience_level,
        case
          when char_length(coalesce(u.raw_user_meta_data ->> 'preferred_language', 'JavaScript'))
            between 1 and 60
            then coalesce(u.raw_user_meta_data ->> 'preferred_language', 'JavaScript')
          else 'JavaScript'
        end as preferred_language,
        u.created_at
      from auth.users as u
      where not exists (
        select 1 from public.profiles as p where p.id = u.id
      )
    )
    select *
    from missing_profiles
    where full_name is not null
      and char_length(full_name) between 1 and 120
      and email is not null
  loop
    profile_username := public.alpha_unique_profile_username(
      auth_user.metadata_username,
      auth_user.id
    );

    for insert_attempt in 1..3 loop
      begin
        insert into public.profiles (
          id, full_name, username, email, avatar_url,
          experience_level, preferred_language, created_at
        )
        values (
          auth_user.id, auth_user.full_name, profile_username, auth_user.email,
          auth_user.avatar_url, auth_user.experience_level,
          auth_user.preferred_language, auth_user.created_at
        )
        on conflict (id) do nothing;

        exit;
      exception
        when unique_violation then
          if insert_attempt = 3 then
            raise;
          end if;
          profile_username := public.alpha_unique_profile_username(null, auth_user.id);
      end;
    end loop;
  end loop;
end;
$$;

-- Fill missing fields on existing rows only; do not overwrite non-empty values.
update public.profiles as p
set
  full_name = coalesce(
    nullif(btrim(p.full_name), ''),
    nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
    nullif(btrim(u.raw_user_meta_data ->> 'name'), ''),
    nullif(split_part(u.email, '@', 1), '')
  ),
  username = coalesce(
    case
      when lower(btrim(coalesce(p.username, ''))) ~ '^[a-z0-9_]{3,30}$'
        then lower(btrim(p.username))
      else null
    end,
    public.alpha_unique_profile_username(null, p.id)
  ),
  email = coalesce(nullif(lower(btrim(p.email)), ''), lower(u.email)),
  experience_level = case
    when p.experience_level in ('Beginner', 'Intermediate', 'Advanced')
      then p.experience_level
    else 'Beginner'
  end,
  preferred_language = case
    when char_length(coalesce(p.preferred_language, '')) between 1 and 60
      then p.preferred_language
    else 'JavaScript'
  end,
  created_at = coalesce(p.created_at, u.created_at, now())
from auth.users as u
where p.id = u.id
  and (
    nullif(btrim(p.full_name), '') is null
    or lower(btrim(coalesce(p.username, ''))) !~ '^[a-z0-9_]{3,30}$'
    or p.username <> lower(btrim(p.username))
    or nullif(btrim(p.email), '') is null
    or p.experience_level not in ('Beginner', 'Intermediate', 'Advanced')
    or p.experience_level is null
    or char_length(coalesce(p.preferred_language, '')) not between 1 and 60
    or p.created_at is null
  );

-- Enforce required columns only after backfill. The DO block gives a useful
-- error and preserves all data if an orphan row cannot be safely repaired.
do $$
begin
  if exists (
    select 1 from public.profiles
    where full_name is null or char_length(btrim(full_name)) not between 1 and 120
       or username is null or username !~ '^[a-z0-9_]{3,30}$'
       or email is null or char_length(btrim(email)) = 0 or created_at is null
  ) then
    raise exception 'Some existing profile rows lack a valid name, username, email, or created_at. Correct those rows or their matching auth.users metadata, then rerun this script.';
  end if;

end;
$$;

-- Preserve every profile row while repairing duplicate case-insensitive
-- usernames: keep the oldest record's name and give later rows unique fallbacks.
with ranked_usernames as (
  select
    id,
    row_number() over (
      partition by lower(username)
      order by created_at, id
    ) as username_rank
  from public.profiles
)
update public.profiles as p
set username = public.alpha_unique_profile_username(null, p.id)
from ranked_usernames as ranked
where ranked.id = p.id
  and ranked.username_rank > 1;

alter table public.profiles
  alter column id set not null,
  alter column full_name set not null,
  alter column username set not null,
  alter column email set not null,
  alter column experience_level set default 'Beginner',
  alter column experience_level set not null,
  alter column preferred_language set default 'JavaScript',
  alter column preferred_language set not null,
  alter column created_at set default now(),
  alter column created_at set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and conname = 'profiles_full_name_length'
      and contype = 'c'
  ) then
    alter table public.profiles
      add constraint profiles_full_name_length
      check (char_length(btrim(full_name)) between 1 and 120);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and conname = 'profiles_username_format'
      and contype = 'c'
  ) then
    alter table public.profiles
      add constraint profiles_username_format
      check (username ~ '^[a-z0-9_]{3,30}$');
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and conname = 'profiles_experience_level_valid'
      and contype = 'c'
  ) then
    alter table public.profiles
      add constraint profiles_experience_level_valid
      check (experience_level in ('Beginner', 'Intermediate', 'Advanced'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and conname = 'profiles_preferred_language_length'
      and contype = 'c'
  ) then
    alter table public.profiles
      add constraint profiles_preferred_language_length
      check (char_length(preferred_language) between 1 and 60);
  end if;
end;
$$;

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username));

-- RLS stays enabled. Replace only AlphaCodex-managed policies; preserve
-- unrelated policies. Restrictive guards ensure broader permissive policies
-- cannot expose or update another user's profile through authenticated access.
alter table public.profiles enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
drop policy if exists "AlphaCodex read own profile guard" on public.profiles;
drop policy if exists "AlphaCodex update own profile guard" on public.profiles;

revoke all on table public.profiles from public, anon, authenticated;
revoke select (id, full_name, username, email, avatar_url, experience_level, preferred_language, created_at)
  on table public.profiles from public, anon, authenticated;
revoke insert (id, full_name, username, email, avatar_url, experience_level, preferred_language, created_at)
  on table public.profiles from public, anon, authenticated;
revoke update (id, full_name, username, email, avatar_url, experience_level, preferred_language, created_at)
  on table public.profiles from public, anon, authenticated;
grant usage on schema public to authenticated;
grant select on table public.profiles to authenticated;
grant update (full_name, username, avatar_url) on table public.profiles to authenticated;

create policy "Users can read their own profile"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "AlphaCodex read own profile guard"
  on public.profiles
  as restrictive
  for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "AlphaCodex update own profile guard"
  on public.profiles
  as restrictive
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- The trigger creates profile rows; browser users do not get INSERT privileges.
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
  insert_attempt integer;
begin
  if tg_op = 'UPDATE' then
    update public.profiles
    set email = lower(btrim(new.email))
    where id = new.id;

    if found then
      return new;
    end if;
  end if;

  profile_full_name := coalesce(
    nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
    nullif(split_part(new.email, '@', 1), '')
  );
  profile_level := coalesce(nullif(btrim(new.raw_user_meta_data ->> 'experience_level'), ''), 'Beginner');
  profile_language := coalesce(nullif(btrim(new.raw_user_meta_data ->> 'preferred_language'), ''), 'JavaScript');

  if profile_full_name is null
     or char_length(profile_full_name) not between 1 and 120 then
    raise exception 'A valid full name (1-120 characters) is required for the profile.';
  end if;
  if new.email is null
     or char_length(btrim(new.email)) > 254
     or btrim(new.email) !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'A valid email address is required for the profile.';
  end if;
  if profile_level not in ('Beginner', 'Intermediate', 'Advanced') then
    raise exception 'experience_level must be Beginner, Intermediate, or Advanced.';
  end if;
  if char_length(profile_language) not between 1 and 60 then
    raise exception 'preferred_language must contain between 1 and 60 characters.';
  end if;

  profile_username := public.alpha_unique_profile_username(
    new.raw_user_meta_data ->> 'username',
    new.id
  );

  for insert_attempt in 1..2 loop
    begin
      insert into public.profiles (
        id, full_name, username, email, experience_level, preferred_language
      )
      values (
        new.id, profile_full_name, profile_username, lower(btrim(new.email)),
        profile_level, profile_language
      )
      on conflict (id) do nothing;

      return new;
    exception
      when unique_violation then
        if insert_attempt = 2 then
          raise;
        end if;
        profile_username := public.alpha_unique_profile_username(null, new.id);
    end;
  end loop;

  return new;
end;
$$;

revoke all on function public.handle_new_auth_user()
  from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
  after update of email on auth.users
  for each row
  when (old.email is distinct from new.email)
  execute function public.handle_new_auth_user();

-- Final checks. A non-zero missing_profiles count needs investigation;
-- duplicate_username_groups should be zero and all three booleans should be true.
with duplicate_usernames as (
  select count(*) as duplicate_username_groups
  from (
    select lower(username)
    from public.profiles
    group by lower(username)
    having count(*) > 1
  ) as duplicate_groups
)
select
  (
    select count(*)
    from auth.users as u
    left join public.profiles as p on p.id = u.id
    where p.id is null
  ) as missing_profiles,
  duplicate_usernames.duplicate_username_groups,
  exists (
    select 1
    from pg_trigger as t
    where t.tgrelid = 'auth.users'::regclass
      and t.tgname = 'on_auth_user_created'
      and not t.tgisinternal
  ) as signup_trigger_exists,
  exists (
    select 1
    from pg_trigger as t
    where t.tgrelid = 'auth.users'::regclass
      and t.tgname = 'on_auth_user_updated'
      and not t.tgisinternal
  ) as email_sync_trigger_exists,
  coalesce((
    select c.relrowsecurity
    from pg_class as c
    where c.oid = 'public.profiles'::regclass
  ), false) as rls_enabled
from duplicate_usernames;
