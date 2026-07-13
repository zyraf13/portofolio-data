create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  image_url text,
  tech_stack text[] default '{}',
  features text[] default '{}',
  github_url text,
  demo_url text,
  category text,
  order_index int default 0,
  created_at timestamp with time zone default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text,
  year text,
  file_url text,
  credential_url text,
  order_index int default 0,
  created_at timestamp with time zone default now()
);

create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  period text,
  location text,
  description text,
  responsibilities text[] default '{}',
  order_index int default 0,
  created_at timestamp with time zone default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamp with time zone default now()
);

alter table public.projects enable row level security;
alter table public.certificates enable row level security;
alter table public.experience enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Allow public read projects" on public.projects;
drop policy if exists "Allow public read certificates" on public.certificates;
drop policy if exists "Allow public read experience" on public.experience;
drop policy if exists "Allow public insert contact messages" on public.contact_messages;

create policy "Allow public read projects"
on public.projects
for select
to anon
using (true);

create policy "Allow public read certificates"
on public.certificates
for select
to anon
using (true);

create policy "Allow public read experience"
on public.experience
for select
to anon
using (true);

create policy "Allow public insert contact messages"
on public.contact_messages
for insert
to anon
with check (true);