import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AmbientSculpture } from "@/components/ui/AmbientSculpture";
import { about } from "@/content/about";
import { education } from "@/content/education";

// The data lists the latest school first; a journey reads oldest first.
const journey = [...education].reverse();

type AboutProps = {
  /** "h1" when this is the top of the About page. */
  headingAs?: "h1" | "h2";
};

export function About({ headingAs = "h2" }: AboutProps) {
  const SubHeading = headingAs === "h1" ? "h2" : "h3";
  const SchoolHeading = headingAs === "h1" ? "h3" : "h4";
  const { title, introduction, interest, image } = about;

  return (
    <Section id="about" tone="white" aria-labelledby="about-title">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* On small screens the text comes first, then the photo */}
        <div className="flex flex-col gap-4 lg:order-2 lg:col-span-8">
          <SectionHeading as={headingAs} id="about-title" title={title} />
          <p className="max-w-[65ch] text-small leading-relaxed">
            {introduction}
          </p>
          <p className="max-w-[65ch] text-small leading-relaxed text-muted-foreground">
            {interest}
          </p>

          <SubHeading className="mt-2 font-mono text-caption uppercase tracking-wider text-muted-foreground">
            Education
          </SubHeading>
          <ol
            aria-label="Education journey"
            className="grid gap-4 sm:grid-cols-2"
          >
            {journey.map(({ school, major, period }) => (
              <li key={school} className="border-t border-foreground/20 pt-3">
                <p className="font-mono text-caption text-muted-foreground">
                  {period}
                </p>
                <SchoolHeading className="mt-1 text-base font-semibold">
                  {school}
                </SchoolHeading>
                <p className="text-small">{major}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative w-full max-w-64 lg:order-1 lg:col-span-4">
          <AmbientSculpture variant="cluster" className="-left-8 -top-7 h-44 w-44 opacity-45" />
          {image ? (
            <div className="relative z-10 aspect-4/5 overflow-hidden rounded-card">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="18rem"
                className="object-cover"
              />
            </div>
          ) : (
            <ImagePlaceholder label="Casual photo" className="relative z-10 aspect-4/5" />
          )}
        </div>
      </div>
    </Section>
  );
}
