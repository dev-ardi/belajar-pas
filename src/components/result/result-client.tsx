"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Home,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { LearningStyleIllustration } from "@/components/illustrations/landing-illustrations";
import { BrandMark } from "@/components/layout/brand-mark";
import { SiteFooter } from "@/components/layout/site-footer";
import { LEARNING_STYLE_LABELS, resolveResultContent } from "@/data/results";
import { areAllQuestionsAnswered, calculateQuizScore } from "@/lib/scoring";
import {
  clearQuizSession,
  getQuizSessionServerSnapshot,
  getQuizSessionSnapshot,
  subscribeQuizSession,
} from "@/lib/session";
import type { LearningStyle } from "@/types/quiz";

const BAR_COLORS: Record<LearningStyle, string> = {
  visual: "bg-primary",
  auditory: "bg-secondary",
  kinesthetic: "bg-warning",
};

const DOT_COLORS: Record<LearningStyle, string> = {
  visual: "bg-primary",
  auditory: "bg-secondary",
  kinesthetic: "bg-warning",
};

export function ResultClient() {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeQuizSession,
    getQuizSessionSnapshot,
    getQuizSessionServerSnapshot
  );
  const [copied, setCopied] = useState(false);

  const isSessionReady = Boolean(
    session && session.completed && session.user && areAllQuestionsAnswered(session.answers)
  );

  useEffect(() => {
    if (session !== null && !isSessionReady) {
      router.replace("/quiz");
    }
  }, [session, isSessionReady, router]);

  function handleRestart() {
    clearQuizSession();
    router.push("/quiz");
  }

  if (!session || !isSessionReady || !session.user) {
    return (
      <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-surface-muted/50 px-5 py-16">
        <p className="text-sm font-medium text-text-muted">Memuat hasil kuis BelajarPas…</p>
      </div>
    );
  }

  const user = session.user;
  const result = calculateQuizScore(session.answers);
  const content = resolveResultContent(result);
  const maxBarScore = Math.max(1, ...result.breakdown.map((b) => b.score));
  const illustrationStyle = result.profileKind === "combined" ? "combined" : result.dominant;

  async function handleCopySummary() {
    const summaryText = [
      `Hasil Kuis Gaya Belajar BelajarPas — ${user.name}`,
      `Profil: ${content.badgeLabel}`,
      `Skor: Visual ${result.scores.visual} | Auditori ${result.scores.auditory} | Kinestetik ${result.scores.kinesthetic}`,
      content.subtitle,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface-muted/50">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-8">
          <BrandMark />
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[10px] border border-border bg-background px-3.5 text-xs font-semibold text-brand-slate transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Ulangi Kuis
            </button>
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[10px] bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
            >
              <Home className="size-4" aria-hidden="true" />
              Beranda
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1040px] flex-1 space-y-8 px-5 py-8 sm:px-8 sm:py-12">
        {/* 1. Result Hero */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="rounded-[20px] border border-border bg-background p-6 sm:p-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-semibold text-primary">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {content.badgeLabel}
                </span>
                {result.profileKind === "dual" && result.secondary && (
                  <span className="inline-flex items-center rounded-full bg-secondary-soft px-3 py-1 text-xs font-semibold text-[#7C3AED]">
                    Skor seri: {LEARNING_STYLE_LABELS[result.dominant]} &amp;{" "}
                    {LEARNING_STYLE_LABELS[result.secondary]}
                  </span>
                )}
              </div>

              <p className="text-base font-semibold text-brand-slate sm:text-lg">
                Halo, <span className="text-brand-navy">{user.name}</span>!
              </p>

              <h1 className="text-2xl font-bold leading-tight tracking-tight text-brand-navy sm:text-3xl lg:text-[34px] text-balance">
                {content.headline}
              </h1>

              <p className="text-base leading-relaxed text-text-secondary">{content.subtitle}</p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Ulangi Kuis
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-border bg-background px-4 text-sm font-semibold text-brand-slate transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {copied ? (
                    <>
                      <Check className="size-4 text-success" aria-hidden="true" />
                      Ringkasan Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" aria-hidden="true" />
                      Salin Ringkasan Hasil
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Ringkasan hasil berhasil disalin ke clipboard." : ""}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LearningStyleIllustration style={illustrationStyle} />
            </div>
          </div>
        </motion.section>

        {/* 2. Score Visualization & Description */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[16px] border border-border bg-background p-6 sm:p-7 lg:col-span-6">
            <h2 className="text-lg font-bold text-brand-navy sm:text-xl">
              Perbandingan Skor Gaya Belajar
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Dihitung dari total bobot 8 jawabanmu (total {result.totalScore} poin).
            </p>

            <div className="mt-6 space-y-5">
              {result.breakdown.map((item) => {
                const isTop = result.tiedStyles.includes(item.style);
                const widthRatio = Math.max(0.06, item.score / maxBarScore);

                return (
                  <div key={item.style} className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="flex items-center gap-2 font-semibold text-brand-navy">
                        <span
                          aria-hidden="true"
                          className={`size-2.5 rounded-full ${DOT_COLORS[item.style]}`}
                        />
                        {item.label}
                        {isTop && (
                          <span className="rounded-full border border-border bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-primary">
                            {result.tiedStyles.length > 1 ? "Tertinggi (Seri)" : "Dominan"}
                          </span>
                        )}
                      </span>
                      <span className="font-semibold tabular-nums text-brand-slate">
                        {item.score} poin{" "}
                        <span className="font-normal text-text-muted">({item.percentage}%)</span>
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-label={`Skor ${item.label}`}
                      aria-valuemin={0}
                      aria-valuemax={result.totalScore}
                      aria-valuenow={item.score}
                      className="h-3 w-full overflow-hidden rounded-full bg-muted"
                    >
                      <motion.div
                        className={`h-full origin-left rounded-full ${BAR_COLORS[item.style]}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: widthRatio }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {result.profileKind !== "single" && (
              <p className="mt-5 rounded-[10px] border border-border bg-surface-muted p-3.5 text-xs leading-relaxed text-text-secondary">
                {result.profileKind === "dual" && result.secondary
                  ? `Kategori ${LEARNING_STYLE_LABELS[result.dominant]} dan ${LEARNING_STYLE_LABELS[result.secondary]} memperoleh skor tertinggi yang sama. Rekomendasi di bawah memadukan keduanya secara seimbang.`
                  : "Ketiga kategori memperoleh skor tertinggi yang sama. Rekomendasi di bawah dirancang agar kamu dapat memanfaatkan ketiganya sesuai karakter materi."}
              </p>
            )}
          </div>

          <div className="rounded-[16px] border border-border bg-background p-6 sm:p-7 lg:col-span-6">
            <h2 className="text-lg font-bold text-brand-navy sm:text-xl">Arti Hasil Belajarmu</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              {content.description}
            </p>

            <h3 className="mt-6 text-sm font-bold text-brand-navy">Karakteristik utama</h3>
            <ul className="mt-3 space-y-2.5">
              {content.characteristics.map((trait) => (
                <li
                  key={trait}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-slate"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{trait}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Strengths & Challenges */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[16px] border border-border bg-background p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-[#E9FAF0] text-[#15803D]">
                <Target className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-bold text-brand-navy">Potensi Kelebihan</h2>
            </div>
            <ul className="mt-4 space-y-2.5">
              {content.strengths.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-success"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[16px] border border-border bg-background p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-[#FFF4E8] text-[#B45309]">
                <AlertTriangle className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-bold text-brand-navy">Tantangan yang Perlu Diwaspadai</h2>
            </div>
            <ul className="mt-4 space-y-2.5">
              {content.challenges.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-warning"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Recommended Activities & Study Tips */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[16px] border border-border bg-background p-6 sm:p-7 lg:col-span-6">
            <h2 className="text-lg font-bold text-brand-navy sm:text-xl">
              Rekomendasi Aktivitas Belajar
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Coba pilih 1 atau 2 aktivitas berikut pada sesi belajar terdekatmu.
            </p>
            <ul className="mt-5 space-y-3">
              {content.recommendedActivities.map((activity) => (
                <li
                  key={activity}
                  className="rounded-[12px] border border-border bg-surface-muted/70 px-4 py-3 text-sm leading-relaxed text-brand-slate"
                >
                  {activity}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[16px] border border-border bg-background p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-[#EEF2FF] text-primary">
                <Lightbulb className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-bold text-brand-navy sm:text-xl">
                Tips Belajar untuk Kamu
              </h2>
            </div>
            <ol className="mt-5 space-y-3.5">
              {content.studyTips.map((tip, idx) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-navy text-xs font-bold tabular-nums text-white">
                    {idx + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Bottom Actions & Disclaimer */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-[16px] border border-border bg-background p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-brand-navy">
              Ingin mencoba lagi dengan skenario belajar berbeda?
            </p>
            <p className="text-xs leading-relaxed text-text-muted">
              Mengulang kuis akan menghapus jawaban serta data sesi sementara sebelumnya (
              {user.email}).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Ulangi Kuis
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-border bg-background px-4 text-sm font-semibold text-brand-slate transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
