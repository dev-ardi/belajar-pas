# Product Requirements Document (PRD)

# BelajarPas — Kuis Gaya Belajar

| Metadata           | Detail                           |
| ------------------ | -------------------------------- |
| Product Name       | BelajarPas                       |
| Product Type       | Educational Quiz Web Application |
| Document           | Product Requirements Document    |
| Version            | 1.0                              |
| Status             | Initial Specification            |
| Primary Language   | Bahasa Indonesia                 |
| Framework          | Next.js + TypeScript             |
| Target Platform    | Web Application                  |
| Reference Design   | `DESIGN.md`                      |
| Agent Instructions | `AGENTS.md`                      |

---

## 1. Project Overview

### 1.1 Background

BelajarPas merupakan produk digital fiktif berupa aplikasi kuis gaya belajar yang ditujukan untuk siswa SMA dan mahasiswa.

Aplikasi membantu pengguna mengenali kecenderungan preferensi belajar mereka melalui delapan pertanyaan interaktif.

Setelah menyelesaikan seluruh pertanyaan, pengguna diminta mengisi nama dan alamat email sebelum sistem menampilkan hasil kuis.

Hasil kuis terdiri dari tiga kategori utama:

- Visual
- Auditori
- Kinestetik

Setiap pengguna mendapatkan hasil berdasarkan perhitungan skor dari jawaban yang diberikan, dilengkapi penjelasan karakteristik, rekomendasi aktivitas, dan tips belajar yang relevan.

BelajarPas dibuat sebagai demonstrasi produk digital untuk kebutuhan assessment. Aplikasi tidak ditujukan sebagai produk komersial atau sistem produksi.

### 1.2 Product Vision

Membantu siswa dan mahasiswa mengenali preferensi belajar mereka melalui pengalaman kuis yang interaktif, menarik, mudah dipahami, dan memberikan rekomendasi aktivitas belajar yang dapat diterapkan dalam kehidupan sehari-hari.

### 1.3 Product Goals

Tujuan pengembangan BelajarPas:

1. Menyediakan kuis interaktif dengan tepat delapan pertanyaan.
2. Memberikan pengalaman menjawab pertanyaan yang menarik melalui ilustrasi dan interaksi visual.
3. Mengimplementasikan sistem penilaian berbasis weighted scoring.
4. Menampilkan hasil kuis yang dipersonalisasi berdasarkan jawaban pengguna.
5. Menyediakan formulir nama dan email sebelum hasil ditampilkan.
6. Menyediakan landing page yang menjelaskan manfaat produk dan mengarahkan pengunjung menuju kuis.
7. Memastikan seluruh pengalaman aplikasi dapat digunakan pada perangkat desktop maupun mobile.
8. Menyediakan demo yang dapat diakses melalui deployment gratis.

### 1.4 Product Scope

Produk terdiri dari dua bagian utama:

**A. Landing Page**

Halaman pemasaran yang memperkenalkan BelajarPas, menjelaskan manfaatnya, dan mengarahkan pengunjung untuk mengikuti kuis.

**B. Quiz Application**

Aplikasi kuis yang menangani proses menjawab pertanyaan, perhitungan skor, pengisian identitas, dan penyajian hasil.

Kedua bagian merupakan satu aplikasi Next.js dan berada dalam satu repository serta satu deployment.

---

## 2. Target Users

### 2.1 Primary Users

**Siswa SMA**

- Ingin mengenali cara belajar yang dirasa paling nyaman.
- Membutuhkan referensi aktivitas belajar yang menarik.
- Menginginkan pengalaman kuis yang sederhana dan tidak membingungkan.

**Mahasiswa**

- Ingin memahami preferensi belajar pribadi.
- Ingin mengeksplorasi metode belajar yang sesuai dengan aktivitas akademik.
- Membutuhkan rekomendasi strategi belajar yang dapat diterapkan secara mandiri.

### 2.2 User Characteristics

Pengguna diasumsikan:

- Memiliki kemampuan dasar menggunakan website.
- Umumnya mengakses aplikasi melalui smartphone atau laptop.
- Tidak membutuhkan akun untuk mengikuti kuis.
- Mengharapkan proses kuis yang singkat dan mudah diselesaikan.

---

## 3. Technology & Architecture Constraints

### 3.1 Technology Stack

