import Link from "next/link";
import Image from "next/image";
import { getUpcomingEvents, formatEventDate, formatMonth, mapsUrl } from "@/lib/events";

export const revalidate = 3600;

const BOOK_URL = "https://secure.gethealthie.com/users/sign_in";

const pillars = [
  { label: "Seen", desc: "Your story matters. We listen fully before we suggest anything." },
  { label: "Supported", desc: "Guided care every step of the way — not just at appointments." },
  { label: "Secure", desc: "A judgment-free space built on trust, privacy, and compassion." },
];

const empire = [
  { eyebrow: "01 · Apothecary", title: "The Modern Apothecary", desc: "Handcrafted teas, botanical products, and bulk herbs — made in small batches, rooted in herbal tradition.", href: "https://shopevoke.net/", external: true, cta: "Shop the apothecary" },
  { eyebrow: "02 · Integrated Healing", title: "Whole-Person Wellness", desc: "Consultations, coaching, and creative arts that honor body, mind, and spirit together — never in silos.", href: "/consultation", external: false, cta: "Free intro consultation" },
  { eyebrow: "03 · Community", title: "Rooted in Integration", desc: "Our nonprofit home for community wellness, gathering, and giving back in Colorado Springs.", href: "/rooted", external: false, cta: "Meet the community" },
  { eyebrow: "04 · What\u2019s Coming", title: "Evoke Industries", desc: "This is only the beginning. EVOKE is growing into something larger — more locations, more offerings, one vision.", href: "/about", external: false, cta: "Read the story" },
];

const reviews = [
  {
    name: "Katrin Renyer",
    text: "Joe is the absolute best. His continued intention to broaden his knowledge and optimize his products shines through all of the rest.",
  },
  {
    name: "Rachelle Saint Jean",
    text: "What a wonderful experience. Joe took his time to answer our questions and consult us on what would be best for our needs. Knowledgeable, attentive to detail, and very patient.",
  },
  {
    name: "Caitlin Elizabeth",
    text: "The owner, Joe, is incredibly knowledgeable. All the products are hand selected and packaged. Whether you're looking for herbs or whole-person care, you'll be in good hands.",
  },
  {
    name: "Abbey Bengtson",
    text: "Incredibly impressed with the wide variety of products and the quality of each item. The founders are so knowledgeable and personable that I felt right at home. Highly recommend.",
  },
  {
    name: "Sara Vega",
    text: "We met Joe at Territory Days and he was incredibly friendly, welcoming, and knowledgeable. It was clear right away how passionate he is about his products and about helping people.",
  },
  {
    name: "Priscilla Ruano",
    text: "Great products, reasonably priced. The owner definitely knows his stuff. Beautiful ceremonies.",
  },
];

