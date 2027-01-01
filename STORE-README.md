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
- `FREE_SHIPPING_THRESHOLD_CENTS` — free shipping over this subtotal (default 7500 = $75). Local Colorado Springs pickup is free.
- `SHIPPING_CAP_CENTS` — cap on the calculated Priority rate. Default 1995
  ($19.95, Joe Dec 31, 2026) when unset. Set a different cent amount to
  change it, or `0` / `off` / `none` to disable the cap (straight exact rate).
- `SHIPPING_FALLBACK_CENTS` — flat rate when the customer ZIP is missing/invalid (default 1495 = $14.95).

## Before go-live
1. Shipping confirmed Dec 31, 2026: USPS Priority Mail exact commercial
   (online-label) rate by weight/zone, customer pays, capped at $19.95
   (Joe, Dec 31, 2026; Joe covers any label cost above the cap), free over $75, no
   processing fee, free local pickup. Cart page asks for ZIP and shows the
   exact rate (`/api/shipping-estimate`); checkout recomputes server-side.
   Missing/invalid ZIP falls back to $14.95 flat. Light orders (<=2 lb of
   herbs/teas/bundles) are capped at the Padded Flat Rate Envelope price
   ($12.84) — Joe must actually use that envelope for those orders.
   Rates: USPS Notice 123 effective Oct 4, 2026 (holiday prices through
   Jan 17, 2027), verified Dec 31, 2026 — UPDATE `src/lib/shipping.ts`
   when USPS prices change (next change Jan 17, 2027) or customers will be
   charged stale rates. Zone is estimated from the destination ZIP area;
   dimensional weight (boxes over 1 cu ft) is NOT included — keep boxes
   compact or the label can cost more than charged. Commercial rates assume
   labels bought online (e.g. Pirate Ship); Post Office counter (retail)
   prices are higher and would undercharge.
   Weights (`shipping_weight_lb` per product): herbs/teas/bundles 1 lb
   packed (Joe, Dec 31, 2026); salts 4 lb assumed (Joe said 3-5 lb: Black
   Hawaiian, Dead Sea Mineral, Himalayan Pink, Sea Salt); estimates for Joe
   to correct: Glass Pillar Ritual Candles 2 lb, Cherry Blossom Sugar Scrub
   2 lb, Scented bath Soaks 3 lb, all 7 Magnesium Deodorant Sprays 1 lb,
   Micellar Water / Rose Water Hydrosol / Oil of Oregano / Breathe Again
   Essential Oil 1 lb. Shopify had no structured shipping weights.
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
