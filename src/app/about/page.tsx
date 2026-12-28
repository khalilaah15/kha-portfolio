import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About — KHA.",
  description:
    "About Khalilullah Nuraini, a software engineer and Informatics Engineering student.",
};

export default function AboutPage() {
  return (
    <>
      <About headingAs="h1" />
      <Expertise />
      <Section spacing="compact">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/experience">View Experience</Button>
          <Button href="/certifications" variant="secondary">
            View Certifications
          </Button>
        </div>
      </Section>
    </>
  );
}
