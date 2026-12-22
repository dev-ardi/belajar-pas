import type { Metadata } from "next";
import { ResultClient } from "@/components/result/result-client";

export const metadata: Metadata = {
  title: "Hasil Gaya Belajar — BelajarPas",
  description:
    "Lihat hasil kuis gaya belajar, perbandingan skor Visual, Auditori, dan Kinestetik, serta tips belajar yang dipersonalisasi.",
};

export default function QuizResultPage() {
  return <ResultClient />;
}
