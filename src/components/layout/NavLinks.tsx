"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActiveSection } from "@/components/layout/useActiveSection";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/cn";

const styles = {
  bar: {
    list: "flex items-center gap-0.5 xl:gap-2",
    item: "",
    link: "relative inline-flex min-h-11 items-center px-2 text-nav transition-[color,transform] motion-duration-fast motion-ease-standard after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accessible-blue after:transition-transform after:motion-duration-fast after:motion-ease-standard motion-reduce:transition-none motion-reduce:after:transition-none hover:-translate-y-0.5 hover:after:scale-x-100 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:hover:translate-y-0",
    active: "font-semibold after:scale-x-100",
  },
  overlay: {
    list: "flex flex-col",
    item: "menu-item border-b border-foreground/15",
    link: "flex items-center justify-between gap-4 py-3 font-heading text-hero transition-[color,transform] motion-duration-fast motion-ease-standard motion-reduce:transition-none hover:translate-x-1 hover:text-soft-lime focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-soft-lime motion-reduce:hover:translate-x-0",
    active:
      "after:h-1 after:w-10 after:shrink-0 after:bg-soft-lime after:content-['']",
  },
};

type NavLinksProps = {
  items: NavItem[];
  variant: keyof typeof styles;
};

export function NavLinks({ items, variant }: NavLinksProps) {
  const pathname = usePathname();
  const style = styles[variant];
  // Scroll-spy: only the homepage has these sections.
  const section = useActiveSection(pathname === "/");

  return (
    <ul className={style.list}>
      {items.map(({ label, href, section: target }, index) => {
        const isPage = pathname === href;
        // A child route, such as /projects/name, keeps its parent active.
        const isActive = section
          ? section === target
          : isPage || (href !== "/" && pathname.startsWith(`${href}/`));
        // On the homepage, a section other than the top is a "location".
        const current = !isActive
          ? undefined
          : section && href !== "/"
            ? "location"
            : isPage
              ? "page"
              : "true";

        return (
          <li
            key={href}
            className={style.item}
            style={{ animationDelay: `${80 + index * 50}ms` }}
          >
            <Link
              href={href}
              aria-current={current}
              className={cn(style.link, isActive && style.active)}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
