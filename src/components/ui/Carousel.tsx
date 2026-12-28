"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  Children,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

// Mouse movement, in pixels, before a press counts as a drag and not a click.
const DRAG_THRESHOLD = 6;

const arrowButton =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-button border border-foreground/30 transition-colors motion-duration-fast motion-ease-standard hover:border-foreground aria-disabled:cursor-default aria-disabled:border-foreground/15 aria-disabled:text-foreground/30 motion-reduce:transition-none";

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

type CarouselProps = {
  /** Names the carousel for screen readers, for example "Projects". */
  label: string;
  /** Shown on the left of the arrow buttons. */
  heading: ReactNode;
  /** One child per slide. */
  children: ReactNode;
};

export function Carousel({ label, heading, children }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const [edges, setEdges] = useState({ start: true, end: true });
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const updateEdges = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const start = track.scrollLeft <= 2;
    const end = track.scrollLeft >= max - 2;
    setEdges((now) =>
      now.start === start && now.end === end ? now : { start, end },
    );
  };

  useEffect(() => {
    // Runs once on observe, then whenever the track changes size.
    const observer = new ResizeObserver(updateEdges);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-advance gently, but never move while the visitor is interacting,
  // the tab is hidden, or reduced motion is requested.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const timer = window.setInterval(() => {
      if (isHovered || hasFocus || isInteracting || document.hidden) return;
      const track = trackRef.current;
      if (!track) return;

      const max = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= max - 4) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const [first, second] = track.children;
        const distance =
          first instanceof HTMLElement
            ? second instanceof HTMLElement
              ? second.offsetLeft - first.offsetLeft
              : first.offsetWidth
            : 0;
        if (distance > 0) {
          track.scrollBy({ left: distance, behavior: "smooth" });
        }
      }
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isHovered, hasFocus, isInteracting]);

  /** Distance from one card to the next, including the gap. */
  const step = () => {
    const [first, second] = trackRef.current?.children ?? [];
    if (!(first instanceof HTMLElement)) return 0;
    return second instanceof HTMLElement
      ? second.offsetLeft - first.offsetLeft
      : first.offsetWidth;
  };

  const move = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({
      left: direction * step(),
      behavior: scrollBehavior(),
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  // Touch screens scroll natively. Only the mouse needs drag handling.
const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
  const track = event.currentTarget;
  drag.current.moved = false;

  if (event.pointerType === "mouse" && event.button !== 0) return;

  setIsInteracting(true);

  // Touch and pen use native scrolling.
  // Mouse uses custom drag handling below.
  if (event.pointerType !== "mouse") return;
    drag.current = {
      active: true,
      moved: false,
      x: event.clientX,
      left: track.scrollLeft,
    };

    const onMove = (e: globalThis.PointerEvent) => {
      const distance = e.clientX - drag.current.x;
      if (!drag.current.moved && Math.abs(distance) < DRAG_THRESHOLD) return;
      drag.current.moved = true;
      track.style.scrollSnapType = "none";
      track.scrollLeft = drag.current.left - distance;
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      drag.current.active = false;
      setIsInteracting(false);
      if (!drag.current.moved) return;

      // Settle on the nearest card, then turn snapping back on.
      const size = step();
      const max = track.scrollWidth - track.clientWidth;
      const nearest = Math.round(track.scrollLeft / size) * size;
      const target = track.scrollLeft >= max - size / 2 ? max : nearest;
      track.scrollTo({ left: target, behavior: scrollBehavior() });
      window.setTimeout(() => {
        if (!drag.current.active) track.style.scrollSnapType = "";
      }, 500);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  // A drag that ends on a card must not open its link.
  const onClickCapture = (event: MouseEvent) => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHasFocus(false);
        }
      }}
    >
      <div className="min-w-0">{heading}</div>

      {/* Side controls sit outside the card track; the scrollbar is visually hidden. */}
      <div className="relative mt-5">
        <button
          type="button"
          className={`${arrowButton} carousel-arrow carousel-arrow--left`}
          aria-label={`Previous ${label.toLowerCase()}`}
          aria-disabled={edges.start}
          onClick={() => !edges.start && move(-1)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          className={`${arrowButton} carousel-arrow carousel-arrow--right`}
          aria-label={`Next ${label.toLowerCase()}`}
          aria-disabled={edges.end}
          onClick={() => !edges.end && move(1)}
        >
          <span aria-hidden="true">→</span>
        </button>
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label={`${label} list, scroll sideways`}
          aria-live="off"
          onScroll={updateEdges}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={() => setIsInteracting(false)}
          onPointerCancel={() => setIsInteracting(false)}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
          className="carousel-track relative -mx-1 flex cursor-grab snap-x snap-mandatory scroll-px-12 gap-4 overflow-x-auto overscroll-x-contain px-12 py-3 select-none active:cursor-grabbing lg:gap-5"
        >
          {Children.map(children, (child, index) => (
            <li key={index} className="shrink-0 basis-[85%] snap-start md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]">
              <ScrollReveal delay={index * 70}>{child}</ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
