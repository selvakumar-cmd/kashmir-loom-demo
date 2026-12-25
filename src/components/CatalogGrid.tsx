"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, MessageCircle, Search } from "lucide-react";
import {
  CATEGORIES,
  type ProductCategory,
  getProductEnquiryUrl,
} from "@/data/catalog";
import { useProductStore } from "@/lib/productStore";

export function CatalogGrid() {
  const { products } = useProductStore();
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (
      initialParam &&
      CATEGORIES.includes(initialParam as "All" | ProductCategory)
    ) {
      setSelectedCategory(initialParam as "All" | ProductCategory);
    } else if (!initialParam) {
      setSelectedCategory("All");
    }
  }, [initialParam]);

  const filteredProducts = products.filter((product) => {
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
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-10 lg:py-16">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-rule pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? products.length
                : products.filter((p) => p.category === category).length;
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-sm border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-rule bg-white text-steel hover:border-navy hover:text-navy"
                }`}
              >
                {category} <span className="ml-1 opacity-65">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SKU or product name..."
            className="w-full rounded-sm border border-rule bg-paper py-2 pl-9 pr-3 text-sm text-ink outline-none transition focus:border-navy focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-steel">
        <span>
          Showing <strong className="text-ink">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "style" : "styles"}
        </span>
        <span className="uppercase tracking-wider">
          B2B Wholesale · Quotation on Request
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-10 border border-rule bg-paper p-12 text-center">
          <p className="font-serif text-xl font-bold text-ink">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-steel">
            Clear your search or choose another collection above.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-5 rounded-sm bg-navy px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col border border-rule bg-white transition hover:border-navy/40 hover:shadow-md"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative aspect-[3/4] w-full overflow-hidden bg-paper"
              >
                {product.image.startsWith("data:") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                )}
                <span className="absolute left-0 top-3 bg-navy px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
                  {product.category}
                </span>
                <span className="absolute bottom-2.5 right-2.5 bg-white/95 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-ink shadow-sm">
                  {product.code}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <span className="text-[10px] font-semibold tracking-wider text-crimson uppercase">
                  {product.availability}
                </span>
                <Link href={`/products/${product.slug}`}>
                  <h2 className="mt-1 font-serif text-base font-bold leading-snug text-ink transition group-hover:text-crimson">
                    {product.name}
                  </h2>
                </Link>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-steel">
                  {product.tagline}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-rule pt-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center justify-center gap-1 rounded-sm border border-navy py-2 text-[11px] font-semibold tracking-wider text-navy uppercase transition hover:bg-navy hover:text-white"
                  >
                    Specs
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <a
                    href={getProductEnquiryUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-sm bg-crimson py-2 text-[11px] font-semibold tracking-wider text-white uppercase transition hover:bg-crimson-dark"
                  >
                    <MessageCircle className="h-3 w-3" />
                    Quote
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
