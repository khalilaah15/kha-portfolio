"use client";

import { useEffect, useRef, type PointerEvent } from "react";

/** Lightweight CSS 3D sculpture. No canvas, WebGL, or runtime dependency. */
export function HeroSculpture() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        root.dataset.active = entry.isIntersecting ? "true" : "false";
      },
      { rootMargin: "120px", threshold: 0.05 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", `${x * 10}deg`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * -10}deg`);
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--pointer-x", "0deg");
    event.currentTarget.style.setProperty("--pointer-y", "0deg");
  }

  return (
    <>
      <div
        ref={rootRef}
        aria-hidden="true"
        className="hero-sculpture"
        data-active="false"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="hero-sculpture__stage">
          <div className="hero-sculpture__orbit hero-sculpture__orbit--outer" />
          <div className="hero-sculpture__orbit hero-sculpture__orbit--inner" />
          <div className="hero-sculpture__core"><span className="hero-sculpture__core-highlight" /></div>
          <div className="hero-sculpture__satellite hero-sculpture__satellite--blue" />
          <div className="hero-sculpture__satellite hero-sculpture__satellite--lime" />
          <div className="hero-sculpture__shard hero-sculpture__shard--one" />
          <div className="hero-sculpture__shard hero-sculpture__shard--two" />
        </div>
      </div>
      <div className="hero-sculpture__foreground" aria-hidden="true">
        <span className="hero-sculpture__glass-orb" />
        <span className="hero-sculpture__lime-orb" />
        <span className="hero-sculpture__glass-shard" />
      </div>
    </>
  );
}
