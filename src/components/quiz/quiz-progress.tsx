"use client";

import { motion } from "framer-motion";
import { TOTAL_QUESTIONS } from "@/data/questions";

interface QuizProgressProps {
  answeredCount: number;
  currentStepIndex: number;
  isIdentityStep: boolean;
}

export function QuizProgress({
  answeredCount,
  currentStepIndex,
  isIdentityStep,
}: QuizProgressProps) {
  const stepNumber = Math.min(currentStepIndex + 1, TOTAL_QUESTIONS);
  const progressPercent = isIdentityStep
    ? 100
    : Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-xs font-semibold sm:text-sm">
        <span className="text-brand-navy">
          {isIdentityStep
            ? "Langkah terakhir · Data Diri"
            : `Pertanyaan ${stepNumber} dari ${TOTAL_QUESTIONS}`}
        </span>
        <span className="tabular-nums text-text-muted">
          {answeredCount}/{TOTAL_QUESTIONS} terjawab ({progressPercent}%)
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Progres kuis gaya belajar"
        aria-valuemin={0}
        aria-valuemax={TOTAL_QUESTIONS}
        aria-valuenow={answeredCount}
        className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <motion.div
          className="h-full rounded-full bg-primary origin-left"
          initial={false}
          animate={{ scaleX: Math.max(0.04, progressPercent / 100) }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
