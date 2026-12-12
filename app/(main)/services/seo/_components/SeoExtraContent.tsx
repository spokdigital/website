// app/(main)/services/seo/_components/SeoExtraContent.tsx
// Server component: no "use client", no JS needed.
// Your page already has an FAQ section, so this component has none. Extra FAQs go in page.tsx.
// Styles copy the existing page (Tag / Card / secHead) so the new sections match.

import Link from "next/link";
import {
  Wrench,
  FileText,
  Layers,
  MapPin,
  Link2,
  ShoppingCart,
  Languages,
  Sparkles,
  MessageSquareQuote,
  ListChecks,
  Network,
  Gauge,
  Star,
  Navigation,
  CheckCircle,
  XCircle,
  Building2,
  Stethoscope,
  Hotel,
  ShoppingBag,
  GraduationCap,
  Car,
  Briefcase,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";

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
    icon: <Wrench size={20} />,
    title: "Technical SEO",
    desc: "Site speed, Core Web Vitals, crawlability, indexing, XML sitemaps, robots.txt, schema markup and fixing errors that stop Google from ranking your pages.",
  },
  {
    icon: <FileText size={20} />,
    title: "On-page SEO",
    desc: "Keyword mapping, title tags, meta descriptions, headings, internal links and content updates so every page targets the right search.",
  },
  {
    icon: <Layers size={20} />,
    title: "Content SEO",
    desc: "Topic clusters, service pages and blog content written around what your UAE buyers actually search for, built to rank and convert.",
  },
  {
    icon: <MapPin size={20} />,
    title: "Local SEO in Dubai",
    desc: "Google Business Profile optimisation, map pack rankings, reviews, local citations and location pages for every area you serve.",
  },
  {
    icon: <Link2 size={20} />,
    title: "Link building & digital PR",
    desc: "White-hat backlinks from relevant UAE and GCC publications, directories and industry sites that build real authority.",
  },
  {
    icon: <ShoppingCart size={20} />,
    title: "E-commerce & Shopify SEO",
    desc: "Category and product page optimisation, faceted navigation, product schema and site structure for online stores.",
  },
  {
    icon: <Languages size={20} />,
    title: "Arabic & multilingual SEO",
    desc: "Arabic keyword research, localised content and correct hreflang so English and Arabic searchers each find the right page.",
  },
  {
    icon: <Sparkles size={20} />,
    title: "AI search optimisation (GEO)",
    desc: "Get your brand mentioned and cited in ChatGPT, Gemini, Perplexity and Google AI Overviews, not just ranked in blue links.",
  },
];

const geoTactics = [
  {
    icon: <MessageSquareQuote size={20} />,
    title: "Answer-first content",
    desc: "Clear, quotable answers to the questions your buyers ask AI assistants, structured so they are easy to cite.",
  },
  {
    icon: <ListChecks size={20} />,
    title: "Structured data",
    desc: "Organization, Service, FAQ and Product schema that helps search engines and AI models understand your brand.",
  },
  {
    icon: <Network size={20} />,
    title: "Brand mentions & citations",
    desc: "Earned mentions on trusted UAE sites, directories and communities that AI tools rely on as sources.",
  },
  {
    icon: <Gauge size={20} />,
    title: "AI visibility tracking",
    desc: "We monitor how AI tools describe your brand and competitors, then close the gaps.",
  },
];

const localPoints = [
  {
    icon: <Star size={20} />,
    title: "Google Business Profile",
    desc: "Complete, optimised profiles with categories, services, photos, posts and a steady flow of genuine reviews.",
  },
  {
    icon: <Navigation size={20} />,
    title: "“Near me” & map pack",
    desc: "Rank in the local 3-pack when people search for your service in Dubai, Abu Dhabi or Sharjah.",
  },
  {
    icon: <MapPin size={20} />,
    title: "Area landing pages",
    desc: "Pages for the communities you serve, from Business Bay and Dubai Marina to JLT, Downtown and beyond.",
  },
];

