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
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Corporate Top Contact Bar */}
      <div className="hidden border-b border-white/10 bg-navy-light text-[11px] text-white/80 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-10">
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-brass" />
              {siteConfig.email}
            </a>
            <a
              href={generalEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-brass" />
              {siteConfig.phoneMainDisplay}
            </a>
            <span className="text-white/30">|</span>
            <span className="text-white/70">
              In Market Since {siteConfig.establishedYear} · Exporting to 63+ Countries
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5 text-brass" />
              {siteConfig.instagramHandle}
            </a>
            <span className="text-white/30">|</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-medium text-white/90 transition hover:text-amber-300"
            >
              <Lock className="h-3 w-3" />
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-white/10 bg-navy">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:px-10">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5 sm:h-11 sm:w-11">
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
              <span className="font-serif text-base font-bold tracking-wide text-white sm:text-lg">
                {siteConfig.brandName}
              </span>
              <span className="text-[10px] tracking-[0.18em] text-brass uppercase">
                Est. {siteConfig.establishedYear} · New Delhi &amp; Kashmir
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-[13px] font-medium tracking-wide text-white/85 lg:flex xl:gap-7">
            <Link
              href="/"
              className={`border-b-2 py-1 transition ${
                isActive("/")
                  ? "border-crimson text-white"
                  : "border-transparent hover:text-white"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`border-b-2 py-1 transition ${
                isActive("/about")
                  ? "border-crimson text-white"
                  : "border-transparent hover:text-white"
              }`}
            >
              About Us
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <Link
                href="/products"
                onClick={() => setProductsMenuOpen(false)}
                className={`inline-flex items-center gap-1 border-b-2 py-1 transition ${
                  isActive("/products")
                    ? "border-crimson text-white"
                    : "border-transparent hover:text-white"
                }`}
              >
                Products
                <ChevronDown className="h-3.5 w-3.5 opacity-75" />
              </Link>

              {productsMenuOpen && (
                <div className="absolute left-0 top-full w-56 border border-rule bg-white py-2 shadow-xl">
                  <Link
                    href="/products"
                    onClick={() => setProductsMenuOpen(false)}
                    className="block border-b border-rule/60 px-4 py-2 text-xs font-semibold tracking-wider text-navy uppercase hover:bg-paper"
                  >
                    All Collections (24)
                  </Link>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat}
                      href={`/products?category=${encodeURIComponent(cat)}`}
                      onClick={() => setProductsMenuOpen(false)}
                      className="block px-4 py-2 text-xs font-medium text-steel transition hover:bg-paper hover:text-crimson"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/private-label"
              className={`border-b-2 py-1 transition ${
                isActive("/private-label")
                  ? "border-crimson text-white"
                  : "border-transparent hover:text-white"
              }`}
            >
              Private Label
            </Link>
            <Link
              href="/shade-cards"
              className={`border-b-2 py-1 transition ${
                isActive("/shade-cards")
                  ? "border-crimson text-white"
                  : "border-transparent hover:text-white"
              }`}
            >
              Shade Cards
            </Link>
            <Link
              href="/contact"
              className={`border-b-2 py-1 transition ${
                isActive("/contact")
                  ? "border-crimson text-white"
                  : "border-transparent hover:text-white"
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-crimson px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition hover:bg-crimson-dark"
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
            className="inline-flex items-center justify-center rounded-sm border border-white/20 p-2 text-white lg:hidden"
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
            <div className="flex flex-col divide-y divide-white/10 text-sm font-medium text-white/90">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/products", label: "All Products" },
                { href: "/private-label", label: "Private Label & OEM" },
                { href: "/shade-cards", label: "Viscose Shade Cards" },
                { href: "/contact", label: "Contact & Export Desk" },
                { href: "/admin", label: "Admin Login" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 hover:text-white"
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
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-crimson px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase"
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
