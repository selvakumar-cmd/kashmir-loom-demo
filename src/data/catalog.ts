import { buildWhatsAppUrl } from "./siteConfig";

export type ProductCategory =
  | "Cashmere"
  | "Silk Cashmere"
  | "Pashmina"
  | "Kaftans"
  | "Ponchos & Capes"
  | "Fur & Laces";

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
  availability: "Export Ready" | "Made to Order" | "Custom Colours Available";
  specs: ProductSpec[];
}

export const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Cashmere",
  "Silk Cashmere",
  "Pashmina",
  "Kaftans",
  "Ponchos & Capes",
  "Fur & Laces",
];

export const THREAD_SHADE_CARDS = [
  {
    id: "shade-cover",
    title: "OEKO-TEX Standard 100 · AZO-Free Certification",
    subtitle: "Viscose Rayon Embroidery Thread · 120+ Custom Shades",
    image: "/images/catalog/viscose-thread/item-01.jpg",
  },
  {
    id: "shade-1-6",
    title: "Shade Card · Rows 1–6 (Shades 1-LL to 101)",
    subtitle: "Citrus, Emerald, Crimson, Orchid, Amber & Royal Blues",
    image: "/images/catalog/viscose-thread/item-02.jpg",
  },
  {
    id: "shade-7-12",
    title: "Shade Card · Rows 7–12 (Shades 102 to 217)",
    subtitle: "Earthy Ochres, Terracotta, Olive, Wine & Neutrals",
    image: "/images/catalog/viscose-thread/item-03.jpg",
  },
  {
    id: "shade-13-18",
    title: "Shade Card · Rows 13–18",
    subtitle: "Classic Pastels, Jewel Tones & Metallic-Match Yarns",
    image: "/images/catalog/viscose-thread/item-04.jpg",
  },
];