| Layer                 | Technology         |
| --------------------- | ------------------ |
| Framework             | Next.js App Router |
| Language              | TypeScript         |
| Styling               | Tailwind CSS       |
| UI Components         | shadcn/ui          |
| Icons                 | Lucide React       |
| Form Validation       | Zod                |
| Animation             | Framer Motion      |
| State Management      | React State        |
| Temporary Persistence | Session Storage    |
| Deployment            | Vercel Hobby       |
| Version Control       | GitHub             |

### 3.2 Architecture Rules

1. Seluruh aplikasi dikembangkan dalam satu repository.
2. Landing page dan quiz application menggunakan satu Next.js application.
3. Tidak diperlukan backend terpisah.
4. Tidak diperlukan database.
5. Tidak diperlukan authentication.
6. Seluruh proses scoring dilakukan di sisi client.
7. Pertanyaan, opsi, bobot skor, dan konten hasil disimpan dalam struktur data TypeScript yang terorganisasi.
8. Session Storage digunakan untuk menyimpan progres kuis dan identitas sementara.
9. Tidak ada pengiriman data pengguna ke layanan eksternal.
10. Tidak ada email automation atau integrasi CRM.

### 3.3 Reference Documentation

Dokumen implementasi harus mengikuti:

- `PRD.md`: sumber utama kebutuhan produk dan fungsionalitas.
- `DESIGN.md`: sumber utama visual identity, design system, layout, dan UI/UX.
- `AGENTS.md`: aturan kerja AI Agent dan prosedur pengembangan.

PRD tidak menentukan implementasi visual secara spesifik. Detail tampilan wajib merujuk pada DESIGN.md.

---

## 4. Application Structure & User Flow

### 4.1 Main Routes

| Route          | Description      |
| -------------- | ---------------- |
| `/`            | Landing page     |
| `/quiz`        | Quiz application |
| `/quiz/result` | Quiz result page |

### 4.2 Main User Journey

```text
Visitor
   |
   v
Landing Page
   |
   v
Click "Mulai Kuis"
   |
   v
Quiz Introduction / First Question
   |
   v
Answer 8 Questions
   |
   v
Identity Form
   |
   v
Submit Name & Email
   |
   v
Calculate Weighted Score
   |
   v
Personalized Result
   |
   v
Restart Quiz (Optional)
```

### 4.3 User Flow Requirements

1. Pengunjung membuka landing page.
2. Pengunjung membaca informasi mengenai BelajarPas.
3. Pengunjung menekan CTA untuk memulai kuis.
4. Sistem membuka halaman kuis.
5. Pengguna menjawab delapan pertanyaan secara berurutan.
6. Pengguna dapat kembali ke pertanyaan sebelumnya.
7. Setelah seluruh pertanyaan selesai, sistem membuka formulir identitas.
8. Pengguna mengisi nama dan email.
9. Sistem melakukan validasi.
10. Setelah validasi berhasil, sistem menghitung hasil kuis.
11. Sistem menampilkan halaman hasil yang dipersonalisasi.

Pengguna tidak boleh mengakses hasil sebelum menyelesaikan seluruh pertanyaan dan mengisi formulir identitas.

---

## 5. Functional Requirements

### FR-01 — Landing Page

**Description**

Menyediakan halaman utama yang memperkenalkan produk BelajarPas dan mendorong pengunjung mengikuti kuis.

**Required Sections**

1. Hero Section
2. Problem Statement
3. Benefits / Value Proposition
4. How It Works
5. Learning Style Preview
6. FAQ
7. Final CTA
8. Footer

**Functional Requirements**

- Menampilkan informasi produk dan tujuan kuis.
- Menyediakan CTA untuk memulai kuis.
- CTA utama mengarah ke `/quiz`.
- CTA dapat digunakan dari berbagai bagian landing page yang relevan.
- Menyediakan informasi mengenai tiga kategori gaya belajar.
- FAQ menampilkan pertanyaan dan jawaban yang relevan dengan penggunaan aplikasi.
- Tidak menampilkan testimonial, statistik pengguna, atau klaim keberhasilan yang tidak memiliki dasar.
- Tidak membutuhkan form pendaftaran pada landing page.

**Acceptance Criteria**

- Pengunjung dapat memahami fungsi produk tanpa harus membuka halaman kuis.
- Seluruh CTA utama mengarah ke `/quiz`.
- Semua section dapat diakses melalui navigasi halaman.
- Tidak ada tautan navigasi yang mengarah ke halaman kosong atau tidak tersedia.

