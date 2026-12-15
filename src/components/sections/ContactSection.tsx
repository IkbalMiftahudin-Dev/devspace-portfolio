"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MessageCircle,
} from "lucide-react";
import { profileData } from "@/data/profile";

function LiveClockWIB() {
  const [timeStr, setTimeStr] = useState("--:--");
  const [isWorkingHours, setIsWorkingHours] = useState<boolean | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("id-ID", {
        timeZone: profileData.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTimeStr(formatter.format(now));

      const hourFormatter = new Intl.DateTimeFormat("en-US", {
        timeZone: profileData.timezone,
        hour: "numeric",
        hour12: false,
      });
      const hour = Number(hourFormatter.format(now));
      setIsWorkingHours(hour >= 8 && hour < 21);
    };

    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs text-[var(--island-muted)]">
      <span className="inline-flex items-center gap-2 text-[var(--island-ink)]">
        <span
          className={`w-2 h-2 rounded-full ${
            isWorkingHours === false
              ? "bg-amber-400"
              : "bg-[var(--island-accent)] animate-pulse"
          }`}
          aria-hidden="true"
        />
        {profileData.city} · {timeStr} WIB
      </span>
      <span aria-hidden="true">|</span>
      <span>
        {isWorkingHours === null
          ? "Memuat status waktu lokal..."
          : isWorkingHours
          ? "Aktif pada jam kerja — siap merespons cepat"
          : "Di luar jam kerja — dibalas keesokan paginya"}
      </span>
    </div>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback jika clipboard API dibatasi
    }
  };

  const channels = [
    {
      index: "01",
      label: "Email",
      value: profileData.email,
      href: `mailto:${profileData.email}`,
    },
    {
      index: "02",
      label: "GitHub",
      value: profileData.githubDisplay,
      href: profileData.githubUrl,
    },
    {
      index: "03",
      label: "LinkedIn",
      value: profileData.linkedinDisplay,
      href: profileData.linkedinUrl,
    },
    {
      index: "04",
      label: "WhatsApp",
      value: profileData.whatsappDisplay,
      href: `https://wa.me/${profileData.whatsappNumber}`,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="ed-island mt-4 md:mt-6 mb-4 md:mb-6 pt-16 md:pt-24 pb-10 relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-[var(--gutter)]">
        {/* Top Meta + Live Clock */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[var(--island-line)]">
          <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--island-accent)]">
            05 / Mulai Percakapan
          </p>
          <LiveClockWIB />
        </div>

        {/* Main Contact Pitch & Channels */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <h2
              id="contact-title"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--island-ink)] leading-[1.08]"
            >
              {profileData.contactHeadline}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[var(--island-muted)] leading-relaxed max-w-xl">
              {profileData.availabilityText}
            </p>

            {/* Primary Email Copy Row */}
            <div className="mt-8 inline-flex flex-wrap items-center gap-3 p-2 pl-4 rounded-[var(--r-card)] bg-[var(--island-2)] border border-[var(--island-line)]">
              <span className="font-mono-label text-xs sm:text-sm text-[var(--island-ink)]">
                {profileData.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--r-pill)] bg-[var(--island-accent)] text-[#14100c] font-mono-label text-[11px] uppercase tracking-[0.08em] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--r-pill)] bg-[var(--island-ink)] text-[var(--island)] hover:bg-[var(--island-accent)] font-mono-label text-xs uppercase tracking-[0.08em] font-medium transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Kirim Email</span>
              </a>

              <a
                href={`https://wa.me/${profileData.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--r-pill)] border border-[var(--island-line)] text-[var(--island-ink)] hover:border-[var(--island-accent)] hover:text-[var(--island-accent)] font-mono-label text-xs uppercase tracking-[0.08em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Pesan WhatsApp</span>
              </a>

              <a
                href={profileData.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--r-pill)] border border-[var(--island-line)] text-[var(--island-ink)] hover:border-[var(--island-accent)] hover:text-[var(--island-accent)] font-mono-label text-xs uppercase tracking-[0.08em] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Unduh CV (ID)</span>
              </a>

              {profileData.cvUrlEn && (
                <a
                  href={profileData.cvUrlEn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--r-pill)] border border-[var(--island-line)] text-[var(--island-ink)] hover:border-[var(--island-accent)] hover:text-[var(--island-accent)] font-mono-label text-xs uppercase tracking-[0.08em] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV (EN)</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Numbered Channels 01-04 */}
          <div className="lg:col-span-5 divide-y divide-[var(--island-line)] border-y border-[var(--island-line)] self-start">
            {channels.map((ch) => (
              <a
                key={ch.index}
                href={ch.href}
                target={ch.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  ch.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="group py-4 flex items-center justify-between gap-4 hover:text-[var(--island-accent)] transition-colors"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono-label text-xs text-[var(--island-accent)]">
                    {ch.index}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--island-muted)]">
                      {ch.label}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[var(--island-ink)] group-hover:text-[var(--island-accent)] transition-colors truncate">
                      {ch.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-6 border-t border-[var(--island-line)] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-label text-xs text-[var(--island-muted)]">
          <p>
            © {new Date().getFullYear()} {profileData.fullName}
          </p>
          <p>
            {profileData.city}, {profileData.country}
          </p>
        </footer>
      </div>
    </section>
  );
}
