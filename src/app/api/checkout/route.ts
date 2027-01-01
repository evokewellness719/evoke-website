import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/products";
import { estimateShipping, isFlatRateEligible } from "@/lib/shipping";

export const runtime = "nodejs";

// Prices are always resolved server-side from the catalog; the browser only
// sends variant IDs and quantities, so a tampered cart cannot change prices.
const variantIndex = new Map(
  products.flatMap((p) => p.variants.map((v) => [v.id, { product: p, variant: v }] as const))
);

function encode(params: Record<string, string>, prefix = "", out = new URLSearchParams()) {
  for (const [key, value] of Object.entries(params)) out.set(prefix ? `${prefix}[${key}]` : key, value);
  return out;
}

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      { error: "Online checkout is not switched on yet. Please email evokewellness719@gmail.com to order." },
      { status: 503 }
    );
  }
  let body: { fulfillment?: string; zip?: string; items?: { variantId: string; qty: number }[] };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const fulfillment = body.fulfillment === "pickup" ? "pickup" : "shipping";
  const items = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  if (!items.length) return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });

  const origin = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin;
  const params: Record<string, string> = {
    mode: "payment",
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
    "metadata[fulfillment]": fulfillment,
    "metadata[source]": "evokewellness.net",
  };
  let subtotal = 0;
  let totalWeightLb = 0;
  let flatRateEligible = true;
  for (let i = 0; i < items.length; i++) {
    const qty = Math.floor(Number(items[i].qty));
    const found = variantIndex.get(String(items[i].variantId));
    if (!found || !Number.isFinite(qty) || qty < 1 || qty > 20)
      return NextResponse.json({ error: "One item in your cart is no longer available." }, { status: 400 });
    const { product, variant } = found;
    if (!variant.available || variant.inventory < qty)
      return NextResponse.json({ error: `"${product.title}" does not have ${qty} in stock.` }, { status: 409 });
    subtotal += variant.priceCents * qty;
    totalWeightLb += (product.shipping_weight_lb || 1) * qty;
    if (!isFlatRateEligible(product.title, product.shipping_weight_lb || 1)) flatRateEligible = false;
    const base = `line_items[${i}]`;
    params[`${base}[quantity]`] = String(qty);
    params[`${base}[price_data][currency]`] = "usd";
    params[`${base}[price_data][unit_amount]`] = String(variant.priceCents);
    params[`${base}[price_data][product_data][name]`] =
      variant.title === "Default Title" ? product.title : `${product.title} — ${variant.title}`;
    if (product.images[0]) params[`${base}[price_data][product_data][images][0]`] = product.images[0];
    params[`${base}[price_data][product_data][metadata][shopify_variant_id]`] = variant.id;
    params[`${base}[price_data][product_data][metadata][handle]`] = product.handle;
    if (process.env.STRIPE_TAX_ENABLED === "true")
      params[`${base}[price_data][tax_behavior]`] = "exclusive";
  }

  if (fulfillment === "shipping") {
    // USPS Priority Mail exact commercial rate by weight/zone from the ZIP
    // entered on the cart page (Joe approved Dec 31, 2026: herbs 1 lb packed,
    // salts 3-5 lb). Customer pays; free over $75; no processing fee; local
    // pickup free. Missing/invalid ZIP falls back to $14.95 flat. Rate is
    // capped at $19.95 by default (SHIPPING_CAP_CENTS overrides; 0/off/none
    // disables). Server recomputes; browser amount ignored.
    const estimate = estimateShipping({
      zip: typeof body.zip === "string" ? body.zip : null,
      totalWeightLb,
      subtotalCents: subtotal,
      flatRateEligible,
    });
    const shippingCents = estimate.cents;
    params["metadata[shipping_zip]"] = typeof body.zip === "string" ? body.zip.slice(0, 10) : "";
    params["metadata[shipping_zone]"] = estimate.zone ? String(estimate.zone) : "fallback";
    params["metadata[shipping_weight_lb]"] = String(estimate.billedWeightLb);
    params["metadata[shipping_cents]"] = String(shippingCents);
    params["metadata[shipping_basis]"] = estimate.basis;
    params["shipping_address_collection[allowed_countries][0]"] = "US";
    params["shipping_options[0][shipping_rate_data][type]"] = "fixed_amount";
    params["shipping_options[0][shipping_rate_data][fixed_amount][amount]"] = String(shippingCents);
    params["shipping_options[0][shipping_rate_data][fixed_amount][currency]"] = "usd";
    params["shipping_options[0][shipping_rate_data][display_name]"] =
      shippingCents === 0 ? "Free USPS Priority Mail shipping" : "USPS Priority Mail";
    if (process.env.STRIPE_TAX_ENABLED === "true")
      params["shipping_options[0][shipping_rate_data][tax_behavior]"] = "exclusive";
  }
  if (process.env.STRIPE_TAX_ENABLED === "true") params["automatic_tax[enabled]"] = "true";

  let res: Response;
  try {
    res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: encode(params).toString(),
    });
  } catch {
    return NextResponse.json({ error: "Checkout could not start. Please try again." }, { status: 502 });
  }
  const session = await res.json().catch(() => ({}));
  if (!res.ok || !session.url) {
    console.error("Stripe checkout session failed", res.status, session?.error?.code || "");
    return NextResponse.json({ error: "Checkout could not start. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ url: session.url });
}
