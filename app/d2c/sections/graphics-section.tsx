import Image from "next/image";
import GraphicsSlider from "../comps/graphics-slider";

const base = ["A SUMMIT", "CURATOR", "YOU CREATE", "NEXT", "NEXT", "A SUMMIT"].map(
  (label, i) => ({ label, src: `/landing/d2c/ads/${i + 1}.png` }),
);
const slides = [...base, ...base];
const allSlides = [...slides, ...slides, ...slides];

export default function Graphics() {
  return (
    <div className="relative mb-10 w-full overflow-hidden select-none">
      <div className="mb-8">
        <h2 className="text-5xl md:text-6xl font-Cormorant text-center leading-none tracking-tight text-neutral-900">
          <span className="text-primary">Real</span> Numbers,{" "}
          <span className="text-primary">Real</span> Returns
        </h2>
      </div>

      <GraphicsSlider setSize={slides.length}>
        {allSlides.map((slide, idx) => (
          <div
            key={idx}
            className="group relative h-[500px] w-[140vw] shrink-0 overflow-hidden rounded-sm bg-neutral-900 will-change-transform md:w-[340px]"
          >
            <Image
              fill
              alt={slide.label}
              src={slide.src}
              sizes="(max-width: 767px) 140vw, 340px"
              className="object-cover opacity-72 transition-transform duration-700 ease-out group-hover:scale-105"
              draggable={false}
            />
          </div>
        ))}
      </GraphicsSlider>

      <div className="mt-5 flex items-center gap-3 px-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
          Drag or scroll
        </span>
        <div className="relative h-px w-16 overflow-hidden bg-neutral-200">
          <div
            className="absolute inset-0 bg-neutral-800"
            style={{ animation: "shimmer 1.6s ease-in-out infinite" }}
          />
        </div>
        <span className="text-xs text-neutral-400">→</span>
        <span className="ml-auto font-mono text-xs text-neutral-300">∞</span>
      </div>
    </div>
  );
}