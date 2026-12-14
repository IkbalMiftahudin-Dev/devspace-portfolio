"use client";

import { motion } from "motion/react";
import { focusPhilosophy, focusPillars } from "@/data/focus";

export function FocusSection() {
  return (
    <section
      id="focus"
      aria-labelledby="focus-title"
      className="ed-island mt-4 md:mt-6 py-16 md:py-24 relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-[var(--gutter)]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--island-accent)]">
            01 / Fokus Keahlian
          </p>
          <h2
            id="focus-title"
            className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--island-ink)] leading-[1.08]"
          >
            Merekayasa sistem web dengan presisi dan kedisiplinan arsitektur.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--island-muted)] leading-relaxed">
            Menggabungkan eksekusi produk full-stack, perancangan antarmuka yang
            halus, dan praktik deployment modern di setiap proyek.
          </p>
        </motion.div>

        {/* 3 Pillars Grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusPillars.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="rounded-[var(--r-card)] bg-[var(--island-2)] border border-[var(--island-line)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--island-accent)]/50 transition-colors"
            >
              <div>
                <span className="font-mono-label text-xs text-[var(--island-accent)] tracking-[0.12em]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[var(--island-ink)] tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[var(--island-muted)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-[var(--island-line)] space-y-2">
                {pillar.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--island-ink)]/90"
                  >
                    <span
                      className="text-[var(--island-accent)] select-none"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Highlight Philosophy Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mt-8 rounded-[var(--r-card)] border border-[var(--island-line)] bg-gradient-to-br from-[var(--island-2)] to-transparent p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-6">
            <span className="inline-block font-mono-label text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-[var(--r-pill)] bg-[var(--island-accent)]/15 text-[var(--island-accent)]">
              {focusPhilosophy.label}
            </span>
            <p className="mt-4 font-display text-lg sm:text-xl text-[var(--island-ink)] leading-snug">
              {focusPhilosophy.statement}
            </p>
          </div>

          <div className="lg:col-span-6 divide-y divide-[var(--island-line)]">
            {focusPhilosophy.principles.map((p) => (
              <div
                key={p.index}
                className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4"
              >
                <span className="font-mono-label text-xs text-[var(--island-accent)] flex-shrink-0">
                  {p.index}
                </span>
                <p className="text-sm text-[var(--island-muted)] leading-relaxed">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
