import type { Metadata } from "next";
import { ExperienceHighlights } from "@/components/sections/ExperienceHighlights";

export const metadata: Metadata = {
  title: "Experience — KHA.",
  description:
    "Professional and organizational experience of Khalilullah Nuraini.",
};

export default function ExperiencePage() {
  return <ExperienceHighlights headingAs="h1" />;
}
