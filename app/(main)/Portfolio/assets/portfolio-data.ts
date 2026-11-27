export type Tab =
  | "Website Design"
  | "Lead Generation"
  | "D2C Growth"
  | "Content Creation"
  | "Social Media Marketing"
  | "SEO";
export interface PortfolioItem {
  id: number;
  title: string;
  desc: string;
  tags: Tab[];
  siteUrl: string;
  // swap these placeholder bg colors for real image srcs when ready
  bgColor: string;
  img: string;
}
export const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: "Teeser",
    desc: "UAE-based graphic & custom printed t-shirt brand with collections for men, women, and kids — built for discovery-led D2C shopping.",
    tags: ["Website Design", "D2C Growth", "SEO"],
    siteUrl: "https://teeser.ae/",
    bgColor: "bg-rose-200",
    img: "teeser.jpeg",
  },
  {
    id: 2,
    title: "Milestone Homes",
    desc: "Full-service Dubai real estate agency showcasing villas, apartments, and off-plan properties across all major UAE developers.",
    tags: ["Website Design", "Lead Generation", "SEO", "Content Creation"],
    siteUrl: "https://milestonehomesre.com/",
    bgColor: "bg-stone-300",
    img: "milestone.jpeg",
  },
  {
    id: 3,
    title: "Opto Watch Co.",
    desc: "Dubai-based premium watch strap store offering leather, exotic, rubber, and non-leather straps with worldwide DHL shipping.",
    tags: ["Website Design", "D2C Growth", "SEO", "Social Media Marketing"],
    siteUrl: "https://optowatchco.com/",
    bgColor: "bg-sky-200",
    img: "optowatch.jpeg",
  },
  {
    id: 4,
    title: "Dimondra",
    desc: "UAE business solutions firm offering HR, recruitment, IT, legal, and back-office outsourcing — backed by 20+ years of industry expertise.",
    tags: ["Website Design", "Content Creation"],
    siteUrl: "https://dimondra.com/",
    bgColor: "bg-amber-200",
    img: "dimondra.jpeg",
  },
  {
    id: 5,
    title: "BizGrowth Consultancy",
    desc: "UAE business setup specialists helping entrepreneurs incorporate on the mainland, in free zones, and offshore — with a built-in cost calculator.",
    tags: ["Website Design", "Lead Generation", "SEO", "Content Creation"],
    siteUrl: "https://bizgrowthconsultancy.com",
    bgColor: "bg-emerald-200",
    img: "bizgrwoth.jpeg",
  },
  {
    id: 6,
    title: "Menlocloud",
    desc: "AI-powered staff augmentation and cloud consultancy specialising in Azure, AWS, Power BI, Snowflake, and enterprise data solutions.",
    tags: ["Website Design", "Lead Generation"],
    siteUrl: "https://menlocloud.ai/",
    bgColor: "bg-violet-200",
    img: "menlocloud.jpeg",
  },
  {
    id: 7,
    title: "Flavors Street",
    desc: "Global street food restaurant in Midland, MI — blending East and West flavours with a fresh, homestyle menu available on DoorDash.",
    tags: ["Website Design", "SEO"],
    siteUrl: "http://flavorsstreet.com/",
    bgColor: "bg-cyan-200",
    img: "flavorstreet.jpeg",
  },
  {
    id: 8,
    title: "Advanz Tech",
    desc: "Premium luxury auto care centre in Dubai specialising in repair, maintenance, and advanced diagnostics for BMW, Mercedes, Audi, Porsche, and Range Rover.",
    tags: ["Website Design", "Lead Generation"],
    siteUrl: "https://advanztech.co/",
    bgColor: "bg-pink-200",
    img: "advanztech.png",
  },
  {
    id: 9,
    title: "Zaaviyan Contracting",
    desc: "UAE fit-out and contracting company transforming residential, commercial, and hospitality spaces with bespoke interior design from concept to completion.",
    tags: ["Website Design", "Lead Generation"],
    siteUrl: "https://www.zaaviyancontracting.com/",
    bgColor: "bg-orange-200",
    img: "zaaviyan.jpeg",
  },
  {
    id: 10,
    title: "Noir Perfumes",
    desc: "Dubai-made premium fragrance brand offering long-lasting perfumes for men, women, and unisex — crafted with ingredients sourced from France.",
    tags: ["Website Design", "D2C Growth", "SEO", "Social Media Marketing"],
    siteUrl: "https://noirperfumes.com/",
    bgColor: "bg-neutral-300",
    img: "noir.jpeg",
  },
  {
    id: 11,
    title: "BS Holiday Homes",
    desc: "Short-term rental platform with 300+ premium Dubai properties — featuring live availability search, area filters, and a host onboarding portal.",
    tags: ["Website Design", "Lead Generation"],
    siteUrl: "https://bsholidayhomes.com/",
    bgColor: "bg-teal-200",
    img: "bssh.jpeg",
  },
  {
    id: 12,
    title: "Perfume Oasis",
    desc: "UAE fragrance e-store carrying niche, Arabian, and designer perfumes for men and women, with multi-currency support across AED, SAR, USD, and EUR.",
    tags: [
      "Website Design",
      "D2C Growth",
      "Social Media Marketing",
      "SEO",
      "Content Creation",
    ],
    siteUrl: "https://perfumeoasis.ae/",
    bgColor: "bg-purple-200",
    img: "oasis.jpeg",
  },
  {
    id: 13,
    title: "Meet Trading",
    desc: "UAE-based B2B commercial distribution company supplying energy-efficient products — from EV solutions and batteries to home appliances and apparel — globally.",
    tags: ["Website Design", "SEO"],
    siteUrl: "https://tradingmeet.com/",
    bgColor: "bg-lime-200",
    img: "meet.jpeg",
  },
  {
    id: 14,
    title: "ME Universal",
    desc: "Smart building and infrastructure solutions provider offering building automation, DC lighting, centralised vacuum, mirror TV, and air purification systems.",
    tags: ["Website Design", "Lead Generation", "SEO"],
    siteUrl: "http://meuniversal.com/",
    bgColor: "bg-indigo-200",
    img: "meuniversal.jpeg",
  },
];
export const tabs: Tab[] = [
  "Website Design",
  "Lead Generation",
  "D2C Growth",
  "Content Creation",
  "Social Media Marketing",
  "SEO",
];