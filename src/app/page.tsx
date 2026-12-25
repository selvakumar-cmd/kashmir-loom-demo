import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { CatalogGrid } from "@/components/CatalogGrid";
import { CollectionStrip } from "@/components/CollectionStrip";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ShadeCardGallery } from "@/components/ShadeCardGallery";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export default function HomePage() {
  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I'd like to discuss wholesale / B2B export orders.`
  );

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-stone bg-sand/50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {siteConfig.hero.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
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
                  Since 1970
                </p>
                <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                  Kashmir Manufacturing
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                  63+ Countries
                </p>
                <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                  Global Export Network
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                  100% OEM
                </p>
                <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                  Private Label &amp; Custom Tags
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone bg-sand shadow-xl lg:aspect-[4/3]">
              <Image
                src={siteConfig.hero.image}
                alt="Kashmir Textile Industries Artisanal Shawls and Textiles"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Export Collections */}
      <CollectionStrip />

      {/* Interactive 24-Piece Product Catalogue (Zero Pricing · Direct WhatsApp Quote) */}
      <CatalogGrid />

      {/* Who We Are & Private Label OEM Capabilities */}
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

      {/* OEKO-TEX Viscose Thread Shade Cards */}
      <ShadeCardGallery />

      {/* Wholesale & Retail Private Consultation */}
      <section
        id="enquire"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Export House &amp; Private Consultation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              Request Wholesale Quotes &amp; Custom Samples
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              We operate strictly on a private catalogue model without public
              pricing. Share your selected product codes, custom sizes, brand
              tag requirements, or thread shade numbers—our New Delhi export
              desk will reply promptly on WhatsApp.
            </p>
            <div className="mt-6 space-y-2 rounded-xl border border-stone bg-sand/60 p-5 text-xs leading-relaxed text-walnut">
              <p>
                <strong>Main / WhatsApp Desk:</strong>{" "}
                {siteConfig.phoneMainDisplay}
              </p>
              <p>
                <strong>Alternate Contact:</strong>{" "}
                {siteConfig.phoneSecondaryDisplay}
              </p>
              <p>
                <strong>Email:</strong> {siteConfig.email}
              </p>
              <p>
                <strong>New Delhi Export Office:</strong>{" "}
                {siteConfig.officeAddress}
              </p>
              <p>
                <strong>Manufacturing Unit:</strong>{" "}
                {siteConfig.manufacturingLocation}
              </p>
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
