"use client";

import { usePathname } from "next/navigation";

export default function Loading() {
  const pathname = usePathname();

  return (
    // key restarts the animation on every route change
    <div
      key={pathname}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-999 grid grid-rows-5 overflow-hidden lg:grid-cols-5 lg:grid-rows-1"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className="stair bg-black will-change-transform"
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </div>
  );
}