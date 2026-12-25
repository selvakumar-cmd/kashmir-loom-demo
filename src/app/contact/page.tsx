import { Factory, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageBanner } from "@/components/PageBanner";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${siteConfig.brandName}! I'd like to connect with your New Delhi export desk.`
  );

  return (
    <>
      <PageBanner
        eyebrow="Export Desk & Showroom"
        title="Contact Kashmir Textile Industries"
        description="Reach our Lajpat Nagar, New Delhi export office directly for wholesale quotations, custom OEM sampling, and global shipping enquiries."
        breadcrumb="Contact"
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-rule bg-paper p-6">
              <h2 className="font-serif text-lg font-bold text-ink">
                Office &amp; Manufacturing Details
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-steel">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <div>
                    <p className="text-xs font-bold text-ink uppercase">
                      New Delhi Export Office
                    </p>
                    <p className="mt-0.5">{siteConfig.officeAddress}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Factory className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <div>
                    <p className="text-xs font-bold text-ink uppercase">
                      Manufacturing Unit
                    </p>
                    <p className="mt-0.5">{siteConfig.manufacturingLocation}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <div>
                    <p className="text-xs font-bold text-ink uppercase">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block hover:text-crimson"
                    >
                      {siteConfig.phoneMainDisplay} (Main / WhatsApp)
                    </a>
                    <p>{siteConfig.phoneSecondaryDisplay} (Alternate)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <div>
                    <p className="text-xs font-bold text-ink uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 block hover:text-crimson"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <div>
                    <p className="text-xs font-bold text-ink uppercase">
                      Instagram
                    </p>
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block hover:text-crimson"
                    >
                      {siteConfig.instagramHandle}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden border border-rule bg-paper">
              <iframe
                title="Kashmir Textile Industries New Delhi Office Map"
                src="https://www.google.com/maps?q=27+M+Block+Lajpat+Nagar+2+New+Delhi+110024&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
