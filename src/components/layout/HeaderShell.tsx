"use client";

import { useEffect, useState, type ReactNode } from "react";

// Two thresholds, so the height change cannot make the header flicker.
const COMPACT_AFTER = 48;
const EXPAND_BELOW = 16;

export function HeaderShell({ children }: { children: ReactNode }) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const update = () => {
      setCompact((current) =>
        current
          ? window.scrollY > EXPAND_BELOW
          : window.scrollY > COMPACT_AFTER,
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-compact={compact || undefined}
      className="group sticky top-0 z-40 border-b border-transparent bg-warm-white/90 backdrop-blur-md data-compact:border-ink-navy/10"
    >
      {children}
    </header>
  );
}
