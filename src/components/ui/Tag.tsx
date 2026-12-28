import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TagProps = {
  className?: string;
  children: ReactNode;
};

export function Tag({ className, children }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-foreground/15 px-2.5 py-0.5 font-mono text-xs",
        className,
      )}
    >
      {children}
    </span>
  );
}
