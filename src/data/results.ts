import type { LearningStyle, LearningStyleProfile, QuizScoreResult } from "../types/quiz";

export const LEARNING_STYLE_LABELS: Record<LearningStyle, string> = {
  visual: "Visual",
  auditory: "Auditori",
  kinesthetic: "Kinestetik",
};

export const LEARNING_STYLE_PROFILES: Record<LearningStyle, LearningStyleProfile> = {
  visual: {
    style: "visual",
    name: "Visual",
    shortTitle: "Pemikir Visual",
    tagline: "Menangkap pola, hubungan konsep, dan struktur informasi melalui tampilan visual.",
    description:
      "Kamu cenderung lebih cepat memahami dan mengingat materi ketika informasi disajikan dalam bentuk diagram, peta konsep, tata letak yang rapi, serta pengelompokan warna. Melihat gambaran besar secara visual membantumu menyusun detail dengan lebih terarah.",
    characteristics: [
      "Mudah mengingat posisi catatan, grafik, atau ilustrasi pada halaman materi.",
      "Lebih nyaman membaca instruksi tertulis atau melihat contoh tampilan daripada penjelasan lisan panjang.",
      "Cenderung menyusun catatan menggunakan poin hierarkis, panah penghubung, dan sorotan warna.",
      "Cepat menangkap pola saat data dibandingkan dalam bentuk tabel atau bagan.",
    ],
    strengths: [
      "Kuat dalam melihat keterkaitan antarbab dan menyusun kerangka berpikir sistematis.",
      "Mampu merangkum materi padat menjadi catatan ringkas yang mudah dipindai ulang.",
      "Teliti terhadap detail struktur dan konsistensi presentasi.",
    ],
    challenges: [
      "Bisa cepat kehilangan fokus pada ceramah panjang tanpa bantuan slide atau catatan visual.",
      "Catatan yang terlalu berantakan atau penuh teks tanpa struktur dapat memperlambat pemahaman.",
    ],
    recommendedActivities: [
      "Ubah setiap bab menjadi satu halaman mind map atau diagram alur sebab-akibat.",
      "Gunakan 2–3 warna stabilo secara konsisten (misalnya: definisi, rumus, contoh kasus).",
      "Buat tabel perbandingan untuk membedakan konsep yang sering tertukar.",
      "Gunakan kartu flashcard dengan sketsa simbol sederhana untuk materi hafalan.",
    ],
    studyTips: [
      "Sebelum membaca detail bab, pindai dulu judul, subjudul, gambar, dan ringkasan agar otak punya peta awal.",
      "Sisakan ruang kosong di pinggir catatan untuk menggambar skema kecil atau tanda panah penghubung.",
      "Saat menyimak penjelasan lisan, langsung ubah poin penting menjadi daftar terstruktur atau bagan singkat.",
      "Gunakan warna secara terbatas dan teratur agar kontras tetap membantu, bukan mengalihkan fokus.",
    ],
  },
  auditory: {
    style: "auditory",
    name: "Auditori",
    shortTitle: "Pemikir Auditori",
    tagline: "Mengolah gagasan secara mendalam melalui penjelasan lisan, dialog, dan ritme suara.",
    description:
      "Kamu cenderung lebih mudah menyerap materi ketika mendengarkan penjelasan terstruktur, berdiskusi, atau menyuarakan ulang konsep dengan bahasamu sendiri. Proses mendengar dan menjelaskan kembali membantu pikiranmu menata argumen secara runtut.",
    characteristics: [
      "Cepat menangkap inti materi dari penjelasan guru, dosen, podcast edukasi, atau diskusi kelas.",
      "Terbantu saat membaca bagian penting dengan suara pelan atau menjelaskannya ulang ke teman.",
      "Mengingat informasi dengan baik ketika dikaitkan dengan analogi cerita atau tanya-jawab.",
      "Sensitif terhadap kebisingan latar yang mengganggu konsentrasi mendengar.",
    ],
    strengths: [
      "Mampu menyusun argumen lisan dan menjelaskan konsep rumit dengan bahasa yang mudah dipahami.",
      "Aktif menggali pemahaman melalui pertanyaan dan pertukaran ide dalam diskusi.",
      "Cepat menangkap penekanan konsep penting dari intonasi dan alur penjelasan.",
    ],
    challenges: [
      "Belajar dalam keheningan total dengan teks panjang yang monoton kadang terasa cepat melelahkan.",
      "Lingkungan belajar yang terlalu bising atau penuh obrolan acak mudah memecah fokus.",
    ],
    recommendedActivities: [
      "Terapkan teknik Feynman: jelaskan ulang materi yang baru dipelajari dengan suara lantang tanpa melihat buku.",
      "Buat sesi diskusi singkat 20 menit bersama teman untuk saling menguji pemahaman tiap subbab.",
      "Rekam ringkasan materi berdurasi 2–3 menit dengan suaramu sendiri, lalu dengarkan ulang saat review.",
      "Gunakan jingle singkat, akronim lisan, atau ritme kalimat untuk mengingat urutan istilah.",
    ],
    studyTips: [
      "Pilih tempat belajar yang tenang agar kamu bisa membaca poin penting secara bersuara tanpa terganggu.",
      "Setelah selesai satu subbab, tutuplah catatan lalu rangkum intinya secara verbal dalam 3 kalimat.",
      "Manfaatkan sesi tanya-jawab di kelas atau forum belajar untuk memverifikasi bagian yang masih ragu.",
      "Ubah poin catatan tertulis menjadi daftar pertanyaan lisan untuk melatih daya ingat aktif.",
    ],
  },
  kinesthetic: {
    style: "kinesthetic",
    name: "Kinestetik",
    shortTitle: "Pemikir Kinestetik",
    tagline: "Membangun pemahaman nyata melalui praktik langsung, eksperimen, dan pemecahan kasus.",
    description:
      "Kamu cenderung belajar paling efektif ketika terlibat langsung dalam prosesnya—entah dengan mengerjakan latihan soal, mencoba simulasi, membangun prototipe, atau mengaitkan teori dengan contoh nyata. Pengalaman langsung membuat konsep terasa konkret dan tahan lama.",
    characteristics: [
      "Lebih cepat paham setelah mencoba sendiri daripada hanya membaca teori terlalu lama.",
      "Menyukai eksperimen, praktikum, studi kasus, dan latihan langsung yang memberi umpan balik cepat.",
      "Konsentrasi lebih terjaga dalam sesi belajar bertahap dengan jeda gerak singkat.",
      "Sering memahami konsep lewat analogi aktivitas sehari-hari atau simulasi langkah.",
    ],
    strengths: [
      "Tangkas menerapkan teori ke situasi nyata dan berani mencoba pendekatan pemecahan masalah.",
      "Terbiasa belajar dari umpan balik langsung saat melakukan uji coba.",
      "Kuat pada tugas berbasis proyek, praktikum, dan simulasi ujian.",
    ],
    challenges: [
      "Duduk pasif mendengarkan atau membaca teori panjang tanpa jeda praktik cepat menurunkan energi belajar.",
      "Terkadang tergoda langsung melompat ke latihan sebelum membaca petunjuk atau kerangka dasarnya.",
    ],
    recommendedActivities: [
      "Ubah materi teori menjadi daftar soal latihan, studi kasus singkat, atau simulasi langkah demi langkah.",
      "Gunakan metode belajar berbasis proyek kecil untuk langsung menerapkan konsep yang dipelajari.",
      "Pelajari materi dalam blok 25 menit fokus lalu jeda 5 menit untuk berdiri atau meregangkan badan.",
      "Tulis ulang ringkasan rumus atau alur di kertas kerja tanpa menyontek untuk melatih memori aktif.",
    ],
    studyTips: [
      "Setelah membaca 10–15 menit teori, segera tutup buku dan coba kerjakan 2–3 contoh penerapan langsung.",
      "Kaitkan setiap konsep abstrak dengan satu contoh nyata yang bisa kamu temui di sekitar.",
      "Gunakan kartu fisik yang bisa kamu susun ulang di meja untuk mengurutkan tahapan atau kategori materi.",
      "Lakukan simulasi ujian dengan timer agar ritme pengerjaanmu terlatih sebelum hari evaluasi.",
    ],
  },
};

