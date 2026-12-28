export type NavItem = {
  label: string;
  href: string;
  /** Homepage section that lights up this item while scrolling. */
  section?: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/", section: "hero" },
  { label: "Projects", href: "/projects", section: "projects" },
  { label: "Awards", href: "/awards", section: "awards" },
  { label: "Certifications", href: "/certifications", section: "certifications" },
  { label: "About", href: "/about", section: "about" },
  { label: "Experience", href: "/experience", section: "experience" },
];

export const contactCta: NavItem = { label: "Let’s Talk", href: "/#contact" };
export const cvUrl: string | null = "/cv/Khalilullah-Nuraini-CV.pdf";
export const tagline = "Beyond the Interface.";
