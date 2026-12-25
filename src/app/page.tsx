import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Globe2,
  Layers,
  MessageCircle,
  Palette,
  Scissors,
  Tag,
} from "lucide-react";
import { HeroShowcase } from "@/components/HeroShowcase";
import { Reveal } from "@/components/Reveal";
import {
  PRODUCTS,
  THREAD_SHADE_CARDS,
  getProductEnquiryUrl,
} from "@/data/catalog";
import { siteConfig } from "@/data/siteConfig";

const EXPORT_MARKETS = [
  "Paris",
  "Milan",
  "London",
  "New York",
  "Dubai",
  "Tokyo",
  "Zurich",
  "Sydney",
  "Madrid",
  "Toronto",
  "Singapore",
  "Riyadh",
];

const COLLECTION_CARDS = [
  {
    name: "Cashmere",
    count: "4 Styles",
    image: "/images/catalog/cashmere/item-01.jpg",
    subtitle: "Jacquard paisleys, checks & striped stoles",
    pos: "object-top",
  },
  {
    name: "Silk Cashmere",
    count: "4 Styles",
    image: "/images/catalog/silk-cashmere/item-06.jpg",
    subtitle: "Mulberry silk & cashmere ceremonial wraps",
    pos: "object-top",
  },
  {
    name: "Pashmina",
    count: "4 Styles",
    image: "/images/catalog/pashmina/item-01.jpg",
    subtitle: "Sozni needlework & Kani weave shawls",
    pos: "object-top",
  },
  {
    name: "Kaftans",
    count: "4 Styles",
    image: "/images/catalog/kaftans/item-01.jpg",
    subtitle: "Resort & formal Kashmiri Ari kaftans",
    pos: "object-top",
  },
  {
    name: "Ponchos & Capes",
    count: "4 Styles",
    image: "/images/catalog/ponchos/item-01.jpg",
    subtitle: "Fur-collared winter capes & knit ponchos",
    pos: "object-top",
  },
  {
    name: "Fur & Laces",
    count: "4 Styles",
    image: "/images/catalog/fur-laces/item-01.jpg",
    subtitle: "Chantilly lace & herringbone fur wraps",
    pos: "object-top",
  },
];

const TIMELINE = [
  {
    year: "1970",
    title: "Foundation in Kashmir",
    detail: "Established family looms specializing in fine Pashmina & cashmere weaves.",
  },
  {
    year: "1990s",
    title: "Global Wholesale Expansion",
    detail: "Expanded into European, Middle Eastern, and North American boutique supply.",
  },
  {
    year: "2000s",
    title: "New Delhi Export House & OEM",
    detail: "Launched dedicated Lajpat Nagar export desk with full private-label tagging.",
  },
  {
    year: "Today",
    title: "63+ Countries Worldwide",
    detail: "Six core export lines with 120+ OEKO-TEX AZO-free embroidery yarn shades.",
  },
];

