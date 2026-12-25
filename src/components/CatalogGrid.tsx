"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MessageCircle, Search } from "lucide-react";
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
      {/* Editorial Filter Toolbar */}
      <div className="flex flex-col gap-5 border-b border-rule pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-x-4 gap-y-2 lg:flex-nowrap">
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
                className={`whitespace-nowrap border-b-2 pb-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition ${
                  active
                    ? "border-crimson text-navy"
                    : "border-transparent text-steel hover:border-brass hover:text-navy"
                }`}
              >
                {category}{" "}
                <span className="ml-0.5 font-normal opacity-60">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full shrink-0 lg:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SKU or piece..."
            className="w-full border border-rule bg-paper py-2.5 pl-9 pr-3 text-xs tracking-wide text-ink outline-none transition focus:border-navy focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-[11px] tracking-[0.14em] text-steel uppercase">
        <span>
          Showing <strong className="text-ink">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "style" : "styles"}
        </span>
        <span className="hidden sm:inline">
          Private B2B Catalogue · Quotation on Request
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-10 border border-rule bg-paper p-14 text-center">
          <p className="font-serif text-xl font-bold text-ink">
            No matching styles found
          </p>
          <p className="mt-2 text-sm text-steel">
            Try clearing your search or selecting another collection.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-6 bg-navy px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-white uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <Link
                href={`/products/${product.slug}`}
                className="relative aspect-[3/4] w-full overflow-hidden bg-paper"
              >
                {product.image.startsWith("data:") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                )}
                <span className="absolute left-3 top-3 bg-navy/90 px-2.5 py-1 text-[9px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm">
                  {product.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col pt-4">
                <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase">
                  <span className="text-steel">{product.code}</span>
                  <span className="text-crimson">{product.availability}</span>
                </div>

                <Link href={`/products/${product.slug}`}>
                  <h2 className="mt-1.5 font-serif text-base font-bold leading-snug text-ink transition group-hover:text-crimson">
                    {product.name}
                  </h2>
                </Link>

                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-steel">
                  {product.tagline}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-rule pt-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-[11px] font-semibold tracking-[0.14em] text-navy uppercase transition hover:text-crimson"
                  >
                    View Specs →
                  </Link>
                  <a
                    href={getProductEnquiryUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-crimson uppercase transition hover:text-crimson-dark"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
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
