"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Menu, { serviceItems } from "./Menu";
import Button from "./SecondaryButton";
import MobileMenu from "./MobileMenu";

export const menu = [
  { title: "D2C Growth", link: '/' },
  { title: "Business Accelerator", link: '/business-accelerator' },
  { title: "Shopify", link: "/shopify" },
  { title: "Services", link: "/services", hasSubmenu: true },
  { title: "Portfolio", link: "/Portfolio" },
  { title: "Blogs", link: "/blogs" },
];

// Pages with a light background: dark logo and dark button text
const LIGHT_PAGES = [
  "/",
  "/Portfolio",
  "/About",
  "/contact",
  "/book-a-demo",
  "/shopify",
  "/business-accelerator"
];
const LIGHT_PREFIXES = ["/services", "/d2c", "/website-landing", "/blogs/"];

// Applied only when JavaScript is disabled
const NO_JS_CSS = `
  .js-only { display: none !important; }
  .HeadNavigation noscript { display: contents; }
`;

export default function NavBar() {
  const path = usePathname();

  if (path.startsWith("/admin")) return null;

  const isLight =
    LIGHT_PAGES.includes(path) ||
    LIGHT_PREFIXES.some((prefix) => path.startsWith(prefix));

  return (
    <div className="HeadNavigation py-4 w-full absolute top-0 left-0 z-99999">
      <div className="flex justify-between items-center max-w-[94%]! mx-auto">
        {/* Logo */}
        <div className="animate-nav-down [animation-delay:0.2s] relative z-9999999">
          <Logo
            source={isLight ? "/spok-balck.png" : "/spok-white.png"}
            className="w-[110px] lg:w-[190px]!"
          />
        </div>

        {/* Desktop menu */}
        <div className="animate-nav-down hidden xl:flex">
          <Menu menu={menu} />
        </div>

        {/* Contact button */}
        <div className="animate-nav-down [animation-delay:0.2s] hidden lg:flex lg:w-[230px]! justify-end">
          <Link href="/contact" className="hidden xl:block">
            <Button
              className={
                isLight ? "text-black!" : "text-white! border-gray-50/80"
              }
            >
              Contact us
            </Button>
          </Link>
        </div>

        {/* Mobile menu: JavaScript enabled */}
        <div className="js-only contents">
          <MobileMenu />
        </div>

        {/* Mobile menu: JavaScript disabled */}
        <noscript>
          <style>{NO_JS_CSS}</style>
          <details className="relative z-9999999 xl:hidden">
            <summary className="cursor-pointer list-none rounded border border-gray-300 bg-white px-4 py-2 text-black">
              Menu ▾
            </summary>
            <nav className="absolute right-0 mt-2 flex w-56 flex-col gap-3 rounded-lg bg-white p-4 text-black shadow-lg">
              {/* "Services" has no page of its own, so list each service instead */}
              {menu.map((item) =>
                item.hasSubmenu ? (
                  serviceItems.map((s) => (
                    <Link key={s.href} href={s.href}>
                      {s.name}
                    </Link>
                  ))
                ) : (
                  <Link key={item.link} href={item.link}>
                    {item.title}
                  </Link>
                ),
              )}
              <Link href="/contact">Contact us</Link>
            </nav>
          </details>
        </noscript>
      </div>
    </div>
  );
}