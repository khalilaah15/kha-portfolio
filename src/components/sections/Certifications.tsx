import { CertificationList } from "@/components/certifications/CertificationList";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/content/certifications";

export function Certifications() {
  return (
    <Section
      id="certifications"
      tone="white"
      aria-labelledby="certifications-title"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <SectionHeading
          id="certifications-title"
          title="Certifications"
          className="lg:col-span-3"
        />
        <div className="lg:col-span-9">
          <CertificationList items={certifications} />
          <div className="mt-5">
            <Button href="/certifications" variant="secondary">
              View All Certifications
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
