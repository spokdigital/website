// app/(main)/services/web-development/_components/WebSeoContent.tsx
// Server component: no "use client", no JS needed. The FAQ uses native <details>.
// Styles copy the existing page (Tag / Card / secHead) so the new sections match.

import Link from "next/link";
import {
  Code2,
  ShoppingBag,
  ShoppingCart,
  LayoutTemplate,
  PenTool,
  RefreshCw,
  Database,
  Wrench,
  Store,
  Palette,
  Crown,
  ArrowRightLeft,
  Puzzle,
  CreditCard,
  Languages,
  Gauge,
  Search,
  ShieldCheck,
  Building2,
  UtensilsCrossed,
  Hotel,
  Stethoscope,
  Shirt,
  GraduationCap,
  Car,
  Briefcase,
  CheckCircle,
  Plus,
  ArrowRight,
} from "lucide-react";
import { webFaqs } from "./faqs";

const secHead =
  "font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[.18em] text-primary/70 mb-4">
      <span className="w-4 h-px bg-primary/50 inline-block" />
      {children}
    </p>
  );
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-black/2
                  bg-white shadow-xs backdrop-blur-xs hover:-translate-y-1.5
                  transition-all duration-300 group ${className}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {children}
    </div>
  );
}

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-10 h-10 rounded-xl bg-primary/8 border border-primary/20 flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-gray-50 transition-all duration-300">
      {children}
    </div>
  );
}

// ── Data ─────────────────────────────────────────────────────────────────────

const services = [
  {
    icon: <Code2 size={20} />,
    title: "Custom website development",
    desc: "Fast, secure websites built with modern frameworks like Next.js and React, designed around your brand and your conversion goals.",
  },
  {
    icon: <ShoppingBag size={20} />,
    title: "Shopify store development",
    desc: "Shopify and Shopify Plus stores with custom themes, UAE payment gateways and checkout flows built to sell.",
  },
  {
    icon: <ShoppingCart size={20} />,
    title: "E-commerce website development",
    desc: "Online stores with product catalogues, filters, wishlists, reviews and integrations with inventory, shipping and CRM tools.",
  },
  {
    icon: <LayoutTemplate size={20} />,
    title: "Landing page design",
    desc: "High-converting landing pages for Google and Meta ad campaigns, built to load fast and capture leads.",
  },
  {
    icon: <PenTool size={20} />,
    title: "UI/UX website design",
    desc: "Wireframes, user journeys and polished interface design that make it easy for visitors to take the next step.",
  },
  {
    icon: <RefreshCw size={20} />,
    title: "Website redesign & migration",
    desc: "Modernise an outdated site or move platforms without losing content, traffic or search rankings.",
  },
  {
    icon: <Database size={20} />,
    title: "CMS & WordPress websites",
    desc: "Easy-to-manage websites on WordPress or a headless CMS so your team can update pages and blogs without a developer.",
  },
  {
    icon: <Wrench size={20} />,
    title: "Maintenance & support",
    desc: "Updates, security, backups, speed monitoring and ongoing improvements after launch.",
  },
];

const shopifyServices = [
  {
    icon: <Store size={20} />,
    title: "Shopify store setup",
    desc: "Store configuration, product import, collections, shipping zones, taxes and VAT settings for the UAE.",
  },
  {
    icon: <Palette size={20} />,
    title: "Custom Shopify themes",
    desc: "Bespoke theme design or customisation of an existing theme to match your brand and lift conversion rate.",
  },
  {
    icon: <Crown size={20} />,
    title: "Shopify Plus development",
    desc: "Scalable builds for high-volume brands, with checkout customisation, automation and B2B features.",
  },
  {
    icon: <ArrowRightLeft size={20} />,
    title: "Shopify migration",
    desc: "Move from WooCommerce, Magento, Wix or BigCommerce with products, customers, orders and SEO redirects intact.",
  },
  {
    icon: <Puzzle size={20} />,
    title: "Apps & integrations",
    desc: "Klaviyo, reviews, subscriptions, ERP, CRM and courier integrations, plus custom app development when needed.",
  },
  {
    icon: <CreditCard size={20} />,
    title: "UAE payments & checkout",
    desc: "Tabby, Tamara, Network International, Telr, Checkout.com, Apple Pay, cash on delivery and AED multi-currency pricing.",
  },
];

