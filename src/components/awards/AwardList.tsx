
import Image from "next/image";
import type { Award } from "@/types/content";

const fallbackImages = [
  "/images/awards/award-1.svg",
  "/images/awards/award-2.svg",
  "/images/awards/award-3.svg",
  "/images/awards/award-4.svg",
];

export function AwardList({ items }: { items: Award[] }) {
  return (
    <ol className="relative space-y-5 before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-px before:bg-ink-navy/15 sm:space-y-6">
      {items.map((award, index) => {
        const {
          achievement,
          name,
          scope,
          issuer,
          year,
          image,
        } = award;

        const imageSrc =
          image?.src ?? fallbackImages[index % fallbackImages.length];

        const imageAlt =
          image?.alt ?? `Decorative artwork for ${name}`;

        return (
          <li
            key={`${name}-${year}-${achievement}`}
            className="relative pl-8 sm:pl-10"
          >
            {/* Timeline marker */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-6 size-4 rounded-full border-[4px] border-pure-white bg-accessible-blue shadow-sm"
            />

            {/* Compact award card */}
            <article className="surface-light group grid max-w-3xl overflow-hidden rounded-2xl border border-ink-navy/10 bg-pure-white transition-[transform,border-color,box-shadow] motion-duration-standard motion-ease-standard hover:-translate-y-0.5 hover:border-accessible-blue/30 hover:shadow-lg hover:shadow-ink-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[220px_minmax(0,1fr)]">
              {/* Cover */}
              <div className="relative aspect-[16/9] overflow-hidden bg-soft-gray sm:aspect-auto sm:min-h-[170px]">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 64rem) 220px, (min-width: 40rem) 200px, 90vw"
                  className="object-cover transition-transform motion-duration-slow motion-ease-enter motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>

              {/* Information */}
              <div className="flex flex-col justify-center gap-2 p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-caption font-semibold text-accessible-blue">
                    {year}
                  </span>

                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-ink-navy/30"
                  />

                  <span className="font-mono text-caption text-muted-foreground">
                    {scope ?? "Competition"}
                  </span>
                </div>

                <h2 className="text-base font-semibold leading-snug sm:text-lg">
                  {achievement}
                </h2>

                <p className="text-small font-medium text-ink-navy">
                  {name}
                </p>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {issuer}
                </p>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