export default function HomePage() {
  const featured = [
    PRODUCTS[0], // Cashmere
    PRODUCTS[7], // Silk Cashmere terracotta
    PRODUCTS[8], // Pashmina noir & gold
    PRODUCTS[12], // Kaftans obsidian duo
  ];

  return (
    <>
      {/* Full-Height Interactive Maison Hero */}
      <HeroShowcase />

      {/* Subtle Global Export Markets Marquee */}
      <div className="overflow-hidden border-b border-rule bg-paper py-3.5">
        <div className="kti-marquee-track flex items-center gap-10 whitespace-nowrap text-[11px] font-medium tracking-[0.26em] text-steel uppercase">
          {[...EXPORT_MARKETS, ...EXPORT_MARKETS].map((city, idx) => (
            <span key={`${city}-${idx}`} className="inline-flex items-center gap-10">
              <span>{city}</span>
              <span className="h-1 w-1 rounded-full bg-brass" />
            </span>
          ))}
        </div>
      </div>

      {/* 3-Column Manufacturer Pillars */}
      <section className="border-b border-rule bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-rule px-5 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          <Reveal className="flex gap-4 py-10 md:px-8 md:first:pl-0">
            <Scissors className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
            <div>
              <h2 className="font-serif text-base font-bold text-ink">
                In-House Design &amp; Weaving
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-steel">
                Seasonal Kashmiri weaves, Sozni &amp; Ari embroidery, and
                bespoke colourways developed directly from buyer tech packs.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={80} className="flex gap-4 py-10 md:px-8">
            <Layers className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
            <div>
              <h2 className="font-serif text-base font-bold text-ink">
                OEM &amp; Private-Label Factory
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-steel">
                Kashmir (Industrial Estate) production with woven brand tags,
                size labels, wash-care tags &amp; export retail packaging.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={160} className="flex gap-4 py-10 md:px-8 md:last:pr-0">
            <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
            <div>
              <h2 className="font-serif text-base font-bold text-ink">
                Exporting to 63+ Countries
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-steel">
                Dedicated New Delhi export house handling global wholesale,
                boutique assortments, and worldwide courier or air freight.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Asymmetric Editorial Lookbook — 6 Core Collections */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-rule pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-crimson uppercase">
                <span className="h-px w-6 bg-crimson" />
                The Collections
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-bold text-ink sm:text-4xl">
                Six Signature Export Lines
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-navy uppercase transition hover:text-crimson"
            >
              Browse All 24 Styles
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTION_CARDS.map((col, idx) => (
            <Reveal key={col.name} delayMs={idx * 60}>
              <Link
                href={`/products?category=${encodeURIComponent(col.name)}`}
                className="group relative block aspect-[3/4] overflow-hidden bg-navy"
              >
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className={`object-cover ${col.pos} transition duration-1000 ease-out group-hover:scale-105`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-transparent opacity-90 transition duration-500 group-hover:opacity-95" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.2em] text-brass uppercase">
                    <span>{col.count}</span>
                    <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    {col.subtitle}
                  </p>
                  <span className="mt-4 block h-px w-8 bg-brass transition-all duration-500 group-hover:w-full" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Since 1970 Maison Heritage & Milestone Timeline */}
      <section className="border-y border-rule bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full border border-brass/50 sm:block" />
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-white p-3">
                <Image
                  src="/images/brand/about-1.png"
                  alt="Kashmir Textile Industries heritage shawls"
                  fill
                  className="bg-paper object-contain"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-crimson uppercase">
              <span className="h-px w-6 bg-crimson" />
              Maison Heritage · Since 1970
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-ink sm:text-4xl">
              Crafted on Kashmir Looms. Delivered to the World.
            </h2>
            <p className="mt-5 text-sm leading-[1.85] text-steel sm:text-[15px]">
              Founded in 1970, Kashmir Textile Industries unites generations of
              master artisans in Kashmir (Industrial Estate) with modern export
              management at our Lajpat Nagar 2, New Delhi office. Every order is
              tailored to exact buyer dimensions, colours, private-label woven
              tags, and export wash-care specifications.
            </p>

            {/* 4-Stage Heritage Timeline */}
            <div className="mt-8 grid gap-5 border-t border-rule pt-7 sm:grid-cols-2">
              {TIMELINE.map((item) => (
                <div key={item.year} className="border-l-2 border-brass pl-4">
                  <p className="font-serif text-lg font-bold text-ink">
                    {item.year}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-crimson uppercase">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-steel">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 border border-rule bg-white p-4">
                <Tag className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-ink uppercase">
                    Private-Label Ready
                  </p>
                  <p className="mt-0.5 text-xs text-steel">
                    Custom brand tags, size labels &amp; retail packaging.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 border border-rule bg-white p-4">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-ink uppercase">
                    Export QC Standard
                  </p>
                  <p className="mt-0.5 text-xs text-steel">
                    Fibre purity, dye fastness &amp; finishing checks.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-navy px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition hover:bg-navy-light"
              >
                Company Profile
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/private-label"
                className="inline-flex items-center gap-2 border border-navy px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-navy uppercase transition hover:bg-navy hover:text-white"
              >
                OEM &amp; Private Label
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Export Styles — Gallery-Grade Minimalist Cards */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-rule pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-crimson uppercase">
                <span className="h-px w-6 bg-crimson" />
                Curated Selection
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-bold text-ink sm:text-4xl">
                Featured Wholesale Pieces
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-navy uppercase transition hover:text-crimson"
            >
              View Full Catalogue
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[3/4] overflow-hidden bg-paper"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <span className="absolute left-3 top-3 bg-navy/90 px-2.5 py-1 text-[9px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm">
                    {product.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col pt-4">
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase">
                    <span className="text-steel">{product.code}</span>
                    <span className="text-crimson">{product.availability}</span>
                  </div>
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="mt-1.5 font-serif text-base font-bold leading-snug text-ink transition group-hover:text-crimson">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-steel">
                    {product.tagline}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-rule pt-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-[11px] font-semibold tracking-[0.15em] text-navy uppercase transition hover:text-crimson"
                    >
                      View Specs →
                    </Link>
                    <a
                      href={getProductEnquiryUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.15em] text-crimson uppercase transition hover:text-crimson-dark"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Quote
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dark Luxury Shade Card Band */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-6">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-brass uppercase">
              <Palette className="h-4 w-4" />
              OEKO-TEX Standard 100 · AZO-Free
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl">
              120+ Viscose Thread Shades for Custom Embroidery
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-[1.8] text-white/75">
              Match your brand&apos;s exact seasonal palette. Inspect our
              official high-resolution thread shade charts and quote exact shade
              numbers with any OEM or bulk enquiry.
            </p>
            <Link
              href="/shade-cards"
              className="mt-7 inline-flex items-center gap-2.5 bg-brass px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-navy uppercase transition hover:bg-brass-light"
            >
              Inspect Shade Cards
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <Reveal delayMs={120} className="grid grid-cols-2 gap-4 lg:col-span-6">
            {THREAD_SHADE_CARDS.slice(1, 3).map((card) => (
              <Link
                key={card.id}
                href="/shade-cards"
                className="group overflow-hidden border border-brass/30 bg-white p-1.5 transition hover:border-brass"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="aspect-[3/4] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Refined B2B Closing Invitation */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 border border-rule bg-paper p-8 sm:p-12 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-crimson uppercase">
                Private Consultation
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Schedule a Sample Review or Request Wholesale Pricing
              </h2>
              <p className="mt-2 text-sm text-steel">
                {siteConfig.officeAddress} · {siteConfig.phoneMainDisplay} ·{" "}
                {siteConfig.email}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2.5 bg-navy px-8 py-4 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition hover:bg-crimson"
            >
              Contact Export Desk
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
