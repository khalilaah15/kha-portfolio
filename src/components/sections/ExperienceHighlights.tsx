import { Timeline } from "@/components/experience/Timeline";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/content/experience";

export function ExperienceHighlights() {
  return (
    <Section id="experience" tone="dark" aria-labelledby="experience-title">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <SectionHeading
          id="experience-title"
          title="Experience & Journey"
          className="lg:col-span-4"
        />
        <div className="lg:col-span-8">
          <Timeline items={experiences} />
        </div>
      </div>
    </Section>
  );
}
