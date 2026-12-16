-- Agabus Fotoz bookings: run this once in Supabase -> SQL Editor

create table if not exists public.bookings (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  name             text not null check (char_length(name) between 1 and 120),
  phone            text not null check (char_length(phone) between 7 and 30),
  email            text check (char_length(email) <= 160),
  service          text not null check (char_length(service) <= 80),
  package          text check (char_length(package) <= 200),
  preferred_date   date,
  preferred_time   text check (char_length(preferred_time) <= 10),
  express          boolean not null default false,
  estimated_total  numeric,
  agreed_total     numeric check (agreed_total >= 0),
  amount_paid      numeric not null default 0 check (amount_paid >= 0),
  message          text check (char_length(message) <= 1000),
  status           text not null default 'new'
                   check (status in ('new','confirmed','completed','cancelled'))
);

create index if not exists bookings_created_idx on public.bookings (created_at desc);
create index if not exists bookings_date_idx    on public.bookings (preferred_date);

alter table public.bookings enable row level security;

-- Website visitors (anon) may ONLY add a new booking as "new". They cannot read anything.
drop policy if exists "visitors can create bookings" on public.bookings;
create policy "visitors can create bookings"
  on public.bookings for insert to anon
  with check (status = 'new' and amount_paid = 0 and agreed_total is null);

-- Only a logged-in owner can read, update or delete bookings.
drop policy if exists "owner can read"   on public.bookings;
drop policy if exists "owner can update" on public.bookings;
drop policy if exists "owner can delete" on public.bookings;
create policy "owner can read"   on public.bookings for select to authenticated using (true);
create policy "owner can update" on public.bookings for update to authenticated using (true) with check (true);
create policy "owner can delete" on public.bookings for delete to authenticated using (true);

-- AFTER running this:
--  1. Authentication -> Users -> "Add user" -> create YOUR email + password (this is your admin login).
--  2. Authentication -> Sign In / Providers -> turn OFF "Allow new users to sign up",
--     so nobody else can create an account and see your bookings.
