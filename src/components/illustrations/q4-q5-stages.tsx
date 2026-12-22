"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { VoicePlayerBar } from "@/components/illustrations/voice-player-bar";

type SceneMode = "default" | "a" | "b" | "c";

/* ============================================================================
 * Q4 — BELAJAR KELOMPOK (BIOLOGI: FOTOSINTESIS)
 * ========================================================================== */

function Q4Default() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 440 190"
        fill="none"
        role="img"
        aria-label="Ilustrasi belajar kelompok membahas materi Biologi Fotosintesis"
        className="h-auto w-full"
      >
        <rect
          x="20"
          y="12"
          width="400"
          height="166"
          rx="16"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.5"
        />
        <path d="M20 28C20 19 27 12 36 12H404C413 12 420 19 420 28V44H20V28Z" fill="#282E3E" />
        <circle cx="40" cy="28" r="4" fill="#29CC57" />
        <text
          x="52"
          y="32"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          BELAJAR KELOMPOK · BIOLOGI: FOTOSINTESIS
        </text>
        {/* Leaf + Sun motif */}
        <circle cx="96" cy="96" r="24" fill="#FFF4E8" stroke="#FFA95A" strokeWidth="2" />
        <circle cx="96" cy="96" r="11" fill="#FFA95A" />
        <path
          d="M132 108C144 82 178 76 196 92C184 118 152 126 132 108Z"
          fill="#EAF9F0"
          stroke="#29CC57"
          strokeWidth="2"
        />
        <path d="M134 108L188 94" stroke="#29CC57" strokeWidth="1.8" strokeLinecap="round" />

        <rect
          x="218"
          y="66"
          width="178"
          height="84"
          rx="12"
          fill="#F6F7FB"
          stroke="#D9DDE8"
          strokeWidth="1.4"
        />
        <text
          x="307"
          y="92"
          textAnchor="middle"
          fill="#282E3E"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
        </text>
        <text
          x="307"
          y="114"
          textAnchor="middle"
          fill="#586380"
          fontSize="10"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Bagaimana peran favoritmu saat
        </text>
        <text
          x="307"
          y="130"
          textAnchor="middle"
          fill="#586380"
          fontSize="10"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          membedah bab ini bareng teman?
        </text>
      </svg>
    </div>
  );
}

function Q4Visual() {
  return (
    <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-primary/35 bg-white p-4 shadow-xs sm:p-5">
      <p className="text-center text-xs font-bold uppercase tracking-wide text-primary">
        Papan Bagan Kelompok · Alur Fotosintesis
      </p>
      <div className="mt-3 grid items-center gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-warning/50 bg-[#FFF4E8]/80 p-3 text-center">
          <span className="text-[11px] font-bold text-[#C26410]">1. Bahan Masuk</span>
          <p className="mt-1 font-mono text-xs font-bold text-brand-navy">Cahaya + 6CO₂ + 6H₂O</p>
          <p className="mt-0.5 text-[11px] text-slate-600">Diserap daun &amp; akar</p>
        </div>

        <div className="rounded-xl border-2 border-success/60 bg-[#EAF9F0] p-3 text-center">
          <span className="text-[11px] font-bold text-[#15803D]">2. Proses di Kloroplas</span>
          <p className="mt-1 text-xs font-bold text-brand-navy">Reaksi Terang → Siklus Calvin</p>
          <p className="mt-0.5 text-[11px] text-slate-600">Mengubah energi cahaya jadi kimia</p>
        </div>

        <div className="rounded-xl border border-primary/40 bg-[#EEF4FF]/80 p-3 text-center">
          <span className="text-[11px] font-bold text-primary">3. Hasil Akhir</span>
          <p className="mt-1 font-mono text-xs font-bold text-brand-navy">C₆H₁₂O₆ + 6O₂</p>
          <p className="mt-0.5 text-[11px] text-slate-600">Glukosa &amp; oksigen</p>
        </div>
      </div>
    </div>
  );
}

