import { Awards } from "@/components/sections/Awards";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { ExperienceHighlights } from "@/components/sections/ExperienceHighlights";
import { Expertise } from "@/components/sections/Expertise";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <Expertise />
      <ExperienceHighlights />
      <Awards />
      <Certifications />
      <Contact />
    </>
  );
}
