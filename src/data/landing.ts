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
    title: "Sudah belajar lama, tapi rasanya cepat lelah dan sulit menempel",
    description:
      "Sering kali bukan karena materinya terlalu sulit, melainkan cara yang dipakai belum selaras dengan kebiasaan belajarmu.",
  },
  {
    id: "terlalu-banyak-saran",
    title: "Terlalu banyak tips belajar, bingung mana yang perlu dicoba duluan",
    description:
      "Dari mind map, podcast, sampai tryout—semuanya bagus, tapi mencoba semuanya sekaligus justru membuat fokus terpecah.",
  },
  {
    id: "belum-punya-titik-awal",
    title: "Belum tahu aktivitas belajar apa yang paling pas untuk dieksplorasi",
    description:
      "Mengetahui kecenderungan preferensimu memberi titik awal yang jelas untuk merancang rutinitas belajar mandiri.",
  },
];

export const LANDING_BENEFITS: BenefitItem[] = [
  {
    id: "kenali-preferensi",
    title: "Kenali kecenderungan belajarmu",
    description:
      "Lihat bagaimana skor preferensimu terbagi pada tiga kategori melalui 8 pertanyaan berbasis situasi kelas dan belajar sehari-hari.",
    accent: "blue",
  },
  {
    id: "pahami-tiga-kategori",
    title: "Pahami Visual, Auditori, dan Kinestetik",
    description:
      "Dapatkan gambaran karakteristik, potensi kelebihan, serta tantangan umum yang sering muncul dari tiap kecenderungan belajar.",
    accent: "purple",
  },
  {
    id: "tips-praktis",
    title: "Rekomendasi aktivitas yang langsung bisa dicoba",
    description:
      "Bukan sekadar label kategori—kamu langsung memperoleh 3 hingga 5 tips belajar konkret yang relevan untuk siswa SMA dan mahasiswa.",
    accent: "orange",
  },
  {
    id: "eksplorasi-seimbang",
    title: "Mendorong eksplorasi, bukan membatasi",
    description:
      "Jika skormu seimbang di lebih dari satu kategori, BelajarPas menampilkan profil kombinasi agar kamu tetap leluasa memadukan strategi.",
    accent: "green",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Jawab 8 pertanyaan singkat",
    description:
      "Setiap pertanyaan menampilkan skenario belajar nyata dengan visual interaktif yang merespons pilihanmu secara langsung.",
  },
  {
    step: "02",
    title: "Isi nama dan email",
    description:
      "Masukkan nama dan email singkat untuk menampilkan halaman hasil yang dipersonalisasi—tersimpan sementara di sesi browser saja.",
  },
  {
    step: "03",
    title: "Lihat hasil & tips belajar",
    description:
      "Pelajari perbandingan skormu pada ketiga kategori beserta rekomendasi aktivitas belajar yang bisa langsung diterapkan.",
  },
];

export const LEARNING_STYLE_PREVIEWS: StylePreviewItem[] = [
  {
    style: "visual",
    name: "Visual",
    summary:
      "Belajar dengan mengeksplorasi gambar, diagram alur, peta konsep, dan struktur warna agar hubungan antarmateri terlihat jelas.",
    signals: [
      "Mudah mengingat tata letak catatan dan grafik",
      "Nyaman dengan mind map serta tabel perbandingan",
    ],
    exampleActivity: "Merangkum satu bab menjadi diagram alur dengan kode 2–3 warna konsisten.",
  },
  {
    style: "auditory",
    name: "Auditori",
    summary:
      "Belajar melalui penjelasan lisan, diskusi aktif, dan mengulang konsep secara verbal agar alur gagasan makin tertata.",
    signals: [
      "Cepat menangkap inti dari diskusi atau penjelasan",
      "Terbantu saat menjelaskan ulang materi dengan suara sendiri",
    ],
    exampleActivity:
      "Menerapkan teknik Feynman: jelaskan ulang konsep selama 2 menit tanpa melihat buku.",
  },
  {
    style: "kinesthetic",
    name: "Kinestetik",
    summary:
      "Belajar melalui praktik langsung, eksperimen sederhana, simulasi soal, dan pengalaman nyata yang melibatkan aktivitas aktif.",
    signals: [
      "Lebih cepat paham setelah langsung mencoba contoh soal",
      "Menyukai studi kasus, praktikum, dan belajar berbasis proyek",
    ],
    exampleActivity: "Membaca teori 15 menit lalu langsung mengerjakan 3 latihan kasus nyata.",
  },
];

export const LANDING_FAQS: FaqItem[] = [
  {
    id: "apa-itu-belajarpas",
    question: "Apa itu BelajarPas?",
    answer:
      "BelajarPas adalah aplikasi kuis gaya belajar interaktif untuk siswa SMA dan mahasiswa. Aplikasi ini membantumu mengenali kecenderungan preferensi belajar Visual, Auditori, atau Kinestetik beserta rekomendasi aktivitas belajar yang dapat dicoba sehari-hari.",
  },
  {
    id: "berapa-lama",
    question: "Berapa lama waktu yang dibutuhkan untuk menyelesaikan kuis?",
    answer:
      "Kuis terdiri dari tepat 8 pertanyaan singkat yang umumnya dapat diselesaikan dalam 2 hingga 3 menit. Kamu juga bisa kembali ke pertanyaan sebelumnya kapan saja sebelum melihat hasil.",
  },
  {
    id: "apakah-gratis",
    question: "Apakah kuis ini gratis?",
    answer:
      "Ya, BelajarPas sepenuhnya gratis digunakan sebagai demonstrasi produk edukasi tanpa biaya berlangganan maupun fitur berbayar.",
  },
  {
    id: "perlu-akun",
    question: "Apakah saya perlu membuat akun? Bagaimana dengan nama dan email saya?",
    answer:
      "Tidak perlu membuat akun atau login. Nama dan email yang kamu isi sebelum halaman hasil hanya disimpan sementara di Session Storage browser selama sesi berlangsung untuk mempersonalisasi tampilan hasil, dan tidak dikirim ke server atau layanan eksternal mana pun.",
  },
  {
    id: "apa-yang-didapatkan",
    question: "Apa yang akan saya dapatkan setelah menyelesaikan kuis?",
    answer:
      "Kamu akan melihat kategori gaya belajar dominan (atau profil kombinasi jika skor seri), grafik perbandingan skor ketiga kategori, karakteristik belajar, potensi kelebihan, tantangan, serta rekomendasi aktivitas dan tips belajar yang relevan.",
  },
  {
    id: "menentukan-kemampuan",
    question: "Apakah hasil kuis ini menentukan kemampuan belajar saya?",
    answer:
      "Tidak. Hasil kuis ini merupakan gambaran preferensi belajar berdasarkan jawabanmu saat ini, bukan diagnosis psikologis atau ukuran kemampuan akademik. Setiap orang tetap dapat melatih dan memadukan ketiga pendekatan belajar sesuai kebutuhan materi.",
  },
];
