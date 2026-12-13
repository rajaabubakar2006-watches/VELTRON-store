# VELTRON Storefront + Admin

This project preserves the 12-watch Next.js storefront and adds the first Supabase-connected admin foundation.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` to your Supabase project URL (the base URL, without `/rest/v1`).
4. Set `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the Supabase publishable key (or legacy anon key).
5. In Supabase SQL Editor, run `supabase/schema.sql`.
6. In Supabase Authentication > Users, create/invite the authorised admin account `rajaabubakar2006@gmail.com` after running the SQL migration. If the account already exists, the migration backfills its admin profile.
7. In Authentication > URL Configuration, add your local and production app URLs to the allowed redirect URLs.
8. Run `npm run dev` and open `/admin`.

The admin uses email magic links and does not provide public sign-up. The database trigger grants the admin profile only to the allowlisted email. Keep the Supabase service-role key and database password out of `.env.local` for this project; neither is needed by this client-RLS implementation.

## Included

- Existing 12-product storefront, product pages, media, cart and WhatsApp checkout.
- Server-side checkout validation using the trusted product catalogue and a Supabase insert.
- Admin sign-in, order listing/status updates, expense entry, product availability toggles, and basic financial summaries.
- Sample historical orders and expenses marked `is_demo = true`.
- Manual availability management (no automatic stock deduction).

## Important operational notes

- A website order is saved as `pending`; this does not prove the customer pressed Send in WhatsApp. WhatsApp confirmation is a separate step.
- The public checkout database policy permits INSERT only. Public users cannot read or update orders.
- Admin reads and mutations are protected by Row Level Security and the allowlisted admin profile.
- Demo records are clearly marked. Remove demo rows before real reporting: `delete from public.orders where is_demo = true; delete from public.expenses where is_demo = true;`
- Financial summaries currently subtract recorded expenses from delivered revenue. They do not calculate true gross margin until product cost allocation and payment reconciliation are implemented.
- Product availability is stored in `product_inventory`; checkout rejects watches marked unavailable.

## Verification status

This ZIP is a code handoff. The Supabase SQL migration must be run in your project, the admin user must exist in Supabase Auth, and the app must be tested against your live project before production use. A dependency installation/build could not be completed in this environment because package installation timed out.
