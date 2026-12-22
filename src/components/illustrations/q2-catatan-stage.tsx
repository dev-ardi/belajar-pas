"use client";

import { useState } from "react";
import { CheckCircle2, Headphones, PenTool, Zap } from "lucide-react";
import { TextType } from "@/components/ui/text-type";

type SceneMode = "default" | "a" | "b" | "c";

interface Q2CatatanStageProps {
  mode: SceneMode;
}

function DefaultCatatanScene() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 440 198"
        fill="none"
        role="img"
        aria-label="Ilustrasi suasana kelas cepat dengan papan tulis Kimia Larutan dan buku catatan terbuka"
        className="h-auto w-full"
      >
        {/* Classroom board */}
        <rect x="20" y="12" width="400" height="96" rx="14" fill="#282E3E" />
        <text
          x="38"
          y="36"
          fill="#FFA95A"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          DI DALAM KELAS · PENYAMPAIAN CEPAT
        </text>
        <text
          x="38"
          y="58"
          fill="#FFFFFF"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Kimia Larutan: Elektrolit &amp; Non-Elektrolit
        </text>
        <text
          x="38"
          y="78"
          fill="#CBD5E1"
          fontSize="10.5"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          NaCl → Na⁺ + Cl⁻ (α=1) | CH₃COOH ⇌ H⁺ + CH₃COO⁻ | Gula (α=0)
        </text>

        {/* Open notebook resting on desk */}
        <g transform="translate(86, 98)">
          <rect x="0" y="8" width="268" height="82" rx="12" fill="#CBD5E1" opacity="0.45" />
          <rect
            x="0"
            y="0"
            width="268"
            height="82"
            rx="12"
            fill="#FFFFFF"
            stroke="#282E3E"
            strokeWidth="2"
          />
          <line x1="134" y1="0" x2="134" y2="82" stroke="#D9DDE8" strokeWidth="2" />
          {/* Left page placeholder lines */}
          <rect x="18" y="18" width="76" height="6" rx="3" fill="#4255FF" opacity="0.65" />
          <rect x="18" y="32" width="96" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="18" y="44" width="84" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="18" y="56" width="66" height="5" rx="2.5" fill="#E2E8F0" />
          {/* Right page placeholder lines */}
          <rect x="152" y="18" width="68" height="6" rx="3" fill="#9D62FF" opacity="0.65" />
          <rect x="152" y="32" width="94" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="152" y="44" width="78" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="152" y="56" width="88" height="5" rx="2.5" fill="#FFA95A" opacity="0.55" />
        </g>
      </svg>
    </div>
  );
}

