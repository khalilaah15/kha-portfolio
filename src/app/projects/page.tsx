// Placeholder: the full page is built in a later phase.
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Projects — KHA.",
};

export default function ProjectsPage() {
  return (
    <Section aria-labelledby="page-title">
      <SectionHeading
        as="h1"
        id="page-title"
        title="Projects"
        description="This page is coming soon."
      />
    </Section>
  );
}
