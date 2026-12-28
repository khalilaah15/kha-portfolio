// Placeholder: the full case study is built in a later phase.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
import { featuredProjects } from "@/content/projects";

// Only the slugs listed below exist. Any other address returns 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};

  return {
    title: `${project.title} — KHA.`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  return (
    <Section aria-labelledby="page-title">
      <SectionHeading
        as="h1"
        id="page-title"
        title={project.title}
        description={project.description}
      />
      <ul aria-label="Categories" className="mt-6 flex flex-wrap gap-2">
        {project.categories.map((category) => (
          <li key={category}>
            <Tag>{category}</Tag>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-body">Case study coming soon.</p>
      <div className="mt-4">
        <TextLink href="/#projects" variant="standalone">
          <span aria-hidden="true">←</span> Back to Featured Projects
        </TextLink>
      </div>
    </Section>
  );
}
