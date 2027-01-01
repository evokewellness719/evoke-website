import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct, money, minPrice } from "@/lib/products";
import AddToCart from "@/components/AddToCart";

export function generateStaticParams() { return products.map((p) => ({ handle: p.handle })); }
export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const p = getProduct((await params).handle);
  return p ? { title: `${p.title} | EVOKE Wellness`, description: p.description[0]?.slice(0, 155) } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const p = getProduct((await params).handle);
  if (!p) notFound();
  return (
    <div className="bg-ink text-parchment-100 min-h-screen pt-28 pb-20 px-5">
      <div className="max-w-6xl mx-auto">
        <Link href="/shop" className="text-sm text-copper-300 underline">← Back to shop</Link>
        <div className="grid md:grid-cols-2 gap-10 mt-6">
          <div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-forest-800 border border-white/10">
              {p.images[0]
                ? // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                : <span className="flex h-full items-center justify-center text-parchment-100/40">EVOKE Wellness</span>}
            </div>
            {p.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-3">
                {p.images.slice(1).map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" loading="lazy" className="aspect-square object-cover rounded-xl border border-white/10" />
                ))}
              </div>
            )}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-widest text-moss-300">{p.category}</p>
            <h1 className="text-3xl md:text-4xl mt-2 leading-tight">{p.title}</h1>
            <p className="text-2xl text-copper-300 font-semibold mt-4">
              {p.variants.length > 1 ? `From ${money(minPrice(p))}` : money(minPrice(p))}
            </p>
            <div className="mt-6 max-w-sm"><AddToCart product={p} /></div>
            <div className="mt-8 space-y-4 text-parchment-100/85 leading-relaxed">
              {p.description.map((para, i) => <p key={i}>{para}</p>)}
            </div>
            <div className="mt-8 bg-forest-900 border border-white/10 rounded-2xl p-5 text-sm space-y-2">
              <p><strong className="text-parchment-100">Local pickup:</strong> Colorado Springs — we will email you when your order is ready.</p>
              <p><strong className="text-parchment-100">Shipping:</strong> USPS Priority Mail calculated at checkout by weight, capped at $19.95, free on orders over $75. Local pickup in Colorado Springs is free.</p>
              <p className="text-parchment-100/60">Not intended to diagnose, treat, cure or prevent any disease.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
