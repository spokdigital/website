import type { Metadata } from "next";

const SITE_URL = "https://www.spok.digital";
const PATH = "/contact";
const URL = `${SITE_URL}${PATH}`;

const TITLE =
  "Contact Spok Digital | Shopify & Digital Marketing Agency in Dubai";
const DESCRIPTION =
  "Get in touch with Spok Digital in Business Bay, Dubai. Talk to our team about Shopify development, web design, SEO and performance marketing, or book a free strategy call.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "contact Spok Digital",
    "Spok Digital Dubai",
    "Shopify agency Dubai contact",
    "digital marketing agency Business Bay",
    "web development agency Dubai",
    "book a strategy call",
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
    // images: [{ url: `${SITE_URL}/og/contact.jpg`, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Escape "<" so the JSON can never close the script tag
const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-AE",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      // If you already define this node in the root layout or homepage,
      // remove it from here to avoid duplicate @id declarations.
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: "Spok Digital",
      url: SITE_URL,
      email: "info@spok.digital",
      telephone: "+971507121707",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Churchill Towers, Business Bay",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Place", name: "Dubai" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+971507121707",
          email: "info@spok.digital",
          areaServed: "AE",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Contact", item: URL },
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />
      {children}
    </>
  );
}
