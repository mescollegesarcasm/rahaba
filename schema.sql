-- RAHABA initial schema. Review and apply in a Supabase project.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  education_level text,
  preferred_language text default 'en',
  role text not null default 'student' check (role in ('student','moderator','admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  subject text not null,
  education_level text,
  chapter text,
  description text,
  storage_path text not null,
  file_type text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create table if not exists public.study_tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  due_at timestamptz,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references auth.users(id) on delete set null,
  target_type text not null,
  target_id uuid not null,
  reason text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.notes enable row level security;
alter table public.study_tasks enable row level security;
alter table public.reports enable row level security;
create policy "Profiles readable by signed-in users" on public.profiles for select to authenticated using (true);
create policy "Users update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Approved notes public, own notes visible" on public.notes for select using (status = 'approved' or auth.uid() = owner_id);
create policy "Students submit own notes" on public.notes for insert to authenticated with check (auth.uid() = owner_id and status = 'pending');
create policy "Owners can edit pending notes" on public.notes for update to authenticated using (auth.uid() = owner_id and status = 'pending') with check (auth.uid() = owner_id and status = 'pending');
create policy "Owners manage own tasks" on public.study_tasks for all to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "Signed-in users create reports" on public.reports for insert to authenticated with check (auth.uid() = reporter_id);
-- IMPORTANT: Add carefully reviewed moderator/admin policies before enabling moderation actions.
-- Create a private Supabase Storage bucket named "notes"; restrict uploads to authenticated users.
