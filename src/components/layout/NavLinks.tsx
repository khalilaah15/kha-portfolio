"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/cn";

const styles = {
  bar: {
    list: "flex items-center gap-0.5 xl:gap-2",
    item: "",
    link: "relative inline-flex min-h-11 items-center px-2 text-nav transition-colors motion-reduce:transition-none after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accessible-blue after:transition-transform motion-reduce:after:transition-none hover:after:scale-x-100",
    active: "font-semibold after:scale-x-100",
  },
  overlay: {
    list: "flex flex-col",
    item: "menu-item border-b border-foreground/15",
    link: "flex items-center justify-between gap-4 py-3 font-heading text-hero transition-colors motion-reduce:transition-none hover:text-soft-lime",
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

  return (
    <ul className={style.list}>
      {items.map(({ label, href }, index) => {
        const isPage = pathname === href;
        // A child route, such as /projects/name, keeps its parent active.
        const isActive =
          isPage || (href !== "/" && pathname.startsWith(`${href}/`));

        return (
          <li
            key={href}
            className={style.item}
            style={{ animationDelay: `${80 + index * 50}ms` }}
          >
            <Link
              href={href}
              aria-current={isPage ? "page" : isActive ? "true" : undefined}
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
