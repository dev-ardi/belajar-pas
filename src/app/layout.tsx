import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BelajarPas — Kuis Gaya Belajar",
  description:
    "Kenali preferensi belajar Visual, Auditori, atau Kinestetik melalui kuis interaktif singkat dan temukan rekomendasi aktivitas belajar yang sesuai.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${openSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
