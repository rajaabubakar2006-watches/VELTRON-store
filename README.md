# VELTRON — Watch Storefront

Luxury black-and-gold responsive watch catalogue built with Next.js App Router, React and TypeScript.

## Included
- 12 product listings with individual product pages and image galleries.
- Four still images and one supplied video per watch.
- Product-level Add to Bag and WhatsApp enquiry actions.
- Persistent browser cart shared between product pages and the homepage.
- Quantity controls, cart totals and Cash on Delivery checkout details.
- WhatsApp order handoff using the VELTRON contact number configured in the source.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open `VELTRON-Final-Project` in VS Code.
3. In the VS Code terminal run:

   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:3000.

For a production build run `npm run build` and then `npm start`.

## Important setup notes
- Cart contents are stored in the visitor's browser (`localStorage`). This starter does not write orders to a server database.
- Checkout opens WhatsApp with the order summary and delivery details. The customer must press Send in WhatsApp to submit the order.
- The WhatsApp destination is `923122233663`. Change it in `components/Storefront.tsx` and `app/product/[slug]/page.tsx` if the business number changes.
- Two prices are PKR 80,000 and PKR 65,000; the remaining ten are below PKR 30,000, as requested.
- Product labels and descriptions are based on visible footage. Exact model references and technical specifications are not asserted unless verified by the seller.
- Supabase schema is included as an optional foundation; database credentials and server-side order persistence are not configured.

## Price catalogue
Edit `lib/products.ts` to change names, descriptions, images, video paths or prices. All displayed prices, bag totals and WhatsApp summaries read from this catalogue.
