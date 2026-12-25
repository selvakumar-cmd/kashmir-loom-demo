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
  ).slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#catalogue"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-walnut uppercase transition hover:text-gold-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalogue
        </Link>

        <span className="text-xs tracking-[0.16em] text-muted uppercase">
          {product.category} · Code {product.code}
        </span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <ProductGallery images={product.gallery} name={product.name} />
        </div>

        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-stone bg-sand px-3.5 py-1 text-[11px] font-semibold tracking-wider text-walnut uppercase">
            <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark" />
            {product.availability}
          </div>

          <h1 className="mt-4 font-serif text-3xl font-medium leading-tight text-charcoal sm:text-4xl lg:text-5xl">
            {product.name}
          </h1>

          <p className="mt-3 text-base font-medium text-gold-dark">
            {product.tagline}
          </p>

          <p className="mt-5 text-base leading-relaxed text-muted">
            {product.description}
          </p>

          {/* Specifications Table */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-stone bg-white">
            <div className="border-b border-stone bg-sand/60 px-5 py-3">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-charcoal uppercase">
                Product Specifications
              </h2>
            </div>
            <dl className="divide-y divide-stone/70">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 px-5 py-3.5 text-sm sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-medium text-walnut">{spec.label}</dt>
                  <dd className="col-span-2 text-muted">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Direct WhatsApp Enquiry (No Public Price) */}
          <div className="mt-8 rounded-2xl border border-stone bg-sand/50 p-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
              Private Quotation &amp; Availability
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Pricing is shared directly on request for retail and wholesale
              buyers. Tap below to open a pre-filled WhatsApp enquiry for{" "}
              <strong className="text-charcoal">{product.code}</strong>.
            </p>
            <a
              href={getProductEnquiryUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-ivory uppercase transition hover:bg-walnut"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              Enquire / Request Quote on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-stone pt-12">
          <h2 className="font-serif text-2xl font-medium text-charcoal sm:text-3xl">
            More in {product.category}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group flex items-center gap-5 rounded-2xl border border-stone bg-white p-4 transition hover:border-gold"
              >
                <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover object-top"
                    sizes="96px"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-semibold tracking-wider text-gold-dark uppercase">
                    {item.code}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-medium text-charcoal group-hover:text-gold-dark">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{item.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
