import type { Metadata } from "next";
import "@fontsource-variable/saira";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource-variable/lora";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/700.css";
import "@/styles/tokens.css";
import "@/styles/global.css";
import "@/styles/typography.css";
import "@/styles/layout.css";
import "@/styles/motion.css";
import "@/styles/sections.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { GarageDrawer } from "@/components/modals/GarageDrawer";
import { EnquiryModal } from "@/components/modals/EnquiryModal";
import { SITE_CONFIG } from "@/data/siteConfig";

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://royalenfield-flagship.vercel.app");

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.showcaseTitle,
    template: "%s | Royal Enfield Digital Flagship",
  },
  description:
    "Interactive architectural digital showcase for Royal Enfield India featuring 17 verified motorcycles, 3D exhibition bays, heritage pavilion, mechanical engineering, and authorised dealer discovery.",
  metadataBase: new URL(siteOrigin),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.showcaseTitle,
    description:
      "Scrolling is Walking In: explore Royal Enfield India's verified 17-motorcycle line, 3D showroom, heritage corridor, and engineering dossiers.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Preloader />
        <Header />
        {children}
        <Footer />
        <GarageDrawer />
        <EnquiryModal />
      </body>
    </html>
  );
}
