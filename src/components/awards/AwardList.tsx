import type { Award } from "@/types/content";

export function AwardList({ items }: { items: Award[] }) {
  return (
    <ol>
      {items.map(({ achievement, name, scope, issuer, year }) => (
        <li
          key={name}
          className="grid gap-1 border-t border-foreground/15 py-4 sm:grid-cols-[4rem_1fr] sm:gap-5"
        >
          <p className="font-mono text-caption text-muted-foreground">{year}</p>
          <div>
            <h2 className="text-base leading-snug font-semibold">
              {achievement} — {name}
              {scope && `, ${scope}`}
            </h2>
            <p className="mt-1 text-small text-muted-foreground">{issuer}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
