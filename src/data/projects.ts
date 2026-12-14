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
    repoPath: "IkbalMiftahudin-Dev/fairpay-vibe",
    language: "TypeScript",
    date: "2026",
    category: "Full-Stack",
    description:
      "Aplikasi web interaktif untuk audit kesetaraan kompensasi menggunakan uji asumsi statistik (normalitas, homogenitas, linearitas), unggah dataset CSV/Excel, dan simulasi penyesuaian gaji real-time.",
    stack: ["Next.js", "TypeScript", "Statistical Audit", "Vercel"],
    image: "/images/projects/fairpay.jpg",
    repoUrl: "https://github.com/IkbalMiftahudin-Dev/fairpay-vibe",
    demoUrl: "https://fairpay-lab.vercel.app/",
  },
  {
    index: "03",
    title: "SINERGO — Modul Magang & MBKM",
    repoPath: "IkbalMiftahudin-Dev/Sinergo-Modul-Magang",
    language: "TypeScript",
    date: "2026",
    category: "Full-Stack",
    description:
      "Portal sistem informasi terpadu Program Studi Rekayasa Perangkat Lunak UPI Kampus Cibiru (SACIBIRU) untuk pengelolaan Magang & MBKM, notulensi rapat, dan pemantauan kinerja prodi dalam satu akun.",
    stack: ["Next.js", "TypeScript", "SSO / Auth", "Academic System"],
    image: "/images/projects/sinergo-magang.png",
    repoUrl: "https://github.com/IkbalMiftahudin-Dev/Sinergo-Modul-Magang",
    demoUrl: "https://sinergo-modul-magang.vercel.app/",
  },
  {
    index: "04",
    title: "Kontrakan Momoy Setiawati (3D Web)",
    repoPath: "IkbalMiftahudin-Dev/Kost-Kostan",
    language: "TypeScript / 3D",
    date: "2026",
    category: "Frontend & UI",
    description:
      "Platform manajemen hunian dan visualisasi peta 3D interaktif dengan fitur putar/zoom 3D, inspeksi unit ruangan, pencarian penghuni, filter status kosong/terisi, serta mode tampilan malam.",
    stack: ["Next.js", "TypeScript", "Interactive 3D", "Vercel"],
    image: "/images/projects/kontrakan-momoy.jpg",
    repoUrl: "https://github.com/IkbalMiftahudin-Dev/Kost-Kostan",
    demoUrl: "https://kontrakan-teh-amoy.vercel.app/",
  },
  {
    index: "05",
    title: "Laperpoll — Smart Meal & Recipe Web App",
    repoPath: "IkbalMiftahudin-Dev/LaperPoll---Pemweb-IMK",
    language: "Web App",
    date: "2025",
    category: "Full-Stack",
    description:
      "Aplikasi web asisten memasak pintar yang menghadirkan fitur Kulkas Digital, Rekomendasi Resep, Rencana Menu harian berbasis target kalori, Nota Belanja otomatis, Detail Resep, dan Timer Masak.",
    stack: ["Web App", "Full-Stack", "Meal Planner", "Responsive Web"],
    image: "/images/projects/laperpoll.jpg",
    repoUrl: "https://github.com/IkbalMiftahudin-Dev/LaperPoll---Pemweb-IMK",
  },
];
