"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Compass } from "lucide-react";
import { LearningStyleIllustration } from "@/components/illustrations/landing-illustrations";
import { AnimatedContent } from "@/components/ui/animated-content";
import { LEARNING_STYLE_PREVIEWS } from "@/data/landing";
import type { LearningStyle } from "@/types/quiz";

const ACCENT_MAP: Record<LearningStyle, { pill: string; dot: string; activeTab: string }> = {
  visual: {
    pill: "bg-[#EEF4FF] text-primary",
    dot: "bg-primary",
    activeTab:
      "border-primary bg-background text-brand-navy shadow-[0_2px_4px_0_rgba(40,46,62,0.1)]",
  },
  auditory: {
    pill: "bg-[#F3EEFF] text-[#7C3AED]",
    dot: "bg-secondary",
    activeTab:
      "border-secondary bg-background text-brand-navy shadow-[0_2px_4px_0_rgba(40,46,62,0.1)]",
  },
  kinesthetic: {
    pill: "bg-[#FFF4E8] text-[#B45309]",
    dot: "bg-warning",
    activeTab:
      "border-warning bg-background text-brand-navy shadow-[0_2px_4px_0_rgba(40,46,62,0.1)]",
  },
};

export function StylePreviewSection() {
  const [activeStyle, setActiveStyle] = useState<LearningStyle>("visual");
  const current =
    LEARNING_STYLE_PREVIEWS.find((item) => item.style === activeStyle) ??
    LEARNING_STYLE_PREVIEWS[0];
  const accent = ACCENT_MAP[current.style];

  return (
    <section id="gaya-belajar" className="scroll-mt-20 bg-green-sage py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
        <AnimatedContent distance={48} duration={0.7} threshold={0.12}>
          <div className="rounded-[24px] border border-border bg-background p-6 shadow-[0_4px_16px_0_rgba(40,46,62,0.1)] sm:p-10 lg:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF9F0] px-4 py-1.5 text-xs font-bold text-[#15803D]">
                <Compass className="size-4" aria-hidden="true" />
                Tiga Gaya Belajar
              </span>

              <h2 className="mt-4 text-[26px] font-bold leading-[1.2] tracking-tight text-brand-navy sm:text-[32px] lg:text-[36px] text-balance">
                Kenali <span className="text-primary">Visual, Auditori, dan Kinestetik</span>
              </h2>

              <p className="mx-auto mt-2.5 max-w-[46ch] text-sm leading-relaxed text-text-secondary sm:text-base">
                Ketiganya setara—klik tiap kategori untuk melihat contoh cara belajarnya.
              </p>

              <div
                role="tablist"
                aria-label="Pilih kategori gaya belajar"
                className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-full border border-border bg-surface-muted p-1.5"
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
                      className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                        isSelected
                          ? tabAccent.activeTab
                          : "border-transparent text-text-muted hover:text-brand-navy"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-2.5 rounded-full ${tabAccent.dot}`}
                      />
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              id={`panel-${current.style}`}
              aria-labelledby={`tab-${current.style}`}
              className="mt-8 rounded-[18px] border border-border bg-surface-muted/60 p-5 sm:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.style}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-5">
                    <LearningStyleIllustration style={current.style} />
                  </div>

                  <div className="space-y-4 lg:col-span-7">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${accent.pill}`}
                    >
                      <span aria-hidden="true" className={`size-2 rounded-full ${accent.dot}`} />
                      Gaya {current.name}
                    </span>

                    <h3 className="text-xl font-bold text-brand-navy sm:text-2xl">
                      Belajar lewat pendekatan {current.name.toLowerCase()}
                    </h3>

                    <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                      {current.summary}
                    </p>

                    <ul className="space-y-2">
                      {current.signals.map((signal) => (
                        <li
                          key={signal}
                          className="flex items-start gap-2.5 text-sm text-brand-slate"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-success"
                            aria-hidden="true"
                          />
                          <span>{signal}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="rounded-[12px] border border-border bg-background px-4 py-3">
                      <span className="text-xs font-bold text-brand-navy">Contoh aktivitas</span>
                      <p className="mt-1 text-sm text-text-secondary">{current.exampleActivity}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
