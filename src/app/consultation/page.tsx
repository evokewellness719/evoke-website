import type { Metadata } from "next";
import Link from "next/link";
import ConsultationForm from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Herbalist Consultation in Colorado Springs, CO | Free 15-Minute Intro | EVOKE Wellness",
  description: "Book a free 15-minute intro call with Joe Olivarez, herbalist and founder of EVOKE Wellness in Old Colorado City, Colorado Springs. In-depth holistic wellness consultations, in person or virtual, with secure intake forms through Healthie.",
  keywords: "herbalist consultation Colorado Springs, herbal consultation Colorado Springs, holistic wellness consultation Colorado Springs, herbalist Old Colorado City, free intro call herbalist, EVOKE Wellness consultation",
  alternates: { canonical: "https://evokewellness.net/consultation" },
  openGraph: {
    title: "Herbalist Consultation in Colorado Springs | Free 15-Minute Intro | EVOKE Wellness",
    description: "Start with a free 15-minute intro call with Joe Olivarez of EVOKE Wellness, Old Colorado City. In-depth holistic wellness consultations in person or virtual.",
    url: "https://evokewellness.net/consultation",
    siteName: "EVOKE Wellness",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Herbalist Consultation in Colorado Springs | EVOKE Wellness",
    description: "Free 15-minute intro call, then an in-depth holistic wellness consultation with secure intake forms. In person in Old Colorado City or virtual.",
  },
};

const BOOK_URL = "https://secure.gethealthie.com/users/sign_in";

const faqs = [
  { q: "What is the free 15-minute intro call?", a: "A short, no-pressure conversation with Joe Olivarez, founder of EVOKE Wellness. You talk through your goals, your routine, and what kind of support you are looking for, and whether a full in-depth consultation is the right next step. There is no obligation to book anything after it." },
  { q: "What happens in a full herbalist consultation in Colorado Springs?", a: "Before your appointment you complete secure intake forms through Healthie covering your lifestyle, sleep, stress, nutrition, daily routine, and wellness goals. Joe reviews your forms ahead of time, then you meet in person in Old Colorado City or virtually for an in-depth conversation and a personalized wellness plan rooted in herbal traditions, everyday habits, and current research." },
  { q: "Do I need to fill out forms before a consultation?", a: "Yes, for a full consultation. The intake forms are what make the session in-depth instead of surface-level, and they let Joe prepare before you meet. The free 15-minute intro call only needs the short request form on this page — please do not send detailed health history through it." },
  { q: "How much does a consultation cost?", a: "The 15-minute intro call is free. An in-depth initial consultation is $100, and follow-up consultations are $50. Products, herbs, or supplements are separate from consultation fees." },
  { q: "Can you order labs?", a: "Yes — actual lab testing is available where appropriate through practitioner platforms and licensed lab partners, including Rupa Health. Joe can help you decide whether labs make sense for your wellness goals, arrange ordering through the appropriate platform, and review results with you in consultation for wellness education and planning. Lab availability varies by test and state, lab fees are separate from consultation fees, and results do not replace diagnosis or treatment from your physician or other qualified healthcare provider." },
  { q: "What do your NPI numbers mean?", a: "EVOKE Wellness holds both an individual Type 1 NPI (Joe Olivarez, NPI 1346198488) and an organizational Type 2 NPI for the practice. That practitioner standing supports access to professional dispensaries and lab-ordering platforms. Client intake and records are handled through secure, HIPAA-compliant systems, including Healthie." },
  { q: "Is EVOKE Wellness affiliated with an addiction-treatment chain?", a: "No. EVOKE Wellness — The Modern Apothecary is a locally owned herbal apothecary and integrated-healing practice in Old Colorado City, Colorado Springs, founded by herbalist Joe Olivarez. It is not an addiction-treatment center and is not affiliated with any addiction-treatment chain or similarly named addiction-treatment business." },
  { q: "Is this medical care?", a: "No. EVOKE Wellness offers general wellness education and support as a complementary and alternative health care practice in Colorado. Services are not intended to diagnose, treat, cure, or prevent any disease and do not replace care from your physician or other qualified healthcare provider." },
];

