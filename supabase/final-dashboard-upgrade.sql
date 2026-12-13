-- VELTRON final dashboard upgrade (additive + rerunnable)
-- Run once in Supabase SQL Editor as postgres. Does not delete existing orders or expenses.
begin;

alter table public.orders
  add column if not exists payment_status text not null default 'unpaid',
  add column if not exists payment_method text not null default 'Cash on Delivery',
  add column if not exists paid_at timestamptz,
  add column if not exists returned_at timestamptz,
  add column if not exists return_amount numeric(12,2) not null default 0,
  add column if not exists sale_note text;

alter table public.orders drop constraint if exists orders_payment_status_check;
alter table public.orders add constraint orders_payment_status_check
  check (payment_status in ('unpaid','paid','partially_paid','refunded'));
alter table public.orders drop constraint if exists orders_return_amount_check;
alter table public.orders add constraint orders_return_amount_check
  check (return_amount >= 0);

alter table public.expenses
  add column if not exists receipt_path text,
  add column if not exists notes text;

alter table public.product_inventory
  add column if not exists stock_quantity integer default null,
  add column if not exists low_stock_threshold integer not null default 2;
alter table public.product_inventory alter column stock_quantity drop not null;
alter table public.product_inventory alter column stock_quantity drop default;
alter table public.product_inventory drop constraint if exists product_inventory_stock_quantity_check;
alter table public.product_inventory add constraint product_inventory_stock_quantity_check check (stock_quantity >= 0);
alter table public.product_inventory drop constraint if exists product_inventory_low_stock_threshold_check;
alter table public.product_inventory add constraint product_inventory_low_stock_threshold_check check (low_stock_threshold >= 0);

-- Existing sample/live rows retain their existing status and values.
-- Historical demo orders remain explicitly marked as demo.

-- Private receipts bucket. Files are only accessible to signed-in VELTRON admins.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('veltron-expense-receipts', 'veltron-expense-receipts', false, 10485760,
        array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public = false, file_size_limit = 10485760,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','application/pdf'];

drop policy if exists "VELTRON admins upload expense receipts" on storage.objects;
create policy "VELTRON admins upload expense receipts" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'veltron-expense-receipts'
  and exists (select 1 from public.admin_profiles p where p.user_id = auth.uid() and p.role = 'admin')
);

drop policy if exists "VELTRON admins read expense receipts" on storage.objects;
create policy "VELTRON admins read expense receipts" on storage.objects
for select to authenticated
using (
  bucket_id = 'veltron-expense-receipts'
  and exists (select 1 from public.admin_profiles p where p.user_id = auth.uid() and p.role = 'admin')
);

drop policy if exists "VELTRON admins delete expense receipts" on storage.objects;
create policy "VELTRON admins delete expense receipts" on storage.objects
for delete to authenticated
using (
  bucket_id = 'veltron-expense-receipts'
  and exists (select 1 from public.admin_profiles p where p.user_id = auth.uid() and p.role = 'admin')
);

-- Ensure authenticated admins can maintain the newly added fields through existing table policies.
grant select, insert, update, delete on public.expenses to authenticated;
grant select, insert, update, delete on public.product_inventory to authenticated;
grant select, update on public.orders to authenticated;

notify pgrst, 'reload schema';
commit;
