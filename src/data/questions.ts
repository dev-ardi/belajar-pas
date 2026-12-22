import type { QuizQuestion } from "../types/quiz";

/**
 * Konfigurasi 8 pertanyaan kuis gaya belajar BelajarPas.
 *
 * Distribusi bobot simetris untuk ketiga kategori (Visual, Auditori, Kinestetik):
 * - Skor maksimum per kategori: 24 (8 × 3)
 * - Bobot lintas-kategori (+1) muncul seimbang pada Q2, Q4, dan Q6 (masing-masing 3 kali per kategori)
 * - Total bobot setiap sesi lengkap selalu 27, memungkinkan hasil dominan tunggal, seri 2 kategori, maupun seri 3 kategori.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    order: 1,
    contextTag: "Materi baru",
    question:
      "Saat pertama kali membuka bab materi yang cukup rumit, cara apa yang paling membantu kamu memahaminya?",
    description: "Pilih pendekatan yang biasanya langsung kamu cari terlebih dahulu.",
    illustrationKey: "q1-default",
    options: [
      {
        id: "q1-a",
        label: "Melihat diagram alur, peta konsep, atau ilustrasi ringkas",
        caption: "Menangkap gambaran besar lewat struktur visual",
        illustrationKey: "q1-a",
        scores: { visual: 3, auditory: 0, kinesthetic: 0 },
      },
      {
        id: "q1-b",
        label: "Mendengarkan penjelasan guru, dosen, atau rekaman audio",
        caption: "Mengikuti alur cerita dan penekanan suara",
        illustrationKey: "q1-b",
        scores: { visual: 0, auditory: 3, kinesthetic: 0 },
      },
      {
        id: "q1-c",
        label: "Langsung mencoba contoh soal atau mempraktikkan langkahnya",
        caption: "Belajar sambil tangan langsung mengerjakan",
        illustrationKey: "q1-c",
        scores: { visual: 0, auditory: 0, kinesthetic: 3 },
      },
    ],
  },
  {
    id: "q2",
    order: 2,
    contextTag: "Di dalam kelas",
    question: "Bagaimana kebiasaanmu mencatat materi ketika mengikuti kelas atau perkuliahan?",
    description: "Bayangkan kondisi saat materi disampaikan cukup cepat.",
    illustrationKey: "q2-default",
    options: [
      {
        id: "q2-a",
        label: "Membuat catatan berwarna dengan panah, kotak, dan sketsa kecil",
        caption: "Menata hierarki informasi secara visual di kertas",
        illustrationKey: "q2-a",
        scores: { visual: 3, auditory: 0, kinesthetic: 1 },
      },
      {
        id: "q2-b",
        label: "Fokus menyimak penjelasan lalu merangkum dengan kalimat sendiri",
        caption: "Menangkap makna utama dari penjelasan lisan",
        illustrationKey: "q2-b",
        scores: { visual: 1, auditory: 3, kinesthetic: 0 },
      },
      {
        id: "q2-c",
        label: "Menulis ulang poin inti sambil langsung menguji contohnya",
        caption: "Memahami materi melalui aksi mencatat dan mencoba",
        illustrationKey: "q2-c",
        scores: { visual: 0, auditory: 1, kinesthetic: 3 },
      },
    ],
  },
  {
    id: "q3",
    order: 3,
    contextTag: "Mengingat konsep",
    question:
      "Ketika harus mengingat rumus, istilah, atau urutan tahapan, teknik mana yang terasa paling natural?",
    description: "Pilih cara yang paling sering kamu pakai saat menghafal mandiri.",
    illustrationKey: "q3-default",
    options: [
      {
        id: "q3-a",
        label: "Mengingat letak tabel, sorotan warna stabilo, atau kartu flashcard",
        caption: "Memori menempel pada tata letak dan warna",
        illustrationKey: "q3-a",
        scores: { visual: 3, auditory: 0, kinesthetic: 0 },
      },
      {
        id: "q3-b",
        label: "Mengucapkannya berulang dengan suara pelan atau pola ritme",
        caption: "Bunyi dan pelafalan membantu ingatan bertahan",
        illustrationKey: "q3-b",
        scores: { visual: 0, auditory: 3, kinesthetic: 0 },
      },
      {
        id: "q3-c",
        label: "Menuliskannya berulang atau memperagakan urutannya langsung",
        caption: "Gerakan tangan dan aktivitas fisik memperkuat memori",
        illustrationKey: "q3-c",
        scores: { visual: 0, auditory: 0, kinesthetic: 3 },
      },
    ],
  },
  {
    id: "q4",
    order: 4,
    contextTag: "Belajar kelompok",
    question:
      "Saat belajar kelompok menjelang ujian, peran mana yang biasanya paling kamu nikmati?",
    description: "Pilih aktivitas yang membuat sesi belajar bersama terasa efektif.",
    illustrationKey: "q4-default",
    options: [
      {
        id: "q4-a",
        label: "Memetakan poin materi bersama di papan tulis atau kertas besar",
        caption: "Menyatukan ide kelompok dalam bentuk bagan",
        illustrationKey: "q4-a",
        scores: { visual: 3, auditory: 1, kinesthetic: 0 },
      },
      {
        id: "q4-b",
        label: "Berdiskusi, saling melempar pertanyaan, dan menjelaskan secara lisan",
        caption: "Bertukar penjelasan untuk menguji pemahaman",
        illustrationKey: "q4-b",
        scores: { visual: 0, auditory: 3, kinesthetic: 1 },
      },
      {
        id: "q4-c",
        label: "Simulasi pengerjaan soal bareng dan mencoba studi kasus bergantian",
        caption: "Belajar bersama lewat praktik pemecahan masalah",
        illustrationKey: "q4-c",
        scores: { visual: 1, auditory: 0, kinesthetic: 3 },
      },
    ],
  },
  {
    id: "q5",
    order: 5,
    contextTag: "Alat & aplikasi baru",
    question:
      "Kamu perlu memakai aplikasi atau alat praktikum baru untuk tugas. Langkah pertamamu biasanya?",
    description: "Pilih kebiasaan spontan saat berhadapan dengan tools baru.",
    illustrationKey: "q5-default",
    options: [
      {
        id: "q5-a",
        label: "Melihat panduan bergambar, tangkapan layar, atau infografik langkah",
        caption: "Mencocokkan tampilan layar dengan petunjuk visual",
        illustrationKey: "q5-a",
        scores: { visual: 3, auditory: 0, kinesthetic: 0 },
      },
      {
        id: "q5-b",
        label: "Meminta teman menjelaskan secara singkat fungsi tiap fiturnya",
        caption: "Lebih cepat paham lewat arahan verbal langsung",
        illustrationKey: "q5-b",
        scores: { visual: 0, auditory: 3, kinesthetic: 0 },
      },
      {
        id: "q5-c",
        label: "Langsung klik dan eksplorasi sendiri menu yang ada sampai paham",
        caption: "Menemukan cara kerja lewat uji coba langsung",
        illustrationKey: "q5-c",
        scores: { visual: 0, auditory: 0, kinesthetic: 3 },
      },
    ],
  },
  {
    id: "q6",
    order: 6,
    contextTag: "Saat menemui kendala",
    question:
      "Ketika buntu di tengah pengerjaan tugas, apa yang paling cepat membantumu menemukan jalan keluar?",
    description: "Pilih cara yang biasanya membuatmu kembali menemukan ritme belajar.",
    illustrationKey: "q6-default",
    options: [
      {
        id: "q6-a",
        label: "Mencari contoh penyelesaian tertulis, grafik, atau ilustrasi perbandingan",
        caption: "Melihat pola perbedaan secara kasatmata",
        illustrationKey: "q6-a",
        scores: { visual: 3, auditory: 0, kinesthetic: 1 },
      },
      {
        id: "q6-b",
        label: "Mengobrol dan mendiskusikan bagian yang membingungkan dengan orang lain",
        caption: "Mengurai kebuntuan dengan menyuarakan masalahnya",
        illustrationKey: "q6-b",
        scores: { visual: 1, auditory: 3, kinesthetic: 0 },
      },
      {
        id: "q6-c",
        label: "Membongkar ulang langkah kerja dan mencoba alternatif pendekatan baru",
        caption: "Belajar dari eksperimen langsung sampai ketemu pola",
        illustrationKey: "q6-c",
        scores: { visual: 0, auditory: 1, kinesthetic: 3 },
      },
    ],
  },
  {
    id: "q7",
    order: 7,
    contextTag: "Persiapan ujian",
    question: "Sehari sebelum ujian, metode review mana yang membuatmu merasa paling siap?",
    description: "Pilih aktivitas pengulangan materi yang paling nyaman kamu lakukan.",
    illustrationKey: "q7-default",
    options: [
      {
        id: "q7-a",
        label: "Meninjau ulang mind map, tabel ringkasan, dan catatan berkode warna",
        caption: "Memindai ulang seluruh hubungan antarbab dengan cepat",
        illustrationKey: "q7-a",
        scores: { visual: 3, auditory: 0, kinesthetic: 0 },
      },
      {
        id: "q7-b",
        label: "Menjelaskan ulang inti materi dengan lantang seolah mengajar orang lain",
        caption: "Memastikan konsep benar-benar lancar saat diucapkan",
        illustrationKey: "q7-b",
        scores: { visual: 0, auditory: 3, kinesthetic: 0 },
      },
      {
        id: "q7-c",
        label: "Mengerjakan paket latihan soal dengan simulasi waktu ujian",
        caption: "Melatih refleks penyelesaian masalah secara langsung",
        illustrationKey: "q7-c",
        scores: { visual: 0, auditory: 0, kinesthetic: 3 },
      },
    ],
  },
  {
    id: "q8",
    order: 8,
    contextTag: "Presentasi & proyek",
    question:
      "Saat diminta mempresentasikan hasil proyek di depan kelas, kekuatan apa yang paling ingin kamu tonjolkan?",
    description: "Pilih format penyampaian yang paling mencerminkan caramu berpikir.",
    illustrationKey: "q8-default",
    options: [
      {
        id: "q8-a",
        label: "Slide yang rapi berisi bagan, grafik, dan alur visual yang mudah dipindai",
        caption: "Biar audiens langsung paham lewat tampilan yang jelas",
        illustrationKey: "q8-a",
        scores: { visual: 3, auditory: 0, kinesthetic: 0 },
      },
      {
        id: "q8-b",
        label: "Penjelasan lisan yang runtut, analogi menarik, dan sesi tanya-jawab aktif",
        caption: "Membangun pemahaman melalui narasi dan dialog",
        illustrationKey: "q8-b",
        scores: { visual: 0, auditory: 3, kinesthetic: 0 },
      },
      {
        id: "q8-c",
        label: "Demo langsung, prototipe, atau contoh simulasi yang bisa dilihat aksinya",
        caption: "Membuktikan konsep lewat contoh nyata di depan kelas",
        illustrationKey: "q8-c",
        scores: { visual: 0, auditory: 0, kinesthetic: 3 },
      },
    ],
  },
];

export const TOTAL_QUESTIONS = QUIZ_QUESTIONS.length;
