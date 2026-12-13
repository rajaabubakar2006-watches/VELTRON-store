# VELTRON admin fixes in this package

- Live financial totals exclude `is_demo = true` orders and expenses.
- Reports now include six-month delivered-revenue and expense charts plus live order-status counts.
- Legacy order item JSON is normalized across common key names and nested formats.
- Order primary keys are treated as UUID strings in TypeScript.
- Product purchase costs are incorporated into recorded cost calculations; the dashboard warns when costs are missing.
- The included SQL entrypoints use the UUID-compatible migration and contain no `orders_id_seq` reference.

Keep `.env.local` private and copy it from your existing working project into this folder after extraction.