function Q4Auditory() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <div className="mb-3 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
        <MessageCircle className="size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <strong className="text-brand-navy">Teman bertanya:</strong> “Kenapa tanaman butuh cahaya
          matahari untuk fotosintesis?”
        </span>
      </div>
      <VoicePlayerBar
        badgeLabel="Diskusi Kelompok · Tanya Jawab Lisan"
        script="Karena cahaya matahari dipakai di reaksi terang untuk memecah molekul air menjadi oksigen dan energi ATP. Energi inilah yang lanjut dipakai di siklus Calvin untuk membentuk glukosa."
        speakerNote="Saling menjelaskan secara lisan menguji pemahamanmu"
      />
    </div>
  );
}

function Q4Kinesthetic() {
  const [reactant, setReactant] = useState<string | null>(null);
  const [product, setProduct] = useState<string | null>(null);
  const isComplete = reactant === "6CO₂" && product === "6O₂";

  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-warning/50 bg-white p-4 shadow-xs sm:p-5">
      <p className="text-xs font-bold text-brand-navy">
        Simulasi Kelompok: Lengkapi persamaan fotosintesis dengan mengklik chip di bawah!
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-slate-50 px-3 py-3 font-mono text-xs font-bold text-brand-navy sm:text-sm">
        <span
          className={`rounded-lg border-2 px-2.5 py-1 ${
            reactant === "6CO₂"
              ? "border-success bg-[#EAF9F0] text-[#15803D]"
              : reactant
                ? "border-destructive bg-red-50 text-destructive"
                : "border-dashed border-primary bg-white text-primary"
          }`}
        >
          {reactant ?? "[ ? ]"}
        </span>
        <span>+ 6H₂O → C₆H₁₂O₆ +</span>
        <span
          className={`rounded-lg border-2 px-2.5 py-1 ${
            product === "6O₂"
              ? "border-success bg-[#EAF9F0] text-[#15803D]"
              : product
                ? "border-destructive bg-red-50 text-destructive"
                : "border-dashed border-warning bg-white text-[#C26410]"
          }`}
        >
          {product ?? "[ ? ]"}
        </span>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-slate-500">Pilih bahan masuk (kiri):</span>
          <div className="flex flex-wrap gap-1.5">
            {["6CO₂", "NaCl"].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setReactant(opt)}
                className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                  reactant === opt
                    ? "border-primary bg-primary text-white"
                    : "border-slate-200 bg-white text-brand-navy hover:border-primary"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-slate-500">Pilih gas hasil (kanan):</span>
          <div className="flex flex-wrap gap-1.5">
            {["6O₂", "N₂"].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setProduct(opt)}
                className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                  product === opt
                    ? "border-primary bg-primary text-white"
                    : "border-slate-200 bg-white text-brand-navy hover:border-primary"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {(reactant || product) && (
        <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-brand-navy">
          <CheckCircle2
            className={`size-4 shrink-0 ${isComplete ? "text-success" : "text-warning"}`}
            aria-hidden="true"
          />
          {isComplete
            ? "Tepat! 6CO₂ + 6H₂O menghasilkan Glukosa (C₆H₁₂O₆) + 6O₂."
            : "Coba pilih 6CO₂ sebagai bahan masuk dan 6O₂ sebagai oksigen hasil."}
        </p>
      )}
    </div>
  );
}

export function Q4FotosintesisStage({ mode }: { mode: SceneMode }) {
  if (mode === "a") return <Q4Visual />;
  if (mode === "b") return <Q4Auditory />;
  if (mode === "c") return <Q4Kinesthetic />;
  return <Q4Default />;
}

/* ============================================================================
 * Q5 — ALAT & APLIKASI BARU (MATEMATIKA: GRAFIK FUNGSI y = mx + c)
 * ========================================================================== */

