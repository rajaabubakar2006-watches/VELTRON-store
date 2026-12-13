# VELTRON Admin Dashboard — verified project update

This package keeps the existing VELTRON storefront and its black-and-gold visual identity. It updates the admin interface and includes the UUID-compatible Supabase migration.

## Important: protect your current setup

1. Back up your working `VELTRON-Final-Project` folder.
2. Extract this ZIP into a **new folder**.
3. Copy your existing `.env.local` into the new project root. Do not upload or share that file.
4. Do not overwrite your working project until you have tested this copy locally.

## Database migration

The current Supabase project has a UUID primary key on `public.orders`, using `gen_random_uuid()`. The included `supabase/dashboard-migration.sql` is written for that structure.

- It does not refer to `orders_id_seq`.
- It preserves existing order rows.
- It creates/updates the admin profile, expenses and manual product inventory tables.
- It adds constrained public checkout INSERT access and admin-only read/update/manage policies.
- Demo orders and expenses are visibly marked and seeded idempotently.

The migration is designed to be re-runnable, but take a Supabase backup before applying schema changes to a production database. Run the complete file in Supabase SQL Editor as the `postgres` role. Do not disable RLS and do not put a service-role key in `.env.local`.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the storefront and `http://localhost:3000/admin` for admin.

## Admin dashboard changes in this update

- Live revenue, live expenses and pending value exclude demo records.
- Six-month live delivered-revenue and live-expense trend charts appear on Overview and Reports.
- Reports show live order status counts and separate demo record counts.
- Purchase costs entered on Products are used to calculate recorded cost of goods for delivered live orders.
- The dashboard warns when delivered items are missing purchase costs; net after recorded costs is not represented as final profit while costs are incomplete.
- Order IDs are typed as UUID strings.
- Order item rendering handles common legacy JSON shapes and avoids displaying `undefined × undefined`.
- Demo orders/expenses remain visible with DEMO labels and are excluded from live financial totals.

## Before launch

- Enter purchase cost for every watch.
- Remove or retain demo records intentionally; they are always excluded from live totals.
- Test a real checkout end-to-end: database save, WhatsApp handoff, admin order status update.
- Test mobile layout and production environment variables on Vercel.
- Confirm your production domain and Supabase redirect URLs before launch.

This ZIP has not been connected to your private Supabase credentials or deployed. Verify locally and on your own Supabase project before treating it as production-ready.