const uaeReady = [
  {
    icon: <Languages size={20} />,
    title: "Arabic & English (RTL)",
    desc: "Bilingual websites with proper right-to-left layouts and localised content for UAE and GCC audiences.",
  },
  {
    icon: <Gauge size={20} />,
    title: "Fast on mobile",
    desc: "Mobile-first builds optimised for Core Web Vitals, because most UAE visitors browse on their phones.",
  },
  {
    icon: <Search size={20} />,
    title: "SEO & AI search ready",
    desc: "Clean structure, schema markup, sitemaps and meta data so you can rank on Google and get cited by AI tools.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Secure & privacy-aware",
    desc: "SSL, secure hosting, backups and cookie and privacy setups aligned with UAE data protection requirements.",
  },
];

const comparison: [string, string, string, string][] = [
  ["Best for", "Selling products online", "Content-led business sites & blogs", "Unique features & top performance"],
  ["Speed to launch", "Fast", "Fast to medium", "Medium"],
  ["Checkout & payments", "Built in", "Via plugins (WooCommerce)", "Fully custom"],
  ["Design freedom", "High (custom themes)", "High", "Unlimited"],
  ["Ongoing maintenance", "Low — Shopify handles hosting", "Regular plugin & security updates", "Managed by your developer"],
  ["Typical users", "D2C, fashion, beauty, retail", "Clinics, consultants, real estate", "Startups, SaaS, scaling brands"],
];

const industries = [
  { icon: <Shirt size={18} />, label: "Fashion, beauty & D2C" },
  { icon: <Building2 size={18} />, label: "Real estate & developers" },
  { icon: <UtensilsCrossed size={18} />, label: "Restaurants & F&B" },
  { icon: <Hotel size={18} />, label: "Hospitality & travel" },
  { icon: <Stethoscope size={18} />, label: "Clinics & healthcare" },
  { icon: <GraduationCap size={18} />, label: "Education & training" },
  { icon: <Car size={18} />, label: "Automotive" },
  { icon: <Briefcase size={18} />, label: "B2B & professional services" },
];