function Q5Default() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 440 190"
        fill="none"
        role="img"
        aria-label="Ilustrasi aplikasi kalkulator grafik matematika yang baru pertama kali dibuka"
        className="h-auto w-full"
      >
        <rect
          x="20"
          y="12"
          width="400"
          height="166"
          rx="16"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.5"
        />
        <path d="M20 28C20 19 27 12 36 12H404C413 12 420 19 420 28V44H20V28Z" fill="#282E3E" />
        <circle cx="38" cy="28" r="3.5" fill="#EF4444" />
        <circle cx="50" cy="28" r="3.5" fill="#FFA95A" />
        <circle cx="62" cy="28" r="3.5" fill="#29CC57" />
        <text
          x="80"
          y="32"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          APLIKASI BARU · KALKULATOR GRAFIK y = mx + c
        </text>

        <rect
          x="38"
          y="60"
          width="130"
          height="98"
          rx="10"
          fill="#F6F7FB"
          stroke="#D9DDE8"
          strokeWidth="1.4"
        />
        <rect
          x="50"
          y="74"
          width="90"
          height="16"
          rx="5"
          fill="#EEF4FF"
          stroke="#4255FF"
          strokeWidth="1.2"
        />
        <text
          x="95"
          y="85.5"
          textAnchor="middle"
          fill="#4255FF"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          y = 1x + 0
        </text>
        <rect x="50" y="102" width="106" height="8" rx="4" fill="#D9DDE8" />
        <circle cx="96" cy="106" r="6" fill="#4255FF" />
        <rect x="50" y="124" width="106" height="8" rx="4" fill="#D9DDE8" />
        <circle cx="114" cy="128" r="6" fill="#FFA95A" />

        {/* Coordinate grid */}
        <rect
          x="184"
          y="60"
          width="216"
          height="98"
          rx="10"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.4"
        />
        <line x1="292" y1="64" x2="292" y2="154" stroke="#939BB4" strokeWidth="1.5" />
        <line x1="190" y1="109" x2="394" y2="109" stroke="#939BB4" strokeWidth="1.5" />
        <line
          x1="230"
          y1="150"
          x2="354"
          y2="68"
          stroke="#4255FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function Q5Visual() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-primary/35 bg-white p-4 shadow-xs sm:p-5">
      <p className="text-xs font-bold text-primary">
        Panduan Visual Berlabel · Cara Pakai Kalkulator Grafik
      </p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-primary/30 bg-[#EEF4FF]/70 p-3">
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
            1
          </span>
          <p className="mt-2 text-xs font-bold text-brand-navy">Kolom Rumus</p>
          <p className="mt-0.5 text-[11px] text-slate-600">
            Ketik fungsi linear <span className="font-mono font-bold">y = mx + c</span> di panel
            kiri.
          </p>
        </div>
        <div className="rounded-xl border border-warning/40 bg-[#FFF4E8]/75 p-3">
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#E68A2E] text-xs font-bold text-white">
            2
          </span>
          <p className="mt-2 text-xs font-bold text-brand-navy">Atur Parameter</p>
          <p className="mt-0.5 text-[11px] text-slate-600">
            Nilai <span className="font-mono font-bold">m</span> mengubah kemiringan,{" "}
            <span className="font-mono font-bold">c</span> menggeser naik-turun.
          </p>
        </div>
        <div className="rounded-xl border border-success/50 bg-[#EAF9F0]/80 p-3">
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-success text-xs font-bold text-white">
            3
          </span>
          <p className="mt-2 text-xs font-bold text-brand-navy">Amati Garis</p>
          <p className="mt-0.5 text-[11px] text-slate-600">
            Titik potong sumbu-Y langsung muncul di bidang koordinat kanan.
          </p>
        </div>
      </div>
    </div>
  );
}

