"use client";

import { useEffect, useRef } from "react";

/** Thin, decorative reading progress line at the top of the viewport. */
export function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = progressRef.current;
    if (!element) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        element.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={progressRef}
      aria-hidden="true"
      className="scroll-progress fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-0 bg-electric-blue"
    />
  );
}
