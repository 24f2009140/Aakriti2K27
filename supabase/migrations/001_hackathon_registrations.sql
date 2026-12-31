-- =============================================================================
-- AAKRITI 2K27 — Hackathon Registration Schema & RLS Policies
-- Target: Supabase PostgreSQL
-- Run in Supabase Dashboard -> SQL Editor (or via Supabase CLI migrations).
-- =============================================================================

create extension if not exists pgcrypto;

create table if not exists public.hackathon_registrations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  certificate_name text not null check (char_length(trim(certificate_name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 254),
  college text not null check (char_length(trim(college)) between 2 and 160),
  department text not null check (char_length(trim(department)) between 2 and 120),
  academic_year text not null check (char_length(trim(academic_year)) between 2 and 40),
  registration_code text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),

  constraint hackathon_registrations_user_id_unique unique (user_id),
  constraint hackathon_registrations_code_unique unique (registration_code)
);

-- Enforce case-insensitive uniqueness on email addresses
create unique index if not exists hackathon_registrations_email_lower_idx
  on public.hackathon_registrations (lower(email));

-- Normalize email & generate a guaranteed unique registration code atomically
create or replace function public.handle_hackathon_registration_before_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  candidate text;
  jwt_email text;
begin
  -- Always bind the row to the authenticated caller and their verified JWT email
  jwt_email := lower(trim(coalesce(auth.jwt() ->> 'email', '')));
  if jwt_email = '' then
    raise exception 'Verified Google email claim is required to register.';
  end if;

  new.user_id := auth.uid();
  new.email := jwt_email;
  new.certificate_name := trim(new.certificate_name);
  new.college := trim(new.college);
  new.department := trim(new.department);
  new.academic_year := trim(new.academic_year);

  -- Generate unique code: AK27-HACK-XXXXXX (uppercase hex, collision-safe loop)
  loop
    candidate := 'AK27-HACK-' || upper(encode(gen_random_bytes(3), 'hex'));
    exit when not exists (
      select 1
      from public.hackathon_registrations
      where registration_code = candidate
    );
  end loop;

  new.registration_code := candidate;
  new.created_at := timezone('utc', now());
  new.updated_at := timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_hackathon_registration_before_insert
  on public.hackathon_registrations;

create trigger trg_hackathon_registration_before_insert
  before insert on public.hackathon_registrations
  for each row
  execute function public.handle_hackathon_registration_before_insert();

-- Keep updated_at current on updates
create or replace function public.handle_hackathon_registration_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_hackathon_registration_updated_at
  on public.hackathon_registrations;

create trigger trg_hackathon_registration_updated_at
  before update on public.hackathon_registrations
  for each row
  execute function public.handle_hackathon_registration_updated_at();

-- =============================================================================
-- Row Level Security (RLS)
-- =============================================================================
alter table public.hackathon_registrations enable row level security;

-- Authenticated users can view ONLY their own registration
drop policy if exists "Users can read own hackathon registration"
  on public.hackathon_registrations;

create policy "Users can read own hackathon registration"
  on public.hackathon_registrations
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Authenticated users can insert ONLY their own registration with their JWT email
drop policy if exists "Users can insert own hackathon registration"
  on public.hackathon_registrations;

create policy "Users can insert own hackathon registration"
  on public.hackathon_registrations
  for insert
  to authenticated
  with check (
    auth.uid() = user_id
    and lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    and coalesce((auth.jwt() ->> 'email_verified')::boolean, false) = true
  );

-- Note: No UPDATE or DELETE policies are granted to end users by default.
-- Participants cannot modify another participant's registration.
-- Admins manage corrections via Supabase Dashboard or a future server-side role.
