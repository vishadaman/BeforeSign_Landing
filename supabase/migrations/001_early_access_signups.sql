-- Run this once in the Supabase SQL Editor for the BeforeSign project:
-- https://supabase.com/dashboard/project/npkeicahextpwxxausuu/sql/new

create table if not exists public.early_access_signups (
  id bigint generated always as identity primary key,
  email text not null unique,
  source text,
  created_at timestamptz not null default now()
);

alter table public.early_access_signups enable row level security;

-- The app only ever inserts (using the anon/publishable key). No select,
-- update, or delete policy is granted, so signups can't be read back or
-- enumerated from the client — view them in the Table Editor / SQL Editor.
create policy "Allow public inserts" on public.early_access_signups
  for insert
  to anon
  with check (true);
