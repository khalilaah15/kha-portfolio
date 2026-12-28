import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/types/content";

type ProjectGridProps = {
  projects: Project[];
  headingAs?: "h2" | "h3";
};

export function ProjectGrid({ projects, headingAs }: ProjectGridProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} headingAs={headingAs} />
        </li>
      ))}
    </ul>
  );
}
