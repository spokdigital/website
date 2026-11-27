"use client";

import { useRef } from "react";

export default function VideoCard({
  src,
  poster,
}: {
  src: string;
  poster: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    // play() rejects if the browser blocks it or the mouse leaves early
    videoRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <div
      className="group relative h-[520px] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        className="object-cover grayscale group-hover:grayscale-0 w-full h-full"
        playsInline
        poster={poster}
        preload="metadata"
      >
        <source src={src} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-linear-to-b from-black/40" />
      <div className="absolute inset-0 bg-linear-to-b from-black/35 via-transparent to-transparent" />

      {/* Play indicator — fades out on hover */}
      <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 opacity-100 group-hover:opacity-0 pointer-events-none">
        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xs border border-white/30 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-white translate-x-0.5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </div>
  );
}