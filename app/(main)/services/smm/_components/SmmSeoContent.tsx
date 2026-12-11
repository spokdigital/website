// app/(main)/services/smm/_components/SmmSeoContent.tsx
// Server component: no "use client", no JS needed. The FAQ uses native <details>.
// Styles copy the existing page (Tag / Card / secHead) so the new sections match.

import Link from "next/link";
import {
  Compass,
  PenTool,
  MessageCircle,
  Megaphone,
  Users,
  BarChart2,
  Instagram,
  Play,
  Ghost,
  Linkedin,
  ThumbsUp,
  Youtube,
  Languages,
  CalendarDays,
  ShieldCheck,
  Search,
  Building2,
  UtensilsCrossed,
  Hotel,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Car,
  Briefcase,
  CheckCircle,
  Plus,
  ArrowRight,
} from "lucide-react";
import { smmFaqs } from "./faqs";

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
    title: "Social media strategy & audits",
    desc: "We audit your current accounts and competitors in the UAE market, then build a strategy around your audience, goals and the platforms that actually drive sales.",
    points: ["Account & competitor audit", "Audience personas", "Content pillars & KPIs"],
  },
  {
    icon: <PenTool size={20} />,
    title: "Social media content creation",
    desc: "Scroll-stopping Reels, TikToks, carousels, stories and static posts, produced in English and Arabic and designed for each platform rather than recycled across all of them.",
    points: ["Short-form video & Reels", "Carousels & graphics", "Copywriting & captions"],
  },
  {
    icon: <MessageCircle size={20} />,
    title: "Community management",
    desc: "We reply to comments and DMs in your brand voice, route sales enquiries to your team and monitor mentions, so every conversation has a chance to become a customer.",
    points: ["Comment & DM handling", "Lead routing", "Reputation monitoring"],
  },
  {
    icon: <Megaphone size={20} />,
    title: "Paid social advertising",
    desc: "Performance campaigns on Meta, TikTok, Snapchat and LinkedIn, with UAE geo-targeting, lookalike audiences, retargeting and weekly creative testing to lower your cost per lead.",
    points: ["Meta & TikTok ads", "Snapchat & LinkedIn ads", "Retargeting & A/B testing"],
  },
  {
    icon: <Users size={20} />,
    title: "Influencer & UGC campaigns",
    desc: "We match your brand with UAE creators, write the briefs and manage delivery. Every paid collaboration is disclosed and creators hold the required UAE Media Council permit.",
    points: ["Creator sourcing", "Campaign briefs", "UGC for ads"],
  },
  {
    icon: <BarChart2 size={20} />,
    title: "Analytics & reporting",
    desc: "Live dashboards plus a monthly report that connects social activity to leads, sales and return on ad spend, with clear next steps rather than vanity metrics.",
    points: ["Live dashboards", "Monthly insights report", "Lead & ROAS tracking"],
  },
];

const platformPlays = [
  {
    icon: <Instagram size={20} />,
    name: "Instagram marketing",
    desc: "Reels, carousels, stories and Instagram Shopping to build a brand UAE audiences recognise, paired with Meta ads to turn followers into enquiries.",
    bestFor: "Lifestyle, F&B, beauty, real estate, retail",
  },
  {
    icon: <Play size={20} />,
    name: "TikTok marketing",
    desc: "Trend-led, native short-form video, creator collaborations and Spark Ads that reach younger UAE and GCC audiences at a lower cost per view.",
    bestFor: "E-commerce, fashion, F&B, entertainment",
  },
  {
    icon: <Ghost size={20} />,
    name: "Snapchat marketing",
    desc: "Snapchat remains one of the most-used apps among UAE and Saudi audiences. We run Snap Ads, Story Ads and AR Lenses with precise age and location targeting.",
    bestFor: "Retail, automotive, events, youth brands",
  },
  {
    icon: <Linkedin size={20} />,
    name: "LinkedIn marketing (B2B)",
    desc: "Founder and company thought leadership, document posts and Lead Gen Form ads targeted by job title, industry and company size across the UAE.",
    bestFor: "B2B, professional services, SaaS, recruitment",
  },
  {
    icon: <ThumbsUp size={20} />,
    name: "Facebook marketing",
    desc: "Community building, Groups and Meta ads with detailed demographic, interest and custom-audience targeting for wider UAE reach.",
    bestFor: "Local services, healthcare, education",
  },
  {
    icon: <Youtube size={20} />,
    name: "YouTube & Shorts",
    desc: "Shorts, explainers and pre-roll ads that build search visibility and trust for higher-consideration purchases.",
    bestFor: "Automotive, education, real estate, tech",
  },
];

const localisation = [
  {
    icon: <Languages size={20} />,
    title: "Arabic & English content",
    desc: "Bilingual captions, scripts and creatives adapted for UAE and GCC audiences, never just machine-translated.",
  },
  {
    icon: <CalendarDays size={20} />,
    title: "A UAE content calendar",
    desc: "Campaigns planned around Ramadan, Eid, UAE National Day, Dubai Shopping Festival, White Friday and back-to-school.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Compliant with UAE rules",
    desc: "Influencer work with permit-holding creators, clear ad disclosures and content that respects local cultural and advertising standards.",
  },
  {
    icon: <Search size={20} />,
    title: "Built to be found",
    desc: "Keyword-led captions, alt text and profiles that help your content surface in Instagram, TikTok and Google search, and get cited by AI search tools.",
  },
];

