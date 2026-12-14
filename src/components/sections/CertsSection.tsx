"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, ExternalLink, Eye, X } from "lucide-react";
import { credentialsData } from "@/data/credentials";
import type { CredentialItem } from "@/types/portfolio";

export function CertsSection() {
  const [selectedCert, setSelectedCert] = useState<CredentialItem | null>(null);

  const featured = credentialsData.find((c) => c.featured) ?? credentialsData[0];
  const others = credentialsData.filter((c) => c.id !== featured?.id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    if (selectedCert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="certs"
      aria-labelledby="certs-title"
      className="ed-sand py-16 md:py-24 border-y border-[var(--line)]"
    >
      <div className="max-w-[1320px] mx-auto px-[var(--gutter)]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              04 / Sertifikasi &amp; Kredensial
            </p>
            <h2
              id="certs-title"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]"
            >
              Pembelajaran teknis yang terverifikasi.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Sertifikasi bootcamp dan e-learning, rekayasa perangkat lunak,
              kecerdasan buatan (AI), serta desain antarmuka yang dapat ditinjau
              secara langsung.
            </p>
          </div>

          <div className="flex items-baseline gap-2 font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
            <span className="text-2xl font-display font-bold text-[var(--ink)]">
              {credentialsData.length}
            </span>
            <span>kredensial</span>
          </div>
        </div>

        {/* Featured Credential Spotlight */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-10 rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto bg-[#f7f6f2] dark:bg-[#1a1a1f] overflow-hidden group">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  <Award className="w-4 h-4" />
                  <span>Kredensial Unggulan</span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                  {featured.title}
                </h3>

                <p className="mt-2 text-sm sm:text-base text-[var(--ink-2)]">
                  {featured.issuer}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono-label text-xs text-[var(--muted)]">
                  <span>{featured.date}</span>
                  {featured.credentialId && (
                    <>
                      <span>·</span>
                      <span>ID: {featured.credentialId}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(featured)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[var(--r-pill)] bg-[var(--ink)] text-[var(--canvas)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] font-mono-label text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Lihat Sertifikat</span>
                </button>

                {featured.pdfUrl && (
                  <a
                    href={featured.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[var(--r-pill)] border border-[var(--line-strong)] font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>Buka PDF Asli</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Other Credentials Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.05, duration: 0.45 }}
              className="group rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] overflow-hidden flex flex-col justify-between hover:border-[var(--accent)]/60 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#f7f6f2] dark:bg-[#1a1a1f] overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-1.5 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    <span className="text-[var(--accent)]">{cert.category}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-[var(--ink)] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {cert.issuer}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-2 font-mono-label text-[10px] text-[var(--muted)] truncate">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[var(--line)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Tinjau</span>
                </button>
                {cert.pdfUrl && (
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--accent)] hover:underline"
                  >
                    PDF
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-[var(--r-island)] bg-[var(--paper)] border border-[var(--line)] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[var(--line)]">
                <div>
                  <p className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]">
                    {selectedCert.category} · {selectedCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-[var(--ink)]"
                  >
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Tutup preview sertifikat"
                  className="p-2 rounded-[var(--r-pill)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--canvas-2)] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[var(--island)]">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              </div>

              <div className="px-5 py-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[var(--muted)]">
                  <span>Penerbit: {selectedCert.issuer}</span>
                  {selectedCert.credentialId && (
                    <span className="ml-3 font-mono-label">
                      ID: {selectedCert.credentialId}
                    </span>
                  )}
                </div>
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--accent)] hover:underline"
                  >
                    <span>Buka PDF Asli</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
