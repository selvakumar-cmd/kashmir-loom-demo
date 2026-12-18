import { buildWhatsAppUrl } from "./siteConfig";

export type ProductCategory = "Shawls" | "Kaleens" | "Clothes";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  featured: boolean;
  availability: "Available to Order" | "Limited Piece" | "Made to Order";
  specs: ProductSpec[];
}

export const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Shawls",
  "Kaleens",
  "Clothes",
];

export const PRODUCTS: Product[] = [
  {
    id: "shawl-sozni-ivory",
    slug: "ivory-sozni-pashmina-shawl",
    code: "KLH-SH-01",
    name: "Royal Ivory Sozni Pashmina Shawl",
    category: "Shawls",
    tagline: "Hand-spun cashmere with antique gold paisley needlework",
    description:
      "Woven from ultra-fine hand-spun Kashmiri wool and finished with delicate Sozni needle embroidery along the borders and pallu. Soft, featherlight warmth suited for formal occasions and heirloom collections.",
    image: "/images/shawl-1.jpg",
    gallery: ["/images/shawl-1.jpg", "/images/hero.jpg"],
    featured: true,
    availability: "Limited Piece",
    specs: [
      { label: "Fabric / Fibre", value: "100% Hand-Spun Fine Pashmina" },
      { label: "Craftsmanship", value: "Hand Sozni Needle Embroidery (6–8 Months)" },
      { label: "Dimensions", value: "200 cm × 100 cm (Approx.)" },
      { label: "Colour Palette", value: "Warm Ivory, Antique Gold, Muted Sage" },
      { label: "Origin", value: "Srinagar, Kashmir" },
      { label: "Care", value: "Dry Clean Only · Store in Muslin" },
    ],
  },
  {
    id: "shawl-kani-crimson",
    slug: "crimson-kani-jamawar-shawl",
    code: "KLH-SH-02",
    name: "Crimson & Gold Kani Jamawar Shawl",
    category: "Shawls",
    tagline: "Traditional wooden-bobbin weave with all-over heritage motifs",
    description:
      "Loomed using traditional wooden kani bobbins where intricate motifs are woven directly into the warp rather than embroidered on top. Rich crimson base balanced with warm antique-gold brocade detailing.",
    image: "/images/shawl-2.jpg",
    gallery: ["/images/shawl-2.jpg", "/images/hero.jpg"],
    featured: true,
    availability: "Available to Order",
    specs: [
      { label: "Fabric / Fibre", value: "Fine Cashmere-Wool Blend" },
      { label: "Craftsmanship", value: "Handwoven Kani Wooden-Bobbin Loom" },
      { label: "Dimensions", value: "205 cm × 102 cm (Approx.)" },
      { label: "Colour Palette", value: "Deep Crimson, Antique Gold" },
      { label: "Origin", value: "Kanihama, Kashmir" },
      { label: "Care", value: "Professional Dry Clean Only" },
    ],
  },
  {
    id: "kaleen-silk-medallion",
    slug: "indigo-silk-medallion-kaleen",
    code: "KLH-KL-01",
    name: "Indigo & Terracotta Silk Kaleen",
    category: "Kaleens",
    tagline: "Fine hand-knotted mulberry silk carpet with floral medallion",
    description:
      "A centerpiece hand-knotted Kashmiri Kaleen featuring balanced Persian-inspired floral medallions, crisp border guard stripes, and natural lustre that shifts gently with room lighting.",
    image: "/images/kaleen-1.jpg",
    gallery: ["/images/kaleen-1.jpg", "/images/kaleen-2.jpg"],
    featured: true,
    availability: "Available to Order",
    specs: [
      { label: "Material", value: "Pure Mulberry Silk Pile on Cotton Foundation" },
      { label: "Knot Density", value: "324 Knots per Sq. Inch (Hand-Knotted)" },
      { label: "Standard Sizes", value: "4×6 ft, 5×8 ft, 6×9 ft (Custom Available)" },
      { label: "Colour Palette", value: "Deep Indigo, Terracotta, Ivory" },
      { label: "Origin", value: "Kashmir Master Looms" },
      { label: "Lead Time", value: "Ready Stock & Custom Commissions" },
    ],
  },
  {
    id: "kaleen-sage-botanical",
    slug: "sage-wool-silk-botanical-kaleen",
    code: "KLH-KL-02",
    name: "Sage & Saffron Botanical Kaleen",
    category: "Kaleens",
    tagline: "Plush wool-and-silk hand-knotted rug in serene botanical tones",
    description:
      "Designed for quiet luxury living spaces and reception rooms, combining soft New Zealand & Himalayan wool with silk highlights that outline each delicate leaf and vine motif.",
    image: "/images/kaleen-2.jpg",
    gallery: ["/images/kaleen-2.jpg", "/images/kaleen-1.jpg"],
    featured: false,
    availability: "Made to Order",
    specs: [
      { label: "Material", value: "Highland Wool Pile with Silk Highlights" },
      { label: "Knot Density", value: "256 Knots per Sq. Inch (Hand-Knotted)" },
      { label: "Standard Sizes", value: "5×7 ft, 6×9 ft, 8×10 ft" },
      { label: "Colour Palette", value: "Muted Sage, Cream, Warm Saffron" },
      { label: "Fringe", value: "Hand-Finished Natural Cotton Warp" },
      { label: "Origin", value: "Srinagar, Kashmir" },
    ],
  },
  {
    id: "clothes-pheran-charcoal",
    slug: "charcoal-tilla-embroidered-pheran",
    code: "KLH-CL-01",
    name: "Charcoal Tilla & Ari Heritage Pheran",
    category: "Clothes",
    tagline: "Tailored winter wool Pheran with tonal neckline & cuff work",
    description:
      "A contemporary tailored silhouette rooted in classic Kashmiri winter wear. Crafted from brushed warm wool with subtle tonal Ari and Tilla embroidery framing the collar, placket, and sleeves.",
    image: "/images/clothes-1.jpg",
    gallery: ["/images/clothes-1.jpg", "/images/clothes-2.jpg"],
    featured: true,
    availability: "Available to Order",
    specs: [
      { label: "Fabric", value: "Brushed Kashmiri Pure Wool" },
      { label: "Embroidery", value: "Fine Tonal Ari & Metallic Tilla Work" },
      { label: "Sizing", value: "S, M, L, XL & Custom Measurements" },
      { label: "Colour", value: "Deep Walnut Charcoal" },
      { label: "Lining", value: "Breathable Soft Cotton Satin" },
      { label: "Care", value: "Dry Clean Recommended" },
    ],
  },
  {
    id: "clothes-kurta-chinar",
    slug: "ivory-raw-silk-chinar-kurta",
    code: "KLH-CL-02",
    name: "Ivory Raw-Silk Chinar Tunic Set",
    category: "Clothes",
    tagline: "Artisanal raw-silk ensemble featuring hand-worked chinar motifs",
    description:
      "Lightweight ceremonial tunic tailored in textured raw silk and accented with understated Kashmiri chinar-leaf needlework. Ideal for festive gatherings and boutique wholesale orders.",
    image: "/images/clothes-2.jpg",
    gallery: ["/images/clothes-2.jpg", "/images/clothes-1.jpg"],
    featured: false,
    availability: "Available to Order",
    specs: [
      { label: "Fabric", value: "Handloom Raw Silk" },
      { label: "Embroidery", value: "Hand-Worked Chinar Motif Embroidery" },
      { label: "Sizing", value: "S, M, L, XL (Wholesale Size Runs Available)" },
      { label: "Colour", value: "Natural Off-White / Sand" },
      { label: "Set Includes", value: "Tailored Tunic & Matching Trouser" },
      { label: "Origin", value: "Kashmir Artisan Workshop" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getProductEnquiryUrl(product: Product): string {
  return buildWhatsAppUrl(
    `Hi! I viewed your catalogue and would like to enquire about:\n\n• Product: ${product.name}\n• Code: ${product.code}\n• Category: ${product.category}\n\nPlease share availability, sizing/dimensions, and quotation details.`
  );
}
