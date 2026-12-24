import type { Metadata } from "next";
import Image from "next/image";
import LittleFoxNotifyForm from "@/components/LittleFoxNotifyForm";

const TITLE = "Little Fox's Journey: A Shamanic Tale";
const DESCRIPTION =
  "Coming January 20, 2027 from EVOKE Wellness: a gentle picture book for ages 4–8. Fox is not really a fox — he is a curious little boy, nicknamed by Grandma because he notices everything. On a pine-forest walk, Grandma teaches him to listen, thank, rest, help, and remember.";
const COVER_URL = "https://evokewellness.net/little-fox/cover";

export const metadata: Metadata = {
  title: "Little Fox's Journey: A Shamanic Tale — Coming January 20, 2027 | EVOKE Wellness",
  description: DESCRIPTION,
  keywords:
    "Little Fox's Journey, children's picture book, shamanism for kids, grandma and grandson book, nature mindfulness children, EVOKE Wellness book, ages 4-8 picture book",
  alternates: { canonical: "https://evokewellness.net/little-fox" },
  openGraph: {
    title: "Little Fox's Journey: A Shamanic Tale — Coming January 20, 2027",
    description: DESCRIPTION,
    url: "https://evokewellness.net/little-fox",
    siteName: "EVOKE Wellness",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: COVER_URL,
        width: 1200,
        height: 1200,
        alt: "Cover of Little Fox's Journey: A Shamanic Tale — Fox and Grandma walking hand in hand through a pine forest beside a river, with an owl watching from a branch.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Little Fox's Journey: A Shamanic Tale — Coming January 20, 2027",
    description: DESCRIPTION,
    images: [COVER_URL],
  },
};

const lessons = [
  {
    word: "Listen",
    teacher: "Owl",
    text: "Slow down and hear the forest — and your own heart — before you rush to answer.",
  },
  {
    word: "Thank",
    teacher: "The pinecone",
    text: "Ask before taking, and say thank you to the earth that gives.",
  },
  {
    word: "Rest",
    teacher: "Bear",
    text: "Feelings move like river water, and even busy little feet are allowed to rest.",
  },
  {
    word: "Help",
    teacher: "Small kindness",
    text: "Healing can be as simple as noticing who needs a gentle hand.",
  },
  {
    word: "Remember",
    teacher: "Ancestors & helping spirits",
    text: "You are connected, you are loved, and you never walk alone.",
  },
];

const details = [
  { label: "Release date", value: "January 20, 2027" },
  { label: "Ages", value: "4–8" },
  { label: "Pages", value: "24" },
  { label: "Formats", value: "Premium-color paperback · Ebook" },
  { label: "Paperback ISBN", value: "979-8-1681-6935-6" },
  { label: "Ebook ISBN", value: "979-8-1681-6936-3" },
  { label: "Published by", value: "EVOKE Wellness" },
];

