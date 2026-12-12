// app/(main)/services/influencer-marketing/_components/InfluencerSeoContent.tsx
// Server component: no "use client", no JS needed. The FAQ uses native <details>.
// Styles copy the existing page (Tag / Card / secHead) so the new sections match.

import Link from "next/link";
import {
  Compass,
  Search,
  Rocket,
  Package,
  CalendarDays,
  Handshake,
  Video,
  BarChart2,
  Instagram,
  Play,
  Ghost,
  Youtube,
  Linkedin,
  ShieldCheck,
  BadgeCheck,
  FileText,
  Languages,
  Shirt,
  Sparkles,
  UtensilsCrossed,
  Hotel,
  Building2,
  ShoppingBag,
  Car,
  Dumbbell,
  CheckCircle,
  Plus,
  ArrowRight,
} from "lucide-react";
import { influencerFaqs } from "./faqs";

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
    icon: <Compass size={20} />,
    title: "Influencer campaign strategy",
    desc: "Clear objectives, audience targeting, messaging, offers and KPIs before a single creator is contacted.",
  },
  {
    icon: <Search size={20} />,
    title: "Influencer discovery & vetting",
    desc: "Creators matched on audience data, engagement quality and brand fit, with fake-follower checks on every shortlist.",
  },
  {
    icon: <Rocket size={20} />,
    title: "Product launch campaigns",
    desc: "Coordinated creator rollouts that build hype and drive traffic in the first days of a launch.",
  },
  {
    icon: <Package size={20} />,
    title: "Product seeding & gifting",
    desc: "PR boxes and gifting programmes that put your product in the hands of relevant UAE creators.",
  },
  {
    icon: <CalendarDays size={20} />,
    title: "Events & activations",
    desc: "Creator invites, event coverage and live content for openings, launches and brand experiences in Dubai.",
  },
  {
    icon: <Handshake size={20} />,
    title: "Brand ambassador programmes",
    desc: "Long-term creator partnerships that build lasting trust instead of one-off posts.",
  },
  {
    icon: <Video size={20} />,
    title: "Content rights & whitelisting",
    desc: "Usage rights, Spark Ads and creator whitelisting so the best influencer content can power your paid ads.",
  },
  {
    icon: <BarChart2 size={20} />,
    title: "Reporting & ROI tracking",
    desc: "Tracked links, discount codes and clear reports on reach, engagement, leads and sales per creator.",
  },
];

const tiers = [
  {
    name: "Nano influencers",
    range: "1K – 10K followers",
    desc: "Highly engaged, community-level reach. Ideal for local businesses, seeding and authentic reviews.",
  },
  {
    name: "Micro influencers",
    range: "10K – 100K followers",
    desc: "Niche authority with strong trust and engagement. The best balance of cost, reach and conversions.",
  },
  {
    name: "Macro influencers",
    range: "100K – 1M followers",
    desc: "Large, established audiences for broad awareness, launches and regional campaigns.",
  },
  {
    name: "Mega & celebrity",
    range: "1M+ followers",
    desc: "Mass reach and instant visibility for flagship launches and big brand moments.",
  },
];

const platformPlays = [
  {
    icon: <Instagram size={20} />,
    name: "Instagram influencer marketing",
    desc: "Reels, stories and collab posts for lifestyle, beauty, fashion, F&B and hospitality brands.",
  },
  {
    icon: <Play size={20} />,
    name: "TikTok influencer marketing",
    desc: "Trend-led creator videos and Spark Ads that reach younger UAE and GCC audiences fast.",
  },
  {
    icon: <Ghost size={20} />,
    name: "Snapchat creators",
    desc: "Day-in-the-life stories from popular Gulf creators, especially strong with Emirati and Saudi audiences.",
  },
  {
    icon: <Youtube size={20} />,
    name: "YouTube creators",
    desc: "In-depth reviews and integrations for tech, automotive and higher-consideration purchases.",
  },
  {
    icon: <Linkedin size={20} />,
    name: "LinkedIn thought leaders",
    desc: "B2B creator partnerships for SaaS, finance, recruitment and professional services.",
  },
];

const compliance = [
  {
    icon: <BadgeCheck size={20} />,
    title: "Permit-holding creators",
    desc: "We only book creators who hold the UAE Media Council advertiser permit required for paid promotion.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Clear ad disclosure",
    desc: "Every paid partnership is labelled correctly, protecting your brand and the creator’s credibility.",
  },
  {
    icon: <FileText size={20} />,
    title: "Contracts & usage rights",
    desc: "Written agreements covering deliverables, timelines, exclusivity and how long you can reuse the content.",
  },
  {
    icon: <Languages size={20} />,
    title: "Culturally aware content",
    desc: "Arabic and English briefs that respect UAE values and land with Emirati, Arab and expat audiences.",
  },
];

const industries = [
  { icon: <Sparkles size={18} />, label: "Beauty & skincare" },
  { icon: <Shirt size={18} />, label: "Fashion & luxury" },
  { icon: <UtensilsCrossed size={18} />, label: "Restaurants & F&B" },
  { icon: <Hotel size={18} />, label: "Hospitality & tourism" },
  { icon: <Building2 size={18} />, label: "Real estate" },
  { icon: <ShoppingBag size={18} />, label: "E-commerce & retail" },
  { icon: <Car size={18} />, label: "Automotive" },
  { icon: <Dumbbell size={18} />, label: "Health & fitness" },
];