### FR-02 — Quiz Application

**Description**

Menyediakan kuis dengan tepat delapan pertanyaan untuk mengidentifikasi preferensi belajar pengguna.

**Functional Requirements**

1. Kuis memiliki tepat delapan pertanyaan.
2. Setiap pertanyaan ditampilkan satu per satu.
3. Setiap pertanyaan memiliki teks pertanyaan.
4. Setiap pertanyaan dapat memiliki deskripsi atau instruksi tambahan.
5. Setiap pertanyaan memiliki pilihan jawaban.
6. Jumlah opsi dapat dikonfigurasi melalui data pertanyaan.
7. Setiap opsi memiliki ilustrasi atau visual pendukung yang relevan.
8. Pengguna hanya dapat memilih satu opsi untuk setiap pertanyaan.
9. Pengguna dapat berpindah ke pertanyaan berikutnya setelah memilih jawaban.
10. Pengguna dapat kembali ke pertanyaan sebelumnya.
11. Jawaban yang sudah dipilih tetap tersimpan ketika berpindah pertanyaan.
12. Sistem menyediakan indikator progres.
13. Pengguna tidak dapat menyelesaikan kuis jika masih terdapat pertanyaan yang belum dijawab.

**Question Navigation**

- Pertanyaan pertama tidak memiliki tombol Previous yang aktif.
- Tombol Next hanya aktif ketika pertanyaan saat ini sudah dijawab.
- Tombol Previous memungkinkan pengguna mengubah jawaban sebelumnya.
- Pada pertanyaan kedelapan, tombol Next berubah menjadi aksi penyelesaian kuis.
- Setelah seluruh pertanyaan selesai, pengguna diarahkan ke formulir identitas.

**Acceptance Criteria**

- Jumlah pertanyaan selalu delapan.
- Tidak ada pertanyaan yang dapat dilewati tanpa jawaban.
- Jawaban tetap tersedia ketika pengguna kembali ke pertanyaan sebelumnya.
- Pengguna dapat menyelesaikan kuis setelah menjawab seluruh pertanyaan.

### FR-03 — Interactive Visual Quiz

**Description**

Kuis harus memiliki pengalaman interaktif berbasis ilustrasi, bukan sekadar daftar pertanyaan teks dan radio button konvensional.

**Functional Requirements**

1. Setiap pertanyaan harus memiliki visual atau ilustrasi pendukung.
2. Setiap opsi jawaban harus memiliki representasi visual yang relevan.
3. Ilustrasi dapat berupa gambar, ilustrasi digital, atau aset visual lainnya.
4. Ketika pengguna memilih opsi, tampilan visual harus merespons pilihan tersebut.
5. Opsi terpilih harus memiliki selected state yang jelas.
6. Perubahan pilihan harus dapat diamati secara langsung tanpa reload halaman.
7. Ilustrasi atau visual pendamping dapat berubah mengikuti opsi yang dipilih.
8. Jika pengguna mengganti pilihan, visual harus menyesuaikan pilihan terbaru.
9. Perpindahan pertanyaan tidak boleh menghilangkan state jawaban sebelumnya.
10. Visual tidak boleh menghambat pengguna memahami pertanyaan atau memilih jawaban.

**Illustration Behavior**

Contoh konsep interaksi:

- Pertanyaan: "Bagaimana cara kamu memahami materi baru?"
- Opsi A: Membaca diagram atau gambar.
- Opsi B: Mendengarkan penjelasan.
- Opsi C: Mencoba langsung melalui praktik.

Setiap opsi memiliki ilustrasi yang sesuai.

Ketika pengguna memilih salah satu opsi:

- Ilustrasi yang relevan menjadi visual aktif.
- Tampilan opsi menunjukkan bahwa pilihan telah dipilih.
- Sistem dapat menampilkan perubahan ilustrasi pendamping sesuai opsi.
- Jika pilihan diganti, visual mengikuti pilihan baru.

Ilustrasi tidak harus selalu berupa gambar terpisah untuk setiap opsi. Implementasi dapat menggunakan satu area ilustrasi dinamis dengan aset berbeda berdasarkan pilihan.

**Important Constraints**

