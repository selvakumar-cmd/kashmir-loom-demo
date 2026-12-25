import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { ProductGallery } from "@/components/ProductGallery";
import {
  PRODUCTS,
  getProductBySlug,
  getProductEnquiryUrl,
} from "@/data/catalog";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14 lg:px-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-navy uppercase transition hover:text-crimson"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {product.category}
        </Link>
        <span className="text-xs font-medium tracking-wider text-steel uppercase">
          SKU: {product.code}
        </span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <ProductGallery images={product.gallery} name={product.name} />
        </div>

        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1 text-[11px] font-semibold tracking-wider text-crimson uppercase">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {product.availability}
          </span>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-2 text-sm font-medium text-steel">
            {product.tagline}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-steel sm:text-base">
            {product.description}
          </p>

          {/* Specification Sheet */}
          <div className="mt-8 border border-rule bg-white">
            <div className="border-b border-rule bg-navy px-5 py-3">
              <h2 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
                Export Product Specifications
              </h2>
            </div>
            <dl className="divide-y divide-rule">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 px-5 py-3.5 text-sm sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-semibold text-ink">{spec.label}</dt>
                  <dd className="text-steel sm:col-span-2">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 border border-rule bg-paper p-6">
            <p className="text-xs font-bold tracking-wider text-ink uppercase">
              Direct Wholesale &amp; Export Quotation
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-steel">
              Prices are not listed publicly. Click below to request MOQ, custom
              tag/packaging options, and unit pricing for{" "}
              <strong className="text-ink">{product.code}</strong> via WhatsApp.
            </p>
            <a
              href={getProductEnquiryUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-crimson px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-crimson-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Request Quote on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-rule pt-12">
          <h2 className="font-serif text-2xl font-bold text-ink">
            More in {product.category}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group flex flex-col border border-rule bg-white transition hover:border-navy"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-paper">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-semibold tracking-wider text-crimson uppercase">
                    {item.code}
                  </span>
                  <h3 className="mt-1 font-serif text-base font-bold text-ink group-hover:text-crimson">
                    {item.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
