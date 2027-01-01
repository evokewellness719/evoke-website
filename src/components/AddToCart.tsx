"use client";
import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { money } from "@/lib/money";
import { useCart } from "./CartProvider";

export default function AddToCart({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { add } = useCart();
  const usable = product.variants.filter((v) => v.available && v.inventory > 0);
  const [variantId, setVariantId] = useState(usable[0]?.id || product.variants[0]?.id);
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.id === variantId);
  if (!usable.length || !variant)
    return <p className="text-sm text-parchment-100/60">Out of stock — check back soon.</p>;
  return (
    <div className="space-y-3">
      {product.variants.length > 1 && (
        <select aria-label="Choose an option" value={variantId} onChange={(e) => setVariantId(e.target.value)}
          className="w-full rounded-lg bg-forest-800 border border-white/15 text-parchment-100 px-3 py-2.5 text-sm">
          {product.variants.map((v) => (
            <option key={v.id} value={v.id} disabled={!v.available || v.inventory <= 0}>
              {v.title} — {money(v.priceCents)}{v.inventory <= 0 ? " (out of stock)" : ""}
            </option>
          ))}
        </select>
      )}
      <button onClick={() => { add({ variantId: variant.id, handle: product.handle, title: product.title,
          variantTitle: variant.title, priceCents: variant.priceCents, image: product.images[0] }); setAdded(true); }}
        className="w-full bg-copper-400 text-ink font-semibold px-5 py-3 rounded-full hover:bg-copper-300 transition-colors">
        Add to cart — {money(variant.priceCents)}
      </button>
      {added && !compact && <Link href="/cart" className="block text-center text-sm text-copper-300 underline">Added — view cart</Link>}
      {added && compact && <Link href="/cart" className="block text-center text-sm text-copper-300 underline">View cart</Link>}
      {variant.inventory <= 5 && <p className="text-xs text-parchment-100/60">Only {variant.inventory} left.</p>}
    </div>
  );
}
