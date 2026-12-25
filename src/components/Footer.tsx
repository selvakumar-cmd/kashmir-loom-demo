import Image from "next/image";
import Link from "next/link";
import { Factory, Instagram, Lock, Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Footer() {
  const productCategories = CATEGORIES.filter((c) => c !== "All");
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I would like to enquire about wholesale & export orders.`
  );

  return (
    <footer className="border-t border-white/10 bg-navy text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
              <Image
                src="/images/brand/logo.png"
                alt={siteConfig.brandName}
                fill
                className="object-cover object-left"
                sizes="40px"
              />
            </div>
            <div>
              <p className="font-serif text-lg font-bold text-white">
                {siteConfig.brandName}
              </p>
              <p className="text-[10px] tracking-[0.16em] text-brass uppercase">
                Since {siteConfig.establishedYear}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-white/65">
            Manufacturers and global exporters of pure Kashmiri Cashmere, Silk
            Cashmere, Pashmina Shawls, Kaftans, Ponchos &amp; Capes, and Fur
            &amp; Lace wraps. Serving buyers across 63+ countries with full OEM
            private-label customization.
          </p>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-white"
          >
            <Instagram className="h-4 w-4 text-brass" />
            {siteConfig.instagramHandle}
          </a>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
            Product Lines
          </h3>
          <ul className="mt-4 space-y-2 text-xs text-white/70">
            {productCategories.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/products?category=${encodeURIComponent(cat)}`}
                  className="transition hover:text-white"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-xs text-white/70">
            <li>
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-white">
                About Us (Since 1970)
              </Link>
            </li>
            <li>
              <Link
                href="/private-label"
                className="transition hover:text-white"
              >
                Private Label &amp; OEM
              </Link>
            </li>
            <li>
              <Link href="/shade-cards" className="transition hover:text-white">
                Viscose Thread Shade Cards
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-white">
                Contact &amp; Export Desk
              </Link>
            </li>
            <li>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
              >
                <Lock className="h-3 w-3 text-brass" />
                Admin Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
            Export House Contact
          </h3>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-white/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <span>{siteConfig.officeAddress}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Factory className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <span>{siteConfig.manufacturingLocation}</span>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-brass" />
                <span>
                  {siteConfig.phoneMainDisplay} (Main) /{" "}
                  {siteConfig.phoneSecondaryDisplay}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-brass" />
                <span>{siteConfig.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-light px-5 py-4 text-center text-[11px] text-white/55">
        © {new Date().getFullYear()} {siteConfig.brandName} · Exporting Globally
        Since {siteConfig.establishedYear}. All Rights Reserved.
      </div>
    </footer>
  );
}
