import type { Metadata } from "next";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "BelajarPas — Kuis Gaya Belajar",
  description:
    "Kenali preferensi belajar Visual, Auditori, atau Kinestetik melalui kuis interaktif singkat dan temukan rekomendasi aktivitas belajar yang sesuai.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
