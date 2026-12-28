import { cn } from "@/lib/cn";

type ImagePlaceholderProps = {
  /** Say what is missing, for example "Portrait photo". */
  label: string;
  /** Set the shape here, for example "aspect-4/5". */
  className?: string;
};

export function ImagePlaceholder({ label, className }: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-center rounded-card border border-dashed border-foreground/30 bg-soft-gray p-6 text-center",
        className,
      )}
    >
      <p className="font-mono text-caption text-ink-navy">
        Placeholder: {label}
      </p>
    </div>
  );
}
