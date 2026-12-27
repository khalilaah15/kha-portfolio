import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  as?: "div" | "header" | "footer" | "nav";
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Element = "div",
  className,
  children,
}: ContainerProps) {
  return (
    <Element className={cn("container-page", className)}>{children}</Element>
  );
}
