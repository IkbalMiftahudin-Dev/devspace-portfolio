import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

export const projectCategories: ProjectCategory[] = [
  "Semua",
  "Full-Stack",
  "Frontend & UI",
  "Backend & Sistem",
];

export const projectsData: ProjectItem[] = [
  {
    index: "01",
    title: "Portal Resmi DKPP RI",
    repoPath: "dkpp.go.id",
    language: "Web Platform",
    date: "2026",
    category: "Backend & Sistem",
    description:
      "Portal layanan informasi resmi Dewan Kehormatan Penyelenggara Pemilu Republik Indonesia yang menyajikan layanan Pengaduan, Jadwal Sidang, Risalah Pemeriksaan, Putusan, JDIH, dan PPID.",
    stack: ["Web Portal", "Government System", "Informasi Publik"],
    image: "/images/projects/dkpp.jpg",
    demoUrl: "https://dkpp.go.id/",
  },
  {
    index: "02",
    title: "FairPay — HR Equity Auditor",
    repoPath: "fairpay-lab.vercel.app",
    language: "TypeScript",
    date: "2026",
    category: "Full-Stack",
    description:
      "Aplikasi web interaktif untuk audit kesetaraan kompensasi menggunakan uji asumsi statistik (normalitas, homogenitas, linearitas), unggah dataset CSV/Excel, dan simulasi penyesuaian gaji real-time.",
    stack: ["Next.js", "TypeScript", "Statistical Audit", "Vercel"],
    image: "/images/projects/fairpay.jpg",
    demoUrl: "https://fairpay-lab.vercel.app/",
  },
  {
    index: "03",
    title: "SINERGO — Modul Magang & MBKM",
    repoPath: "sinergo-modul-magang.vercel.app",
    language: "TypeScript",
    date: "2026",
    category: "Full-Stack",
    description:
      "Portal sistem informasi terpadu Program Studi Rekayasa Perangkat Lunak UPI Kampus Cibiru (SACIBIRU) untuk pengelolaan Magang & MBKM, notulensi rapat, dan pemantauan kinerja prodi dalam satu akun.",
    stack: ["Next.js", "TypeScript", "SSO / Auth", "Academic System"],
    image: "/images/projects/sinergo-magang.png",
    demoUrl: "https://sinergo-modul-magang.vercel.app/",
  },
  {
    index: "04",
    title: "Kontrakan Momoy Setiawati (3D Web)",
    repoPath: "kontrakan-teh-amoy.vercel.app",
    language: "TypeScript / 3D",
    date: "2026",
    category: "Frontend & UI",
    description:
      "Platform manajemen hunian dan visualisasi peta 3D interaktif dengan fitur putar/zoom 3D, inspeksi unit ruangan, pencarian penghuni, filter status kosong/terisi, serta mode tampilan malam.",
    stack: ["Next.js", "TypeScript", "Interactive 3D", "Vercel"],
    image: "/images/projects/kontrakan-momoy.jpg",
    demoUrl: "https://kontrakan-teh-amoy.vercel.app/",
  },
  {
    index: "05",
    title: "Laperpoll — Smart Meal & Recipe App",
    repoPath: "UI/UX & Mobile Prototype",
    language: "UI/UX · Mobile",
    date: "2025",
    category: "Frontend & UI",
    description:
      "Perancangan aplikasi asisten memasak pintar yang mencakup fitur Kulkas Digital, Rekomendasi Resep, Rencana Menu harian berbasis target kalori, Nota Belanja otomatis, Detail Resep, dan Timer Masak.",
    stack: ["Figma", "UI/UX Design", "Mobile Prototype", "Design Thinking"],
    image: "/images/projects/laperpoll.jpg",
    privateLabel: "Studi Kasus · UI/UX",
  },
];
