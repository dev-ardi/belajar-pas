"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Square, Volume2 } from "lucide-react";
import { TextType } from "@/components/ui/text-type";

type SceneMode = "default" | "a" | "b" | "c";
type MatterState = "all" | "solid" | "liquid" | "gas";

interface Q3PeriodikStageProps {
  mode: SceneMode;
}

interface PeriodicCell {
  symbol: string;
  name: string;
  number: number;
  state: "solid" | "liquid" | "gas";
  col: number;
  row: number;
}

const PERIODIC_SAMPLE: PeriodicCell[] = [
  // Period 1
  { symbol: "H", name: "Hidrogen", number: 1, state: "gas", col: 1, row: 1 },
  { symbol: "He", name: "Helium", number: 2, state: "gas", col: 8, row: 1 },
  // Period 2
  { symbol: "Li", name: "Litium", number: 3, state: "solid", col: 1, row: 2 },
  { symbol: "Be", name: "Berilium", number: 4, state: "solid", col: 2, row: 2 },
  { symbol: "C", name: "Karbon", number: 6, state: "solid", col: 4, row: 2 },
  { symbol: "N", name: "Nitrogen", number: 7, state: "gas", col: 5, row: 2 },
  { symbol: "O", name: "Oksigen", number: 8, state: "gas", col: 6, row: 2 },
  { symbol: "F", name: "Fluorin", number: 9, state: "gas", col: 7, row: 2 },
  { symbol: "Ne", name: "Neon", number: 10, state: "gas", col: 8, row: 2 },
  // Period 3
  { symbol: "Na", name: "Natrium", number: 11, state: "solid", col: 1, row: 3 },
  { symbol: "Mg", name: "Magnesium", number: 12, state: "solid", col: 2, row: 3 },
  { symbol: "Al", name: "Aluminium", number: 13, state: "solid", col: 3, row: 3 },
  { symbol: "Si", name: "Silikon", number: 14, state: "solid", col: 4, row: 3 },
  { symbol: "P", name: "Fosfor", number: 15, state: "solid", col: 5, row: 3 },
  { symbol: "S", name: "Belerang", number: 16, state: "solid", col: 6, row: 3 },
  { symbol: "Cl", name: "Klorin", number: 17, state: "gas", col: 7, row: 3 },
  { symbol: "Ar", name: "Argon", number: 18, state: "gas", col: 8, row: 3 },
  // Period 4 (representative including Br liquid)
  { symbol: "K", name: "Kalium", number: 19, state: "solid", col: 1, row: 4 },
  { symbol: "Ca", name: "Kalsium", number: 20, state: "solid", col: 2, row: 4 },
  { symbol: "Fe", name: "Besi", number: 26, state: "solid", col: 3, row: 4 },
  { symbol: "Cu", name: "Tembaga", number: 29, state: "solid", col: 4, row: 4 },
  { symbol: "Zn", name: "Seng", number: 30, state: "solid", col: 5, row: 4 },
  { symbol: "Hg", name: "Raksa", number: 80, state: "liquid", col: 6, row: 4 },
  { symbol: "Br", name: "Bromin", number: 35, state: "liquid", col: 7, row: 4 },
  { symbol: "Kr", name: "Kripton", number: 36, state: "gas", col: 8, row: 4 },
];

const GROUP_1A = [
  { symbol: "H", name: "Hidrogen", number: 1, mnemonic: "Hari" },
  { symbol: "Li", name: "Litium", number: 3, mnemonic: "Libur" },
  { symbol: "Na", name: "Natrium", number: 11, mnemonic: "Nanti" },
  { symbol: "K", name: "Kalium", number: 19, mnemonic: "Kita" },
  { symbol: "Rb", name: "Rubidium", number: 37, mnemonic: "Rebut" },
  { symbol: "Cs", name: "Sesium", number: 55, mnemonic: "Case" },
  { symbol: "Fr", name: "Fransium", number: 87, mnemonic: "Free" },
] as const;

interface ElementNote {
  symbol: string;
  name: string;
  atomicNumber: string;
  density: string;
  stateLabel: string;
  usage: string;
}

