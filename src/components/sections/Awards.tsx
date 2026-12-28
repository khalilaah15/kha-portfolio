import { AwardCard } from "@/components/awards/AwardCard";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredAwards } from "@/content/awards";

export function Awards() {
  return (
    <Section id="awards" aria-labelledby="awards-title">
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
    </Section>
  );
}
