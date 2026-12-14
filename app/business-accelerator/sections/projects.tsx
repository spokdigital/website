import React from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Marquee } from "@/components/magicui/marquee";

const PROJECTS = [
  {
    index: "01",
    title: "Dimondra",
    category: "Business Process Outsourcing",
    image: "/projects/dimondra.jpg",
    link: "https://dimondra.com",
    spend: "12,500",
    multiplier: "8.6x",
    revenue: "107,500",
    description:
      "Comprehensive back-office solutions spanning HR, recruitment, IT, legal, and government relations — empowering businesses to scale compliantly across global markets.",
  },
  {
    index: "02",
    title: "Milestone Homes RE",
    category: "Real Estate",
    image: "/projects/milestonehre.jpg",
    link: "https://milestonehomesre.com/",
    spend: "92,000",
    multiplier: "9.2x",
    revenue: "76,26,000",
    description:
      "Trusted real estate agency in Dubai connecting buyers with villas, apartments, and townhouses from top developers like Emaar, DAMAC, and Nakheel.",
  },
  {
    index: "04",
    title: "Advanz Tech",
    category: "Luxury Auto Care",
    image: "/projects/advanz-tech.jpg",
    link: "https://advanztech.co/",
    spend: "6,500",
    multiplier: "8.4x",
    revenue: "54,600",
    description:
      "Premium luxury car repair, maintenance, and advanced diagnostics in Dubai — trusted by owners of BMW, Mercedes-Benz, Porsche, Lamborghini, and Rolls-Royce.",
  },
  {
    index: "05",
    title: "Biz Growth Consultancy",
    category: "Business Setup",
    image: "/projects/bizgrowth.jpg",
    link: "https://www.bizgrowthconsultancy.com/",
    spend: "10,000",
    multiplier: "9.5x",
    revenue: "95,000",
    description:
      "End-to-end business setup partner in the UAE helping entrepreneurs navigate mainland, free zone, and offshore company formation with ease.",
  },
  {
    index: "06",
    title: "Flavors Street",
    category: "Food & Hospitality",
    image: "/projects/flavor-street.jpg",
    link: "https://flavorsstreet.com/",
    spend: "7,800",
    multiplier: "8.9x",
    revenue: "69,420",
    description:
      "Global street food restaurant in Midland, MI blending East and West flavors — freshly prepared, halal-friendly dishes with bold, homestyle creativity.",
  },
  {
    index: "07",
    title: "Zaaviyan Contracting",
    category: "Fit-Out & Interiors",
    image: "/projects/zaaviyan.jpg",
    link: "https://www.zaaviyancontracting.com/",
    spend: "13,200",
    multiplier: "10x",
    revenue: "132,000",
    description:
      "Leading UAE fit-out and contracting company transforming residential, commercial, and hospitality spaces into bespoke interiors — from concept to completion.",
  },
  {
    index: "08",
    title: "MenloCloud",
    category: "Tech & Cloud",
    image: "/projects/menlocloud.jpg",
    link: "https://menlocloud.ai/",
    spend: "9,500",
    multiplier: "8.7x",
    revenue: "82,650",
    description:
      "Staff augmentation and cloud expertise firm specializing in Azure, AWS, Power BI, Snowflake, and Looker — elevating businesses through scalable tech talent.",
  },
];

export function ProjectsCarousel() {
  return (
    <section id="projects" className="relative overflow-hidden py-16 md:py-20">
      {/* Header */}
      <div className="container text-center">
        <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-red-500">
          Our Work
        </span>
        <h2 className="mt-4 font-Cormorant text-5xl font-light leading-none tracking-tight lg:text-6xl">
          <span className="text-primary">Built</span> to Convert.{" "}
          <span className="text-primary">Proven</span> Across UAE
        </h2>
      </div>

      {/* Marquee */}
      <div className="relative mt-14" aria-label="Projects">
        <Marquee pauseOnHover className="[--duration:40s]">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </Marquee>

        {/* edge fades */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#0a0a0a] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#0a0a0a] to-transparent"
        />
      </div>
    </section>
  );
}

function ProjectCard({ title, image, link }: (typeof PROJECTS)[number]) {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={title}
      className="group relative block aspect-[16/10] w-[320px] shrink-0 overflow-hidden rounded-2xl border border-white/6 sm:w-[560px] lg:w-[680px]"
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
        <ArrowUpRight size={18} aria-hidden />
      </span>
    </Link>
  );
}

export default ProjectsCarousel;