const ELEMENT_NOTES: Record<string, ElementNote> = {
  H: {
    symbol: "H",
    name: "Hidrogen",
    atomicNumber: "1",
    density: "0,0899 g/L (gas paling ringan)",
    stateLabel: "Gas (suhu ruang)",
    usage: "Penyusun air (H₂O), bahan bakar roket, dan produksi amonia (NH₃).",
  },
  Li: {
    symbol: "Li",
    name: "Litium",
    atomicNumber: "3",
    density: "0,534 g/cm³ (logam paling ringan)",
    stateLabel: "Padat (logam alkali)",
    usage: "Komponen utama baterai isi ulang (Li-ion) pada HP, laptop, dan mobil listrik.",
  },
  Na: {
    symbol: "Na",
    name: "Natrium",
    atomicNumber: "11",
    density: "0,968 g/cm³",
    stateLabel: "Padat (logam lunak)",
    usage: "Banyak ditemukan pada garam dapur (NaCl) dan lampu penerangan jalan natrium.",
  },
  K: {
    symbol: "K",
    name: "Kalium",
    atomicNumber: "19",
    density: "0,862 g/cm³",
    stateLabel: "Padat (logam alkali)",
    usage: "Ditemukan pada pupuk NPK serta buah pisang sebagai elektrolit penting tubuh.",
  },
};

function DefaultPeriodikScene() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <svg
        viewBox="0 0 440 198"
        fill="none"
        role="img"
        aria-label="Ilustrasi Bab 2 Tabel Periodik Unsur dengan kolom Golongan IA dan tiga area wujud zat"
        className="h-auto w-full"
      >
        <rect
          x="20"
          y="12"
          width="400"
          height="174"
          rx="16"
          fill="#FFFFFF"
          stroke="#D9DDE8"
          strokeWidth="1.5"
        />
        <path
          d="M20 28C20 19.1634 27.1634 12 36 12H404C412.837 12 420 19.1634 420 28V44H20V28Z"
          fill="#282E3E"
        />
        <circle cx="40" cy="28" r="4" fill="#29CC57" />
        <text
          x="52"
          y="32"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          BAB 2 · TABEL PERIODIK UNSUR
        </text>

        {/* Mini Group 1A column on left */}
        <g transform="translate(42, 58)">
          {["H", "Li", "Na", "K", "Rb"].map((sym, idx) => (
            <g key={sym} transform={`translate(0, ${idx * 22})`}>
              <rect
                x="0"
                y="0"
                width="34"
                height="19"
                rx="4"
                fill={idx === 0 ? "#FFF4E8" : "#EEF4FF"}
                stroke={idx === 0 ? "#FFA95A" : "#4255FF"}
                strokeWidth="1.2"
              />
              <text
                x="17"
                y="13"
                textAnchor="middle"
                fill="#282E3E"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-open-sans), system-ui, sans-serif"
              >
                {sym}
              </text>
            </g>
          ))}
        </g>

        {/* Mini Periodic blocks on right */}
        <g transform="translate(96, 62)">
          <rect
            x="0"
            y="0"
            width="110"
            height="50"
            rx="10"
            fill="#EEF4FF"
            stroke="#4255FF"
            strokeWidth="1.4"
          />
          <text
            x="55"
            y="22"
            textAnchor="middle"
            fill="#4255FF"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Area Padat
          </text>
          <text
            x="55"
            y="37"
            textAnchor="middle"
            fill="#586380"
            fontSize="9.5"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Li, Na, K, Fe, Cu
          </text>

          <rect
            x="122"
            y="0"
            width="110"
            height="50"
            rx="10"
            fill="#EAF9F0"
            stroke="#29CC57"
            strokeWidth="1.4"
          />
          <text
            x="177"
            y="22"
            textAnchor="middle"
            fill="#15803D"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Area Cair
          </text>
          <text
            x="177"
            y="37"
            textAnchor="middle"
            fill="#586380"
            fontSize="9.5"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Hg (Raksa), Br
          </text>

          <rect
            x="244"
            y="0"
            width="60"
            height="106"
            rx="10"
            fill="#FFF4E8"
            stroke="#FFA95A"
            strokeWidth="1.4"
          />
          <text
            x="274"
            y="48"
            textAnchor="middle"
            fill="#C26410"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Gas
          </text>
          <text
            x="274"
            y="64"
            textAnchor="middle"
            fill="#586380"
            fontSize="9"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            H, He,
          </text>
          <text
            x="274"
            y="76"
            textAnchor="middle"
            fill="#586380"
            fontSize="9"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            N, O, Cl
          </text>

          <rect
            x="0"
            y="62"
            width="232"
            height="44"
            rx="10"
            fill="#F6F7FB"
            stroke="#D9DDE8"
            strokeWidth="1.4"
          />
          <text
            x="116"
            y="81"
            textAnchor="middle"
            fill="#282E3E"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Golongan IA: H · Li · Na · K · Rb · Cs · Fr
          </text>
          <text
            x="116"
            y="96"
            textAnchor="middle"
            fill="#586380"
            fontSize="9.5"
            fontFamily="var(--font-open-sans), system-ui, sans-serif"
          >
            Pilih teknik menghafal yang paling natural untukmu
          </text>
        </g>
      </svg>
    </div>
  );
}

