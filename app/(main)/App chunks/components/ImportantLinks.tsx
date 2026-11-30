import Link from "next/link";

// Server component: plain <a href> links in the HTML, no JS needed.
const links = [
  { href: "/", label: "Home" },
  { href: "/services/smm", label: "Social Media Marketing Agency in UAE" },
  { href: "/services/seo", label: "SEO Services in Dubai" },
  { href: "/services/influencer-marketing", label: "Influencer Marketing" },
  { href: "/services/ugc-content-creation", label: "UGC Content Creation" },
  { href: "/services/video-editing", label: "Video Creation & Editing" },
  { href: "/services/web-development", label: "Web Development" },
  { href: "/shopify", label: "Shopify Development Agency UAE" },
  { href: "/Portfolio", label: "Portfolio" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact Us" },
];

export default function ImportantLinks() {
  return (
    <nav
      aria-label="Important links"
      className="border-t border-black/10 bg-white py-5"
    >
      <div className="container">
        <h2 className="mb-2 text-sm font-semibold text-slate-950">
          Important Links
        </h2>
        <ul className="flex flex-wrap text-xs leading-6 text-slate-600 sm:text-sm sm:leading-7">
          {links.map((l) => (
            <li
              key={l.href}
              className="border-l border-slate-300 px-2 first:border-l-0 first:pl-0"
            >
              <Link href={l.href} className="hover:text-primary transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}