import type { Experience } from "@/types/content";

export function TimelineItem({
  role,
  organization,
  period,
  summary,
  details,
  headingAs: Heading = "h3",
}: Experience & { headingAs?: "h2" | "h3" }) {
  return (
    <li className="relative pb-5 pl-6 last:pb-0">
      {/* Dot on the timeline line */}
      <span
        aria-hidden="true"
        className="absolute top-1 -left-[0.3125rem] size-2.5 rounded-full bg-soft-lime"
      />
      <p className="font-mono text-caption text-muted-foreground">
        {period}
      </p>
      <Heading className="mt-0.5 text-card">{role}</Heading>
      <p className="text-small">
        {organization}
      </p>
      <p className="text-small text-muted-foreground">
        {summary}
      </p>

      {details && details.length > 0 && (
        <details className="mt-1">
          <summary className="min-h-11 cursor-pointer py-2 font-medium">
            More details
            <span className="sr-only"> about {role}</span>
          </summary>
          <ul className="list-disc space-y-1 pl-5 text-small text-muted-foreground">
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}
