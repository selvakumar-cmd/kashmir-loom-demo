import Link from "next/link";
import { Factory, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I would like to connect regarding your wholesale/export catalogue.`
  );

  return (
    <footer className="border-t border-stone bg-charcoal text-ivory/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3 lg:px-12">
        <div>
          <p className="font-serif text-2xl font-semibold text-ivory">
            {siteConfig.brandName}
          </p>
          <p className="mt-2 text-xs tracking-[0.16em] text-gold uppercase">
            Est. {siteConfig.establishedYear} · Exporting to 63+ Countries
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
            Manufacturers and global exporters of pure Cashmere, Silk
            Cashmere, Pashmina Shawls, Embroidered Kaftans, Ponchos, and Fur
            &amp; Lace wraps with full OEM private-label customization.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            Quick Links &amp; Collections
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
            <li>
              <Link href="/#catalogue" className="hover:text-ivory">
                Cashmere, Silk Cashmere &amp; Pashmina
              </Link>
            </li>
            <li>
              <Link href="/#catalogue" className="hover:text-ivory">
                Kaftans, Ponchos &amp; Fur / Laces
              </Link>
            </li>
            <li>
              <Link href="/#shade-cards" className="hover:text-ivory">
                Viscose Thread Shade Cards (OEKO-TEX)
              </Link>
            </li>
            <li>
              <Link href="/#heritage" className="hover:text-ivory">
                Private Label &amp; Custom Tags
              </Link>
            </li>
            <li>
              <Link href="/#enquire" className="hover:text-ivory">
                Request B2B Quotation
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            Export House &amp; Direct Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{siteConfig.officeAddress}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Factory className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{siteConfig.manufacturingLocation}</span>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-ivory"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.phoneMainDisplay} (Main / WhatsApp) ·{" "}
                  {siteConfig.phoneSecondaryDisplay}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 hover:text-ivory"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.email}</span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-ivory"
              >
                <Instagram className="h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-5 py-5 text-center text-xs text-ivory/55">
        © {new Date().getFullYear()} {siteConfig.brandName} · In Market Since{" "}
        {siteConfig.establishedYear}. All rights reserved.
      </div>
    </footer>
  );
}
