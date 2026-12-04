-- FixMyCampus AI - Supabase Database Schema & RLS Policies
-- Run this in your Supabase Dashboard -> SQL Editor

-- 1. Profiles table (linked to Supabase Auth users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text unique not null,
  institution text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

-- 2. Automatically create a profile row when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, institution, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'institution', ''),
    'student'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3. Campus Issues table
create table if not exists public.issues (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  category text not null default 'Other'
    check (category in ('Electrical', 'Plumbing', 'Internet & Wi-Fi', 'Sanitation', 'Safety', 'Infrastructure', 'Other')),
  location text not null,
  image_url text,
  priority text not null default 'Medium'
    check (priority in ('Low', 'Medium', 'High', 'Critical')),
  status text not null default 'Pending'
    check (status in ('Pending', 'In Progress', 'Resolved')),
  ai_department text,
  ai_summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-update updated_at timestamp
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists issues_set_updated_at on public.issues;
create trigger issues_set_updated_at
  before update on public.issues
  for each row execute procedure public.set_updated_at();

-- 4. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.issues enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Profiles policies
create policy "Users can view own profile or admins view all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Issues policies
create policy "Users can view own issues or admins view all"
  on public.issues for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Authenticated users can create own issues"
  on public.issues for insert
  with check (auth.uid() = user_id);

create policy "Admins can update any issue"
  on public.issues for update
  using (public.is_admin());

create policy "Users can delete own pending issues or admins any"
  on public.issues for delete
  using (auth.uid() = user_id or public.is_admin());

-- 5. Storage bucket for issue photos
insert into storage.buckets (id, name, public)
values ('issue-images', 'issue-images', true)
on conflict (id) do nothing;

create policy "Public read access for issue images"
  on storage.objects for select
  using (bucket_id = 'issue-images');

create policy "Authenticated users can upload issue images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'issue-images');
