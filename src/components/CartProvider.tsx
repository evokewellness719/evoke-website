"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type CartItem = { variantId: string; handle: string; title: string; variantTitle: string; priceCents: number; image?: string; qty: number };
type CartCtx = { items: CartItem[]; count: number; subtotalCents: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (variantId: string, qty: number) => void; clear: () => void };
const Ctx = createContext<CartCtx | null>(null);
const KEY = "evoke-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items]);
  const value = useMemo<CartCtx>(() => ({
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotalCents: items.reduce((n, i) => n + i.qty * i.priceCents, 0),
    add: (item, qty = 1) => setItems((prev) => {
      const found = prev.find((i) => i.variantId === item.variantId);
      return found ? prev.map((i) => i.variantId === item.variantId ? { ...i, qty: Math.min(i.qty + qty, 20) } : i)
                   : [...prev, { ...item, qty }];
    }),
    setQty: (variantId, qty) => setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.variantId !== variantId)
               : prev.map((i) => i.variantId === variantId ? { ...i, qty: Math.min(qty, 20) } : i)),
    clear: () => setItems([]),
  }), [items]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
