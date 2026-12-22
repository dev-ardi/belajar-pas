import { QUIZ_QUESTIONS } from "@/data/questions";
import { areAllQuestionsAnswered } from "@/lib/scoring";
import { identitySchema } from "@/lib/validation";
import type { QuizSession } from "@/types/quiz";

export const QUIZ_SESSION_KEY = "belajarpas_quiz_session_v1";

export function createEmptySession(): QuizSession {
  return {
    currentQuestionIndex: 0,
    answers: {},
    user: null,
    completed: false,
  };
}

function sanitizeAnswers(rawAnswers: unknown): Record<string, string> {
  if (!rawAnswers || typeof rawAnswers !== "object") return {};

  const validAnswers: Record<string, string> = {};
  const source = rawAnswers as Record<string, unknown>;

  for (const question of QUIZ_QUESTIONS) {
    const answerId = source[question.id];
    if (typeof answerId === "string" && question.options.some((option) => option.id === answerId)) {
      validAnswers[question.id] = answerId;
    }
  }

  return validAnswers;
}

function parseRawSession(raw: string | null): QuizSession {
  if (!raw) return createEmptySession();

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      clearQuizSessionStorageOnly();
      return createEmptySession();
    }

    const data = parsed as Record<string, unknown>;
    const answers = sanitizeAnswers(data.answers);

    const maxIndex = QUIZ_QUESTIONS.length;
    const rawIndex = typeof data.currentQuestionIndex === "number" ? data.currentQuestionIndex : 0;
    let currentQuestionIndex = Math.min(Math.max(0, Math.floor(rawIndex)), maxIndex);

    if (currentQuestionIndex >= maxIndex && !areAllQuestionsAnswered(answers)) {
      const firstUnanswered = QUIZ_QUESTIONS.findIndex((q) => !answers[q.id]);
      currentQuestionIndex = firstUnanswered === -1 ? 0 : firstUnanswered;
    }

    let user: QuizSession["user"] = null;
    if (data.user && typeof data.user === "object") {
      const parsedUser = identitySchema.safeParse(data.user);
      if (parsedUser.success) {
        user = parsedUser.data;
      }
    }

    const completed = Boolean(data.completed) && user !== null && areAllQuestionsAnswered(answers);

    return {
      currentQuestionIndex,
      answers,
      user,
      completed,
    };
  } catch {
    clearQuizSessionStorageOnly();
    return createEmptySession();
  }
}

function clearQuizSessionStorageOnly(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(QUIZ_SESSION_KEY);
  } catch {
    // Abaikan bila storage tidak dapat diakses.
  }
}

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedSession: QuizSession = createEmptySession();

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeQuizSession(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === QUIZ_SESSION_KEY) {
        cachedRaw = undefined;
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    listeners.delete(listener);
  };
}

export function getQuizSessionSnapshot(): QuizSession {
  if (typeof window === "undefined") {
    return cachedSession;
  }

  let raw: string | null = null;
  try {
    raw = window.sessionStorage.getItem(QUIZ_SESSION_KEY);
  } catch {
    return cachedSession;
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSession = parseRawSession(raw);
  }

  return cachedSession;
}

export function getQuizSessionServerSnapshot(): QuizSession | null {
  return null;
}

export function saveQuizSession(session: QuizSession): void {
  cachedSession = session;
  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(session);
      window.sessionStorage.setItem(QUIZ_SESSION_KEY, serialized);
      cachedRaw = serialized;
    } catch {
      // Tetap perbarui snapshot di memori bila sessionStorage tidak tersedia.
    }
  }
  emitChange();
}

export function clearQuizSession(): void {
  cachedSession = createEmptySession();
  cachedRaw = null;
  clearQuizSessionStorageOnly();
  emitChange();
}
