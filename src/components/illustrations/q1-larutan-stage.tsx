"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Square, Volume2 } from "lucide-react";

type SceneMode = "default" | "a" | "b" | "c";
type SoluteId = "nacl" | "ch3cooh" | "gula";

interface Q1LarutanStageProps {
  mode: SceneMode;
}

const TEACHER_SCRIPT =
  "Larutan adalah campuran homogen zat terlarut dan pelarut air. Garam NaCl terurai sempurna menjadi ion sehingga lampu menyala terang, cuka menyala redup, sedangkan gula tidak menghantarkan listrik.";

const AUDIO_ESTIMATE_SECONDS = 10;

interface SoluteSpec {
  id: SoluteId;
  shortLabel: string;
  formula: string;
  category: string;
  alpha: string;
  bulbState: "bright" | "dim" | "off";
  bulbLabel: string;
  bubbleCount: number;
  liquidTint: string;
  summary: string;
}

const SOLUTES: Record<SoluteId, SoluteSpec> = {
  nacl: {
    id: "nacl",
    shortLabel: "Garam",
    formula: "NaCl",
    category: "Elektrolit Kuat",
    alpha: "α = 1",
    bulbState: "bright",
    bulbLabel: "Lampu menyala terang · Banyak gelembung",
    bubbleCount: 8,
    liquidTint: "#DBEAFE",
    summary: "Terionisasi sempurna menjadi ion Na⁺ dan Cl⁻ yang bebas menghantarkan listrik.",
  },
  ch3cooh: {
    id: "ch3cooh",
    shortLabel: "Cuka",
    formula: "CH₃COOH",
    category: "Elektrolit Lemah",
    alpha: "0 < α < 1",
    bulbState: "dim",
    bulbLabel: "Lampu menyala redup · Sedikit gelembung",
    bubbleCount: 3,
    liquidTint: "#F3E8FF",
    summary: "Hanya sebagian kecil molekul terurai menjadi ion H⁺ dan CH₃COO⁻.",
  },
  gula: {
    id: "gula",
    shortLabel: "Gula",
    formula: "C₁₂H₂₂O₁₁",
    category: "Non-Elektrolit",
    alpha: "α = 0",
    bulbState: "off",
    bulbLabel: "Lampu padam · Tidak ada gelembung",
    bubbleCount: 0,
    liquidTint: "#FEF3C7",
    summary:
      "Larut sebagai molekul netral tanpa membentuk ion sehingga tidak menghantarkan listrik.",
  },
};