const pricingFactors = [
  "Number of influencers",
  "Influencer tier and audience size",
  "Platforms and content formats",
  "Number of posts, Reels and stories",
  "Campaign length and exclusivity",
  "Usage rights for paid ads",
  "Product seeding or event costs",
  "Reporting and tracking setup",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function InfluencerSeoContent() {
  return (
    <>
      {/* ─────────────── INTRO / KEYWORD SECTION ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
          <div>
            <Tag>Influencer agency in Dubai</Tag>
            <h2 className={secHead}>INFLUENCER</h2>
            <h2 className={secHead}>MARKETING AGENCY</h2>
            <h2 className={secHead}>
              IN <span className="text-primary">DUBAI, UAE</span>
            </h2>
          </div>
          <div className="space-y-5 text-gray-700 font-light leading-relaxed">
            <p>
              Spok Digital is an influencer marketing agency in Dubai that
              connects brands with the right creators across the UAE and GCC.
              We plan, manage and measure influencer campaigns on Instagram,
              TikTok, Snapchat and YouTube that build trust, reach the right
              audience and drive real enquiries and sales.
            </p>
            <p>
              In the UAE, people trust recommendations from creators they
              follow more than traditional ads. But the wrong influencer, a
              weak brief or no tracking can turn that trust into wasted
              budget. Our team handles creator discovery, vetting,
              negotiation, content approval and reporting, so every dirham is
              accountable.
            </p>
            <p>
              From micro-influencer campaigns for a new café in Dubai to
              multi-creator product launches across Abu Dhabi, Sharjah and
              Saudi Arabia, we build influencer marketing strategies around
              your goals, not follower counts.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────── SERVICES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Our services</Tag>
          <h2 className={secHead}>INFLUENCER MARKETING</h2>
          <h2 className={`${secHead} mb-4`}>
            SERVICES IN THE <span className="text-primary">UAE</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            Everything you need to run influencer campaigns that perform, from
            strategy to final report.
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

      {/* ─────────────── INFLUENCER TIERS ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Influencer tiers</Tag>
          <h2 className={secHead}>THE RIGHT CREATOR</h2>
          <h2 className={`${secHead} mb-4`}>
            FOR EVERY <span className="text-primary">GOAL</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            Bigger isn’t always better. We mix influencer tiers to balance
            reach, trust and budget for each campaign.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tiers.map((t, i) => (
            <Card key={t.name} className="p-6">
              <span className="absolute -top-3 -right-1 font-display text-[72px] leading-none text-black/4 select-none pointer-events-none group-hover:text-primary/[.07] transition-colors duration-500">
                0{i + 1}
              </span>
              <div className="relative z-10">
                <p className="text-xs font-medium text-primary mb-2">
                  {t.range}
                </p>
                <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                  {t.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {t.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── PLATFORMS ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Platforms</Tag>
          <h2 className={secHead}>WHERE WE RUN</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">CREATOR CAMPAIGNS</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
          {platformPlays.map((p) => (
            <Card key={p.name} className="p-6">
              <IconBox>{p.icon}</IconBox>
              <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                {p.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── COMPLIANCE (dark band) ─────────────── */}
      <section className="mt-24 py-20 bg-black">
        <div className="container">
          <div className="mb-12">
            <Tag>Compliance</Tag>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-gray-50">
              UAE-COMPLIANT
            </h2>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-primary mb-4">
              INFLUENCER MARKETING
            </h2>
            <p className="text-gray-50/60 font-light max-w-xl">
              Influencer advertising in the UAE is regulated. We handle the
              rules so your brand is protected on every campaign.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {compliance.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl p-6 border border-white/[.07] bg-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-5 text-primary">
                  {c.icon}
                </div>
                <h3 className="text-gray-50 font-medium mb-2 text-[15px]">
                  {c.title}
                </h3>
                <p className="text-gray-50/60 text-sm leading-relaxed">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── INDUSTRIES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12 text-center">
          <Tag>Industries</Tag>
          <h2 className={secHead}>INDUSTRIES WE</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">CAMPAIGN FOR</span>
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
            <h2 className={secHead}>INFLUENCER MARKETING</h2>
            <h2 className={`${secHead} mb-6`}>
              COST IN <span className="text-primary">DUBAI</span>
            </h2>
            <p className="text-gray-700 font-light leading-relaxed mb-4">
              There’s no fixed price for influencer marketing. A focused
              micro-influencer campaign can work on a modest budget, while
              celebrity launches need more. We build a campaign around your
              budget and show you exactly where it goes.
            </p>
            <p className="text-gray-700 font-light leading-relaxed mb-8">
              Need content for your own ads instead of creator reach? See our{" "}
              <Link
                href="/services/ugc-content-creation"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                UGC content creation services
              </Link>{" "}
              or our{" "}
              <Link
                href="/services/smm"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                social media marketing in Dubai
              </Link>
              .
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-primary text-gray-50 hover:brightness-110 transition-all shadow-[0_0_32px_rgba(222,15,63,.35)]"
            >
              Plan a campaign <ArrowRight size={16} />
            </Link>
          </div>

          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What affects the cost of influencer marketing in the UAE?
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
              Everything you need to know about influencer marketing in Dubai
              and the UAE.
            </p>
          </div>

          <div className="space-y-3">
            {influencerFaqs.map((f, i) => (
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
