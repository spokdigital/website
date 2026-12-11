// app/(main)/services/ugc-content-creation/_components/UgcSeoContent.tsx
// Server component: no "use client", no JS needed. The FAQ uses native <details>.
// Styles copy the existing page (Tag / Card / secHead) so the new sections match.

import Link from "next/link";
import {
  Package,
  Star,
  MessageCircle,
  HelpCircle,
  RefreshCw,
  Sparkles,
  Video,
  Smartphone,
  Megaphone,
  Instagram,
  Globe,
  ShoppingCart,
  Mail,
  LayoutTemplate,
  Languages,
  MapPin,
  ShieldCheck,
  FileText,
  CheckCircle,
  Plus,
  ArrowRight,
} from "lucide-react";
import { ugcFaqs } from "./faqs";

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

const videoTypes = [
  {
    icon: <Package size={20} />,
    title: "Unboxing videos",
    desc: "First-impression unboxings that build excitement and show exactly what customers receive.",
  },
  {
    icon: <Star size={20} />,
    title: "Product reviews",
    desc: "Honest-style reviews that answer buyer objections before they become reasons not to buy.",
  },
  {
    icon: <MessageCircle size={20} />,
    title: "Testimonial videos",
    desc: "Talking-head testimonials that add social proof to ads, landing pages and product pages.",
  },
  {
    icon: <HelpCircle size={20} />,
    title: "How-to & tutorials",
    desc: "Step-by-step demos that show the product in use and reduce returns and support questions.",
  },
  {
    icon: <RefreshCw size={20} />,
    title: "Problem–solution ads",
    desc: "Hook-led scripts that open with a pain point and land on your product as the fix.",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Before & after",
    desc: "Visual transformations for beauty, skincare, fitness, cleaning and home services.",
  },
  {
    icon: <Video size={20} />,
    title: "Day-in-the-life & GRWM",
    desc: "Lifestyle content that places your product naturally into a creator’s routine in the UAE.",
  },
  {
    icon: <Smartphone size={20} />,
    title: "App demos & walkthroughs",
    desc: "Screen-recorded and selfie-style demos for apps, SaaS and digital products.",
  },
];

const useCases = [
  {
    icon: <Megaphone size={20} />,
    title: "Paid social ads",
    desc: "Meta, TikTok and Snapchat ads, including whitelisting and Spark Ads.",
  },
  {
    icon: <Instagram size={20} />,
    title: "Organic social",
    desc: "Reels, TikToks and stories that keep your feed active and relatable.",
  },
  {
    icon: <ShoppingCart size={20} />,
    title: "E-commerce & marketplaces",
    desc: "Product page videos for your store, Amazon.ae and Noon listings.",
  },
  {
    icon: <LayoutTemplate size={20} />,
    title: "Websites & landing pages",
    desc: "Video testimonials that lift conversion rates on key pages.",
  },
  {
    icon: <Mail size={20} />,
    title: "Email & WhatsApp",
    desc: "Short clips that increase clicks in campaigns and broadcasts.",
  },
  {
    icon: <Globe size={20} />,
    title: "YouTube & display",
    desc: "Shorts and pre-roll edits cut from the same UGC footage.",
  },
];

const comparison: [string, string, string][] = [
  ["What you pay for", "The content itself", "Access to the creator’s audience"],
  ["Where it’s posted", "Your ads, website & social", "The creator’s own account"],
  ["Follower count needed", "None — content quality matters", "Usually large"],
  ["Cost per video", "Lower, easy to scale", "Higher, priced on reach"],
  ["Best for", "Paid ads & conversion", "Awareness & reach"],
  ["Testing variations", "Multiple hooks & angles", "Usually one post"],
];

const uaeCreators = [
  {
    icon: <Languages size={20} />,
    title: "English & Arabic creators",
    desc: "Bilingual creators so you can reach Emirati, Arab and expat audiences in their own language.",
  },
  {
    icon: <MapPin size={20} />,
    title: "Filmed across the UAE",
    desc: "Creators in Dubai, Abu Dhabi, Sharjah and beyond, filming in real homes, gyms, cafés and cars.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Compliance handled",
    desc: "Permit-holding creators for posts on their own accounts, plus clear disclosure on every paid collaboration.",
  },
  {
    icon: <FileText size={20} />,
    title: "Clear usage rights",
    desc: "Written usage terms covering organic, paid ads, website and duration, with no grey areas.",
  },
];

