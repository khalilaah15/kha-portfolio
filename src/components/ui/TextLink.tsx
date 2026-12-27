import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  inline: "underline underline-offset-4",
  standalone:
    "inline-flex min-h-11 items-center gap-2 font-medium underline underline-offset-4 hover:decoration-2",
};

type TextLinkProps = {
  href: string;
  variant?: keyof typeof variants;
  external?: boolean;
  className?: string;
  children: ReactNode;
};

export function TextLink({
  href,
  variant = "inline",
  external = false,
  className,
  children,
}: TextLinkProps) {
  const classes = cn(
    "text-link hover:text-link-hover",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
