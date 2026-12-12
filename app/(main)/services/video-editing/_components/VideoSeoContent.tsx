// app/(main)/services/video-editing/_components/VideoSeoContent.tsx
// Server component: no "use client", no JS needed. The FAQ uses native <details>.
// Styles copy the existing page (Tag / Card / secHead) so the new sections match.

import Link from "next/link";
import {
  Smartphone,
  Megaphone,
  Film,
  PartyPopper,
  Mic,
  Package,
  Palette,
  Sparkles,
  Captions,
  Upload,
  FileText,
  Scissors,
  MessageSquare,
  Download,
  CheckCircle,
  XCircle,
  Building2,
  UtensilsCrossed,
  Hotel,
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Car,
  User,
  Plus,
  ArrowRight,
} from "lucide-react";
import { videoFaqs } from "./faqs";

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
    icon: <Smartphone size={20} />,
    title: "Reels, TikTok & Shorts editing",
    desc: "Fast-paced vertical edits with strong hooks, captions and trending formats built to stop the scroll.",
  },
  {
    icon: <Megaphone size={20} />,
    title: "Video ad editing",
    desc: "Performance creatives for Meta, TikTok, Snapchat and YouTube ads, with multiple hooks and variations to test.",
  },
  {
    icon: <Film size={20} />,
    title: "Corporate & brand videos",
    desc: "Brand films, company profiles, explainers and recuts of existing footage for websites and presentations.",
  },
  {
    icon: <PartyPopper size={20} />,
    title: "Event highlight videos",
    desc: "Conference, launch and activation footage cut into highlight films and social teasers, delivered fast.",
  },
  {
    icon: <Mic size={20} />,
    title: "Podcast & YouTube editing",
    desc: "Long-form episodes edited for flow, plus short clips that turn each episode into weeks of social content.",
  },
  {
    icon: <Package size={20} />,
    title: "Product & e-commerce videos",
    desc: "Product demos, unboxings and how-tos for product pages, Amazon.ae, Noon and social ads.",
  },
];

const finishing = [
  {
    icon: <Captions size={20} />,
    title: "Arabic & English subtitles",
    desc: "Branded captions and on-screen text in English, Arabic or both, for viewers watching on mute.",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Motion graphics",
    desc: "Animated titles, lower thirds, logo reveals, call-outs and transitions that keep attention.",
  },
  {
    icon: <Palette size={20} />,
    title: "Colour grading",
    desc: "Consistent, on-brand colour across clips, including correction for mixed or poor lighting.",
  },
  {
    icon: <Mic size={20} />,
    title: "Sound design & clean-up",
    desc: "Noise reduction, levelling, licensed music and sound effects so your video sounds as good as it looks.",
  },
];

const formats = [
  { ratio: "9:16", use: "Reels, TikTok, Shorts, Snapchat & stories" },
  { ratio: "4:5", use: "Instagram & Facebook feed posts and ads" },
  { ratio: "1:1", use: "Square feed posts, LinkedIn & carousels" },
  { ratio: "16:9", use: "YouTube, websites, presentations & TV screens" },
];

const canFix = [
  "Shaky phone footage (stabilisation)",
  "Mixed or uneven lighting",
  "Long, slow footage that needs tightening",
  "Background noise and uneven audio levels",
  "Old brand videos that need a modern recut",
  "Missing captions, titles or branding",
];

const cantFix = [
  "Out-of-focus shots",
  "Badly distorted or echoing audio",
  "Very low-resolution or heavily compressed files",
  "Shots that were never filmed",
];

const workflow = [
  {
    icon: <Upload size={20} />,
    title: "Share your footage",
    desc: "Send files via Google Drive, Dropbox or WeTransfer, or arrange a drive pickup in Dubai.",
  },
  {
    icon: <FileText size={20} />,
    title: "Brief & quote",
    desc: "We review your footage and goals, then confirm the scope, price and delivery date.",
  },
  {
    icon: <Scissors size={20} />,
    title: "First cut",
    desc: "Your editor builds the first version with hooks, pacing, captions and graphics.",
  },
  {
    icon: <MessageSquare size={20} />,
    title: "Review & revisions",
    desc: "Leave time-stamped comments on a private review link. We refine until it’s right.",
  },
  {
    icon: <Download size={20} />,
    title: "Final delivery",
    desc: "Final videos exported in every format and aspect ratio you need, ready to publish.",
  },
];

const industries = [
  { icon: <Building2 size={18} />, label: "Real estate & property" },
  { icon: <UtensilsCrossed size={18} />, label: "Restaurants & F&B" },
  { icon: <Hotel size={18} />, label: "Hospitality & events" },
  { icon: <ShoppingBag size={18} />, label: "E-commerce & retail" },
  { icon: <Stethoscope size={18} />, label: "Clinics & aesthetics" },
  { icon: <GraduationCap size={18} />, label: "Education & coaching" },
  { icon: <Car size={18} />, label: "Automotive" },
  { icon: <User size={18} />, label: "Creators & personal brands" },
];