const comparison: [string, string, string][] = [
  ["How you pay", "Monthly investment in your site", "Pay for every click"],
  ["Speed of results", "Builds over 3–6+ months", "Traffic from day one"],
  ["When you stop", "Rankings and traffic keep working", "Traffic stops immediately"],
  ["Cost per lead over time", "Falls as rankings grow", "Stays tied to ad costs"],
  ["Trust from searchers", "High — organic results earn clicks", "Lower — labelled as ads"],
  ["Best for", "Long-term, compounding growth", "Quick wins, launches & testing"],
];

const lookFor = [
  "Clear strategy based on your business goals",
  "Transparent monthly reporting on traffic and leads",
  "Technical, content and link-building skills in one team",
  "Experience in the UAE market and Arabic SEO",
  "White-hat methods that follow Google’s guidelines",
];

const redFlags = [
  "Guaranteed #1 rankings",
  "Cheap bulk backlinks",
  "Reports that only show rankings, never leads",
  "Long lock-in contracts with no exit",
  "No access to your own data and accounts",
];

const industries = [
  { icon: <Building2 size={18} />, label: "Real estate" },
  { icon: <Stethoscope size={18} />, label: "Healthcare & clinics" },
  { icon: <Hotel size={18} />, label: "Hospitality & travel" },
  { icon: <ShoppingBag size={18} />, label: "E-commerce & retail" },
  { icon: <GraduationCap size={18} />, label: "Education" },
  { icon: <Car size={18} />, label: "Automotive" },
  { icon: <UtensilsCrossed size={18} />, label: "Restaurants & F&B" },
  { icon: <Briefcase size={18} />, label: "B2B & professional services" },
];

