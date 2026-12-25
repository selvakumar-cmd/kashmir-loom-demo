import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PreviewBanner } from "@/components/PreviewBanner";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";
import { siteConfig } from "@/data/siteConfig";
import { ProductStoreProvider } from "@/lib/productStore";
import "./globals.css";

const serif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | Manufacturers & Exporters Since 1970`,
  description: siteConfig.hero.description,
  icons: {
    icon: "/images/brand/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <ProductStoreProvider>
          <SmoothScroll />
          <PreviewBanner />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppConcierge />
        </ProductStoreProvider>
      </body>
    </html>
  );
}
