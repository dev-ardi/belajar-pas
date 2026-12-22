export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export type QuizIllustrationKey =
  | "q1-default"
  | "q1-a"
  | "q1-b"
  | "q1-c"
  | "q2-default"
  | "q2-a"
  | "q2-b"
  | "q2-c"
  | "q3-default"
  | "q3-a"
  | "q3-b"
  | "q3-c"
  | "q4-default"
  | "q4-a"
  | "q4-b"
  | "q4-c"
  | "q5-default"
  | "q5-a"
  | "q5-b"
  | "q5-c"
  | "q6-default"
  | "q6-a"
  | "q6-b"
  | "q6-c"
  | "q7-default"
  | "q7-a"
  | "q7-b"
  | "q7-c"
  | "q8-default"
  | "q8-a"
  | "q8-b"
  | "q8-c";

export interface AnswerOption {
  id: string;
  label: string;
  caption: string;
  illustrationKey: QuizIllustrationKey;
  scores: Record<LearningStyle, number>;
}

export interface QuizQuestion {
  id: string;
  order: number;
  contextTag: string;
  question: string;
  description: string;
  illustrationKey: QuizIllustrationKey;
  options: AnswerOption[];
}

export interface QuizUser {
  name: string;
  email: string;
}

export interface QuizSession {
  currentQuestionIndex: number;
  answers: Record<string, string>;
  user: QuizUser | null;
  completed: boolean;
}

export interface ScoreBreakdownItem {
  style: LearningStyle;
  label: string;
  score: number;
  percentage: number;
}

export type ResultProfileKind = "single" | "dual" | "combined";

export interface QuizScoreResult {
  scores: Record<LearningStyle, number>;
  totalScore: number;
  breakdown: ScoreBreakdownItem[];
  dominant: LearningStyle;
  secondary: LearningStyle | null;
  tiedStyles: LearningStyle[];
  profileKind: ResultProfileKind;
}

export interface LearningStyleProfile {
  style: LearningStyle;
  name: string;
  shortTitle: string;
  tagline: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  challenges: string[];
  recommendedActivities: string[];
  studyTips: string[];
}
