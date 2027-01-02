-- FURSIVO identity and immutable consent foundation.
-- Apply only to the dedicated FURSIVO Supabase project. Never apply to EduMatix.

create schema if not exists app_private;
revoke all on schema app_private from public, anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  country_code text not null check (country_code ~ '^[A-Z]{2}$'),
  phone_e164 text not null check (left(phone_e164, 1) = '+' and substr(phone_e164, 2) ~ '^[1-9][0-9]{6,14}$'),
  phone_verified_at timestamptz,
  preferred_language text not null default 'en'
    check (preferred_language in ('en', 'sw', 'fr')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_username_length check (char_length(username) between 3 and 20),
  constraint profiles_username_format check (username ~ '^[A-Za-z0-9_-]+$')
);

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username));

create table if not exists public.legal_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  terms_version text not null,
  privacy_notice_version text not null,
  locale text not null check (locale in ('en', 'sw', 'fr')),
  terms_accepted_at timestamptz not null default now(),
  privacy_acknowledged_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists legal_consents_user_created_idx
  on public.legal_consents (user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.legal_consents enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "legal_consents_select_own" on public.legal_consents;
create policy "legal_consents_select_own"
  on public.legal_consents
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (username, country_code, phone_e164, preferred_language)
  on table public.profiles to authenticated;

revoke all on table public.legal_consents from anon, authenticated;
grant select on table public.legal_consents to authenticated;

create or replace function app_private.handle_new_fursivo_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  metadata jsonb := new.raw_user_meta_data;
  v_username text;
  v_country text;
  v_phone text;
  v_language text;
  v_terms_version text;
  v_privacy_version text;
begin
  v_username := coalesce(metadata ->> 'username', '');
  v_country := upper(coalesce(metadata ->> 'country_code', ''));
  v_phone := coalesce(metadata ->> 'phone_e164', '');
  v_language := coalesce(metadata ->> 'preferred_language', 'en');
  v_terms_version := coalesce(metadata ->> 'terms_version', '');
  v_privacy_version := coalesce(metadata ->> 'privacy_notice_version', '');

  if v_username !~ '^[A-Za-z0-9_-]{3,20}$' then
    raise exception 'FURSIVO profile username is invalid';
  end if;

  if v_country !~ '^[A-Z]{2}$' then
    raise exception 'FURSIVO country code is invalid';
  end if;

  if left(v_phone, 1) <> '+' or substr(v_phone, 2) !~ '^[1-9][0-9]{6,14}$' then
    raise exception 'FURSIVO phone number is invalid';
  end if;

  if v_language not in ('en', 'sw', 'fr') then
    raise exception 'FURSIVO language is invalid';
  end if;

  if coalesce(metadata ->> 'terms_accepted', 'false') <> 'true'
     or coalesce(metadata ->> 'privacy_acknowledged', 'false') <> 'true'
     or v_terms_version = ''
     or v_privacy_version = '' then
    raise exception 'FURSIVO legal acknowledgement is required';
  end if;

  insert into public.profiles (
    id, username, country_code, phone_e164, preferred_language
  ) values (
    new.id, v_username, v_country, v_phone, v_language
  );

  insert into public.legal_consents (
    user_id, terms_version, privacy_notice_version, locale,
    terms_accepted_at, privacy_acknowledged_at
  ) values (
    new.id, v_terms_version, v_privacy_version, v_language, now(), now()
  );

  return new;
end;
$$;

revoke all on function app_private.handle_new_fursivo_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_fursivo on auth.users;
create trigger on_auth_user_created_fursivo
  after insert on auth.users
  for each row execute function app_private.handle_new_fursivo_user();

comment on table public.profiles is
  'FURSIVO user profile. Passwords and authentication secrets belong only in Supabase Auth.';
comment on table public.legal_consents is
  'Append-only record of terms acceptance and privacy notice acknowledgement captured at FURSIVO registration.';
