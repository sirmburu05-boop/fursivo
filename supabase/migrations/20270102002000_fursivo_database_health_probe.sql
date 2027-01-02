-- Minimal public connectivity probe for the FURSIVO Preview application.
-- Returns no project data and grants no access to application tables.

create or replace function public.fursivo_database_health()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select true;
$$;

revoke all on function public.fursivo_database_health() from public;
grant execute on function public.fursivo_database_health() to anon, authenticated;

comment on function public.fursivo_database_health() is
  'Returns true only; used by the FURSIVO server-side health endpoint to verify PostgREST/database connectivity.';
