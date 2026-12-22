"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Zap } from "lucide-react";
import { VoicePlayerBar } from "@/components/illustrations/voice-player-bar";

type SceneMode = "default" | "a" | "b" | "c";

/* ============================================================================
 * Q6 — SAAT MENEMUI KENDALA (FISIKA: HUKUM OHM V = I × R)
 * ========================================================================== */

function Q6Default() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 440 185"
        fill="none"
        role="img"
        aria-label="Ilustrasi soal Fisika Hukum Ohm yang sedang dicari jalan keluarnya"
        className="h-auto w-full"
      >
        <rect
          x="20"
          y="12"
          width="400"
          height="160"
          rx="16"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.5"
        />
        <path d="M20 28C20 19 27 12 36 12H404C413 12 420 19 420 28V44H20V28Z" fill="#282E3E" />
        <circle cx="40" cy="28" r="4" fill="#FFA95A" />
        <text
          x="52"
          y="32"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          KENDALA TUGAS · FISIKA: HUKUM OHM
        </text>
        <rect
          x="44"
          y="64"
          width="352"
          height="84"
          rx="12"
          fill="#F6F7FB"
          stroke="#D9DDE8"
          strokeWidth="1.4"
        />
        <text
          x="220"
          y="92"
          textAnchor="middle"
          fill="#282E3E"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Tegangan (V) = 12 Volt · Hambatan (R) = 4 Ohm
        </text>
        <text
          x="220"
          y="114"
          textAnchor="middle"
          fill="#4255FF"
          fontSize="12"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Berapa kuat arus listrik (I) yang mengalir?
        </text>
        <text
          x="220"
          y="134"
          textAnchor="middle"
          fill="#586380"
          fontSize="10"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Pilih cara yang paling cepat membantumu mengurai kebuntuan ini
        </text>
      </svg>
    </div>
  );
}

function Q6Visual() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-primary/35 bg-white p-4 shadow-xs sm:p-5">
      <div className="grid items-center gap-4 sm:grid-cols-12">
        {/* Visual Ohm Triangle */}
        <div className="mx-auto w-full max-w-[160px] sm:col-span-5">
          <svg
            viewBox="0 0 180 150"
            fill="none"
            role="img"
            aria-label="Segitiga rumus Hukum Ohm V di atas, I dan R di bawah"
            className="h-auto w-full"
          >
            <polygon
              points="90,10 16,138 164,138"
              fill="#EEF4FF"
              stroke="#4255FF"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <line x1="53" y1="74" x2="127" y2="74" stroke="#4255FF" strokeWidth="2" />
            <line x1="90" y1="74" x2="90" y2="138" stroke="#4255FF" strokeWidth="2" />
            <text x="90" y="58" textAnchor="middle" fill="#282E3E" fontSize="24" fontWeight="800">
              V
            </text>
            <text x="64" y="118" textAnchor="middle" fill="#4255FF" fontSize="22" fontWeight="800">
              I
            </text>
            <text x="116" y="118" textAnchor="middle" fill="#E68A2E" fontSize="22" fontWeight="800">
              R
            </text>
          </svg>
        </div>
        <div className="space-y-2 sm:col-span-7">
          <span className="inline-block rounded-full bg-[#EEF4FF] px-3 py-0.5 text-[11px] font-bold text-primary">
            Segitiga Rumus &amp; Contoh Tertulis
          </span>
          <p className="text-xs leading-relaxed text-slate-600">
            Tutup huruf <strong className="text-primary">I</strong> pada segitiga → tersisa{" "}
            <strong className="text-brand-navy">V di atas R</strong>:
          </p>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs font-bold text-brand-navy">
            <p>I = V / R</p>
            <p className="mt-1 text-primary">I = 12 V / 4 Ω = 3 Ampere</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Q6Auditory() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <VoicePlayerBar
        badgeLabel="Diskusi Mentor · Mengurai Kebuntuan"
        script="Coba ucapkan dulu yang diketahui: tegangannya 12 volt dan hambatannya 4 ohm. Karena V sama dengan I dikali R, berarti untuk mencari arus I tinggal bagi 12 dengan 4. Ketemu, 3 ampere!"
        speakerNote="Menyuarakan langkah bersama mentor membuat alurnya langsung terbuka"
      />
    </div>
  );
}

