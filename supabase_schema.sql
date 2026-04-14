-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create Profiles table (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  avatar_url text,
  role text default 'user' check (role in ('admin', 'user')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on profiles
alter table public.profiles enable row level security;

-- Create Projects table
create table public.projects (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  client text,
  description text,
  tags text[],
  metrics text[],
  image_url text,
  user_id uuid references public.profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on projects
alter table public.projects enable row level security;

-- Create Posts table (Blog)
create table public.posts (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  category text,
  author_name text,
  read_time text,
  image_url text,
  published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on posts
alter table public.posts enable row level security;

-- POLICIES

-- Profiles: Everyone can read, User can update own
create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on public.profiles for update
  using ( auth.uid() = id );

-- Projects: Everyone can read, Admins can insert/update/delete
create policy "Projects are viewable by everyone."
  on public.projects for select
  using ( true );

create policy "Admins can insert projects."
  on public.projects for insert
  with check ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

create policy "Admins can update projects."
  on public.projects for update
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

create policy "Admins can delete projects."
  on public.projects for delete
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

-- Posts: Everyone can read published, Admins can do everything
create policy "Published posts are viewable by everyone."
  on public.posts for select
  using ( published = true or exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

create policy "Admins can insert posts."
  on public.posts for insert
  with check ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

create policy "Admins can update posts."
  on public.posts for update
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

-- Create Contact Submissions table
create table public.contact_submissions (
  id uuid default uuid_generate_v4() primary key,
  first_name text not null,
  last_name text,
  email text not null,
  message text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on contact_submissions
alter table public.contact_submissions enable row level security;

-- Anyone can insert a contact submission (public form)
create policy "Anyone can submit contact form."
  on public.contact_submissions for insert
  with check ( true );

-- Only admins can read contact submissions
create policy "Admins can view contact submissions."
  on public.contact_submissions for select
  using ( exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' ) );

-- TRIGGER for new user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', 'user');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
