"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";

const AUTO_SPEED = 0.9;

export default function GraphicsSlider({
  children,
  setSize,
}: {
  children: React.ReactNode;
  setSize: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorVisible = useRef(false);
  const isDragging = useRef(false);
  const isDecelerating = useRef(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const hideCursor = useCallback(() => {
    if (!cursorVisible.current) return;
    cursorVisible.current = false;
    isDragging.current = false;
    isDecelerating.current = false;
    document.body.style.cursor = "";
    if (cursorRef.current) {
      gsap.killTweensOf(cursorRef.current);
      gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.2 });
    }
  }, []);

  const showCursor = useCallback(() => {
    if (cursorVisible.current) return;
    cursorVisible.current = true;
    if (cursorRef.current) {
      gsap.killTweensOf(cursorRef.current);
      gsap.to(cursorRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(2)",
      });
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;

    let setWidth = 0;
    let currentX = 0;
    let targetX = 0;
    let velocity = 0;
    let lastX = 0;
    let rafId = 0;

    // Card width comes from CSS, so measure it from the DOM
    const measure = () => {
      const first = track.children[0] as HTMLElement;
      const next = track.children[setSize] as HTMLElement;
      const width = next.offsetLeft - first.offsetLeft;
      const x = setWidth ? (currentX / setWidth) * width : -width;
      setWidth = width;
      currentX = targetX = x;
    };

    const normalize = (x: number) => {
      if (x > -setWidth * 0.5) return x - setWidth;
      if (x < -setWidth * 1.5) return x + setWidth;
      return x;
    };

    const tick = () => {
      if (isDragging.current) {
        currentX = targetX;
      } else if (isDecelerating.current) {
        currentX += (targetX - currentX) * 0.12;
        targetX -= AUTO_SPEED;
        currentX -= AUTO_SPEED;
        if (Math.abs(currentX - targetX) < 0.3) {
          isDecelerating.current = false;
          targetX = currentX;
        }
      } else {
        currentX -= AUTO_SPEED;
        targetX = currentX;
      }
      currentX = normalize(currentX);
      targetX = normalize(targetX);
      gsap.set(track, { x: currentX });
      rafId = requestAnimationFrame(tick);
    };

    const isOutside = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const start = (x: number) => {
      isDragging.current = true;
      isDecelerating.current = false;
      lastX = x;
      velocity = 0;
    };

    const move = (x: number) => {
      if (!isDragging.current) return;
      velocity = x - lastX;
      lastX = x;
      targetX += velocity;
      currentX += velocity;
    };

    const end = () => {
      isDragging.current = false;
      targetX += velocity * 6;
      isDecelerating.current = true;
    };

    const onMouseDown = (e: MouseEvent) => {
      start(e.clientX);
      document.body.style.cursor = "grabbing";
    };
    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.set(cursorRef.current, { x: e.clientX, y: e.clientY });
      }
      if (cursorVisible.current && !isDragging.current && isOutside(e)) {
        hideCursor();
        return;
      }
      move(e.clientX);
    };
    const onMouseUp = (e: MouseEvent) => {
      if (!isDragging.current) return;
      end();
      document.body.style.cursor = "";
      if (isOutside(e)) hideCursor();
    };
    const onTouchStart = (e: TouchEvent) => start(e.touches[0].clientX);
    const onTouchMove = (e: TouchEvent) => move(e.touches[0].clientX);
    const onVisibility = () => {
      if (document.hidden) hideCursor();
    };

    measure();
    rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", measure);
    track.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("scroll", hideCursor, {
      capture: true,
      passive: true,
    });
    window.addEventListener("blur", hideCursor);
    document.addEventListener("visibilitychange", onVisibility);
    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchmove", onTouchMove, { passive: true });
    track.addEventListener("touchend", end);

    const intro = gsap.fromTo(
      Array.from(track.children).slice(setSize, setSize * 2),
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.09,
        ease: "expo.out",
        delay: 0.1,
      },
    );

    return () => {
      cancelAnimationFrame(rafId);
      intro.kill();
      document.body.style.cursor = "";
      window.removeEventListener("resize", measure);
      track.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("scroll", hideCursor, { capture: true });
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("visibilitychange", onVisibility);
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchmove", onTouchMove);
      track.removeEventListener("touchend", end);
    };
  }, [hideCursor, setSize]);

  return (
    <>
      {mounted &&
        createPortal(
          <div
            ref={cursorRef}
            className="pointer-events-none fixed z-9999 flex items-center justify-center rounded-full bg-white"
            style={{
              width: 88,
              height: 88,
              top: 0,
              left: 0,
              transform: "translate(-50%, -50%) scale(0)",
              opacity: 0,
              mixBlendMode: "difference",
              willChange: "transform",
            }}
          >
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-black">
              DRAG →
            </span>
          </div>,
          document.body,
        )}

      <div
        ref={wrapRef}
        className="w-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseEnter={showCursor}
        onMouseLeave={hideCursor}
      >
        <div ref={trackRef} className="flex gap-5 px-6 will-change-transform">
          {children}
        </div>
      </div>
    </>
  );
}