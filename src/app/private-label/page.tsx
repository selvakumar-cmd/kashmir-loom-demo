import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, PackageCheck, Palette, Tag } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";

const STEPS = [
  {
    step: "Step 1",
    title: "Select Styles & Shade Codes",
    detail:
      "Pick from our 6 collections or share your own sketches/tech packs along with Viscose Thread shade numbers.",
  },
  {
    step: "Step 2",
    title: "Custom Sampling & Branding",
    detail:
      "We prepare pre-production samples with your exact dimensions, colours, woven brand tags, size labels & wash-care details.",
  },
  {
    step: "Step 3",
    title: "Bulk Production & QC",
    detail:
      "Manufactured at our Kashmir Industrial Estate unit under strict quality inspection for stitch density, dye uniformity, and finishing.",
  },
  {
    step: "Step 4",
    title: "Export Dispatch Worldwide",
    detail:
      "Packed to retail specification and shipped via our New Delhi export office to destinations across 63+ countries.",
  },
];

export default function PrivateLabelPage() {
  return (
    <>
      <PageBanner
        eyebrow="OEM & Custom Manufacturing"
        title="Private-Label Services for Boutiques & Global Brands"
        description="Launch exclusive Kashmiri shawls, kaftans, ponchos, and wraps under your own label—with complete control over size, colourway, embroidery thread, tags, and export packaging."
        breadcrumb="Private Label"
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Tag,
              title: "Custom Labels & Tags",
              text: "Woven neck/corner labels, size tags, hangtags, barcodes, and export wash-care labels.",
            },
            {
              icon: Palette,
              title: "Bespoke Colours",
              text: "Pantone dye matching and 120+ OEKO-TEX Standard 100 AZO-free embroidery yarn shades.",
            },
            {
              icon: ClipboardCheck,
              title: "Custom Sizing",
              text: "Tailored shawl dimensions, kaftan grading (S–XXL), and one-size poncho export cuts.",
            },
            {
              icon: PackageCheck,
              title: "Retail Packaging",
              text: "Individual polybags, branded tissue wraps, and gift-ready presentation boxes on request.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="border border-rule bg-white p-6"
              >
                <Icon className="h-6 w-6 text-crimson" />
                <h2 className="mt-4 font-serif text-lg font-bold text-ink">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-steel">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 border border-rule bg-paper p-8 lg:p-10">
          <h2 className="font-serif text-2xl font-bold text-ink">
            Four-Step Export Production Workflow
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.step} className="border-l-2 border-crimson pl-4">
                <p className="text-[11px] font-bold tracking-wider text-crimson uppercase">
                  {s.step}
                </p>
                <h3 className="mt-1 font-serif text-base font-bold text-ink">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-steel">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-rule pt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-navy-light"
            >
              Start OEM Enquiry
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/shade-cards"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-crimson uppercase hover:underline"
            >
              <CheckCircle2 className="h-4 w-4" />
              Browse Viscose Thread Shade Cards
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
