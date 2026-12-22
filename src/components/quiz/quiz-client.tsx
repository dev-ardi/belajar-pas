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
    <div className="flex min-h-full flex-1 flex-col bg-surface-muted/50">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-[960px] items-center justify-between gap-4 px-5 sm:px-8">
          <BrandMark />
          <div className="flex items-center gap-3">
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

      <main className="mx-auto flex w-full max-w-[960px] flex-1 flex-col px-5 py-7 sm:px-8 sm:py-10">
        <div className="mb-7">
          <QuizProgress
            answeredCount={answeredCount}
            currentStepIndex={effectiveIndex}
            isIdentityStep={isIdentityStep}
          />
        </div>

        {!activeSession ? (
          <div
            aria-busy="true"
            className="rounded-[16px] border border-border bg-background p-8 text-center text-sm text-text-muted"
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
              className="rounded-[20px] border border-border bg-background p-5 sm:p-8"
            >
              <div className="grid gap-7 lg:grid-cols-12 lg:items-start lg:gap-9">
                {/* Interactive Dynamic Illustration Area */}
                <div className="lg:col-span-5">
                  <QuizSceneIllustration
                    illustrationKey={
                      selectedOption?.illustrationKey ?? currentQuestion.illustrationKey
                    }
                    questionOrder={currentQuestion.order}
                    selectedLabel={selectedOption?.label}
                  />
                </div>

                {/* Question & Interactive Answer Cards */}
                <div className="flex flex-col lg:col-span-7">
                  <div className="space-y-2">
                    <span className="inline-flex items-center rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-slate">
                      {currentQuestion.contextTag}
                    </span>
                    <h1
                      ref={headingRef}
                      id={`question-heading-${currentQuestion.id}`}
                      tabIndex={-1}
                      className="text-xl font-bold leading-snug text-brand-navy outline-none sm:text-2xl text-balance"
                    >
                      {currentQuestion.question}
                    </h1>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {currentQuestion.description}
                    </p>
                  </div>

                  <fieldset className="mt-6">
                    <legend className="sr-only">
                      Pilihan jawaban untuk pertanyaan {currentQuestion.order}
                    </legend>
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, idx) => {
                        const isSelected = option.id === selectedOptionId;
                        const variant = idx === 0 ? "a" : idx === 1 ? "b" : "c";
                        const letter = OPTION_LETTERS[idx] ?? String(idx + 1);

                        return (
                          <label
                            key={option.id}
                            htmlFor={option.id}
                            className={`group flex cursor-pointer items-start gap-3.5 rounded-[14px] border p-4 transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring ${
                              isSelected
                                ? "border-2 border-primary bg-[#EEF2FF]/50"
                                : "border-border bg-background hover:border-primary/50 hover:bg-surface-muted/60"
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

                            <OptionSpotIllustration variant={variant} selected={isSelected} />

                            <span className="min-w-0 flex-1 space-y-0.5">
                              <span className="flex items-center gap-2">
                                <span
                                  className={`inline-flex size-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                                    isSelected
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-surface-muted text-brand-slate"
                                  }`}
                                >
                                  {letter}
                                </span>
                                <span className="text-sm font-semibold leading-snug text-brand-navy sm:text-[15px]">
                                  {option.label}
                                </span>
                              </span>
                              <span className="block pl-7 text-xs leading-relaxed text-text-muted sm:text-[13px]">
                                {option.caption}
                              </span>
                            </span>

                            <span
                              aria-hidden="true"
                              className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                isSelected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-input bg-background group-hover:border-primary/50"
                              }`}
                            >
                              {isSelected && <Check className="size-3.5 stroke-[2.75]" />}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Navigation Controls */}
                  <div className="mt-7 flex items-center justify-between gap-3 border-t border-border pt-5">
                    {effectiveIndex > 0 ? (
                      <button
                        type="button"
                        onClick={handlePrevious}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-border bg-background px-4 text-sm font-semibold text-brand-slate transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Sebelumnya
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-text-muted">
                        Pilih salah satu opsi untuk melanjutkan
                      </span>
                    )}

                    <button
                      type="button"
                      disabled={!selectedOptionId}
                      onClick={handleNext}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {isLastQuestion ? "Lanjut ke Data Diri" : "Berikutnya"}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
