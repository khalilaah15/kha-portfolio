import { Button } from "@/components/ui/Button";
import { cvUrl } from "@/content/navigation";

export function CvButton({ className }: { className?: string }) {
  if (!cvUrl) {
    return (
      <Button variant="secondary" disabled className={className}>
        CV coming soon
      </Button>
    );
  }

  return (
    <Button href={cvUrl} download variant="secondary" className={className}>
      Download CV
    </Button>
  );
}
