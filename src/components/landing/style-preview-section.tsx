"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { LearningStyleIllustration } from "@/components/illustrations/landing-illustrations";
import { LEARNING_STYLE_PREVIEWS } from "@/data/landing";
import type { LearningStyle } from "@/types/quiz";

const ACCENT_MAP: Record<LearningStyle, { pill: string; dot: string; activeTab: string }> = {
  visual: {
    pill: "bg-[#EEF2FF] text-primary",
    dot: "bg-primary",
    activeTab: "border-primary bg-background text-brand-navy shadow-xs",
  },
  auditory: {
    pill: "bg-secondary-soft text-[#7C3AED]",
    dot: "bg-secondary",
    activeTab: "border-secondary bg-background text-brand-navy shadow-xs",
  },
  kinesthetic: {
    pill: "bg-[#FFF4E8] text-[#B45309]",
    dot: "bg-warning",
    activeTab: "border-warning bg-background text-brand-navy shadow-xs",
  },
};

export function StylePreviewSection() {
  const [activeStyle, setActiveStyle] = useState<LearningStyle>("visual");
  const current =
    LEARNING_STYLE_PREVIEWS.find((item) => item.style === activeStyle) ??
    LEARNING_STYLE_PREVIEWS[0];
  const accent = ACCENT_MAP[current.style];

  return (
    <section id="gaya-belajar" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl text-balance">
            Tiga kecenderungan gaya belajar yang akan kamu kenali
          </h2>
          <p className="mt-3 text-base leading-relaxed text-text-secondary">
            Tidak ada kategori yang lebih unggul dari yang lain. Setiap pendekatan memiliki kekuatan
            tersendiri dan bisa saling melengkapi saat kamu belajar.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih kategori gaya belajar"
          className="mt-8 inline-flex flex-wrap gap-2 rounded-[14px] bg-surface-muted p-1.5 border border-border"
        >
          {LEARNING_STYLE_PREVIEWS.map((item) => {
            const isSelected = item.style === activeStyle;
            const tabAccent = ACCENT_MAP[item.style];
            return (
              <button
                key={item.style}
                type="button"
                role="tab"
                id={`tab-${item.style}`}
                aria-selected={isSelected}
                aria-controls={`panel-${item.style}`}
                onClick={() => setActiveStyle(item.style)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-[10px] border px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  isSelected
                    ? tabAccent.activeTab
                    : "border-transparent text-text-secondary hover:text-brand-navy"
                }`}
              >
                <span aria-hidden="true" className={`size-2.5 rounded-full ${tabAccent.dot}`} />
                {item.name}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${current.style}`}
          aria-labelledby={`tab-${current.style}`}
          className="mt-6 rounded-[20px] border border-border bg-background p-6 sm:p-8 lg:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.style}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-5">
                <LearningStyleIllustration style={current.style} />
              </div>

              <div className="space-y-5 lg:col-span-7">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${accent.pill}`}
                >
                  <span aria-hidden="true" className={`size-2 rounded-full ${accent.dot}`} />
                  Gaya Belajar {current.name}
                </span>

                <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">
                  Belajar dengan pendekatan {current.name.toLowerCase()}
                </h3>

                <p className="text-base leading-relaxed text-text-secondary">{current.summary}</p>

                <ul className="space-y-2.5">
                  {current.signals.map((signal) => (
                    <li key={signal} className="flex items-start gap-2.5 text-sm text-brand-slate">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{signal}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-[12px] border border-border bg-surface-muted p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-navy">
                    <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                    Contoh aktivitas belajar
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {current.exampleActivity}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
