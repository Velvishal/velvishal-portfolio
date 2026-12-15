-- Run this SQL in your Supabase Dashboard -> SQL Editor to initialize tables, RLS, and storage.

-- 1. Projects Table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  title text not null,
  date text,
  category text default 'IoT & Hardware',
  badge text,
  domain text,
  summary text,
  problem text,
  solution text,
  impact text,
  tech_stack jsonb not null default '[]'::jsonb,
  github_repo text,
  default_branch text not null default 'main',
  files jsonb not null default '[]'::jsonb,
  image text,
  image_url text,
  images text[] not null default '{}'::text[],
  video_url text,
  patent_number text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.projects add column if not exists image text;
alter table public.projects add column if not exists image_url text;
alter table public.projects add column if not exists images text[] not null default '{}'::text[];
alter table public.projects add column if not exists video_url text;
alter table public.projects add column if not exists patent_number text;

-- 2. Conferences Table
create table if not exists public.conferences (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  conference text not null,
  date text,
  venue text,
  paper_title text,
  project_tag text,
  scope text not null default 'International',
  is_best_paper boolean not null default false,
  certificate_id text,
  certificate_image text,
  certificate_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.conferences add column if not exists certificate_url text;

-- 3. Internships Table
create table if not exists public.internships (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  role text not null,
  period text,
  organization text not null,
  meta jsonb not null default '[]'::jsonb,
  summary text,
  certificate_id text,
  certificate_image text,
  certificate_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.internships add column if not exists certificate_url text;

-- 4. Site Settings Table (Resume PDF URL, Patent Image URL, Seed Flag)
create table if not exists public.site_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);

-- 5. Skills Table
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  category text not null default 'HARDWARE',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.projects enable row level security;
alter table public.conferences enable row level security;
alter table public.internships enable row level security;
alter table public.site_settings enable row level security;
alter table public.skills enable row level security;

-- Public Read Policies
drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects for select using (true);

drop policy if exists "Public read conferences" on public.conferences;
create policy "Public read conferences" on public.conferences for select using (true);

drop policy if exists "Public read internships" on public.internships;
create policy "Public read internships" on public.internships for select using (true);

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select using (true);

drop policy if exists "Public read skills" on public.skills;
create policy "Public read skills" on public.skills for select using (true);

-- Authenticated Admin Write Policies
drop policy if exists "Auth manage projects" on public.projects;
create policy "Auth manage projects" on public.projects
  for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage conferences" on public.conferences;
create policy "Auth manage conferences" on public.conferences
  for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage internships" on public.internships;
create policy "Auth manage internships" on public.internships
  for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage site_settings" on public.site_settings;
create policy "Auth manage site_settings" on public.site_settings
  for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage skills" on public.skills;
create policy "Auth manage skills" on public.skills
  for all to authenticated using (true) with check (true);

-- Storage Bucket for Certificates, Resume PDF, and Patent Document
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public read portfolio-assets" on storage.objects;
create policy "Public read portfolio-assets" on storage.objects
  for select using (bucket_id = 'portfolio-assets');

drop policy if exists "Auth write portfolio-assets" on storage.objects;
create policy "Auth write portfolio-assets" on storage.objects
  for insert to authenticated with check (bucket_id = 'portfolio-assets');

drop policy if exists "Auth update portfolio-assets" on storage.objects;
create policy "Auth update portfolio-assets" on storage.objects
  for update to authenticated using (bucket_id = 'portfolio-assets') with check (bucket_id = 'portfolio-assets');

drop policy if exists "Auth delete portfolio-assets" on storage.objects;
create policy "Auth delete portfolio-assets" on storage.objects
  for delete to authenticated using (bucket_id = 'portfolio-assets');