const pricingFactors = [
  "Number of pages or products",
  "Custom design vs. theme-based",
  "Platform (Shopify, WordPress, custom)",
  "E-commerce and payment features",
  "Arabic and English (RTL) versions",
  "Third-party integrations (CRM, ERP, couriers)",
  "Content, copywriting and photography",
  "Ongoing support and maintenance",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function WebSeoContent() {
  return (
    <>
      {/* ─────────────── INTRO / KEYWORD SECTION ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
          <div>
            <Tag>Web development company in Dubai</Tag>
            <h2 className={secHead}>WEBSITE</h2>
            <h2 className={secHead}>DEVELOPMENT IN</h2>
            <h2 className={secHead}>
              <span className="text-primary">DUBAI, UAE</span>
            </h2>
          </div>
          <div className="space-y-5 text-gray-700 font-light leading-relaxed">
            <p>
              Spok Digital is a website development company in Dubai that
              builds fast, responsive and conversion-focused websites for
              businesses across the UAE. From corporate websites and landing
              pages to Shopify stores and custom web applications, we design
              and develop every site to turn visitors into leads and sales.
            </p>
            <p>
              Your website is often the first place a customer decides whether
              to trust you. That is why we combine strategy, UI/UX design,
              clean development and SEO from day one, so your site looks
              premium, loads quickly on mobile and is easy to find on Google.
            </p>
            <p>
              Whether you are launching a startup in Dubai, scaling an
              e-commerce brand in Abu Dhabi or replacing an outdated website in
              Sharjah, our web design and development team handles the full
              project, from planning and design to launch and ongoing support.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────── SERVICES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Our services</Tag>
          <h2 className={secHead}>WEBSITE DEVELOPMENT</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">SERVICES</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            One team for everything your website needs, from the first
            wireframe to long-term growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {services.map((s) => (
            <Card key={s.title} className="p-6">
              <IconBox>{s.icon}</IconBox>
              <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                {s.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── SHOPIFY (dark band) ─────────────── */}
      <section className="mt-24 py-20 bg-black">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 mb-12 items-end">
            <div>
              <Tag>Shopify agency Dubai</Tag>
              <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-gray-50">
                SHOPIFY WEBSITE
              </h2>
              <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-primary">
                DEVELOPMENT
              </h2>
            </div>
            <div className="space-y-4 text-gray-50/60 font-light leading-relaxed">
              <p>
                Shopify is the fastest way for UAE brands to start selling
                online and scale without worrying about hosting, security or
                checkout. As a Shopify development agency in Dubai, we design,
                build and optimise Shopify stores that are set up for the local
                market from day one.
              </p>
              <p>
                Planning a new store?{" "}
                <Link
                  href="/shopify"
                  className="text-primary underline underline-offset-4 hover:no-underline"
                >
                  See our Shopify store development packages
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {shopifyServices.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl p-6 border border-white/[.07] bg-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-5 text-primary">
                  {s.icon}
                </div>
                <h3 className="text-gray-50 font-medium mb-2 text-[15px]">
                  {s.title}
                </h3>
                <p className="text-gray-50/60 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── PLATFORM COMPARISON ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12">
          <Tag>Choosing a platform</Tag>
          <h2 className={secHead}>SHOPIFY VS WORDPRESS</h2>
          <h2 className={`${secHead} mb-4`}>
            VS <span className="text-primary">CUSTOM WEBSITE</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            The right platform depends on what your website needs to do. Here
            is how the three options we build on compare.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/[.07] bg-white shadow-xs">
          <table className="w-full text-sm text-left min-w-[720px]">
            <caption className="sr-only">
              Comparison of Shopify, WordPress and custom website development
            </caption>
            <thead>
              <tr className="border-b border-black/[.07]">
                <th scope="col" className="p-5 font-medium text-gray-500">
                  &nbsp;
                </th>
                <th scope="col" className="p-5 font-semibold text-primary">
                  Shopify
                </th>
                <th scope="col" className="p-5 font-semibold text-gray-900">
                  WordPress
                </th>
                <th scope="col" className="p-5 font-semibold text-gray-900">
                  Custom (Next.js)
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, shopify, wp, custom]) => (
                <tr
                  key={label}
                  className="border-b last:border-b-0 border-black/[.05]"
                >
                  <th scope="row" className="p-5 font-medium text-gray-900">
                    {label}
                  </th>
                  <td className="p-5 text-gray-700">{shopify}</td>
                  <td className="p-5 text-gray-600">{wp}</td>
                  <td className="p-5 text-gray-600">{custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────── BUILT FOR THE UAE ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Made for the UAE</Tag>
          <h2 className={secHead}>WEBSITES BUILT FOR</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">UAE CUSTOMERS</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {uaeReady.map((u) => (
            <Card key={u.title} className="p-6">
              <IconBox>{u.icon}</IconBox>
              <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                {u.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{u.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── INDUSTRIES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12 text-center">
          <Tag>Industries</Tag>
          <h2 className={secHead}>INDUSTRIES WE</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">BUILD FOR</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {industries.map((i) => (
            <Card key={i.label} className="p-5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/8 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                {i.icon}
              </div>
              <h3 className="text-gray-900 text-sm font-medium leading-snug">
                {i.label}
              </h3>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── PRICING FACTORS ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <Tag>Pricing</Tag>
            <h2 className={secHead}>WEBSITE DEVELOPMENT</h2>
            <h2 className={`${secHead} mb-6`}>
              COST IN <span className="text-primary">DUBAI</span>
            </h2>
            <p className="text-gray-700 font-light leading-relaxed mb-4">
              Every website is quoted on what it needs to do, so you never pay
              for features you won’t use. Small business websites and landing
              pages can launch in a few weeks, while Shopify stores and custom
              builds are planned in clear milestones.
            </p>
            <p className="text-gray-700 font-light leading-relaxed mb-8">
              Want your new site to rank? Pair it with our{" "}
              <Link
                href="/services/seo"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                SEO services in Dubai
              </Link>
              .
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-primary text-gray-50 hover:brightness-110 transition-all shadow-[0_0_32px_rgba(222,15,63,.35)]"
            >
              Get a website quote <ArrowRight size={16} />
            </Link>
          </div>

          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What affects the cost of a website in the UAE?
            </h3>
            <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-4">
              {pricingFactors.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm text-gray-700"
                >
                  <CheckCircle
                    size={14}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  {f}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* ─────────────── FAQ ─────────────── */}
      <section className="container mt-24" id="faq">
        <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-10 items-start">
          <div className="lg:sticky lg:top-28">
            <Tag>FAQ</Tag>
            <h2 className={secHead}>FREQUENTLY ASKED</h2>
            <h2 className={`${secHead} mb-4`}>
              <span className="text-primary">QUESTIONS</span>
            </h2>
            <p className="text-gray-700 font-light max-w-sm">
              Common questions about website and Shopify development in Dubai
              and the UAE.
            </p>
          </div>

          <div className="space-y-3">
            {webFaqs.map((f, i) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-black/[.07] bg-white shadow-xs open:border-primary/30 transition-colors"
                open={i === 0}
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-gray-900 font-medium text-[15px]">
                    {f.q}
                  </h3>
                  <span className="w-8 h-8 rounded-full bg-primary/8 border border-primary/20 flex items-center justify-center text-primary shrink-0 transition-transform duration-300 group-open:rotate-45">
                    <Plus size={16} />
                  </span>
                </summary>
                <p className="px-6 pb-6 -mt-1 text-gray-600 text-sm leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
