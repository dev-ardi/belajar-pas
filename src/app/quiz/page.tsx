import type { Metadata } from "next";
import { QuizClient } from "@/components/quiz/quiz-client";

export const metadata: Metadata = {
  title: "Kuis Gaya Belajar — BelajarPas",
  description:
    "Jawab 8 pertanyaan interaktif BelajarPas untuk mengenali kecenderungan gaya belajar Visual, Auditori, atau Kinestetik.",
};

export default function QuizPage() {
  return <QuizClient />;
}
