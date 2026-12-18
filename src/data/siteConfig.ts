export const siteConfig = {
  /**
   * Set `previewMode` to `false` ONLY after final payment is confirmed
   * and you are ready to connect the client's live domain.
   */
  previewMode: true,
  previewStudioName: "Selva Web Studio",

  // Client Brand Details — update these when client shares final brand & domain
  brandName: "Kashmir Loom & Heritage",
  brandSubtitle: "Artisanal Shawls · Hand-Knotted Kaleens · Heritage Apparel",
  domain: "yourdomain.com",
  location: "Srinagar, Kashmir · Worldwide Wholesale & Retail Enquiries",

  // Contact Details (pre-configured with client's WhatsApp number)
  whatsappNumber: "919541355415",
  phoneDisplay: "+91 95413 55415",
  email: "enquiries@yourdomain.com",
  instagramHandle: "@mursaleen.abbass",
  instagramUrl: "https://instagram.com/mursaleen.abbass",

  hero: {
    eyebrow: "Heirloom Craftsmanship from Kashmir",
    title: "Timeless Shawls, Hand-Knotted Kaleens & Artisanal Wear",
    description:
      "A curated private catalogue showcasing fine Pashmina weaves, intricate Sozni embroidery, hand-knotted silk carpets, and tailored heritage garments—crafted directly by master artisans.",
    image: "/images/hero.jpg",
    primaryCta: "Explore Catalogue",
    secondaryCta: "Enquire on WhatsApp",
  },

  heritage: {
    eyebrow: "Our Craft & Provenance",
    title: "Preserving Centuries of Loom Mastery",
    description:
      "Every piece in our collection is selected for authenticity of fibre, patience of knot, and integrity of handwork. From fine-count Pashmina spun on wooden charkhas to silk-on-silk Kaleens woven over months on vertical looms, our catalogue serves both private collectors and discerning boutique buyers.",
    pillars: [
      {
        title: "Authentic Fibres",
        detail:
          "Pure Changthangi cashmere, mulberry silk, and natural wool sourced and verified at origin.",
      },
      {
        title: "Master Handwork",
        detail:
          "Sozni needlework, Kani wooden-bobbin weaving, and 300+ knot-per-square-inch carpet artistry.",
      },
      {
        title: "Direct Enquiries",
        detail:
          "Private retail and bulk wholesale quotations handled directly via WhatsApp for personalized service.",
      },
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
