import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

export const projectCategories: ProjectCategory[] = [
  "Semua",
  "Full-Stack",
  "Frontend & UI",
  "Backend & Sistem",
];

// TODO: Ganti daftar proyek placeholder di bawah dengan repositori GitHub asli kamu.
export const projectsData: ProjectItem[] = [
  {
    index: "01",
    title: "Platform Manajemen Proyek SaaS",
    repoPath: "IkbalMiftahudin-Dev/workspace-flow",
    language: "TypeScript",
    date: "Nov 2026",
    category: "Full-Stack",
    description:
      "Aplikasi kolaborasi tim real-time untuk pelacakan tugas, timeline sprint, dan analitik produktivitas dengan kontrol akses berbasis peran (RBAC).",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    repoUrl: "https://github.com/IkbalMiftahudin-Dev",
    demoUrl: "https://vercel.com",
  },
  {
    index: "02",
    title: "Sistem Informasi Akademik Terpadu",
    repoPath: "IkbalMiftahudin-Dev/siakad-portal",
    language: "PHP / Laravel",
    date: "Sep 2026",
    category: "Backend & Sistem",
    description:
      "Sistem informasi pengelolaan penjadwalan, penilaian, dan administrasi akademik berbasis web dengan alur persetujuan multi-level.",
    stack: ["Laravel", "PHP", "MySQL", "Blade"],
    repoUrl: "https://github.com/IkbalMiftahudin-Dev",
    demoUrl: "https://vercel.com",
  },
  {
    index: "03",
    title: "Dasbor Analitik Keuangan UMKM",
    repoPath: "IkbalMiftahudin-Dev/kas-ledger",
    language: "TypeScript",
    date: "Jul 2026",
    category: "Full-Stack",
    description:
      "Aplikasi pencatatan arus kas, utang-piutang, dan proyeksi laba rugi untuk pelaku usaha kecil dengan ekspor laporan otomatis ke PDF & CSV.",
    stack: ["Next.js", "TypeScript", "Prisma", "Recharts"],
    repoUrl: "https://github.com/IkbalMiftahudin-Dev",
    demoUrl: "https://vercel.com",
  },
  {
    index: "04",
    title: "Editorial Design System & UI Kit",
    repoPath: "IkbalMiftahudin-Dev/atelier-ui",
    language: "TypeScript",
    date: "Mei 2026",
    category: "Frontend & UI",
    description:
      "Kumpulan komponen antarmuka modular dan dapat diakses penuh (WCAG AA) dengan dukungan mode terang/gelap serta transisi Motion.",
    stack: ["React", "Tailwind CSS", "Motion", "Storybook"],
    repoUrl: "https://github.com/IkbalMiftahudin-Dev",
    demoUrl: "https://vercel.com",
  },
  {
    index: "05",
    title: "Layanan REST API Gateway & Auth",
    repoPath: "IkbalMiftahudin-Dev/core-auth-service",
    language: "TypeScript",
    date: "Mar 2026",
    category: "Backend & Sistem",
    description:
      "Layanan autentikasi terpusat berbasis JWT refresh token rotation, rate limiting, dan audit log aktivitas pengguna untuk arsitektur mikroservis.",
    stack: ["Node.js", "TypeScript", "Redis", "PostgreSQL"],
    privateLabel: "Privat · Proyek Klien",
  },
  {
    index: "06",
    title: "Web Portofolio Editorial",
    repoPath: "IkbalMiftahudin-Dev/portofolio",
    language: "TypeScript",
    date: "Des 2026",
    category: "Frontend & UI",
    description:
      "Website portofolio pribadi berbasis Next.js App Router dengan tema Burnished Bronze, optimasi SEO penuh, dan arsitektur konten modular.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    repoUrl: "https://github.com/IkbalMiftahudin-Dev",
    demoUrl: "https://vercel.com",
  },
];
