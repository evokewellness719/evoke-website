import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/products";
import { estimateShipping, isFlatRateEligible } from "@/lib/shipping";

export const runtime = "nodejs";

// Server-side shipping estimate: weights and prices come from the catalog,
// never from the browser. POST { zip, items: [{variantId, qty}] }
const variantIndex = new Map(
  products.flatMap((p) => p.variants.map((v) => [v.id, { product: p, variant: v }] as const))
);

export async function POST(req: NextRequest) {
  let body: { zip?: string; items?: { variantId: string; qty: number }[] };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const items = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  if (!items.length) return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });

  let subtotalCents = 0;
  let totalWeightLb = 0;
  let flatRateEligible = true;
  for (const item of items) {
    const qty = Math.floor(Number(item.qty));
    const found = variantIndex.get(String(item.variantId));
    if (!found || !Number.isFinite(qty) || qty < 1 || qty > 20)
      return NextResponse.json({ error: "One item in your cart is no longer available." }, { status: 400 });
    subtotalCents += found.variant.priceCents * qty;
    totalWeightLb += (found.product.shipping_weight_lb || 1) * qty;
    if (!isFlatRateEligible(found.product.title, found.product.shipping_weight_lb || 1))
      flatRateEligible = false;
  }

  const estimate = estimateShipping({
    zip: typeof body.zip === "string" ? body.zip : null,
    totalWeightLb,
    subtotalCents,
    flatRateEligible,
  });
  return NextResponse.json({ ...estimate, totalWeightLb, subtotalCents });
}
