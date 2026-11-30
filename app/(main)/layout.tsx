import NavBar from "./App chunks/components/Navbar";
import ToTop from "./App chunks/components/ToTop";
import Footer from "./App chunks/components/Footer";
import ImportantLinks from "./App chunks/components/ImportantLinks";

import { MetaPixel } from "../lib/MetaPixel";
import { PixelPageView } from "../lib/pageView";
import { Suspense } from "react";
import { Metadata } from "next";

const SITE_URL = "https://www.spok.digital";
const PATH = "/";
const URL = `${SITE_URL}${PATH}`;

const TITLE = "Shopify Development Agency UAE | Store Design & Development";
const DESCRIPTION =
  "Build a high-converting Shopify store with Spok Digital. Custom Shopify development, store migration, Shopify Plus B2B solutions and conversion-focused design in the UAE.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Shopify development agency UAE",
    "Shopify development Dubai",
    "Shopify agency Dubai",
    "Shopify store design UAE",
    "Shopify Plus agency UAE",
    "Shopify migration Dubai",
    "Figma to Shopify",
    "Shopify B2B wholesale",
    "custom Shopify app development",
    "Shopify speed optimization",
    "Spok Digital",
  ],
  alternates: { canonical: URL },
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
    url: URL,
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
const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

const service = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description },
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Shopify Development in the UAE",
      serviceType: "Shopify Development",
      description: DESCRIPTION,
      url: URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Place", name: "Dubai" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Shopify Development Services",
        itemListElement: [
          service(
            "Build New Shopify Store",
            "Custom-built Shopify stores designed to convert from day one, tailored to your brand.",
          ),
          service(
            "Figma to Shopify",
            "Pixel-perfect Figma designs converted into clean, performant, hand-coded Shopify themes.",
          ),
          service(
            "Shopify Audit",
            "In-depth UX, performance and conversion audit with a clear roadmap to fix issues.",
          ),
          service(
            "Platform Migration",
            "Migration from Magento, WooCommerce, BigCommerce or any platform to Shopify with zero downtime.",
          ),
          service(
            "B2B & Wholesale",
            "Shopify Plus B2B solutions with custom pricing, bulk ordering and wholesale portals.",
          ),
          service(
            "Custom App Development",
            "Bespoke Shopify apps that extend your store's functionality.",
          ),
          service(
            "Speed Optimization",
            "Core Web Vitals, image and asset compression, code clean-up and CDN/caching strategy.",
          ),
        ],
      },
    },
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-AE",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Shopify Development",
          item: URL,
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />
      <MetaPixel pixelId="1531539528595725" />
      <Suspense fallback={null}>
        <PixelPageView />
      </Suspense>

      <div className="w-full relative">
        <NavBar />
      </div>
      <ToTop />
      {children}
      <Footer />
      <ImportantLinks />
    </>
  );
}
