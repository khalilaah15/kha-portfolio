import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const tones = {
  light: "surface-light",
  dark: "surface-dark",
};

const spacings = {
  default: "py-section",
  compact: "py-8 md:py-12",
};

type SectionProps = {
  id?: string;
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacings;
  className?: string;
  /** ID of the heading that names this section. */
  "aria-labelledby"?: string;
  children: ReactNode;
};

export function Section({
  id,
  tone = "light",
  spacing = "default",
  className,
  "aria-labelledby": labelledBy,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(tones[tone], spacings[spacing], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
