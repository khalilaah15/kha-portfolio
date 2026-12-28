export type ImageAsset = {
  /** Path inside /public, for example "/images/profile/portrait.webp". */
  src: string;
  alt: string;
};

export type SocialLink = {
  label: string;
  /** null shows a non-clickable "coming soon" text. */
  href: string | null;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  /** A sentence that must stay visible on compact cards. */
  cardNote?: string;
  categories: string[];
  /** null shows a placeholder until a real screenshot is added. */
  image: ImageAsset | null;
};

export type Experience = {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  details?: string[];
};

export type SkillGroup = {
  title: string;
  /** Only add skills that come from real experience. */
  skills: string[];
};

export type Education = {
  school: string;
  major: string;
  period: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  year: number;
  credentialNumber: string;
  /** Show this certificate in the homepage preview. */
  onHomepage?: boolean;
  images: {
    src: string;
    alt: string;
    label?: string;
  }[];
};

export type Award = {
  /** The result, for example "Top 8". */
  achievement: string;
  /** The competition. */
  name: string;
  scope?: string;
  issuer: string;
  year: number;
  /** Competition cover or achievement documentation. */
  image?: ImageAsset | null;
};
