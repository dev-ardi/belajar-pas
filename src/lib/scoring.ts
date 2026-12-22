import { LEARNING_STYLE_LABELS } from "../data/results.ts";
import { QUIZ_QUESTIONS } from "../data/questions.ts";
import type {
  LearningStyle,
  QuizQuestion,
  QuizScoreResult,
  ScoreBreakdownItem,
} from "../types/quiz.ts";

/**
 * Urutan prioritas teknis penentuan kategori utama saat terjadi skor seri (PRD FR-05).
 * Bukan peringkat kualitas, melainkan jaminan hasil yang deterministik dan konsisten.
 */
export const TIE_PRIORITY_ORDER: readonly LearningStyle[] = ["visual", "auditory", "kinesthetic"];

export function calculateQuizScore(
  answers: Record<string, string>,
  questions: QuizQuestion[] = QUIZ_QUESTIONS
): QuizScoreResult {
  const scores: Record<LearningStyle, number> = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  };

  for (const question of questions) {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) continue;

    const option = question.options.find((item) => item.id === selectedOptionId);
    if (!option) continue;

    for (const style of TIE_PRIORITY_ORDER) {
      const weight = option.scores[style];
      if (typeof weight === "number" && weight >= 0) {
        scores[style] += weight;
      }
    }
  }

  const totalScore = scores.visual + scores.auditory + scores.kinesthetic;
  const highestScore = Math.max(scores.visual, scores.auditory, scores.kinesthetic);

  const tiedStyles = TIE_PRIORITY_ORDER.filter((style) => scores[style] === highestScore);
  const dominant = tiedStyles[0] ?? "visual";
  const secondary = tiedStyles.length === 2 ? tiedStyles[1] : null;
  const profileKind =
    tiedStyles.length === 3 ? "combined" : tiedStyles.length === 2 ? "dual" : "single";

  const breakdown: ScoreBreakdownItem[] = TIE_PRIORITY_ORDER.map((style) => ({
    style,
    label: LEARNING_STYLE_LABELS[style],
    score: scores[style],
    percentage: totalScore > 0 ? Math.round((scores[style] / totalScore) * 100) : 0,
  }));

  return {
    scores,
    totalScore,
    breakdown,
    dominant,
    secondary,
    tiedStyles,
    profileKind,
  };
}

export function areAllQuestionsAnswered(
  answers: Record<string, string>,
  questions: QuizQuestion[] = QUIZ_QUESTIONS
): boolean {
  return questions.every((question) => {
    const selectedId = answers[question.id];
    return Boolean(selectedId && question.options.some((opt) => opt.id === selectedId));
  });
}
