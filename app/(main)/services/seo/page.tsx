// app/(main)/seo-services/page.tsx
import type { Metadata } from "next";
import SeoLanding from "./seo-services";

const SITE_URL = "https://www.spok.digital";
const PATH = "/services/seo";
const URL = `${SITE_URL}${PATH}`;

const TITLE = "SEO Services in Dubai & UAE | Rank Higher, Get More Leads";
const DESCRIPTION =
  "Spok Digital delivers SEO services in Dubai and the UAE: technical SEO, content, local SEO and link building that turn Google rankings into inbound leads. Get a free SEO audit.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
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

const FAQS = [
  {
    q: "How long does SEO take to show results?",
    a: "Most sites see early movement in 2 to 3 months, with meaningful gains in traffic and leads between months 4 and 6. Timelines depend on your competition, your site’s history, and how much needs fixing at the start.",
  },
  {
    q: "Do you offer Arabic and English SEO?",
    a: "Yes. We optimise bilingual sites for the UAE market, including Arabic keyword research, localised content, and correct hreflang setup so each audience finds the right version of your site.",
  },
  {
    q: "How much do SEO services cost in Dubai?",
    a: "It depends on the size of your site, your market, and the scope of work. We scope every project after a free audit, so you get a clear plan and a fixed monthly price before you commit.",
  },
  {
    q: "Do you guarantee first-page rankings?",
    a: "No. Anyone who guarantees specific rankings is either misleading you or using tactics that risk a Google penalty. We commit to a clear plan, transparent reporting, and agreed targets for traffic and leads.",
  },
  {
    q: "Will I be locked into a long contract?",
    a: "No. Our SEO retainers run month to month after an initial setup period, so we earn your business every month.",
  },
  {
    q: "What do I get in the free SEO audit?",
    a: "A review of your technical health, current rankings, content gaps, and top competitors, with a prioritised list of the fixes that would move the needle most.",
  },
  // ── ADDED: extra FAQs (shown on the page and included in FAQ schema automatically) ──
  {
    q: "What does an SEO agency in Dubai do?",
    a: "An SEO agency improves how often and how high your website appears in Google and AI search results. That includes technical fixes, keyword research, on-page optimisation, content creation, local SEO, link building and monthly reporting, all aimed at bringing in more qualified traffic, enquiries and sales.",
  },
  {
    q: "What is the difference between SEO and Google Ads?",
    a: "Google Ads (PPC) buys instant visibility, and traffic stops when you stop paying. SEO earns unpaid rankings that build over time and keep bringing in traffic. Many UAE businesses run both: ads for quick wins and SEO to lower their cost per lead in the long term.",
  },
  {
    q: "Do you offer local SEO in Dubai?",
    a: "Yes. We optimise your Google Business Profile, build local citations, manage review strategy and create area-specific pages so you appear in the map pack and “near me” searches across Dubai, Abu Dhabi, Sharjah and the rest of the UAE.",
  },
  {
    q: "What is GEO or AI search optimisation?",
    a: "Generative engine optimisation (GEO) helps your brand get mentioned and cited in AI-generated answers from tools like ChatGPT, Gemini, Perplexity and Google AI Overviews. It builds on strong SEO with answer-focused content, structured data and trusted brand mentions.",
  },
  {
    q: "Do you do SEO for e-commerce and Shopify stores?",
    a: "Yes. We optimise category and product pages, site structure, product schema, internal linking and page speed for Shopify and other e-commerce platforms, so your products rank for high-intent shopping searches.",
  },
  {
    q: "How do you measure SEO success?",
    a: "We track keyword rankings, organic traffic, Google Business Profile actions, leads, calls and sales from organic search using Google Analytics 4 and Search Console. You get a clear monthly report that shows what changed and what we are doing next.",
  },
  {
    q: "How do I choose the right SEO company in Dubai?",
    a: "Look for a clear strategy, transparent reporting tied to leads, proven technical and content skills, UAE and Arabic SEO experience, and white-hat methods. Avoid agencies that guarantee number one rankings or sell cheap bulk backlinks.",
  },
  {
    q: "Do I still need SEO if I run paid ads?",
    a: "Yes. Paid ads stop the moment your budget runs out, while SEO builds an asset that keeps working. Organic results also earn more trust and clicks from many searchers, and good SEO improves landing page quality, which can lower your ad costs.",
  },
];

// Escape "<" so the JSON can never close the script tag
const jsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export default function SeoServicesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "SEO Services in Dubai",
        serviceType: "Search Engine Optimization",
        description: DESCRIPTION,
        url: URL,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: [
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Place", name: "Dubai" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "SEO Services", item: URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />
      <SeoLanding faqs={FAQS} />
    </>
  );
}