const pricingFactors = [
  "Size of your website",
  "Competition for your keywords",
  "Number of locations or markets",
  "English, Arabic or both",
  "Technical fixes needed",
  "Content volume per month",
  "Link building and digital PR",
  "Local SEO and Google Business Profile",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function SeoExtraContent() {
  return (
    <>
      {/* ─────────────── INTRO / KEYWORD SECTION ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
          <div>
            <Tag>SEO company in Dubai</Tag>
            <h2 className={secHead}>AN SEO AGENCY</h2>
            <h2 className={secHead}>FOCUSED ON</h2>
            <h2 className={secHead}>
              <span className="text-primary">REVENUE</span>
            </h2>
          </div>
          <div className="space-y-5 text-gray-700 font-light leading-relaxed">
            <p>
              Spok Digital is an SEO company in Dubai that helps UAE businesses
              rank higher on Google and turn organic search into a steady
              source of leads and sales. Our search engine optimisation
              services cover technical SEO, on-page optimisation, content,
              local SEO and link building, all managed by one team.
            </p>
            <p>
              Search has changed. Your customers now find answers on Google,
              in the map pack and inside AI tools like ChatGPT and Google AI
              Overviews. We optimise for all of them, so your brand shows up
              wherever buyers in Dubai, Abu Dhabi and across the UAE are
              searching.
            </p>
            <p>
              Rankings are only the start. We measure SEO by the enquiries,
              calls and sales it brings in, and report on those numbers every
              month.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────── DETAILED SERVICES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Our services</Tag>
          <h2 className={secHead}>SEARCH ENGINE</h2>
          <h2 className={`${secHead} mb-4`}>
            OPTIMISATION <span className="text-primary">SERVICES</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            A complete SEO service for UAE businesses, from fixing the
            foundations to earning authority and AI visibility.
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

      {/* ─────────────── GEO / AI SEARCH (dark band) ─────────────── */}
      <section className="mt-24 py-20 bg-black">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 mb-12 items-end">
            <div>
              <Tag>AI search</Tag>
              <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-gray-50">
                SEO FOR
              </h2>
              <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-primary">
                AI SEARCH (GEO)
              </h2>
            </div>
            <p className="text-gray-50/60 font-light leading-relaxed">
              Generative engine optimisation (GEO) is the practice of getting
              your brand cited inside AI-generated answers from ChatGPT,
              Gemini, Perplexity and Google AI Overviews. More UAE buyers now
              ask AI tools for recommendations, so being the answer matters as
              much as ranking first.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {geoTactics.map((g) => (
              <div
                key={g.title}
                className="rounded-2xl p-6 border border-white/[.07] bg-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-5 text-primary">
                  {g.icon}
                </div>
                <h3 className="text-gray-50 font-medium mb-2 text-[15px]">
                  {g.title}
                </h3>
                <p className="text-gray-50/60 text-sm leading-relaxed">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── LOCAL SEO ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Local SEO</Tag>
          <h2 className={secHead}>LOCAL SEO</h2>
          <h2 className={`${secHead} mb-4`}>
            SERVICES IN <span className="text-primary">DUBAI</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            For clinics, restaurants, real estate brokers and service
            businesses, the map pack is often where customers decide. We help
            you win it.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          {localPoints.map((l) => (
            <Card key={l.title} className="p-6">
              <IconBox>{l.icon}</IconBox>
              <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                {l.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{l.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── SEO VS PPC ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12">
          <Tag>Comparison</Tag>
          <h2 className={secHead}>SEO VS</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">GOOGLE ADS (PPC)</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            Both put you on Google, but they work very differently. Most
            growing UAE businesses use both, with SEO lowering their cost per
            lead over time.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/[.07] bg-white shadow-xs">
          <table className="w-full text-sm text-left min-w-[560px]">
            <caption className="sr-only">
              Comparison of SEO and Google Ads pay-per-click advertising
            </caption>
            <thead>
              <tr className="border-b border-black/[.07]">
                <th scope="col" className="p-5 font-medium text-gray-500">
                  &nbsp;
                </th>
                <th scope="col" className="p-5 font-semibold text-primary">
                  SEO
                </th>
                <th scope="col" className="p-5 font-semibold text-gray-900">
                  Google Ads (PPC)
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, seo, ppc]) => (
                <tr
                  key={label}
                  className="border-b last:border-b-0 border-black/[.05]"
                >
                  <th scope="row" className="p-5 font-medium text-gray-900">
                    {label}
                  </th>
                  <td className="p-5 text-gray-700">{seo}</td>
                  <td className="p-5 text-gray-500">{ppc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────── HOW TO CHOOSE AN SEO AGENCY ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12">
          <Tag>Buyer’s guide</Tag>
          <h2 className={secHead}>HOW TO CHOOSE AN</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">SEO AGENCY IN DUBAI</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What to look for
            </h3>
            <ul className="space-y-3">
              {lookFor.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 text-sm text-gray-700"
                >
                  <CheckCircle
                    size={15}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              Red flags to avoid
            </h3>
            <ul className="space-y-3">
              {redFlags.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 text-sm text-gray-700"
                >
                  <XCircle size={15} className="text-gray-400 shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* ─────────────── INDUSTRIES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12 text-center">
          <Tag>Industries</Tag>
          <h2 className={secHead}>INDUSTRIES WE</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">RANK</span>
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
            <h2 className={secHead}>SEO PACKAGES</h2>
            <h2 className={`${secHead} mb-6`}>
              IN <span className="text-primary">DUBAI</span>
            </h2>
            <p className="text-gray-700 font-light leading-relaxed mb-4">
              Every SEO package is scoped after a free audit, so you pay for
              the work your site actually needs. You get a fixed monthly price
              and a clear plan before you commit.
            </p>
            <p className="text-gray-700 font-light leading-relaxed mb-8">
              Is your website holding your rankings back? See our{" "}
              <Link
                href="/services/web-development"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                website development services in Dubai
              </Link>
              .
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-primary text-gray-50 hover:brightness-110 transition-all shadow-[0_0_32px_rgba(222,15,63,.35)]"
            >
              Get a free SEO audit <ArrowRight size={16} />
            </Link>
          </div>

          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What affects the cost of SEO in the UAE?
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
    </>
  );
}
