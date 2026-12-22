"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { QuizIllustrationKey } from "@/types/quiz";

interface QuizSceneIllustrationProps {
  illustrationKey: QuizIllustrationKey;
  questionOrder: number;
  selectedLabel?: string;
}

type SceneMode = "default" | "a" | "b" | "c";

function parseMode(key: QuizIllustrationKey): SceneMode {
  if (key.endsWith("-a")) return "a";
  if (key.endsWith("-b")) return "b";
  if (key.endsWith("-c")) return "c";
  return "default";
}

const SCENE_META: Record<number, Record<SceneMode, { tag: string; caption: string }>> = {
  1: {
    default: { tag: "Bab Baru", caption: "Pilih cara pertamamu membedah materi baru." },
    a: { tag: "Peta Konsep", caption: "Menyusun bab rumit jadi diagram alur visual." },
    b: { tag: "Penjelasan Lisan", caption: "Menyimak alur materi lewat suara & cerita." },
    c: { tag: "Langsung Praktik", caption: "Mencoba contoh soal sejak langkah pertama." },
  },
  2: {
    default: { tag: "Mencatat di Kelas", caption: "Pilih gaya mencatat yang paling pas untukmu." },
    a: { tag: "Catatan Terstruktur", caption: "Kode warna, panah, dan sketsa merapikan konsep." },
    b: { tag: "Simak & Rangkum", caption: "Menangkap inti ucapan lalu ditulis dengan bahasamu." },
    c: { tag: "Catat + Uji Contoh", caption: "Menulis poin inti sembari langsung melatihnya." },
  },
  3: {
    default: {
      tag: "Mengingat Konsep",
      caption: "Pilih teknik yang paling cepat menempel di ingatan.",
    },
    a: { tag: "Kartu & Warna", caption: "Posisi tabel dan warna stabilo mengunci memori." },
    b: { tag: "Ritme & Suara", caption: "Pelafalan berulang memperkuat daya ingat." },
    c: { tag: "Gerak & Tulis Ulang", caption: "Aksi fisik dan menulis ulang menguatkan hafalan." },
  },
  4: {
    default: { tag: "Belajar Kelompok", caption: "Pilih peranmu dalam sesi belajar bareng teman." },
    a: { tag: "Papan Peta Ide", caption: "Memetakan gagasan kelompok dalam satu bagan." },
    b: { tag: "Diskusi Aktif", caption: "Tanya-jawab lisan untuk menguji pemahaman." },
    c: { tag: "Simulasi Kasus", caption: "Mengerjakan latihan & studi kasus bersama." },
  },
  5: {
    default: {
      tag: "Alat & Aplikasi Baru",
      caption: "Pilih langkah spontanmu mengenal tools baru.",
    },
    a: { tag: "Panduan Visual", caption: "Mengikuti tangkapan layar dan infografik langkah." },
    b: { tag: "Arahan Teman", caption: "Mendengarkan penjelasan singkat fungsi tiap fitur." },
    c: { tag: "Eksplorasi Mandiri", caption: "Langsung klik dan uji coba tombolnya sendiri." },
  },
  6: {
    default: {
      tag: "Saat Menemui Kendala",
      caption: "Pilih cara andalanmu keluar dari kebuntuan.",
    },
    a: { tag: "Contoh Terstruktur", caption: "Membandingkan pola langkah tertulis & grafik." },
    b: { tag: "Berdiskusi", caption: "Menyuarakan kebingungan agar alurnya terbuka." },
    c: { tag: "Bongkar & Coba Ulang", caption: "Menguji beberapa pendekatan alternatif langsung." },
  },
  7: {
    default: { tag: "Persiapan Ujian", caption: "Pilih rutinitas review favoritmu H-1 ujian." },
    a: { tag: "Pindai Mind Map", caption: "Meninjau ringkasan tabel dan sorotan warna." },
    b: { tag: "Teknik Mengajar", caption: "Menjelaskan ulang materi seolah mengajar kelas." },
    c: { tag: "Simulasi Tryout", caption: "Melatih refleks soal dengan timer nyata." },
  },
  8: {
    default: {
      tag: "Presentasi Proyek",
      caption: "Pilih kekuatan utama yang ingin kamu tampilkan.",
    },
    a: { tag: "Slide Visual Kuat", caption: "Grafik dan bagan bersih membantu audiens paham." },
    b: { tag: "Narasi & Dialog", caption: "Penyampaian runtut dengan analogi dan tanya-jawab." },
    c: { tag: "Demo Langsung", caption: "Prototipe nyata memperlihatkan konsep beraksi." },
  },
};

