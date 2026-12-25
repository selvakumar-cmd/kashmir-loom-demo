"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, MessageCircle, X } from "lucide-react";
import { THREAD_SHADE_CARDS } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function ShadeCardGallery() {
  const [selectedCard, setSelectedCard] = useState<
    (typeof THREAD_SHADE_CARDS)[number] | null
  >(null);

  const shadeEnquiryUrl = buildWhatsAppUrl(
    "Hi Kashmir Textile Industries! I'd like to request custom embroidery / dyeing shade matching from your OEKO-TEX Viscose Thread Shade Card."
  );

  return (
    <section
      id="shade-cards"
      className="border-b border-stone bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Custom Embroidery &amp; Dyeing
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              Viscose Thread Shade Cards (AZO-Free)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              For OEM and private-label orders, choose from 120+ OEKO-TEX
              Standard 100 certified viscose rayon embroidery thread shades. Tap
              any card to zoom and reference exact shade codes.
            </p>
          </div>

          <a
            href={shadeEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-semibold tracking-[0.15em] text-ivory uppercase transition hover:bg-walnut"
          >
            <MessageCircle className="h-4 w-4 text-gold" />
            Request Shade Match
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {THREAD_SHADE_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone bg-white text-left transition hover:-translate-y-1 hover:border-gold hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-charcoal/85 px-3 py-1 text-[10px] font-medium tracking-wider text-ivory uppercase backdrop-blur-sm">
                  <Expand className="h-3 w-3 text-gold" />
                  Zoom Card
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-medium text-charcoal">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs text-muted">{card.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-ivory p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl font-medium text-charcoal">
                  {selectedCard.title}
                </h3>
                <p className="text-xs text-muted">{selectedCard.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label="Close shade card preview"
                className="rounded-full border border-stone p-2 text-charcoal hover:bg-sand"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-stone bg-white">
              <Image
                src={selectedCard.image}
                alt={selectedCard.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
