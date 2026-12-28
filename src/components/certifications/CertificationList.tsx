import type { Certification } from "@/types/content";

export function CertificationList({ items }: { items: Certification[] }) {
  return (
    <ul>
      {items.map(({ id, title, issuer, year }) => (
        <li
          key={id}
          className="grid gap-1 border-t border-foreground/20 py-4 sm:grid-cols-[4rem_1fr] sm:gap-4"
        >
          <p className="font-mono text-caption text-muted-foreground sm:pt-1">
            {year}
          </p>
          <div>
            <h3 className="text-card">{title}</h3>
            <p className="mt-1 text-small text-muted-foreground">{issuer}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