export interface ResolvedResultContent {
  headline: string;
  badgeLabel: string;
  subtitle: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  challenges: string[];
  recommendedActivities: string[];
  studyTips: string[];
}

export function resolveResultContent(result: QuizScoreResult): ResolvedResultContent {
  if (result.profileKind === "single") {
    const profile = LEARNING_STYLE_PROFILES[result.dominant];
    return {
      headline: `Kamu memiliki kecenderungan ${profile.name}.`,
      badgeLabel: `Dominan ${profile.name}`,
      subtitle: profile.tagline,
      description: profile.description,
      characteristics: profile.characteristics,
      strengths: profile.strengths,
      challenges: profile.challenges,
      recommendedActivities: profile.recommendedActivities,
      studyTips: profile.studyTips,
    };
  }

  if (result.profileKind === "dual" && result.secondary) {
    const primary = LEARNING_STYLE_PROFILES[result.dominant];
    const secondary = LEARNING_STYLE_PROFILES[result.secondary];
    return {
      headline: `Kamu memiliki kombinasi seimbang ${primary.name} & ${secondary.name}.`,
      badgeLabel: `${primary.name} + ${secondary.name}`,
      subtitle: `Kamu memadukan kekuatan ${primary.name.toLowerCase()} dan ${secondary.name.toLowerCase()} secara setara saat memahami materi baru.`,
      description: `Skor tertinggimu berada pada angka yang sama antara ${primary.name} dan ${secondary.name}. Ini berarti kamu cukup fleksibel: kamu bisa memanfaatkan pendekatan ${primary.name.toLowerCase()} sekaligus memperkuatnya lewat aktivitas ${secondary.name.toLowerCase()} agar pemahaman lebih utuh.`,
      characteristics: [
        ...primary.characteristics.slice(0, 2),
        ...secondary.characteristics.slice(0, 2),
      ],
      strengths: [...primary.strengths.slice(0, 2), ...secondary.strengths.slice(0, 2)],
      challenges: [primary.challenges[0], secondary.challenges[0]],
      recommendedActivities: [
        ...primary.recommendedActivities.slice(0, 2),
        ...secondary.recommendedActivities.slice(0, 2),
      ],
      studyTips: [
        primary.studyTips[0],
        secondary.studyTips[0],
        primary.studyTips[1],
        secondary.studyTips[1],
        `Kombinasikan kedua mode dalam satu sesi: mulai dengan pendekatan ${primary.name.toLowerCase()}, lalu uji pemahamanmu lewat cara ${secondary.name.toLowerCase()}.`,
      ],
    };
  }

  const visual = LEARNING_STYLE_PROFILES.visual;
  const auditory = LEARNING_STYLE_PROFILES.auditory;
  const kinesthetic = LEARNING_STYLE_PROFILES.kinesthetic;

  return {
    headline: "Kamu memiliki Profil Kombinasi (Visual, Auditori & Kinestetik).",
    badgeLabel: "Profil Kombinasi Seimbang",
    subtitle:
      "Ketiga preferensi belajarmu berada pada skor yang seimbang—kamu adaptif menggunakan berbagai cara belajar sesuai jenis materinya.",
    description:
      "Skor Visual, Auditori, dan Kinestetik milikmu sama tinggi. Artinya kamu tidak terpaku pada satu pendekatan saja dan dapat memilih strategi yang paling cocok dengan karakteristik mata pelajaran atau mata kuliah yang sedang dihadapi.",
    characteristics: [
      visual.characteristics[0],
      auditory.characteristics[0],
      kinesthetic.characteristics[0],
      "Mampu berpindah metode belajar dengan mudah ketika satu pendekatan terasa kurang efektif.",
    ],
    strengths: [visual.strengths[0], auditory.strengths[0], kinesthetic.strengths[0]],
    challenges: [
      "Terkadang bingung memilih metode awal karena banyak cara terasa sama-sama cocok.",
      "Perlu menjaga konsistensi satu alur belajar per sesi agar tidak terlalu sering berganti strategi di tengah jalan.",
    ],
    recommendedActivities: [
      visual.recommendedActivities[0],
      auditory.recommendedActivities[0],
      kinesthetic.recommendedActivities[0],
      "Rancang sesi belajar tiga tahap: petakan materi (visual), jelaskan ulang (auditori), lalu uji lewat latihan (kinestetik).",
    ],
    studyTips: [
      "Sesuaikan metode dengan karakter materi: gunakan visual untuk struktur konsep, auditori untuk pemahaman narasi, dan kinestetik untuk latihan soal.",
      visual.studyTips[0],
      auditory.studyTips[1],
      kinesthetic.studyTips[0],
    ],
  };
}