function Q5Auditory() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <VoicePlayerBar
        badgeLabel="Arahan Singkat Teman · Voice Note"
        script="Gampang banget pakainya! Kamu tinggal ketik persamaan y sama dengan m x tambah c di kiri. Kalau m kamu perbesar, garisnya makin curam. Kalau c kamu ubah, garisnya naik atau turun di sumbu Y."
        speakerNote="Penjelasan lisan singkat dari teman sebelum mulai mencoba"
      />
    </div>
  );
}

function Q5Kinesthetic() {
  const [slope, setSlope] = useState<number>(1);
  const [intercept, setIntercept] = useState<number>(0);

  // Map math coords x in [-4, 4], y in [-4, 4] to SVG box [10..210] x [10..150]
  const toSvgX = (x: number) => 110 + x * 24;
  const toSvgY = (y: number) => 80 - y * 16;

  const x1 = -4;
  const y1 = slope * x1 + intercept;
  const x2 = 4;
  const y2 = slope * x2 + intercept;

  return (
    <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-warning/50 bg-white p-4 shadow-xs sm:p-5">
      <div className="grid items-center gap-4 sm:grid-cols-12">
        <div className="sm:col-span-6">
          <svg
            viewBox="0 0 220 160"
            fill="none"
            role="img"
            aria-label={`Grafik interaktif garis y = ${slope}x + ${intercept}`}
            className="h-auto w-full rounded-xl border border-slate-200 bg-slate-50"
          >
            {/* Grid lines */}
            {[-2, -1, 1, 2].map((g) => (
              <g key={g}>
                <line
                  x1={toSvgX(g * 1.5)}
                  y1="8"
                  x2={toSvgX(g * 1.5)}
                  y2="152"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <line
                  x1="8"
                  y1={toSvgY(g * 1.5)}
                  x2="212"
                  y2={toSvgY(g * 1.5)}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
              </g>
            ))}
            {/* Axes */}
            <line x1="110" y1="8" x2="110" y2="152" stroke="#939BB4" strokeWidth="1.6" />
            <line x1="8" y1="80" x2="212" y2="80" stroke="#939BB4" strokeWidth="1.6" />

            {/* Live linear curve */}
            <line
              x1={toSvgX(x1)}
              y1={toSvgY(y1)}
              x2={toSvgX(x2)}
              y2={toSvgY(y2)}
              stroke="#4255FF"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Y-intercept dot */}
            <circle
              cx={toSvgX(0)}
              cy={toSvgY(intercept)}
              r="5"
              fill="#E68A2E"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
          </svg>
        </div>

        <div className="space-y-3 sm:col-span-6">
          <p className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-center font-mono text-sm font-bold text-primary">
            y = {slope}x {intercept >= 0 ? `+ ${intercept}` : `− ${Math.abs(intercept)}`}
          </p>

          <div>
            <div className="flex justify-between text-xs font-bold text-brand-navy">
              <label htmlFor="q5-slope">Gradien (m)</label>
              <span className="tabular-nums text-primary">{slope}</span>
            </div>
            <input
              id="q5-slope"
              type="range"
              min={-2}
              max={2}
              step={0.5}
              value={slope}
              onChange={(e) => setSlope(Number(e.target.value))}
              className="mt-1.5 h-2 w-full cursor-pointer accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-brand-navy">
              <label htmlFor="q5-intercept">Titik Potong Y (c)</label>
              <span className="tabular-nums text-[#C26410]">{intercept}</span>
            </div>
            <input
              id="q5-intercept"
              type="range"
              min={-2}
              max={2}
              step={1}
              value={intercept}
              onChange={(e) => setIntercept(Number(e.target.value))}
              className="mt-1.5 h-2 w-full cursor-pointer accent-[#E68A2E]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Q5GrafikStage({ mode }: { mode: SceneMode }) {
  if (mode === "a") return <Q5Visual />;
  if (mode === "b") return <Q5Auditory />;
  if (mode === "c") return <Q5Kinesthetic />;
  return <Q5Default />;
}