function Q6Kinesthetic() {
  const [voltage, setVoltage] = useState<number>(12);
  const [resistance, setResistance] = useState<number>(4);
  const current = (voltage / resistance).toFixed(1);

  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-warning/50 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy">
          <Zap className="size-4 text-[#E68A2E]" aria-hidden="true" />
          Uji Coba Rangkaian Hukum Ohm (I = V / R)
        </span>
        <span className="rounded-full bg-[#EAF9F0] px-3 py-1 font-mono text-xs font-bold text-[#15803D]">
          Arus I = {current} A
        </span>
      </div>

      <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold text-slate-500">Pilih Tegangan (V):</p>
          <div className="mt-1.5 flex gap-1.5">
            {[6, 12, 24].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVoltage(v)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  voltage === v
                    ? "border-primary bg-primary text-white"
                    : "border-slate-200 bg-slate-50 text-brand-navy hover:border-primary"
                }`}
              >
                {v}V
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold text-slate-500">Pilih Hambatan (R):</p>
          <div className="mt-1.5 flex gap-1.5">
            {[2, 4, 6].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setResistance(r)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  resistance === r
                    ? "border-[#E68A2E] bg-[#E68A2E] text-white"
                    : "border-slate-200 bg-slate-50 text-brand-navy hover:border-[#E68A2E]"
                }`}
              >
                {r}Ω
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-brand-navy">
        I = {voltage}V / {resistance}Ω = <span className="text-primary">{current} Ampere</span>{" "}
        <span className="font-sans font-normal text-slate-500">
          (makin besar hambatan, arus makin kecil)
        </span>
      </p>
    </div>
  );
}

export function Q6OhmStage({ mode }: { mode: SceneMode }) {
  if (mode === "a") return <Q6Visual />;
  if (mode === "b") return <Q6Auditory />;
  if (mode === "c") return <Q6Kinesthetic />;
  return <Q6Default />;
}

/* ============================================================================
 * Q7 — PERSIAPAN UJIAN (SEJARAH: KRONOLOGI PROKLAMASI 1945)
 * ========================================================================== */

function Q7Default() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 440 180"
        fill="none"
        role="img"
        aria-label="Ilustrasi persiapan review H-1 ujian Sejarah Indonesia Proklamasi 1945"
        className="h-auto w-full"
      >
        <rect
          x="20"
          y="12"
          width="400"
          height="156"
          rx="16"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.5"
        />
        <path d="M20 28C20 19 27 12 36 12H404C413 12 420 19 420 28V44H20V28Z" fill="#282E3E" />
        <circle cx="40" cy="28" r="4" fill="#EF4444" />
        <text
          x="52"
          y="32"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          H-1 UJIAN · SEJARAH: PROKLAMASI 1945
        </text>
        <rect
          x="44"
          y="64"
          width="352"
          height="80"
          rx="12"
          fill="#F6F7FB"
          stroke="#D9DDE8"
          strokeWidth="1.4"
        />
        <text
          x="220"
          y="96"
          textAnchor="middle"
          fill="#282E3E"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          15 Agt · 16 Agt · 17 Agt 1945
        </text>
        <text
          x="220"
          y="120"
          textAnchor="middle"
          fill="#586380"
          fontSize="10.5"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Metode review mana yang membuatmu paling siap menghadapi besok?
        </text>
      </svg>
    </div>
  );
}

