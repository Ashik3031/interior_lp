import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { COMPANY_INFO } from "@/data/campaignConfig";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import "@/styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://richmaninterior.ae";

const FAVICON_URL =
  "https://res.cloudinary.com/dugtxybef/image/upload/v1795781563/RM_Interior_-_Logo_1_wbgngy.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Luxury Villa Renovation in Dubai | Richman Interiors",
  description:
    "Transform your existing villa with bespoke interior design and complete renovation solutions by Richman Interiors. Book your private villa renovation consultation in Dubai.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Luxury Villa Renovation in Dubai | Richman Interiors",
    description:
      "Transform your existing villa with bespoke interior design and complete renovation solutions by Richman Interiors. Book your private villa renovation consultation in Dubai.",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/images/hero-villa-living.jpg",
        width: 1920,
        height: 1080,
        alt: "Luxury villa renovation in Dubai by Richman Interiors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Villa Renovation in Dubai | Richman Interiors",
    description:
      "Transform your existing villa with bespoke interior design and complete renovation solutions by Richman Interiors.",
    images: ["/images/hero-villa-living.jpg"],
  },
  icons: {
    icon: FAVICON_URL,
    apple: FAVICON_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: COMPANY_INFO.name,
    url: COMPANY_INFO.website,
    telephone: COMPANY_INFO.phoneDisplay,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "The Tower Plaza Hotel - Office 2004 & 2003A, Sheikh Zayed Rd - Trade Center First",
      addressLocality: COMPANY_INFO.city,
      addressCountry: COMPANY_INFO.country,
    },
    areaServed: {
      "@type": "City",
      name: "Dubai",
    },
    sameAs: [
      COMPANY_INFO.socials.instagram,
      COMPANY_INFO.socials.facebook,
      COMPANY_INFO.socials.youtube,
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PH2XVLDC"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F7F5F0] font-sans text-[#20201E] selection:bg-[#B49A70] selection:text-[#20201E]">
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#20201E] focus:px-4 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#F7F5F0]"
        >
          Skip to main content
        </a>
        {children}
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <TrackingScripts />
      </body>
    </html>
  );
}
