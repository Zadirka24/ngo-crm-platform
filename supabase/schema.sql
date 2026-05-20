create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  role text default 'volunteer' check (role in ('volunteer', 'admin', 'super_admin')),
  city text,
  bio text,
  avatar_url text,
  created_at timestamp default now()
);

create table organizations (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  created_at timestamp default now()
);

create table projects (
  id bigint generated always as identity primary key,
  organization_id bigint references organizations(id),
  title text not null,
  description text,
  status text default 'active' check (status in ('active', 'paused', 'completed')),
  created_at timestamp default now()
);

create table events (
  id bigint generated always as identity primary key,
  project_id bigint references projects(id),
  title text,
  description text,
  location text,
  event_date timestamp
);

create table applications (
  id bigint generated always as identity primary key,
  user_id uuid references profiles(id),
  event_id bigint references events(id),
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamp default now()
);

alter table profiles enable row level security;
alter table organizations enable row level security;
alter table projects enable row level security;
alter table events enable row level security;
alter table applications enable row level security;

create policy "Profiles are readable by authenticated users"
on profiles for select
to authenticated
using (true);

create policy "Users can update own profile"
on profiles for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Organizations are readable by authenticated users"
on organizations for select
to authenticated
using (true);

create policy "Projects are readable by authenticated users"
on projects for select
to authenticated
using (true);

create policy "Events are readable by authenticated users"
on events for select
to authenticated
using (true);

create policy "Users can read own applications"
on applications for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can create own applications"
on applications for insert
to authenticated
with check (auth.uid() = user_id);
