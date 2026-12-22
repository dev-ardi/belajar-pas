"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { Q1LarutanStage } from "@/components/illustrations/q1-larutan-stage";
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
    default: {
      tag: "Kimia · Larutan",
      caption:
        "Bayangkan kamu baru membuka bab Kimia Larutan. Pendekatan mana yang langsung kamu pilih?",
    },
    a: {
      tag: "Visual · Peta Konsep",
      caption:
        "Roadmap visual memetakan jenis larutan, derajat ionisasi, dan nyala lampu dalam satu pandangan.",
    },
    b: {
      tag: "Auditori · Penjelasan Guru",
      caption:
        "Guru menjelaskan materi Kimia Larutan secara lisan (±10 detik). Tekan Hentikan atau Putar Ulang kapan saja.",
    },
    c: {
      tag: "Kinestetik · Lab Interaktif",
      caption:
        "Coba pilih zat terlarut dan geser takaran sendok untuk melihat reaksi ion dan nyala lampu secara langsung!",
    },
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
    mode === "a" ? "#4255FF" : mode === "b" ? "#9D62FF" : mode === "c" ? "#FFA95A" : "#282E3E";
  const softFill =
    mode === "a" ? "#EEF2FF" : mode === "b" ? "#F3EBFF" : mode === "c" ? "#FFF4E8" : "#F6F7FB";

  if (mode === "default") {
    return (
      <g>
        {/* Subtle floating card shadow */}
        <rect x="42" y="28" width="276" height="162" rx="18" fill="#CBD5E1" opacity="0.35" />
        <rect
          x="38"
          y="20"
          width="284"
          height="164"
          rx="18"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />
        {/* Clean top bar hint */}
        <rect x="58" y="38" width="76" height="9" rx="4.5" fill="#CBD5E1" />

        {/* Three waiting mode tiles */}
        <rect
          x="58"
          y="64"
          width="74"
          height="98"
          rx="12"
          fill="#F5F8FF"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        <rect x="77" y="88" width="12" height="10" rx="2.5" fill="#4255FF" />
        <path
          d="M89 93L98 86M89 93L98 100"
          stroke="#4255FF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="101" cy="86" r="4" fill="#4255FF" />
        <circle cx="101" cy="100" r="4" fill="#4255FF" />
        <rect x="72" y="124" width="46" height="5" rx="2.5" fill="#93C5FD" />
        <rect x="78" y="136" width="34" height="5" rx="2.5" fill="#CBD5E1" />

        {/* Question order badge on tile 1 */}
        <circle cx="130" cy="66" r="12" fill="#4255FF" />
        <text
          x="130"
          y="70.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          {questionOrder}
        </text>

        <rect
          x="143"
          y="64"
          width="74"
          height="98"
          rx="12"
          fill="#FAF5FF"
          stroke="#D8B4FE"
          strokeWidth="1.5"
        />
        <rect x="166" y="92" width="4" height="14" rx="2" fill="#9D62FF" />
        <rect x="174" y="84" width="4" height="28" rx="2" fill="#6366F1" />
        <rect x="182" y="80" width="4" height="36" rx="2" fill="#4255FF" />
        <rect x="190" y="90" width="4" height="18" rx="2" fill="#9D62FF" />
        <rect x="158" y="124" width="44" height="5" rx="2.5" fill="#D8B4FE" />
        <rect x="164" y="136" width="32" height="5" rx="2.5" fill="#E2E8F0" />

        <rect
          x="228"
          y="64"
          width="74"
          height="98"
          rx="12"
          fill="#FFF9F0"
          stroke="#FDBA74"
          strokeWidth="1.5"
        />
        <rect x="252" y="88" width="12" height="22" rx="4" fill="#FFA95A" />
        <rect x="266" y="82" width="12" height="28" rx="4" fill="#E68A2E" />
        <circle cx="258" cy="96" r="2.5" fill="#FFFFFF" />
        <path d="M270 96H274M272 94V98" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="242" y="124" width="46" height="5" rx="2.5" fill="#FDBA74" />
        <rect x="248" y="136" width="34" height="5" rx="2.5" fill="#E2E8F0" />
      </g>
    );
  }

  if (mode === "a") {
    return (
      <g>
        <rect
          x="26"
          y="18"
          width="308"
          height="174"
          rx="16"
          fill="#FFFFFF"
          stroke={accentFill}
          strokeWidth="2"
        />
        <rect x="44" y="34" width="96" height="20" rx="10" fill={softFill} />
        <circle cx="56" cy="44" r="4" fill={accentFill} />
        <rect x="66" y="41" width="58" height="6" rx="3" fill={accentFill} />

        {questionOrder % 2 === 1 ? (
          <g>
            <path
              d="M114 118 C146 118, 148 80, 184 80"
              stroke="#4255FF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M114 118 L184 118" stroke="#282E3E" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M114 118 C146 118, 148 156, 184 156"
              stroke="#9D62FF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <rect x="46" y="92" width="68" height="52" rx="10" fill="#282E3E" />
            <rect x="58" y="108" width="44" height="6" rx="3" fill="#FFFFFF" />
            <rect x="58" y="120" width="28" height="6" rx="3" fill="#FFA95A" />

            <rect
              x="184"
              y="64"
              width="128"
              height="30"
              rx="8"
              fill="#EEF2FF"
              stroke="#4255FF"
              strokeWidth="1.5"
            />
            <rect x="198" y="76" width="64" height="6" rx="3" fill="#4255FF" />
            <circle cx="294" cy="79" r="6" fill="#4255FF" />

            <rect
              x="184"
              y="103"
              width="128"
              height="30"
              rx="8"
              fill="#F6F7FB"
              stroke="#282E3E"
              strokeWidth="1.5"
            />
            <rect x="198" y="115" width="76" height="6" rx="3" fill="#282E3E" />
            <circle cx="294" cy="118" r="6" fill="#29CC57" />

            <rect
              x="184"
              y="142"
              width="128"
              height="30"
              rx="8"
              fill="#F3EBFF"
              stroke="#9D62FF"
              strokeWidth="1.5"
            />
            <rect x="198" y="154" width="54" height="6" rx="3" fill="#9D62FF" />
            <circle cx="294" cy="157" r="6" fill="#9D62FF" />
          </g>
        ) : (
          <g>
            <rect
              x="46"
              y="68"
              width="124"
              height="104"
              rx="10"
              fill="#F6F7FB"
              stroke="#D9DDE8"
              strokeWidth="1.5"
            />
            <rect x="58" y="82" width="60" height="8" rx="4" fill="#282E3E" />
            <rect x="58" y="100" width="96" height="14" rx="4" fill="#EEF2FF" />
            <rect x="64" y="105" width="64" height="4.5" rx="2.25" fill="#4255FF" />
            <rect x="58" y="122" width="96" height="14" rx="4" fill="#FFF4E8" />
            <rect x="64" y="127" width="74" height="4.5" rx="2.25" fill="#FFA95A" />
            <rect x="58" y="144" width="96" height="14" rx="4" fill="#E9FAF0" />
            <rect x="64" y="149" width="52" height="4.5" rx="2.25" fill="#29CC57" />

            <rect x="184" y="68" width="130" height="104" rx="10" fill="#282E3E" />
            <rect x="202" y="124" width="20" height="32" rx="4" fill="#B689FF" />
            <rect x="230" y="100" width="20" height="56" rx="4" fill="#4255FF" />
            <rect x="258" y="86" width="20" height="70" rx="4" fill="#29CC57" />
            <rect x="286" y="110" width="14" height="46" rx="4" fill="#FFA95A" />
            <path
              d="M204 110 L240 90 L268 78 L292 94"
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
          y="18"
          width="308"
          height="174"
          rx="16"
          fill="#FFFFFF"
          stroke={accentFill}
          strokeWidth="2"
        />
        <rect x="44" y="34" width="104" height="20" rx="10" fill={softFill} />
        <circle cx="56" cy="44" r="4" fill={accentFill} />
        <rect x="66" y="41" width="66" height="6" rx="3" fill={accentFill} />

        <circle cx="116" cy="122" r="46" fill="#F3EBFF" />
        <circle cx="116" cy="122" r="31" fill="#FFFFFF" stroke="#9D62FF" strokeWidth="2" />
        <rect x="98" y="114" width="5.5" height="16" rx="2.75" fill="#B689FF" />
        <rect x="108" y="104" width="5.5" height="36" rx="2.75" fill="#9D62FF" />
        <rect x="118" y="98" width="5.5" height="48" rx="2.75" fill="#282E3E" />
        <rect x="128" y="108" width="5.5" height="28" rx="2.75" fill="#4255FF" />

        <rect x="184" y="64" width="130" height="46" rx="12" fill="#282E3E" />
        <rect x="200" y="78" width="76" height="6" rx="3" fill="#FFFFFF" />
        <rect x="200" y="91" width="50" height="5.5" rx="2.75" fill="#B689FF" />
        <circle cx="296" cy="87" r="6" fill="#29CC57" />

        <rect
          x="172"
          y="122"
          width="142"
          height="48"
          rx="12"
          fill="#F6F7FB"
          stroke="#9D62FF"
          strokeWidth="1.5"
        />
        <rect x="188" y="138" width="88" height="6" rx="3" fill="#282E3E" />
        <rect x="188" y="151" width="62" height="5.5" rx="2.75" fill="#9D62FF" />
        <circle cx="294" cy="147" r="7" fill="#FFA95A" />
      </g>
    );
  }

  return (
    <g>
      <rect
        x="26"
        y="18"
        width="308"
        height="174"
        rx="16"
        fill="#FFFFFF"
        stroke={accentFill}
        strokeWidth="2"
      />
      <rect x="44" y="34" width="112" height="20" rx="10" fill={softFill} />
      <circle cx="56" cy="44" r="4" fill={accentFill} />
      <rect x="66" y="41" width="74" height="6" rx="3" fill="#D97706" />

      <line
        x1="48"
        y1="166"
        x2="312"
        y2="166"
        stroke="#282E3E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <rect x="54" y="108" width="64" height="58" rx="10" fill="#4255FF" />
      <circle cx="86" cy="137" r="12" fill="#FFFFFF" opacity="0.9" />
      <circle cx="86" cy="137" r="5" fill="#4255FF" />

      <rect x="132" y="82" width="68" height="84" rx="10" fill="#FFA95A" />
      <path d="M154 124H178M166 112V136" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />

      <rect x="214" y="118" width="90" height="48" rx="10" fill="#282E3E" />
      <rect x="228" y="134" width="40" height="6" rx="3" fill="#FFFFFF" />
      <rect x="228" y="146" width="26" height="5" rx="2.5" fill="#29CC57" />
      <circle cx="286" cy="142" r="9" fill="#29CC57" />
      <path
        d="M282 142L285 145L291 139"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect
        x="220"
        y="62"
        width="78"
        height="34"
        rx="9"
        fill="#F3EBFF"
        stroke="#9D62FF"
        strokeWidth="1.5"
      />
      <path
        d="M259 98V112M254 107L259 112L264 107"
        stroke="#9D62FF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="234" y="76" width="50" height="6" rx="3" fill="#9D62FF" />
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
    <div className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 px-5 py-5 sm:px-7 sm:py-6">
      {/* Subtle geometric backdrop accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-indigo-100/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -left-10 size-32 rounded-full bg-blue-100/45"
      />

      {/* Top-left horizontal status badge & status text */}
      <div className="relative flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-brand-navy shadow-2xs">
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
        <span className="text-xs font-medium text-slate-500">
          {mode === "default" ? "Menunggu pilihanmu" : "Visual aktif"}
        </span>
      </div>

      {/* Centered interactive SVG / experiential stage */}
      <div
        className={`relative mx-auto mt-3 w-full ${
          questionOrder === 1 ? "max-w-[640px]" : "max-w-[360px] sm:max-w-[400px]"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={illustrationKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {questionOrder === 1 ? (
              <Q1LarutanStage mode={mode} />
            ) : (
              <svg
                viewBox="0 0 360 206"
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
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Centered short caption beneath SVG */}
      <p
        className="relative mt-2 flex items-center justify-center gap-1.5 text-center text-sm text-slate-600"
        aria-live="polite"
      >
        <Lightbulb className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
        <span>{meta.caption}</span>
      </p>
    </div>
  );
}

interface OptionSpotIllustrationProps {
  variant: "a" | "b" | "c";
  selected: boolean;
}

export function OptionSpotIllustration({ variant, selected }: OptionSpotIllustrationProps) {
  if (variant === "a") {
    return (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill={selected ? "#E0E7FF" : "#EEF2FF"}
          stroke={selected ? "#4255FF" : "#DBEAFE"}
          strokeWidth="1.25"
        />
        <rect x="8" y="15" width="9" height="10" rx="2.5" fill="#4255FF" />
        <path
          d="M17 20H21M21 20L25 14M21 20L25 26"
          stroke="#4255FF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="28" cy="14" r="3.5" fill="#4255FF" />
        <circle cx="28" cy="26" r="3.5" fill="#6366F1" />
      </svg>
    );
  }

  if (variant === "b") {
    return (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill={selected ? "#EDE9FE" : "#F5F3FF"}
          stroke={selected ? "#9D62FF" : "#EDE9FE"}
          strokeWidth="1.25"
        />
        <rect x="10.5" y="17" width="3.2" height="7" rx="1.6" fill="#A78BFA" />
        <rect x="15.5" y="12.5" width="3.2" height="16" rx="1.6" fill="#7C3AED" />
        <rect x="20.5" y="9.5" width="3.2" height="22" rx="1.6" fill="#4255FF" />
        <rect x="25.5" y="14.5" width="3.2" height="12" rx="1.6" fill="#8B5CF6" />
      </svg>
    );
  }

  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill={selected ? "#FFEDD5" : "#FFF7ED"}
        stroke={selected ? "#FFA95A" : "#FFEDD5"}
        strokeWidth="1.25"
      />
      <rect x="9" y="19" width="9.5" height="11" rx="2.5" fill="#FFA95A" />
      <rect x="20.5" y="13" width="10.5" height="17" rx="2.5" fill="#E68A2E" />
      <path
        d="M23.8 21.5H27.8M25.8 19.5V23.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="13.7" cy="13.5" r="3" fill="#282E3E" />
    </svg>
  );
}
