import { siteConfig } from "@/data/siteConfig";

export function PreviewBanner() {
  if (!siteConfig.previewMode) return null;

  return (
    <>
      <div className="sticky top-0 z-50 border-b border-gold/30 bg-charcoal px-4 py-2 text-center text-xs tracking-[0.16em] text-ivory uppercase">
        <span className="font-semibold text-gold">Demo Preview</span>
        <span className="mx-2 text-ivory/40">•</span>
        <span>Built by {siteConfig.previewStudioName}</span>
        <span className="hidden sm:inline">
          <span className="mx-2 text-ivory/40">•</span>
          <span className="text-ivory/80">
            Sample Catalogue &amp; Placeholder Brand — Ready for Your Domain
          </span>
        </span>
      </div>

      <div className="pointer-events-none fixed bottom-4 right-4 z-40 hidden rounded-full border border-gold/40 bg-charcoal/90 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-ivory/90 shadow-lg backdrop-blur-sm uppercase sm:block">
        Preview Mode · {siteConfig.previewStudioName}
      </div>
    </>
  );
}