function DefaultLarutanScene() {
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <svg
        viewBox="0 0 420 205"
        fill="none"
        role="img"
        aria-label="Ilustrasi papan tulis kelas bertema Bab 1 Kimia Larutan dengan gelas kimia dan persamaan zat terlarut ditambah pelarut menjadi larutan"
        className="h-auto w-full"
      >
        {/* Classroom board card */}
        <rect
          x="24"
          y="14"
          width="372"
          height="176"
          rx="18"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.5"
        />
        {/* Board top bar */}
        <path
          d="M24 32C24 22.0589 32.0589 14 42 14H378C387.941 14 396 22.0589 396 32V46H24V32Z"
          fill="#282E3E"
        />
        <circle cx="44" cy="30" r="4" fill="#FFA95A" />
        <text
          x="56"
          y="34"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          BAB 1 · KIMIA LARUTAN (KELAS X)
        </text>

        {/* Left: Lab Beaker */}
        <g transform="translate(52, 68)">
          <path
            d="M8 6H74L68 94C67.5 100 62.5 104 56.5 104H25.5C19.5 104 14.5 100 14 94L8 6Z"
            fill="#F8FAFC"
            stroke="#282E3E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 46H69.5L66 93C65.6 97.5 61.8 101 57 101H25C20.2 101 16.4 97.5 16 93L12.5 46Z"
            fill="#DBEAFE"
          />
          {/* Measurement ticks */}
          <line
            x1="20"
            y1="60"
            x2="30"
            y2="60"
            stroke="#282E3E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="21"
            y1="74"
            x2="28"
            y2="74"
            stroke="#282E3E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="22"
            y1="88"
            x2="30"
            y2="88"
            stroke="#282E3E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Floating particles */}
          <circle cx="42" cy="68" r="5" fill="#4255FF" />
          <circle cx="54" cy="82" r="4.5" fill="#9D62FF" />
          <circle cx="34" cy="86" r="4.5" fill="#29CC57" />
          <text
            x="41"
            y="36"
            textAnchor="middle"
            fill="#586380"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            H₂O
          </text>
        </g>

        {/* Right: Concept Formula Blocks */}
        <g transform="translate(152, 68)">
          <rect
            x="0"
            y="6"
            width="96"
            height="36"
            rx="9"
            fill="#EEF4FF"
            stroke="#4255FF"
            strokeWidth="1.5"
          />
          <text
            x="48"
            y="22"
            textAnchor="middle"
            fill="#4255FF"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Zat Terlarut
          </text>
          <text
            x="48"
            y="35"
            textAnchor="middle"
            fill="#586380"
            fontSize="9.5"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            NaCl / Cuka / Gula
          </text>

          <text
            x="109"
            y="29"
            textAnchor="middle"
            fill="#282E3E"
            fontSize="16"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            +
          </text>

          <rect
            x="122"
            y="6"
            width="94"
            height="36"
            rx="9"
            fill="#EAF9F0"
            stroke="#29CC57"
            strokeWidth="1.5"
          />
          <text
            x="169"
            y="22"
            textAnchor="middle"
            fill="#15803D"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Pelarut
          </text>
          <text
            x="169"
            y="35"
            textAnchor="middle"
            fill="#586380"
            fontSize="9.5"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Air (H₂O)
          </text>

          {/* Downward arrow */}
          <path
            d="M109 47V61M104 56L109 61L114 56"
            stroke="#282E3E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Result Banner */}
          <rect
            x="0"
            y="66"
            width="216"
            height="40"
            rx="10"
            fill="#F6F7FB"
            stroke="#D9DDE8"
            strokeWidth="1.5"
          />
          <text
            x="108"
            y="84"
            textAnchor="middle"
            fill="#282E3E"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Larutan (Campuran Homogen)
          </text>
          <text
            x="108"
            y="98"
            textAnchor="middle"
            fill="#586380"
            fontSize="9.5"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Elektrolit Kuat · Elektrolit Lemah · Non-Elektrolit
          </text>
        </g>
      </svg>
    </div>
  );
}

