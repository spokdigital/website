"use client";

import type { MouseEvent, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

type Props = {
  className?: string;
  children?: ReactNode;
  offsetY?: number;
  track?: boolean;
};

export default function BookCallButton({
  className = "text-white flex items-center gap-2 rounded bg-primary px-7 py-[.6rem]",
  children,
  offsetY = 0,
  track = true,
}: Props) {
  const scrollToBooking = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: "#booking", offsetY },
      ease: "power3.out",
    });
    if (track) {
      window.fbq?.("track", "Contact", { content_name: "book_a_call" });
    }
  };

  return (
    <a href="#booking" onClick={scrollToBooking} className={className}>
      {children ?? (
        <>
          <ArrowUpRight />
          Book a call
        </>
      )}
    </a>
  );
}