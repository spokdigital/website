// app/(main)/services/smm/layout.tsx
// Adjust PATH to this page's real URL.
import type { Metadata } from "next";
import { smmFaqs } from "./_components/faqs"; // ADDED: FAQ data for FAQPage schema

const SITE_URL = "https://www.spok.digital";
const PATH = "/services/smm";
const URL = `${SITE_URL}${PATH}`;

const TITLE = "Social Media Marketing Agency in UAE | Spok Digital";
const DESCRIPTION =
  "Grow your brand with a results-driven social media marketing agency in UAE. Spok Digital creates engaging content strategies that drive reach, leads and sales.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing agency UAE",
    "social media marketing Dubai",
    "social media management Dubai",
    "social media agency Dubai",
    "content strategy UAE",
    "Instagram marketing Dubai",
    "TikTok marketing UAE",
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
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Social Media Marketing in the UAE",
      serviceType: "Social Media Marketing",
      description: DESCRIPTION,
      url: URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Place", name: "Dubai" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Social Media Marketing",
          item: URL,
        },
      ],
    },
    // ADDED: FAQPage, built from the same data rendered on the page
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: smmFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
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
