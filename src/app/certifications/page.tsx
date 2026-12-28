import type { Metadata } from "next";
import { CertificationGallery } from "@/components/certifications/CertificationGallery";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/content/certifications";

export const metadata: Metadata = {
  title: "Certifications | KHA.",
  description:
    "Professional certifications and credentials earned by Khalilullah Nuraini.",
};

export default function CertificationsPage() {
  return (
    <Section aria-labelledby="page-title" spacing="default">
      <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          as="h1"
          id="page-title"
          eyebrow="Learning & Development"
          title="Certifications."
          description="Professional credentials and certifications earned throughout my learning journey."
        />
        <p className="shrink-0 font-mono text-xs tracking-[0.12em] text-muted-foreground">
          05 CREDENTIALS · 2022—2026
        </p>
      </div>

      <CertificationGallery items={certifications} />
    </Section>
  );
}
