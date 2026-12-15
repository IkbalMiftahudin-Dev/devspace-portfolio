"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

const TICKER_ITEMS = Array.from(
  { length: 8 },
  () => "Mari berdiskusi · Mari membangun ·"
);

export function GlyphPortalSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.15, 0.7], [0.9, 1.08]);
  const opacity = useTransform(scrollYProgress, [0.08, 0.35, 0.85], [0.4, 1, 0.75]);

  return (
    <section
      id="glyph-portal"
      ref={containerRef}
      aria-label="Transisi menuju kontak"
      className="relative bg-[var(--canvas-2)] py-24 sm:py-36 overflow-hidden"
    >
      {/* Top Running Ticker */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-[var(--line)] py-3 mb-16 sm:mb-20"
      >
        <div className="animate-ticker gap-6 font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          {TICKER_ITEMS.concat(TICKER_ITEMS).map((text, idx) => (
            <span key={idx} className="whitespace-nowrap px-3">
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll-Zoom Center Statement */}
      <motion.div
        style={{ scale, opacity }}
        className="max-w-[1000px] mx-auto px-[var(--gutter)] text-center flex flex-col items-center"
      >
        <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
          Babak Berikutnya
        </span>

        <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--ink)] leading-[1.06]">
          Setiap sistem yang tangguh dimulai dari satu percakapan.
        </h2>

        <p className="mt-5 font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
          Gulir ke bawah atau langsung lompat ke kontak
        </p>

        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-[var(--r-pill)] bg-[var(--ink)] text-[var(--canvas)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] font-mono-label text-xs uppercase tracking-[0.1em] transition-colors"
        >
          <span>Menuju Kontak</span>
          <ArrowDown className="w-4 h-4" />
        </a>
      </motion.div>
    </section>
  );
}
