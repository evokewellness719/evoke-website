import Link from "next/link";
import Image from "next/image";

const explore = [
  { href: "https://shopevoke.net/", label: "Shop", external: true },
  { href: "/services", label: "Services" },
  { href: "/consultation", label: "Free Intro Consultation" },
  { href: "/mental-health", label: "Mental Health & Wellness" },
  { href: "/rooted", label: "Rooted in Integration" },
  { href: "/blog", label: "Blog" },
  { href: "https://open.spotify.com/show/6CRiume31QXzc6flwmwlEQ", label: "Podcast — Spotify", external: true },
  { href: "https://podcasts.apple.com/us/podcast/evoke-wellness/id1821544354", label: "Podcast — Apple Podcasts", external: true },
  { href: "/little-fox", label: "Little Fox's Journey — Book" },
  { href: "/about", label: "About" },
  { href: "https://joeolivarez.com", label: "Joe Olivarez — Author", external: true },
];

const community = [
  { href: "/events", label: "Events" },
  // HIDDEN Dec 21, 2026 per Joe: Local Loyalty Link references hidden, not deleted. Uncomment to restore.
  // { href: "/loyalty", label: "The Local Loyalty Link" },
  // { href: "/loyalty/partner", label: "Partner With Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const linkClass = "hover:text-copper-300 transition-colors";

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-copper-400/20">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <Image
            src="/evoke-logo-primary.svg"
            alt="EVOKE Wellness logo"
            width={180}
            height={158}
            className="object-contain mb-4 h-36 w-auto"
            unoptimized
          />
          <p className="text-parchment-100/70 text-sm leading-relaxed max-w-xs">
            Integrated healing for your whole self — herbal apothecary, holistic wellness, and spiritual community in Colorado Springs. The beginning of Evoke Industries.
          </p>
          <p className="text-parchment-100/50 text-xs leading-relaxed max-w-xs mt-4">
            Individual Type 1 NPI 1346198488 · Organizational Type 2 NPI. Practitioner access to professional dispensaries and actual lab ordering where appropriate through licensed lab partners. Client intake and records through secure, HIPAA-compliant systems.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-parchment-50 mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm text-parchment-100/70">
            {explore.map((l) => (
              <li key={l.href}>
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{l.label}</a>
                ) : (
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-parchment-50 mb-4">Community</h4>
          <ul className="space-y-2.5 text-sm text-parchment-100/70">
            {community.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-parchment-50 mb-4">Visit</h4>
          <ul className="space-y-2.5 text-sm text-parchment-100/70">
            <li>2627 W Colorado Ave, inside Mush Love, Tee<br />Colorado Springs, CO 80904</li>
            <li>107 E N Interstate-30 Service Rd<br />Cumby, TX 75433 <span className="text-parchment-100/50">· coming soon</span></li>
            <li><a href="tel:+17193234691" className={linkClass}>(719) 323-4691</a></li>
            <li><a href="mailto:evokewellness719@gmail.com" className={linkClass}>evokewellness719@gmail.com</a></li>
          </ul>
          <div className="flex gap-5 mt-5 text-sm text-parchment-100/70">
            <a href="https://www.instagram.com/evoke_wellness719/" target="_blank" rel="noopener noreferrer" className={linkClass}>Instagram</a>
            <a href="https://www.facebook.com/profile.php?id=61580707843038" target="_blank" rel="noopener noreferrer" className={linkClass}>Facebook</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-parchment-100/50">
        © {new Date().getFullYear()} EVOKE Wellness. All rights reserved.
      </div>
    </footer>
  );
}
