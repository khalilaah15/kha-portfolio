export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/experience" },
  { label: "Awards", href: "/awards" },
  { label: "Certifications", href: "/certifications" },
];

export const contactCta: NavItem = { label: "Let’s Talk", href: "/#contact" };
export const cvUrl: string | null = "/cv/Khalilullah-Nuraini-CV.pdf";
export const tagline = "Beyond the Interface.";
