import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Globe2,
  Layers,
  MessageCircle,
  Palette,
  Scissors,
  Tag,
} from "lucide-react";
import { PRODUCTS, THREAD_SHADE_CARDS, getProductEnquiryUrl } from "@/data/catalog";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

const COLLECTION_CARDS = [
  {
    name: "Cashmere",
    image: "/images/catalog/cashmere/item-01.jpg",
    subtitle: "Jacquard paisleys, checks & striped stoles",
  },
  {
    name: "Silk Cashmere",
    image: "/images/catalog/silk-cashmere/item-06.jpg",
    subtitle: "Mulberry silk & cashmere ceremonial wraps",
  },
  {
    name: "Pashmina",
    image: "/images/catalog/pashmina/item-01.jpg",
    subtitle: "Sozni needlework & Kani weave shawls",
  },
  {
    name: "Kaftans",
    image: "/images/catalog/kaftans/item-01.jpg",
    subtitle: "Resort & formal Kashmiri Ari kaftans",
  },
  {
    name: "Ponchos & Capes",
    image: "/images/catalog/ponchos/item-01.jpg",
    subtitle: "Fur-collared winter capes & knit ponchos",
  },
  {
    name: "Fur & Laces",
    image: "/images/catalog/fur-laces/item-01.jpg",
    subtitle: "Chantilly lace & herringbone fur wraps",
  },
];

