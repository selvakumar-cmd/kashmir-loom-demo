"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalEnquiryUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I visited your catalogue and would like to enquire about your export & wholesale collections.`
  );

  return (
    <header className="border-b border-stone bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <Link href="/" className="group flex shrink-0 flex-col">
          <span className="font-serif text-xl font-semibold tracking-wide text-charcoal sm:text-2xl">
            {siteConfig.brandName}
          </span>
          <span className="text-[10px] tracking-[0.2em] text-muted uppercase">
            Est. {siteConfig.establishedYear} · Kashmir &amp; New Delhi
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-walnut lg:flex xl:gap-8">
          <Link href="/#catalogue" className="transition-colors hover:text-gold">
            Collections
          </Link>
          <Link href="/#heritage" className="transition-colors hover:text-gold">
            Private Label
          </Link>
          <Link
            href="/#shade-cards"
            className="transition-colors hover:text-gold"
          >
            Shade Cards
          </Link>
          <Link href="/#enquire" className="transition-colors hover:text-gold">
            Contact &amp; Quote
          </Link>
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={generalEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-medium tracking-wider text-ivory uppercase transition hover:bg-walnut"
          >
            <MessageCircle className="h-3.5 w-3.5 text-gold" />
            Get Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-md p-2 text-charcoal lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone bg-ivory px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-walnut">
            <Link
              href="/#catalogue"
              onClick={() => setMobileOpen(false)}
              className="py-1.5"
            >
              Collections
            </Link>
            <Link
              href="/#heritage"
              onClick={() => setMobileOpen(false)}
              className="py-1.5"
            >
              Private Label &amp; OEM
            </Link>
            <Link
              href="/#shade-cards"
              onClick={() => setMobileOpen(false)}
              className="py-1.5"
            >
              Viscose Shade Cards
            </Link>
            <Link
              href="/#enquire"
              onClick={() => setMobileOpen(false)}
              className="py-1.5"
            >
              Contact &amp; Quote
            </Link>
            <a
              href={generalEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-medium tracking-wider text-ivory uppercase"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" />
              Request Quote on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
