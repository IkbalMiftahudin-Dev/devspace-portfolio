import type { CredentialItem } from "@/types/portfolio";

// TODO: Ganti daftar sertifikat di bawah dengan sertifikat asli kamu & simpan gambarnya di public/images/certificates/
export const credentialsData: CredentialItem[] = [
  {
    id: "featured-fullstack",
    title: "Full-Stack Web Engineering Bootcamp",
    issuer: "Institusi Pelatihan Teknologi",
    date: "Agu 2026",
    category: "Full-Stack",
    credentialId: "CERT-2026-IM01",
    image: "/images/cert-placeholder.svg",
    featured: true,
  },
  {
    id: "nextjs-advanced",
    title: "Next.js App Router & TypeScript Production Mastery",
    issuer: "Dicoding / Platform Kursus",
    date: "Jun 2026",
    category: "Frontend",
    credentialId: "CERT-2026-IM02",
    image: "/images/cert-placeholder.svg",
  },
  {
    id: "backend-api",
    title: "Backend Architecture, REST API & Relational Database",
    issuer: "Akademi Rekayasa Perangkat Lunak",
    date: "Apr 2026",
    category: "Backend",
    credentialId: "CERT-2026-IM03",
    image: "/images/cert-placeholder.svg",
  },
  {
    id: "cloud-deploy",
    title: "Cloud Fundamentals & Modern CI/CD Deployment",
    issuer: "Cloud Academy Indonesia",
    date: "Feb 2026",
    category: "DevOps",
    image: "/images/cert-placeholder.svg",
  },
  {
    id: "uiux-figma",
    title: "UI/UX Design Systems & Interactive Prototyping in Figma",
    issuer: "Komunitas Desain Digital",
    date: "Nov 2025",
    category: "UI/UX",
    image: "/images/cert-placeholder.svg",
  },
];