const industries = [
  { icon: <Building2 size={18} />, label: "Real estate & developers" },
  { icon: <UtensilsCrossed size={18} />, label: "Restaurants, cafés & F&B" },
  { icon: <Hotel size={18} />, label: "Hospitality & holiday homes" },
  { icon: <Stethoscope size={18} />, label: "Clinics, healthcare & aesthetics" },
  { icon: <ShoppingBag size={18} />, label: "E-commerce & retail" },
  { icon: <GraduationCap size={18} />, label: "Education & training" },
  { icon: <Car size={18} />, label: "Automotive" },
  { icon: <Briefcase size={18} />, label: "B2B & professional services" },
];

const pricingFactors = [
  "Number of platforms managed",
  "Monthly volume of Reels, posts and stories",
  "Photo or video shoot days",
  "English, Arabic or bilingual content",
  "Community management hours",
  "Paid social ad budget and campaign count",
  "Influencer or UGC content needs",
  "Reporting and dashboard requirements",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function SmmSeoContent() {
  return (
    <>
      {/* ─────────────── INTRO / KEYWORD SECTION ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
          <div>
            <Tag>Social media agency in Dubai</Tag>
            <h2 className={secHead}>SOCIAL MEDIA</h2>
            <h2 className={secHead}>MARKETING AGENCY</h2>
            <h2 className={secHead}>
              IN <span className="text-primary">DUBAI, UAE</span>
            </h2>
          </div>
          <div className="space-y-5 text-gray-700 font-light leading-relaxed">
            <p>
              Spok Digital is a social media marketing agency in Dubai that
              helps brands across the UAE turn followers into customers. We
              combine social media strategy, content creation, community
              management and paid social advertising into one system, so
              every Reel, post and ad has a clear job to do.
            </p>
            <p>
              With most of the UAE population active on social media every
              day, your audience is already scrolling Instagram, TikTok,
              Snapchat and LinkedIn. The brands that win are the ones with a
              plan: content built for each platform, published consistently,
              amplified with the right ad budget and measured against real
              business results, not likes.
            </p>
            <p>
              Whether you are a startup in Dubai, a growing e-commerce brand in
              Abu Dhabi or an established business across Sharjah and the
              wider GCC, our social media management services give you a
              dedicated strategist, a creative team and transparent reporting,
              without the cost of building an in-house department.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────── SERVICES BREAKDOWN ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Our services</Tag>
          <h2 className={secHead}>SOCIAL MEDIA SERVICES</h2>
          <h2 className={`${secHead} mb-4`}>
            WE OFFER IN THE <span className="text-primary">UAE</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            Pick a single service or let us run your social media end to end.
            Each one is built around the same goal: more qualified leads and
            sales for your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((s) => (
            <Card key={s.title} className="p-7">
              <IconBox>{s.icon}</IconBox>
              <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                {s.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {s.desc}
              </p>
              <ul className="space-y-1.5">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2 text-xs text-gray-700"
                  >
                    <CheckCircle size={13} className="text-primary shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── PLATFORM PLAYBOOK ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Platform playbook</Tag>
          <h2 className={secHead}>ONE MARKET,</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">DIFFERENT PLAYS</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            Each platform reaches a different UAE audience in a different
            mindset. Here is how we approach social media marketing on each
            one.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {platformPlays.map((p) => (
            <Card key={p.name} className="p-7">
              <IconBox>{p.icon}</IconBox>
              <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                {p.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {p.desc}
              </p>
              <p className="text-xs text-gray-500">
                <span className="font-medium text-primary">Best for: </span>
                {p.bestFor}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── LOCALISATION (dark band) ─────────────── */}
      <section className="mt-24 py-20 bg-black">
        <div className="container">
          <div className="mb-12">
            <Tag>Made for the UAE</Tag>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-gray-50">
              CONTENT BUILT FOR
            </h2>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-primary mb-4">
              UAE AUDIENCES
            </h2>
            <p className="text-gray-50/60 font-light max-w-xl">
              Global templates don’t work in a market this diverse. Our social
              media content is planned for how people in the UAE actually live,
              shop and scroll.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {localisation.map((l) => (
              <div
                key={l.title}
                className="rounded-2xl p-6 border border-white/[.07] bg-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-5 text-primary">
                  {l.icon}
                </div>
                <h3 className="text-gray-50 font-medium mb-2 text-[15px]">
                  {l.title}
                </h3>
                <p className="text-gray-50/60 text-sm leading-relaxed">
                  {l.desc}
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
            <span className="text-primary">GROW ON SOCIAL</span>
          </h2>
          <p className="text-gray-700 font-light max-w-md mx-auto">
            We tailor social media marketing to the buying journey of each
            sector we work with across Dubai and the UAE.
          </p>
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
            <h2 className={secHead}>SOCIAL MEDIA</h2>
            <h2 className={`${secHead} mb-6`}>
              MANAGEMENT <span className="text-primary">PACKAGES</span>
            </h2>
            <p className="text-gray-700 font-light leading-relaxed mb-4">
              Our social media management packages in Dubai are built around
              your goals, not a one-size-fits-all bundle. Every plan is a
              monthly retainer with no long-term lock-in, and you get a clear,
              itemised quote after a free strategy call.
            </p>
            <p className="text-gray-700 font-light leading-relaxed mb-8">
              Want UGC videos to power your ads as well? See our{" "}
              <Link
                href="/services/ugc-content-creation"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                UGC content creation services in the UAE
              </Link>
              .
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-primary text-gray-50 hover:brightness-110 transition-all shadow-[0_0_32px_rgba(222,15,63,.35)]"
            >
              Get a custom quote <ArrowRight size={16} />
            </Link>
          </div>

          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What affects the cost of social media marketing in Dubai?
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
              Everything you need to know about working with a social media
              marketing agency in Dubai.
            </p>
          </div>

          <div className="space-y-3">
            {smmFaqs.map((f, i) => (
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