const pricingFactors = [
  "Final video length",
  "Amount of raw footage",
  "Number of videos and variations",
  "Motion graphics and animation",
  "English, Arabic or bilingual subtitles",
  "Colour grading and sound work",
  "Number of formats and aspect ratios",
  "Turnaround time",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function VideoSeoContent() {
  return (
    <>
      {/* ─────────────── INTRO / KEYWORD SECTION ─────────────── */}
      <section className="container mt-24">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">
          <div>
            <Tag>Video editing agency in Dubai</Tag>
            <h2 className={secHead}>VIDEO EDITING</h2>
            <h2 className={secHead}>SERVICES IN</h2>
            <h2 className={secHead}>
              <span className="text-primary">DUBAI, UAE</span>
            </h2>
          </div>
          <div className="space-y-5 text-gray-700 font-light leading-relaxed">
            <p>
              Spok Digital offers professional video editing services in Dubai
              for brands, agencies and creators across the UAE. We turn raw
              footage, whether shot on a cinema camera or a phone, into
              scroll-stopping Reels, high-performing video ads, brand films
              and YouTube content.
            </p>
            <p>
              Good editing is more than cutting clips together. Our editors
              build every video around a strong hook, tight pacing, clear
              captions and a call to action, so viewers keep watching and take
              the next step. Every edit is formatted for the platform it will
              live on.
            </p>
            <p>
              From real estate developers in Dubai and restaurants in Abu
              Dhabi to e-commerce brands across the GCC, we work as your
              in-house video team, with Arabic and English subtitles, motion
              graphics and fast turnaround.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────── SERVICES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Our services</Tag>
          <h2 className={secHead}>VIDEO EDITING</h2>
          <h2 className={`${secHead} mb-4`}>
            SERVICES WE <span className="text-primary">OFFER</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            One editing team for every video your brand needs, from 15-second
            ads to full-length episodes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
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

      {/* ─────────────── FINISHING + FORMATS (dark band) ─────────────── */}
      <section className="mt-24 py-20 bg-black">
        <div className="container">
          <div className="mb-12">
            <Tag>Post-production</Tag>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-gray-50">
              THE DETAILS THAT
            </h2>
            <h2 className="font-Cormorant text-[clamp(32px,5vw,64px)] font-medium leading-none text-primary mb-4">
              KEEP PEOPLE WATCHING
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {finishing.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl p-6 border border-white/[.07] bg-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-5 text-primary">
                  {f.icon}
                </div>
                <h3 className="text-gray-50 font-medium mb-2 text-[15px]">
                  {f.title}
                </h3>
                <p className="text-gray-50/60 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-gray-50 font-medium mb-4 text-[15px]">
            Every video, in every format you need
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {formats.map((f) => (
              <div
                key={f.ratio}
                className="rounded-2xl p-5 border border-white/[.07] bg-white/5"
              >
                <p className="font-Satoshi text-3xl font-semibold text-primary mb-1">
                  {f.ratio}
                </p>
                <p className="text-gray-50/60 text-sm leading-snug">{f.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── WHAT EDITING CAN / CAN'T FIX ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12">
          <Tag>Your footage</Tag>
          <h2 className={secHead}>WHAT EDITING</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">CAN AND CAN’T FIX</span>
          </h2>
          <p className="text-gray-700 font-light max-w-xl">
            Already have footage? Here is what a skilled editor can rescue, and
            when a reshoot is the better option. We’ll always tell you before
            we start.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What we can fix in the edit
            </h3>
            <ul className="space-y-3">
              {canFix.map((c) => (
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
              What usually needs a reshoot
            </h3>
            <ul className="space-y-3">
              {cantFix.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 text-sm text-gray-700"
                >
                  <XCircle size={15} className="text-gray-400 shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-600 mt-6">
              Need fresh footage?{" "}
              <Link
                href="/services/ugc-content-creation"
                className="text-primary underline underline-offset-4 hover:no-underline"
              >
                Our UGC creators can film it for you
              </Link>
              .
            </p>
          </Card>
        </div>
      </section>

      {/* ─────────────── WORKFLOW ─────────────── */}
      <section className="container mt-24">
        <div className="mb-14">
          <Tag>Workflow</Tag>
          <h2 className={secHead}>FROM RAW FOOTAGE</h2>
          <h2 className={`${secHead} mb-4`}>
            TO <span className="text-primary">FINAL VIDEO</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {workflow.map((w, i) => (
            <Card key={w.title} className="p-6">
              <span className="absolute -top-3 -right-1 font-display text-[72px] leading-none text-black/4 select-none pointer-events-none group-hover:text-primary/[.07] transition-colors duration-500">
                0{i + 1}
              </span>
              <div className="relative z-10">
                <IconBox>{w.icon}</IconBox>
                <h3 className="text-gray-900 font-medium mb-2 text-[15px]">
                  {w.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {w.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ─────────────── INDUSTRIES ─────────────── */}
      <section className="container mt-24">
        <div className="mb-12 text-center">
          <Tag>Industries</Tag>
          <h2 className={secHead}>WHO WE</h2>
          <h2 className={`${secHead} mb-4`}>
            <span className="text-primary">EDIT FOR</span>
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
            <h2 className={secHead}>VIDEO EDITING</h2>
            <h2 className={`${secHead} mb-6`}>
              COST IN <span className="text-primary">DUBAI</span>
            </h2>
            <p className="text-gray-700 font-light leading-relaxed mb-4">
              Video editing is priced per video or as a monthly package,
              depending on how much content you need. Once we see your footage
              and brief, you get a clear quote with no surprises.
            </p>
            <p className="text-gray-700 font-light leading-relaxed mb-8">
              Want someone to plan and post the content too? Explore our{" "}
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
              Get an editing quote <ArrowRight size={16} />
            </Link>
          </div>

          <Card className="p-8">
            <h3 className="text-gray-900 font-medium mb-5 text-[15px]">
              What affects the cost of video editing?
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
              Everything you need to know about video editing services in
              Dubai and the UAE.
            </p>
          </div>

          <div className="space-y-3">
            {videoFaqs.map((f, i) => (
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
