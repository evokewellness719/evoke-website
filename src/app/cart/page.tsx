"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { money } from "@/lib/money";

export default function CartPage() {
  const { items, subtotalCents, setQty } = useCart();
  const [fulfillment, setFulfillment] = useState<"shipping" | "pickup">("shipping");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [zip, setZip] = useState("");
  const [estimate, setEstimate] = useState<{ cents: number; zone: number | null; billedWeightLb: number; basis: string } | null>(null);

  useEffect(() => {
    if (fulfillment !== "shipping" || items.length === 0) { setEstimate(null); return; }
    const t = setTimeout(async () => {
      try {
        const res = await fetch("/api/shipping-estimate", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ zip, items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })) }),
        });
        const data = await res.json();
        if (res.ok) setEstimate(data);
      } catch { /* estimate is advisory; checkout recomputes */ }
    }, 350);
    return () => clearTimeout(t);
  }, [zip, fulfillment, items]);

  async function checkout() {
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fulfillment, zip, items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })) }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout could not start.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout could not start. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="bg-ink text-parchment-100 min-h-screen pt-28 pb-20 px-5">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl">Your cart</h1>
        {items.length === 0 ? (
          <p className="mt-8 text-parchment-100/75">Your cart is empty. <Link href="/shop" className="text-copper-300 underline">Browse the shop</Link>.</p>
        ) : (
          <>
            <ul className="mt-8 divide-y divide-white/10">
              {items.map((i) => (
                <li key={i.variantId} className="py-5 flex gap-4">
                  {i.image && // eslint-disable-next-line @next/next/no-img-element
                    <img src={i.image} alt="" className="w-20 h-20 rounded-xl object-cover bg-forest-800" />}
                  <div className="flex-1">
                    <Link href={`/shop/${i.handle}`} className="font-medium hover:text-copper-300">{i.title}</Link>
                    {i.variantTitle !== "Default Title" && <p className="text-sm text-parchment-100/60">{i.variantTitle}</p>}
                    <p className="text-copper-300 mt-1">{money(i.priceCents)}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <button aria-label="Decrease quantity" onClick={() => setQty(i.variantId, i.qty - 1)}
                        className="w-9 h-9 rounded-full border border-white/25">−</button>
                      <span aria-label="Quantity">{i.qty}</span>
                      <button aria-label="Increase quantity" onClick={() => setQty(i.variantId, i.qty + 1)}
                        className="w-9 h-9 rounded-full border border-white/25">+</button>
                      <button onClick={() => setQty(i.variantId, 0)} className="text-sm text-parchment-100/60 underline ml-2">Remove</button>
                    </div>
                  </div>
                  <p className="font-semibold">{money(i.priceCents * i.qty)}</p>
                </li>
              ))}
            </ul>
            <fieldset className="mt-8 space-y-3">
              <legend className="font-semibold mb-2">How would you like to get your order?</legend>
              <label className="flex gap-3 bg-forest-900 border border-white/10 rounded-2xl p-4 cursor-pointer">
                <input type="radio" name="fulfillment" checked={fulfillment === "shipping"} onChange={() => setFulfillment("shipping")} />
                <span><strong>Ship to me — USPS Priority Mail</strong><span className="block text-sm text-parchment-100/65">Calculated by weight, capped at $19.95, free on orders over $75. Enter your ZIP for the exact rate.</span></span>
              </label>
              <label className="flex gap-3 bg-forest-900 border border-white/10 rounded-2xl p-4 cursor-pointer">
                <input type="radio" name="fulfillment" checked={fulfillment === "pickup"} onChange={() => setFulfillment("pickup")} />
                <span><strong>Local pickup — Colorado Springs</strong><span className="block text-sm text-parchment-100/65">Free. We will email you when it is ready.</span></span>
              </label>
            </fieldset>
            {fulfillment === "shipping" && (
              <div className="mt-5">
                <label htmlFor="zip" className="font-semibold">Shipping ZIP code</label>
                <input id="zip" inputMode="numeric" autoComplete="postal-code" maxLength={10}
                  placeholder="e.g. 80906" value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/[^0-9-]/g, ""))}
                  className="mt-2 w-full max-w-xs bg-forest-900 border border-white/15 rounded-xl px-4 py-3 text-parchment-100" />
                {estimate && (
                  <p className="text-sm text-parchment-100/70 mt-2">
                    {estimate.cents === 0
                      ? "Free USPS Priority Mail shipping on this order."
                      : estimate.basis === "fallback-flat"
                        ? `Enter a valid ZIP for your exact Priority Mail rate — otherwise shipping is ${money(estimate.cents)} flat.`
                        : `USPS Priority Mail: ${money(estimate.cents)} (${estimate.billedWeightLb} lb, Zone ${estimate.zone}${estimate.basis === "priority-capped" ? ", capped at $19.95" : ""}).`}
                  </p>
                )}
              </div>
            )}
            <div className="flex justify-between text-lg font-semibold mt-8">
              <span>Subtotal</span><span>{money(subtotalCents)}</span>
            </div>
            {fulfillment === "shipping" && estimate && (
              <div className="flex justify-between mt-2">
                <span>Shipping</span><span>{estimate.cents === 0 ? "Free" : money(estimate.cents)}</span>
              </div>
            )}
            <p className="text-sm text-parchment-100/60 mt-1">Shipping and any tax are shown before you pay.</p>
            {error && <p role="alert" className="mt-4 bg-red-950 border border-red-400/40 text-red-100 rounded-xl p-4 text-sm">{error}</p>}
            <button disabled={busy} onClick={checkout}
              className="w-full mt-6 bg-copper-400 disabled:opacity-60 text-ink font-semibold px-6 py-4 rounded-full hover:bg-copper-300">
              {busy ? "Starting secure checkout…" : "Checkout securely with Stripe"}
            </button>
            <Link href="/shop" className="block text-center mt-4 text-sm text-copper-300 underline">Continue shopping</Link>
          </>
        )}
      </div>
    </div>
  );
}
