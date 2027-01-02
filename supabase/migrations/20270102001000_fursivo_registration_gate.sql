-- FURSIVO registration remains closed until an administrator enables it
-- after the legal policy versions and Preview environment are approved.
-- Apply only to the dedicated FURSIVO Supabase project.

create table if not exists app_private.registration_config (
  singleton boolean primary key default true check (singleton),
  registration_enabled boolean not null default false,
  terms_version text not null,
  privacy_notice_version text not null,
  updated_at timestamptz not null default now()
);

revoke all on table app_private.registration_config from public, anon, authenticated;

insert into app_private.registration_config (
  singleton, registration_enabled, terms_version, privacy_notice_version
) values (
  true, false, 'draft-v0.1-not-for-production', 'draft-v0.1-not-for-production'
)
on conflict (singleton) do nothing;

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
  v_enabled boolean;
  v_expected_terms text;
  v_expected_privacy text;
begin
  select registration_enabled, terms_version, privacy_notice_version
    into v_enabled, v_expected_terms, v_expected_privacy
    from app_private.registration_config
    where singleton = true;

  if not found or v_enabled is distinct from true then
    raise exception 'FURSIVO registration is currently closed';
  end if;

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
     or v_terms_version <> v_expected_terms
     or v_privacy_version <> v_expected_privacy then
    raise exception 'FURSIVO legal acknowledgement is invalid';
  end if;

  insert into public.profiles (id, username, country_code, phone_e164, preferred_language)
  values (new.id, v_username, v_country, v_phone, v_language);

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
