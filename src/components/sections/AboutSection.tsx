"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, GraduationCap, Briefcase } from "lucide-react";
import {
  educationList,
  primaryExperience,
  techStackGroups,
} from "@/data/experience";

export function AboutSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-16 md:py-24 bg-[var(--canvas)] text-[var(--ink)]"
    >
      <div className="max-w-[1320px] mx-auto px-[var(--gutter)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            03 / Pengalaman &amp; Stack
          </p>
          <h2
            id="about-title"
            className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]"
          >
            Rekam jejak teknis &amp; perangkat rekayasa.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Berfokus pada pengembangan aplikasi web modern, arsitektur basis
            data yang bersih, serta pembelajaran berkelanjutan.
          </p>
        </motion.div>

        {/* Experience + Education Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Primary Technical Experience */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              <Briefcase className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Pengalaman Teknis Utama</span>
            </div>

            {primaryExperience.map((exp, idx) => {
              const isOpen = expandedIndex === idx;
              return (
                <div
                  key={exp.role}
                  className="rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      {exp.logo && (
                        <div className="relative h-12 w-24 flex-shrink-0 rounded-[var(--r-pill)] bg-white border border-[var(--line)] p-2 flex items-center justify-center">
                          <Image
                            src={exp.logo}
                            alt={`Logo ${exp.organization}`}
                            fill
                            sizes="96px"
                            className="object-contain p-1.5"
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[var(--accent)] mt-0.5">
                          {exp.organization}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-label text-xs text-[var(--muted)] whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[var(--ink-2)] leading-relaxed">
                    {exp.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => setExpandedIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>
                      {isOpen ? "Sembunyikan detail" : "Lihat detail tanggung jawab"}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-[var(--line)] space-y-4">
                          {exp.details.map((detail) => (
                            <div key={detail.topic}>
                              <h4 className="font-mono-label text-xs font-semibold text-[var(--ink)] uppercase tracking-[0.06em]">
                                {detail.topic}
                              </h4>
                              <ul className="mt-2 space-y-1.5">
                                {detail.bullets.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-start gap-2 text-sm text-[var(--ink-2)] leading-relaxed"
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
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Education + Archive Teaser */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--muted)] mb-4">
                <GraduationCap className="w-4 h-4 text-[var(--accent)]" />
                <span>Pendidikan</span>
              </div>

              <div className="space-y-4">
                {educationList.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] p-6 flex items-start gap-4"
                  >
                    {edu.logo && (
                      <div className="relative w-14 h-14 flex-shrink-0 rounded-[var(--r-pill)] bg-white border border-[var(--line)] overflow-hidden">
                        <Image
                          src={edu.logo}
                          alt={`Logo ${edu.institution}`}
                          fill
                          sizes="56px"
                          className="object-contain p-1.5"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <span className="font-mono-label text-xs text-[var(--muted)]">
                        {edu.period}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[var(--ink)]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ink-2)]">
                        {edu.degree}
                      </p>
                      {edu.gpa && (
                        <p className="mt-3 inline-block px-2.5 py-1 rounded-[var(--r-pill)] bg-[var(--accent-soft)] font-mono-label text-xs font-medium text-[var(--accent)]">
                          {edu.gpa}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Archive Teaser */}
            <div className="rounded-[var(--r-card)] bg-[var(--canvas-2)] border border-[var(--line)] p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  Arsip Organisasi &amp; Penghargaan
                </p>
                <p className="mt-2 text-sm text-[var(--ink-2)] leading-relaxed">
                  Aktif di HIMARPL UPI (Best Advokasi &amp; Ketua Pelaksana
                  Arak-Arakan), peraih Best Pemrograman Web UPI, serta Ketua
                  OSIS &amp; SNBP Terbaik SMK Assalaam Bandung.
                </p>
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--accent)] font-medium hover:underline"
              >
                <span>Buka arsip pengalaman &amp; penghargaan</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Core Technical Stack */}
        <div className="mt-14 pt-12 border-t border-[var(--line)]">
          <h3 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
            Teknologi &amp; Perkakas Utama
          </h3>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStackGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] p-5"
              >
                <h4 className="font-display text-base font-semibold text-[var(--ink)]">
                  {group.category}
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-[var(--r-pill)] bg-[var(--canvas)] border border-[var(--line)] font-mono-label text-[11px] text-[var(--ink-2)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
