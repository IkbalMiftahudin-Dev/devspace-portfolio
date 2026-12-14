"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Calendar, ChevronDown, MapPin } from "lucide-react";
import { organizationArchives, primaryExperience } from "@/data/experience";

export function ExperienceArchiveClient() {
  const [openKey, setOpenKey] = useState<string | null>("0-0");

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[var(--canvas)] text-[var(--ink)]">
      <div className="max-w-[1100px] mx-auto px-[var(--gutter)]">
        <Link
          href="/#about"
          className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Portofolio</span>
        </Link>

        <header className="mt-8 pb-10 border-b border-[var(--line)]">
          <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            Arsip Pengalaman
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Rekam Jejak Teknis &amp; Kepemimpinan Organisasi.
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Rincian lengkap pengalaman pengembangan perangkat lunak, proyek
            independen, serta kontribusi di organisasi dan komunitas kampus.
          </p>
        </header>

        {/* 01 / Technical Track */}
        <section className="mt-12" aria-labelledby="exp-primary-title">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2
              id="exp-primary-title"
              className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
            >
              01 / Pengalaman Teknis Utama
            </h2>
            <span className="px-2.5 py-1 rounded-[var(--r-pill)] bg-[var(--accent-soft)] font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]">
              Jalur Utama
            </span>
          </div>

          <div className="space-y-6">
            {primaryExperience.map((exp) => (
              <article
                key={exp.role}
                className="rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {exp.logo && (
                      <div className="relative h-12 w-28 flex-shrink-0 rounded-[var(--r-pill)] bg-white border border-[var(--line)] overflow-hidden">
                        <Image
                          src={exp.logo}
                          alt={`Logo ${exp.organization}`}
                          fill
                          sizes="112px"
                          className="object-contain p-1.5"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                        {exp.role}
                      </h3>
                      <p className="text-base font-medium text-[var(--accent)] mt-1">
                        {exp.organization}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 font-mono-label text-xs text-[var(--muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[var(--line)] space-y-6">
                  {exp.details.map((detail) => (
                    <div key={detail.topic}>
                      <h4 className="font-display text-base font-semibold text-[var(--ink)]">
                        {detail.topic}
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {detail.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-[var(--ink-2)] leading-relaxed"
                          >
                            <span
                              className="text-[var(--accent)] select-none"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 02 / Organizational Archive */}
        <section className="mt-16" aria-labelledby="exp-org-title">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2
              id="exp-org-title"
              className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
            >
              02 / Arsip Organisasi &amp; Komunitas
            </h2>
            <span className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
              Klik peran untuk melihat detail
            </span>
          </div>

          <div className="space-y-6">
            {organizationArchives.map((org, orgIdx) => (
              <div
                key={org.name}
                className="rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] overflow-hidden"
              >
                <div className="p-6 border-b border-[var(--line)] bg-[var(--canvas-2)]/50">
                  <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                    {org.name}
                  </h3>
                  <p className="text-sm text-[var(--muted)] mt-0.5">
                    {org.subtitle}
                  </p>
                </div>

                <div className="divide-y divide-[var(--line)]">
                  {org.roles.map((role, roleIdx) => {
                    const key = `${orgIdx}-${roleIdx}`;
                    const isOpen = openKey === key;

                    return (
                      <div key={key} className="p-5 sm:p-6">
                        <button
                          type="button"
                          onClick={() => setOpenKey(isOpen ? null : key)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2 py-0.5 rounded-[var(--r-pill)] bg-[var(--accent-soft)] font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--accent)] font-semibold">
                                {role.level}
                              </span>
                              <span className="font-mono-label text-xs text-[var(--muted)]">
                                {role.period}
                              </span>
                            </div>
                            <h4 className="mt-2 font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                              {role.title}
                            </h4>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 flex-shrink-0 text-[var(--muted)] transition-transform duration-300 ${
                              isOpen ? "rotate-180 text-[var(--accent)]" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.28,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <ul className="mt-4 pt-4 border-t border-[var(--line)] space-y-2">
                                {role.bullets.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-start gap-2.5 text-sm text-[var(--ink-2)] leading-relaxed"
                                  >
                                    <span
                                      className="text-[var(--accent)] select-none"
                                      aria-hidden="true"
                                    >
                                      —
                                    </span>
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
