"use client";

import type { ProductCategory } from "@/data/catalog";

interface CollectionHighlight {
  name: ProductCategory;
  subtitle: string;
  description: string;
}

const COLLECTION_HIGHLIGHTS: CollectionHighlight[] = [
  {
    name: "Cashmere",
    subtitle: "Pure Kashmiri Cashmere",
    description:
      "Paisley jacquards, architectural checks & multi-hue export stoles.",
  },
  {
    name: "Silk Cashmere",
    subtitle: "Mulberry Silk & Cashmere",
    description:
      "Lustrous ceremonial doshalas, pinstripes & solid-weave wraps.",
  },
  {
    name: "Pashmina",
    subtitle: "Sozni & Kani Shawls",
    description:
      "Hand-embroidered heirloom Pashminas & vibrant Kani weaves.",
  },
  {
    name: "Kaftans",
    subtitle: "Ari Embroidered Kaftans",
    description:
      "Resort, beachwear & formal kaftans with Kashmiri needlework.",
  },
  {
    name: "Ponchos & Capes",
    subtitle: "Winter Ponchos & Capes",
    description:
      "Fur-collared wraps, pocket capes & pom-pom winter silhouettes.",
  },
  {
    name: "Fur & Laces",
    subtitle: "French Lace & Fur Trims",
    description:
      "Chantilly lace-bordered wraps & herringbone fur-collar shawls.",
  },
];

export function CollectionStrip() {
  const handleSelect = (category: ProductCategory) => {
    window.dispatchEvent(
      new CustomEvent("kti-select-category", { detail: category })
    );
    document
      .getElementById("catalogue")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="border-b border-stone bg-ivory">
      <div className="mx-auto grid max-w-7xl divide-y divide-stone px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-3 lg:px-12">
        {COLLECTION_HIGHLIGHTS.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            onClick={() => handleSelect(item.name)}
            className="group block border-stone/70 py-7 text-left transition hover:bg-sand/30 sm:border-b sm:px-6 sm:even:border-l lg:odd:border-l-0 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:nth-child(n+4)]:border-b-0"
          >
            <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              0{idx + 1} · {item.name}
            </span>
            <h2 className="mt-1.5 font-serif text-xl font-medium text-charcoal group-hover:text-gold-dark sm:text-2xl">
              {item.subtitle}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
              {item.description}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
