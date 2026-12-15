"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Calendar, ChevronDown, Eye, MapPin, X } from "lucide-react";
import { organizationArchives, primaryExperience } from "@/data/experience";

export function ExperienceArchiveClient() {
  const [openKey, setOpenKey] = useState<string | null>("0-0");
  const [previewImg, setPreviewImg] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewImg(null);
    };
    if (previewImg) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewImg]);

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
            Arsip Pengalaman &amp; Penghargaan
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Rekam Jejak Teknis, Organisasi &amp; Prestasi.
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Rincian lengkap pengalaman magang industri, kontribusi di HIMARPL
            UPI, penghargaan akademik Universitas Pendidikan Indonesia, serta
            prestasi di SMK Assalaam Bandung.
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

        {/* 02 / Organizational & Awards Archive */}
        <section className="mt-16" aria-labelledby="exp-org-title">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2
              id="exp-org-title"
              className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
            >
              02 / Arsip Organisasi &amp; Penghargaan
            </h2>
            <span className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
              Klik peran untuk melihat detail &amp; dokumentasi
            </span>
          </div>

          <div className="space-y-8">
            {organizationArchives.map((org, orgIdx) => (
              <div
                key={org.name}
                className="rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] overflow-hidden"
              >
                <div className="p-6 border-b border-[var(--line)] bg-[var(--canvas-2)]/50 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {org.logo && (
                      <div className="relative w-12 h-12 flex-shrink-0 rounded-[var(--r-pill)] bg-white border border-[var(--line)] overflow-hidden">
                        <Image
                          src={org.logo}
                          alt={`Logo ${org.name}`}
                          fill
                          sizes="48px"
                          className="object-contain p-1.5"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                        {org.name}
                      </h3>
                      <p className="text-sm text-[var(--muted)] mt-0.5">
                        {org.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline font-mono-label text-xs text-[var(--muted)] whitespace-nowrap">
                    {org.roles.length} peran
                  </span>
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
                              {role.images && role.images.length > 0 && (
                                <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                                  · {role.images.length} foto
                                </span>
                              )}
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
                              <div className="mt-4 pt-4 border-t border-[var(--line)] space-y-5">
                                <ul className="space-y-2">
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

                                {role.images && role.images.length > 0 && (
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {role.images.map((img) => (
                                      <button
                                        key={img.src}
                                        type="button"
                                        onClick={() => setPreviewImg(img)}
                                        className="group relative rounded-[var(--r-card)] overflow-hidden border border-[var(--line)] bg-[var(--canvas-2)] text-left cursor-pointer hover:border-[var(--accent)]/60 transition-colors"
                                      >
                                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                                          <Image
                                            src={img.src}
                                            alt={img.caption}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 480px"
                                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                                          />
                                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                                            <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--r-pill)] bg-black/75 text-white font-mono-label text-[11px] uppercase tracking-[0.08em]">
                                              <Eye className="w-3.5 h-3.5" />
                                              Perbesar
                                            </span>
                                          </div>
                                        </div>
                                        <p className="px-3.5 py-2.5 text-xs text-[var(--muted)]">
                                          {img.caption}
                                        </p>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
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

      {/* Lightbox Modal untuk Foto Penghargaan / Sertifikat */}
      <AnimatePresence>
        {previewImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImg(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={previewImg.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-[var(--r-island)] bg-[var(--paper)] border border-[var(--line)] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--line)]">
                <p className="font-display text-sm sm:text-base font-semibold text-[var(--ink)]">
                  {previewImg.caption}
                </p>
                <button
                  type="button"
                  onClick={() => setPreviewImg(null)}
                  aria-label="Tutup preview foto"
                  className="p-2 rounded-[var(--r-pill)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--canvas-2)] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[var(--island)]">
                <Image
                  src={previewImg.src}
                  alt={previewImg.caption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
