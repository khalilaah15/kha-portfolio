// Placeholder: the full page is built in a later phase.
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Experience — KHA.",
};

export default function ExperiencePage() {
  return (
    <Section aria-labelledby="page-title">
      <SectionHeading
        as="h1"
        id="page-title"
        title="Experience"
        description="This page is coming soon."
      />
    </Section>
  );
}
