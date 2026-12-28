import { SkillGroupBlock } from "@/components/expertise/SkillGroupBlock";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AmbientSculpture } from "@/components/ui/AmbientSculpture";
import { skillGroups } from "@/content/skills";

export function Expertise() {
  return (
    <Section id="expertise" tone="white" aria-labelledby="expertise-title">
      <div className="relative isolate grid gap-6 lg:grid-cols-12 lg:gap-8">
        <AmbientSculpture variant="ribbon" className="-right-8 -top-12 h-48 w-48 opacity-25" />
        <SectionHeading
          id="expertise-title"
          title="Expertise"
          className="relative z-10 lg:col-span-3"
        />
        <div className="relative z-10 grid gap-x-6 gap-y-5 md:grid-cols-2 lg:col-span-9">
          {skillGroups.map((group, index) => (
            <ScrollReveal key={group.title} delay={index * 70}>
              <SkillGroupBlock {...group} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