export default function Consultation() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Herbalist Consultation — EVOKE Wellness",
        serviceType: "Holistic wellness consultation",
        provider: { "@type": "LocalBusiness", "@id": "https://evokewellness.net/#business", name: "EVOKE Wellness — The Modern Apothecary", url: "https://evokewellness.net", telephone: "(719) 323-4691", email: "evokewellness719@gmail.com", address: { "@type": "PostalAddress", streetAddress: "2627 W Colorado Ave", addressLocality: "Colorado Springs", addressRegion: "CO", postalCode: "80904", addressCountry: "US" } },
        areaServed: ["Colorado Springs", "Old Colorado City", "Monument", "Manitou Springs"],
        url: "https://evokewellness.net/consultation",
        description: "Free 15-minute intro call and in-depth holistic wellness consultations with herbalist Joe Olivarez, in person in Old Colorado City, Colorado Springs or virtual, with secure intake forms through Healthie.",
        offers: [
          { "@type": "Offer", name: "Free 15-minute intro call", price: "0", priceCurrency: "USD" },
          { "@type": "Offer", name: "In-depth initial consultation", price: "100", priceCurrency: "USD" },
          { "@type": "Offer", name: "Follow-up consultation", price: "50", priceCurrency: "USD" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="pt-40 pb-16 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-gold-600 text-xs font-medium tracking-[0.25em] uppercase mb-5">Herbalist Consultation · Colorado Springs</p>
          <h1 className="font-serif text-5xl md:text-6xl text-brown-800 leading-tight mb-6">Not sure where to start? Start with a conversation.</h1>
          <p className="text-brown-600 text-lg leading-relaxed max-w-xl mx-auto">
            Book a <strong>free 15-minute intro call</strong> with Joe Olivarez, herbalist and founder of EVOKE Wellness in Old Colorado City. We&apos;ll talk through your goals and whether an in-depth holistic wellness consultation is the right next step. No pressure, no obligation. In person or virtual.
          </p>
          <a href="#request" className="inline-block mt-8 bg-brown-700 text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-brown-800 transition-colors">Request my free intro call</a>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-brown-800 mb-10 text-center">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-cream-50 border border-cream-200 rounded-2xl p-8">
              <p className="text-gold-600 text-xs font-medium tracking-[0.2em] uppercase mb-3">Step 1 · Free</p>
              <h3 className="font-serif text-2xl text-brown-800 mb-3">15-minute intro call</h3>
              <p className="text-brown-600 text-sm leading-relaxed">Fill out the short form below. Joe replies to confirm a time, and you talk through what you&apos;re looking for and what kind of support fits your actual life.</p>
            </div>
            <div className="bg-cream-50 border border-cream-200 rounded-2xl p-8">
              <p className="text-gold-600 text-xs font-medium tracking-[0.2em] uppercase mb-3">Step 2 · Forms</p>
              <h3 className="font-serif text-2xl text-brown-800 mb-3">Secure intake forms</h3>
              <p className="text-brown-600 text-sm leading-relaxed">If you book a full consultation, you&apos;ll complete in-depth intake forms through Healthie first — lifestyle, sleep, stress, nutrition, routine, and goals — so Joe can review and prepare before you meet.</p>
            </div>
            <div className="bg-cream-50 border border-cream-200 rounded-2xl p-8">
              <p className="text-gold-600 text-xs font-medium tracking-[0.2em] uppercase mb-3">Step 3 · In-Depth</p>
              <h3 className="font-serif text-2xl text-brown-800 mb-3">Your consultation &amp; plan</h3>
              <p className="text-brown-600 text-sm leading-relaxed">An in-depth, whole-person conversation in Old Colorado City or virtual, ending with a personalized wellness plan rooted in herbal traditions, everyday habits, and current research. In-depth initial consultation $100, follow-ups $50.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 text-center">
            <div className="border border-cream-200 rounded-2xl p-6"><p className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-2">Intro Call</p><p className="font-serif text-3xl text-brown-800">Free</p><p className="text-brown-600 text-sm mt-2">15 minutes, no obligation</p></div>
            <div className="border border-cream-200 rounded-2xl p-6"><p className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-2">In-Depth Initial</p><p className="font-serif text-3xl text-brown-800">$100</p><p className="text-brown-600 text-sm mt-2">Intake forms, review, consultation &amp; personalized plan</p></div>
            <div className="border border-cream-200 rounded-2xl p-6"><p className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-2">Follow-Up</p><p className="font-serif text-3xl text-brown-800">$50</p><p className="text-brown-600 text-sm mt-2">Check in, adjust, keep going</p></div>
          </div>
          <p className="text-center text-brown-600 text-sm mt-10">
            Already a client, or ready to book directly?{" "}
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-gold-600">Sign in to Healthie</a>
            {" "}· Explore <Link href="/services" className="underline underline-offset-4 hover:text-gold-600">all EVOKE services</Link>
          </p>
        </div>
      </section>

      <section className="py-20 bg-ink">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-5">Practitioner access · Labs · Secure records</p>
          <h2 className="font-serif text-3xl md:text-4xl text-parchment-50 mb-6">Real labs. Professional access. <span className="italic text-copper-300">Your information protected.</span></h2>
          <p className="text-parchment-100/75 leading-relaxed max-w-2xl mx-auto mb-5">
            EVOKE Wellness holds both an <strong className="text-parchment-50">individual Type 1 NPI</strong> (Joe Olivarez, NPI 1346198488) and an <strong className="text-parchment-50">organizational Type 2 NPI</strong> for the practice. That standing gives us practitioner access to professional dispensaries and lab platforms — including <strong className="text-parchment-50">actual lab ordering</strong> where appropriate through practitioner platforms and licensed lab partners, with results reviewed together in consultation.
          </p>
          <p className="text-parchment-100/60 text-sm leading-relaxed max-w-2xl mx-auto">
            Client intake and records are handled through secure, HIPAA-compliant systems, including Healthie. Lab availability varies by test and state, and lab fees are separate from consultation fees. Lab review at EVOKE is for wellness education and planning and does not replace diagnosis or treatment from your physician or other qualified healthcare provider.
          </p>
        </div>
      </section>

      <section id="request" className="py-20 bg-cream-50 scroll-mt-24">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-brown-800 mb-4 text-center">Request your free 15-minute intro call</h2>
          <p className="text-brown-600 leading-relaxed mb-10 text-center">Two minutes to fill out. Joe replies within 1–2 business days to confirm a time.</p>
          <ConsultationForm />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-brown-800 mb-10 text-center">Questions, answered</h2>
          <div className="space-y-8">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-serif text-xl text-brown-800 mb-2">{f.q}</h3>
                <p className="text-brown-600 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-brown-500 text-xs leading-relaxed mt-14 text-center">
            EVOKE Wellness offers general wellness education and support. Our services and products are not intended to diagnose, treat, cure, or prevent any disease, and they do not replace care from your physician or other qualified healthcare provider. Please talk with your healthcare provider about your individual needs, including before using herbal products alongside medication.
          </p>
        </div>
      </section>
    </>
  );
}
