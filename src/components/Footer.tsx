import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi! I would like to connect regarding ${siteConfig.brandName}.`
  );

  return (
    <footer className="border-t border-stone bg-charcoal text-ivory/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3 lg:px-12">
        <div>
          <p className="font-serif text-2xl font-semibold text-ivory">
            {siteConfig.brandName}
          </p>
          <p className="mt-2 text-xs tracking-[0.16em] text-gold uppercase">
            {siteConfig.brandSubtitle}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
            Private digital showcase for authentic Kashmiri Pashmina shawls,
            hand-knotted Kaleen carpets, and artisanal heritage apparel.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            Collections
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
            <li>
              <Link href="/#catalogue" className="hover:text-ivory">
                Sozni &amp; Kani Shawls
              </Link>
            </li>
            <li>
              <Link href="/#catalogue" className="hover:text-ivory">
                Hand-Knotted Silk &amp; Wool Kaleens
              </Link>
            </li>
            <li>
              <Link href="/#catalogue" className="hover:text-ivory">
                Heritage Pherans &amp; Artisanal Wear
              </Link>
            </li>
            <li>
              <Link href="/#enquire" className="hover:text-ivory">
                Wholesale &amp; Custom Orders
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            Direct Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{siteConfig.location}</span>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-ivory"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.phoneDisplay} (WhatsApp)</span>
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
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <span>{siteConfig.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-5 py-5 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
      </div>
    </footer>
  );
}
