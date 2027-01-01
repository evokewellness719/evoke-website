import Link from "next/link";
export default function CancelPage() {
  return (
    <div className="bg-ink text-parchment-100 min-h-screen pt-32 pb-20 px-5 text-center">
      <h1 className="text-4xl">Checkout canceled</h1>
      <p className="text-parchment-100/80 mt-4">No charge was made. Your cart is still saved.</p>
      <Link href="/cart" className="inline-block mt-8 bg-copper-400 text-ink font-semibold px-6 py-3 rounded-full hover:bg-copper-300">
        Back to cart
      </Link>
    </div>
  );
}
