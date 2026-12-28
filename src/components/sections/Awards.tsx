import { AwardCard } from "@/components/awards/AwardCard";
import { Section } from "@/components/layout/Section";
import { AmbientSculpture } from "@/components/ui/AmbientSculpture";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredAwards } from "@/content/awards";

export function Awards() {
  return (
    <Section id="awards" aria-labelledby="awards-title">
      <div className="relative isolate">
        <AmbientSculpture variant="cluster" className="-left-8 bottom-0 h-48 w-48 opacity-30" />
        <div className="relative z-10">
      <Carousel
        label="Awards"
        heading={
          <SectionHeading id="awards-title" title="Awards & Recognition" />
        }
      >
        {featuredAwards.map((award, index) => (
          <AwardCard key={award.name} award={award} index={index} />
        ))}
      </Carousel>
      <div className="mt-6 flex justify-center">
        <Button href="/awards" variant="secondary">
          View All Awards
        </Button>
      </div>
        </div>
      </div>
    </Section>
  );
}