export const PRODUCTS: Product[] = [
  // 1. CASHMERE
  {
    id: "cashmere-rose-paisley",
    slug: "rose-ochre-paisley-cashmere-wrap",
    code: "KTI-CS-01",
    name: "Rose & Ochre Paisley Cashmere Wrap",
    category: "Cashmere",
    tagline: "All-over heritage paisley weave with coral-blush border",
    description:
      "Supple pure cashmere shawl woven with traditional Kashmiri paisley motifs in warm ochre and terracotta, framed by a clean coral-rose selvedge.",
    image: "/images/catalog/cashmere/item-01.jpg",
    gallery: [
      "/images/catalog/cashmere/item-01.jpg",
      "/images/catalog/cashmere/item-02.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Composition", value: "100% Fine Kashmiri Cashmere" },
      { label: "Weave / Finish", value: "Jacquard Paisley with Soft Eyelash Fringe" },
      { label: "Dimensions", value: "200 cm × 70 cm / 200 cm × 100 cm" },
      { label: "Customization", value: "Custom Brand & Wash-Care Tags Available" },
      { label: "Origin", value: "Kashmir (Industrial Estate), India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
  {
    id: "cashmere-sand-stripe",
    slug: "sand-multicolour-border-cashmere-stole",
    code: "KTI-CS-02",
    name: "Sand & Spectrum Striped Cashmere Stole",
    category: "Cashmere",
    tagline: "Warm oatmeal cashmere base accented with vibrant stripe borders",
    description:
      "Contemporary export-favourite stole pairing an understated sand-oatmeal body with crisp multi-hue woven border stripes for effortless drape.",
    image: "/images/catalog/cashmere/item-02.jpg",
    gallery: [
      "/images/catalog/cashmere/item-02.jpg",
      "/images/catalog/cashmere/item-03.jpg",
    ],
    availability: "Custom Colours Available",
    specs: [
      { label: "Composition", value: "100% Pure Cashmere" },
      { label: "Design", value: "Woven Multi-Tone Border Stripes" },
      { label: "Dimensions", value: "200 cm × 70 cm (Custom Sizes on Request)" },
      { label: "Private Label", value: "Custom Hangtags & Packaging Available" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Recommended" },
    ],
  },
  {
    id: "cashmere-ivory-windowpane",
    slug: "ivory-charcoal-windowpane-cashmere-wrap",
    code: "KTI-CS-03",
    name: "Ivory & Charcoal Windowpane Cashmere Wrap",
    category: "Cashmere",
    tagline: "Architectural monochrome check with gradient striped pallu",
    description:
      "Minimalist European-market check pattern in crisp ivory and charcoal ink, finished with finely spaced border bands.",
    image: "/images/catalog/cashmere/item-03.jpg",
    gallery: [
      "/images/catalog/cashmere/item-03.jpg",
      "/images/catalog/cashmere/item-01.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Composition", value: "100% Fine Cashmere" },
      { label: "Pattern", value: "Windowpane Check & Linear Pallu" },
      { label: "Dimensions", value: "200 cm × 70 cm" },
      { label: "OEM Options", value: "Custom Check Ratios & Brand Labels" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
  {
    id: "cashmere-sky-chevron",
    slug: "sky-blue-chevron-embroidered-cashmere-stole",
    code: "KTI-CS-04",
    name: "Sky Blue Chevron Cashmere Stole",
    category: "Cashmere",
    tagline: "Featherlight powder-blue stole with metallic-tone chevron trim",
    description:
      "Lightweight resort-to-evening cashmere stole featuring delicately worked navy, ivory, and gold-tone chevron accents along both ends.",
    image: "/images/catalog/cashmere/item-04.jpg",
    gallery: [
      "/images/catalog/cashmere/item-04.jpg",
      "/images/catalog/cashmere/item-02.jpg",
    ],
    availability: "Made to Order",
    specs: [
      { label: "Composition", value: "100% Lightweight Cashmere" },
      { label: "Detailing", value: "Embroidered Chevron End Borders" },
      { label: "Dimensions", value: "200 cm × 70 cm" },
      { label: "Shade Matching", value: "Custom Pantone / Viscose Shade Options" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },

  // 2. SILK CASHMERE
  {
    id: "silk-cashmere-rust-paisley",
    slug: "rust-charcoal-paisley-silk-cashmere-shawl",
    code: "KTI-SC-01",
    name: "Rust & Charcoal Paisley Silk-Cashmere Shawl",
    category: "Silk Cashmere",
    tagline: "Lustrous mulberry silk & cashmere blend with heirloom paisley",
    description:
      "Rich rust-red and slate-charcoal woven paisley shawl combining the natural sheen of mulberry silk with the featherlight warmth of cashmere.",
    image: "/images/catalog/silk-cashmere/item-01.jpg",
    gallery: [
      "/images/catalog/silk-cashmere/item-01.jpg",
      "/images/catalog/silk-cashmere/item-05.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Composition", value: "Mulberry Silk & Cashmere Blend" },
      { label: "Weave", value: "Intricate All-Over Paisley Jacquard" },
      { label: "Dimensions", value: "200 cm × 100 cm" },
      { label: "Finish", value: "Natural Silk Lustre · Soft Handfeel" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Customization", value: "Private Label Tags & Gift Boxes" },
    ],
  },
  {
    id: "silk-cashmere-navy-doshala",
    slug: "midnight-navy-mens-silk-cashmere-doshala",
    code: "KTI-SC-02",
    name: "Midnight Navy Royal Paisley Doshala",
    category: "Silk Cashmere",
    tagline: "Regal men's & ceremonial silk-cashmere shawl in indigo & ruby",
    description:
      "Full-drape ceremonial shawl featuring dense floral and paisley borders in ruby, turquoise, and antique ivory over a deep midnight navy ground.",
    image: "/images/catalog/silk-cashmere/item-02.jpg",
    gallery: [
      "/images/catalog/silk-cashmere/item-02.jpg",
      "/images/catalog/silk-cashmere/item-04.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Composition", value: "Silk-Cashmere Blend" },
      { label: "Style", value: "Full-Size Ceremonial / Men's Doshala" },
      { label: "Dimensions", value: "215 cm × 105 cm (Approx.)" },
      { label: "Colourway", value: "Midnight Navy, Ruby & Turquoise" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
  {
    id: "silk-cashmere-oat-pinstripe",
    slug: "oat-pinstripe-paisley-silk-cashmere-wrap",
    code: "KTI-SC-03",
    name: "Oat Pinstripe & Paisley Pallu Wrap",
    category: "Silk Cashmere",
    tagline: "Tailored fine pinstripe body with soft floral-paisley ends",
    description:
      "An elegant bridge between modern tailoring and Kashmiri heritage—fine tonal pinstripes transition seamlessly into muted botanical paisley pallus.",
    image: "/images/catalog/silk-cashmere/item-05.jpg",
    gallery: [
      "/images/catalog/silk-cashmere/item-05.jpg",
      "/images/catalog/silk-cashmere/item-06.jpg",
    ],
    availability: "Custom Colours Available",
    specs: [
      { label: "Composition", value: "Silk & Fine Cashmere" },
      { label: "Design", value: "Tonal Pinstripe with Paisley Pallu" },
      { label: "Dimensions", value: "200 cm × 90 cm" },
      { label: "OEM", value: "Custom Border Colours & Branding" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
  {
    id: "silk-cashmere-terracotta-solid",
    slug: "terracotta-solid-weave-silk-cashmere-shawl",
    code: "KTI-SC-04",
    name: "Terracotta Solid-Weave Silk-Cashmere Shawl",
    category: "Silk Cashmere",
    tagline: "Timeless single-hue drape with refined silk sheen",
    description:
      "Minimalist solid terracotta wrap woven for effortless everyday luxury, showcasing the luminous drape and fine twill texture of silk-cashmere.",
    image: "/images/catalog/silk-cashmere/item-06.jpg",
    gallery: [
      "/images/catalog/silk-cashmere/item-06.jpg",
      "/images/catalog/silk-cashmere/item-01.jpg",
    ],
    availability: "Custom Colours Available",
    specs: [
      { label: "Composition", value: "Silk-Cashmere Twill Blend" },
      { label: "Palette", value: "30+ Custom Dye Shades Available" },
      { label: "Dimensions", value: "200 cm × 70 cm / 200 cm × 100 cm" },
      { label: "Private Label", value: "Custom Woven Brand & Care Tags" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },

  // 3. PASHMINA
  {
    id: "pashmina-noir-gold-sozni",
    slug: "noir-antique-gold-sozni-pashmina-shawl",
    code: "KTI-PS-01",
    name: "Noir & Antique Gold Sozni Pashmina Shawl",
    category: "Pashmina",
    tagline: "Hand-embroidered heritage Sozni needlework on jet-black wool",
    description:
      "Statement heirloom shawl crafted with dense antique-gold botanical needlework across a rich charcoal-black Pashmina ground.",
    image: "/images/catalog/pashmina/item-01.jpg",
    gallery: [
      "/images/catalog/pashmina/item-01.jpg",
      "/images/catalog/pashmina/item-02.jpg",
    ],
    availability: "Made to Order",
    specs: [
      { label: "Composition", value: "100% Pure Kashmiri Pashmina" },
      { label: "Embroidery", value: "Fine Hand Sozni Needle Craft" },
      { label: "Dimensions", value: "205 cm × 102 cm" },
      { label: "Thread", value: "AZO-Free Viscose & Silk Embroidery" },
      { label: "Origin", value: "Srinagar, Kashmir" },
      { label: "Care", value: "Dry Clean · Store in Muslin" },
    ],
  },
  {
    id: "pashmina-peacock-kani",
    slug: "peacock-teal-crimson-kani-pashmina-shawl",
    code: "KTI-PS-02",
    name: "Peacock-Teal & Crimson Kani Pashmina",
    category: "Pashmina",
    tagline: "Vibrant traditional Kani-style medallion shawl with striped border",
    description:
      "Celebrated export showpiece featuring jewel-toned teal, mustard, and crimson paisley medallions finished with multi-stripe end bands.",
    image: "/images/catalog/pashmina/item-02.jpg",
    gallery: [
      "/images/catalog/pashmina/item-02.jpg",
      "/images/catalog/pashmina/item-01.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Composition", value: "Pure Pashmina Wool" },
      { label: "Craftsmanship", value: "Kani-Patterned Heritage Weave" },
      { label: "Dimensions", value: "205 cm × 102 cm" },
      { label: "Palette", value: "Teal, Crimson, Ochre & Noir" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Professional Dry Clean" },
    ],
  },
  {
    id: "pashmina-pastel-block",
    slug: "multicolour-pastel-block-weave-pashmina",
    code: "KTI-PS-03",
    name: "Pastel Spectrum Block-Weave Pashmina",
    category: "Pashmina",
    tagline: "Hand-dyed colour-block Pashmina with natural eyelash fringe",
    description:
      "Soft geometric colour-blocking in blush, sage, saffron, and slate woven onto featherlight Pashmina for international boutique collections.",
    image: "/images/catalog/pashmina/item-03.jpg",
    gallery: [
      "/images/catalog/pashmina/item-03.jpg",
      "/images/catalog/pashmina/item-04.jpg",
    ],
    availability: "Custom Colours Available",
    specs: [
      { label: "Composition", value: "100% Soft Pashmina" },
      { label: "Weave", value: "Multi-Hue Geometric Colour Block" },
      { label: "Dimensions", value: "200 cm × 75 cm" },
      { label: "Customization", value: "Custom Boutique Colour Palettes" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
  {
    id: "pashmina-saffron-zari",
    slug: "saffron-cobalt-zari-embroidered-pashmina",
    code: "KTI-PS-04",
    name: "Saffron, Cobalt & Berry Embroidered Pashmina",
    category: "Pashmina",
    tagline: "Rich colour-panel Pashmina accented with fine gold motif work",
    description:
      "Ceremonial multi-panel Pashmina wrap blending cobalt, berry, and warm saffron panels with delicate antique-gold motif embroidery.",
    image: "/images/catalog/pashmina/item-04.jpg",
    gallery: [
      "/images/catalog/pashmina/item-04.jpg",
      "/images/catalog/pashmina/item-02.jpg",
    ],
    availability: "Made to Order",
    specs: [
      { label: "Composition", value: "Pure Pashmina Wool" },
      { label: "Work", value: "Hand-Embroidered Pallu & Border Motifs" },
      { label: "Dimensions", value: "205 cm × 100 cm" },
      { label: "Thread Spec", value: "OEKO-TEX Standard 100 Embroidery" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },

  // 4. KAFTANS
  {
    id: "kaftan-obsidian-duo",
    slug: "obsidian-ari-embroidered-resort-kaftan",
    code: "KTI-KF-01",
    name: "Obsidian Ari Embroidered Resort Kaftan",
    category: "Kaftans",
    tagline: "Flowing black resort kaftan with gold or turquoise Kashmiri Ari work",
    description:
      "Bestselling resort & beachwear export kaftan featuring bold Kashmiri Ari floral medallion embroidery along the neckline, centre panel, and hem.",
    image: "/images/catalog/kaftans/item-01.jpg",
    gallery: [
      "/images/catalog/kaftans/item-01.jpg",
      "/images/catalog/kaftans/item-02.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Fabric", value: "Breathable Viscose Crepe / Cotton Voile" },
      { label: "Embroidery", value: "Traditional Kashmiri Ari Needle Work" },
      { label: "Sizing", value: "Free Size / S–XXL Export Grading" },
      { label: "Colourways", value: "Black/Gold, Black/Turquoise & Custom" },
      { label: "Private Label", value: "Custom Neck & Wash-Care Tags" },
      { label: "Origin", value: "Manufactured in India" },
    ],
  },
  {
    id: "kaftan-violet-ivory",
    slug: "royal-violet-white-ari-kaftan",
    code: "KTI-KF-02",
    name: "Royal Violet White-Ari Kaftan",
    category: "Kaftans",
    tagline: "Vibrant resort silhouette with crisp ivory Kashmiri embroidery",
    description:
      "Lightweight full-length resort kaftan in deep violet-indigo highlighted with contrasting crisp white floral Ari needlework.",
    image: "/images/catalog/kaftans/item-02.jpg",
    gallery: [
      "/images/catalog/kaftans/item-02.jpg",
      "/images/catalog/kaftans/item-03.jpg",
    ],
    availability: "Custom Colours Available",
    specs: [
      { label: "Fabric", value: "Soft Viscose / Rayon Resort Blend" },
      { label: "Embroidery", value: "Kashmiri Ari Floral Medallion" },
      { label: "Length", value: "Full Maxi (52–54 inches)" },
      { label: "Custom Thread", value: "120+ Viscose Thread Shades Available" },
      { label: "Origin", value: "India" },
      { label: "MOQ / Bulk", value: "Wholesale & Boutique Assortments" },
    ],
  },
  {
    id: "kaftan-magenta-short",
    slug: "magenta-floral-resort-tunic-kaftan",
    code: "KTI-KF-03",
    name: "Magenta Floral Ari Tunic Kaftan",
    category: "Kaftans",
    tagline: "Short knee-length cover-up kaftan in vibrant berry-pink",
    description:
      "Relaxed butterfly-sleeve resort cover-up crafted in cool breathable weave with bold botanical embroidery for summer & cruise collections.",
    image: "/images/catalog/kaftans/item-03.jpg",
    gallery: [
      "/images/catalog/kaftans/item-03.jpg",
      "/images/catalog/kaftans/item-02.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Fabric", value: "Cotton / Viscose Summer Weave" },
      { label: "Silhouette", value: "Short Cover-Up / Tunic Cut" },
      { label: "Sizing", value: "Adult & Junior Resort Sizing Available" },
      { label: "Embroidery", value: "All-Front Kashmiri Ari Work" },
      { label: "Origin", value: "India" },
      { label: "Care", value: "Gentle Cold Wash / Dry Clean" },
    ],
  },
  {
    id: "kaftan-champagne-ari",
    slug: "champagne-ivory-allover-ari-formal-kaftan",
    code: "KTI-KF-04",
    name: "Champagne Tone-on-Tone Ari Kaftan",
    category: "Kaftans",
    tagline: "Formal champagne-cream kaftan with dense tonal brown foliage work",
    description:
      "Refined occasion kaftan showcasing dense Kashmiri vine and leaf embroidery in warm walnut tones over a translucent champagne-ivory drape.",
    image: "/images/catalog/kaftans/item-05.jpg",
    gallery: [
      "/images/catalog/kaftans/item-05.jpg",
      "/images/catalog/kaftans/item-01.jpg",
    ],
    availability: "Made to Order",
    specs: [
      { label: "Fabric", value: "Fine Georgette / Chiffon Blend" },
      { label: "Embroidery", value: "Dense Kashmiri Tonal Foliage Ari" },
      { label: "Finish", value: "Embroidered Border Trim All Around" },
      { label: "Sizing", value: "Free Size & Custom Export Sizes" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },

  // 5. PONCHOS & CAPES
  {
    id: "poncho-grey-fur-collar",
    slug: "heather-grey-fur-collar-cashmere-poncho",
    code: "KTI-PN-01",
    name: "Heather Grey Fur-Collar Poncho",
    category: "Ponchos & Capes",
    tagline: "Asymmetric winter wool-cashmere cape with plush tonal collar",
    description:
      "Warm winter outerwear silhouette tailored in soft heather-grey knit wool-cashmere, finished with a detachable or fixed plush fur collar.",
    image: "/images/catalog/ponchos/item-01.jpg",
    gallery: [
      "/images/catalog/ponchos/item-01.jpg",
      "/images/catalog/ponchos/item-05.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Material", value: "Fine Wool-Cashmere Knit + Plush Trim" },
      { label: "Fit", value: "One Size Fits Most (Asymmetric Drape)" },
      { label: "Colours", value: "Heather Grey, Ivory, Charcoal, Taupe" },
      { label: "Private Label", value: "Custom Brand & Care Tags Included" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Specialty Dry Clean" },
    ],
  },
  {
    id: "poncho-slate-pocket",
    slug: "slate-charcoal-fringed-pocket-poncho",
    code: "KTI-PN-02",
    name: "Slate Charcoal Pocket & Fringe Cape",
    category: "Ponchos & Capes",
    tagline: "Contemporary fringed pullover poncho with contrast patch pockets",
    description:
      "Casual-luxury winter layering piece featuring hand-knotted edge fringes and twin oatmeal contrast pockets for European & North American boutiques.",
    image: "/images/catalog/ponchos/item-02.jpg",
    gallery: [
      "/images/catalog/ponchos/item-02.jpg",
      "/images/catalog/ponchos/item-01.jpg",
    ],
    availability: "Custom Colours Available",
    specs: [
      { label: "Material", value: "Soft Brushed Wool Blend" },
      { label: "Detailing", value: "Contrast Patch Pockets & Fringed Hem" },
      { label: "Sizing", value: "Free Size Export Standard" },
      { label: "OEM Options", value: "Custom Pocket & Body Colour Combos" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
  {
    id: "poncho-camel-paisley-pom",
    slug: "camel-gold-paisley-fur-pom-cape",
    code: "KTI-PN-03",
    name: "Camel Paisley Fur & Pom-Pom Cape",
    category: "Ponchos & Capes",
    tagline: "Open-front Kashmiri paisley cape with fur collar & pom tassels",
    description:
      "Artisanal statement cape blending woven jacquard paisley, embroidered outlines, a soft fur neckline, and hand-attached fur pom-pom fringe.",
    image: "/images/catalog/ponchos/item-03.jpg",
    gallery: [
      "/images/catalog/ponchos/item-03.jpg",
      "/images/catalog/ponchos/item-05.jpg",
    ],
    availability: "Made to Order",
    specs: [
      { label: "Material", value: "Embroidered Wool Blend with Fur Trim" },
      { label: "Style", value: "Open-Front Heritage Cape" },
      { label: "Detailing", value: "Paisley Ari Outlines & Fur Pom-Poms" },
      { label: "Sizing", value: "Free Size" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Specialty Dry Clean" },
    ],
  },
  {
    id: "poncho-four-shade-line",
    slug: "four-shade-fur-trimmed-poncho-line",
    code: "KTI-PN-04",
    name: "Classic Four-Shade Fur-Trim Poncho Line",
    category: "Ponchos & Capes",
    tagline: "Core wholesale assortment in Ivory, Heather, Charcoal & Taupe",
    description:
      "Our highest-volume winter export cape series, available in neutral core palettes with tonal fur-trim hems and matching neckline.",
    image: "/images/catalog/ponchos/item-05.jpg",
    gallery: [
      "/images/catalog/ponchos/item-05.jpg",
      "/images/catalog/ponchos/item-01.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Material", value: "Brushed Wool-Cashmere Knit + Fur Trim" },
      { label: "Assortment", value: "Ivory, Silver Grey, Charcoal, Warm Taupe" },
      { label: "Sizing", value: "One Size Export Fit" },
      { label: "Customization", value: "Assorted Pack Ratios & OEM Labels" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Lead Time", value: "Ready for Bulk Export Dispatch" },
    ],
  },

  // 6. FUR & LACES
  {
    id: "furlace-mauve-lace",
    slug: "mauve-gold-chantilly-lace-cashmere-wrap",
    code: "KTI-FL-01",
    name: "Mauve & Gold Chantilly Lace Wrap",
    category: "Fur & Laces",
    tagline: "Fine wool-cashmere wrap trimmed with delicate French floral lace",
    description:
      "Occasion and bridal-guest wrap crafted in muted orchid-mauve cashmere-wool, finished with scalloped metallic-rose floral Chantilly lace borders.",
    image: "/images/catalog/fur-laces/item-01.jpg",
    gallery: [
      "/images/catalog/fur-laces/item-01.jpg",
      "/images/catalog/fur-laces/item-06.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Base Fabric", value: "Fine Cashmere-Wool Blend" },
      { label: "Trim", value: "Scalloped Floral Chantilly Lace" },
      { label: "Dimensions", value: "200 cm × 75 cm (Including Lace)" },
      { label: "Colourways", value: "Mauve/Gold, Blush/Slate & Custom" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
  {
    id: "furlace-taupe-herringbone",
    slug: "taupe-herringbone-fox-fur-trim-wrap",
    code: "KTI-FL-02",
    name: "Taupe Herringbone Fur-Trim Wrap",
    category: "Fur & Laces",
    tagline: "Classic herringbone wool shawl framed with dense luxury fur trim",
    description:
      "Tailored warm-taupe herringbone shawl bordered along the collar and front edges with plush tonal fur trim for cold-weather luxury retail.",
    image: "/images/catalog/fur-laces/item-02.jpg",
    gallery: [
      "/images/catalog/fur-laces/item-02.jpg",
      "/images/catalog/fur-laces/item-04.jpg",
    ],
    availability: "Export Ready",
    specs: [
      { label: "Base Fabric", value: "Herringbone Woven Fine Wool" },
      { label: "Trim", value: "Full Collar & Front-Edge Fur Border" },
      { label: "Dimensions", value: "200 cm × 75 cm (Approx.)" },
      { label: "Options", value: "Real or Faux Fur Trim on Request" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Specialty Dry Clean" },
    ],
  },
  {
    id: "furlace-noir-ivory-lace",
    slug: "noir-ivory-floral-lace-border-wrap",
    code: "KTI-FL-03",
    name: "Noir & Ivory Floral Lace Stole",
    category: "Fur & Laces",
    tagline: "High-contrast jet black wrap bordered with crisp ivory lace",
    description:
      "Elegant modest-wear and evening stole combining opaque jet-black woven fabric with intricate ivory guipure/floral lace borders.",
    image: "/images/catalog/fur-laces/item-03.jpg",
    gallery: [
      "/images/catalog/fur-laces/item-03.jpg",
      "/images/catalog/fur-laces/item-01.jpg",
    ],
    availability: "Custom Colours Available",
    specs: [
      { label: "Base Fabric", value: "Soft Modal / Fine Wool Blend" },
      { label: "Trim", value: "Wide Ivory Floral Lace Border" },
      { label: "Dimensions", value: "200 cm × 75 cm" },
      { label: "Markets", value: "Middle East, Europe & Boutique Retail" },
      { label: "Origin", value: "India" },
      { label: "Care", value: "Dry Clean Recommended" },
    ],
  },
  {
    id: "furlace-blush-slate-lace",
    slug: "blush-pink-slate-lace-border-shawl",
    code: "KTI-FL-04",
    name: "Blush & Slate Lace-Border Shawl",
    category: "Fur & Laces",
    tagline: "Soft pastel rose cashmere base edged in slate-grey floral lace",
    description:
      "Two-tone couture stole pairing pastel blush-pink wool-cashmere with intricately cut slate-grey French floral lace along the perimeter.",
    image: "/images/catalog/fur-laces/item-06.jpg",
    gallery: [
      "/images/catalog/fur-laces/item-06.jpg",
      "/images/catalog/fur-laces/item-01.jpg",
    ],
    availability: "Made to Order",
    specs: [
      { label: "Base Fabric", value: "Cashmere-Wool Blend" },
      { label: "Trim", value: "Cutwork Floral Lace Border" },
      { label: "Dimensions", value: "200 cm × 75 cm" },
      { label: "Private Label", value: "Custom Packaging & Brand Tags" },
      { label: "Origin", value: "Kashmir, India" },
      { label: "Care", value: "Dry Clean Only" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getProductEnquiryUrl(product: Product): string {
  return buildWhatsAppUrl(
    `Hi Kashmir Textile Industries! I viewed your catalogue and would like to enquire about:\n\n• Product: ${product.name}\n• Code: ${product.code}\n• Category: ${product.category}\n\nPlease share availability, MOQ, customization, and quotation details.`
  );
}
