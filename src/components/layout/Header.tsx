"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, profileData } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--nav-bg)] backdrop-blur-md border-b border-[var(--line)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-[var(--gutter)] flex items-center justify-between h-[64px]">
          <Link
            href="/"
            aria-label={`Beranda ${profileData.fullName}`}
            className="inline-flex items-center gap-2.5 group min-h-[44px]"
          >
            <span className="relative w-9 h-9 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.svg"
                alt={`Logo ${profileData.fullName}`}
                fill
                className="object-contain dark:invert"
                priority
              />
            </span>
            <span className="hidden sm:inline font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors">
              {profileData.fullName}
            </span>
          </Link>

          <div className="flex items-center">
            <ThemeToggle />
            <span className="h-4 w-px bg-[var(--line)]" aria-hidden="true" />
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="staggered-menu-panel"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 pl-3.5 pr-1 h-11 min-w-[44px] font-mono-label text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span>{menuOpen ? "TUTUP" : "MENU"}</span>
              {menuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.aside
              id="staggered-menu-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[var(--canvas)] border-l border-[var(--line)] px-[var(--gutter)] py-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Navigasi
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Tutup panel menu"
                    className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer py-2 px-1"
                  >
                    <span>TUTUP</span>
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav aria-label="Menu utama" className="mt-4">
                  <ul className="divide-y divide-[var(--line)]">
                    {navItems.map((item, idx) => (
                      <motion.li
                        key={item.index}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.05 + idx * 0.04,
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-center justify-between py-4 text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono-label text-[11px] text-[var(--muted)]">
                              {item.index}
                            </span>
                            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                              {item.label}
                            </span>
                          </div>
                          <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--line)] flex flex-col gap-2">
                <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  Kontak Langsung
                </span>
                <a
                  href={`mailto:${profileData.email}`}
                  className="text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  {profileData.email}
                </a>
                <p className="font-mono-label text-[11px] text-[var(--muted)]">
                  {profileData.city}, {profileData.country}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
