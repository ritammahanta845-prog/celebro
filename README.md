# CELEBRO — event services marketplace

A premium Next.js starter for an Assam-first event marketplace. The homepage is animated and responsive; the Supabase schema establishes persistent marketplace entities and row-level security policies.

## Run locally
1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and add Supabase project URL + anon key.
4. Run `npm run dev` and open http://localhost:3000.

## Deploy free (Vercel + Supabase)
1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Create a GitHub repository and push this folder.
3. Import the repository at https://vercel.com/new.
4. Add the environment variables from `.env.example` in Vercel Project Settings.
5. Deploy. Add the deployed URL to `NEXT_PUBLIC_SITE_URL` and redeploy.

## Important launch checklist
- This deliverable is a frontend + database schema starter, not a completed production marketplace. The visible vendor cards are explicitly sample content; search currently filters the sample set.
- Authentication screens, customer/vendor/admin dashboards, real booking APIs, secure vendor upload, notifications, admin workflows and production payment routes still need implementation and testing before accepting customers.
- Razorpay must be integrated server-side: create an order using `RAZORPAY_KEY_SECRET`, verify the payment signature on the server, and only then update booking payment state. Never expose the secret or trust a browser-supplied paid flag. No card data is stored by CELEBRO.
- Add an admin-only server authorization mechanism before vendor verification, refund, commission or moderation actions. Do not grant admin status from a client request.
- Configure Supabase Storage buckets and access policies for portfolio media; add email/SMS provider credentials for notifications.
- Replace placeholder contact details, images and all illustrative sample vendor content before launch. Obtain vendor consent and verify ratings before publishing claims.
- Review RLS policies with a security professional before production. Add rate limiting, audit logs, backups, privacy policy, terms, cancellation/refund rules and Indian tax/compliance review.

## Brand
CELEBRO — “Every Celebration, Perfectly Planned.” Palette: midnight navy, champagne gold, warm white.
