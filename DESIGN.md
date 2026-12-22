# DESIGN SYSTEM & UI/UX GUIDELINES

# BelajarPas — Light Learning Experience

| Metadata             | Detail                        |
| -------------------- | ----------------------------- |
| Project              | BelajarPas                    |
| Document             | DESIGN.md                     |
| Version              | 1.0                           |
| Status               | Initial Design Specification  |
| Design Direction     | Brilliant-inspired Light Mode |
| Primary Reference    | https://brilliant.org/home/   |
| Theme                | Light                         |
| Typography           | System UI / Sans-serif        |
| Styling              | Tailwind CSS                  |
| UI Components        | shadcn/ui                     |
| Icons                | Lucide React                  |
| Animation            | Framer Motion                 |
| Product Requirements | PRD.md                        |

---

# 1. Design Philosophy

## 1.1 Design Vision

BelajarPas mengadopsi pendekatan visual edukasi modern yang terinspirasi dari Brilliant.org, dengan adaptasi ke dalam pengalaman Light Mode.

Tujuan desain bukan menyalin tampilan Brilliant.org, tetapi mengadopsi prinsip desainnya:

- Clean and minimal interface.
- Strong visual hierarchy.
- Educational visual storytelling.
- Interactive learning experience.
- Consistent typography.
- Purposeful animations.
- Clear and intuitive interactions.

BelajarPas harus terasa seperti platform edukasi digital modern, bukan seperti formulir survei atau template kuis generik.

## 1.2 Design Personality

Karakter visual BelajarPas:

| Character    | Description                                                              |
| ------------ | ------------------------------------------------------------------------ |
| Modern       | Menggunakan komposisi dan komponen antarmuka kontemporer.                |
| Approachable | Ramah untuk siswa SMA dan mahasiswa.                                     |
| Intellectual | Memberikan kesan edukatif dan informatif.                                |
| Interactive  | Mendorong eksplorasi melalui interaksi visual.                           |
| Minimal      | Menghindari elemen dekoratif yang tidak memiliki fungsi.                 |
| Playful      | Menggunakan ilustrasi dan aksen visual tanpa kehilangan profesionalitas. |

## 1.3 Design Principles

### A. Content First

Informasi harus menjadi fokus utama.

Jangan menggunakan dekorasi yang mengganggu keterbacaan atau mengalihkan perhatian dari pertanyaan kuis.

### B. Visual-Driven Learning

Gunakan ilustrasi sebagai bagian dari penyampaian informasi, bukan hanya dekorasi.

Setiap ilustrasi harus memiliki hubungan dengan konten yang ditampilkan.

### C. Purposeful Interaction

Setiap interaksi harus memberikan feedback yang jelas.

Contohnya:

- Memilih jawaban mengubah selected state.
- Ilustrasi merespons pilihan pengguna.
- Progress indicator memperlihatkan perkembangan kuis.
- Tombol memberikan feedback ketika ditekan.

### D. Consistency

Gunakan aturan warna, typography, spacing, radius, dan komponen yang konsisten di seluruh halaman.

### E. Responsive by Default

Desain harus dirancang dengan pendekatan mobile-first dan tetap optimal pada desktop.

---

# 2. Visual Reference & Design Direction

## 2.1 Reference Website

Primary inspiration:

https://brilliant.org/home/

Hal-hal yang dijadikan referensi:

1. Clean educational interface.
2. Strong typography hierarchy.
3. penggunaan warna aksen yang terukur.
4. Visual illustration yang mendukung materi.
5. Komposisi konten yang tidak monoton.
6. Interactive cards dan visual feedback.
7. Penggunaan whitespace untuk menjaga fokus pengguna.

## 2.2 BelajarPas Adaptation

BelajarPas menggunakan pendekatan Light Mode.

Perbandingan arah visual:

| Element          | Brilliant-inspired      | BelajarPas                         |
| ---------------- | ----------------------- | ---------------------------------- |
| Theme            | Dark-oriented reference | Light Mode                         |
| Main Background  | Dark surfaces           | White / Off-white                  |
| Brand Color      | Deep blue tones         | #27455C                            |
| Primary Accent   | Blue                    | #456DFF                            |
| Secondary Accent | Purple                  | #9D62FF                            |
| Text             | Light on dark           | Dark on light                      |
| Cards            | Dark surfaces           | White / subtle neutral surfaces    |
| Illustration     | Educational visual      | Friendly interactive illustrations |
| Interaction      | Interactive learning    | Interactive quiz experience        |