- Tidak menggunakan gambar yang tidak relevan dengan isi pertanyaan.
- Tidak menggunakan ilustrasi sebagai pengganti teks jawaban.
- Informasi penting tetap tersedia dalam bentuk teks agar mudah diakses.
- Jangan menggunakan animasi berlebihan yang mengganggu proses menjawab.
- Seluruh visual harus memiliki fallback apabila aset gagal dimuat.

**Acceptance Criteria**

- Setiap pertanyaan memiliki visual pendukung.
- Setiap opsi dapat menampilkan visual yang sesuai.
- Perubahan pilihan menghasilkan perubahan state visual yang benar.
- Pengguna dapat memahami opsi tanpa harus menebak arti ilustrasinya.
- Interaksi tetap berjalan pada perangkat mobile.

### FR-04 — Weighted Scoring Engine

**Description**

Sistem menentukan hasil kuis berdasarkan bobot setiap opsi jawaban terhadap tiga kategori gaya belajar.

**Learning Style Categories**

| Category   | Description                                                                   |
| ---------- | ----------------------------------------------------------------------------- |
| Visual     | Preferensi menggunakan gambar, diagram, warna, dan informasi visual.          |
| Auditori   | Preferensi menggunakan penjelasan lisan, diskusi, dan mendengarkan informasi. |
| Kinestetik | Preferensi menggunakan praktik, simulasi, eksperimen, dan aktivitas langsung. |

**Scoring Model**

Setiap opsi jawaban memiliki tiga komponen skor:

- Visual Score
- Auditory Score
- Kinesthetic Score

Contoh struktur data:

```typescript
type LearningStyle = "visual" | "auditory" | "kinesthetic";

interface AnswerOption {
  id: string;
  label: string;
  illustration: string;
  scores: Record<LearningStyle, number>;
}
```

Contoh konfigurasi satu opsi:

```typescript
{
  id: "option-a",
  label: "Melihat diagram atau gambar",
  illustration: "/images/quiz/q1-option-a.webp",
  scores: {
    visual: 3,
    auditory: 0,
    kinesthetic: 0
  }
}
```

Nilai di atas hanya contoh struktur dan bukan bobot final untuk seluruh pertanyaan.

**Scoring Calculation**

Total skor setiap kategori dihitung dengan menjumlahkan bobot dari seluruh opsi yang dipilih.

```text
Visual Score =
Sum of selected option visual weights

Auditory Score =
Sum of selected option auditory weights

Kinesthetic Score =
Sum of selected option kinesthetic weights
```

Kategori dengan skor tertinggi menjadi kategori dominan.

**Weighted Scoring Rules**

1. Setiap pertanyaan wajib memiliki konfigurasi bobot untuk setiap opsi.
2. Bobot dapat berbeda antarpertanyaan.
3. Satu opsi dapat memberikan skor pada lebih dari satu kategori.
4. Bobot harus berupa angka non-negatif.
5. Total skor harus dihitung dari seluruh delapan jawaban.
6. Sistem tidak boleh menggunakan random scoring.
7. Hasil harus deterministik: input jawaban yang sama menghasilkan skor yang sama.

**Important**

Bobot akhir untuk delapan pertanyaan harus ditentukan melalui konfigurasi data pertanyaan, bukan ditanam secara terpisah dalam komponen UI.

### FR-05 — Tie Handling

**Description**

Menentukan hasil ketika terdapat dua atau lebih kategori dengan skor tertinggi yang sama.

**Primary Rule**

Jika dua kategori atau lebih memiliki skor tertinggi yang sama:

- Tampilkan salah satunya sebagai kategori dominan.
- Kategori lainnya ditampilkan sebagai kategori sekunder.
- Jika ketiga kategori memiliki skor sama, tampilkan profil kombinasi tiga kategori.

Untuk menghindari hasil yang tidak konsisten, gunakan urutan kategori yang stabil sebagai aturan penentuan kategori utama ketika skor sama.

Urutan prioritas teknis:

1. Visual
2. Auditory
3. Kinesthetic

Urutan ini hanya digunakan untuk menentukan kategori utama ketika skor seri, bukan menunjukkan bahwa salah satu kategori lebih baik.

**Examples**

| Visual | Auditory | Kinesthetic | Result                 |
| -----: | -------: | ----------: | ---------------------- |
|     12 |        6 |           3 | Visual                 |
|      8 |        8 |           4 | Visual + Auditory      |
|      5 |        9 |           9 | Auditory + Kinesthetic |
|      6 |        6 |           6 | Combined Profile       |

