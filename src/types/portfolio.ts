export interface NavItem {
  index: string;
  label: string;
  href: string;
}

export interface ProfileData {
  fullName: string;
  displayName: string;
  shortRole: string;
  heroRolePrimary: string;
  heroRoleSecondary: string;
  locationLabel: string;
  city: string;
  country: string;
  timezone: string;
  tagline: string;
  availabilityText: string;
  contactHeadline: string;
  contactSubheadline: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  githubUrl: string;
  githubDisplay: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  cvUrl: string;
  cvUrlEn?: string;
  profileImage?: string;
  siteUrl: string;
}

export interface FocusPillar {
  index: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface FocusPhilosophy {
  label: string;
  statement: string;
  principles: { index: string; text: string }[];
}

export type ProjectCategory =
  | "Semua"
  | "Full-Stack"
  | "Frontend & UI"
  | "Backend & Sistem";

export interface ProjectItem {
  index: string;
  title: string;
  repoPath: string;
  language: string;
  date: string;
  category: Exclude<ProjectCategory, "Semua">;
  description: string;
  stack: string[];
  image?: string;
  repoUrl?: string;
  demoUrl?: string;
  privateLabel?: string;
}

export interface ExperienceDetail {
  topic: string;
  bullets: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  logo?: string;
  period: string;
  location: string;
  summary: string;
  techStack?: string[];
  links?: { label: string; href: string }[];
  details: ExperienceDetail[];
}

export interface EducationItem {
  institution: string;
  logo?: string;
  degree: string;
  period: string;
  gpa?: string;
}

export interface OrganizationRole {
  level: string;
  title: string;
  period: string;
  bullets: string[];
  images?: { src: string; caption: string }[];
}

export interface OrganizationArchive {
  name: string;
  subtitle: string;
  logo?: string;
  roles: OrganizationRole[];
}

export interface TechStackGroup {
  category: string;
  items: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  credentialId?: string;
  image: string;
  pdfUrl?: string;
  featured?: boolean;
}
