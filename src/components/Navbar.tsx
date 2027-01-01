"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartProvider";

const links: { href: string; label: string; external?: boolean }[] = [
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/consultation", label: "Consultation" },
  // HIDDEN Dec 21, 2026 per Joe: Local Loyalty Link references hidden, not deleted. Uncomment to restore.
  // { href: "/loyalty", label: "Loyalty Link" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/#podcast", label: "Podcast" },
  { href: "/little-fox", label: "Little Fox" },
  { href: "/about", label: "About" },
];

const BOOK_URL = "https://secure.gethealthie.com/users/sign_in";

export default function Navbar() {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = "text-sm font-medium text-parchment-100/85 hover:text-copper-300 transition-colors tracking-wide";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-ink/95 backdrop-blur border-b border-white/5 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_0_rgba(201,151,95,0.25)]" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" aria-label="EVOKE Wellness home">
          <Image
            src="/evoke-logo-nav.svg"
            alt="EVOKE Wellness logo"
            width={198}
            height={60}
            className="object-contain h-14 w-auto"
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) =>
            l.external ? (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </Link>
            )
          )}
          <Link href="/cart" className={linkClass} aria-label={`Cart, ${count} items`}>
            Cart{count > 0 ? ` (${count})` : ""}
          </Link>
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-copper-400 text-ink text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-copper-300 transition-colors"
          >
            Book Now
          </a>
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block w-6 h-0.5 bg-parchment-100 transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-parchment-100 transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-parchment-100 transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink border-t border-white/10 px-6 pb-6">
          <nav className="flex flex-col pt-2">
            {links.map((l) =>
              l.external ? (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="py-3 text-base text-parchment-100 border-b border-white/10"
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base text-parchment-100 border-b border-white/10"
                >
                  {l.label}
                </Link>
              )
            )}
            <div className="flex gap-6 pt-4 text-sm text-parchment-100/70">
              <Link href="/faq" onClick={() => setOpen(false)}>FAQ</Link>
              <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
              <Link href="/cart" onClick={() => setOpen(false)}>Cart{count > 0 ? ` (${count})` : ""}</Link>
            </div>
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 bg-copper-400 text-ink text-sm font-semibold px-5 py-3 rounded-full text-center hover:bg-copper-300 transition-colors"
            >
              Book Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
