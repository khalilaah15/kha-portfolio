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
    <Section aria-labelledby="page-title">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <SectionHeading
          as="h1"
          id="page-title"
          title="Awards & Recognition"
          className="lg:col-span-3"
        />
        <div className="lg:col-span-9">
          <AwardList items={featuredAwards} />
        </div>
      </div>
    </Section>
  );
}
