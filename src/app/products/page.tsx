import { Suspense } from "react";
import { CatalogGrid } from "@/components/CatalogGrid";
import { PageBanner } from "@/components/PageBanner";

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="B2B Product Catalogue"
        title="All Six Export Collections"
        description="Browse our curated Cashmere, Silk Cashmere, Pashmina, Kaftans, Ponchos & Capes, and Fur & Lace collections. No public pricing—request tailored wholesale or sample quotations directly on WhatsApp."
        breadcrumb="Products"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-steel">
            Loading catalogue...
          </div>
        }
      >
        <CatalogGrid />
      </Suspense>
    </>
  );
}
