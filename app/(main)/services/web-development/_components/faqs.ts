// app/(main)/services/web-development/_components/faqs.ts
// Single source of truth: rendered on the page AND output as FAQPage JSON-LD in layout.tsx.
// Answers are plain text (no JSX) so they can go straight into structured data.

export type Faq = { q: string; a: string };

export const webFaqs: Faq[] = [
  {
    q: "What does a website development company in Dubai do?",
    a: "A website development company plans, designs, builds and launches your website, then keeps it fast, secure and up to date. At Spok Digital that covers strategy, UI/UX design, custom development, Shopify and e-commerce stores, SEO-ready structure, analytics setup and ongoing support for businesses across Dubai and the UAE.",
  },
  {
    q: "How much does website development cost in Dubai?",
    a: "The cost of a website in Dubai depends on the number of pages, custom design, features such as booking or e-commerce, integrations, Arabic and English content, and whether you need a CMS. A simple business website costs far less than a custom e-commerce store or web app. We share a clear, itemised quote after a free strategy call.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A landing page or small business website usually takes two to four weeks. A larger corporate website or Shopify store typically takes four to eight weeks, and complex custom builds or migrations can take longer. You get a timeline with milestones before work starts.",
  },
  {
    q: "Do you build Shopify stores in the UAE?",
    a: "Yes. We are a Shopify development agency in Dubai offering store setup, custom theme design and development, Shopify Plus builds, app integrations, migrations and ongoing optimisation for e-commerce brands across the UAE and GCC.",
  },
  {
    q: "Should I choose Shopify, WordPress or a custom website?",
    a: "Shopify is usually the best choice for selling products online because checkout, payments and inventory are built in. WordPress suits content-heavy websites and blogs. A custom website built with Next.js suits brands that need maximum speed, unique functionality or a fully bespoke design. We recommend the right platform after understanding your goals and budget.",
  },
  {
    q: "Can you migrate my existing store to Shopify?",
    a: "Yes. We migrate stores from WooCommerce, Magento, Wix, BigCommerce and custom platforms to Shopify, including products, customers, order history and URL redirects, so you keep your search rankings.",
  },
  {
    q: "Do you integrate UAE payment gateways?",
    a: "Yes. We set up Shopify Payments where available and integrate popular UAE options such as Tabby and Tamara (buy now, pay later), Network International, Telr, Checkout.com, Stripe, Apple Pay and cash on delivery, along with AED pricing and multi-currency for GCC customers.",
  },
  {
    q: "Can you build an Arabic and English website?",
    a: "Yes. We build bilingual websites and Shopify stores with full Arabic right-to-left (RTL) layouts, language switching and properly localised content, not just translated text.",
  },
  {
    q: "Will my website be SEO-friendly?",
    a: "Yes. Every website we build has a clean, crawlable structure, fast load times, mobile-first design, optimised meta tags, schema markup, XML sitemaps and Google Analytics and Search Console setup, so it is ready to rank on Google and be cited by AI search tools.",
  },
  {
    q: "Will my website work well on mobile?",
    a: "Yes. Most UAE visitors browse on their phones, so we design mobile-first and test on real devices. We also optimise Core Web Vitals so pages load quickly on mobile networks.",
  },
  {
    q: "Do you offer website maintenance and support after launch?",
    a: "Yes. We offer ongoing support that covers updates, security, backups, speed monitoring, content changes and conversion improvements, so your website keeps performing after launch.",
  },
  {
    q: "Will I own my website?",
    a: "Yes. Once the project is complete you own your website, design files, content and domain. We set up hosting and admin access in your name so you are never locked in.",
  },
];