BelajarPas harus memiliki identitas sendiri meskipun menggunakan referensi visual yang sama.

## 2.3 Anti AI-Slop Rules

Hindari hasil desain yang terlihat seperti template AI generik.

Jangan:

- Menggunakan gradient ungu-biru pada hampir semua section.
- Menggunakan terlalu banyak floating decorative circles.
- Menggunakan glassmorphism tanpa alasan fungsional.
- Menggunakan rounded cards secara berlebihan pada setiap elemen.
- Menggunakan shadow tebal pada seluruh komponen.
- Menempatkan emoji sebagai pengganti ilustrasi utama.
- Menggunakan ikon acak yang tidak relevan dengan konten.
- Membuat seluruh section memiliki komposisi dan ukuran yang identik.
- Menambahkan animasi hanya untuk membuat halaman terlihat ramai.
- Menggunakan heading generik seperti "Unlock Your Potential" tanpa hubungan dengan produk.
- Menggunakan elemen dekoratif yang tidak mempunyai tujuan komunikasi.

Sebaliknya:

- Bangun visual hierarchy yang kuat.
- Gunakan komposisi asimetris jika relevan.
- Berikan variasi layout antar-section.
- Gunakan ilustrasi yang memiliki konteks.
- Perhatikan proporsi whitespace.
- Gunakan warna secara konsisten.
- Prioritaskan kualitas konten dan interaksi.
- Pastikan setiap elemen mempunyai fungsi yang jelas.

---

# 3. Color System

## 3.1 Brand Palette

Palet warna utama BelajarPas mengadaptasi warna referensi Brilliant.org.

### Primary Brand

| Token        | Hex     | Usage                                                          |
| ------------ | ------- | -------------------------------------------------------------- |
| Brand Navy   | #27455C | Identitas brand, heading emphasis, footer, dark accent surface |
| Slate        | #364153 | Heading, body text emphasis, navigation                        |
| Primary Blue | #456DFF | Primary CTA, active state, links                               |
| Purple       | #9D62FF | Secondary accent, selected illustration accents                |
| Light Purple | #B689FF | Soft accent, secondary visual elements                         |

### Supporting Palette

| Token          | Hex     | Usage                            |
| -------------- | ------- | -------------------------------- |
| Success Green  | #29CC57 | Success feedback                 |
| Warm Orange    | #FFA95A | Highlights, attention indicators |
| Dark Neutral   | #141414 | Strong text                      |
| Neutral Dark   | #1E1E1E | Dark contrast surfaces           |
| Neutral Gray   | #4C4C4C | Secondary text                   |
| Neutral Gray 2 | #555555 | Supporting text                  |
| Neutral Gray 3 | #656565 | Muted text                       |
| White          | #FFFFFF | Main surface                     |

## 3.2 Semantic Color Tokens

Gunakan warna berdasarkan fungsi, bukan berdasarkan nama warna secara langsung.

| Semantic Token         | Value   | Usage                         |
| ---------------------- | ------- | ----------------------------- |
| `--background`         | #FFFFFF | Main application background   |
| `--foreground`         | #141414 | Primary text                  |
| `--surface`            | #FFFFFF | Card and component background |
| `--surface-muted`      | #F5F7FA | Subtle background             |
| `--surface-brand`      | #27455C | Brand-colored surface         |
| `--primary`            | #456DFF | Main interaction              |
| `--primary-foreground` | #FFFFFF | Text on primary               |
| `--secondary`          | #9D62FF | Secondary accent              |
| `--secondary-soft`     | #F3EBFF | Soft purple surface           |
| `--muted`              | #F1F3F6 | Muted background              |
| `--muted-foreground`   | #656565 | Secondary text                |
| `--success`            | #29CC57 | Success feedback              |
| `--warning`            | #FFA95A | Warning and attention         |
| `--border`             | #E3E8EF | Standard border               |
| `--input`              | #DCE2EA | Input border                  |
| `--ring`               | #456DFF | Focus ring                    |

Catatan:

Warna netral seperti #F5F7FA, #F1F3F6, #E3E8EF, dan #DCE2EA merupakan warna pendukung turunan untuk kebutuhan UI. Warna tersebut bukan pengganti palet brand utama.

## 3.3 Color Usage Rules

### Brand Navy — #27455C

Gunakan untuk:

- Brand identity.
- Logo treatment.
- Heading emphasis.
- Footer.
- Selected dark accent sections.
- Informasi penting.

