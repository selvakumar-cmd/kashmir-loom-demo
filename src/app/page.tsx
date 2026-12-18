import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { CatalogGrid } from "@/components/CatalogGrid";
import { EnquiryForm } from "@/components/EnquiryForm";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

const CATEGORY_HIGHLIGHTS = [
  {
    name: "Shawls",
    subtitle: "Sozni Pashmina & Kani Jamawar",
    description:
      "Hand-spun cashmere and traditional wooden-bobbin weaves crafted over months.",
  },
  {
    name: "Kaleens",
    subtitle: "Hand-Knotted Silk & Wool Carpets",
    description:
      "Fine-knot heirloom floor pieces in floral medallion and botanical motifs.",
  },
  {
    name: "Clothes",
    subtitle: "Heritage Pherans & Artisanal Apparel",
    description:
      "Tailored wool and raw-silk silhouettes adorned with Ari, Tilla & Chinar needlework.",
  },
];

export default function HomePage() {
  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hi! I visited ${siteConfig.brandName} and would like to enquire about your products.`
  );

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-stone bg-sand/50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {siteConfig.hero.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              {siteConfig.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="#catalogue"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-xs font-semibold tracking-[0.15em] text-ivory uppercase transition hover:bg-walnut sm:w-auto"
              >
                {siteConfig.hero.primaryCta}
                <ArrowDownRight className="h-4 w-4 text-gold" />
              </Link>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-charcoal bg-ivory px-7 py-3.5 text-xs font-semibold tracking-[0.15em] text-charcoal uppercase transition hover:bg-charcoal hover:text-ivory sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                {siteConfig.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-stone pt-6 sm:gap-4">
              <div>
                <p className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                  100%
                </p>
                <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                  Artisan Crafted at Origin
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                  3 Core
                </p>
                <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                  Shawls · Kaleens · Wear
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                  Direct
                </p>
                <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                  Retail &amp; Wholesale Quotes
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone bg-sand shadow-xl lg:aspect-[4/3]">
              <Image
                src={siteConfig.hero.image}
                alt="Kashmiri Pashmina Shawls and Hand-Knotted Silk Kaleens"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Collections Overview */}
      <section className="border-b border-stone bg-ivory">
        <div className="mx-auto grid max-w-7xl divide-y divide-stone px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-12">
          {CATEGORY_HIGHLIGHTS.map((item, idx) => (
            <Link
              key={item.name}
              href="#catalogue"
              className="group block py-8 transition md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                0{idx + 1} · {item.name}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-medium text-charcoal group-hover:text-gold-dark">
                {item.subtitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Product Catalogue (No Pricing, Detail + WhatsApp Enquiry) */}
      <CatalogGrid />

      {/* Heritage & Craftsmanship */}
      <section
        id="heritage"
        className="border-y border-stone bg-sand/60 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              {siteConfig.heritage.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              {siteConfig.heritage.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {siteConfig.heritage.description}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {siteConfig.heritage.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-stone bg-ivory p-7"
              >
                <ShieldCheck className="h-5 w-5 text-gold-dark" />
                <h3 className="mt-4 font-serif text-2xl font-medium text-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale & Retail Enquiry Section */}
      <section
        id="enquire"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Private Consultation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              Request Product Availability &amp; Wholesale Quotes
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              We operate strictly on a private catalogue model without public
              pricing. Share the pieces or product codes you are interested in,
              and our team will respond directly on WhatsApp with detailed
              images, measurements, and quotation options.
            </p>
            <div className="mt-6 rounded-xl border border-stone bg-sand/60 p-4 text-xs leading-relaxed text-walnut">
              <strong>Direct WhatsApp Desk:</strong> {siteConfig.phoneDisplay}
              <br />
              <strong>Wholesale &amp; Export:</strong> Custom dimensions and
              bulk boutique assortments available on request.
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
