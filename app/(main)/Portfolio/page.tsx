import Link from "next/link";
import ExpertHelp from "./assets/export-help";
import PortfolioGrid from "./assets/portfolio-grid";

const para =
  "Showcasing Creativity and Craft: A Portfolio of Innovative Design and Thoughtful Solutions";

export default function Page() {
  return (
    <div>
      {/* Hero */}
      <div className="w-full h-screen flex flex-col justify-center items-center overflow-hidden relative">
        <div className="absolute inset-0 w-full h-full">
          <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <radialGradient id="bgGradient" cx="50%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#de0f3f" stopOpacity="0.25" />
                <stop offset="40%" stopColor="#de0f3f" stopOpacity="0.10" />
                <stop offset="70%" stopColor="#de0f3f" stopOpacity="0.03" />
                <stop offset="100%" stopColor="#fdf7f7" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="65%" stopColor="#fdf7f7" stopOpacity="0" />
                <stop offset="100%" stopColor="#fdf7f7" stopOpacity="1" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="#ffffff" />
            <rect width="100%" height="100%" fill="url(#bgGradient)" />
            <rect width="100%" height="100%" fill="url(#bottomFade)" />
          </svg>
        </div>

        <div className="container relative z-99">
          <div className="w-full mt-8 flex flex-col items-center text-slate-800 justify-center">
            <h1
              aria-label={para}
              className="text-4xl lg:text-6xl lg:w-[90%] text-center leading-[100%] font-Grostek font-semibold tracking-tight wrap-break-word"
            >
              {para.split(" ").map((word, index) => (
                <span
                  key={index}
                  className="inline-block mr-2 xl:mr-2 xxl:mr-4 overflow-hidden h-[35px] lg:h-[70px]"
                >
                  <span
                    className="inline-block origin-top-right animate-word-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <ExpertHelp />
          </div>
        </div>
      </div>

      {/* Portfolio */}
      <div className="relative">
        <h2 className="text-4xl container mx-auto lg:text-5xl font-Cormorant font-medium text-center">
          Portfolio We&apos;re <span className="text-primary">Proud of</span>
        </h2>
        <p className="text-center mt-2 container lg:max-w-3xl mx-auto">
          Strategic solutions crafted to drive visibility, engagement, and real
          business growth.
        </p>
        <PortfolioGrid />
      </div>

      {/* CTA banner */}
      <div className="container mt-20 pb-20">
        <div className="p-10 lg:p-16 w-full bg-linear-to-tr from-red-400 to-red-600 text-slate-100 rounded-2xl relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-widest text-white/60 font-Grostek mb-3">
              Ready to scale?
            </p>
            <h2 className="text-4xl lg:text-5xl font-Grostek font-semibold leading-tight max-w-xl">
              Let&apos;s Grow Together
            </h2>
            <p className="mt-4 font-Synonym font-normal text-lg max-w-2xl text-white/80">
              At Spok Digital, we don&apos;t just market products — we build
              connections that last.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                href="/contact"
                className="px-6 py-3 bg-white text-slate-900 font-SplineSans rounded-full text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Contact us
              </Link>
              <Link
                href="/Portfolio"
                className="px-6 py-3 border border-white/30 text-white font-SplineSans rounded-full text-sm hover:bg-white/10 transition-colors"
              >
                View our work
              </Link>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          <div className="absolute right-20 bottom-20 w-32 h-32 bg-white/5 rounded-full" />
        </div>
      </div>
    </div>
  );
}