const pricingFactors = [
  "Number of UGC videos",
  "Video length and format",
  "Number of hooks and variations",
  "Product shipping or on-location filming",
  "English, Arabic or bilingual delivery",
  "Usage rights (organic, paid, duration)",
  "Whitelisting or Spark Ads access",
  "Raw footage and editing requirements",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function UgcSeoContent() {
  return (
    <>
      {/* ─────────────── WHAT IS UGC / KEYWORD SECTION ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
          <div>
            <Tag>UGC agency in Dubai</Tag>
            <h2 className={secHead}>WHAT IS</h2>
            <h2 className={secHead}>
              <span className="text-primary">UGC CONTENT</span>
            </h2>
            <h2 className={secHead}>CREATION?</h2>
          </div>
          <div className="space-y-5 text-gray-700 font-light leading-relaxed">
            <p>
              UGC (user-generated content) creation is the production of
              authentic, customer-style videos made by real creators rather
              than a brand’s in-house team. Instead of polished commercials,
              UGC looks like a recommendation from a friend, which is exactly
              why it stops the scroll and builds trust.
            </p>
            <p>
              Spok Digital is a UGC content creation agency in Dubai that
              connects UAE brands with vetted creators, writes conversion-led
              hooks and scripts, and delivers ad-ready UGC videos for
              Instagram, TikTok, Snapchat and YouTube. You get the authenticity
              of real customers with the strategy of a performance marketing
              team.
            </p>
            <p>
              From D2C and e-commerce brands in Dubai to app, beauty and
              hospitality businesses in Abu Dhabi and across the GCC, we help
              brands produce UGC ads at scale, test more creative angles and
              lower their cost per acquisition.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────── TYPES OF UGC VIDEOS ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Formats</Tag>
          <h2 className={secHead}>TYPES OF UGC VIDEOS</h2>
          <h2 className={`${secHead} mb-4`}>
            WE <span className="text-primary">CREATE</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            Every format has a job in the funnel. We match the UGC video type
            to your product, audience and campaign goal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {videoTypes.map((v) => (
            <Card key={v.title} className="p-6">
              <IconBox>{v.icon}</IconBox>
              <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                {v.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── WHERE TO USE UGC ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Use cases</Tag>
          <h2 className={secHead}>WHERE TO USE</h2>
          <h2 className={`${secHead} mb-4`}>
            YOUR <span className="text-primary">UGC VIDEOS</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            One UGC shoot can power your whole funnel. We deliver each video in
            the sizes and cuts every channel needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {useCases.map((u) => (
            <Card key={u.title} className="p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-primary/8 border border-primary/20 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-gray-50 transition-all duration-300">
                {u.icon}
              </div>
              <div>
                <h3 className="text-gray-900 font-medium mb-1 text-[15px]">
                  {u.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {u.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── UGC VS INFLUENCER ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12">
          <Tag>Comparison</Tag>
          <h2 className={secHead}>UGC VS</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">INFLUENCER MARKETING</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            They are often confused, but they solve different problems. Here
            is how UGC content compares with traditional influencer marketing.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/[.07] bg-white shadow-xs">
          <table className="w-full text-sm text-left min-w-[560px]">
            <caption className="sr-only">
              Comparison of UGC content and influencer marketing
            </caption>
            <thead>
              <tr className="border-b border-black/[.07]">
                <th scope="col" className="p-5 font-medium text-gray-500">
                  &nbsp;
                </th>
                <th scope="col" className="p-5 font-semibold text-primary">
                  UGC content
                </th>
                <th scope="col" className="p-5 font-semibold text-gray-900">
                  Influencer marketing
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, ugc, inf]) => (
                <tr
                  key={label}
                  className="border-b last:border-b-0 border-black/[.05]"
                >
                  <th scope="row" className="p-5 font-medium text-gray-900">
                    {label}
                  </th>
                  <td className="p-5 text-gray-700">{ugc}</td>
                  <td className="p-5 text-gray-500">{inf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────── UAE CREATORS / RIGHTS (dark band) ─────────────── */}
      <section className="mt-24 py-20 bg-black">
        <div className="container">
          <div className="mb-12">
            <Tag>UGC creators in the UAE</Tag>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-gray-50">
              REAL CREATORS,
            </h2>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-primary mb-4">
              ZERO GREY AREAS
            </h2>
            <p className="text-gray-50/60 font-light max-w-xl">
              Our UGC creator network reflects the people who actually buy
              from you in the UAE, and every project comes with clear terms.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {uaeCreators.map((c) => (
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

      {/* ─────────────── PRICING FACTORS ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <Tag>Pricing</Tag>
            <h2 className={secHead}>UGC VIDEO</h2>
            <h2 className={`${secHead} mb-6`}>
              PRICING IN THE <span className="text-primary">UAE</span>
            </h2>
            <p className="text-gray-700 font-light leading-relaxed mb-4">
              UGC packages are priced on what you need, not a fixed bundle.
              Most brands start with a small test batch, find their winning
              hooks, then scale production month by month. You get a clear,
              itemised quote after a free strategy call.
            </p>
            <p className="text-gray-700 font-light leading-relaxed mb-8">
              Need someone to run the ads and organic content too? Explore our{" "}
              <Link
                href="/services/smm"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                social media marketing services in Dubai
              </Link>
              .
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-primary text-gray-50 hover:brightness-110 transition-all shadow-[0_0_32px_rgba(222,15,63,.35)]"
            >
              Get a UGC quote <ArrowRight size={16} />
            </Link>
          </div>

          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What affects the cost of UGC videos?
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
              Everything you need to know about UGC content creation in Dubai
              and the UAE.
            </p>
          </div>

          <div className="space-y-3">
            {ugcFaqs.map((f, i) => (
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
