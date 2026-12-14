"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownRight, Mail } from "lucide-react";
import { profileData } from "@/data/profile";

function EditorialWaveLines() {
  const paths = Array.from({ length: 14 }, (_, i) => {
    const offset = i * 9;
    return `M -60 ${150 + offset * 0.7} C 280 ${40 + offset * 1.1}, 580 ${290 - offset * 0.8}, 920 ${130 + offset * 0.9} C 1180 ${20 + offset * 0.6}, 1360 ${240 - offset * 0.4}, 1520 ${100 + offset * 0.8}`;
  });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 380"
      preserveAspectRatio="none"
      className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[260px] sm:h-[340px] md:h-[420px] z-0 opacity-45 dark:opacity-55"
    >
      {paths.map((d, idx) => (
        <path
          key={idx}
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={idx % 3 === 0 ? "1.1" : "0.7"}
          strokeOpacity={0.18 + (idx % 5) * 0.08}
        />
      ))}
    </svg>
  );
}

export function HeroSection() {
  const letters = profileData.displayName.split("");
  const displayClasses =
    "whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.04em] leading-none text-[clamp(1.9rem,7.2vw,6.8rem)] flex flex-nowrap justify-center";

  return (
    <section id="home" aria-labelledby="home-title" className="hero-studio">
      {/* Top Meta Bar */}
      <div className="relative z-30 max-w-[1320px] w-full mx-auto flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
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

      {/* Center Layered Editorial Stage: Waves (z-0) -> Solid Name (z-10) -> Portrait (z-20) -> Stroke Name (z-30) */}
      <div className="relative flex-1 w-full flex flex-col items-center justify-center py-4 sm:py-6">
        <EditorialWaveLines />

        <div className="relative max-w-[1320px] w-full mx-auto flex flex-col items-center justify-center">
          <div className="relative w-full min-h-[320px] sm:min-h-[420px] md:min-h-[490px] flex items-end justify-center">
            {/* Layer 1 (Behind Portrait): Solid Bold Display Name */}
            <h1
              id="home-title"
              className={`absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-10 text-[var(--studio-ink)] ${displayClasses}`}
            >
              {letters.map((char, i) => (
                <motion.span
                  key={`fill-${char}-${i}`}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.03 * i,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === " " ? "w-[0.26em]" : "inline-block"}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </h1>

            {/* Layer 2 (Middle): Cutout Portrait overlapping the text */}
            {profileData.profileImage && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 0.2,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-20 w-[240px] sm:w-[320px] md:w-[380px] aspect-[3/4] pointer-events-none select-none"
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
                  sizes="(max-width: 640px) 240px, (max-width: 768px) 320px, 380px"
                  className="object-contain object-bottom drop-shadow-[0_24px_38px_rgba(0,0,0,0.34)]"
                />
              </motion.div>
            )}

            {/* Layer 3 (In Front of Portrait): Subtle Bronze Stroke Outline */}
            <p
              aria-hidden="true"
              className={`pointer-events-none select-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-30 text-transparent [-webkit-text-stroke:1.25px_var(--studio-stroke)] ${displayClasses}`}
            >
              {letters.map((char, i) => (
                <span
                  key={`stroke-${char}-${i}`}
                  className={char === " " ? "w-[0.26em]" : "inline-block"}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </p>
          </div>

          {/* Role Split Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="relative z-30 mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-3 font-mono-label text-xs sm:text-sm uppercase tracking-[0.16em]"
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
        className="relative z-30 max-w-[1320px] w-full mx-auto pt-6 border-t border-[var(--line)] flex flex-col md:flex-row md:items-end justify-between gap-6"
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
