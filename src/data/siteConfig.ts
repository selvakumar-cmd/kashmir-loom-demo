export const siteConfig = {
  /**
   * Set `previewMode` to `false` ONLY after final payment is confirmed
   * and you are ready to connect the client's live domain.
   */
  previewMode: true,
  previewStudioName: "Selva Web Studio",

  // Client Brand Details
  brandName: "Kashmir Textile Industries",
  establishedYear: "1970",
  brandSubtitle:
    "Manufacturers & Global Exporters Since 1970 · Exporting to 63+ Countries",
  domain: "kashmirtextileindustries.com",
  manufacturingLocation: "Kashmir (Industrial Estate), Jammu & Kashmir, India",
  officeAddress: "27, M Block, Basement, Lajpat Nagar 2, New Delhi 110024, India",

  // Contact Details (updated per client specification)
  whatsappNumber: "918750221992",
  phoneMainDisplay: "+91 87502 21992",
  phoneSecondaryDisplay: "+91 97979 95991",
  email: "tajsshawls127@gmail.com",
  instagramHandle: "@kashmir_Textile_Industries",
  instagramUrl: "https://www.instagram.com/kashmir_Textile_Industries/",

  hero: {
    eyebrow: "Manufacturers & Exporters Since 1970 · 63+ Countries",
    title: "Kashmiri Shawls, Silk Cashmere & Global Export Apparel",
    description:
      "Combining master Kashmiri craftsmanship with reliable export-house manufacturing. Browse our six core B2B collections—Cashmere, Silk Cashmere, Pashmina, Kaftans, Ponchos & Capes, and Fur & Laces—with full OEM private-label customization.",
    image: "/images/brand/hero-1.jpg",
    primaryCta: "View All Products",
    secondaryCta: "Request B2B Quote",
  },

  heritage: {
    eyebrow: "Who We Are · Since 1970",
    title: "Crafted in Kashmir, Exported Worldwide from New Delhi",
    description:
      "Founded in 1970, Kashmir Textile Industries manufactures and exports heirloom shawls, luxury wraps, and resort & winter silhouettes to buyers across 63+ countries. With our production unit in Kashmir (Industrial Estate) and our export house in Lajpat Nagar, New Delhi, we deliver consistent quality at international scale.",
    pillars: [
      {
        title: "Custom Private-Label & OEM",
        detail:
          "Custom dimensions, bespoke colourways, woven brand tags, size labels, and export wash-care tags tailored to your label.",
      },
      {
        title: "6 Core Export Lines",
        detail:
          "Pure Cashmere, Silk Cashmere, Handworked Pashmina, Embroidered Kaftans, Ponchos & Capes, and Fur & Lace wraps.",
      },
      {
        title: "Direct Factory Quotations",
        detail:
          "Private catalogue with zero public pricing—wholesale, boutique, and custom sample quotes shared directly via WhatsApp.",
      },
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
