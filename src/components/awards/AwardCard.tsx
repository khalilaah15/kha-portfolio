
import Image from "next/image";
import Link from "next/link";
import type { Award } from "@/types/content";

const awardImages = [
  "/images/awards/award-1.svg",
  "/images/awards/award-2.svg",
  "/images/awards/award-3.svg",
  "/images/awards/award-4.svg",
];

export function AwardCard({
  award,
  index = 0,
}: {
  award: Award;
  index?: number;
}) {
  const { achievement, name, scope, issuer, year, image } = award;

  const imageSrc = image?.src ?? awardImages[index % awardImages.length];
  const imageAlt =
    image?.alt ??
    `Decorative award artwork for ${name}; not an official certificate`;

  return (
    <Link
      href="/awards"
      aria-label={`${achievement}: ${name}. View all awards`}
      className="group block h-full rounded-2xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-focus"
    >
      <article className="surface-light flex h-full flex-col overflow-hidden rounded-2xl border border-ink-navy/10 bg-pure-white transition-[transform,border-color,box-shadow] motion-duration-standard motion-ease-standard group-hover:-translate-y-1 group-hover:border-accessible-blue/30 group-hover:shadow-xl group-hover:shadow-ink-navy/10 group-focus-visible:border-accessible-blue/40 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <div className="group/image relative aspect-[16/9] overflow-hidden bg-ink-navy">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 50vw, 85vw"
            className="object-cover transition-transform motion-duration-slow motion-ease-enter motion-safe:group-hover:scale-105 motion-reduce:transition-none"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/35 to-transparent opacity-0 transition-opacity motion-duration-standard group-hover:opacity-100 motion-reduce:transition-none"
          />
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <p className="font-mono text-caption text-muted-foreground">
            {scope ?? "Competition"} · {year}
          </p>

          <h3 className="mt-2 text-base leading-snug font-semibold sm:text-lg">
            {achievement}: {name}
          </h3>

          <p className="mt-auto pt-4 text-small text-muted-foreground">
            {issuer}
          </p>

          <span className="mt-4 inline-flex items-center gap-2 text-small font-semibold text-link underline underline-offset-4">
            View Awards
            <span
              aria-hidden="true"
              className="transition-transform motion-duration-fast motion-ease-standard group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}
