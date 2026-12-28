import type { ImageAsset } from "@/types/content";

export const about: {
  title: string;
  introduction: string;
  interest: string;
  image: ImageAsset | null;
} = {
  title: "About Me",
  introduction:
    "I’m Khalilullah Nuraini, known as Kha. My journey in technology began with Software Engineering at SMK Telkom Malang (2021–2024) and continues through Informatics Engineering at Universitas Negeri Malang (2024–Present).",
  interest:
    "I enjoy building digital products across mobile and web, learning new technologies, and collaborating on solutions to real-world problems.",
  image: { src: "/images/profile/about.webp", alt: "Khalilullah at the 2025 LIDM closing ceremony" },
};