function VisualLarutanRoadmap() {
  const branches = [
    {
      title: "Elektrolit Kuat",
      formula: "NaCl → Na⁺ + Cl⁻",
      alpha: "α = 1",
      bulb: "Lampu Terang",
      bubbles: "Gelembung banyak",
      border: "border-primary/40",
      bg: "bg-[#EEF4FF]/70",
      badge: "bg-primary text-white",
      dot: "bg-[#FFA95A] shadow-[0_0_8px_#FFA95A]",
    },
    {
      title: "Elektrolit Lemah",
      formula: "CH₃COOH ⇌ CH₃COO⁻ + H⁺",
      alpha: "0 < α < 1",
      bulb: "Lampu Redup",
      bubbles: "Gelembung sedikit",
      border: "border-secondary/40",
      bg: "bg-[#F3EEFF]/75",
      badge: "bg-secondary text-white",
      dot: "bg-[#FDBA74]/70",
    },
    {
      title: "Non-Elektrolit",
      formula: "Gula (C₁₂H₂₂O₁₁)",
      alpha: "α = 0",
      bulb: "Lampu Padam",
      bubbles: "Tanpa gelembung",
      border: "border-warning/50",
      bg: "bg-[#FFF5E8]/80",
      badge: "bg-[#E68A2E] text-white",
      dot: "bg-slate-300",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      {/* Root Node */}
      <div className="mx-auto max-w-[360px] rounded-xl bg-brand-navy px-4 py-2.5 text-center text-white">
        <p className="text-xs font-bold tracking-wide uppercase text-[#B6C4FF]">
          Peta Konsep · Kimia Larutan
        </p>
        <p className="mt-0.5 text-sm font-bold">Larutan = Zat Terlarut + Pelarut Air (H₂O)</p>
      </div>

      {/* Tree Connector SVG (desktop) */}
      <svg
        viewBox="0 0 600 28"
        fill="none"
        aria-hidden="true"
        className="mx-auto hidden h-7 w-full sm:block"
      >
        <path d="M300 0V14" stroke="#939BB4" strokeWidth="2" />
        <path d="M98 14H502" stroke="#939BB4" strokeWidth="2" />
        <path d="M98 14V28M300 14V28M502 14V28" stroke="#939BB4" strokeWidth="2" />
      </svg>

      {/* 3 Color-Coded Roadmap Branches */}
      <div className="mt-3 grid gap-2.5 sm:mt-0 sm:grid-cols-3">
        {branches.map((item) => (
          <div
            key={item.title}
            className={`flex flex-col justify-between rounded-xl border p-3 ${item.border} ${item.bg}`}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-xs font-bold text-brand-navy">{item.title}</span>
                <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${item.badge}`}>
                  {item.alpha}
                </span>
              </div>
              <p className="mt-1.5 rounded-md bg-white/90 px-2 py-1 font-mono text-[11px] font-semibold text-brand-navy">
                {item.formula}
              </p>
            </div>

            <div className="mt-2.5 space-y-1 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
              <p className="flex items-center gap-1.5 font-semibold text-brand-navy">
                <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${item.dot}`} />
                {item.bulb}
              </p>
              <p>{item.bubbles}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditoryTeacherStage() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speechSupported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window
  );
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    clearTimer();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [clearTimer]);

  const startSpeech = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    clearTimer();

    const utterance = new SpeechSynthesisUtterance(TEACHER_SCRIPT);
    utterance.lang = "id-ID";
    utterance.rate = 1.02;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith("id"));
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onstart = () => {
      setElapsed(0);
      setIsSpeaking(true);
      const startedAt = Date.now();
      timerRef.current = window.setInterval(() => {
        const sec = Math.min(AUDIO_ESTIMATE_SECONDS, (Date.now() - startedAt) / 1000);
        setElapsed(sec);
      }, 150);
    };

    utterance.onend = () => {
      clearTimer();
      setElapsed(AUDIO_ESTIMATE_SECONDS);
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      clearTimer();
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [clearTimer]);

  useEffect(() => {
    startSpeech();
    return () => {
      clearTimer();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [startSpeech, clearTimer]);

  const progressPct = Math.round((elapsed / AUDIO_ESTIMATE_SECONDS) * 100);

  return (
    <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <div className="grid items-center gap-4 sm:grid-cols-12">
        {/* Teacher Illustration SVG */}
        <div className="mx-auto w-full max-w-[190px] sm:col-span-5">
          <svg
            viewBox="0 0 210 175"
            fill="none"
            role="img"
            aria-label="Ilustrasi guru sedang menjelaskan materi kimia larutan di depan papan tulis"
            className="h-auto w-full"
          >
            {/* Mini whiteboard behind teacher */}
            <rect
              x="8"
              y="10"
              width="194"
              height="96"
              rx="12"
              fill="#F6F7FB"
              stroke="#D9DDE8"
              strokeWidth="1.5"
            />
            <text
              x="22"
              y="32"
              fill="#4255FF"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-open-sans), system-ui, sans-serif"
            >
              NaCl → Na⁺ + Cl⁻
            </text>
            <text
              x="22"
              y="48"
              fill="#586380"
              fontSize="9"
              fontFamily="var(--font-open-sans), system-ui, sans-serif"
            >
              Elektrolit · Non-Elektrolit
            </text>

            {/* Acoustic waves coming from teacher */}
            <g opacity={isSpeaking ? 1 : 0.35}>
              <path
                d="M148 56C155 62 155 72 148 78"
                stroke="#9D62FF"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M158 48C169 58 169 76 158 86"
                stroke="#4255FF"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M168 41C182 54 182 80 168 93"
                stroke="#B689FF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>

            {/* Friendly Teacher Character */}
            <g transform="translate(56, 48)">
              {/* Hair */}
              <path d="M16 32C14 14 26 4 42 4C58 4 70 14 68 32L64 46H20L16 32Z" fill="#282E3E" />
              {/* Face */}
              <circle cx="42" cy="34" r="20" fill="#FFE0C8" stroke="#282E3E" strokeWidth="2" />
              {/* Glasses */}
              <rect
                x="27"
                y="29"
                width="12"
                height="9"
                rx="3"
                fill="#FFFFFF"
                fillOpacity="0.6"
                stroke="#282E3E"
                strokeWidth="1.8"
              />
              <rect
                x="45"
                y="29"
                width="12"
                height="9"
                rx="3"
                fill="#FFFFFF"
                fillOpacity="0.6"
                stroke="#282E3E"
                strokeWidth="1.8"
              />
              <line x1="39" y1="33" x2="45" y2="33" stroke="#282E3E" strokeWidth="1.8" />
              <circle cx="33" cy="33.5" r="2" fill="#282E3E" />
              <circle cx="51" cy="33.5" r="2" fill="#282E3E" />
              {/* Speaking smile */}
              <path
                d={isSpeaking ? "M36 43C39 48 45 48 48 43Z" : "M36 43C39 46 45 46 48 43"}
                fill={isSpeaking ? "#E68A2E" : "none"}
                stroke="#282E3E"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Blazer / shirt */}
              <path
                d="M12 88C12 68 24 58 42 58C60 58 72 68 72 88V116H12V88Z"
                fill="#4255FF"
                stroke="#282E3E"
                strokeWidth="2"
              />
              <path
                d="M33 58L42 74L51 58"
                fill="#FFFFFF"
                stroke="#282E3E"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>

            {/* Desk line */}
            <line
              x1="16"
              y1="164"
              x2="194"
              y2="164"
              stroke="#282E3E"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Audio Player & Live Transcript */}
        <div className="space-y-3 sm:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EEFF] px-3 py-1 text-xs font-bold text-[#7C3AED]">
              <Volume2 className="size-3.5" aria-hidden="true" />
              Penjelasan Guru (±10 detik)
            </span>

            {speechSupported && (
              <button
                type="button"
                onClick={isSpeaking ? stopSpeech : startSpeech}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {isSpeaking ? (
                  <>
                    <Square className="size-3 fill-current" aria-hidden="true" />
                    Hentikan
                  </>
                ) : (
                  <>
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    {elapsed > 0 ? "Putar Ulang" : "Putar Suara"}
                  </>
                )}
              </button>
            )}
          </div>

          {/* Animated Waveform + Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums text-slate-500">
              <span>{isSpeaking ? "Guru sedang menjelaskan…" : "Siap diputar ulang"}</span>
              <span>
                {Math.round(elapsed)}d / {AUDIO_ESTIMATE_SECONDS}d
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-secondary transition-[width] duration-150"
                style={{ width: `${Math.max(isSpeaking ? 8 : 0, progressPct)}%` }}
              />
            </div>
          </div>

          {/* Accessible Transcript Box */}
          <blockquote className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-700">
            “{TEACHER_SCRIPT}”
          </blockquote>

          {!speechSupported && (
            <p className="text-[11px] text-slate-500">
              Browser ini belum mendukung suara otomatis—kamu tetap bisa membaca transkrip
              penjelasan guru di atas.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function KinestheticLarutanLab() {
  const [soluteId, setSoluteId] = useState<SoluteId>("nacl");
  const [spoons, setSpoons] = useState<number>(2);

  const solute = SOLUTES[soluteId];
  const isActive = spoons > 0;
  const effectiveBulb: "bright" | "dim" | "off" = isActive ? solute.bulbState : "off";
  const visibleBubbles = isActive ? Math.min(solute.bubbleCount, spoons * 3) : 0;

  return (
    <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-warning/50 bg-white p-4 shadow-xs sm:p-5">
      <div className="grid items-center gap-5 sm:grid-cols-12">
        {/* Interactive Electrolyte Tester SVG */}
        <div className="mx-auto w-full max-w-[235px] sm:col-span-5">
          <svg
            viewBox="0 0 240 198"
            fill="none"
            role="img"
            aria-label={`Simulasi gelas kimia berisi ${
              isActive ? `${spoons} sendok ${solute.shortLabel} (${solute.formula})` : "air murni"
            }, ${isActive ? solute.bulbLabel : "lampu padam"}`}
            className="h-auto w-full"
          >
            {/* Circuit wires */}
            <path d="M52 92V28H102" stroke="#282E3E" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M138 28H188V92" stroke="#282E3E" strokeWidth="2.2" strokeLinecap="round" />
            {/* Electrodes dipping into beaker */}
            <rect x="82" y="92" width="8" height="62" rx="3" fill="#475569" />
            <rect x="150" y="92" width="8" height="62" rx="3" fill="#475569" />
            <path
              d="M52 92H86M154 92H188"
              stroke="#282E3E"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Test Bulb Glow & Glass */}
            {effectiveBulb === "bright" && (
              <g>
                <circle cx="120" cy="28" r={22 + spoons * 2} fill="#FFA95A" opacity="0.28" />
                <path
                  d="M120 2V7M96 12L100 16M144 12L140 16M90 28H96M144 28H150"
                  stroke="#E68A2E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>
            )}
            {effectiveBulb === "dim" && (
              <circle cx="120" cy="28" r="18" fill="#FDBA74" opacity="0.24" />
            )}

            <circle
              cx="120"
              cy="28"
              r="14"
              fill={
                effectiveBulb === "bright"
                  ? "#FBBF24"
                  : effectiveBulb === "dim"
                    ? "#FDE68A"
                    : "#E2E8F0"
              }
              stroke="#282E3E"
              strokeWidth="2"
            />
            <rect x="114" y="41" width="12" height="6" rx="2" fill="#282E3E" />

            {/* Beaker */}
            <path
              d="M62 84H178L171 172C170.5 178 165.5 182 159.5 182H80.5C74.5 182 69.5 178 69 172L62 84Z"
              fill="#F8FAFC"
              stroke="#282E3E"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Liquid inside beaker */}
            <path
              d="M66.5 112H173.5L168.5 171C168.1 175.5 164.2 179 159.5 179H80.5C75.8 179 71.9 175.5 71.5 171L66.5 112Z"
              fill={isActive ? solute.liquidTint : "#EFF6FF"}
            />

            {/* Dissolved particles / ions reacting to solute & spoon count */}
            {isActive &&
              soluteId === "nacl" &&
              Array.from({ length: spoons * 2 }).map((_, idx) => {
                const cx = 98 + (idx % 3) * 22;
                const cy = 132 + Math.floor(idx / 3) * 24;
                const isPos = idx % 2 === 0;
                return (
                  <g key={idx}>
                    <circle cx={cx} cy={cy} r="7.5" fill={isPos ? "#4255FF" : "#29CC57"} />
                    <text
                      x={cx}
                      y={cy + 3.5}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9"
                      fontWeight="700"
                    >
                      {isPos ? "+" : "−"}
                    </text>
                  </g>
                );
              })}

            {isActive &&
              soluteId === "ch3cooh" &&
              Array.from({ length: spoons + 1 }).map((_, idx) => {
                const cx = 100 + (idx % 2) * 34;
                const cy = 132 + Math.floor(idx / 2) * 24;
                const ionized = idx === 0;
                return (
                  <g key={idx}>
                    <circle cx={cx} cy={cy} r="7" fill={ionized ? "#9D62FF" : "#CBD5E1"} />
                    <text
                      x={cx}
                      y={cy + 3.2}
                      textAnchor="middle"
                      fill={ionized ? "#FFFFFF" : "#282E3E"}
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      {ionized ? "+" : "○"}
                    </text>
                  </g>
                );
              })}

            {isActive &&
              soluteId === "gula" &&
              Array.from({ length: spoons * 2 }).map((_, idx) => {
                const cx = 98 + (idx % 3) * 22;
                const cy = 132 + Math.floor(idx / 3) * 24;
                return <circle key={idx} cx={cx} cy={cy} r="6.5" fill="#F59E0B" opacity="0.75" />;
              })}

            {/* Electrode bubbles */}
            {Array.from({ length: visibleBubbles }).map((_, idx) => {
              const sideX = idx % 2 === 0 ? 79 : 161;
              const cy = 122 + (idx % 4) * 12;
              return (
                <circle
                  key={`b-${idx}`}
                  cx={sideX + (idx % 3) - 1}
                  cy={cy}
                  r="2.6"
                  fill="#FFFFFF"
                  stroke="#4255FF"
                  strokeWidth="1.2"
                />
              );
            })}
          </svg>
        </div>

        {/* Interactive Lab Controls */}
        <div className="space-y-3.5 sm:col-span-7">
          <div>
            <p className="text-xs font-bold text-brand-navy">1. Pilih zat terlarut ke dalam air:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(Object.keys(SOLUTES) as SoluteId[]).map((id) => {
                const item = SOLUTES[id];
                const active = soluteId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSoluteId(id)}
                    aria-pressed={active}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      active
                        ? "border-primary bg-primary text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/50"
                    }`}
                  >
                    {item.shortLabel} ({item.formula})
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="q1-spoon-slider" className="font-bold text-brand-navy">
                2. Geser takaran zat:
              </label>
              <span className="rounded-full bg-[#FFF4E8] px-2.5 py-0.5 font-bold tabular-nums text-[#C26410]">
                {spoons === 0 ? "0 sendok (Air Murni)" : `${spoons} sendok`}
              </span>
            </div>
            <input
              id="q1-spoon-slider"
              type="range"
              min={0}
              max={3}
              step={1}
              value={spoons}
              onChange={(e) => setSpoons(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-primary"
            />
          </div>

          {/* Live Experiment Readout */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-brand-navy">
                {isActive ? `${solute.category} (${solute.alpha})` : "Air Murni (Belum ada zat)"}
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  effectiveBulb === "bright"
                    ? "bg-[#EAF9F0] text-[#15803D]"
                    : effectiveBulb === "dim"
                      ? "bg-[#FFF4E8] text-[#C26410]"
                      : "bg-slate-200/80 text-slate-600"
                }`}
              >
                {effectiveBulb === "bright"
                  ? "Lampu Terang"
                  : effectiveBulb === "dim"
                    ? "Lampu Redup"
                    : "Lampu Padam"}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {isActive
                ? `${solute.bulbLabel}. ${solute.summary}`
                : "Geser takaran minimal 1 sendok untuk melihat reaksi ion dan nyala lampu uji."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Q1LarutanStage({ mode }: Q1LarutanStageProps) {
  if (mode === "a") return <VisualLarutanRoadmap />;
  if (mode === "b") return <AuditoryTeacherStage />;
  if (mode === "c") return <KinestheticLarutanLab />;
  return <DefaultLarutanScene />;
}