function Stars({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className={`${className} text-gold-400 fill-current`} viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  const upcoming = getUpcomingEvents().slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-48 pb-32 bg-ink overflow-hidden"><div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(42,70,50,0.55),transparent_60%)]" /><div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-copper-400/60 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <p className="text-copper-300 text-xs font-medium tracking-[0.3em] uppercase mb-6">
            EVOKE Wellness · Integrated Healing · Old Colorado City, Colorado Springs
          </p>
          <h1 className="font-serif text-6xl md:text-8xl text-parchment-50 leading-[1.02] mb-7">Integrated<br /><span className="italic text-copper-300">Healing</span></h1>
          <p className="text-parchment-100/75 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
            Integrated healing in Old Colorado City, Colorado Springs — herbal apothecary, handcrafted teas and botanical products, whole-person wellness support, and community through Rooted in Integration, brought together so every part of you is cared for.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-copper-400 text-ink text-sm font-semibold px-9 py-4 rounded-full hover:bg-copper-300 transition-colors"
            >
              Book an Appointment
            </a>
            <a
              href="https://shopevoke.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-parchment-100/30 text-parchment-50 text-sm font-medium px-9 py-4 rounded-full hover:border-copper-300 hover:text-copper-300 transition-colors"
            >
              Shop EVOKE Wellness
            </a>
          </div>
        </div>
      </section>

      {/* Pillars of EVOKE */}
      <section className="py-28 bg-parchment-50">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-copper-500 text-xs font-semibold tracking-[0.3em] uppercase mb-4">More than an apothecary</p>
          <h2 className="font-serif text-4xl md:text-6xl text-forest-900 leading-tight max-w-3xl mb-16">One vision, <span className="italic text-copper-500">four pillars.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-forest-900/15">
            {empire.map((o) => {
              const inner = (<>
                <p className="text-copper-500 text-xs font-semibold tracking-[0.2em] uppercase mb-5">{o.eyebrow}</p>
                <h3 className="font-serif text-2xl text-forest-900 mb-3">{o.title}</h3>
                <p className="text-forest-900/70 text-sm leading-relaxed flex-1">{o.desc}</p>
                <span className="mt-8 text-sm font-medium text-forest-900 group-hover:text-copper-500 transition-colors">{o.cta} →</span>
              </>);
              const cls = "group flex flex-col py-10 pr-8 border-b lg:border-b-0 border-forest-900/15 lg:border-l lg:first:border-l-0 lg:pl-8 lg:first:pl-0";
              return o.external ? (
                <a key={o.title} href={o.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
              ) : (<Link key={o.title} href={o.href} className={cls}>{inner}</Link>);
            })}
          </div>
        </div>
      </section>

      {/* Shop front and center */}
      <section className="py-24 bg-forest-900">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center gap-10">
          <div className="flex-1">
            <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-4">The Shop</p>
            <h2 className="font-serif text-4xl md:text-5xl text-parchment-50 leading-tight mb-4">Handcrafted in Colorado.<br /><span className="italic text-copper-300">Shipped to your door.</span></h2>
            <p className="text-parchment-100/70 leading-relaxed max-w-xl">Herbal teas, botanical products, and wellness essentials from The Modern Apothecary — plus the EVOKE bookstore.</p>
          </div>
          <a href="https://shopevoke.net/" target="_blank" rel="noopener noreferrer" className="self-start md:self-center bg-copper-400 text-ink text-sm font-semibold px-10 py-4 rounded-full hover:bg-copper-300 transition-colors whitespace-nowrap">Shop EVOKE →</a>
        </div>
      </section>

            {/* Little Fox book teaser */}
      <section className="py-24 bg-ink overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <figure className="md:col-span-4">
            <Link href="/little-fox" aria-label="Little Fox's Journey: A Shamanic Tale — coming January 20, 2027" className="block relative aspect-square max-w-xs mx-auto md:mx-0 rounded-2xl overflow-hidden ring-1 ring-copper-400/40 shadow-[0_32px_70px_-28px_rgba(0,0,0,0.85)]">
              <Image src="/little-fox/cover" alt="Cover of Little Fox's Journey: A Shamanic Tale — Fox and Grandma walking hand in hand through a pine forest beside a river, with an owl watching from a branch." fill unoptimized className="object-cover" sizes="(min-width: 768px) 30vw, 80vw" />
            </Link>
          </figure>
          <div className="md:col-span-8 text-center md:text-left">
            <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-4">New from EVOKE Wellness · Coming January 20, 2027</p>
            <h2 className="font-serif text-4xl md:text-6xl text-parchment-50 leading-tight mb-5">Little Fox&apos;s <span className="italic text-copper-300">Journey</span></h2>
            <p className="text-parchment-100/70 text-lg leading-relaxed max-w-2xl mx-auto md:mx-0 mb-8">Fox is not really a fox — he&apos;s a curious little boy, nicknamed by Grandma because he notices everything. A gentle picture book for ages 4–8 about listening, gratitude, rest, kindness, and remembering you never walk alone.</p>
            <Link href="/little-fox" className="inline-block bg-copper-400 text-ink text-sm font-semibold px-9 py-4 rounded-full hover:bg-copper-300 transition-colors">Meet Little Fox →</Link>
          </div>
        </div>
      </section>

      {/* Podcast */}
      <section id="podcast" className="py-24 bg-forest-900 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Listen · New episodes Mondays and Thursdays</p>
          <h2 className="font-serif text-4xl md:text-6xl text-parchment-50 leading-tight mb-5">The EVOKE <span className="italic text-copper-300">Podcast</span></h2>
          <p className="text-parchment-100/70 text-lg leading-relaxed max-w-2xl mb-4">
            Coming back to your body — herbs, rituals, grief, healing, and the honest work of becoming who you actually are. No toxic positivity. No pretending. Just real talk and real tools.
          </p>
          <p className="text-parchment-100/70 leading-relaxed max-w-2xl mb-10">
            Start with <span className="text-parchment-50">Why I Built Evoke</span>, <span className="text-parchment-50">The Five Pillars, Explained</span>, and <span className="text-parchment-50">Grief Lives in the Body</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="https://open.spotify.com/show/6CRiume31QXzc6flwmwlEQ" target="_blank" rel="noopener noreferrer" className="text-center bg-copper-400 text-ink text-sm font-semibold px-9 py-4 rounded-full hover:bg-copper-300 transition-colors">Listen on Spotify</a>
            <a href="https://podcasts.apple.com/us/podcast/evoke-wellness/id1821544354" target="_blank" rel="noopener noreferrer" className="text-center border border-parchment-100/30 text-parchment-50 text-sm font-medium px-9 py-4 rounded-full hover:border-copper-300 hover:text-copper-300 transition-colors">Listen on Apple Podcasts</a>
          </div>
        </div>
      </section>

      {/* This month */}
      {upcoming.length > 0 && (
        <section className="py-28 bg-parchment-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <p className="text-gold-600 text-xs font-medium tracking-[0.25em] uppercase mb-4">{formatMonth(upcoming[0].date)}</p>
                <h2 className="font-serif text-4xl md:text-5xl text-brown-800">This month at EVOKE</h2>
              </div>
              <Link href="/events" className="text-sm font-medium text-brown-800 hover:text-gold-600 transition-colors">
                All events →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcoming.map((e) => (
                <article key={`${e.date}-${e.title}`} className="bg-white border border-cream-200 rounded-2xl p-7 flex flex-col">
                  <p className="font-serif text-2xl text-brown-800 leading-none">{formatEventDate(e.date, { weekday: true })}</p>
                  <p className="text-sm text-brown-500 mt-2 mb-5">{e.time ?? "Time to be announced"}</p>
                  <h3 className="font-serif text-xl text-brown-800 mb-2">{e.title}</h3>
                  <p className="text-brown-600 text-sm leading-relaxed flex-1">{e.description}</p>
                  <a
                    href={mapsUrl(e)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 text-sm text-brown-800 hover:text-gold-600 transition-colors"
                  >
                    <span className="font-medium">{e.venue}</span>
                    <span className="text-brown-500"> · {e.address} →</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pillars */}
      <section className="py-28 bg-ink">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-gold-600 text-xs font-medium tracking-[0.25em] uppercase mb-4">Our Promise</p>
            <h2 className="font-serif text-4xl md:text-6xl text-parchment-50">Seen. Supported. <span className="italic text-copper-300">Secure.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {pillars.map((p) => (
              <div key={p.label} className="text-center md:border-l md:border-white/15 md:first:border-0 px-6">
                <h3 className="font-serif text-3xl text-parchment-50 mb-3">{p.label}</h3>
                <p className="text-parchment-100/70 text-sm leading-relaxed max-w-xs mx-auto">{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-parchment-100/70 max-w-2xl mx-auto mt-14 leading-relaxed">
            Integration isn&apos;t a buzzword here — it&apos;s the foundation. Your body, mind, and spirit don&apos;t operate in isolation, so neither does your care.{" "}
            <Link href="/about" className="text-copper-300 underline underline-offset-4 decoration-copper-400/50 hover:decoration-copper-300">
              Read our story
            </Link>
          </p>
        </div>
      </section>

      {/* Founder teaser */}
      <section className="py-28 bg-parchment-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <figure className="md:col-span-5">
            <div className="aspect-[4/5] relative rounded-none overflow-hidden">
              <Image src="/joe-olivarez.jpg" alt="Joe Olivarez, founder of EVOKE Wellness" fill className="object-cover" sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
          </figure>
          <div className="md:col-span-7">
            <p className="text-copper-500 text-xs font-semibold tracking-[0.3em] uppercase mb-5">The Founder</p>
            <h2 className="font-serif text-4xl md:text-6xl text-forest-900 leading-tight mb-6">Built by Joe Olivarez.<br /><span className="italic text-copper-500">Built to grow.</span></h2>
            <p className="text-forest-900/75 text-lg leading-relaxed max-w-xl mb-8">Army leader, herbalist, author, and founder of EVOKE Wellness and Rooted in Integration. What began as a small apothecary in Colorado Springs is becoming Evoke Industries — and this is only the beginning.</p>
            <Link href="/about" className="inline-block border border-forest-900/30 text-forest-900 text-sm font-medium px-8 py-4 rounded-full hover:border-copper-500 hover:text-copper-500 transition-colors">Meet the founder →</Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-gold-600 text-xs font-medium tracking-[0.25em] uppercase mb-4">Google Reviews</p>
            <h2 className="font-serif text-4xl md:text-5xl text-brown-800 mb-5">What People Are Saying</h2>
            <div className="flex items-center justify-center gap-3">
              <Stars className="w-5 h-5" />
              <span className="text-brown-600 text-sm">5.0 · 14 reviews</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <figure key={r.name} className="bg-white border border-cream-200 rounded-2xl p-7 flex flex-col">
                <Stars />
                <blockquote className="text-brown-600 text-sm leading-relaxed mt-4 flex-1">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="text-brown-800 text-sm font-medium mt-5">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* HIDDEN Dec 21, 2026 per Joe: Local Loyalty Link teaser hidden, not deleted. Change false to true to restore. */}
      {false && (
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-cream-50 border border-cream-200 rounded-2xl px-8 py-10 md:px-12 flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex-1">
              <p className="text-gold-600 text-xs font-medium tracking-[0.2em] uppercase mb-3">Community</p>
              <h2 className="font-serif text-3xl text-brown-800 mb-3">The Local Loyalty Link</h2>
              <p className="text-brown-600 text-sm leading-relaxed max-w-xl">
                A free digital pass for Colorado locals. Scan once, keep it in your wallet, and unlock rewards at local businesses across Old Colorado City.
              </p>
            </div>
            <Link
              href="/loyalty"
              className="self-start md:self-center border border-brown-300 text-brown-700 text-sm font-medium px-7 py-3.5 rounded-full hover:border-brown-500 transition-colors whitespace-nowrap"
            >
              See the partners →
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* CTA */}
      <section className="py-32 bg-ink">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-serif text-5xl md:text-6xl text-parchment-50 mb-5">Ready to <span className="italic text-copper-300">begin?</span></h2>
          <p className="text-parchment-100/70 leading-relaxed mb-10">
            Book a consultation and let us walk the path of integrated healing with you.
          </p>
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-copper-400 text-ink text-sm font-semibold px-10 py-4 rounded-full hover:bg-copper-300 transition-colors"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </>
  );
}
