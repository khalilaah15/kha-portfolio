import { Section } from "@/components/layout/Section";
import { education } from "@/content/education";
import { profile } from "@/content/profile";

const facts = [
  {
    label: "Education",
    value: `${education[0].major}, ${education[0].school}`,
  },
  { label: "Focus", value: profile.focus },
  { label: "Experience", value: profile.experienceAreas },
  { label: "Location", value: profile.location },
];

export function Introduction() {
  return (
    <Section
      id="introduction"
      tone="white"
      aria-labelledby="introduction-title"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <h2
          id="introduction-title"
          className="font-mono text-caption uppercase tracking-wider text-muted-foreground lg:col-span-3"
        >
          Introduction
        </h2>
        <p className="font-heading text-[clamp(1.375rem,1rem+1.6vw,2.25rem)] leading-snug text-balance lg:col-span-9">
          {profile.statement}
        </p>
      </div>

      <dl className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(({ label, value }) => (
          <div key={label} className="border-t border-foreground/20 pt-3">
            <dt className="font-mono text-caption uppercase tracking-wider text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-1 text-small font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
