import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["res.cloudinary.com", "images.unsplash.com"],
  },
  async redirects() {
    return [
      // spok.digital -> www.spok.digital (the canonical domain). Files (paths with an
      // extension) are skipped: next/image fetches local images through an internal
      // request, and redirecting that would break every optimized image.
      {
        source: "/:path((?!.*\\.[A-Za-z0-9]+$).*)",
        has: [{ type: "host", value: "spok\\.digital" }],
        destination: "https://www.spok.digital/:path",
        permanent: true,
      },
      // There is no About page; old links go to the home page.
      { source: "/about", destination: "/", permanent: true },
    ];
  },
  outputFileTracingExcludes: {
    "/api/blog": [
      "public/media/**",
      "public/landing/**",
      "public/Hero.png",
      "public/portrait-*.jpg",
      "public/portfolio/**",
    ],
    "/api/blog/[id]": [
      "public/media/**",
      "public/landing/**",
      "public/Hero.png",
      "public/portrait-*.jpg",
      "public/portfolio/**",
    ],
  },
};

export default nextConfig;