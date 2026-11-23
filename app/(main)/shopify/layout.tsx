// app/(main)/<shopify-route>/layout.tsx
// PATH must match the real URL exactly (case-sensitive). Update it below.
import type { Metadata } from "next";

import { MetaPixel } from "@/app/lib/MetaPixel";

const SITE_URL = "https://www.spok.digital";
const PATH = "/shopify"; 
const PAGE_URL = `${SITE_URL}${PATH}`;

const TITLE = "Shopify Development Agency UAE | Store Design & Development";
const DESCRIPTION =
  "Build a high-converting Shopify store with Spok Digital. Get custom Shopify development, store migration, Shopify Plus solutions and conversion-focused design in UAE.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Shopify development agency UAE",
    "Shopify developers Dubai",
    "Shopify store design UAE",
    "Shopify Plus agency Dubai",
    "Shopify store migration",
    "custom Shopify development",
    "Spok Digital",
  ],
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Spok Digital",
    type: "website",
    locale: "en_AE",
    // images: [{ url: `${SITE_URL}/og/shopify.jpg`, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Escape "<" so the JSON can never close the script tag
const jsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      name: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${PAGE_URL}#service` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      inLanguage: "en-AE",
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Shopify Development & Design",
      serviceType: "Shopify Development",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "City", name: "Dubai" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Shopify Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Custom Shopify Development" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Shopify Store Design" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Shopify Store Migration" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Shopify Plus Solutions" },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Shopify Development", item: PAGE_URL },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />
      <MetaPixel pixelId="1531539528595725" />
      {children}
    </>
  );
}
