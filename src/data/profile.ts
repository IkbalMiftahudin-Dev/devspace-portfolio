import type { NavItem, ProfileData } from "@/types/portfolio";

// TODO: Sesuaikan seluruh data identitas, kontak, dan tautan sosial media milikmu di sini.
export const profileData: ProfileData = {
  fullName: "Ikbal Miftahudin",
  displayName: "IKBAL MIFTAHUDIN",
  shortRole: "software engineer · full-stack web",
  heroRolePrimary: "Software Engineer",
  heroRoleSecondary: "Full-Stack Web",
  locationLabel: "INDONESIA",
  city: "Bandung",
  country: "Indonesia",
  timezone: "Asia/Jakarta",
  tagline:
    "Merancang sistem web full-stack modern, antarmuka presisi, dan arsitektur backend yang terukur — dibangun dari hulu ke hilir dengan standar rekayasa yang disiplin.",
  availabilityText:
    "Terbuka untuk peluang magang, pekerjaan penuh waktu, proyek freelance web, maupun kolaborasi teknis.",
  contactHeadline: "Punya sistem atau produk web yang ingin dibangun?",
  contactSubheadline:
    "Mari diskusikan kebutuhan proyek, peluang karier, atau kolaborasi teknis — respon cepat pada jam kerja.",
  email: "ikbalmiftahudin151105@gmail.com",
  whatsappNumber: "6281234567890", // TODO: Ganti nomor WhatsApp asli (format 62...)
  whatsappDisplay: "+62 812-3456-7890",
  githubUrl: "https://github.com/IkbalMiftahudin-Dev",
  githubDisplay: "github.com/IkbalMiftahudin-Dev",
  linkedinUrl: "https://www.linkedin.com/in/ikbal-miftahudin", // TODO: Ganti URL LinkedIn asli
  linkedinDisplay: "linkedin.com/in/ikbal-miftahudin",
  cvUrl: "/documents/CV_Ikbal_Miftahudin.pdf", // TODO: Simpan file PDF CV di public/documents/
  // profileImage: "/images/profile-cutout.png", // TODO: Aktifkan setelah menaruh foto PNG cutout di public/images/
  siteUrl: "https://portofolio-ikbal.vercel.app", // TODO: Sesuaikan domain Vercel setelah deploy
};

export const navItems: NavItem[] = [
  { index: "01", label: "Beranda", href: "/#home" },
  { index: "02", label: "Fokus Keahlian", href: "/#focus" },
  { index: "03", label: "Proyek Pilihan", href: "/#work" },
  { index: "04", label: "Tentang & Stack", href: "/#about" },
  { index: "05", label: "Pengalaman", href: "/experience" },
  { index: "06", label: "Sertifikasi", href: "/#certs" },
  { index: "07", label: "Kontak", href: "/#glyph-portal" },
];