function VisualHandwrittenNotes() {
  return (
    <div
      className="relative mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl border border-slate-300/90 bg-[#FFFEFA] shadow-xs"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Spiral notebook rings on left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-3 left-2 flex flex-col justify-between"
      >
        {Array.from({ length: 8 }).map((_, idx) => (
          <span
            key={idx}
            className="block h-2.5 w-3.5 rounded-full border-2 border-slate-700 bg-slate-100"
          />
        ))}
      </div>

      <div className="py-4 pr-4 pl-9 sm:py-5 sm:pr-6 sm:pl-11">
        {/* Handwritten notebook title */}
        <div className="flex flex-wrap items-center gap-2.5 border-b-2 border-slate-800/80 pb-2">
          <span className="rounded-md border-2 border-slate-800 bg-white px-2 py-0.5 font-hand text-sm font-bold text-slate-900">
            BAB 1
          </span>
          <h2 className="font-hand text-2xl font-bold leading-none text-slate-900 sm:text-3xl">
            <TextType text="Kimia Larutan & Daya Hantar" speedMs={28} />
          </h2>
        </div>

        {/* Two-column notebook layout matching reference photo */}
        <div className="mt-3.5 grid gap-4 sm:grid-cols-12 sm:gap-0">
          {/* Left Notebook Column: Mini sketch + boxed cause-effect */}
          <div className="space-y-3 sm:col-span-6 sm:border-r-2 sm:border-slate-700/75 sm:pr-4">
            <p className="inline-block border-b-2 border-[#C2410C]/70 font-hand text-lg font-bold text-slate-900">
              A. Komponen Larutan
            </p>

            {/* Hand-drawn style 2 beaker sketches like reference photo */}
            <svg
              viewBox="0 0 220 76"
              fill="none"
              role="img"
              aria-label="Sketsa tulisan tangan gelas air pelarut dan air ditambah NaCl larutan"
              className="h-auto w-full max-w-[220px]"
            >
              {/* Beaker 1: Air (Pelarut) */}
              <rect
                x="12"
                y="10"
                width="66"
                height="36"
                rx="4"
                fill="#FFFFFF"
                stroke="#282E3E"
                strokeWidth="1.8"
              />
              <path d="M13 24Q28 20 45 24T77 24V45H13V24Z" fill="#DBEAFE" />
              <path
                d="M45 48V58M41 54L45 58L49 54"
                stroke="#282E3E"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <text
                x="45"
                y="71"
                textAnchor="middle"
                fill="#282E3E"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-handwriting), cursive"
              >
                Air (pelarut)
              </text>

              {/* Beaker 2: Air + NaCl (Larutan) */}
              <rect
                x="124"
                y="10"
                width="76"
                height="36"
                rx="4"
                fill="#FFFFFF"
                stroke="#282E3E"
                strokeWidth="1.8"
              />
              <path d="M125 24Q144 20 162 24T199 24V45H125V24Z" fill="#FED7AA" opacity="0.8" />
              <circle cx="144" cy="34" r="3" fill="#4255FF" />
              <circle cx="164" cy="38" r="3" fill="#29CC57" />
              <circle cx="182" cy="33" r="3" fill="#4255FF" />
              <path
                d="M162 48V58M158 54L162 58L166 54"
                stroke="#282E3E"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <text
                x="162"
                y="71"
                textAnchor="middle"
                fill="#282E3E"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-handwriting), cursive"
              >
                Air + NaCl (larutan)
              </text>
            </svg>

            {/* Red-boxed handwritten callout */}
            <div className="rounded-lg border-2 border-[#DC2626]/70 bg-[#FEF2F2]/60 px-3 py-2 font-hand text-base leading-snug text-slate-900">
              <p className="font-bold">
                <TextType text="Ion bebas banyak ⇒ Lampu terang!" speedMs={24} startDelayMs={550} />
              </p>
              <p className="mt-0.5 text-slate-700">
                <TextType
                  text="Tanpa ion (gula) ⇒ Lampu padam"
                  speedMs={24}
                  startDelayMs={1350}
                  showCursor={false}
                />
              </p>
            </div>
          </div>

          {/* Right Notebook Column: Color-coded handwritten formulas */}
          <div className="space-y-2.5 sm:col-span-6 sm:pl-4">
            <p className="inline-block border-b-2 border-primary/70 font-hand text-lg font-bold text-slate-900">
              B. Jenis &amp; Reaksi Ion
            </p>

            <div className="space-y-2 font-hand text-[17px] leading-snug text-slate-900">
              <div className="rounded-md bg-[#EEF4FF]/80 px-2.5 py-1.5">
                <span className="font-bold text-primary">1. Elektrolit Kuat (α = 1)</span>
                <p>
                  <TextType
                    text="NaCl → Na⁺ + Cl⁻  [Terang]"
                    speedMs={22}
                    startDelayMs={900}
                    showCursor={false}
                  />
                </p>
              </div>

              <div className="rounded-md bg-[#F3EEFF]/80 px-2.5 py-1.5">
                <span className="font-bold text-[#7C3AED]">
                  2. Elektrolit Lemah (0 &lt; α &lt; 1)
                </span>
                <p>
                  <TextType
                    text="CH₃COOH ⇌ CH₃COO⁻ + H⁺ [Redup]"
                    speedMs={22}
                    startDelayMs={1500}
                    showCursor={false}
                  />
                </p>
              </div>

              <div className="rounded-md border border-[#DC2626]/60 bg-white/90 px-2.5 py-1.5">
                <span className="font-bold text-[#C2410C]">3. Non-Elektrolit (α = 0)</span>
                <p>
                  <TextType
                    text="Gula (C₁₂H₂₂O₁₁) → molekul netral"
                    speedMs={22}
                    startDelayMs={2150}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditorySummaryPoints() {
  const points = [
    {
      label: "Inti Materi",
      text: "Larutan adalah campuran homogen antara zat terlarut dan pelarut air (H₂O).",
      dot: "bg-primary",
    },
    {
      label: "Elektrolit Kuat",
      text: "Garam dapur (NaCl) terurai sempurna jadi ion bebas, sehingga lampu uji menyala terang.",
      dot: "bg-success",
    },
    {
      label: "Elektrolit Lemah",
      text: "Asam cuka (CH₃COOH) hanya terionisasi sebagian, membuat nyala lampu redup.",
      dot: "bg-secondary",
    },
    {
      label: "Non-Elektrolit",
      text: "Gula tidak pecah menjadi ion di dalam air, jadi tidak bisa menghantarkan listrik.",
      dot: "bg-warning",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#F3EEFF] text-[#7C3AED]">
            <Headphones className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold text-brand-navy">
              Rangkuman Poin dari 10 Detik Penjelasan Guru
            </p>
            <p className="text-[11px] text-slate-500">
              Disimak secara lisan lalu diringkas ulang dengan kalimat sendiri
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[#F3EEFF] px-2.5 py-0.5 text-[11px] font-bold text-[#7C3AED]">
          4 Poin Utama
        </span>
      </div>

      <ul className="mt-3.5 space-y-2.5">
        {points.map((item) => (
          <li
            key={item.label}
            className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/75 px-3.5 py-2.5"
          >
            <span
              aria-hidden="true"
              className={`mt-1.5 size-2.5 shrink-0 rounded-full ${item.dot}`}
            />
            <div className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
              <span className="font-bold text-brand-navy">{item.label}: </span>
              {item.text}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function KinestheticFormulaSheet() {
  const [picked, setPicked] = useState<"strong" | "none" | null>(null);

  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-warning/50 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#FFF4E8] text-[#C26410]">
            <Zap className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold text-brand-navy">
              Catatan Kilat: Poin Inti &amp; Rumus Kimia Larutan
            </p>
            <p className="text-[11px] text-slate-500">
              Padat, tanpa paragraf panjang—langsung siap dipakai latihan soal
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4E8] px-2.5 py-0.5 text-[11px] font-bold text-[#C26410]">
          <PenTool className="size-3" aria-hidden="true" />
          Rumus Inti
        </span>
      </div>

      {/* Compact Core Bullets + Formula Grid */}
      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Poin Penting
          </p>
          <ul className="mt-1.5 space-y-1 text-xs font-semibold text-brand-navy">
            <li>• Larutan = Zat Terlarut + Air (H₂O)</li>
            <li>• Listrik mengalir jika ada ion bebas</li>
            <li>• Derajat ionisasi: α = mol terurai / mol awal</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-[#EEF4FF]/60 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wide text-primary">Rumus Reaksi</p>
          <div className="mt-1.5 space-y-1 font-mono text-[11.5px] font-semibold text-brand-navy">
            <p>NaCl → Na⁺ + Cl⁻ (α = 1)</p>
            <p>CH₃COOH ⇌ CH₃COO⁻ + H⁺</p>
            <p>C₁₂H₂₂O₁₁ → tetap molekul (α = 0)</p>
          </div>
        </div>
      </div>

      {/* Quick 1-click practice check */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-warning/70 bg-[#FFF9F0] px-3.5 py-2.5">
        <p className="text-xs font-semibold text-brand-navy">
          Uji cepat: <span className="font-mono">HCl</span> (asam kuat) tergolong apa?
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPicked("strong")}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              picked === "strong"
                ? "border-success bg-success text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-primary"
            }`}
          >
            Elektrolit Kuat (α = 1)
          </button>
          <button
            type="button"
            onClick={() => setPicked("none")}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              picked === "none"
                ? "border-destructive bg-destructive text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-primary"
            }`}
          >
            Non-Elektrolit (α = 0)
          </button>
        </div>
        {picked && (
          <p className="flex w-full items-center gap-1.5 text-[11.5px] font-semibold text-brand-navy">
            <CheckCircle2
              className={`size-3.5 shrink-0 ${picked === "strong" ? "text-success" : "text-warning"}`}
              aria-hidden="true"
            />
            {picked === "strong"
              ? "Tepat! HCl terionisasi sempurna (H⁺ + Cl⁻) sehingga lampu menyala terang."
              : "Belum tepat—HCl adalah asam kuat yang terionisasi sempurna (α = 1)."}
          </p>
        )}
      </div>
    </div>
  );
}

export function Q2CatatanStage({ mode }: Q2CatatanStageProps) {
  if (mode === "a") return <VisualHandwrittenNotes />;
  if (mode === "b") return <AuditorySummaryPoints />;
  if (mode === "c") return <KinestheticFormulaSheet />;
  return <DefaultCatatanScene />;
}
