"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function WhatsAppConcierge() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const url = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I'd like to speak with your export desk regarding wholesale & private-label collections.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kashmir Textile Industries Export Desk on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-brass/50 bg-navy px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-white uppercase shadow-2xl transition hover:border-brass hover:bg-navy-light"
    >
      <MessageCircle className="h-4 w-4 text-brass" />
      <span className="hidden sm:inline">Export Desk</span>
    </a>
  );
}
