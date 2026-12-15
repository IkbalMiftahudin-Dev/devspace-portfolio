import type {
  EducationItem,
  ExperienceItem,
  OrganizationArchive,
  TechStackGroup,
} from "@/types/portfolio";

// TODO: Ganti pengalaman, pendidikan, dan daftar organisasi dengan riwayat asli kamu.
export const primaryExperience: ExperienceItem[] = [
  {
    role: "Full-Stack Web Developer (Magang)",
    organization: "PT Dwi Purwa Teknologi",
    logo: "/images/logos/dwi-purwa-teknologi.png",
    period: "Magang Industri",
    location: "Bandung, ID",
    summary:
      "Mengembangkan aplikasi-aplikasi instansi pemerintahan berskala nasional di PT Dwi Purwa Teknologi menggunakan Laravel, PHP, Vue.js, PostgreSQL, GeoMap, dan FileZilla — termasuk portal resmi DKPP RI (Dewan Kehormatan Penyelenggara Pemilu) serta sistem presensi & kepegawaian SIKADIR (hadirKLH) untuk Kementerian Lingkungan Hidup / Badan Pengendalian Lingkungan Hidup.",
    techStack: ["Laravel", "PHP", "Vue.js", "GeoMap", "PostgreSQL", "FileZilla"],
    links: [
      { label: "Portal DKPP RI", href: "https://dkpp.go.id/" },
      {
        label: "SIKADIR (hadirKLH) — Play Store",
        href: "https://play.google.com/store/apps/details?id=com.sikadir_mobile&hl=id",
      },
    ],
    details: [
      {
        topic: "Portal Resmi DKPP RI — Dewan Kehormatan Penyelenggara Pemilu",
        bullets: [
          "Mengembangkan dan memelihara portal layanan informasi publik resmi DKPP RI (dkpp.go.id) berbasis Laravel, PHP, Vue.js, dan PostgreSQL untuk layanan Pengaduan, Jadwal Sidang, Risalah Pemeriksaan, Putusan, JDIH, dan PPID.",
          "Menjaga kestabilan fitur portal, struktur data relasional, serta proses sinkronisasi aset dan deployment server menggunakan FileZilla.",
        ],
      },
      {
        topic: "SIKADIR (hadirKLH) — Kementerian Lingkungan Hidup / BPLH",
        bullets: [
          "Berkontribusi dalam pengembangan SIKADIR (Sistem Rekam Kehadiran / hadirKLH), aplikasi presensi dan kepegawaian untuk ASN/pegawai di lingkungan Kementerian Lingkungan Hidup / Badan Pengendalian Lingkungan Hidup (tersedia di Google Play Store).",
          "Mengimplementasikan fitur pemetaan dan validasi lokasi kehadiran berbasis GeoMap serta integrasi backend Laravel, PHP, Vue.js, dan PostgreSQL untuk pengelolaan data presensi dan kepegawaian.",
        ],
      },
      {
        topic: "Stack Industri & Deployment Proyek Pemerintahan",
        bullets: [
          "Membangun arsitektur backend Laravel & PHP dengan basis data PostgreSQL serta antarmuka interaktif menggunakan Vue.js.",
          "Mengelola unggah aset, konfigurasi server, dan pemeliharaan rilis produksi melalui FileZilla bersama tim engineering.",
        ],
      },
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    institution: "Universitas Pendidikan Indonesia",
    logo: "/images/logos/upi.svg",
    degree: "S1 Rekayasa Perangkat Lunak",
    period: "2024 — Sekarang",
    gpa: "IPK: 3.75 / 4.00",
  },
  {
    institution: "SMK Assalaam Bandung",
    logo: "/images/logos/smk-assalaam.png",
    degree: "Rekayasa Perangkat Lunak",
    period: "2021 — 2024",
    gpa: "IPK: 92.3",
  },
];

export const techStackGroups: TechStackGroup[] = [
  {
    category: "Bahasa Pemrograman",
    items: ["TypeScript", "JavaScript", "PHP", "Java", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Web & Framework",
    items: ["Next.js", "React", "Vue.js", "Laravel", "Tailwind CSS", "Motion", "GeoMap"],
  },
  {
    category: "Basis Data & Infrastruktur",
    items: ["PostgreSQL", "MySQL", "Prisma", "Vercel", "FileZilla", "REST API"],
  },
  {
    category: "Arsitektur & Perkakas",
    items: ["Git & GitHub", "Postman", "Figma", "Clean Code", "SEO Teknis", "Linux CLI"],
  },
];

export const organizationArchives: OrganizationArchive[] = [
  {
    name: "HIMARPL UPI",
    subtitle: "Himpunan Mahasiswa Rekayasa Perangkat Lunak — Universitas Pendidikan Indonesia",
    logo: "/images/logos/upi.svg",
    roles: [
      {
        level: "PENGHARGAAN",
        title: "Best Advokasi HIMARPL (Staf Departemen Advokasi Terbaik Setengah Periode 2025)",
        period: "14 Agu 2025 · No. T-044/C1/H.RPL/2025",
        bullets: [
          "Dinobatkan sebagai Staf Departemen Advokasi Terbaik Setengah Periode HIMARPL 2025 (Kabinet Devoria) atas dedikasi dan kinerja dalam mengawal aspirasi mahasiswa.",
        ],
        images: [
          {
            src: "/images/experience/best-advokasi-himarpl.jpg",
            caption: "Sertifikat Staf Departemen Advokasi Terbaik HIMARPL 2025",
          },
        ],
      },
      {
        level: "STAF",
        title: "Staff Advokasi HIMARPL",
        period: "2025",
        bullets: [
          "Menjembatani komunikasi dan aspirasi mahasiswa Rekayasa Perangkat Lunak terkait akademik, fasilitas, dan kesejahteraan mahasiswa.",
          "Mengelola alur pengaduan serta penyampaian informasi resmi dari himpunan dan program studi.",
        ],
      },
      {
        level: "KETUA PELAKSANA",
        title: "Ketua Pelaksana Arak-Arakan Gelombang 3",
        period: "2025",
        bullets: [
          "Memimpin perencanaan, koordinasi lintas divisi, dan eksekusi penuh kegiatan Arak-Arakan Wisuda Gelombang 3 HIMARPL UPI.",
        ],
      },
      {
        level: "PANITIA",
        title: "Staff Arak-Arakan Gelombang 2",
        period: "2025",
        bullets: [
          "Berperan aktif dalam persiapan teknis dan pelaksanaan lapangan kegiatan Arak-Arakan Wisuda Gelombang 2.",
        ],
      },
      {
        level: "PANITIA",
        title: "Staff Humas Makrab (Malam Keakraban)",
        period: "2025",
        bullets: [
          "Mengelola komunikasi eksternal, publikasi informasi peserta, serta koordinasi antar angkatan pada kegiatan Makrab HIMARPL.",
        ],
      },
      {
        level: "PANITIA",
        title: "Staff Logistik Dies Natalis",
        period: "2025",
        bullets: [
          "Menangani pengadaan, inventarisasi, dan distribusi perlengkapan operasional untuk kelancaran acara Dies Natalis HIMARPL.",
        ],
      },
      {
        level: "PANITIA",
        title: "Staff Pameran Dies Natalis",
        period: "2025",
        bullets: [
          "Mengkoordinasikan teknis pameran karya mahasiswa dan alur kunjungan booth selama rangkaian Dies Natalis.",
        ],
      },
      {
        level: "PANITIA",
        title: "Staff Medis Mabim (Masa Bimbingan)",
        period: "2025",
        bullets: [
          "Bertanggung jawab atas kesiapsiagaan pertolongan pertama dan pemantauan kesehatan peserta selama kegiatan Masa Bimbingan mahasiswa baru.",
        ],
      },
    ],
  },
  {
    name: "Penghargaan Universitas Pendidikan Indonesia",
    subtitle: "Prestasi Akademik — Program Studi Rekayasa Perangkat Lunak",
    logo: "/images/logos/upi.svg",
    roles: [
      {
        level: "PRESTASI",
        title: "Best Pemrograman Web",
        period: "2025",
        bullets: [
          "Meraih penghargaan Best Pemrograman Web atas kualitas implementasi aplikasi web, fungsionalitas sistem, serta desain antarmuka pada proyek mata kuliah Pemrograman Web.",
        ],
        images: [
          {
            src: "/images/experience/best-pemrograman-web-upi.jpg",
            caption: "Dokumentasi Penghargaan Best Pemrograman Web UPI",
          },
        ],
      },
    ],
  },
  {
    name: "SMK Assalaam Bandung",
    subtitle: "Kepemimpinan OSIS, Prestasi SNBP & Kepanitiaan Sekolah",
    logo: "/images/logos/smk-assalaam.png",
    roles: [
      {
        level: "PENGHARGAAN",
        title: "Ketua OSIS Terbaik SMK Assalaam Bandung",
        period: "22 Mei 2024",
        bullets: [
          "Menerima Sertifikat Penghargaan sebagai Ketua OSIS Terbaik SMK Assalaam Bandung atas kepemimpinan dan kontribusi organisasi selama masa jabatan.",
        ],
        images: [
          {
            src: "/images/experience/ketua-osis-terbaik.jpg",
            caption: "Sertifikat Penghargaan Ketua OSIS Terbaik SMK Assalaam Bandung",
          },
        ],
      },
      {
        level: "PRESTASI",
        title: "SNBP Terbaik SMK Assalaam Bandung",
        period: "22 Mei 2024 · Angkatan 2024",
        bullets: [
          "Dinobatkan sebagai Peraih SNBP Terbaik SMK Assalaam Bandung pada Pelepasan Siswa-Siswi Angkatan 2024 dan lolos masuk Universitas Pendidikan Indonesia melalui jalur prestasi.",
        ],
        images: [
          {
            src: "/images/experience/snbp-terbaik-sertifikat.jpg",
            caption: "Sertifikat Penghargaan Peraih SNBP Terbaik SMK Assalaam Bandung",
          },
          {
            src: "/images/experience/snbp-terbaik-dokumentasi.jpg",
            caption: "Dokumentasi Pelepasan Siswa — SNBP Terbaik SMK Assalaam Bandung",
          },
        ],
      },
      {
        level: "PANITIA",
        title: "Staff PPDB SMK Assalaam Bandung",
        period: "2023 — 2024",
        bullets: [
          "Membantu proses pelayanan informasi, pendampingan calon peserta didik baru, dan administrasi Penerimaan Peserta Didik Baru (PPDB) SMK Assalaam Bandung.",
        ],
      },
    ],
  },
];
