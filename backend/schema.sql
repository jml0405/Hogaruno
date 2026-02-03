-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES (Extends Supabase Auth)
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  avatar_url text,
  role text check (role in ('admin', 'owner', 'resident')) default 'resident',
  building_id uuid, -- References buildings(id)
  unit_id uuid, -- References units(id)
  status text check (status in ('pending', 'active', 'rejected')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS: Profiles are viewable by everyone in the same building (or self)
alter table public.profiles enable row level security;

-- 2. BUILDINGS
create table public.buildings (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  address text,
  code text unique not null, -- Access Code (e.g. LOS-ALAMOS-2024)
  image_url text,
  admin_id uuid references public.profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.buildings enable row level security;

-- Add foreign key back to profiles (circular dependency handled by creating table first)
alter table public.profiles add constraint fk_building foreign key (building_id) references public.buildings(id);

-- 3. UNITS
create table public.units (
  id uuid default uuid_generate_v4() primary key,
  building_id uuid references public.buildings(id) not null,
  number text not null, -- "402", "A-101"
  floor text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(building_id, number)
);

alter table public.units enable row level security;

-- Add foreign key back to profiles
alter table public.profiles add constraint fk_unit foreign key (unit_id) references public.units(id);

-- 4. AREAS (Common Areas)
create table public.areas (
  id uuid default uuid_generate_v4() primary key,
  building_id uuid references public.buildings(id) not null,
  name text not null,
  description text,
  capacity int,
  image_url text,
  requires_approval boolean default false,
  status text check (status in ('active', 'maintenance', 'closed')) default 'active',
  open_time time,
  close_time time,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.areas enable row level security;

-- 5. RESERVATIONS
create table public.reservations (
  id uuid default uuid_generate_v4() primary key,
  area_id uuid references public.areas(id) not null,
  user_id uuid references public.profiles(id) not null,
  date date not null,
  start_time time not null,
  end_time time not null,
  status text check (status in ('pending', 'approved', 'rejected', 'cancelled')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.reservations enable row level security;

-- 6. NOTICES
create table public.notices (
  id uuid default uuid_generate_v4() primary key,
  building_id uuid references public.buildings(id) not null,
  title text not null,
  content text not null,
  type text check (type in ('info', 'alert', 'maintenance')) default 'info',
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.notices enable row level security;

-- 7. EXPENSES (Gastos Comunes)
create table public.expenses (
  id uuid default uuid_generate_v4() primary key,
  unit_id uuid references public.units(id) not null,
  period date not null, -- e.g. 2024-02-01
  amount decimal(10,2) not null,
  due_date date not null,
  status text check (status in ('pending', 'paid', 'overdue')) default 'pending',
  receipt_url text, -- uploaded receipt
  paid_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.expenses enable row level security;

-- TRIGGER: Create Profile on Signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id, 
    new.email, 
    new.raw_user_meta_data->>'full_name', 
    coalesce(new.raw_user_meta_data->>'role', 'resident')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- STORAGE BUCKETS (Script to be run in SQL Editor)
-- insert into storage.buckets (id, name) values ('avatars', 'avatars');
-- insert into storage.buckets (id, name) values ('receipts', 'receipts');
-- insert into storage.buckets (id, name) values ('areas', 'areas');
