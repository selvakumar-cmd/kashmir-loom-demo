import { PageBanner } from "@/components/PageBanner";
import { ShadeCardGallery } from "@/components/ShadeCardGallery";

export default function ShadeCardsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Embroidery & Custom Dyeing"
        title="Viscose Thread Shade Cards (OEKO-TEX Standard 100)"
        description="Official AZO-free embroidery yarn shade reference for custom Kaftans, Shawls, and Pashmina orders. Click any card to inspect exact shade numbers and send your chosen codes via WhatsApp."
        breadcrumb="Shade Cards"
      />
      <ShadeCardGallery />
    </>
  );
}
