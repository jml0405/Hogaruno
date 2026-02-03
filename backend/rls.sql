-- RLS Policies for Hogaruno (Safe to re-run)

-- 1. PROFILES
drop policy if exists "Profiles visible by building members" on public.profiles;
create policy "Profiles visible by building members"
on public.profiles for select
using (
  auth.uid() = id
  or 
  building_id in (
    select building_id from public.profiles where id = auth.uid()
  )
);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
on public.profiles for update
using ( auth.uid() = id );

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
on public.profiles for insert
with check ( auth.uid() = id );


-- 2. BUILDINGS
drop policy if exists "Buildings are viewable by everyone" on public.buildings;
create policy "Buildings are viewable by everyone"
on public.buildings for select
using ( true );

drop policy if exists "Admins can update building" on public.buildings;
create policy "Admins can update building"
on public.buildings for update
using ( id in (select building_id from public.profiles where id = auth.uid() and role = 'admin') );

drop policy if exists "Users can create buildings" on public.buildings;
create policy "Users can create buildings"
on public.buildings for insert
with check ( auth.role() = 'authenticated' );


-- 3. UNITS
drop policy if exists "Units viewable by building members" on public.units;
create policy "Units viewable by building members"
on public.units for select
using (
  building_id in (
    select building_id from public.profiles where id = auth.uid()
  )
);


-- 4. AREAS (Common Areas)
drop policy if exists "Areas viewable by building members" on public.areas;
create policy "Areas viewable by building members"
on public.areas for select
using (
  building_id in (
    select building_id from public.profiles where id = auth.uid()
  )
);

drop policy if exists "Admins can manage areas" on public.areas;
create policy "Admins can manage areas"
on public.areas for all
using (
  building_id in (
    select building_id from public.profiles where id = auth.uid() and role = 'admin'
  )
);


-- 5. NOTICES
drop policy if exists "Notices viewable by building members" on public.notices;
create policy "Notices viewable by building members"
on public.notices for select
using (
  building_id in (
    select building_id from public.profiles where id = auth.uid()
  )
);

drop policy if exists "Admins can manage notices" on public.notices;
create policy "Admins can manage notices"
on public.notices for all
using (
  building_id in (
    select building_id from public.profiles where id = auth.uid() and role = 'admin'
  )
);


-- 6. RESERVATIONS
drop policy if exists "Reservations viewable by building members" on public.reservations;
create policy "Reservations viewable by building members"
on public.reservations for select
using (
  area_id in (
    select id from public.areas where building_id in (
        select building_id from public.profiles where id = auth.uid()
    )
  )
);

drop policy if exists "Members can create reservations" on public.reservations;
create policy "Members can create reservations"
on public.reservations for insert
with check (
  auth.uid() = user_id
  and
  area_id in (
    select id from public.areas where building_id in (
        select building_id from public.profiles where id = auth.uid()
    )
  )
);

drop policy if exists "Users can update own reservations" on public.reservations;
create policy "Users can update own reservations"
on public.reservations for update
using ( auth.uid() = user_id );


-- 7. EXPENSES
drop policy if exists "View own expenses" on public.expenses;
create policy "View own expenses"
on public.expenses for select
using (
  unit_id in (
    select unit_id from public.profiles where id = auth.uid()
  )
  or
  unit_id in (
      select id from public.units where building_id in (
          select building_id from public.profiles where id = auth.uid() and role = 'admin'
      )
  )
);

drop policy if exists "Admins can manage expenses" on public.expenses;
create policy "Admins can manage expenses"
on public.expenses for all
using (
  unit_id in (
      select id from public.units where building_id in (
          select building_id from public.profiles where id = auth.uid() and role = 'admin'
      )
  )
);
