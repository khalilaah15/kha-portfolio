// TEMPORARY: component preview. Delete before Phase 2 is finished.
import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "UI Preview — KHA.",
  robots: { index: false, follow: false },
};

function Samples() {
  return (
    <div className="mt-10 flex flex-col gap-8">
      <div className="flex flex-wrap gap-4">
        <Button href="/">Internal link</Button>
        <Button href="/" variant="secondary">
          Secondary link
        </Button>
        <Button
          href="https://github.com/khalilaah15/kha-portfolio"
          external
          variant="secondary"
        >
          External link
        </Button>
        <Button href="/file.svg" download variant="secondary">
          Download sample file
        </Button>
        <Button>Native button</Button>
      </div>
      <p className="text-body">
        This sentence contains an <TextLink href="/">inline link</TextLink>.
      </p>
      <div>
        <TextLink href="/" variant="standalone">
          Standalone link
        </TextLink>
      </div>
    </div>
  );
}

export default function UiPreviewPage() {
  return (
    <>
      <Section aria-labelledby="light-title">
        <SectionHeading
          as="h1"
          id="light-title"
          eyebrow="Component preview"
          title="Light section"
          description="Placeholder text for checking type, color, and spacing."
        />
        <Samples />
      </Section>

      <Section tone="dark" aria-labelledby="dark-title">
        <SectionHeading
          id="dark-title"
          eyebrow="Component preview"
          title="Dark section"
          description="The same components adapt to a dark background."
        />
        <Samples />
        <div className="surface-light mt-10 rounded-card bg-pure-white p-6">
          <h3 className="text-card">Light card inside a dark section</h3>
          <p className="mt-2 text-body text-muted-foreground">
            This card should be pure white with dark text.
          </p>
        </div>
      </Section>

      <Section spacing="compact" aria-labelledby="compact-title">
        <SectionHeading
          as="h3"
          id="compact-title"
          title="Compact spacing"
          description="A section with less vertical space."
        />
      </Section>
    </>
  );
}