function renderSceneArtwork(questionOrder: number, mode: SceneMode) {
  const accentFill =
    mode === "a" ? "#456DFF" : mode === "b" ? "#9D62FF" : mode === "c" ? "#FFA95A" : "#27455C";
  const softFill =
    mode === "a" ? "#EEF2FF" : mode === "b" ? "#F3EBFF" : mode === "c" ? "#FFF4E8" : "#F5F7FA";

  if (mode === "default") {
    return (
      <g>
        <rect
          x="34"
          y="24"
          width="292"
          height="172"
          rx="16"
          fill="#FFFFFF"
          stroke="#E3E8EF"
          strokeWidth="1.5"
        />
        {/* Neutral question prompt board */}
        <rect x="54" y="42" width="84" height="18" rx="9" fill="#F5F7FA" />
        <rect x="64" y="48" width="52" height="6" rx="3" fill="#27455C" opacity="0.45" />

        {/* Three waiting mode tiles */}
        <rect
          x="54"
          y="76"
          width="76"
          height="96"
          rx="12"
          fill="#EEF2FF"
          stroke="#456DFF"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle cx="92" cy="112" r="14" fill="#FFFFFF" stroke="#456DFF" strokeWidth="2" />
        <rect x="86" y="107" width="12" height="10" rx="2.5" fill="#456DFF" />
        <rect x="70" y="140" width="44" height="6" rx="3" fill="#456DFF" opacity="0.5" />

        <rect
          x="142"
          y="76"
          width="76"
          height="96"
          rx="12"
          fill="#F3EBFF"
          stroke="#9D62FF"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle cx="180" cy="112" r="14" fill="#FFFFFF" stroke="#9D62FF" strokeWidth="2" />
        <rect x="174" y="108" width="3" height="8" rx="1.5" fill="#9D62FF" />
        <rect x="179" y="104" width="3" height="16" rx="1.5" fill="#9D62FF" />
        <rect x="184" y="107" width="3" height="10" rx="1.5" fill="#9D62FF" />
        <rect x="158" y="140" width="44" height="6" rx="3" fill="#9D62FF" opacity="0.5" />

        <rect
          x="230"
          y="76"
          width="76"
          height="96"
          rx="12"
          fill="#FFF4E8"
          stroke="#FFA95A"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle cx="268" cy="112" r="14" fill="#FFFFFF" stroke="#FFA95A" strokeWidth="2" />
        <path
          d="M262 112H274M268 106V118"
          stroke="#FFA95A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect x="246" y="140" width="44" height="6" rx="3" fill="#FFA95A" opacity="0.7" />

        {/* Question number marker */}
        <circle cx="300" cy="48" r="14" fill="#27455C" />
        <text
          x="300"
          y="53"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          {questionOrder}
        </text>
      </g>
    );
  }

  if (mode === "a") {
    return (
      <g>
        <rect
          x="26"
          y="20"
          width="308"
          height="180"
          rx="16"
          fill="#FFFFFF"
          stroke={accentFill}
          strokeWidth="2"
        />
        <rect x="44" y="36" width="96" height="20" rx="10" fill={softFill} />
        <circle cx="56" cy="46" r="4" fill={accentFill} />
        <rect x="66" y="43" width="58" height="6" rx="3" fill={accentFill} />

        {/* Contextual Visual Diagram varied by question group */}
        {questionOrder % 2 === 1 ? (
          <g>
            {/* Structured flow & diagram */}
            <path
              d="M114 122 C146 122, 148 84, 184 84"
              stroke="#456DFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M114 122 L184 122" stroke="#27455C" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M114 122 C146 122, 148 160, 184 160"
              stroke="#9D62FF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <rect x="46" y="96" width="68" height="52" rx="10" fill="#27455C" />
            <rect x="58" y="112" width="44" height="6" rx="3" fill="#FFFFFF" />
            <rect x="58" y="124" width="28" height="6" rx="3" fill="#FFA95A" />

            <rect
              x="184"
              y="68"
              width="128"
              height="30"
              rx="8"
              fill="#EEF2FF"
              stroke="#456DFF"
              strokeWidth="1.5"
            />
            <rect x="198" y="80" width="64" height="6" rx="3" fill="#456DFF" />
            <circle cx="294" cy="83" r="6" fill="#456DFF" />

            <rect
              x="184"
              y="107"
              width="128"
              height="30"
              rx="8"
              fill="#F5F7FA"
              stroke="#27455C"
              strokeWidth="1.5"
            />
            <rect x="198" y="119" width="76" height="6" rx="3" fill="#27455C" />
            <circle cx="294" cy="122" r="6" fill="#29CC57" />

            <rect
              x="184"
              y="146"
              width="128"
              height="30"
              rx="8"
              fill="#F3EBFF"
              stroke="#9D62FF"
              strokeWidth="1.5"
            />
            <rect x="198" y="158" width="54" height="6" rx="3" fill="#9D62FF" />
            <circle cx="294" cy="161" r="6" fill="#9D62FF" />
          </g>
        ) : (
          <g>
            {/* Color-coded structured board / slide / flashcards */}
            <rect
              x="46"
              y="72"
              width="124"
              height="106"
              rx="10"
              fill="#F5F7FA"
              stroke="#DCE2EA"
              strokeWidth="1.5"
            />
            <rect x="58" y="86" width="60" height="8" rx="4" fill="#27455C" />
            <rect x="58" y="104" width="96" height="14" rx="4" fill="#EEF2FF" />
            <rect x="64" y="109" width="64" height="4.5" rx="2.25" fill="#456DFF" />
            <rect x="58" y="126" width="96" height="14" rx="4" fill="#FFF4E8" />
            <rect x="64" y="131" width="74" height="4.5" rx="2.25" fill="#FFA95A" />
            <rect x="58" y="148" width="96" height="14" rx="4" fill="#E9FAF0" />
            <rect x="64" y="153" width="52" height="4.5" rx="2.25" fill="#29CC57" />

            {/* Chart & comparison panel */}
            <rect x="184" y="72" width="130" height="106" rx="10" fill="#27455C" />
            <rect x="202" y="128" width="20" height="32" rx="4" fill="#B689FF" />
            <rect x="230" y="104" width="20" height="56" rx="4" fill="#456DFF" />
            <rect x="258" y="90" width="20" height="70" rx="4" fill="#29CC57" />
            <rect x="286" y="114" width="14" height="46" rx="4" fill="#FFA95A" />
            <path
              d="M204 114 L240 94 L268 82 L292 98"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    );
  }

  if (mode === "b") {
    return (
      <g>
        <rect
          x="26"
          y="20"
          width="308"
          height="180"
          rx="16"
          fill="#FFFFFF"
          stroke={accentFill}
          strokeWidth="2"
        />
        <rect x="44" y="36" width="104" height="20" rx="10" fill={softFill} />
        <circle cx="56" cy="46" r="4" fill={accentFill} />
        <rect x="66" y="43" width="66" height="6" rx="3" fill={accentFill} />

        {/* Acoustic speaker / dialogue stage */}
        <circle cx="116" cy="126" r="48" fill="#F3EBFF" />
        <circle cx="116" cy="126" r="32" fill="#FFFFFF" stroke="#9D62FF" strokeWidth="2" />
        <rect x="98" y="118" width="5.5" height="16" rx="2.75" fill="#B689FF" />
        <rect x="108" y="108" width="5.5" height="36" rx="2.75" fill="#9D62FF" />
        <rect x="118" y="102" width="5.5" height="48" rx="2.75" fill="#27455C" />
        <rect x="128" y="112" width="5.5" height="28" rx="2.75" fill="#456DFF" />

        {/* Speech & discussion bubbles */}
        <rect x="184" y="68" width="130" height="46" rx="12" fill="#27455C" />
        <rect x="200" y="82" width="76" height="6" rx="3" fill="#FFFFFF" />
        <rect x="200" y="95" width="50" height="5.5" rx="2.75" fill="#B689FF" />
        <circle cx="296" cy="91" r="6" fill="#29CC57" />

        <rect
          x="172"
          y="126"
          width="142"
          height="50"
          rx="12"
          fill="#F5F7FA"
          stroke="#9D62FF"
          strokeWidth="1.5"
        />
        <rect x="188" y="142" width="88" height="6" rx="3" fill="#27455C" />
        <rect x="188" y="155" width="62" height="5.5" rx="2.75" fill="#9D62FF" />
        <circle cx="294" cy="151" r="7" fill="#FFA95A" />
      </g>
    );
  }

  return (
    <g>
      <rect
        x="26"
        y="20"
        width="308"
        height="180"
        rx="16"
        fill="#FFFFFF"
        stroke={accentFill}
        strokeWidth="2"
      />
      <rect x="44" y="36" width="112" height="20" rx="10" fill={softFill} />
      <circle cx="56" cy="46" r="4" fill={accentFill} />
      <rect x="66" y="43" width="74" height="6" rx="3" fill="#D97706" />

      {/* Interactive hands-on lab / simulation stage */}
      <line
        x1="48"
        y1="170"
        x2="312"
        y2="170"
        stroke="#27455C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <rect x="54" y="112" width="64" height="58" rx="10" fill="#456DFF" />
      <circle cx="86" cy="141" r="12" fill="#FFFFFF" opacity="0.9" />
      <circle cx="86" cy="141" r="5" fill="#456DFF" />

      <rect x="132" y="86" width="68" height="84" rx="10" fill="#FFA95A" />
      <path d="M154 128H178M166 116V140" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />

      <rect x="214" y="122" width="90" height="48" rx="10" fill="#27455C" />
      <rect x="228" y="138" width="40" height="6" rx="3" fill="#FFFFFF" />
      <rect x="228" y="150" width="26" height="5" rx="2.5" fill="#29CC57" />
      <circle cx="286" cy="146" r="9" fill="#29CC57" />
      <path
        d="M282 146L285 149L291 143"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Active action indicator */}
      <rect
        x="220"
        y="66"
        width="78"
        height="34"
        rx="9"
        fill="#F3EBFF"
        stroke="#9D62FF"
        strokeWidth="1.5"
      />
      <path
        d="M259 102V116M254 111L259 116L264 111"
        stroke="#9D62FF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="234" y="80" width="50" height="6" rx="3" fill="#9D62FF" />
    </g>
  );
}

export function QuizSceneIllustration({
  illustrationKey,
  questionOrder,
  selectedLabel,
}: QuizSceneIllustrationProps) {
  const mode = parseMode(illustrationKey);
  const meta = SCENE_META[questionOrder]?.[mode] ?? {
    tag: `Pertanyaan ${questionOrder}`,
    caption: "Pilih opsi jawaban untuk melihat visual pendukung.",
  };

  return (
    <div className="rounded-[14px] border border-border bg-surface-muted p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-semibold text-brand-navy border border-border">
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${
              mode === "a"
                ? "bg-primary"
                : mode === "b"
                  ? "bg-secondary"
                  : mode === "c"
                    ? "bg-warning"
                    : "bg-brand-navy"
            }`}
          />
          {meta.tag}
        </span>
        <span className="text-xs font-medium text-text-muted">
          {mode === "default" ? "Menunggu pilihanmu" : "Visual aktif"}
        </span>
      </div>

      <div className="overflow-hidden rounded-[12px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={illustrationKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <svg
              viewBox="0 0 360 220"
              fill="none"
              role="img"
              aria-label={
                selectedLabel
                  ? `Ilustrasi untuk pilihan: ${selectedLabel}`
                  : `Ilustrasi pertanyaan ${questionOrder}: ${meta.caption}`
              }
              className="h-auto w-full"
            >
              {renderSceneArtwork(questionOrder, mode)}
            </svg>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary" aria-live="polite">
        {meta.caption}
      </p>
    </div>
  );
}

interface OptionSpotIllustrationProps {
  variant: "a" | "b" | "c";
  selected: boolean;
}

export function OptionSpotIllustration({ variant, selected }: OptionSpotIllustrationProps) {
  const stroke = selected ? "#456DFF" : "#27455C";

  if (variant === "a") {
    return (
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="40"
          height="40"
          rx="10"
          fill={selected ? "#EEF2FF" : "#F5F7FA"}
          stroke={selected ? "#456DFF" : "#E3E8EF"}
          strokeWidth="1.25"
        />
        <rect x="8" y="15" width="11" height="12" rx="3" fill={stroke} />
        <path
          d="M19 21H24M24 21L27 14M24 21L27 28"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="30" cy="14" r="4" fill="#456DFF" />
        <circle cx="30" cy="28" r="4" fill="#9D62FF" />
      </svg>
    );
  }

  if (variant === "b") {
    return (
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="40"
          height="40"
          rx="10"
          fill={selected ? "#EEF2FF" : "#F5F7FA"}
          stroke={selected ? "#456DFF" : "#E3E8EF"}
          strokeWidth="1.25"
        />
        <rect x="11" y="18" width="3.5" height="8" rx="1.75" fill="#B689FF" />
        <rect x="16.5" y="13" width="3.5" height="18" rx="1.75" fill="#9D62FF" />
        <rect x="22" y="10" width="3.5" height="24" rx="1.75" fill={stroke} />
        <rect x="27.5" y="15" width="3.5" height="14" rx="1.75" fill="#456DFF" />
      </svg>
    );
  }

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="40"
        height="40"
        rx="10"
        fill={selected ? "#EEF2FF" : "#F5F7FA"}
        stroke={selected ? "#456DFF" : "#E3E8EF"}
        strokeWidth="1.25"
      />
      <rect x="9" y="21" width="10" height="11" rx="2.5" fill="#456DFF" />
      <rect x="21" y="13" width="12" height="19" rx="2.5" fill="#FFA95A" />
      <path d="M25 22.5H29M27 20.5V24.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="14" cy="14" r="3.5" fill={stroke} />
    </svg>
  );
}
