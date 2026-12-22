import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Layers, Lightbulb } from "lucide-react";
import { HeroLearningIllustration } from "@/components/illustrations/landing-illustrations";
import { FaqSection } from "@/components/landing/faq-section";
import { StylePreviewSection } from "@/components/landing/style-preview-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HOW_IT_WORKS_STEPS, LANDING_BENEFITS, LANDING_PROBLEMS } from "@/data/landing";

const BENEFIT_ICONS = [Compass, Layers, Lightbulb, BookOpen];

const BENEFIT_ACCENT_STYLES = {
  blue: "bg-[#EEF2FF] text-primary",
  purple: "bg-secondary-soft text-[#7C3AED]",
  orange: "bg-[#FFF4E8] text-[#B45309]",
  green: "bg-[#E9FAF0] text-[#15803D]",
};

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <SiteHeader />

      <main id="konten-utama" className="flex-1">
        {/* 1. Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
            <div className="space-y-6 lg:col-span-6">
              <h1 className="text-[36px] font-bold leading-[1.14] tracking-tight text-brand-navy sm:text-[46px] lg:text-[52px] text-balance">
                Kenali Cara Belajarmu, Temukan Cara Berkembangmu.
              </h1>

              <p className="max-w-[54ch] text-base leading-relaxed text-text-secondary sm:text-lg">
                Setiap orang punya preferensi belajar yang berbeda. Kenali kecenderunganmu melalui
                kuis interaktif singkat dan temukan cara belajar yang paling nyaman untuk kamu
                eksplorasi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/quiz"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px"
                >
                  Mulai Kuis Gratis
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>

                <a
                  href="#cara-kerja"
                  className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-border bg-background px-5 text-sm font-semibold text-brand-slate transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Lihat Cara Kerja
                </a>
              </div>

              <p className="text-sm font-medium text-text-muted">
                8 pertanyaan singkat &nbsp;•&nbsp; Estimasi 2–3 menit &nbsp;•&nbsp; Tanpa registrasi
                akun
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroLearningIllustration />
            </div>
          </div>
        </section>

        {/* 2. Problem Statement */}
        <section
          id="masalah"
          className="scroll-mt-20 border-y border-border bg-surface-muted py-16 sm:py-20"
        >
          <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl text-balance">
                Belajar keras belum tentu terasa pas kalau caranya tidak cocok
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                Banyak siswa SMA dan mahasiswa mencoba berbagai metode sekaligus tanpa tahu titik
                awal yang paling sesuai dengan ritme belajar mereka sendiri.
              </p>
            </div>

            <div className="divide-y divide-border border-t border-border lg:col-span-7 lg:border-t-0">
              {LANDING_PROBLEMS.map((problem) => (
                <div key={problem.id} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="text-base font-semibold text-brand-navy sm:text-lg">
                    {problem.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {problem.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Benefits / Value Proposition */}
        <section id="manfaat" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl text-balance">
                Apa yang kamu dapatkan dari BelajarPas
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                Dirancang ringkas dan terarah agar kamu langsung membawa pulang gambaran belajar
                yang bisa dipraktikkan hari ini.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {LANDING_BENEFITS.map((benefit, index) => {
                const Icon = BENEFIT_ICONS[index];
                return (
                  <div
                    key={benefit.id}
                    className="rounded-[14px] border border-border bg-background p-6 transition-colors duration-150 hover:border-brand-navy/25"
                  >
                    <div
                      className={`inline-flex size-10 items-center justify-center rounded-[10px] ${BENEFIT_ACCENT_STYLES[benefit.accent]}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-brand-navy">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. How It Works */}
        <section
          id="cara-kerja"
          className="scroll-mt-20 border-y border-border bg-surface-muted py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl text-balance">
                Cara kerja kuis dalam 3 langkah sederhana
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                Tidak perlu login atau mengisi survei panjang. Ikuti alurnya dari awal hingga
                rekomendasi siap dibaca.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="relative rounded-[14px] border border-border bg-background p-6"
                >
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-md bg-brand-navy px-2.5 text-xs font-bold tabular-nums text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-brand-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Learning Style Preview */}
        <StylePreviewSection />

        {/* 6. FAQ */}
        <FaqSection />

        {/* 7. Final CTA */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col items-start justify-between gap-8 rounded-[20px] bg-surface-brand px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-3">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-balance">
                  Yuk, Kenali Preferensi Belajarmu!
                </h2>
                <p className="text-base leading-relaxed text-white/80">
                  Jawab 8 pertanyaan singkat sekarang dan temukan kombinasi aktivitas belajar yang
                  paling nyaman untuk dicoba pada sesi belajarmu berikutnya.
                </p>
              </div>

              <Link
                href="/quiz"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[10px] bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-px"
              >
                Mulai Kuis Sekarang
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <SiteFooter />
    </div>
  );
}
