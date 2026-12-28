"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { Certification } from "@/types/content";

const iconButton =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-foreground/20 text-lg transition-[background-color,color,border-color,transform] motion-duration-fast motion-ease-standard hover:border-foreground hover:bg-foreground hover:text-background motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus motion-reduce:transition-none";

export function CertificationList({ items }: { items: Certification[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activePage, setActivePage] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeIndex = items.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? items[activeIndex] : null;
  const activeImage = active?.images[activePage] ?? active?.images[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
    // A page button can disappear between certificates. Keep focus inside,
    // so the arrow keys still work.
    if (active && !dialog.contains(document.activeElement)) dialog.focus();
  }, [active]);

  const openCertificate = (id: string) => {
    setActivePage(0);
    setActiveId(id);
  };

  const closeCertificate = () => {
    setActiveId(null);
    setActivePage(0);
  };

  const moveCertificate = (direction: -1 | 1) => {
    if (activeIndex < 0) return;
    const nextIndex = (activeIndex + direction + items.length) % items.length;
    setActivePage(0);
    setActiveId(items[nextIndex].id);
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCertificate(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCertificate(1);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        {items.map((item, index) => {
          const desktopPosition =
            index < 3
              ? "lg:col-span-2"
              : index === 3
                ? "lg:col-span-2 lg:col-start-2"
                : "lg:col-span-2 lg:col-start-4";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openCertificate(item.id)}
              aria-label={`View certificate: ${item.title}`}
              className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-foreground/10 bg-pure-white text-left shadow-sm transition motion-duration-standard motion-ease-standard motion-safe:hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 motion-reduce:transition-none ${desktopPosition}`}
            >
              <span className="relative block aspect-[1.55/1] w-full overflow-hidden bg-soft-gray p-3">
                <Image
                  src={item.images[0].src}
                  alt={item.images[0].alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-contain p-2 transition-transform motion-duration-emphasis motion-ease-enter motion-safe:group-hover:scale-[1.025] motion-reduce:transition-none"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-pure-white/95 px-3 py-1 font-mono text-[10px] text-ink-navy shadow-sm">
                  View certificate ↗
                </span>
              </span>

              <span className="flex flex-1 flex-col p-4">
                <span className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accessible-blue">
                    Certification
                  </span>
                  <span className="font-mono text-xs text-secondary-text">
                    {item.year}
                  </span>
                </span>
                <span className="font-heading text-base font-semibold leading-snug text-ink-navy">
                  {item.title}
                </span>
                <span className="mt-2 text-sm leading-relaxed text-secondary-text">
                  {item.issuer}
                </span>
                <span className="mt-3 break-all font-mono text-[10px] leading-relaxed text-secondary-text">
                  {item.credentialNumber}
                </span>
                {item.images.length > 1 && (
                  <span className="mt-2 font-mono text-[10px] text-accessible-blue">
                    {item.images.length} document pages
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-label={active ? `Certificate: ${active.title}` : "Certificate viewer"}
        onClose={closeCertificate}
        onCancel={closeCertificate}
        onKeyDown={handleDialogKeyDown}
        className="surface-dark focus:outline-none m-auto max-h-[92dvh] w-[min(96vw,1100px)] max-w-none overflow-hidden rounded-2xl border border-white/10 bg-ink-navy p-0 text-warm-white shadow-2xl backdrop:bg-ink-navy/85 backdrop:backdrop-blur-sm"
      >
        {active && activeImage && (
          <div className="flex max-h-[92dvh] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-soft-lime">
                  Certificate preview
                </p>
                <h2 className="mt-1 font-heading text-lg font-semibold leading-snug sm:text-xl">
                  {active.title}
                </h2>
                <p className="mt-1 text-xs text-muted-gray">{active.issuer} · {active.year}</p>
              </div>
              <button
                type="button"
                onClick={closeCertificate}
                className={iconButton}
                aria-label="Close certificate viewer"
                autoFocus
              >
                ×
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto bg-[#0f1420] p-3 sm:p-6">
              <div className="relative mx-auto aspect-[1.414/1] w-full max-w-[960px]">
                <Image
                  key={activeImage.src}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(max-width: 1100px) 94vw, 960px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="break-all font-mono text-[10px] text-muted-gray">
                  {active.credentialNumber}
                </p>
                {active.images.length > 1 && (
                  <div className="mt-2 flex gap-2">
                    {active.images.map((image, index) => (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => setActivePage(index)}
                        aria-pressed={activePage === index}
                        className="rounded-full border border-white/25 px-3 py-1 font-mono text-[10px] aria-pressed:border-soft-lime aria-pressed:bg-soft-lime aria-pressed:text-ink-navy"
                      >
                        {image.label ?? `Page ${index + 1}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => moveCertificate(-1)}
                  className={iconButton}
                  aria-label="Previous certificate"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => moveCertificate(1)}
                  className={iconButton}
                  aria-label="Next certificate"
                >
                  →
                </button>
                <a
                  href={activeImage.src}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-1 inline-flex min-h-10 items-center rounded-button bg-soft-lime px-4 text-xs font-semibold text-ink-navy transition-colors motion-duration-fast motion-ease-standard hover:bg-pure-white"
                >
                  Open original ↗
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

// Backward-compatible export used by the Certifications route.
export { CertificationList as CertificationGallery };
