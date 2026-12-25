import { siteConfig } from "@/data/siteConfig";

export function PreviewBanner() {
  if (!siteConfig.previewMode) return null;

  return (
    <div className="border-b border-crimson/40 bg-black px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.14em] text-white/90 uppercase">
      <span className="font-semibold text-amber-400">Preview Build</span>
      <span className="mx-2 text-white/30">|</span>
      <span>Prepared by {siteConfig.previewStudioName}</span>
      <span className="hidden md:inline">
        <span className="mx-2 text-white/30">|</span>
        <span className="text-white/75">
          Pending Final Approval &amp; Custom Domain Connection
        </span>
      </span>
    </div>
  );
}
