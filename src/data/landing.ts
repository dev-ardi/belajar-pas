import type { LearningStyle } from "@/types/quiz";

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  accent: "blue" | "purple" | "orange" | "green";
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface StylePreviewItem {
  style: LearningStyle;
  name: string;
  summary: string;
  signals: string[];
  exampleActivity: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const LANDING_PROBLEMS: ProblemItem[] = [
  {
    id: "metode-tidak-nyaman",
    title: "Belajar lama, tapi cepat lelah dan sulit menempel",
    description: "Sering kali bukan materinya yang berat, melainkan caranya belum cocok denganmu.",
  },
  {
    id: "terlalu-banyak-saran",
    title: "Terlalu banyak tips, bingung mulai dari mana",
    description: "Mencoba mind map, podcast, dan latihan soal sekaligus justru memecah fokus.",
  },
  {
    id: "belum-punya-titik-awal",
    title: "Belum punya patokan aktivitas belajar mandiri",
    description: "Mengenali preferensi belajar memberimu titik awal yang jelas untuk dicoba.",
  },
];

export const LANDING_BENEFITS: BenefitItem[] = [
  {
    id: "kenali-preferensi",
    title: "Kenali kecenderungan belajarmu",
    description: "Lihat pembagian skormu dari 8 pertanyaan berbasis situasi belajar sehari-hari.",
    accent: "blue",
  },
  {
    id: "pahami-tiga-kategori",
    title: "Pahami Visual, Auditori, dan Kinestetik",
    description: "Ketahui ciri utama, kelebihan, dan tantangan dari tiap gaya belajar.",
    accent: "purple",
  },
  {
    id: "tips-praktis",
    title: "Tips belajar yang langsung bisa dicoba",
    description: "Dapatkan 3–5 saran aktivitas konkret yang pas untuk siswa SMA dan mahasiswa.",
    accent: "orange",
  },
  {
    id: "eksplorasi-seimbang",
    title: "Mendorong eksplorasi, bukan membatasi",
    description: "Jika skor seimbang, kamu mendapat profil kombinasi agar tetap fleksibel.",
    accent: "green",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Jawab 8 pertanyaan",
    description: "Pilih skenario belajar yang paling sesuai—visualnya merespons langsung.",
  },
  {
    step: "02",
    title: "Isi nama dan email",
    description: "Hanya dipakai sementara di browser untuk mempersonalisasi halaman hasilmu.",
  },
  {
    step: "03",
    title: "Lihat hasil & tips",
    description: "Cek perbandingan skor tiga kategori beserta rekomendasi aktivitas belajarnya.",
  },
];

export const LEARNING_STYLE_PREVIEWS: StylePreviewItem[] = [
  {
    style: "visual",
    name: "Visual",
    summary: "Cepat menangkap pola lewat diagram, peta konsep, dan catatan berkode warna.",
    signals: ["Ingat letak catatan dan grafik", "Nyaman pakai mind map dan tabel"],
    exampleActivity: "Rangkum satu bab menjadi diagram alur dengan 2–3 warna konsisten.",
  },
  {
    style: "auditory",
    name: "Auditori",
    summary: "Lebih mudah paham lewat penjelasan lisan, diskusi, dan mengucap ulang konsep.",
    signals: ["Cepat tangkap inti dari penjelasan", "Terbantu saat menjelaskan ulang ke teman"],
    exampleActivity: "Jelaskan ulang inti materi selama 2 menit tanpa melihat buku.",
  },
  {
    style: "kinesthetic",
    name: "Kinestetik",
    summary: "Paling cepat mengerti saat langsung praktik, latihan soal, atau studi kasus.",
    signals: ["Paham setelah mencoba sendiri", "Suka praktikum dan simulasi soal"],
    exampleActivity: "Baca teori 15 menit lalu langsung kerjakan 3 contoh kasus nyata.",
  },
];

export const LANDING_FAQS: FaqItem[] = [
  {
    id: "apa-itu-belajarpas",
    question: "Apa itu BelajarPas?",
    answer:
      "Kuis gaya belajar interaktif bagi siswa SMA dan mahasiswa untuk mengenali preferensi Visual, Auditori, atau Kinestetik beserta tips belajarnya.",
  },
  {
    id: "berapa-lama",
    question: "Berapa lama waktu pengerjaannya?",
    answer:
      "Sekitar 2–3 menit untuk 8 pertanyaan. Kamu bebas kembali ke pertanyaan sebelumnya sebelum mengirim hasil.",
  },
  {
    id: "apakah-gratis",
    question: "Apakah kuis ini gratis?",
    answer: "Ya, 100% gratis dan bisa langsung dicoba tanpa registrasi akun.",
  },
  {
    id: "perlu-akun",
    question: "Bagaimana dengan nama dan email saya?",
    answer:
      "Keduanya hanya disimpan sementara di Session Storage browser selama sesi berlangsung dan tidak dikirim ke server mana pun.",
  },
  {
    id: "apa-yang-didapatkan",
    question: "Apa yang ditampilkan di halaman hasil?",
    answer:
      "Kategori dominan (atau profil kombinasi bila seri), grafik skor ketiga kategori, karakteristik, kelebihan, tantangan, dan 3–5 tips belajar.",
  },
  {
    id: "menentukan-kemampuan",
    question: "Apakah hasil kuis ini diagnosis psikologis?",
    answer:
      "Bukan. Hasil ini sekadar gambaran preferensi belajar untuk membantumu memilih metode awal yang nyaman.",
  },
];
