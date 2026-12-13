# VELTRON — Consolidated final dashboard package

This package combines the existing 12-watch storefront with the VELTRON admin dashboard. It retains the current black-and-gold visual direction and the existing Supabase authentication flow.

## Included dashboard requirements

- Overview: live delivered revenue, estimated profit, pending order value, total customers, live orders, today's sales, this-month and last-month sales, unpaid delivered sales, low-stock/sold-out alerts, returned orders, revenue/expense charts, recent orders.
- Customers: customer directory derived from live orders, phone, city, order count, delivered spend, last order.
- Orders: live and demo labels, normalized product names/quantities, order status (pending, confirmed, dispatched, delivered, cancelled, returned), payment status (unpaid, partially paid, paid, refunded), editable sale date, return handling.
- Products: all 12 existing watches, retail price/category, manual purchase cost, estimated unit margin, manually entered stock quantity, low-stock threshold, manual available/unavailable control. Stock is never auto-decremented.
- Expenses: category, date, amount, payment method, notes, optional private receipt upload (PDF/JPG/PNG/WebP), view receipt, delete expense.
- Reports: live-only financial snapshot, returns, COGS, estimated net profit and margin, unpaid/pending values, six-month revenue/expense/estimated-profit charts, order status breakdown, inventory summary.
- Settings: dark/light appearance, refresh, sign out, manual-inventory and order-flow information.
- Checkout: validates products and quantities server-side, recalculates prices from the catalogue, checks manual availability, saves order to Supabase, then opens WhatsApp for customer confirmation.
- Demo orders and expenses remain labelled DEMO and are excluded from live financial totals.

## Before replacing your working folder

1. Keep a backup of your current working project.
2. Extract this ZIP into a new folder.
3. Copy your existing `.env.local` into the extracted project root. Never upload or share that file.
4. Open the extracted project folder in VS Code.
5. Run `npm install`, then `npm run dev`.
6. Sign in using the existing authorised VELTRON admin email.

## Supabase SQL

You have already run the first dashboard migration and confirmed the four dashboard tables exist. For that existing database, run **only** `supabase/final-dashboard-upgrade.sql` in Supabase SQL Editor. It is additive and rerunnable; it does not delete orders or expenses. It adds payment/return tracking, manual stock counts, expense notes/receipt path, and the private receipt storage bucket/policies.

For a brand-new Supabase project, run `supabase/dashboard-migration.sql` first, then `supabase/final-dashboard-upgrade.sql`.

## Important financial definitions

- Delivered revenue includes live delivered orders less any recorded return amount.
- Pending value is shown separately and is not counted as completed revenue.
- Unpaid sales are delivered live orders whose payment status is not paid/refunded.
- Estimated profit = delivered revenue - entered purchase costs for delivered units - recorded live operating expenses.
- If a product purchase cost is missing, the dashboard explicitly warns that profit is incomplete. Taxes, payment fees, and unrecorded costs are not guessed.
- Demo records never enter live totals.

## Production launch checklist

- Set the same Supabase URL and publishable key as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel environment variables.
- In Supabase Authentication → URL Configuration, set the production site URL and allow the production `/admin` redirect URL.
- Verify the admin email is listed in `admin_profiles`.
- Verify the private `veltron-expense-receipts` bucket exists after running the upgrade SQL.
- Test one low-value live checkout, verify the order appears in admin, and confirm WhatsApp opens. Do not count an order as WhatsApp-confirmed until the customer actually sends the message.
- Enter real purchase costs and real stock counts before relying on profit/low-stock reporting.
- Test production domain, mobile layout, email sign-in and receipt upload before announcing launch.

## Verification status

The source and archive are assembled and checked for expected files. A full Next.js install/build could not be completed in this environment because dependency installation timed out. Therefore, run `npm install` and `npm run build` locally before production deployment; any build output should be resolved before launch.
