"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

const HERO_SLIDES = [
  {
    src: "/images/catalog/pashmina/item-01.jpg",
    alt: "Noir and Antique Gold Sozni Pashmina Shawl",
    code: "KTI-PS-01",
    caption: "Noir & Antique Gold Sozni Pashmina",
    category: "Pashmina Collection",
    slug: "noir-antique-gold-sozni-pashmina-shawl",
    position: "object-top",
  },
  {
    src: "/images/catalog/pashmina/item-02.jpg",
    alt: "Peacock-Teal and Crimson Kani Pashmina Shawl",
    code: "KTI-PS-02",
    caption: "Peacock-Teal & Crimson Kani Pashmina",
    category: "Heritage Looms",
    slug: "peacock-teal-crimson-kani-pashmina-shawl",
    position: "object-top",
  },
  {
    src: "/images/catalog/kaftans/item-01.jpg",
    alt: "Obsidian Ari Embroidered Resort Kaftans",
    code: "KTI-KF-01",
    caption: "Obsidian Ari Embroidered Resort Kaftans",
    category: "Resort Export Line",
    slug: "obsidian-ari-embroidered-resort-kaftan",
    position: "object-top",
  },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[active];
  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I'd like to discuss wholesale / B2B export requirements.`
  );

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Very subtle textile macro backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/brand/hero-1.jpg"
          alt="Kashmir Textile Industries weave texture"
          fill
          priority
          className="object-cover opacity-[0.11]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/60" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-stretch lg:min-h-[540px] lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:col-span-7 lg:py-14 lg:pl-10 lg:pr-14">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brass" />
            <p className="text-[11px] font-semibold tracking-[0.26em] text-brass uppercase">
              Est. {siteConfig.establishedYear} · Srinagar &amp; New Delhi
            </p>
          </div>

          <h1 className="mt-6 font-serif text-3xl font-normal leading-[1.18] tracking-tight text-white sm:text-5xl lg:text-[52px]">
            Heirloom Kashmiri Textiles,
            <span className="block font-bold text-brass-light">
              Crafted for Global Houses.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-[1.8] text-white/75 sm:text-[15px]">
            Five decades of vertically integrated manufacturing across pure
            Cashmere, Silk Cashmere, Pashmina Shawls, Embroidered Kaftans,
            Ponchos, and Fur &amp; Lace wraps—supplied to discerning labels and
            distributors in <strong className="text-white">63+ countries</strong>.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-2.5 bg-brass px-8 py-4 text-[11px] font-semibold tracking-[0.2em] text-navy uppercase transition hover:bg-brass-light"
            >
              Explore Collections
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-white/30 px-8 py-4 text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition hover:border-brass hover:text-brass-light"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Request B2B Quote
            </a>
          </div>

          {/* Prestige KPI Strip */}
          <div className="mt-12 grid grid-cols-3 gap-5 border-t border-white/15 pt-7 sm:max-w-lg">
            <div>
              <p className="font-serif text-2xl font-bold text-white sm:text-[28px]">
                55+
              </p>
              <p className="mt-1 text-[10px] tracking-[0.18em] text-white/55 uppercase">
                Years Heritage
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-white sm:text-[28px]">
                63+
              </p>
              <p className="mt-1 text-[10px] tracking-[0.18em] text-white/55 uppercase">
                Countries
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-white sm:text-[28px]">
                120+
              </p>
              <p className="mt-1 text-[10px] tracking-[0.18em] text-white/55 uppercase">
                OEM Shades
              </p>
            </div>
          </div>
        </div>

        {/* Right Full-Height Editorial Frame (Preloaded Crossfade) */}
        <div className="relative min-h-[420px] overflow-hidden border-t border-white/10 bg-navy-light lg:col-span-5 lg:min-h-full lg:border-l lg:border-t-0">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.code}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                idx === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority
                className={`object-cover ${slide.position}`}
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
            </div>
          ))}

          {/* Subtle Editorial Plate */}
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-7">
            <Link
              href={`/products/${current.slug}`}
              className="group block border-l-2 border-brass pl-3.5"
            >
              <p className="text-[10px] font-semibold tracking-[0.22em] text-brass uppercase">
                {current.code} · {current.category}
              </p>
              <p className="mt-1 font-serif text-base font-bold text-white group-hover:text-brass-light sm:text-lg">
                {current.caption}
              </p>
            </Link>

            <div className="flex shrink-0 items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.code}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                  className={`h-0.5 transition-all duration-300 ${
                    idx === active
                      ? "w-7 bg-brass"
                      : "w-3 bg-white/35 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
