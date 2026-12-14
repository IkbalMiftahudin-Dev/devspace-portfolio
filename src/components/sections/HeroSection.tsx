"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownRight, Mail } from "lucide-react";
import { profileData } from "@/data/profile";

export function HeroSection() {
  const letters = profileData.displayName.split("");

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="hero-studio"
    >
      {/* Top Meta Bar */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <span className="font-mono-label text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[var(--studio-muted)]">
          {profileData.shortRole}
        </span>
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"
            aria-hidden="true"
          />
          <span className="font-mono-label text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[var(--studio-muted)]">
            {profileData.locationLabel}
          </span>
        </div>
      </div>

      {/* Center Editorial Typography & Optional Cutout Portrait */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto flex-1 flex flex-col items-center justify-center py-6 sm:py-10">
        <div className="relative w-full flex flex-col items-center justify-center text-center">
          {/* Background Accent Stroke Layer */}
          <p
            aria-hidden="true"
            className="pointer-events-none select-none whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(1.9rem,7.1vw,6.6rem)] text-transparent [-webkit-text-stroke:1.5px_var(--studio-stroke)] opacity-55 -mb-[0.68em]"
          >
            {profileData.displayName}
          </p>

          {/* Main Animated Display Heading (Single Line, Zero Orphan Wrap) */}
          <h1
            id="home-title"
            className="relative z-10 whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[clamp(1.9rem,7.1vw,6.6rem)] text-[var(--studio-ink)] flex flex-nowrap justify-center"
          >
            {letters.map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.035 * i,
                  duration: 0.48,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={char === " " ? "w-[0.26em]" : "inline-block"}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h1>

          {/* Optional Cutout Photo Slot */}
          {profileData.profileImage && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 w-[230px] sm:w-[300px] md:w-[340px] aspect-[3/4] -mt-4 sm:-mt-8 md:-mt-10 pointer-events-none select-none"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 82%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 82%, transparent 100%)",
              }}
            >
              <Image
                src={profileData.profileImage}
                alt={`Potret ${profileData.fullName}`}
                fill
                priority
                sizes="(max-width: 640px) 230px, (max-width: 768px) 300px, 340px"
                className="object-contain object-bottom drop-shadow-[0_20px_32px_rgba(0,0,0,0.28)]"
              />
            </motion.div>
          )}

          {/* Role Split Line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 font-mono-label text-xs sm:text-sm uppercase tracking-[0.16em]"
          >
            <span className="text-[var(--studio-ink)] font-medium">
              {profileData.heroRolePrimary}
            </span>
            <span className="text-[var(--accent)]" aria-hidden="true">
              /
            </span>
            <span className="text-[var(--studio-muted)]">
              {profileData.heroRoleSecondary}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Tagline & Dual CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.55 }}
        className="relative z-10 max-w-[1320px] w-full mx-auto pt-6 border-t border-[var(--line)] flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-2)]">
          {profileData.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--r-pill)] bg-[var(--ink)] text-[var(--canvas)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] font-mono-label text-xs uppercase tracking-[0.1em] font-medium transition-colors"
          >
            <span>Lihat Proyek</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--r-pill)] border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-mono-label text-xs uppercase tracking-[0.1em] font-medium transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Hubungi Saya</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
