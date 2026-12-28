import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/cn";

const tones = {
  light: "surface-light",
  white: "surface-light bg-pure-white",
  dark: "surface-dark",
};

const spacings = {
  default: "py-section",
  compact: "py-6 md:py-8",
};

type SectionProps = {
  id?: string;
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacings;
  reveal?: boolean;
  className?: string;
  /** ID of the heading that names this section. */
  "aria-labelledby"?: string;
  children: ReactNode;
};

export function Section({
  id,
  tone = "light",
  spacing = "default",
  reveal = true,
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
      <Container>{reveal ? <ScrollReveal>{children}</ScrollReveal> : children}</Container>
    </section>
  );
}