export default function LittleFoxPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": "https://evokewellness.net/little-fox#book",
    name: TITLE,
    description: DESCRIPTION,
    url: "https://evokewellness.net/little-fox",
    image: COVER_URL,
    inLanguage: "en",
    numberOfPages: 24,
    datePublished: "2027-01-20",
    typicalAgeRange: "4-8",
    publisher: {
      "@type": "Organization",
      "@id": "https://evokewellness.net/#business",
      name: "EVOKE Wellness",
      url: "https://evokewellness.net",
    },
    workExample: [
      {
        "@type": "Book",
        bookFormat: "https://schema.org/Paperback",
        isbn: "979-8-1681-6935-6",
        datePublished: "2027-01-20",
        numberOfPages: 24,
        inLanguage: "en",
      },
      {
        "@type": "Book",
        bookFormat: "https://schema.org/EBook",
        isbn: "979-8-1681-6936-3",
        datePublished: "2027-01-20",
        numberOfPages: 24,
        inLanguage: "en",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero */}
      <section className="relative bg-ink overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(42,70,50,0.6),transparent_62%)]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-copper-400/60 to-transparent"
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-36 pb-20 md:pt-44 md:pb-28 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <figure className="md:col-span-5 order-1">
            <div className="relative aspect-square max-w-md mx-auto md:mx-0 rounded-2xl overflow-hidden ring-1 ring-copper-400/40 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
              <Image
                src="/little-fox/cover"
                alt="Cover of Little Fox's Journey: A Shamanic Tale — Fox, a little boy in a rust-orange hoodie, and Grandma walking hand in hand through a pine forest beside a river, with an owl watching from a branch."
                fill
                priority
                unoptimized
                className="object-cover"
                sizes="(min-width: 768px) 40vw, 90vw"
              />
            </div>
          </figure>

          <div className="md:col-span-7 order-2 text-center md:text-left">
            <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-5">
              EVOKE Wellness · Children&apos;s Picture Book
            </p>
            <h1 className="font-serif text-5xl md:text-7xl text-parchment-50 leading-[1.05] mb-4">
              Little Fox&apos;s <span className="italic text-copper-300">Journey</span>
            </h1>
            <p className="font-serif italic text-2xl text-parchment-100/85 mb-7">
              A Shamanic Tale
            </p>
            <p className="inline-block border border-copper-400/50 text-copper-300 text-sm font-semibold tracking-wide px-5 py-2 rounded-full mb-8">
              Coming January 20, 2027
            </p>
            <p className="text-parchment-100/80 text-lg leading-relaxed max-w-xl mx-auto md:mx-0 mb-6">
              Fox is not really a fox. Fox is a curious little boy, nicknamed
              by Grandma because he notices everything.
            </p>
            <p className="text-parchment-100/70 leading-relaxed max-w-xl mx-auto md:mx-0 mb-10">
              On a gentle walk through the pines, Grandma teaches him about
              shamanism through nature — Owl and listening, River and
              feelings, Bear and rest, gratitude for the earth, ancestors and
              helping spirits, and the quiet power of kindness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#notify"
                className="bg-copper-400 text-ink text-sm font-semibold px-9 py-4 rounded-full hover:bg-copper-300 transition-colors text-center"
              >
                Notify me at release
              </a>
              <a
                href="#lessons"
                className="border border-parchment-100/30 text-parchment-50 text-sm font-medium px-9 py-4 rounded-full hover:border-copper-300 hover:text-copper-300 transition-colors text-center"
              >
                The five lessons
              </a>
            </div>
            <p className="text-parchment-100/50 text-sm mt-8">
              Ages 4–8 · 24-page premium-color paperback + ebook · Published
              by EVOKE Wellness
            </p>
          </div>
        </div>
      </section>

      {/* Five lessons */}
      <section id="lessons" className="py-24 bg-parchment-50 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-copper-500 text-xs font-semibold tracking-[0.3em] uppercase mb-4">
            Grandma&apos;s teaching
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-forest-900 leading-tight max-w-3xl mb-6">
            Five small ways to{" "}
            <span className="italic text-copper-500">move through the world.</span>
          </h2>
          <p className="text-forest-900/70 text-lg leading-relaxed max-w-2xl mb-14">
            Soft and safe for young readers — no scary cave, no lost shadow.
            Just a boy, his grandma, and a forest full of teachers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-forest-900/15">
            {lessons.map((l, i) => (
              <article
                key={l.word}
                className="flex flex-col py-10 pr-6 border-b lg:border-b-0 border-forest-900/15 lg:border-l lg:first:border-l-0 lg:pl-6 lg:first:pl-0"
              >
                <p className="text-copper-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                  {String(i + 1).padStart(2, "0")} · {l.teacher}
                </p>
                <h3 className="font-serif text-3xl text-forest-900 mb-3">{l.word}</h3>
                <p className="text-forest-900/70 text-sm leading-relaxed">{l.text}</p>
              </article>
            ))}
          </div>
          <blockquote className="mt-16 text-center">
            <p className="font-serif italic text-2xl md:text-3xl text-forest-900 leading-relaxed max-w-2xl mx-auto">
              &ldquo;May you listen like Owl. May you flow like River. May you
              rest like Bear. May you thank the earth that holds you.&rdquo;
            </p>
            <cite className="not-italic text-sm text-forest-900/55 block mt-4">
              — from the closing blessing
            </cite>
          </blockquote>
        </div>
      </section>

      {/* Details + wholesale */}
      <section className="py-24 bg-forest-900">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-4">
              Book details
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-parchment-50 leading-tight mb-10">
              For families, classrooms,{" "}
              <span className="italic text-copper-300">and quiet bedtimes.</span>
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="py-4 border-b border-white/10"
                >
                  <dt className="text-xs font-semibold tracking-[0.2em] uppercase text-parchment-100/50 mb-1">
                    {d.label}
                  </dt>
                  <dd className="text-parchment-50 font-medium">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="md:col-span-5">
            <div className="border border-copper-400/30 rounded-2xl p-8 bg-ink/40">
              <p className="text-copper-300 text-xs font-semibold tracking-[0.3em] uppercase mb-4">
                Bookstores · Libraries · Schools
              </p>
              <h3 className="font-serif text-2xl text-parchment-50 mb-4">
                Wholesale ordering through Ingram
              </h3>
              <p className="text-parchment-100/70 text-sm leading-relaxed mb-4">
                After release and final proof approval,{" "}
                <em>Little Fox&apos;s Journey</em> will be orderable wholesale
                through Ingram using the ISBNs listed here — paperback{" "}
                979-8-1681-6935-6 and ebook 979-8-1681-6936-3.
              </p>
              <p className="text-parchment-100/70 text-sm leading-relaxed">
                Planning a storytime, classroom set, or local display? Email{" "}
                <a
                  href="mailto:evokewellness719@gmail.com"
                  className="text-copper-300 underline underline-offset-4 decoration-copper-400/50 hover:decoration-copper-300"
                >
                  evokewellness719@gmail.com
                </a>{" "}
                and we&apos;ll help you get ready for January 20, 2027.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Notify */}
      <section id="notify" className="py-24 bg-parchment-50 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-6">
            <p className="text-copper-500 text-xs font-semibold tracking-[0.3em] uppercase mb-4">
              Coming January 20, 2027
            </p>
            <h2 className="font-serif text-4xl md:text-6xl text-forest-900 leading-tight mb-6">
              Walk with Fox{" "}
              <span className="italic text-copper-500">from day one.</span>
            </h2>
            <p className="text-forest-900/70 text-lg leading-relaxed max-w-xl mb-6">
              Join the release list and we&apos;ll send one email when the
              paperback and ebook are available — no preorder, no payment,
              nothing to buy yet.
            </p>
            <p className="text-forest-900/60 leading-relaxed max-w-xl">
              Listen, thank, rest, help, remember. That&apos;s the whole
              journey — and it starts January 20, 2027.
            </p>
          </div>
          <div className="md:col-span-6">
            <LittleFoxNotifyForm />
          </div>
        </div>
      </section>
    </>
  );
}
