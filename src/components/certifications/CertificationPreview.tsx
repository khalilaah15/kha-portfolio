import Image from "next/image";
import Link from "next/link";
import type { Certification } from "@/types/content";

/** Compact homepage cards. The full viewer lives on /certifications. */
export function CertificationPreview({ items }: { items: Certification[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {items.map(({ id, title, issuer, year, images }) => (
        <li key={id}>
          <Link
            href="/certifications"
            className="surface-light group flex h-full items-center gap-3 rounded-2xl border border-ink-navy/10 bg-pure-white p-3 transition-[transform,border-color,box-shadow] motion-duration-standard motion-ease-standard hover:-translate-y-1 hover:border-accessible-blue/30 hover:shadow-lg hover:shadow-ink-navy/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-col sm:items-stretch"
          >
            <span className="relative block aspect-[1.55/1] w-24 shrink-0 overflow-hidden rounded-lg bg-soft-gray sm:w-full">
              {/* The title next to it already names the certificate */}
              <Image
                src={images[0].src}
                alt=""
                fill
                sizes="(min-width: 40rem) 18rem, 6rem"
                className="object-contain p-1 transition-transform motion-duration-standard motion-ease-enter group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-caption text-muted-foreground">
                {year}
              </span>
              <span className="block text-small leading-snug font-semibold">
                {title}
              </span>
              <span className="mt-1 block text-caption text-muted-foreground">
                {issuer}
              </span>
              <span aria-hidden="true" className="mt-2 inline-flex items-center gap-1 text-caption font-semibold text-link">
                View credential <span className="transition-transform motion-duration-fast group-hover:translate-x-1 motion-reduce:transition-none">→</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