function Q7Visual() {
  const timeline = [
    {
      date: "15 Agt 1945",
      event: "Jepang menyerah ke Sekutu",
      style: "border-primary/40 bg-[#EEF4FF]/75 text-primary",
    },
    {
      date: "16 Agt 1945",
      event: "Peristiwa Rengasdengklok",
      style: "border-warning/50 bg-[#FFF4E8]/80 text-[#C26410]",
    },
    {
      date: "17 Agt 1945",
      event: "Proklamasi Kemerdekaan RI",
      style: "border-success/50 bg-[#EAF9F0]/80 text-[#15803D]",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-primary/35 bg-white p-4 shadow-xs sm:p-5">
      <p className="text-center text-xs font-bold uppercase tracking-wide text-primary">
        Timeline Visual H-1 · Urutan Peristiwa Proklamasi
      </p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {timeline.map((item) => (
          <div key={item.date} className={`rounded-xl border p-3 text-center ${item.style}`}>
            <span className="text-xs font-extrabold">{item.date}</span>
            <p className="mt-1 text-xs font-semibold text-brand-navy">{item.event}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Q7Auditory() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <VoicePlayerBar
        badgeLabel="Review Feynman · Menjelaskan Ulang Lantang"
        script="Oke, urutan proklamasi: tanggal 15 Agustus 1945 Jepang menyerah kepada Sekutu. Esoknya 16 Agustus terjadi peristiwa Rengasdengklok. Lalu 17 Agustus 1945 proklamasi dibacakan di Jalan Pegangsaan Timur nomor 56."
        speakerNote="Mengajar ulang dengan suara sendiri memastikan urutan benar-benar lancar"
      />
    </div>
  );
}

function Q7Kinesthetic() {
  const [answer, setAnswer] = useState<string | null>(null);

  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-warning/50 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
        <span className="text-xs font-bold text-brand-navy">Simulasi Tryout Mini H-1</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4E8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#C26410]">
          <Clock className="size-3" aria-hidden="true" />
          00:30
        </span>
      </div>

      <p className="mt-3 text-xs font-semibold text-brand-navy sm:text-sm">
        Peristiwa Rengasdengklok terjadi tepat sehari sebelum Proklamasi, yaitu pada tanggal…
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {["15 Agustus 1945", "16 Agustus 1945", "17 Agustus 1945"].map((opt) => {
          const isRight = opt === "16 Agustus 1945";
          const picked = answer === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setAnswer(opt)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                picked
                  ? isRight
                    ? "border-success bg-success text-white"
                    : "border-destructive bg-destructive text-white"
                  : "border-slate-200 bg-slate-50 text-brand-navy hover:border-primary"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answer && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-brand-navy">
          <CheckCircle2
            className={`size-4 shrink-0 ${answer === "16 Agustus 1945" ? "text-success" : "text-warning"}`}
            aria-hidden="true"
          />
          {answer === "16 Agustus 1945"
            ? "Benar! 16 Agustus 1945—refleks menjawab soalmu sudah siap untuk ujian."
            : "Hampir! Rengasdengklok terjadi pada 16 Agustus 1945."}
        </p>
      )}
    </div>
  );
}

export function Q7SejarahStage({ mode }: { mode: SceneMode }) {
  if (mode === "a") return <Q7Visual />;
  if (mode === "b") return <Q7Auditory />;
  if (mode === "c") return <Q7Kinesthetic />;
  return <Q7Default />;
}

/* ============================================================================
 * Q8 — PRESENTASI & PROYEK (PROYEK HEMAT ENERGI: LAMPU LED VS PIJAR)
 * ========================================================================== */

function Q8Default() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 440 180"
        fill="none"
        role="img"
        aria-label="Ilustrasi proyek presentasi kelas tentang efisiensi energi lampu LED"
        className="h-auto w-full"
      >
        <rect
          x="20"
          y="12"
          width="400"
          height="156"
          rx="16"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.5"
        />
        <path d="M20 28C20 19 27 12 36 12H404C413 12 420 19 420 28V44H20V28Z" fill="#282E3E" />
        <circle cx="40" cy="28" r="4" fill="#4255FF" />
        <text
          x="52"
          y="32"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          PRESENTASI PROYEK · HEMAT ENERGI LED
        </text>
        <rect
          x="44"
          y="64"
          width="352"
          height="80"
          rx="12"
          fill="#F6F7FB"
          stroke="#D9DDE8"
          strokeWidth="1.4"
        />
        <text
          x="220"
          y="96"
          textAnchor="middle"
          fill="#282E3E"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Lampu Pijar (60W) vs Lampu LED (9W)
        </text>
        <text
          x="220"
          y="120"
          textAnchor="middle"
          fill="#586380"
          fontSize="10.5"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          Bagaimana cara andalanmu meyakinkan audiens di depan kelas?
        </text>
      </svg>
    </div>
  );
}

function Q8Visual() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-primary/35 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-primary">Slide 3 · Perbandingan Konsumsi Daya</span>
        <span className="rounded-full bg-[#EAF9F0] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
          Hemat 85% Energi
        </span>
      </div>
      <div className="mt-3.5 space-y-3">
        <div>
          <div className="flex justify-between text-xs font-semibold text-brand-navy">
            <span>Lampu Pijar Konvensional</span>
            <span className="tabular-nums">60 Watt</span>
          </div>
          <div className="mt-1 h-3 w-full rounded-full bg-slate-100">
            <div className="h-full w-full rounded-full bg-[#FFA95A]" />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-brand-navy">
            <span>Lampu LED Modern (Terang Setara)</span>
            <span className="tabular-nums text-[#15803D]">9 Watt</span>
          </div>
          <div className="mt-1 h-3 w-full rounded-full bg-slate-100">
            <div className="h-full w-[15%] rounded-full bg-success" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Q8Auditory() {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <VoicePlayerBar
        badgeLabel="Cue Card Presenter · Narasi & Analogi"
        script="Bayangkan tagihan listrik rumah turun drastis hanya dari satu kebiasaan kecil. Lampu LED 9 watt memberi cahaya setara lampu pijar 60 watt, artinya kita menghemat hingga 85 persen energi setiap malam."
        speakerNote="Penyampaian lisan yang runtut dan analogi membuat audiens menyimak"
      />
    </div>
  );
}

function Q8Kinesthetic() {
  const [lamp, setLamp] = useState<"led" | "pijar">("led");
  const isLed = lamp === "led";

  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-warning/50 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-brand-navy">
            Demo Prototipe Langsung di Depan Kelas
          </p>
          <p className="text-[11px] text-slate-500">
            Tekan saklar untuk membandingkan daya secara langsung
          </p>
        </div>
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setLamp("pijar")}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              !isLed ? "bg-[#E68A2E] text-white" : "text-slate-600"
            }`}
          >
            Pijar (60W)
          </button>
          <button
            type="button"
            onClick={() => setLamp("led")}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              isLed ? "bg-success text-white" : "text-slate-600"
            }`}
          >
            LED (9W)
          </button>
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-center">
        <div>
          <p className="text-[11px] font-semibold text-slate-500">Meteran Daya Aktif</p>
          <p
            className={`mt-0.5 font-mono text-xl font-extrabold ${isLed ? "text-[#15803D]" : "text-[#C26410]"}`}
          >
            {isLed ? "9 Watt" : "60 Watt"}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-slate-500">Status Efisiensi</p>
          <p className="mt-1 text-xs font-bold text-brand-navy">
            {isLed ? "Terang optimal · Hemat 85%" : "Panas berlebih · Boros daya"}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Q8PresentasiStage({ mode }: { mode: SceneMode }) {
  if (mode === "a") return <Q8Visual />;
  if (mode === "b") return <Q8Auditory />;
  if (mode === "c") return <Q8Kinesthetic />;
  return <Q8Default />;
}
