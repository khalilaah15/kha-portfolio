import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "All Projects — KHA.",
  description: "Software projects by Khalilullah Nuraini.",
};

export default function ProjectsPage() {
  return (
    <Section aria-labelledby="page-title">
      <div className="grid gap-6 lg:gap-8 xl:grid-cols-12">
        <SectionHeading
          as="h1"
          id="page-title"
          title="All Projects"
          className="xl:col-span-3"
        />
        <div className="xl:col-span-9">
          {/* h2 because the cards follow the page's h1 */}
          <ProjectGrid projects={featuredProjects} headingAs="h2" />
        </div>
      </div>
    </Section>
  );
}
