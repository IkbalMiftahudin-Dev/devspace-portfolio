"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { projectCategories, projectsData } from "@/data/projects";
import type { ProjectCategory } from "@/types/portfolio";

export function WorkSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Semua");

  const filteredProjects =
    activeCategory === "Semua"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="py-16 md:py-24 bg-[var(--canvas)] text-[var(--ink)] border-b border-[var(--line)]"
    >
      <div className="max-w-[1320px] mx-auto px-[var(--gutter)]">
        {/* Header & Counter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              02 / Proyek Pilihan
            </p>
            <h2
              id="work-title"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]"
            >
              Karya &amp; sistem yang telah dibangun.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Kumpulan proyek pilihan mencakup portal instansi, aplikasi web
              full-stack berbasis data, sistem informasi akademik, hingga
              visualisasi web 3D interaktif.
            </p>
          </div>

          <div className="flex items-baseline gap-2 font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
            <span className="text-2xl font-display font-bold text-[var(--ink)]">
              {filteredProjects.length}
            </span>
            <span>proyek</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "Semua"
                ? projectsData.length
                : projectsData.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-[var(--r-pill)] font-mono-label text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  isActive
                    ? "text-[var(--accent-ink)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)] border border-[var(--line)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-work-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[var(--r-pill)] bg-[var(--accent)] -z-0"
                  />
                )}
                <span className="relative z-10">
                  {category} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Responsive Grid (Zero Duplicate DOM) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.index}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-[var(--r-card)] bg-[var(--paper)] border border-[var(--line)] overflow-hidden flex flex-col justify-between hover:border-[var(--accent)]/60 transition-colors"
              >
                <div>
                  {project.image && (
                    <div className="relative aspect-[16/10] w-full bg-[var(--canvas-2)] border-b border-[var(--line)] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`Tampilan ${project.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      <span className="text-[var(--accent)] font-semibold">
                        {project.index}
                      </span>
                      <span>
                        {project.language} · {project.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-1 font-mono-label text-[11px] text-[var(--muted)] truncate">
                      {project.repoPath}
                    </p>

                    <p className="mt-3 text-sm text-[var(--ink-2)] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 mt-5 pt-5 border-t border-[var(--line)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-[var(--r-pill)] bg-[var(--canvas-2)] font-mono-label text-[11px] text-[var(--ink-2)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {project.privateLabel ? (
                      <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                        <Lock className="w-3.5 h-3.5" />
                        {project.privateLabel}
                      </span>
                    ) : (
                      <>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Repositori</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--accent)] hover:underline"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
