import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const base =
  "relative inline-flex min-h-12 items-center justify-center gap-2 rounded-button border px-6 py-3 text-center text-nav transition-[background-color,color,border-color,box-shadow,transform] motion-duration-standard motion-ease-standard motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] motion-reduce:transition-none disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-none";

const variants = {
  primary:
    "border-transparent bg-accessible-blue text-pure-white hover:bg-button-hover hover:text-button-hover-foreground",
  secondary:
    "border-foreground/30 text-foreground hover:border-foreground disabled:border-dashed disabled:text-muted-foreground disabled:hover:border-foreground/30",
};

type CommonProps = {
  variant?: keyof typeof variants;
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
};

/** With `href`, the button is rendered as a link. */
type LinkButtonProps = CommonProps & {
  href: string;
  external?: boolean;
  download?: boolean | string;
  type?: never;
  disabled?: never;
};

/** Without `href`, it is a native button (for example inside a form). */
type NativeButtonProps = CommonProps & {
  href?: never;
  external?: never;
  download?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { variant = "primary", className, children } = props;
  const classes = cn(base, variants[variant], className);
  const label = props["aria-label"];

  if (props.href === undefined) {
    return (
      <button
        type={props.type ?? "button"}
        disabled={props.disabled}
        className={cn(classes, "cursor-pointer")}
        aria-label={label}
      >
        {children}
      </button>
    );
  }

  const { href, external, download } = props;

  // Downloads and new tabs use a plain anchor, not client-side navigation.
  if (external || download) {
    return (
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        aria-label={label}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={label}>
      {children}
    </Link>
  );
}
