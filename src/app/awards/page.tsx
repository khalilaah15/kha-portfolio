
import type { Metadata } from "next";
import { AwardList } from "@/components/awards/AwardList";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredAwards } from "@/content/awards";

export const metadata: Metadata = {
  title: "Awards & Recognition | KHA.",
  description:
    "Selected awards and competition recognition of Khalilullah Nuraini.",
};

export default function AwardsPage() {
  return (
    <Section aria-labelledby="page-title" reveal={false}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionHeading
            as="h1"
            id="page-title"
            title="Awards & Recognition"
          />

          <p className="mt-4 max-w-sm text-small leading-relaxed text-muted-foreground">
            A journey of exploration, innovation, and growth through
            competitions and achievements.
          </p>
        </div>

        <div className="lg:col-span-9">
          <AwardList items={featuredAwards} />
        </div>
      </div>
    </Section>
  );
}
