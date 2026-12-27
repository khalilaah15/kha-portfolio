import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  title: string;
  /** Put on the heading, to pair with `aria-labelledby` on a Section. */
  id?: string;
  /** Heading level. Use "h1" once per page. */
  as?: "h1" | "h2" | "h3";
  eyebrow?: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  title,
  id,
  as: Heading = "h2",
  eyebrow,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-4", className)}>
      {eyebrow && (
        <p className="font-mono text-caption uppercase tracking-wider text-muted-foreground">
          {eyebrow}
        </p>
      )}
      <Heading id={id} className="text-section text-balance wrap-break-word">
        {title}
      </Heading>
      {description && (
        <p className="max-w-[65ch] text-body text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
