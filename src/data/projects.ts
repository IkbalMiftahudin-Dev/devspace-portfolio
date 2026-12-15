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
  {
    index: "06",
    title: "BALAI Hologram AI — Chrome Extension",
    repoPath: "IkbalMiftahudin-Dev/EXTENTION-CHROME-BALAI-HOLOGRAM-AI",
    language: "TypeScript / AI",
    date: "2026",
    category: "Full-Stack",
    description:
      "Asisten AI holografik 3D (.VRM & mode Piramida) berbasis web dan Ekstensi Chrome dengan perintah suara/teks, manajemen jadwal & tugas harian, log percakapan, serta dukungan integrasi Gemini API.",
    stack: ["Next.js", "3D Hologram", "Chrome Extension", "Gemini AI"],
    image: "/images/projects/balai-hologram-ai.jpg",
    repoUrl:
      "https://github.com/IkbalMiftahudin-Dev/EXTENTION-CHROME-BALAI-HOLOGRAM-AI",
    demoUrl: "https://extention-chrome-balai.vercel.app/",
  },
  {
    index: "07",
    title: "KaryawanAI — Personal Smart Assistant",
    repoPath: "IkbalMiftahudin-Dev/Karyawan-Assistent-Intelegent",
    language: "TypeScript / AI",
    date: "2026",
    category: "Full-Stack",
    description:
      "Dashboard produktivitas dan penjadwalan cerdas berbasis AI dengan fitur AI Daily Briefing, AI Assistant Chat, Knowledge Base SOP & catatan, pelacakan prioritas, serta analisis jam kosong kerja.",
    stack: ["Next.js", "TypeScript", "AI Assistant", "Vercel"],
    image: "/images/projects/karyawan-ai.jpg",
    repoUrl:
      "https://github.com/IkbalMiftahudin-Dev/Karyawan-Assistent-Intelegent",
    demoUrl: "https://karyawan-assistent-intelegent-lake.vercel.app/",
  },
  {
    index: "08",
    title: "DisputeShield — SinerGo Champs",
    repoPath: "IkbalMiftahudin-Dev/DisputeShield-SinerGo-Champs",
    language: "TypeScript / Agentic AI",
    date: "2026",
    category: "Full-Stack",
    description:
      "Platform Agentic AI perlindungan return fraud untuk merchant e-commerce dengan Arbiter Console, verifikasi bukti visual AI Vision (Beyond Text), 5 Tool Calling, Live Trace, dan Human-in-the-Loop (HITL) Gate.",
    stack: ["Next.js", "Agentic AI", "HITL Gate", "Fraud Scoring"],
    image: "/images/projects/disputeshield.jpg",
    repoUrl:
      "https://github.com/IkbalMiftahudin-Dev/DisputeShield-SinerGo-Champs",
  },
  {
    index: "09",
    title: "Bee Bold Soccer School Bandung",
    repoPath: "IkbalMiftahudin-Dev/BEE-BOLD-SS-BANDUNG",
    language: "Laravel / PHP",
    date: "2026",
    category: "Backend & Sistem",
    description:
      "Platform web resmi sekolah sepak bola Bee Bold Soccer School Bandung untuk profil akademi, informasi program pembinaan usia muda, berita, jadwal latihan, galeri, serta pendaftaran siswa baru.",
    stack: ["Laravel", "Blade", "PHP", "MySQL"],
    image: "/images/projects/bee-bold-ss.jpg",
    repoUrl: "https://github.com/IkbalMiftahudin-Dev/BEE-BOLD-SS-BANDUNG",
  },
];
