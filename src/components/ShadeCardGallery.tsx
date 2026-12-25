"use client";

import { useState } from "react";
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
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-crimson uppercase">
              OEM Colour Reference
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
              OEKO-TEX Standard 100 Viscose Thread Shade Cards
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-steel">
              Select from 120+ AZO-free embroidery yarn shades for custom
              Kaftan, Shawl, and Pashmina orders. Click any card below to inspect
              exact shade numbers at full resolution.
            </p>
          </div>

          <a
            href={shadeEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-navy px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-navy-light"
          >
            <MessageCircle className="h-4 w-4 text-brass" />
            Request Shade Match
          </a>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {THREAD_SHADE_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card)}
              className="group flex flex-col overflow-hidden border border-rule bg-white text-left transition hover:border-navy hover:shadow-md"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
                <span className="inline-flex items-center gap-1 bg-navy/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase absolute bottom-2.5 right-2.5">
                  <Expand className="h-3 w-3 text-brass" />
                  Zoom
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-base font-bold text-ink">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs text-steel">{card.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedCard(null)}
        >
          <div
            data-lenis-prevent
            className="max-h-[92vh] w-full max-w-3xl overflow-auto border border-rule bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-rule pb-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-ink">
                  {selectedCard.title}
                </h3>
                <p className="text-xs text-steel">{selectedCard.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label="Close shade card preview"
                className="rounded-sm border border-rule p-2 text-ink hover:bg-paper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedCard.image}
              alt={selectedCard.title}
              className="block h-auto w-full border border-rule bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
