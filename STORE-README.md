# EVOKE store on evokewellness.net (preview branch)

Replaces Shopify's online storefront. Catalog snapshot imported from Shopify
Dec 31, 2026, trimmed same day per Joe: 105 products (`src/data/products.json`)
— Joe's own tracked apothecary line only. Removed 97 BooksCloud books and
20 Shopify-app products (supplements, mushroom drops/capsules, facial care,
bath soaps, body care — all untracked-inventory, sell-when-out app listings).
Shopify itself is untouched. Product images still load from Shopify's CDN — migrate them
before canceling Shopify.

## Required Vercel environment variables (Production + Preview)
- `STRIPE_SECRET_KEY` — from Stripe Dashboard > Developers > API keys.
  Use a test key (`sk_test_...`) on Preview, live key only on Production.
  Never commit this.
- `NEXT_PUBLIC_SITE_URL` — `https://evokewellness.net` (optional; defaults to request origin)

## Optional
- `STRIPE_TAX_ENABLED=true` — only after Stripe Tax is set up in the Stripe
  Dashboard (origin address + Colorado registration). Off by default.
- `SHIPPING_STANDARD_CENTS` — flat shipping rate in cents (placeholder default 795 = $7.95)
- `FREE_SHIPPING_THRESHOLD_CENTS` — free shipping over this subtotal (placeholder default 7500 = $75)

## Before go-live
1. Confirm shipping rate / free-shipping threshold.
2. Decide sales tax: enable Stripe Tax or confirm existing filing covers it.
3. Test a full checkout in Stripe test mode, then one small live order.
4. Order notifications: Stripe emails receipts; fulfillment currently relies on
   Stripe Dashboard payments + metadata (fulfillment, variant IDs). Add a
   webhook/email alert if volume grows.
5. Inventory is a snapshot — it does not decrement. Re-import or add stock
   tracking before relying on counts. Known mismatch: Cherry Blossom
   Magnesium Deodorant Spray shows 8 in Shopify vs 3 counted Dec 27.
6. 13 remaining product descriptions were replaced with neutral copy pending compliance
   review (clinical-claim terms). See branch commit / report for the list.
7. In-person POS: Stripe Tap to Pay works on iPhone/Android phones, not iPad.
   For the iPad, use a Stripe Terminal reader (Reader M2 / WisePad 3, ~$59)
   or payment links/QR codes.
