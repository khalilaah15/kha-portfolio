import type { ImageAsset, SocialLink } from "@/types/content";

export const profile: {
  name: string;
  role: string;
  location: string;
  tagline: string;
  greeting: string;
  headline: string;
  summary: string;
  portrait: ImageAsset | null;
  socials: SocialLink[];
} = {
  name: "Khalilullah Nuraini",
  role: "Software Engineer",
  location: "Malang, Indonesia",
  tagline: "Beyond the Interface.",
  greeting: "Hello, I’m Khalilullah.",
  headline: "Building ideas into meaningful digital experiences.",
  summary:
    "I’m an Informatics Engineering student passionate about software engineering, exploring technology, and solving real-world problems through digital products.",
  // Add a real photo only, never a generated portrait.
  portrait: { src: "/images/profile/hero.webp", alt: "Khalilullah Nuraini, portrait" },
  socials: [
    { label: "GitHub", href: "https://github.com/khalilaah15" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/khalilullah-nuraini-20246223b",
    },
    { label: "Email", href: "mailto:contact.khaa@gmail.com" },
  ],
};
