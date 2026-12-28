import { cn } from "@/lib/cn";

type AmbientSculptureProps = {
  variant?: "orbit" | "cluster" | "ribbon";
  className?: string;
};

/** Decorative CSS-only 3D accent. Hidden from assistive technology. */
export function AmbientSculpture({ variant = "orbit", className }: AmbientSculptureProps) {
  return (
    <div aria-hidden="true" className={cn("ambient-sculpture", `ambient-sculpture--${variant}`, className)}>
      <span className="ambient-sculpture__ring ambient-sculpture__ring--one" />
      <span className="ambient-sculpture__ring ambient-sculpture__ring--two" />
      <span className="ambient-sculpture__orb ambient-sculpture__orb--blue" />
      <span className="ambient-sculpture__orb ambient-sculpture__orb--lime" />
      <span className="ambient-sculpture__shard" />
    </div>
  );
}
