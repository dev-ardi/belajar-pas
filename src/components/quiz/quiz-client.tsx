"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import {
  OptionSpotIllustration,
  QuizSceneIllustration,
} from "@/components/illustrations/quiz-illustration";
import { BrandMark } from "@/components/layout/brand-mark";
import { IdentityForm } from "@/components/quiz/identity-form";
import { QuizProgress } from "@/components/quiz/quiz-progress";
import { QUIZ_QUESTIONS, TOTAL_QUESTIONS } from "@/data/questions";
import { areAllQuestionsAnswered } from "@/lib/scoring";
import {
  clearQuizSession,
  getQuizSessionServerSnapshot,
  getQuizSessionSnapshot,
  saveQuizSession,
  subscribeQuizSession,
} from "@/lib/session";
import type { IdentityFormValues } from "@/lib/validation";
import type { QuizSession } from "@/types/quiz";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const LETTER_BADGE_STYLES = [
  "bg-[#EEF4FF] text-primary",
  "bg-[#F3EEFF] text-[#7C3AED]",
  "bg-[#FFF4E8] text-[#C26410]",
] as const;

const QUESTION_PAGE_BACKGROUNDS = [
  "bg-[#EAF9F0]", // Q1 — Soft Mint Green
  "bg-[#EDEFFF]", // Q2 — Lilac Wash
  "bg-[#FFF6EB]", // Q3 — Warm Soft Peach
  "bg-[#DDF7E7]", // Q4 — Fresh Sage Green
  "bg-[#EEF5FF]", // Q5 — Soft Sky Blue
  "bg-[#F4EEFF]", // Q6 — Soft Lavender
  "bg-[#F3F5FB]", // Q7 — Chalk Canvas
  "bg-[#E5F8EC]", // Q8 — Crisp Emerald Mint
  "bg-[#EAF9F0]", // Identity Form — Soft Mint Green
] as const;

