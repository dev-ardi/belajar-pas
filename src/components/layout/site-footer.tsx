import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";

export function SiteFooter() {
  return (
    <footer className="bg-surface-brand text-white">
      <div className="mx-auto w-full max-w-[1160px] px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-3">
            <BrandMark inverted />
            <p className="text-sm leading-relaxed text-white/80">
              Kuis gaya belajar interaktif untuk siswa SMA dan mahasiswa. Kenali preferensi belajar
              Visual, Auditori, atau Kinestetik dan temukan aktivitas belajar yang nyaman dicoba.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <Link
              href="/#masalah"
              className="text-white/85 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Kenapa Penting
            </Link>
            <Link
              href="/#cara-kerja"
              className="text-white/85 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Cara Kerja
            </Link>
            <Link
              href="/#gaya-belajar"
              className="text-white/85 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Gaya Belajar
            </Link>
            <Link
              href="/#faq"
              className="text-white/85 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              FAQ
            </Link>
            <Link
              href="/quiz"
              className="font-semibold text-white underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Mulai Kuis
            </Link>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs leading-relaxed text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Disclaimer: BelajarPas adalah aplikasi demonstrasi edukatif. Hasil kuis menggambarkan
            kecenderungan preferensi belajar, bukan diagnosis psikologis atau penilaian akademik.
          </p>
          <p className="shrink-0 text-white/60">Data sesi hanya disimpan sementara di browser.</p>
        </div>
      </div>
    </footer>
  );
}
