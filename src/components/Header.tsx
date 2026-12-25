"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Instagram,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  const productCategories = CATEGORIES.filter((c) => c !== "All");
  const generalEnquiryUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I visited your website and would like to request a B2B/wholesale quotation.`
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Corporate Top Utility Bar */}
      <div className="hidden border-b border-white/10 bg-navy-light text-[11px] text-white/75 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-10">
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-brass-light"
            >
              <Mail className="h-3 w-3 text-brass" />
              {siteConfig.email}
            </a>
            <a
              href={generalEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-brass-light"
            >
              <Phone className="h-3 w-3 text-brass" />
              {siteConfig.phoneMainDisplay}
            </a>
            <span className="text-white/20">|</span>
            <span className="tracking-[0.08em] text-white/60">
              In Market Since {siteConfig.establishedYear} · 63+ Countries
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-brass-light"
            >
              <Instagram className="h-3 w-3 text-brass" />
              {siteConfig.instagramHandle}
            </a>
            <span className="text-white/20">|</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-medium text-white/85 transition hover:text-brass-light"
            >
              <Lock className="h-3 w-3 text-brass" />
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Maison Navigation */}
      <div className="border-b border-brass/20 bg-navy/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6 lg:px-10">
          <Link href="/" className="group flex shrink-0 items-center gap-3.5">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-brass/70 ring-offset-2 ring-offset-navy sm:h-11 sm:w-11">
              <Image
                src="/images/brand/logo.png"
                alt={siteConfig.brandName}
                fill
                className="object-cover object-left"
                sizes="44px"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold tracking-wide text-white transition group-hover:text-brass-light sm:text-[18px]">
                {siteConfig.brandName}
              </span>
              <span className="text-[9.5px] tracking-[0.24em] text-brass uppercase">
                Est. {siteConfig.establishedYear} · Kashmir &amp; New Delhi
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-[12px] font-medium tracking-[0.12em] text-white/80 uppercase lg:flex xl:gap-7">
            <Link
              href="/"
              className={`border-b py-1.5 transition ${
                isActive("/")
                  ? "border-brass text-white"
                  : "border-transparent hover:text-brass-light"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`border-b py-1.5 transition ${
                isActive("/about")
                  ? "border-brass text-white"
                  : "border-transparent hover:text-brass-light"
              }`}
            >
              About
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <Link
                href="/products"
                onClick={() => setProductsMenuOpen(false)}
                className={`inline-flex items-center gap-1 border-b py-1.5 transition ${
                  isActive("/products")
                    ? "border-brass text-white"
                    : "border-transparent hover:text-brass-light"
                }`}
              >
                Products
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </Link>

              {productsMenuOpen && (
                <div className="absolute left-0 top-full w-60 border border-brass/30 bg-navy py-2 shadow-2xl">
                  <Link
                    href="/products"
                    onClick={() => setProductsMenuOpen(false)}
                    className="block border-b border-white/10 px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-brass uppercase hover:bg-navy-light"
                  >
                    All Collections (24)
                  </Link>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat}
                      href={`/products?category=${encodeURIComponent(cat)}`}
                      onClick={() => setProductsMenuOpen(false)}
                      className="block px-5 py-2.5 text-[11px] font-medium tracking-[0.12em] text-white/80 uppercase transition hover:bg-navy-light hover:text-brass-light"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/private-label"
              className={`border-b py-1.5 transition ${
                isActive("/private-label")
                  ? "border-brass text-white"
                  : "border-transparent hover:text-brass-light"
              }`}
            >
              Private Label
            </Link>
            <Link
              href="/shade-cards"
              className={`border-b py-1.5 transition ${
                isActive("/shade-cards")
                  ? "border-brass text-white"
                  : "border-transparent hover:text-brass-light"
              }`}
            >
              Shade Cards
            </Link>
            <Link
              href="/contact"
              className={`border-b py-1.5 transition ${
                isActive("/contact")
                  ? "border-brass text-white"
                  : "border-transparent hover:text-brass-light"
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-brass/70 bg-brass/10 px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-brass-light uppercase transition hover:bg-brass hover:text-navy"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Get A Quote
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center border border-white/20 p-2 text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-navy-light px-5 py-4 lg:hidden">
            <div className="flex flex-col divide-y divide-white/10 text-xs font-medium tracking-[0.14em] text-white/90 uppercase">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/products", label: "All Collections" },
                { href: "/private-label", label: "Private Label & OEM" },
                { href: "/shade-cards", label: "Viscose Shade Cards" },
                { href: "/contact", label: "Contact & Export Desk" },
                { href: "/admin", label: "Admin Login" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 hover:text-brass-light"
                >
                  <span>{link.label}</span>
                  {link.href === "/admin" && (
                    <Lock className="h-3.5 w-3.5 text-brass" />
                  )}
                </Link>
              ))}
            </div>

            <a
              href={generalEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-brass px-5 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-navy uppercase"
            >
              <MessageCircle className="h-4 w-4" />
              Request Quote on WhatsApp
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