export default function HomePage() {
  const featured = [
    PRODUCTS[0], // Cashmere
    PRODUCTS[4], // Silk Cashmere
    PRODUCTS[8], // Pashmina
    PRODUCTS[12], // Kaftans
  ];

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I'd like to discuss wholesale / B2B export requirements.`
  );

  return (
    <>
      {/* Corporate Full-Width Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/brand/hero-1.jpg"
            alt="Kashmir Textile Industries embroidery and loom weaves"
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/75" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-7">
            <p className="inline-block border-l-2 border-crimson pl-3 text-xs font-semibold tracking-[0.2em] text-brass uppercase">
              Manufacturers &amp; Exporters Since {siteConfig.establishedYear}
            </p>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.15] text-white sm:text-5xl">
              Kashmiri Shawls, Silk Cashmere &amp; Global Export Apparel
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              Producing authentic Pashmina, Cashmere, Silk Cashmere, Embroidered
              Kaftans, Ponchos, and Fur &amp; Lace wraps from Kashmir for global
              fashion houses, department stores, and boutiques across{" "}
              <strong className="text-white">63+ countries</strong>.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-crimson px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-crimson-dark"
              >
                Explore 24 Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/35 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-white hover:text-navy"
              >
                <MessageCircle className="h-4 w-4" />
                Request B2B Quote
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:max-w-lg">
              <div>
                <p className="font-serif text-xl font-bold text-white sm:text-2xl">
                  1970
                </p>
                <p className="mt-0.5 text-[11px] text-white/65">Established</p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-white sm:text-2xl">
                  63+
                </p>
                <p className="mt-0.5 text-[11px] text-white/65">
                  Export Countries
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-white sm:text-2xl">
                  OEM
                </p>
                <p className="mt-0.5 text-[11px] text-white/65">
                  Private Label Ready
                </p>
              </div>
            </div>
          </div>

          {/* Real Product Photography Triad */}
          <div className="hidden grid-cols-2 gap-3 lg:col-span-5 lg:grid">
            <div className="relative aspect-[3/4] overflow-hidden border border-white/15 bg-navy-light">
              <Image
                src="/images/catalog/pashmina/item-01.jpg"
                alt="Noir and Gold Sozni Pashmina Shawl"
                fill
                priority
                className="object-cover object-top"
                sizes="260px"
              />
            </div>
            <div className="mt-6 space-y-3">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-navy-light">
                <Image
                  src="/images/catalog/kaftans/item-01.jpg"
                  alt="Embroidered Resort Kaftans"
                  fill
                  className="object-cover object-top"
                  sizes="260px"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-navy-light">
                <Image
                  src="/images/catalog/pashmina/item-02.jpg"
                  alt="Heritage Kani Pashmina Shawl"
                  fill
                  className="object-cover object-center"
                  sizes="260px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Capabilities Strip */}
      <section className="border-b border-rule bg-paper">
        <div className="mx-auto grid max-w-7xl divide-y divide-rule px-5 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          <div className="flex gap-4 py-8 md:px-6 md:first:pl-0">
            <Scissors className="mt-0.5 h-6 w-6 shrink-0 text-crimson" />
            <div>
              <h2 className="font-serif text-base font-bold text-ink">
                We Design &amp; Develop
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-steel">
                Seasonal Kashmiri weaves, Sozni &amp; Ari embroidery, and custom
                colourways developed from your tech packs or shade cards.
              </p>
            </div>
          </div>
          <div className="flex gap-4 py-8 md:px-6">
            <Layers className="mt-0.5 h-6 w-6 shrink-0 text-crimson" />
            <div>
              <h2 className="font-serif text-base font-bold text-ink">
                We Manufacture In-House
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-steel">
                Factory operations in Kashmir (Industrial Estate) supplying
                consistent bulk quality with custom brand, size, and wash-care
                tags.
              </p>
            </div>
          </div>
          <div className="flex gap-4 py-8 md:px-6 md:last:pr-0">
            <Globe2 className="mt-0.5 h-6 w-6 shrink-0 text-crimson" />
            <div>
              <h2 className="font-serif text-base font-bold text-ink">
                We Export Globally
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-steel">
                Export house office in Lajpat Nagar, New Delhi serving wholesale
                buyers, retailers, and private labels in 63+ countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Product Collections */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-crimson uppercase">
              Our Export Lines
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Six Core Product Collections
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy uppercase hover:text-crimson"
          >
            Browse Full Catalogue
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTION_CARDS.map((col) => (
            <Link
              key={col.name}
              href={`/products?category=${encodeURIComponent(col.name)}`}
              className="group relative flex flex-col overflow-hidden border border-rule bg-white transition hover:border-navy hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper">
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink group-hover:text-crimson">
                    {col.name}
                  </h3>
                  <p className="mt-1 text-xs text-steel">{col.subtitle}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-navy transition group-hover:translate-x-1 group-hover:text-crimson" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Who We Are — Split Heritage Section */}
      <section className="border-y border-rule bg-paper py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-white p-2 shadow-sm">
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src="/images/brand/about-1.png"
                  alt="Kashmir Textile Industries heritage shawls"
                  fill
                  className="object-contain bg-paper"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-crimson uppercase">
              Who We Are
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-4xl">
              Kashmir Textile Industries — In Market Since 1970
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-steel sm:text-base">
              With over five decades of manufacturing heritage, Kashmir Textile
              Industries produces fine Cashmere Shawls, Silk Cashmere wraps,
              Pashminas, Kaftans, Ponchos, and Fur &amp; Lace accessories for
              international buyers in more than 63 countries.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-steel sm:text-base">
              Our production facility operates from Kashmir (Industrial Estate)
              while our dedicated export office in Lajpat Nagar 2, New Delhi
              coordinates custom designs, sizing, colour matching, private-label
              tags, and worldwide shipping.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 border border-rule bg-white p-4">
                <Tag className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                <div>
                  <p className="text-xs font-bold text-ink uppercase">
                    Custom Brand &amp; Care Tags
                  </p>
                  <p className="mt-1 text-xs text-steel">
                    Shipped under your brand name, size labels &amp; wash care.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 border border-rule bg-white p-4">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                <div>
                  <p className="text-xs font-bold text-ink uppercase">
                    Export-Standard QC
                  </p>
                  <p className="mt-1 text-xs text-steel">
                    Consistent fibre purity, colour fastness &amp; finishing.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-navy-light"
              >
                Read Company Profile
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/private-label"
                className="inline-flex items-center gap-2 rounded-sm border border-navy px-6 py-3 text-xs font-semibold tracking-wider text-navy uppercase hover:bg-navy hover:text-white"
              >
                OEM &amp; Private Label
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Export Styles */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-crimson uppercase">
              Buyer Highlights
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Featured Wholesale Styles
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy uppercase hover:text-crimson"
          >
            View All 24 Styles
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col border border-rule bg-white transition hover:border-navy/40 hover:shadow-md"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative aspect-[3/4] overflow-hidden bg-paper"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="absolute left-0 top-3 bg-navy px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
                  {product.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[10px] font-semibold tracking-wider text-steel">
                  {product.code}
                </span>
                <Link href={`/products/${product.slug}`}>
                  <h3 className="mt-1 font-serif text-base font-bold leading-snug text-ink group-hover:text-crimson">
                    {product.name}
                  </h3>
                </Link>
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-rule pt-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center justify-center rounded-sm border border-navy py-2 text-[11px] font-semibold tracking-wider text-navy uppercase hover:bg-navy hover:text-white"
                  >
                    Specs
                  </Link>
                  <a
                    href={getProductEnquiryUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-sm bg-crimson py-2 text-[11px] font-semibold tracking-wider text-white uppercase hover:bg-crimson-dark"
                  >
                    Quote
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Shade Card Banner */}
      <section className="border-y border-rule bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brass uppercase">
              <Palette className="h-4 w-4" />
              Custom Embroidery Yarn Reference
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
              120+ OEKO-TEX Standard 100 AZO-Free Thread Shades
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
              Need custom embroidery colours matching your seasonal lookbook?
              Inspect our official Viscose Rayon thread shade cards and quote
              exact shade codes with your bulk enquiry.
            </p>
            <Link
              href="/shade-cards"
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-crimson px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-crimson-dark"
            >
              Open Shade Cards
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {THREAD_SHADE_CARDS.slice(1, 3).map((card) => (
              <Link
                key={card.id}
                href="/shade-cards"
                className="overflow-hidden border border-white/20 bg-white p-1"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final B2B Quote Band */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border border-rule bg-paper p-8 md:flex-row md:items-center lg:p-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-crimson uppercase">
              Direct Export Desk
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-ink">
              Ready to Request Wholesale Pricing or Custom Samples?
            </h2>
            <p className="mt-1 text-sm text-steel">
              New Delhi Export Office: {siteConfig.officeAddress} ·{" "}
              {siteConfig.phoneMainDisplay}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-navy px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-navy-light"
          >
            Contact Export Desk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
