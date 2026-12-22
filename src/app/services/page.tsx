import Link from "next/link";

export const metadata = {
  title: "Holistic Wellness Services in Colorado Springs, CO | EVOKE Wellness",
  description:
    "Integrated-healing and holistic wellness services in Old Colorado City, Colorado Springs — wellness consultations, herbal apothecary and botanical products, whole-person support, and community. Not affiliated with any addiction-treatment chain.",
};

const services: { eyebrow: string; title: string; desc: string; href: string; cta: string; external?: boolean }[] = [
  {
    eyebrow: "Holistic Wellness",
    title: "Consultations",
    desc: "Start with a free 15-minute intro call, then an in-depth initial consultation ($100, follow-ups $50) with secure intake forms, actual lab ordering available where appropriate through practitioner platforms and licensed lab partners, and a personalized wellness plan rooted in herbal traditions, everyday habits, and current research. In person in Old Colorado City or virtual.",
    href: "/consultation",
    cta: "Free 15-min intro call",
  },
  {
    eyebrow: "Mental Health",
    title: "Mental Health & Wellness",
    desc: "Creative arts, neurographic art, and wellness coaching with Caitlin, QBHA — compassionate, whole-person support that meets you exactly where you are.",
    href: "/mental-health",
    cta: "Learn more",
  },
  {
    eyebrow: "Spiritual Community",
    title: "Rooted in Integration",
    desc: "Our spiritual center — meditation, contemplative practice, and community gatherings open to everyone, regardless of tradition or belief.",
    href: "/rooted",
    cta: "Learn more",
  },
];

export default function Services() {
  return (
    <>
      <section className="pt-40 pb-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-gold-600 text-xs font-medium tracking-[0.25em] uppercase mb-5">Services</p>
          <h1 className="font-serif text-5xl md:text-6xl text-brown-800 leading-tight mb-6">
            Three paths, one integration
          </h1>
          <p className="text-brown-600 text-lg leading-relaxed max-w-xl mx-auto">
            Each practice serves a different dimension of your well-being. Together, they care for the whole of you.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          {services.map((s) => {
            const inner = (
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1">
                  <p className="text-gold-600 text-xs font-medium tracking-[0.2em] uppercase mb-3">{s.eyebrow}</p>
                  <h2 className="font-serif text-2xl md:text-3xl text-brown-800 mb-3">{s.title}</h2>
                  <p className="text-brown-600 text-sm leading-relaxed max-w-xl">{s.desc}</p>
                </div>
                <span className="text-sm font-medium text-brown-800 group-hover:text-gold-600 transition-colors whitespace-nowrap">
                  {s.cta} →
                </span>
              </div>
            );
            const cls =
              "group block bg-cream-50 border border-cream-200 rounded-2xl p-8 md:p-10 hover:border-brown-300 transition-colors";
            return s.external ? (
              <a key={s.title} href={s.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={s.title} href={s.href} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-ink">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-5">NPI · Labs · Secure systems</p>
          <h2 className="font-serif text-3xl md:text-4xl text-parchment-50 mb-6">Professional access, <span className="italic text-copper-300">built in.</span></h2>
          <p className="text-parchment-100/75 leading-relaxed mb-5">
            EVOKE Wellness holds both an individual Type 1 NPI (Joe Olivarez, NPI 1346198488) and an organizational Type 2 NPI for the practice, with practitioner access to professional dispensaries and lab platforms. Actual lab ordering is available where appropriate through practitioner platforms and licensed lab partners, and results can be reviewed with you in consultation.
          </p>
          <p className="text-parchment-100/60 text-sm leading-relaxed">
            Client intake and records are handled through secure, HIPAA-compliant systems, including Healthie. Lab availability varies by test and state; lab fees are separate. Lab review is for wellness education and planning and does not replace diagnosis or treatment from your physician or other qualified healthcare provider.
          </p>
        </div>
      </section>

      <section className="pb-4 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-brown-500 text-xs leading-relaxed">
            EVOKE Wellness offers general wellness education and support. Our services and products are not intended to diagnose, treat, cure, or prevent any disease, and they do not replace care from your physician or other qualified healthcare provider. Please talk with your healthcare provider about your individual needs.
          </p>
        </div>
      </section>

      <section className="py-24 bg-cream-50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-brown-800 mb-4">Not sure where to start?</h2>
          <p className="text-brown-600 leading-relaxed mb-8">
            Start with a free 15-minute intro call and we&apos;ll help you find the right path — or reach out with any question.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/consultation"
              className="bg-brown-700 text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-brown-800 transition-colors"
            >
              Free 15-Minute Intro Call
            </Link>
            <Link
              href="/contact"
              className="border border-brown-300 text-brown-700 text-sm font-medium px-8 py-4 rounded-full hover:border-brown-500 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