export function QuizClient() {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeQuizSession,
    getQuizSessionSnapshot,
    getQuizSessionServerSnapshot
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const activeSession = session;
  const effectiveIndex = activeSession
    ? activeSession.completed && activeSession.currentQuestionIndex >= TOTAL_QUESTIONS
      ? 0
      : activeSession.currentQuestionIndex
    : 0;

  const isIdentityStep = Boolean(
    activeSession &&
    !activeSession.completed &&
    effectiveIndex >= TOTAL_QUESTIONS &&
    areAllQuestionsAnswered(activeSession.answers)
  );
  const currentQuestion = QUIZ_QUESTIONS[Math.min(effectiveIndex, TOTAL_QUESTIONS - 1)];
  const selectedOptionId = activeSession ? activeSession.answers[currentQuestion.id] : undefined;
  const selectedOption = currentQuestion.options.find((opt) => opt.id === selectedOptionId);
  const answeredCount = activeSession
    ? QUIZ_QUESTIONS.filter((q) => Boolean(activeSession.answers[q.id])).length
    : 0;
  const isLastQuestion = effectiveIndex === TOTAL_QUESTIONS - 1;
  const pageBgClass =
    QUESTION_PAGE_BACKGROUNDS[
      isIdentityStep ? TOTAL_QUESTIONS : Math.min(effectiveIndex, TOTAL_QUESTIONS - 1)
    ] ?? QUESTION_PAGE_BACKGROUNDS[0];

  function focusQuestionHeading() {
    requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }

  function updateSession(updater: (prev: QuizSession) => QuizSession) {
    const current = getQuizSessionSnapshot();
    saveQuizSession(updater(current));
  }

  function handleSelectOption(optionId: string) {
    updateSession((prev) => ({
      ...prev,
      completed: false,
      currentQuestionIndex: effectiveIndex,
      answers: {
        ...prev.answers,
        [currentQuestion.id]: optionId,
      },
    }));
  }

  function handlePrevious() {
    if (effectiveIndex <= 0) return;
    setDirection(-1);
    updateSession((prev) => ({
      ...prev,
      currentQuestionIndex: Math.max(0, effectiveIndex - 1),
    }));
    focusQuestionHeading();
  }

  function handleNext() {
    if (!selectedOptionId || !activeSession) return;
    setDirection(1);

    if (isLastQuestion) {
      if (!areAllQuestionsAnswered(activeSession.answers)) {
        const missingIndex = QUIZ_QUESTIONS.findIndex((q) => !activeSession.answers[q.id]);
        if (missingIndex !== -1) {
          updateSession((prev) => ({ ...prev, currentQuestionIndex: missingIndex }));
          focusQuestionHeading();
          return;
        }
      }
      updateSession((prev) => ({
        ...prev,
        completed: false,
        currentQuestionIndex: TOTAL_QUESTIONS,
      }));
      return;
    }

    updateSession((prev) => ({
      ...prev,
      currentQuestionIndex: Math.min(TOTAL_QUESTIONS - 1, effectiveIndex + 1),
    }));
    focusQuestionHeading();
  }

  function handleIdentitySubmit(values: IdentityFormValues) {
    updateSession((prev) => ({
      ...prev,
      currentQuestionIndex: TOTAL_QUESTIONS,
      user: values,
      completed: true,
    }));
    router.push("/quiz/result");
  }

  function handleResetProgress() {
    clearQuizSession();
    setDirection(-1);
    focusQuestionHeading();
  }

  return (
    <div
      className={`flex min-h-full flex-1 flex-col transition-colors duration-300 ${pageBgClass}`}
    >
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between gap-4 px-5 sm:px-6">
          <BrandMark />
          <div className="flex items-center gap-2.5">
            {activeSession && answeredCount > 0 && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-text-muted transition-colors hover:bg-surface-muted hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Ulangi dari awal
              </button>
            )}
            <Link
              href="/"
              className="inline-flex min-h-9 items-center rounded-lg border border-border bg-background px-3 text-xs font-semibold text-brand-slate transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Beranda
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6 sm:px-6 sm:py-8">
        <div className="mb-5">
          <QuizProgress
            answeredCount={answeredCount}
            currentStepIndex={effectiveIndex}
            isIdentityStep={isIdentityStep}
          />
        </div>

        {!activeSession ? (
          <div
            aria-busy="true"
            className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-sm text-text-muted shadow-[0_4px_16px_0_rgba(40,46,62,0.08)]"
          >
            Menyiapkan kuis BelajarPas…
          </div>
        ) : isIdentityStep ? (
          <motion.div
            key="identity-step"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <IdentityForm
              initialValues={activeSession.user}
              onBack={() => {
                setDirection(-1);
                updateSession((prev) => ({
                  ...prev,
                  currentQuestionIndex: TOTAL_QUESTIONS - 1,
                }));
                focusQuestionHeading();
              }}
              onSubmitValid={handleIdentitySubmit}
            />
          </motion.div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={currentQuestion.id}
              initial={{ opacity: 0, x: direction * 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -14 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              aria-labelledby={`question-heading-${currentQuestion.id}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_16px_0_rgba(40,46,62,0.08)]"
            >
              {/* Bagian 1 — Full-Bleed Visual Header */}
              <QuizSceneIllustration
                illustrationKey={selectedOption?.illustrationKey ?? currentQuestion.illustrationKey}
                questionOrder={currentQuestion.order}
                selectedLabel={selectedOption?.label}
              />

              {/* Bagian 2, 3 & Footer — Question, Answer Options & Navigation */}
              <div className="flex flex-col bg-white p-6 md:p-8">
                {/* Bagian 2 — Area Pertanyaan */}
                <div>
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    {currentQuestion.contextTag}
                  </span>

                  <h1
                    ref={headingRef}
                    id={`question-heading-${currentQuestion.id}`}
                    tabIndex={-1}
                    className="mt-3 text-xl font-bold leading-snug text-slate-900 outline-none md:text-2xl text-balance"
                  >
                    {currentQuestion.question}
                  </h1>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    {currentQuestion.description}
                  </p>
                </div>

                {/* Bagian 3 — Pilihan Ganda (Vertical Full-Width) */}
                <fieldset className="mt-6">
                  <legend className="sr-only">
                    Pilihan jawaban untuk pertanyaan {currentQuestion.order}
                  </legend>
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = option.id === selectedOptionId;
                      const variant = idx === 0 ? "a" : idx === 1 ? "b" : "c";
                      const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
                      const badgeColor = LETTER_BADGE_STYLES[idx] ?? "bg-slate-100 text-slate-700";

                      return (
                        <label
                          key={option.id}
                          htmlFor={option.id}
                          className={`group flex w-full cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:gap-4 sm:px-5 sm:py-4 ${
                            isSelected
                              ? "border-2 border-primary bg-indigo-50/55 shadow-[0_2px_8px_-2px_rgba(66,85,255,0.16)]"
                              : "border-slate-200/90 bg-white hover:border-primary/45 hover:bg-slate-50/70"
                          }`}
                        >
                          <input
                            id={option.id}
                            type="radio"
                            name={currentQuestion.id}
                            value={option.id}
                            checked={isSelected}
                            onChange={() => handleSelectOption(option.id)}
                            className="sr-only"
                          />

                          {/* 1. Badge huruf (A/B/C) */}
                          <span
                            className={`inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                              isSelected ? "bg-primary text-white" : badgeColor
                            }`}
                          >
                            {letter}
                          </span>

                          {/* 2. Kotak ikon kategori */}
                          <OptionSpotIllustration variant={variant} selected={isSelected} />

                          {/* 3. Teks judul (bold) + deskripsi singkat (muted) */}
                          <span className="min-w-0 flex-1 space-y-0.5">
                            <span className="block text-sm font-bold leading-snug text-slate-900 sm:text-[15px]">
                              {option.label}
                            </span>
                            <span className="block text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                              {option.caption}
                            </span>
                          </span>

                          {/* 4. Indikator radio button di ujung kanan */}
                          <span
                            aria-hidden="true"
                            className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                              isSelected
                                ? "border-primary bg-primary text-white"
                                : "border-slate-300 bg-white group-hover:border-primary/50"
                            }`}
                          >
                            {isSelected && <Check className="size-3.5 stroke-[2.75]" />}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Footer Card */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  {effectiveIndex > 0 ? (
                    <button
                      type="button"
                      onClick={handlePrevious}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                      Sebelumnya
                    </button>
                  ) : (
                    <span className="text-xs font-medium text-slate-500 sm:text-sm">
                      Pilih salah satu opsi untuk melanjutkan
                    </span>
                  )}

                  <button
                    type="button"
                    disabled={!selectedOptionId}
                    onClick={handleNext}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_2px_4px_0_rgba(40,46,62,0.1)] transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {isLastQuestion ? "Lanjut ke Data Diri" : "Berikutnya"}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.section>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
