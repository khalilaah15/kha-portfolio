"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  /** Optional stagger delay in milliseconds. Keep values short (0–240ms). */
  delay?: number;
  className?: string;
};

/** Reveals content once when it enters the viewport. */
export function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    element.dataset.revealState = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.dataset.revealState = "visible";
        observer.unobserve(element);
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      data-scroll-reveal
      style={{ "--reveal-delay": `${Math.max(0, Math.min(delay, 240))}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