Kategori sekunder tidak boleh ditampilkan jika skornya lebih rendah dari kategori dominan dan tidak termasuk skor tertinggi yang sama.

### FR-06 — Identity Form

**Description**

Menyediakan formulir identitas sebelum pengguna melihat hasil kuis.

**Required Fields**

| Field | Type  | Requirement |
| ----- | ----- | ----------- |
| Name  | Text  | Required    |
| Email | Email | Required    |

**Functional Requirements**

1. Form muncul setelah pengguna menyelesaikan delapan pertanyaan.
2. Nama wajib diisi.
3. Email wajib diisi.
4. Email harus memiliki format yang valid.
5. Sistem menampilkan pesan error jika validasi gagal.
6. Hasil kuis tidak boleh ditampilkan jika form belum valid.
7. Identitas disimpan sementara menggunakan Session Storage.
8. Tidak ada pengiriman email.
9. Tidak ada penyimpanan permanen.
10. Tidak ada integrasi API eksternal.

**Acceptance Criteria**

- Form hanya muncul setelah seluruh pertanyaan dijawab.
- Nama kosong tidak dapat diproses.
- Email dengan format tidak valid ditolak.
- Data valid dapat diteruskan ke halaman hasil.
- Data tidak dikirim ke server atau layanan eksternal.

### FR-07 — Personalized Result Page

**Description**

Menampilkan hasil kuis berdasarkan identitas dan jawaban pengguna.

**Required Information**

1. Nama pengguna.
2. Kategori gaya belajar dominan.
3. Kategori sekunder jika terdapat skor seri.
4. Total skor ketiga kategori.
5. Visualisasi perbandingan skor.
6. Deskripsi kategori.
7. Karakteristik atau kecenderungan belajar.
8. Potensi kelebihan.
9. Tantangan yang mungkin dialami.
10. Rekomendasi aktivitas belajar.
11. Tiga sampai lima tips belajar yang relevan.

**Personalization Rules**

Konten hasil disesuaikan berdasarkan kategori dominan dan kategori sekunder.

Contoh:

**Visual**

Rekomendasi:

- Gunakan mind map untuk menyusun materi.
- Buat diagram dari konsep yang dipelajari.
- Gunakan catatan dengan pengelompokan warna.

**Auditori**

Rekomendasi:

- Diskusikan materi dengan teman.
- Gunakan penjelasan verbal untuk mengulang materi.
- Coba merekam dan mendengarkan ringkasan pembelajaran.

**Kinestetik**

Rekomendasi:

- Gunakan latihan langsung.
- Coba simulasi atau eksperimen sederhana.
- Terapkan metode belajar berbasis proyek.

Konten di atas merupakan contoh. Konten akhir dapat dikembangkan dalam data konfigurasi hasil.

**Combined Profile**

Jika pengguna memiliki dua kategori dominan:

- Tampilkan kedua kategori.
- Gabungkan rekomendasi aktivitas yang relevan.
- Hindari menampilkan satu kategori sebagai hasil mutlak.

Jika seluruh kategori memiliki skor sama, tampilkan rekomendasi yang mencakup ketiganya.

**Result Visualization**

Sistem harus menyediakan representasi visual perbandingan skor.

Visualisasi harus menampilkan:

- Nama kategori.
- Nilai skor.
- Perbandingan relatif antar kategori.

**Result Actions**

Halaman hasil menyediakan:

- Tombol untuk mengulang kuis.
- Tombol kembali ke landing page.
- Opsional: tombol berbagi hasil jika dapat diimplementasikan tanpa layanan backend.

**Acceptance Criteria**

- Hasil sesuai dengan perhitungan weighted scoring.
- Nama pengguna sesuai dengan input form.
- Skor ketiga kategori ditampilkan secara konsisten.
- Konten tips sesuai dengan hasil dominan.
- Hasil kombinasi ditangani dengan benar.
- Pengguna dapat mengulang kuis.

### FR-08 — Temporary Session Persistence

**Description**

Menyimpan data kuis sementara menggunakan Session Storage.

**Data yang Disimpan**

```typescript
interface QuizSession {
  currentQuestionIndex: number;
  answers: Record<string, string>;
  user: {
    name: string;
    email: string;
  } | null;
  completed: boolean;
}
```

**Functional Requirements**

