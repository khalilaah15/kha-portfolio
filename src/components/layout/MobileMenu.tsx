"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

const iconButton =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-button border border-foreground/30 transition-[background-color,border-color,transform] motion-duration-fast motion-ease-standard hover:border-foreground hover:bg-foreground/5 motion-safe:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none";

type MobileMenuProps = {
  /** Shown at the top of the overlay. */
  logo: ReactNode;
  /** Navigation links and calls to action. */
  children: ReactNode;
};

export function MobileMenu({ logo, children }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };
  const close = () => dialogRef.current?.close();

  // Close after the route changes (including the browser Back button).
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  // Close if the screen becomes wide enough for the desktop navigation.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // Close when any link is chosen, even a link to the current page.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if ((event.target as Element).closest("a")) close();
  };

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={open}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        className={iconButton}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2 6h16M2 14h16" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        onClose={() => setIsOpen(false)}
        onClick={handleClick}
        className="menu-dialog surface-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 p-0"
      >
        <div className="container-page flex min-h-full flex-col pb-8">
          <div className="flex h-20 shrink-0 items-center justify-between">
            {logo}
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              autoFocus
              className={iconButton}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </div>
  );
}
