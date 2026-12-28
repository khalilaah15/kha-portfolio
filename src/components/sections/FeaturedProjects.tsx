import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/content/projects";

export function FeaturedProjects() {
  return (
    <Section id="projects" aria-labelledby="projects-title">
      <Carousel
        label="Projects"
        heading={
          <SectionHeading id="projects-title" title="Featured Projects" />
        }
      >
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} compact />
        ))}
      </Carousel>
      <div className="mt-6 flex justify-center">
        <Button href="/projects" variant="secondary">
          View All Projects
        </Button>
      </div>
    </Section>
  );
}
