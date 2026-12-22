"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { Q1LarutanStage } from "@/components/illustrations/q1-larutan-stage";
import { Q2CatatanStage } from "@/components/illustrations/q2-catatan-stage";
import { Q3PeriodikStage } from "@/components/illustrations/q3-periodik-stage";
import { Q4FotosintesisStage, Q5GrafikStage } from "@/components/illustrations/q4-q5-stages";
import {
  Q6OhmStage,
  Q7SejarahStage,
  Q8PresentasiStage,
} from "@/components/illustrations/q6-q8-stages";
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
    default: {
      tag: "Kimia · Catatan Kelas",
      caption: "Materi Kimia Larutan sedang dijelaskan cepat di kelas. Bagaimana bentuk catatanmu?",
    },
    a: {
      tag: "Visual · Catatan Tulisan Tangan",
      caption:
        "Catatan grid tulisan tangan dengan sketsa gelas, panah sebab-akibat, dan kotak rumus berwarna.",
    },
    b: {
      tag: "Auditori · Rangkuman 10 Detik",
      caption:
        "Poin-poin ringkas hasil menyimak penjelasan lisan guru lalu ditulis dengan bahasa sendiri.",
    },
    c: {
      tag: "Kinestetik · Poin & Rumus Kilat",
      caption:
        "Hanya poin inti dan rumus cepat yang langsung siap diuji lewat latihan soal singkat.",
    },
  },
  3: {
    default: {
      tag: "Kimia · Tabel Periodik",
      caption:
        "Bayangkan kamu perlu menghafal Tabel Periodik Unsur. Teknik mana yang paling natural?",
    },
    a: {
      tag: "Visual · Area Wujud Zat",
      caption:
        "Peta warna memisahkan unsur Padat, Cair, dan Gas ke area berbeda agar cepat terekam.",
    },
    b: {
      tag: "Auditori · Suara & Singkatan",
      caption:
        "Menyebutkan Golongan IA satu per satu (H sampai Fr) lalu diringkas dengan jembatan keledai.",
    },
    c: {
      tag: "Kinestetik · Tulis Ulang Fakta",
      caption:
        "Menulis ulang nomor atom, massa jenis, dan kegunaan nyata unsur agar langsung menempel.",
    },
  },
  4: {
    default: {
      tag: "Biologi · Belajar Kelompok",
      caption: "Saat membedah bab Fotosintesis bareng teman, peran mana yang paling kamu nikmati?",
    },
    a: {
      tag: "Visual · Bagan Papan Tulis",
      caption:
        "Memetakan bahan masuk, proses kloroplas, dan hasil fotosintesis jadi satu bagan alur.",
    },
    b: {
      tag: "Auditori · Tanya Jawab Lisan",
      caption: "Menjawab pertanyaan teman secara verbal membuat alur konsep makin kuat di ingatan.",
    },
    c: {
      tag: "Kinestetik · Simulasi Persamaan",
      caption: "Langsung melengkapi persamaan reaksi fotosintesis lewat praktik interaktif.",
    },
  },
  5: {
    default: {
      tag: "Matematika · Aplikasi Grafik",
      caption:
        "Baru pertama kali membuka aplikasi grafik fungsi y = mx + c. Apa langkah pertamamu?",
    },
    a: {
      tag: "Visual · Panduan Berlabel",
      caption: "Mengikuti panduan 3 langkah berlabel untuk mengenal fungsi tiap bagian layar.",
    },
    b: {
      tag: "Auditori · Arahan Teman",
      caption: "Mendengarkan penjelasan singkat teman tentang cara kerja parameter m dan c.",
    },
    c: {
      tag: "Kinestetik · Eksplorasi Slider",
      caption:
        "Geser langsung slider gradien (m) dan titik potong (c) untuk melihat perubahan garis!",
    },
  },
  6: {
    default: {
      tag: "Fisika · Hukum Ohm",
      caption:
        "Buntu mengerjakan soal Hukum Ohm (V = I × R)? Pilih cara tercepatmu keluar dari buntu.",
    },
    a: {
      tag: "Visual · Segitiga Rumus",
      caption: "Melihat segitiga rumus V-I-R dan contoh penyelesaian tertulis yang terstruktur.",
    },
    b: {
      tag: "Auditori · Diskusi Mentor",
      caption: "Menyuarakan bagian yang membingungkan bersama mentor hingga solusinya terbuka.",
    },
    c: {
      tag: "Kinestetik · Uji Coba Rangkaian",
      caption: "Ubah langsung tegangan (V) dan hambatan (R) untuk mengamati perubahan arus (I).",
    },
  },
  7: {
    default: {
      tag: "Sejarah · Review H-1",
      caption: "Besok ujian Sejarah Proklamasi 1945. Metode review mana yang paling menenangkanmu?",
    },
    a: {
      tag: "Visual · Timeline Warna",
      caption: "Memindai linimasa 15–17 Agustus 1945 berkode warna dalam sekali lihat.",
    },
    b: {
      tag: "Auditori · Teknik Mengajar",
      caption: "Menjelaskan ulang kronologi Proklamasi dengan lantang seolah mengajar orang lain.",
    },
    c: {
      tag: "Kinestetik · Simulasi Tryout",
      caption: "Langsung menjajal latihan soal cepat dengan timer untuk melatih refleks ujian.",
    },
  },
  8: {
    default: {
      tag: "Proyek · Presentasi Kelas",
      caption: "Saat mempresentasikan proyek Hemat Energi LED, kekuatan apa yang kamu tonjolkan?",
    },
    a: {
      tag: "Visual · Slide Grafik",
      caption: "Grafik batang perbandingan daya 60W vs 9W langsung meyakinkan audiens.",
    },
    b: {
      tag: "Auditori · Narasi & Analogi",
      caption: "Penyampaian lisan yang runtut dan analogi sehari-hari menjaga perhatian kelas.",
    },
    c: {
      tag: "Kinestetik · Demo Prototipe",
      caption: "Tekan saklar demo Pijar vs LED di depan kelas untuk membuktikan penghematannya!",
    },
  },
};

function renderQuestionStage(questionOrder: number, mode: SceneMode) {
  switch (questionOrder) {
    case 1:
      return <Q1LarutanStage mode={mode} />;
    case 2:
      return <Q2CatatanStage mode={mode} />;
    case 3:
      return <Q3PeriodikStage mode={mode} />;
    case 4:
      return <Q4FotosintesisStage mode={mode} />;
    case 5:
      return <Q5GrafikStage mode={mode} />;
    case 6:
      return <Q6OhmStage mode={mode} />;
    case 7:
      return <Q7SejarahStage mode={mode} />;
    case 8:
      return <Q8PresentasiStage mode={mode} />;
    default:
      return <Q1LarutanStage mode={mode} />;
  }
}

export function QuizSceneIllustration({
  illustrationKey,
  questionOrder,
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

      {/* Centered interactive experiential VAK stage */}
      <div className="relative mx-auto mt-3 w-full max-w-[640px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={illustrationKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {renderQuestionStage(questionOrder, mode)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Centered short caption beneath stage */}
      <p
        className="relative mt-2.5 flex items-center justify-center gap-1.5 text-center text-sm text-slate-600"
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
