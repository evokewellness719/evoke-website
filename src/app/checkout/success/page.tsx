"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function SuccessPage() {
  const { clear } = useCart();
  useEffect(() => { clear(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="bg-ink text-parchment-100 min-h-screen pt-32 pb-20 px-5 text-center">
      <h1 className="text-4xl">Thank you — order received</h1>
      <p className="text-parchment-100/80 mt-4 max-w-xl mx-auto">
        Stripe has emailed your receipt. If you chose local pickup in Colorado Springs,
        we will email you when your order is ready. Shipping orders go out with tracking by email.
      </p>
      <Link href="/shop" className="inline-block mt-8 bg-copper-400 text-ink font-semibold px-6 py-3 rounded-full hover:bg-copper-300">
        Continue shopping
      </Link>
    </div>
  );
}
