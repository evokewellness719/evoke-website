import Link from "next/link";
import type { Metadata } from "next";
import { products, categories, money, minPrice, inStock } from "@/lib/products";
import AddToCart from "@/components/AddToCart";

export const metadata: Metadata = {
  title: "Shop | EVOKE Wellness — The Modern Apothecary",
  description: "Handcrafted botanical products, teas, books and apothecary goods from EVOKE Wellness in Colorado Springs. Local pickup and shipping available.",
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; page?: string }> }) {
  const { q = "", category = "", page: pageParam = "1" } = await searchParams;
  const query = q.trim().toLowerCase();
  const filtered = products.filter((p) =>
    (!category || p.category === category) &&
    (!query || p.title.toLowerCase().includes(query) || p.tags.join(" ").toLowerCase().includes(query)));
  const pageSize = 48;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(Math.max(1, parseInt(pageParam) || 1), pageCount);
  const shown = filtered.slice((page - 1) * pageSize, page * pageSize);
  const pageHref = (n: number) => `/shop?${new URLSearchParams({ ...(q ? { q } : {}), ...(category ? { category } : {}), page: String(n) })}`;
  return (
    <div className="bg-ink text-parchment-100 min-h-screen pt-28 pb-20 px-5">
      <div className="max-w-6xl mx-auto">
        <p className="text-copper-300 tracking-[0.25em] uppercase text-xs">The Modern Apothecary</p>
        <h1 className="text-4xl md:text-5xl mt-2">Shop EVOKE</h1>
        <p className="text-parchment-100/75 mt-3 max-w-2xl">
          Botanical goods, books and handcrafted products from Colorado Springs.
          USPS Priority Mail calculated at checkout by weight, capped at $19.95, free on orders over $75 — or choose free local pickup in Colorado Springs at checkout.
        </p>
        <form className="mt-8 flex flex-col sm:flex-row gap-3" action="/shop">
          <input name="q" defaultValue={q} placeholder="Search products…" aria-label="Search products"
            className="flex-1 rounded-full bg-forest-800 border border-white/15 px-5 py-3 text-parchment-100 placeholder:text-parchment-100/50" />
          <select name="category" defaultValue={category} aria-label="Category"
            className="rounded-full bg-forest-800 border border-white/15 px-5 py-3 text-parchment-100">
            <option value="">All categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="bg-copper-400 text-ink font-semibold px-6 py-3 rounded-full hover:bg-copper-300">Search</button>
        </form>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/shop" className="text-sm px-4 py-1.5 rounded-full border border-white/20 hover:border-copper-300">All</Link>
          {categories.map((c) => (
            <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`}
              className={`text-sm px-4 py-1.5 rounded-full border ${category === c ? "border-copper-300 text-copper-300" : "border-white/20 hover:border-copper-300"}`}>{c}</Link>
          ))}
        </div>
        <p className="text-sm text-parchment-100/60 mt-6">{filtered.length} products{pageCount > 1 ? ` · page ${page} of ${pageCount}` : ""}</p>
        {shown.length === 0 ? (
          <p className="mt-10 text-parchment-100/75">Nothing matched that search. <Link className="text-copper-300 underline" href="/shop">Browse everything</Link>.</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-4">
            {shown.map((p) => (
              <article key={p.handle} className="bg-forest-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col">
                <Link href={`/shop/${p.handle}`} className="block aspect-square bg-forest-800">
                  {p.images[0]
                    ? // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.images[0]} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
                    : <span className="flex h-full items-center justify-center text-parchment-100/40 text-sm px-4 text-center">EVOKE Wellness</span>}
                </Link>
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <p className="text-[11px] uppercase tracking-widest text-moss-300">{p.category}</p>
                  <Link href={`/shop/${p.handle}`} className="font-medium leading-snug hover:text-copper-300">{p.title}</Link>
                  <p className="text-copper-300 font-semibold">
                    {p.variants.length > 1 ? `From ${money(minPrice(p))}` : money(minPrice(p))}
                    {!inStock(p) && <span className="text-parchment-100/50 font-normal text-sm"> · Out of stock</span>}
                  </p>
                  <div className="mt-auto pt-2"><AddToCart product={p} compact /></div>
                </div>
              </article>
            ))}
          </div>
        )}
        {pageCount > 1 && (
          <nav className="flex justify-center gap-3 mt-10" aria-label="Shop pages">
            {page > 1 && <Link href={pageHref(page - 1)} className="px-5 py-2.5 rounded-full border border-white/25 hover:border-copper-300">← Previous</Link>}
            {page < pageCount && <Link href={pageHref(page + 1)} className="px-5 py-2.5 rounded-full border border-white/25 hover:border-copper-300">Next →</Link>}
          </nav>
        )}
        <p className="text-xs text-parchment-100/50 mt-12 max-w-3xl">
          Products are offered for general wellness and traditional use. They are not intended to diagnose,
          treat, cure or prevent any disease. Questions? Email evokewellness719@gmail.com.
        </p>
      </div>
    </div>
  );
}
