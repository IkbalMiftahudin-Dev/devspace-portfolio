import type { FocusPhilosophy, FocusPillar } from "@/types/portfolio";

export const focusPillars: FocusPillar[] = [
  {
    index: "01",
    title: "Rekayasa Aplikasi Full-Stack",
    description:
      "Merancang dan membangun aplikasi web yang maintainable, cepat, dan terstruktur menggunakan TypeScript, Next.js, Laravel, serta basis data relasional.",
    capabilities: [
      "TypeScript & Next.js App Router",
      "Laravel / PHP & RESTful API",
      "PostgreSQL & MySQL Schema Design",
      "Integrasi Autentikasi & Otorisasi",
    ],
  },
  {
    index: "02",
    title: "Antarmuka Presisi & Interaktif",
    description:
      "Menerjemahkan kebutuhan pengguna menjadi desain antarmuka responsif dengan tipografi editorial, mikro-interaksi halus, dan aksesibilitas tinggi.",
    capabilities: [
      "Tailwind CSS & Design System",
      "Animasi Interaktif dengan Motion",
      "Desain Responsif & Mobile-First",
      "Prototyping UI/UX di Figma",
    ],
  },
  {
    index: "03",
    title: "Arsitektur Sistem & Deployment",
    description:
      "Menjaga kualitas kode, performa halaman, optimasi SEO teknis, hingga otomasi CI/CD agar aplikasi siap digunakan di lingkungan produksi.",
    capabilities: [
      "Clean Architecture & Modular Code",
      "Optimasi Core Web Vitals & SEO",
      "Git Workflow & Code Review",
      "CI/CD Deployment di Vercel & Cloud",
    ],
  },
];

export const focusPhilosophy: FocusPhilosophy = {
  label: "Prinsip Rekayasa",
  statement:
    "Setiap produk digital harus dibangun dengan keseimbangan antara kejelasan arsitektur, kecepatan akses, dan kenyamanan visual — bukan sekadar berjalan, tetapi siap berkembang dalam jangka panjang.",
  principles: [
    {
      index: "01",
      text: "Validasi data ketat di sisi server & struktur kode type-safe",
    },
    {
      index: "02",
      text: "Performa ringan, SEO terukur, dan aksesibilitas lintas perangkat",
    },
    {
      index: "03",
      text: "Dokumentasi rapi serta alur rilis terotomasi melalui GitHub & Vercel",
    },
  ],
};
