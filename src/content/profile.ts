export type SocialLink = {
  label: string;
  /** null shows a non-clickable "coming soon" text. */
  href: string | null;
};

export const profile: {
  name: string;
  tagline: string;
  socials: SocialLink[];
} = {
  name: "Khalilullah Nuraini",
  tagline: "Beyond the Interface.",
  socials: [
    { label: "GitHub", href: "https://github.com/khalilaah15" },
    { label: "LinkedIn", href: null },
    // For email, use the form "mailto:name@example.com"
    { label: "Email", href: null },
  ],
};
