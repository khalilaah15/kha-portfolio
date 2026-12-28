import { TimelineItem } from "@/components/experience/TimelineItem";
import type { Experience } from "@/types/content";

export function Timeline({ items }: { items: Experience[] }) {
  return (
    <ol className="ml-1 border-l border-foreground/20">
      {items.map(({ id, ...item }) => (
        <TimelineItem key={id} id={id} {...item} />
      ))}
    </ol>
  );
}
