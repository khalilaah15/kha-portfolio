export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
];

export const contactCta: NavItem = { label: "Let’s Talk", href: "/#contact" };

/** Set to a path such as "/cv/your-file.pdf" once the real CV is added. */
export const cvUrl: string | null = null;

export const tagline = "Beyond the Interface.";
