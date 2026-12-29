
import type { Certification } from "@/types/content";

export const certifications: Certification[] = [
  {
    id: "cisco-it-essentials",
    onHomepage: true,
    title: "Cisco IT Essentials 8",
    issuer: "Cisco Networking Academy",
    year: 2026,
    credentialNumber: "c5dd398b-b79b-4046-82c6-1a05aed32227",
    images: [{
      src: "/images/certifications/cisco-it-essentials.svg",
      alt: "Cisco Networking Academy IT Essentials 8 certificate",
    }],
  },
  {
    id: "skills-competency-kotlin",
    onHomepage: true,
    title: "Skills Competency Test – Kotlin",
    issuer: "PT Digdaya Olah Teknologi Indonesia (DOT Indonesia)",
    year: 2023,
    credentialNumber: "ID/DOT/20231206/D0002_249",
    images: [{
      src: "/images/certifications/skills-competency-kotlin.webp",
      alt: "Kotlin Skills Competency Test certificate from DOT Indonesia",
    }],
  },
  {
    id: "mobile-application-kotlin",
    title: "Mobile Application Development – Kotlin",
    issuer: "Yayasan Pendidikan Telkom",
    year: 2023,
    credentialNumber: "No.1258/KUR/KL/TS-MLG/XII/2023",
    images: [{
      src: "/images/certifications/mobile-kotlin-telkom.webp",
      alt: "Mobile Application Kotlin certificate from Yayasan Pendidikan Telkom",
    }],
  },
  {
    id: "junior-graphic-bnsp",
    onHomepage: true,
    title: "Junior Graphic Designer – Competency Certificate",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: 2023,
    credentialNumber: "No. 62090 2166 3 0045042 2023",
    images: [
      {
        src: "/images/certifications/junior-graphic-bnsp-page-1.svg",
        alt: "BNSP Junior Graphic Designer certificate, page 1",
        label: "Page 1",
      },
      {
        src: "/images/certifications/junior-graphic-bnsp-page-2.svg",
        alt: "BNSP Junior Graphic Designer certificate, page 2",
        label: "Page 2",
      },
    ],
  },
  {
    id: "junior-graphic-training",
    title: "Junior Graphic Designer – Training Certificate",
    issuer: "Telkom Prima Cipta Certifia & PT Telkom Indonesia Tbk",
    year: 2022,
    credentialNumber: "A2203311",
    images: [{
      src: "/images/certifications/Junior Design Graphic_Khalilullah Nuraini_page-0001.webp",
      alt: "Junior Graphic Designer training certificate",
    }],
  },
];