Jangan menggunakan navy sebagai background seluruh halaman.

### Primary Blue — #456DFF

Gunakan untuk:

- Primary CTA.
- Active navigation.
- Selected quiz options.
- Interactive controls.
- Progress indicator.
- Focus state.

### Purple — #9D62FF

Gunakan untuk:

- Secondary accent.
- Ilustrasi.
- Supporting visual elements.
- Highlight tertentu.
- Secondary interaction states.

Purple tidak boleh mendominasi seluruh halaman.

### Light Purple — #B689FF

Gunakan untuk:

- Soft visual accents.
- Illustration details.
- Decorative supporting elements.

Hindari penggunaan warna ini sebagai teks kecil di atas background putih karena keterbacaannya terbatas.

### Success Green — #29CC57

Gunakan hanya untuk feedback keberhasilan, bukan sebagai warna brand utama.

### Warm Orange — #FFA95A

Gunakan untuk:

- Highlight informasi.
- Supporting illustration.
- Attention indicator.

## 3.4 Color Distribution

Target distribusi warna secara visual:

- 65–75% light neutral surfaces.
- 15–20% brand navy dan neutral text.
- 5–10% primary blue.
- Sisanya untuk purple, orange, dan green accents.

Distribusi tersebut merupakan panduan visual, bukan batas teknis yang harus dihitung secara matematis.

## 3.5 Accessibility

- Jangan menggunakan warna sebagai satu-satunya indikator status.
- Selected state harus memiliki indikator visual tambahan.
- Pastikan teks menggunakan kombinasi warna dengan kontras yang memadai.
- Primary blue dan purple dapat digunakan untuk elemen interaktif dengan foreground yang sesuai.
- Hindari light purple atau orange sebagai teks utama pada background putih.
- Focus state harus terlihat jelas.

---

# 4. Typography System

## 4.1 Font Family

Primary font:

