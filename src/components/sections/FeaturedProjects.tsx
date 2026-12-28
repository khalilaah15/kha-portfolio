import { Section } from "@/components/layout/Section";
import { AmbientSculpture } from "@/components/ui/AmbientSculpture";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/content/projects";

export function FeaturedProjects() {
  return (
    <Section id="projects" aria-labelledby="projects-title">
      <div className="relative isolate">
        <AmbientSculpture variant="orbit" className="-right-5 top-2 h-52 w-52 opacity-35 md:right-8" />
        <div className="relative z-10">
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
        </div>
      </div>
    </Section>
  );
}
