
import Image from "next/image";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

type ProjectCardProps = {
  project: Project;
  /** Pick the level that follows the heading above the card. */
  headingAs?: "h2" | "h3";
  /** Shorter description, for the homepage carousel. */
  compact?: boolean;
};

export function ProjectCard({
  project,
  headingAs: Heading = "h3",
  compact = false,
}: ProjectCardProps) {
  const { title, description, cardNote, categories, image } = project;

  return (
    <article className="surface-light group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-navy/10 bg-pure-white transition-[transform,border-color,box-shadow] motion-duration-standard motion-ease-standard hover:border-accessible-blue/30 hover:shadow-xl hover:shadow-ink-navy/10 motion-safe:hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Every thumbnail uses the same 16:10 frame */}
      <div className="relative aspect-16/10 overflow-hidden bg-soft-gray">
        <div className="absolute inset-0 transition-transform motion-duration-slow motion-ease-enter motion-safe:group-hover:scale-105 motion-reduce:transition-none">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 50vw, 85vw"
              className="object-cover"
            />
          ) : (
            <ImagePlaceholder
              label={`${title} screenshot`}
              className="h-full rounded-none border-0"
            />
          )}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/25 via-transparent to-transparent opacity-0 transition-opacity motion-duration-standard motion-ease-standard group-hover:opacity-100 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col items-start gap-2 p-4 lg:p-4">
        <ul
          aria-label="Categories"
          className="flex flex-wrap gap-1.5 text-muted-foreground"
        >
          {categories.map((category) => (
            <li key={category}>
              <Tag>{category}</Tag>
            </li>
          ))}
        </ul>

        <Heading className="text-lg font-semibold leading-snug">
          {title}
        </Heading>

        <p
          className={cn(
            "text-small text-muted-foreground",
            compact && (cardNote ? "line-clamp-2" : "line-clamp-3"),
          )}
        >
          {description}
        </p>

        {compact && cardNote && (
          <p className="text-small font-semibold">{cardNote}</p>
        )}
      </div>
    </article>
  );
}
