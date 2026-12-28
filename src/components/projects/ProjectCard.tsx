import Image from "next/image";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Tag } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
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
  const { slug, title, description, cardNote, categories, image } = project;

  return (
    <article className="surface-light group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-navy/10 bg-pure-white transition-[transform,border-color,box-shadow] motion-duration-standard motion-ease-standard hover:border-accessible-blue/30 hover:shadow-xl hover:shadow-ink-navy/10 motion-safe:hover:-translate-y-1 focus-within:border-accessible-blue/40 focus-within:shadow-lg focus-within:shadow-ink-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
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
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/25 via-transparent to-transparent opacity-0 transition-opacity motion-duration-standard motion-ease-standard group-hover:opacity-100 motion-reduce:transition-none" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 inline-flex size-10 translate-y-1 items-center justify-center rounded-full bg-pure-white text-ink-navy opacity-0 shadow-lg transition-[opacity,transform] motion-duration-standard motion-ease-enter group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none">↗</span>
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
        <Heading className="text-lg font-semibold leading-snug">{title}</Heading>
        <p
          className={cn(
            "text-small text-muted-foreground",
            compact && (cardNote ? "line-clamp-2" : "line-clamp-3"),
          )}
        >
          {description}
        </p>
        {/* Keeps an important sentence visible when the text is cut off */}
        {compact && cardNote && (
          <p className="text-small font-semibold">{cardNote}</p>
        )}

        {/* The ::after layer makes the whole card clickable */}
        <TextLink
          href={`/projects/${slug}`}
          variant="standalone"
          className="mt-auto -mb-2 text-small after:absolute after:inset-0"
        >
          View Case Study
          <span className="sr-only">: {title}</span>
          <span
            aria-hidden="true"
            className="transition-transform motion-safe:group-hover:translate-x-1"
          >
            →
          </span>
        </TextLink>
      </div>
    </article>
  );
}