function VisualPeriodicMap() {
  const [filter, setFilter] = useState<MatterState>("all");

  const stateStyles: Record<"solid" | "liquid" | "gas", string> = {
    solid: "border-primary/45 bg-[#EEF4FF] text-brand-navy",
    liquid: "border-success/60 bg-[#EAF9F0] text-[#14532D]",
    gas: "border-warning/70 bg-[#FFF4E8] text-[#9A3412]",
  };

  return (
    <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <p className="text-xs font-bold text-brand-navy">
            Peta Warna Tabel Periodik Berdasarkan Wujud Zat (Suhu Ruang)
          </p>
          <p className="text-[11px] text-slate-500">
            Klik legenda untuk menyorot area Padat, Cair, atau Gas secara visual
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", label: "Semua", dot: "bg-brand-navy" },
              { id: "solid", label: "Padat", dot: "bg-primary" },
              { id: "liquid", label: "Cair", dot: "bg-success" },
              { id: "gas", label: "Gas", dot: "bg-warning" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                filter === item.id
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400"
              }`}
            >
              <span aria-hidden="true" className={`size-2 rounded-full ${item.dot}`} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 8-column Representative Periodic Area Grid */}
      <div className="mt-3.5 grid grid-cols-8 gap-1.5">
        {Array.from({ length: 32 }).map((_, idx) => {
          const row = Math.floor(idx / 8) + 1;
          const col = (idx % 8) + 1;
          const cell = PERIODIC_SAMPLE.find((c) => c.row === row && c.col === col);

          if (!cell) {
            return <div key={`${row}-${col}`} aria-hidden="true" className="h-11 sm:h-12" />;
          }

          const dimmed = filter !== "all" && cell.state !== filter;

          return (
            <div
              key={cell.symbol}
              title={`${cell.symbol} — ${cell.name} (${
                cell.state === "solid" ? "Padat" : cell.state === "liquid" ? "Cair" : "Gas"
              })`}
              className={`flex h-11 flex-col items-center justify-center rounded-lg border px-1 transition-opacity duration-150 sm:h-12 ${
                stateStyles[cell.state]
              } ${dimmed ? "opacity-25" : "opacity-100"}`}
            >
              <span className="text-[9px] font-semibold leading-none opacity-70">
                {cell.number}
              </span>
              <span className="mt-0.5 text-xs font-bold leading-none sm:text-sm">
                {cell.symbol}
              </span>
            </div>
          );
        })}
      </div>

      {/* Distinct Area Summary Bar */}
      <div className="mt-3 grid gap-2 text-[11px] sm:grid-cols-3">
        <div className="rounded-lg bg-[#EEF4FF]/70 px-2.5 py-1.5 text-brand-navy">
          <span className="font-bold text-primary">Area Padat:</span> Mayoritas logam &amp;
          non-logam (Li, Na, K, Fe, C)
        </div>
        <div className="rounded-lg bg-[#EAF9F0]/80 px-2.5 py-1.5 text-brand-navy">
          <span className="font-bold text-[#15803D]">Area Cair:</span> Hanya 2 unsur di suhu ruang
          (Hg &amp; Br)
        </div>
        <div className="rounded-lg bg-[#FFF4E8]/80 px-2.5 py-1.5 text-brand-navy">
          <span className="font-bold text-[#C26410]">Area Gas:</span> Hidrogen &amp; kanan atas (N,
          O, F, Cl, Gas Mulia)
        </div>
      </div>
    </div>
  );
}

function AuditoryPeriodicVoiceStage() {
  const [activeIndex, setActiveIndex] = useState<number>(-1); // 0..6 = elements, 7 = mnemonic
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window
  );
  const cancelledRef = useRef(false);

  const stopSequence = useCallback(() => {
    cancelledRef.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveIndex(-1);
  }, []);

  const playSequence = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    cancelledRef.current = false;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith("id"));

    const steps = [
      ...GROUP_1A.map((el) => `${el.symbol}, ${el.name}`),
      "Atau hafalkan singkatannya: Hari, Libur, Nanti, Kita, Rebut, Case, Free!",
    ];

    const speakStep = (index: number) => {
      if (cancelledRef.current || index >= steps.length) {
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(steps[index]);
      utterance.lang = "id-ID";
      utterance.rate = index === steps.length - 1 ? 0.96 : 1.05;
      if (idVoice) utterance.voice = idVoice;

      utterance.onstart = () => {
        if (cancelledRef.current) return;
        setIsSpeaking(true);
        setActiveIndex(index);
      };

      utterance.onend = () => {
        if (cancelledRef.current) return;
        if (index + 1 < steps.length) {
          speakStep(index + 1);
        } else {
          setIsSpeaking(false);
        }
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    };

    speakStep(0);
  }, []);

  useEffect(() => {
    playSequence();
    return () => {
      cancelledRef.current = true;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [playSequence]);

  const isMnemonicActive = activeIndex === GROUP_1A.length;

  return (
    <div className="mx-auto w-full max-w-[620px] rounded-2xl border border-secondary/35 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EEFF] px-3 py-1 text-xs font-bold text-[#7C3AED]">
          <Volume2 className="size-3.5" aria-hidden="true" />
          Urutan Suara Golongan IA (H → Fr)
        </span>

        {speechSupported && (
          <button
            type="button"
            onClick={isSpeaking ? stopSequence : playSequence}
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
                Putar Ulang Suara
              </>
            )}
          </button>
        )}
      </div>

      {/* Vertical-to-row sequence of Group 1A highlighting active spoken element */}
      <div className="mt-3.5 grid grid-cols-7 gap-1.5">
        {GROUP_1A.map((el, idx) => {
          const isCurrent = activeIndex === idx;
          return (
            <div
              key={el.symbol}
              className={`flex flex-col items-center rounded-xl border px-1 py-2 text-center transition-all duration-150 ${
                isCurrent
                  ? "scale-[1.04] border-2 border-primary bg-[#EEF4FF] shadow-xs"
                  : "border-slate-200 bg-slate-50/75"
              }`}
            >
              <span className="text-[9px] font-semibold text-slate-400">{el.number}</span>
              <span
                className={`text-sm font-bold sm:text-base ${
                  isCurrent ? "text-primary" : "text-brand-navy"
                }`}
              >
                {el.symbol}
              </span>
              <span className="mt-0.5 truncate w-full text-[9.5px] font-semibold text-slate-600">
                {el.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mnemonic Singkatan Banner */}
      <div
        className={`mt-3.5 rounded-xl border px-4 py-3 transition-colors duration-200 ${
          isMnemonicActive
            ? "border-2 border-secondary bg-[#F3EEFF]/80"
            : "border-slate-200 bg-slate-50/80"
        }`}
      >
        <p className="text-[11px] font-bold uppercase tracking-wide text-[#7C3AED]">
          Jembatan Keledai (Singkatan)
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold text-brand-navy">
          {GROUP_1A.map((el) => (
            <span key={el.symbol} className="inline-flex items-baseline">
              <span className="text-primary underline decoration-primary/40 underline-offset-2">
                {el.mnemonic}
              </span>
              <span className="ml-0.5 text-[11px] font-semibold text-slate-400">({el.symbol})</span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

function KinestheticHandwritingCard() {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("H");
  const note = ELEMENT_NOTES[selectedSymbol] ?? ELEMENT_NOTES.H;

  return (
    <div
      className="relative mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl border border-slate-300/90 bg-[#FFFEFA] shadow-xs"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Spiral notebook edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-3 left-2 flex flex-col justify-between"
      >
        {Array.from({ length: 7 }).map((_, idx) => (
          <span
            key={idx}
            className="block h-2.5 w-3.5 rounded-full border-2 border-slate-700 bg-slate-100"
          />
        ))}
      </div>

      <div className="py-4 pr-4 pl-9 sm:py-5 sm:pr-6 sm:pl-11">
        {/* Interactive element picker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-800/75 pb-2.5">
          <p className="font-hand text-2xl font-bold leading-none text-slate-900">
            Catatan Tulis Ulang Unsur
          </p>
          <div className="flex items-center gap-1.5">
            {Object.keys(ELEMENT_NOTES).map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => setSelectedSymbol(sym)}
                aria-pressed={selectedSymbol === sym}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                  selectedSymbol === sym
                    ? "border-primary bg-primary text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-primary"
                }`}
              >
                {sym}
              </button>
            ))}
          </div>
        </div>

        {/* Handwritten Element Sheet */}
        <div className="mt-3.5 grid items-start gap-4 sm:grid-cols-12">
          {/* Hand-drawn element box */}
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-slate-800 bg-white/95 p-3 text-center sm:col-span-4">
            <span className="self-start font-hand text-base font-bold text-primary">
              No. {note.atomicNumber}
            </span>
            <span className="font-hand text-5xl font-bold leading-none text-slate-900">
              {note.symbol}
            </span>
            <span className="mt-1 font-hand text-xl font-bold text-slate-700">{note.name}</span>
          </div>

          {/* Handwritten facts animated with TextType */}
          <div className="space-y-2 font-hand text-[18px] leading-snug text-slate-900 sm:col-span-8">
            <p className="rounded-md bg-[#EEF4FF]/80 px-2.5 py-1">
              <span className="font-bold text-primary">Nomor Atom: </span>
              <TextType
                key={`${note.symbol}-num`}
                text={note.atomicNumber}
                speedMs={30}
                showCursor={false}
              />
              {"  ·  "}
              <span className="font-bold text-[#15803D]">Wujud: </span>
              <TextType
                key={`${note.symbol}-state`}
                text={note.stateLabel}
                speedMs={24}
                startDelayMs={180}
                showCursor={false}
              />
            </p>

            <p className="rounded-md bg-[#FFF4E8]/85 px-2.5 py-1">
              <span className="font-bold text-[#C26410]">Massa Jenis: </span>
              <TextType
                key={`${note.symbol}-dens`}
                text={note.density}
                speedMs={24}
                startDelayMs={450}
                showCursor={false}
              />
            </p>

            <p className="rounded-md border border-[#DC2626]/55 bg-white/90 px-2.5 py-1.5">
              <span className="font-bold text-[#C2410C]">Ditemukan &amp; Kegunaan: </span>
              <TextType
                key={`${note.symbol}-use`}
                text={note.usage}
                speedMs={20}
                startDelayMs={850}
              />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Q3PeriodikStage({ mode }: Q3PeriodikStageProps) {
  if (mode === "a") return <VisualPeriodicMap />;
  if (mode === "b") return <AuditoryPeriodicVoiceStage />;
  if (mode === "c") return <KinestheticHandwritingCard />;
  return <DefaultPeriodikScene />;
}
