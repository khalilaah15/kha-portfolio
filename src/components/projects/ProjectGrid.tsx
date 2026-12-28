import { ProjectCard } from "@/components/projects/ProjectCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Project } from "@/types/content";

type ProjectGridProps = {
  projects: Project[];
  headingAs?: "h2" | "h3";
};

export function ProjectGrid({ projects, headingAs }: ProjectGridProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ScrollReveal delay={index * 70}>
            <ProjectCard project={project} headingAs={headingAs} />
          </ScrollReveal>
        </li>
      ))}
    </ul>
  );
}