1. Jawaban disimpan setiap kali pengguna memilih opsi.
2. Current question index disimpan agar progres dapat dipulihkan.
3. Data identitas disimpan setelah form berhasil divalidasi.
4. Pengguna dapat melakukan refresh dan melanjutkan sesi.
5. Data hanya disimpan dalam session browser.
6. Data tidak digunakan untuk analitik atau pelacakan.
7. Data sesi dibersihkan ketika pengguna memilih untuk memulai kuis baru.
8. Data sesi dibersihkan ketika pengguna menyelesaikan alur restart.
9. Jika data session tidak valid atau rusak, sistem harus menangani kondisi tersebut tanpa menyebabkan aplikasi crash.

**Data Lifecycle**

```text
Start Quiz
    |
    v
Create Session
    |
    v
Save Answers
    |
    v
Save Identity
    |
    v
Calculate Result
    |
    v
Display Result
    |
    v
Restart Quiz
    |
    v
Clear Previous Session
```

**Important Constraints**

Session Storage bukan database dan tidak memberikan penyimpanan permanen.

Data akan hilang ketika sesi tab berakhir atau storage dibersihkan.

Nama dan email hanya digunakan untuk pengalaman demo dan tidak boleh dianggap sebagai data yang telah dikirim atau didaftarkan.

### FR-09 — Restart Quiz

**Description**

Memungkinkan pengguna memulai kuis dari awal.

**Functional Requirements**

- Menyediakan tombol restart pada halaman hasil.
- Menghapus jawaban sebelumnya.
- Menghapus skor sebelumnya.
- Menghapus identitas pengguna dari session aktif.
- Mengembalikan pengguna ke pertanyaan pertama.
- Memulai perhitungan hasil baru berdasarkan jawaban berikutnya.

---

## 6. Quiz Content Requirements

### 6.1 Question Content

Kuis harus memiliki tepat delapan pertanyaan.

Pertanyaan harus:

- Menggunakan Bahasa Indonesia yang mudah dipahami.
- Relevan untuk siswa SMA dan mahasiswa.
- Menggunakan situasi belajar sehari-hari.
- Tidak terlalu panjang.
- Tidak mengarahkan pengguna untuk memilih satu kategori tertentu.
- Tidak menggunakan pertanyaan yang sama secara berulang.

### 6.2 Question Data Structure

Pertanyaan disimpan secara terstruktur dan terpisah dari komponen UI.

Contoh:

```typescript
interface QuizQuestion {
  id: string;
  order: number;
  question: string;
  description?: string;
  illustration: string;
  options: AnswerOption[];
}
```

Setiap pertanyaan harus memiliki:

- ID unik.
- Nomor urut.
- Teks pertanyaan.
- Deskripsi opsional.
- Ilustrasi utama.
- Daftar opsi jawaban.
- Bobot untuk masing-masing opsi.

### 6.3 Content Flexibility

Jumlah opsi jawaban tidak harus selalu tiga.

Struktur data harus memungkinkan pertanyaan memiliki jumlah opsi berbeda, misalnya tiga atau empat pilihan.

Setiap pertanyaan harus tetap memiliki satu jawaban yang dapat dipilih pengguna.

---

## 7. Non-Functional Requirements

### NFR-01 — Performance

- Aplikasi harus dapat dimuat dengan baik pada koneksi internet normal.
- Gunakan optimasi aset gambar.
- Hindari dependency yang tidak diperlukan.
- Hindari komputasi berat pada client.
- Hindari animasi yang menyebabkan interaksi menjadi lambat.

### NFR-02 — Responsiveness

Aplikasi harus mendukung:

- Desktop.
- Tablet.
- Mobile.

Seluruh fitur harus dapat digunakan pada layar kecil.

### NFR-03 — Accessibility

- Setiap input memiliki label.
- Opsi jawaban dapat diakses menggunakan keyboard.
- Selected state tidak hanya dibedakan melalui warna.
- Gambar informatif memiliki alternative text.
- Navigasi memiliki indikator yang jelas.
- Kontras teks harus dapat dibaca.

### NFR-04 — Reliability

- Perhitungan skor harus deterministik.
- Data jawaban tidak boleh tertukar antarpertanyaan.
- Navigasi tidak boleh menyebabkan jawaban hilang.
- Invalid session tidak boleh menyebabkan aplikasi crash.
- Halaman hasil tidak boleh menampilkan hasil yang belum dihitung.

### NFR-05 — Maintainability

