import Link from "next/link";
import { ArrowRight, GraduationCap, ListChecks } from "lucide-react";
import { BenefitCardIcon } from "@/components/illustrations/benefit-illustration";
import { HeroAnimatedIllustration } from "@/components/illustrations/hero-animated-illustration";
import { HowStepIcon } from "@/components/illustrations/how-it-works-illustration";
import {
  ProblemCardIcon,
  ProblemStudentIllustration,
} from "@/components/illustrations/problem-illustration";
import { FaqSection } from "@/components/landing/faq-section";
import { StylePreviewSection } from "@/components/landing/style-preview-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import StrokeText from "@/components/StrokeText";
import { AnimatedContent } from "@/components/ui/animated-content";
import { HOW_IT_WORKS_STEPS, LANDING_BENEFITS, LANDING_PROBLEMS } from "@/data/landing";

const PROBLEM_ICON_VARIANTS = ["book", "map", "chart"] as const;
const BENEFIT_ICON_VARIANTS = ["preference", "categories", "tips", "exploration"] as const;
const STEP_ICON_VARIANTS = ["quiz", "identity", "insight"] as const;

const HERO_STRIP_ITEMS = [
  { href: "#gaya-belajar", label: "Visual", dot: "bg-primary" },
  { href: "#gaya-belajar", label: "Auditori", dot: "bg-secondary" },
  { href: "#gaya-belajar", label: "Kinestetik", dot: "bg-warning" },
  { href: "#cara-kerja", label: "8 Pertanyaan", dot: "bg-brand-navy" },
  { href: "#faq", label: "Gratis & Tanpa Akun", dot: "bg-success" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <SiteHeader />

      <main id="konten-utama" className="flex-1">
        {/* 1. Hero Section — Pure white canvas, frameless animated SVG + concise copy */}
        <section className="relative overflow-hidden bg-background py-10 sm:py-14 lg:flex lg:min-h-[calc(100svh-146px)] lg:items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#EEF4FF] opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 size-64 rounded-full bg-green-mint opacity-90"
          />

          <div className="relative mx-auto flex w-full max-w-[1120px] flex-col items-center justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:gap-14">
            <AnimatedContent
              trigger="mount"
              distance={28}
              duration={0.65}
              className="w-full max-w-[360px] shrink-0 sm:max-w-[440px] lg:w-[480px] lg:max-w-[480px]"
            >
              <HeroAnimatedIllustration />
            </AnimatedContent>

            <AnimatedContent
              trigger="mount"
              distance={28}
              delay={0.08}
              duration={0.65}
              className="flex w-full max-w-[480px] flex-col items-center text-
              
               lg:items-start lg:text-left"
            >
              <h1
                aria-label="Kenali cara belajarmu, temukan cara berkembangmu!"
                className="stroke-text--lg-left flex w-full flex-col items-center text-center lg:items-start lg:text-left"
              >
                <StrokeText
                  text="Kenali cara belajarmu,"
                  fillColor="#282E3E"
                  strokeColor="#4255FF"
                  strokeWidth={1.3}
                  drawDuration={0.95}
                  fillDelay={0.12}
                  stagger={0.03}
                  fontSize={44}
                  fontWeight={700}
                  fontFamily="var(--font-open-sans), system-ui, sans-serif"
                  letterSpacing={-0.8}
                  trigger="mount"
                  fillMode="wipe"
                />
                <StrokeText
                  text="temukan cara"
                  fillColor="#282E3E"
                  strokeColor="#4255FF"
                  strokeWidth={1.3}
                  drawDuration={0.9}
                  fillDelay={0.32}
                  stagger={0.03}
                  fontSize={44}
                  fontWeight={700}
                  fontFamily="var(--font-open-sans), system-ui, sans-serif"
                  letterSpacing={-0.8}
                  trigger="mount"
                  fillMode="wipe"
                  className="-mt-1.5"
                />
                <StrokeText
                  text="berkembangmu!"
                  fillColor="#E68A2E"
                  strokeColor="#E68A2E"
                  strokeWidth={1.4}
                  drawDuration={1.0}
                  fillDelay={0.5}
                  stagger={0.035}
                  fontSize={44}
                  fontWeight={700}
                  fontFamily="var(--font-open-sans), system-ui, sans-serif"
                  letterSpacing={-0.8}
                  trigger="mount"
                  fillMode="wipe"
                  className="-mt-1.5"
                />
              </h1>

              <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-text-secondary">
                Kuis singkat 8 pertanyaan untuk bantu siswa SMA dan mahasiswa pilih cara belajar
                yang paling nyaman.
              </p>

              <div className="mt-7 flex w-full max-w-[340px] flex-col gap-3">
                <Link
                  href="/quiz"
                  className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-[15px] font-semibold text-primary-foreground shadow-[0_2px_4px_0_rgba(40,46,62,0.1)] transition-[transform,background-color] duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px"
                >
                  Mulai Kuis Gratis
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>

                <a
                  href="#cara-kerja"
                  className="inline-flex h-[50px] w-full items-center justify-center rounded-full border-[1.5px] border-primary/50 bg-background px-6 text-[15px] font-semibold text-primary transition-colors duration-150 hover:bg-lilac-wash/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px"
                >
                  Lihat Cara Kerja
                </a>
              </div>

              <p className="mt-4 text-xs font-medium text-text-muted sm:text-[13px]">
                8 pertanyaan &nbsp;·&nbsp; 2–3 menit &nbsp;·&nbsp; Tanpa akun
              </p>
            </AnimatedContent>
          </div>
        </section>

        {/* Hero Bottom Anchor Strip */}
        <div className="border-y border-border bg-background">
          <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
            {HERO_STRIP_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.05em] uppercase text-text-muted transition-colors hover:text-brand-navy focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span aria-hidden="true" className={`size-2.5 rounded-full ${item.dot}`} />
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* 2. Problem Statement — Single white card over Soft Mint Green (#EAF9F0) */}
        <section id="masalah" className="scroll-mt-20 bg-green-mint py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
            <AnimatedContent distance={48} duration={0.7} threshold={0.12}>
              <div className="rounded-[24px] border border-border bg-background p-6 shadow-[0_4px_16px_0_rgba(40,46,62,0.1)] sm:p-10 lg:p-12">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF3E6] px-3.5 py-1.5 text-xs font-bold text-[#C26410]">
                      <span aria-hidden="true" className="size-2 rounded-full bg-[#E68A2E]" />
                      Kenapa BelajarPas?
                    </span>

                    <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-brand-navy sm:text-[32px] text-balance">
                      Belajar keras belum tentu pas kalau{" "}
                      <span className="relative inline-block text-[#E68A2E]">
                        caranya tidak cocok
                        <svg
                          viewBox="0 0 220 12"
                          fill="none"
                          aria-hidden="true"
                          className="mt-0.5 block h-2.5 w-full"
                        >
                          <path
                            d="M3 8.5C58 2.5 162 2 217 7.5"
                            stroke="#FFA95A"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </h2>

                    <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                      Banyak pelajar mencoba banyak metode sekaligus tanpa tahu titik awal yang pas
                      dengan ritme belajarnya.
                    </p>

                    <div className="max-w-[320px] pt-1">
                      <ProblemStudentIllustration />
                    </div>
                  </div>

                  <AnimatedContent
                    distance={30}
                    duration={0.6}
                    stagger={0.08}
                    threshold={0.15}
                    className="space-y-4 lg:col-span-7"
                  >
                    {LANDING_PROBLEMS.map((problem, index) => (
                      <div
                        key={problem.id}
                        className="flex flex-col gap-4 rounded-[16px] border border-border bg-surface-muted/50 p-5 sm:flex-row sm:items-center sm:gap-5"
                      >
                        <ProblemCardIcon variant={PROBLEM_ICON_VARIANTS[index] ?? "book"} />

                        <div className="min-w-0 flex-1 space-y-1 sm:border-l sm:border-border sm:pl-5">
                          <h3 className="text-base font-bold leading-snug text-brand-navy">
                            {problem.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-text-secondary">
                            {problem.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </AnimatedContent>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </section>

        {/* 3. Benefits — Single white card over BelajarPas Green (#29CC57) */}
        <section id="manfaat" className="scroll-mt-20 bg-green-brand py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
            <AnimatedContent distance={48} duration={0.7} threshold={0.12}>
              <div className="rounded-[24px] border border-border bg-background p-6 shadow-[0_4px_16px_0_rgba(40,46,62,0.1)] sm:p-10 lg:p-12">
                <div className="mx-auto max-w-2xl text-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-4 py-1.5 text-xs font-bold text-primary">
                    <GraduationCap className="size-4" aria-hidden="true" />
                    Apa yang kamu dapatkan?
                  </span>

                  <h2 className="mt-4 text-[26px] font-bold leading-[1.2] tracking-tight text-brand-navy sm:text-[32px] lg:text-[36px] text-balance">
                    Apa yang kamu dapatkan dari <span className="text-primary">BelajarPas</span>
                  </h2>

                  <p className="mx-auto mt-2.5 max-w-[46ch] text-sm leading-relaxed text-text-secondary sm:text-base">
                    Ringkas, terarah, dan langsung bisa dipraktikkan hari ini.
                  </p>
                </div>

                <AnimatedContent
                  distance={30}
                  duration={0.6}
                  stagger={0.08}
                  threshold={0.15}
                  className="mt-9 grid gap-4 md:grid-cols-2"
                >
                  {LANDING_BENEFITS.map((benefit, index) => (
                    <div
                      key={benefit.id}
                      className="flex flex-col gap-4 rounded-[18px] border border-border bg-surface-muted/45 p-5 sm:flex-row sm:items-center"
                    >
                      <BenefitCardIcon variant={BENEFIT_ICON_VARIANTS[index] ?? "preference"} />

                      <div className="min-w-0 flex-1 space-y-1">
                        <h3 className="text-base font-bold leading-snug text-brand-navy sm:text-[17px]">
                          {benefit.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-text-secondary">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </AnimatedContent>
              </div>
            </AnimatedContent>
          </div>
        </section>

        {/* 4. How It Works — Single white card over Lilac Wash (#EDEFFF) */}
        <section id="cara-kerja" className="scroll-mt-20 bg-lilac-wash py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
            <AnimatedContent distance={48} duration={0.7} threshold={0.12}>
              <div className="rounded-[24px] border border-border bg-background p-6 shadow-[0_4px_16px_0_rgba(40,46,62,0.1)] sm:p-10 lg:p-12">
                <div className="mx-auto max-w-2xl text-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-4 py-1.5 text-xs font-bold text-primary">
                    <ListChecks className="size-4" aria-hidden="true" />
                    Cara Kerja
                  </span>

                  <h2 className="mt-4 text-[26px] font-bold leading-[1.2] tracking-tight text-brand-navy sm:text-[32px] lg:text-[36px] text-balance">
                    Selesai dalam <span className="text-primary">3 langkah singkat</span>
                  </h2>

                  <p className="mx-auto mt-2.5 max-w-[44ch] text-sm leading-relaxed text-text-secondary sm:text-base">
                    Tanpa login—ikuti alurnya sampai rekomendasi siap kamu coba.
                  </p>
                </div>

                <AnimatedContent
                  distance={30}
                  duration={0.6}
                  stagger={0.08}
                  threshold={0.15}
                  className="mt-9 grid gap-4 md:grid-cols-3"
                >
                  {HOW_IT_WORKS_STEPS.map((item, index) => (
                    <div
                      key={item.step}
                      className="flex flex-col gap-4 rounded-[18px] border border-border bg-surface-muted/45 p-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <HowStepIcon variant={STEP_ICON_VARIANTS[index] ?? "quiz"} />
                        <span className="inline-flex h-7 items-center rounded-full bg-brand-navy px-3 text-xs font-bold tabular-nums text-white">
                          Langkah {item.step}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-brand-navy sm:text-[17px]">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-text-secondary">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </AnimatedContent>
              </div>
            </AnimatedContent>
          </div>
        </section>

        {/* 5. Learning Style Preview — Single white card over Fresh Sage Green (#D5F5E0) */}
        <StylePreviewSection />

        {/* 6. FAQ — Single white card over Chalk Canvas (#F6F7FB) */}
        <FaqSection />

        {/* 7. Final CTA — Single white card over Deep BelajarPas Green (#1FA847) */}
        <section className="bg-green-deep py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
            <AnimatedContent distance={48} duration={0.7} threshold={0.12}>
              <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-border bg-background p-7 shadow-[0_4px_16px_0_rgba(40,46,62,0.1)] sm:p-10 lg:flex-row lg:items-center lg:p-12">
                <div className="max-w-xl space-y-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF9F0] px-3.5 py-1 text-xs font-bold text-[#15803D]">
                    <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                    Gratis · 2–3 Menit
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-brand-navy sm:text-[32px] text-balance">
                    Siap kenali preferensi belajarmu?
                  </h2>
                  <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                    Jawab 8 pertanyaan singkat sekarang dan dapatkan tips belajar yang pas.
                  </p>
                </div>

                <Link
                  href="/quiz"
                  className="inline-flex h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-7 text-[15px] font-semibold text-primary-foreground shadow-[0_2px_4px_0_rgba(40,46,62,0.1)] transition-[transform,background-color] duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px"
                >
                  Mulai Kuis Sekarang
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </AnimatedContent>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <SiteFooter />
    </div>
  );
}
