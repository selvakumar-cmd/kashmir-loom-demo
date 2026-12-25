import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, Globe2, MapPin } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { siteConfig } from "@/data/siteConfig";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow={`Company Profile · Since ${siteConfig.establishedYear}`}
        title="Five Decades of Kashmiri Textile Manufacturing & Global Exports"
        description="From artisan looms in Kashmir to retail collections across 63+ countries, Kashmir Textile Industries delivers consistent export-grade craftsmanship."
        breadcrumb="About Us"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
            Heritage Craft Built for Modern International Buyers
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-steel sm:text-base">
            Established in 1970, Kashmir Textile Industries specializes in the
            manufacturing and worldwide export of Cashmere Shawls, Silk Cashmere
            wraps, Pashmina Shawls, Ari-embroidered Kaftans, Winter Ponchos
            &amp; Capes, and Fur &amp; Lace fashion accessories.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-steel sm:text-base">
            Every collection blends skilled artisan needlework and loom weaving
            with dependable modern quality control. We customize dimensions,
            designs, colours, woven brand tags, size labels, and wash-care
            details so shipments arrive ready for your showroom or boutique
            floor.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Operating continuously since 1970",
              "Exporting to 63+ countries globally",
              "Dedicated Kashmir manufacturing unit",
              "Lajpat Nagar 2, New Delhi export desk",
              "Full OEM & private-label tagging",
              "AZO-Free OEKO-TEX thread shade matching",
            ].map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-ink"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-crimson" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-navy-light"
            >
              View Products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-navy px-6 py-3 text-xs font-semibold tracking-wider text-navy uppercase hover:bg-navy hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-paper p-3">
            <Image
              src="/images/brand/about-1.png"
              alt="Kashmir Textile Industries heritage collection"
              fill
              className="object-contain bg-paper"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-paper py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 md:grid-cols-3 lg:px-10">
          <div className="border border-rule bg-white p-6">
            <Factory className="h-6 w-6 text-crimson" />
            <h3 className="mt-4 font-serif text-lg font-bold text-ink">
              Manufacturing Unit
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-steel">
              {siteConfig.manufacturingLocation}
            </p>
          </div>
          <div className="border border-rule bg-white p-6">
            <MapPin className="h-6 w-6 text-crimson" />
            <h3 className="mt-4 font-serif text-lg font-bold text-ink">
              Export House Office
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-steel">
              {siteConfig.officeAddress}
            </p>
          </div>
          <div className="border border-rule bg-white p-6">
            <Globe2 className="h-6 w-6 text-crimson" />
            <h3 className="mt-4 font-serif text-lg font-bold text-ink">
              Global Reach
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-steel">
              Supplying wholesale distributors, luxury boutiques, and private
              labels across Europe, North America, the Middle East, and Asia
              (63+ countries).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