- Data pertanyaan dipisahkan dari komponen.
- Scoring engine dipisahkan dari UI.
- Data hasil dikelola secara terstruktur.
- Komponen dapat digunakan kembali.
- TypeScript digunakan untuk menjaga konsistensi data.

### NFR-06 — Privacy

- Tidak ada database pengguna.
- Tidak ada analytics yang mengirimkan identitas pengguna.
- Tidak ada pengiriman email.
- Nama dan email hanya disimpan sementara di browser.
- Jangan menampilkan klaim bahwa data telah tersimpan secara permanen.

---

## 8. Out of Scope

Fitur berikut tidak termasuk dalam ruang lingkup proyek:

1. User registration.
2. Login dan authentication.
3. Database integration.
4. Backend API terpisah.
5. Admin dashboard.
6. User management.
7. Email notification.
8. Email marketing.
9. CRM integration.
10. Payment gateway.
11. Subscription.
12. AI-based scoring.
13. Machine learning model.
14. Persistent user history.
15. Learning management system.
16. Social login.
17. Multi-language support.
18. Production-grade analytics.
19. Domain berbayar.

AI tidak boleh menambahkan fitur di luar scope tersebut tanpa instruksi eksplisit.

---

## 9. Error Handling & Edge Cases

Sistem harus menangani kondisi berikut:

| Scenario                                                | Expected Behavior                    |
| ------------------------------------------------------- | ------------------------------------ |
| Pengguna membuka quiz tanpa memilih jawaban             | Tombol Next tidak aktif              |
| Pengguna kembali ke pertanyaan sebelumnya               | Jawaban sebelumnya tetap terpilih    |
| Pengguna refresh halaman                                | Sesi dipulihkan dari Session Storage |
| Session Storage kosong                                  | Kuis dimulai dari kondisi awal       |
| Session Storage rusak                                   | Reset ke state aman                  |
| Nama kosong                                             | Tampilkan validasi                   |
| Email tidak valid                                       | Tampilkan validasi                   |
| Pengguna mencoba membuka hasil tanpa menyelesaikan kuis | Arahkan kembali ke alur kuis         |
| Ilustrasi gagal dimuat                                  | Tampilkan fallback visual            |
| Skor dua kategori sama                                  | Tampilkan profil dominan + sekunder  |
| Skor seluruh kategori sama                              | Tampilkan combined profile           |
| Pengguna melakukan restart                              | Hapus seluruh state kuis sebelumnya  |

---

## 10. Acceptance Criteria — Overall

Proyek dapat dianggap memenuhi kebutuhan assessment apabila:

### Landing Page

- [ ] Landing page dapat diakses melalui `/`.
- [ ] Memiliki hero section.
- [ ] Menjelaskan masalah yang ingin diselesaikan.
- [ ] Menampilkan manfaat produk.
- [ ] Menjelaskan cara kerja kuis.
- [ ] Memperkenalkan tiga kategori gaya belajar.
- [ ] Memiliki FAQ.
- [ ] Memiliki CTA menuju kuis.
- [ ] Memiliki footer.

### Quiz

- [ ] Terdapat tepat delapan pertanyaan.
- [ ] Pertanyaan ditampilkan satu per satu.
- [ ] Setiap pertanyaan memiliki ilustrasi.
- [ ] Opsi memiliki visual pendukung.
- [ ] Pemilihan opsi memberikan respons visual.
- [ ] Navigasi Previous dan Next berjalan.
- [ ] Progress indicator berfungsi.
- [ ] Jawaban dapat dipertahankan saat berpindah pertanyaan.
- [ ] Tidak dapat menyelesaikan kuis tanpa menjawab seluruh pertanyaan.

### Scoring

- [ ] Menggunakan weighted scoring.
- [ ] Bobot dapat dikonfigurasi per opsi.
- [ ] Skor ketiga kategori dihitung dengan benar.
- [ ] Hasil deterministik.
- [ ] Tie handling berjalan.
- [ ] Kategori dominan dan sekunder ditentukan dengan benar.

### Identity Form

- [ ] Nama wajib diisi.
- [ ] Email wajib diisi.
- [ ] Email divalidasi.
- [ ] Form ditampilkan sebelum hasil.
- [ ] Identitas tidak dikirim ke backend.

### Result

