"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Search } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  type ProductCategory,
  getProductEnquiryUrl,
} from "@/data/catalog";

export function CatalogGrid() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onSelectCategory = (event: Event) => {
      const custom = event as CustomEvent<"All" | ProductCategory>;
      if (custom.detail) {
        setSelectedCategory(custom.detail);
      }
    };
    window.addEventListener("kti-select-category", onSelectCategory);
    return () =>
      window.removeEventListener("kti-select-category", onSelectCategory);
  }, []);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.code.toLowerCase().includes(query) ||
      product.tagline.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });

  return (
    <section
      id="catalogue"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="flex flex-col gap-6 border-b border-stone pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
            Export &amp; Wholesale Catalogue
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
            Explore Our 6 Collections
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Select any piece to view fabric specifications, dimensions, and
            private-label options. Direct quotations are shared privately via
            WhatsApp.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by piece or code..."
            className="w-full rounded-full border border-stone bg-white py-2.5 pl-10 pr-4 text-sm text-charcoal outline-none transition focus:border-gold"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === category).length;
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition sm:px-5 ${
                  active
                    ? "bg-charcoal text-ivory"
                    : "border border-stone bg-white text-walnut hover:border-gold"
                }`}
              >
                {category} <span className="ml-1 opacity-65">({count})</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs tracking-wider text-muted uppercase">
          Showing {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "piece" : "pieces"} · Enquiry Only
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-stone bg-sand/50 p-12 text-center">
          <p className="font-serif text-2xl text-charcoal">
            No matching pieces found
          </p>
          <p className="mt-2 text-sm text-muted">
            Try clearing your search or switching to another collection tab.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-5 rounded-full bg-charcoal px-6 py-2.5 text-xs font-medium tracking-wider text-ivory uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative aspect-[3/4] w-full overflow-hidden bg-sand/40"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-top transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-full bg-ivory/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-charcoal uppercase shadow-sm backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 rounded-full bg-charcoal/85 px-2.5 py-1 text-[10px] font-medium tracking-wider text-ivory backdrop-blur-sm">
                  {product.code}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[10px] font-semibold tracking-wider text-gold-dark uppercase">
                  {product.availability}
                </span>

                <Link href={`/products/${product.slug}`}>
                  <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-charcoal transition group-hover:text-gold-dark">
                    {product.name}
                  </h3>
                </Link>

                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">
                  {product.tagline}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-stone/70 pt-4">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-charcoal px-3 py-2 text-[11px] font-medium tracking-wider text-charcoal uppercase transition hover:bg-charcoal hover:text-ivory"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={getProductEnquiryUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-charcoal px-3 py-2 text-[11px] font-medium tracking-wider text-ivory uppercase transition hover:bg-walnut"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-gold" />
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
