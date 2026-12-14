import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { Header } from "@/components/layout/Header";
import { profileData } from "@/data/profile";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profileData.siteUrl),
  title: {
    default: `${profileData.fullName} — Portofolio Software Engineering & Full-Stack Web`,
    template: `%s | ${profileData.fullName}`,
  },
  description: profileData.tagline,
  keywords: [
    profileData.fullName,
    "Portofolio",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Web Developer Indonesia",
  ],
  authors: [{ name: profileData.fullName, url: profileData.githubUrl }],
  creator: profileData.fullName,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: profileData.siteUrl,
    siteName: `Portofolio ${profileData.fullName}`,
    title: `${profileData.fullName} — ${profileData.heroRolePrimary}`,
    description: profileData.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.fullName} — ${profileData.heroRolePrimary}`,
    description: profileData.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col relative [overflow-x:clip] antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[var(--ink)] focus:text-[var(--canvas)] focus:text-xs focus:font-mono-label"
          >
            Lewati ke konten utama
          </a>
          <Header />
          <main id="main" className="flex-grow w-full relative">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