- [ ] Menampilkan nama pengguna.
- [ ] Menampilkan kategori dominan.
- [ ] Menampilkan kategori sekunder jika ada.
- [ ] Menampilkan skor ketiga kategori.
- [ ] Menampilkan visualisasi skor.
- [ ] Menampilkan deskripsi dan tips belajar.
- [ ] Menyediakan restart quiz.

### Technical

- [ ] Aplikasi dapat dijalankan secara lokal.
- [ ] Lint tidak memiliki error.
- [ ] Production build berhasil.
- [ ] Tidak terdapat route utama yang rusak.
- [ ] Responsive layout berfungsi.
- [ ] Session Storage berjalan.
- [ ] Deployment dapat diakses melalui URL publik.

---

## 11. Implementation Priorities

Prioritas implementasi dibagi menjadi beberapa tahap.

### P0 — Core Product

Fitur wajib agar produk dapat digunakan:

- Landing page.
- Delapan pertanyaan.
- Navigasi pertanyaan.
- Interactive answer selection.
- Weighted scoring.
- Identity form.
- Result page.
- Session Storage.

### P1 — Experience Quality

Peningkatan kualitas pengalaman:

- Dynamic illustrations.
- Interactive transitions.
- Personalized recommendations.
- Result visualization.
- Responsive refinements.
- FAQ interaction.

### P2 — Optional Enhancements

Fitur tambahan yang tidak boleh menghambat penyelesaian core product:

- Share result.
- Additional micro-interactions.
- Enhanced result presentation.

Prioritas P2 hanya dikerjakan apabila seluruh acceptance criteria P0 dan P1 telah terpenuhi.

---

## 12. Design Reference

Seluruh keputusan visual dan pengalaman antarmuka mengacu pada:

`DESIGN.md`

Dokumen DESIGN.md menjadi referensi untuk:

- Visual identity.
- Color palette.
- Typography.
- Spacing.
- Layout.
- Component styling.
- Illustration direction.
- Responsive behavior.
- Interaction states.
- Motion and transitions.
- Accessibility presentation.

AI Agent tidak boleh membuat keputusan desain global yang bertentangan dengan DESIGN.md.

Jika terdapat kebutuhan fungsional baru yang memengaruhi tampilan, agent harus mengikuti DESIGN.md dan mengidentifikasi kebutuhan perubahan desain sebelum melakukan implementasi yang bertentangan dengan pedoman tersebut.

---

## 13. Product Constraints & Assumptions

### 13.1 Product Constraints

- BelajarPas merupakan produk fiktif untuk demonstrasi assessment.
- Tidak ada kebutuhan produksi.
- Tidak ada database.
- Tidak ada backend.
- Tidak ada login.
- Tidak ada pengiriman data pengguna.
- Seluruh hasil dihitung secara lokal.
- Aplikasi harus dapat di-deploy menggunakan layanan hosting gratis yang sesuai.

### 13.2 Product Assumptions

1. Pengguna memiliki koneksi internet untuk mengakses website dan aset ilustrasi.
2. Pengguna hanya perlu menyelesaikan satu sesi kuis untuk mendapatkan hasil.
3. Setiap pertanyaan memiliki jawaban yang sudah dikonfigurasi sebelumnya.
4. Scoring weights ditentukan melalui konfigurasi data, bukan input pengguna.
5. Konten rekomendasi dibuat secara statis berdasarkan profil hasil.
6. Ilustrasi merupakan aset pendukung pengalaman kuis dan bukan bagian dari mekanisme scoring.
7. Hasil kuis merupakan gambaran preferensi belajar berdasarkan jawaban pengguna, bukan diagnosis psikologis atau penilaian kemampuan akademik.

---

## 14. Definition of Done

BelajarPas dinyatakan selesai apabila:

1. Seluruh fitur P0 telah berjalan.
2. Seluruh acceptance criteria utama terpenuhi.
3. Tidak terdapat error kritis dalam alur kuis.
4. Delapan pertanyaan memiliki konten dan ilustrasi.
5. Weighted scoring telah diuji menggunakan beberapa skenario.
6. Tie handling telah diuji.
7. Form identitas dan validasi berjalan.
8. Halaman hasil menampilkan informasi yang benar.
9. Aplikasi dapat digunakan melalui perangkat mobile dan desktop.
10. Lint dan production build berhasil.
11. Aplikasi berhasil di-deploy dan dapat diakses melalui URL publik.
12. Dokumentasi implementasi diperbarui sesuai aturan AGENTS.md.

---

**End of PRD.md**
