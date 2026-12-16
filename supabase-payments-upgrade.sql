-- Run this ONLY if you already ran supabase-setup.sql before (adds payment tracking).
alter table public.bookings add column if not exists agreed_total numeric check (agreed_total >= 0);
alter table public.bookings add column if not exists amount_paid  numeric not null default 0 check (amount_paid >= 0);

-- Visitors may add a booking, but can never set payment fields themselves.
drop policy if exists "visitors can create bookings" on public.bookings;
create policy "visitors can create bookings"
  on public.bookings for insert to anon
  with check (status = 'new' and amount_paid = 0 and agreed_total is null);

notify pgrst, 'reload schema';
