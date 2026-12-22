import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About & Founder | EVOKE Wellness",
  description:
    "Meet Joe Raymond Olivarez, founder of EVOKE Wellness and The Modern Apothecary in Colorado Springs — Army leader, herbalist, author, and builder of the beginning of Evoke Industries.",
};

const BOOK_URL = "https://secure.gethealthie.com/users/sign_in";

const values = [
  { title: "Botanical integrity", desc: "Quality botanicals, small batches, and honest sourcing — every product made with intention." },
  { title: "Tradition, studied", desc: "Herbal tradition paired with ongoing study and current research, so old wisdom keeps learning." },
  { title: "Whole-person support", desc: "You are more than a symptom or a label. Your history, lifestyle, and goals all matter here." },
];

const founderFacts = [
  "Founder, EVOKE Wellness LLC (2024) and The Modern Apothecary",
  "U.S. Army Mortuary Affairs NCOIC, Fort Carson",
  "Herbalism training under Elizabeth Heck, Home Herb School",
  "Pre-med Medical Studies student, Arizona State University",
  "Founder & director, Rooted in Integration (nonprofit)",
  "Ordained minister and published author",
  "Individual Type 1 NPI 1346198488 · EVOKE organizational Type 2 NPI",
  "Practitioner access to professional dispensaries and lab ordering",
];

export default function About() {
  return (
    <>
      <section className="relative pt-48 pb-28 bg-ink overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(42,70,50,0.55),transparent_60%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-copper-400/60 to-transparent" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-5">Our story</p>
          <h1 className="font-serif text-5xl md:text-7xl text-parchment-50 leading-[1.05] mb-6">About <span className="italic text-copper-300">EVOKE</span></h1>
          <p className="text-parchment-100/75 text-lg leading-relaxed max-w-xl mx-auto">
            More than an apothecary. An integrated-healing practice in Colorado Springs — and the beginning of Evoke Industries.
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="py-28 bg-parchment-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <figure className="md:col-span-5">
            <div className="aspect-[4/5] relative overflow-hidden">
              <Image
                src="/joe-olivarez.jpg"
                alt="Joe Raymond Olivarez, founder of EVOKE Wellness"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 40vw, 100vw"
                priority
              />
            </div>
            <figcaption className="mt-5 border-t border-copper-400/40 pt-4">
              <p className="font-serif text-2xl text-forest-900">Joe Raymond Olivarez</p>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-copper-500 mt-1">Founder, EVOKE Wellness</p>
            </figcaption>
          </figure>
          <div className="md:col-span-7">
            <p className="text-copper-500 text-xs font-semibold tracking-[0.3em] uppercase mb-5">The Founder</p>
            <h2 className="font-serif text-4xl md:text-5xl text-forest-900 leading-tight mb-7">
              Healer, soldier, builder — <span className="italic text-copper-500">in that order, and all at once.</span>
            </h2>
            <div className="space-y-5 text-forest-900/80 text-lg leading-relaxed max-w-2xl">
              <p>
                Joe founded EVOKE Wellness in October 2024 with a simple conviction: people heal better when they are seen as whole people — body, mind, and spirit together, never in pieces. What started as The Modern Apothecary, handcrafting teas and botanical products in Colorado Springs, has grown into an integrated-healing practice and a community.
              </p>
              <p>
                By day, Joe serves as an active-duty U.S. Army Mortuary Affairs NCOIC at Fort Carson, leading soldiers in some of the most solemn work the Army does. That service shapes EVOKE: reverence for people at their hardest moments, precision, and showing up when you give your word.
              </p>
              <p>
                Trained in herbalism under Elizabeth Heck of Home Herb School and now studying Medical Studies on a pre-med track at Arizona State University, Joe bridges herbal tradition with a scientist&apos;s curiosity. He is also an ordained minister, an <a href="https://joeolivarez.com" target="_blank" rel="noopener noreferrer" className="font-medium text-forest-900 underline decoration-copper-400 decoration-2 underline-offset-4 hover:text-copper-500 transition-colors">author</a>, and the founder and director of Rooted in Integration, the nonprofit arm bringing community wellness to Colorado Springs. His books and author home live at <a href="https://joeolivarez.com" target="_blank" rel="noopener noreferrer" className="font-medium text-forest-900 underline decoration-copper-400 decoration-2 underline-offset-4 hover:text-copper-500 transition-colors">joeolivarez.com</a>.
              </p>
              <p>
                EVOKE Wellness holds both an individual Type 1 NPI (Joe Olivarez, NPI 1346198488) and an organizational Type 2 NPI for the practice. That practitioner standing supports access to professional dispensaries and actual lab ordering where appropriate through practitioner platforms and licensed lab partners, with results reviewed in consultation for wellness education and planning. Client intake and records are handled through secure, HIPAA-compliant systems, including Healthie.
              </p>
              <p>
                EVOKE is not the finish line. It is the foundation — the beginning of what will become <span className="font-medium text-forest-900">Evoke Industries</span>: apothecary, integrated healing, community, and whatever we build next, all under one vision.
              </p>
            </div>
            <ul className="mt-10 border-t border-forest-900/15">
              {founderFacts.map((f) => (
                <li key={f} className="py-3.5 border-b border-forest-900/15 text-sm font-medium tracking-wide text-forest-900/85 flex gap-3">
                  <span aria-hidden className="text-copper-500">—</span>{f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-28 bg-ink">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-5">Our mission</p>
          <h2 className="font-serif text-4xl md:text-5xl text-parchment-50 leading-tight mb-7">Where ancient wisdom meets <span className="italic text-copper-300">modern study</span></h2>
          <p className="text-parchment-100/75 text-lg leading-relaxed mb-5">
            EVOKE Wellness offers whole-person wellness support rooted in herbal traditions, everyday habits, and current research — care that honors the whole person, body, mind, and spirit.
          </p>
          <p className="text-parchment-100/75 leading-relaxed">
            True healing begins when you feel seen and supported. Every recommendation, every product, every interaction is built on that foundation of trust.
          </p>
          <p className="text-parchment-100/50 text-xs leading-relaxed mt-10 max-w-xl mx-auto">
            EVOKE Wellness provides general wellness education and support. It is not intended to diagnose, treat, cure, or prevent any disease, and is not a replacement for care from a licensed healthcare provider.
          </p>
        </div>
      </section>

      <section className="py-28 bg-parchment-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-copper-500 text-xs font-semibold tracking-[0.3em] uppercase mb-4">What we stand for</p>
            <h2 className="font-serif text-4xl md:text-5xl text-forest-900">Our values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-forest-900/15">
            {values.map((v, i) => (
              <div key={v.title} className="py-10 pr-8 border-b md:border-b-0 border-forest-900/15 md:border-l md:first:border-l-0 md:pl-8 md:first:pl-0">
                <p className="font-serif text-3xl text-copper-400 mb-4">0{i + 1}</p>
                <h3 className="font-serif text-xl text-forest-900 mb-3">{v.title}</h3>
                <p className="text-forest-900/70 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-ink">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-6xl text-parchment-50 mb-5">Ready to work <span className="italic text-copper-300">together?</span></h2>
          <p className="text-parchment-100/70 leading-relaxed mb-10">
            Book your first consultation and experience personalized, whole-person wellness support.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="bg-copper-400 text-ink text-sm font-semibold px-9 py-4 rounded-full hover:bg-copper-300 transition-colors">
              Book a Consultation
            </a>
            <Link href="/services" className="border border-parchment-100/30 text-parchment-50 text-sm font-medium px-9 py-4 rounded-full hover:border-copper-300 hover:text-copper-300 transition-colors">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