`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

Tidak perlu mengunduh font eksternal untuk versi awal.

Typography harus terasa modern, bersih, dan mudah dibaca.

## 4.2 Typography Scale

Ukuran heading referensi yang diberikan dari Brilliant menjadi acuan untuk heading komponen dan konten standar.

| Token | Font Size | Usage                 |
| ----- | --------: | --------------------- |
| H1    |      24px | Standard page heading |
| H2    |      20px | Section heading       |
| H3    |      16px | Card heading          |
| H4    |      14px | Subsection heading    |
| H5    |    14.4px | Supporting heading    |
| H6    |    13.6px | Small heading         |

Untuk landing page, hero headline dan display typography boleh menggunakan ukuran yang lebih besar.

| Token      | Desktop |  Mobile |
| ---------- | ------: | ------: |
| Display    | 52–60px | 36–40px |
| H1         |    24px |    24px |
| H2         |    20px |    20px |
| H3         |    16px |    16px |
| H4         |    14px |    14px |
| Body Large |    18px |    16px |
| Body       |    16px |    15px |
| Body Small |    14px |    13px |
| Caption    |    12px |    12px |

Display typography merupakan pengecualian untuk kebutuhan headline pemasaran, bukan penggantian ukuran H1 standar.

## 4.3 Font Weight

| Weight   | Value | Usage                       |
| -------- | ----: | --------------------------- |
| Regular  |   400 | Body text                   |
| Medium   |   500 | Supporting emphasis         |
| Semibold |   600 | Buttons and headings        |
| Bold     |   700 | Strong headings and display |

Hindari penggunaan terlalu banyak variasi weight dalam satu section.

## 4.4 Line Height

| Type    | Line Height |
| ------- | ----------- |
| Display | 1.1–1.2     |
| Heading | 1.25–1.4    |
| Body    | 1.5–1.7     |
| Caption | 1.4         |

## 4.5 Typography Rules

- Gunakan sentence case.
- Hindari seluruh heading menggunakan uppercase.
- Gunakan bold untuk penekanan yang diperlukan.
- Jangan menggunakan font size besar untuk semua section.
- Pastikan heading dapat dibaca dalam sekali pemindaian.
- Hindari paragraf terlalu panjang.
- Gunakan line length yang nyaman untuk membaca.

---

# 5. Layout & Spacing System

## 5.1 Container

| Token                 | Value       |
| --------------------- | ----------- |
| Main Container        | 1120–1200px |
| Wide Container        | 1280px      |
| Content Reading Width | 680–760px   |
| Quiz Content Width    | 900px       |
| Mobile Padding        | 20px        |
| Tablet Padding        | 32px        |
| Desktop Padding       | 40px        |

Konten tidak boleh melebar tanpa batas pada layar desktop.

## 5.2 Spacing Scale

Gunakan sistem kelipatan empat.

| Token | Value |
| ----- | ----: |
| 1     |   4px |
| 2     |   8px |
| 3     |  12px |
| 4     |  16px |
| 5     |  20px |
| 6     |  24px |
| 8     |  32px |
| 10    |  40px |
| 12    |  48px |
| 16    |  64px |
| 20    |  80px |
| 24    |  96px |

Gunakan spacing secara konsisten.

## 5.3 Border Radius

| Token  |  Value | Usage              |
| ------ | -----: | ------------------ |
| Small  |    6px | Small controls     |
| Medium |   10px | Inputs and buttons |
| Large  |   14px | Cards              |
| XL     |   20px | Large sections     |
| Full   | 9999px | Pills and badges   |

Tidak semua komponen harus menggunakan radius yang sama.

Hindari penggunaan rounded-full pada elemen yang seharusnya berbentuk persegi atau card.

## 5.4 Borders & Shadows

Border:

- Standard: 1px solid #E3E8EF.
- Interactive: 1px solid #456DFF.
- Selected: 2px solid #456DFF.

Shadows:

Gunakan shadow yang ringan dan hanya ketika dibutuhkan untuk membedakan elevation.

Hindari shadow tebal atau berwarna pada semua card.

---

# 6. Component Design Guidelines

## 6.1 Buttons

Jenis tombol:

### Primary Button

Digunakan untuk aksi utama.

Contoh:

- Mulai Kuis.
- Lanjutkan.
- Lihat Hasil.

Ketentuan:

- Background primary blue.
- Text putih.
- Font weight semibold.
- Tinggi nyaman untuk interaksi.
- Memiliki hover, active, focus, dan disabled state.

### Secondary Button

Digunakan untuk aksi pendukung.

Contoh:

- Kembali.
- Lihat Selengkapnya.

Ketentuan:

- Menggunakan background netral atau outline.
- Tidak mengalahkan visual primary CTA.

### Ghost Button

Digunakan untuk navigasi sekunder atau aksi minimal.

## 6.2 Cards

Cards digunakan untuk mengelompokkan informasi.

Ketentuan:

- Background putih.
- Border netral.
- Radius konsisten.
- Shadow hanya jika dibutuhkan.
- Konten memiliki spacing yang jelas.

Jangan membuat semua konten menjadi card. Gunakan section tanpa card ketika komposisi lebih tepat.

## 6.3 Form Inputs

Input harus memiliki:

- Label.
- Placeholder yang relevan.
- Focus state.
- Error state.
- Helper text jika diperlukan.
- Validation feedback.

Input email harus menggunakan tipe email.

## 6.4 Progress Indicator

Digunakan pada halaman kuis.

Harus menunjukkan:

- Posisi pertanyaan saat ini.
- Total pertanyaan.
- Persentase atau perkembangan progres.

Progress harus mengikuti state kuis sebenarnya.

## 6.5 Badges

Digunakan secara terbatas untuk:

- Kategori hasil.
- Status tertentu.
- Informasi tambahan.

Jangan menggunakan badge untuk semua teks atau metadata.

---

# 7. Landing Page Design

## 7.1 Overall Direction

Landing page harus memberikan kesan platform edukasi digital yang modern dan approachable.

Tujuan utamanya adalah membuat pengunjung memahami produk dan tertarik mencoba kuis.

Landing page tidak boleh terasa seperti dashboard atau halaman administrasi.

## 7.2 Hero Section

Content:

- Brand identity.
- Main headline.
- Supporting description.
- Primary CTA.
- Supporting visual atau ilustrasi edukatif.

Contoh arah copy:

Headline:

"Kenali Cara Belajarmu, Temukan Cara Berkembangmu."

Supporting text:

"Setiap orang punya preferensi belajar yang berbeda. Kenali kecenderunganmu melalui kuis singkat dan temukan cara belajar yang bisa kamu eksplorasi."

Primary CTA:

"Mulai Kuis Gratis"

Supporting information:

"8 pertanyaan · Tanpa registrasi akun"

Visual direction:

Gunakan ilustrasi edukatif yang menggambarkan proses eksplorasi belajar.

Hindari penggunaan ilustrasi stock generik yang tidak memiliki hubungan dengan produk.

## 7.3 Problem Section

Menjelaskan permasalahan yang sering dialami siswa dan mahasiswa:

- Kesulitan menemukan metode belajar yang nyaman.
- Terlalu banyak metode belajar yang belum tentu sesuai dengan preferensi pribadi.
- Tidak mengetahui aktivitas belajar yang dapat dieksplorasi.

Gunakan copywriting yang relatable, tidak menghakimi, dan tidak mengklaim bahwa setiap orang hanya memiliki satu cara belajar.

## 7.4 Benefits Section

Tampilkan manfaat utama:

1. Mengenali preferensi belajar.
2. Memahami tiga kategori gaya belajar.
3. Mendapatkan tips belajar yang dapat dicoba.
4. Mengeksplorasi aktivitas belajar yang lebih beragam.

Gunakan layout yang bervariasi dan visual yang mendukung masing-masing manfaat.

## 7.5 How It Works

Tampilkan tiga langkah:

1. Jawab 8 pertanyaan.
2. Isi nama dan email.
3. Lihat hasil dan rekomendasi belajar.

Gunakan visual progression yang mudah dipahami.

## 7.6 Learning Style Preview

Perkenalkan tiga kategori:

**Visual**
Belajar dengan mengeksplorasi gambar, diagram, dan representasi visual.

**Auditori**
Belajar melalui penjelasan, diskusi, dan mendengarkan informasi.

**Kinestetik**
Belajar melalui praktik, eksperimen, dan pengalaman langsung.

Setiap kategori memiliki ilustrasi yang relevan.

Jangan membuat klaim bahwa salah satu kategori lebih unggul daripada kategori lainnya.

## 7.7 FAQ

FAQ menjawab pertanyaan seperti:

- Apa itu BelajarPas?
- Berapa lama waktu yang dibutuhkan?
- Apakah kuis ini gratis?
- Apakah saya perlu membuat akun?
- Apa yang akan saya dapatkan setelah menyelesaikan kuis?
- Apakah hasil kuis menentukan kemampuan belajar saya?

## 7.8 Final CTA

Mengajak pengunjung memulai kuis.

Contoh:

"Yuk, Kenali Preferensi Belajarmu!"

CTA:

"Mulai Kuis Sekarang"

## 7.9 Footer

Berisi:

- Brand name.
- Deskripsi singkat.
- Navigasi internal.
- Informasi disclaimer.

Jangan menampilkan tautan sosial media atau informasi kontak fiktif.

---

# 8. Quiz Application Design

## 8.1 Overall Direction

Halaman kuis merupakan bagian terpenting dari pengalaman BelajarPas.

Kuis harus terasa seperti interactive learning experience, bukan form konvensional.

Fokus desain:

- One question at a time.
- Illustration-driven interaction.
- Clear answer selection.
- Immediate visual feedback.
- Minimal distraction.
- Consistent navigation.

## 8.2 Quiz Layout

Setiap halaman pertanyaan memiliki elemen:

1. Quiz progress.
2. Question number.
3. Question text.
4. Supporting description.
5. Main illustration area.
6. Answer options.
7. Previous button.
8. Next button.

Komposisi dan pembagian area harus mengikuti kebutuhan ilustrasi serta jumlah opsi pertanyaan.

## 8.3 Question Illustration

Setiap pertanyaan wajib memiliki ilustrasi utama yang relevan dengan konteks pertanyaan.

Ilustrasi dapat menggunakan:

- SVG.
- Local image assets.
- Custom vector illustration.
- CSS-based visual composition jika sesuai.

Gunakan ilustrasi yang konsisten dalam satu sistem visual.

Hindari mencampur berbagai gaya ilustrasi tanpa alasan.

## 8.4 Interactive Answer Cards

Setiap pilihan jawaban harus memiliki representasi visual.

Ketika pengguna memilih opsi:

1. Selected card berubah secara visual.
2. Border menunjukkan selected state.
3. Visual pendamping menyesuaikan pilihan.
4. Sistem memperbarui jawaban dalam state kuis.
5. Pengguna dapat mengganti pilihan kapan saja sebelum melanjutkan.

Selected state harus dapat dikenali tanpa hanya mengandalkan perubahan warna.

## 8.5 Dynamic Illustration Behavior

Contoh pengalaman:

Question:

"Bagaimana kamu lebih suka memahami materi baru?"

Options:

**A. Melihat diagram atau gambar**

Ilustrasi aktif menampilkan aktivitas mengamati diagram.

**B. Mendengarkan penjelasan**

Ilustrasi aktif menampilkan aktivitas mendengarkan atau berdiskusi.

**C. Mencoba langsung**

Ilustrasi aktif menampilkan aktivitas praktik atau eksperimen.

Ketika opsi berubah, ilustrasi mengikuti pilihan baru.

Gunakan transisi yang singkat dan halus.

Jangan mengubah seluruh layout secara mendadak ketika pilihan dipilih.

## 8.6 Answer Card States

Setiap answer card harus mendukung:

| State    | Behavior                                                |
| -------- | ------------------------------------------------------- |
| Default  | Tampilan normal                                         |
| Hover    | Feedback ringan                                         |
| Selected | Border dan visual selected                              |
| Focus    | Keyboard focus indicator                                |
| Active   | Feedback saat ditekan                                   |
| Disabled | Tidak dapat dipilih jika kondisi memang mengharuskannya |

## 8.7 Navigation Behavior

- Previous untuk kembali.
- Next untuk melanjutkan.
- Next disabled ketika belum ada jawaban.
- Pertanyaan terakhir menggunakan CTA penyelesaian.
- Jawaban tetap tersedia ketika kembali ke pertanyaan sebelumnya.

Navigasi harus mudah dijangkau pada mobile.

---

# 9. Identity Form Design

Form identitas ditampilkan setelah pengguna menyelesaikan seluruh pertanyaan.

Fields:

- Nama.
- Email.

Ketentuan:

- Tampilan sederhana dan tidak berlebihan.
- Label harus jelas.
- Validation feedback mudah dipahami.
- Submit button menunjukkan aksi selanjutnya.
- Jangan menampilkan klaim bahwa data telah dikirim ke server.

Copywriting harus menjelaskan bahwa informasi digunakan untuk menampilkan hasil kuis yang dipersonalisasi.

---

# 10. Result Page Design

## 10.1 Overall Direction

Halaman hasil harus memberikan kesan seperti personal learning insight.

Hasil bukan sekadar angka atau label kategori.

Pengguna harus dapat memahami:

- Apa arti hasilnya.
- Mengapa kategori tersebut muncul.
- Apa karakteristik yang berkaitan.
- Aktivitas belajar apa yang bisa dicoba.

## 10.2 Result Hero

Tampilkan:

- Greeting berdasarkan nama.
- Hasil kategori dominan.
- Supporting illustration.
- Ringkasan preferensi belajar.

Contoh:

"Halo, Ardi! Kamu memiliki kecenderungan Visual."

Gunakan nama pengguna dari session.

## 10.3 Score Visualization

Tampilkan perbandingan skor:

- Visual.
- Auditori.
- Kinestetik.

Visualisasi harus:

- Memiliki label yang jelas.
- Menampilkan nilai skor.
- Menunjukkan perbandingan secara proporsional.
- Tidak menggunakan visual yang membingungkan.

Gunakan visualisasi sederhana seperti horizontal progress bars.

## 10.4 Learning Insights

Konten hasil meliputi:

- Deskripsi kategori.
- Karakteristik preferensi.
- Potensi kelebihan.
- Tantangan.
- Rekomendasi aktivitas.
- Tips belajar.

## 10.5 Combined Results

Jika terdapat dua kategori dengan skor tertinggi yang sama:

- Kedua kategori ditampilkan.
- Gunakan visualisasi yang seimbang.
- Tampilkan rekomendasi gabungan.

Jika seluruh kategori memiliki skor sama, tampilkan profil kombinasi tiga kategori.

Jangan menyembunyikan kategori lain hanya untuk membuat satu kategori terlihat lebih dominan.

## 10.6 Result Actions

Sediakan:

- Ulangi Kuis.
- Kembali ke Beranda.

Share result merupakan fitur opsional.

---

# 11. Motion & Interaction Design

## 11.1 Motion Philosophy

Animasi harus mendukung pengalaman, bukan menjadi pusat perhatian.

Gunakan motion untuk:

- Memberikan feedback.
- Menjelaskan perpindahan state.
- Memperhalus navigasi.
- Memperkuat pengalaman interaktif.

## 11.2 Motion Timing

| Interaction             |  Duration |
| ----------------------- | --------: |
| Button hover            | 120–180ms |
| Card selection          | 150–220ms |
| Illustration transition | 200–300ms |
| Page transition         | 200–350ms |
| Progress animation      | 250–400ms |

Durasi merupakan panduan awal dan dapat disesuaikan berdasarkan implementasi.

## 11.3 Motion Behavior

- Gunakan easing yang natural.
- Hindari bounce berlebihan.
- Hindari animasi yang menghambat interaksi.
- Jangan memaksa pengguna menunggu animasi selesai.
- Hormati `prefers-reduced-motion`.
- Animasi harus tetap terasa baik pada perangkat mobile.

## 11.4 Framer Motion

Framer Motion dapat digunakan untuk:

- Question transition.
- Illustration transition.
- Selected answer feedback.
- Progress indicator.
- Result reveal.
- Subtle hover interactions.

Jangan menggunakan Framer Motion untuk setiap elemen tanpa kebutuhan.

---

# 12. Responsive Design

## 12.1 Breakpoints

Gunakan breakpoint Tailwind CSS sebagai acuan:

| Device       | Breakpoint |
| ------------ | ---------- |
| Mobile       | < 640px    |
| Tablet       | 640–1023px |
| Desktop      | >= 1024px  |
| Wide Desktop | >= 1280px  |

## 12.2 Mobile-First Requirements

Pada mobile:

- Semua konten harus berada dalam viewport.
- Tidak boleh ada horizontal overflow.
- Hero headline harus mudah dibaca.
- CTA harus mudah dijangkau.
- Answer cards harus nyaman ditekan.
- Ilustrasi harus memiliki ukuran proporsional.
- Navigasi kuis harus mudah dijangkau.
- Form harus menggunakan lebar yang sesuai.
- Visualisasi hasil harus tetap terbaca.

## 12.3 Desktop Requirements

Pada desktop:

- Gunakan whitespace yang cukup.
- Jangan memperbesar teks atau komponen hanya untuk memenuhi layar.
- Manfaatkan ruang horizontal untuk komposisi visual.
- Pertahankan reading width yang nyaman.
- Pastikan area kuis tetap fokus.

---

# 13. Illustration & Asset Guidelines

## 13.1 Illustration Direction

Ilustrasi menjadi bagian penting dari identitas BelajarPas.

Gunakan arah visual:

- Modern educational illustration.
- Clean vector composition.
- Friendly but professional.
- Consistent visual language.
- Limited color palette.
- Clear visual storytelling.

Ilustrasi harus mendukung pemahaman pengguna.

## 13.2 Asset Management

Semua aset visual lokal disimpan dalam:

```text
public/
├── images/
│   ├── landing/
│   ├── quiz/
│   │   ├── question-01/
│   │   ├── question-02/
│   │   └── ...
│   └── results/
│       ├── visual/
│       ├── auditory/
│       └── kinesthetic/
│
└── icons/
```

Struktur tersebut merupakan rekomendasi pengorganisasian aset.

## 13.3 Asset Rules

- Gunakan nama file yang deskriptif.
- Hindari nama seperti `image1.png`.
- Optimalkan ukuran gambar.
- Gunakan format modern seperti WebP atau SVG sesuai kebutuhan.
- Gunakan alternative text untuk gambar informatif.
- Sediakan fallback jika aset tidak ditemukan.
- Jangan mengandalkan URL gambar eksternal yang tidak stabil.
- Jangan menggunakan ilustrasi berhak cipta tanpa izin.
- Pastikan seluruh ilustrasi memiliki konsistensi visual.

---

# 14. Accessibility Guidelines

BelajarPas harus memperhatikan accessibility.

Ketentuan:

1. Semua tombol memiliki accessible name.
2. Form input memiliki label.
3. Interactive cards dapat digunakan melalui keyboard.
4. Focus indicator harus terlihat.
5. Selected state tidak hanya menggunakan warna.
6. Ilustrasi informatif memiliki alternative text.
7. Ilustrasi dekoratif menggunakan alternative text kosong.
8. Animasi menghormati reduced motion.
9. Kontras teks memadai.
10. Heading mengikuti struktur semantik.
11. Navigasi tidak bergantung pada hover.
12. Touch target nyaman digunakan pada mobile.

---

# 15. Design Tokens Implementation

Design tokens harus didefinisikan secara terpusat.

Contoh implementasi CSS variables:

```css
:root {
  /* Brand */
  --brand-navy: #27455c;
  --brand-slate: #364153;
  --brand-blue: #456dff;
  --brand-purple: #9d62ff;
  --brand-purple-light: #b689ff;

  /* Supporting */
  --success: #29cc57;
  --warning: #ffa95a;

  /* Background */
  --background: #ffffff;
  --surface: #ffffff;
  --surface-muted: #f5f7fa;
  --surface-brand: #27455c;

  /* Text */
  --foreground: #141414;
  --text-primary: #141414;
  --text-secondary: #4c4c4c;
  --text-muted: #656565;

  /* Interaction */
  --primary: #456dff;
  --primary-foreground: #ffffff;
  --secondary: #9d62ff;
  --ring: #456dff;

  /* Borders */
  --border: #e3e8ef;
  --input: #dce2ea;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;
}
```

Implementasi final harus disesuaikan dengan struktur CSS dan konfigurasi Tailwind yang digunakan project.

Jangan mendefinisikan warna yang sama berulang kali di banyak komponen.

---

# 16. Design Quality Checklist

Sebelum menyatakan UI selesai, lakukan evaluasi berikut.

## Visual Quality

- [ ] Brand identity konsisten.
- [ ] Warna sesuai palet.
- [ ] Typography hierarchy jelas.
- [ ] Spacing konsisten.
- [ ] Tidak ada dekorasi berlebihan.
- [ ] Tidak terlihat seperti template AI generik.
- [ ] Ilustrasi relevan dengan konten.
- [ ] Tidak ada elemen visual yang tidak memiliki tujuan.

## Interaction Quality

- [ ] Semua tombol berfungsi.
- [ ] Hover dan focus states tersedia.
- [ ] Selected answer state jelas.
- [ ] Ilustrasi merespons pilihan pengguna.
- [ ] Transisi tidak mengganggu.
- [ ] Navigasi kuis intuitif.
- [ ] Error states mudah dipahami.

## Responsive Quality

- [ ] Mobile layout berfungsi.
- [ ] Tablet layout berfungsi.
- [ ] Desktop layout berfungsi.
- [ ] Tidak ada horizontal overflow.
- [ ] Semua kontrol mudah digunakan melalui touch.
- [ ] Teks dan ilustrasi tidak saling bertabrakan.

## Accessibility Quality

- [ ] Keyboard navigation.
- [ ] Accessible labels.
- [ ] Focus indicators.
- [ ] Color contrast.
- [ ] Reduced motion support.
- [ ] Semantic HTML.

---

# 17. Design Implementation Rules for AI Agent

AI Agent wajib mengikuti aturan berikut:

1. Baca PRD.md sebelum mengimplementasikan fitur.
2. Baca DESIGN.md sebelum mengimplementasikan UI.
3. Gunakan DESIGN.md sebagai sumber utama keputusan visual.
4. Jangan mengganti brand palette tanpa instruksi eksplisit.
5. Jangan membuat design tokens baru jika token yang relevan sudah tersedia.
6. Jangan mengimplementasikan semua halaman menggunakan satu layout template yang identik.
7. Hindari penggunaan komponen generik jika kebutuhan interaksinya berbeda.
8. Gunakan komponen reusable dengan tanggung jawab yang jelas.
9. Jangan menambahkan dependency baru tanpa kebutuhan yang jelas.
10. Pastikan seluruh interactive elements benar-benar berfungsi.
11. Jangan menggunakan placeholder image untuk menggantikan ilustrasi final tanpa alasan.
12. Jangan membuat ilustrasi yang tidak relevan dengan pertanyaan.
13. Jangan mengorbankan accessibility demi tampilan visual.
14. Lakukan responsive testing sebelum menyelesaikan implementasi.
15. Jika ada kebutuhan desain yang bertentangan dengan PRD, klarifikasi atau dokumentasikan sebelum mengubah requirement.

Jika terdapat perubahan signifikan terhadap visual identity, color palette, typography, atau design system, update DESIGN.md agar menjadi referensi terbaru untuk implementasi berikutnya.

---

# 18. Final Design Direction

BelajarPas harus terlihat seperti platform pembelajaran digital modern yang memiliki identitas visual kuat.

Arah visual akhirnya:

**Brilliant-inspired, but brighter.**

Karakteristik utama:

- White and light neutral canvas.
- Deep navy brand identity.
- Vivid blue interaction.
- Controlled purple accents.
- Clean system typography.
- Educational illustrations.
- Interactive quiz experience.
- Purposeful motion.
- Responsive layouts.
- Accessible interactions.

Prioritas desain bukan membuat website terlihat ramai atau penuh animasi.

Prioritas utamanya adalah menciptakan pengalaman yang membuat pengguna merasa sedang mengeksplorasi sesuatu, bukan sekadar mengisi formulir.

---

**End of DESIGN.md**
