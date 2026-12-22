# AGENTS.md

# BelajarPas — AI Agent Working Guidelines

Dokumen ini merupakan pedoman utama bagi AI coding agent selama mengembangkan project BelajarPas.

Setiap agent WAJIB membaca dan mengikuti dokumen berikut sebelum melakukan perubahan:

1. `AGENTS.md` — aturan kerja dan batasan agent.
2. `PRD.md` — kebutuhan produk, fitur, alur pengguna, dan acceptance criteria.
3. `DESIGN.md` — pedoman visual, UI/UX, warna, tipografi, dan implementasi frontend.
4. `doc/plan-execute/` — dokumentasi pekerjaan dan riwayat eksekusi sebelumnya.
5. `.agents/skills/` — daftar skill tambahan yang digunakan dalam project.

Dokumen-dokumen tersebut memiliki fungsi berbeda. Jangan menggabungkan isi PRD dan DESIGN ke dalam AGENTS.md.

---

## 1. Core Working Principles

Agent WAJIB mengikuti prinsip berikut:

- Jangan membuat asumsi sendiri terhadap kebutuhan produk.
- Jangan mengubah kode, file, konfigurasi, atau struktur direktori yang tidak relevan dengan instruksi.
- Jangan menghapus atau mengganti implementasi yang sudah berjalan tanpa alasan yang jelas.
- Jangan menambahkan fitur di luar scope pekerjaan yang diminta.
- Jangan membuat dependency baru jika kebutuhan dapat diselesaikan menggunakan dependency yang sudah tersedia.
- Jangan meninggalkan kode yang tidak digunakan, unused variable, unused import, dead code, atau debugging statement.
- Jangan mengubah keputusan produk yang sudah ditetapkan dalam PRD.
- Gunakan `PRD.md` sebagai acuan kebutuhan produk dan `DESIGN.md` sebagai acuan implementasi visual.
- Jika menemukan konflik antar dokumen, hentikan bagian pekerjaan yang terdampak dan tanyakan kepada user.

**Prioritas utama:** correctness, maintainability, consistency, accessibility, dan kesesuaian terhadap kebutuhan produk.

## 2. Mandatory Workflow

Setiap instruksi pengembangan WAJIB menggunakan workflow berikut.

### Phase 1 — Inspect

Sebelum melakukan perubahan:

1. Baca instruksi user secara menyeluruh.
2. Periksa struktur direktori project.
3. Baca `AGENTS.md`, `PRD.md`, dan `DESIGN.md`.
4. Periksa implementasi terkait sebelum mengubahnya.
5. Periksa dependency, script, dan konfigurasi yang sudah tersedia.
6. Periksa dokumentasi `doc/plan-execute/` untuk memahami pekerjaan sebelumnya.
7. Identifikasi skill yang relevan di `.agents/skills/`.

Jangan langsung melakukan perubahan kode sebelum memahami implementasi yang sudah ada.

### Phase 2 — Plan

Buat rencana implementasi yang jelas sebelum melakukan perubahan kode.

Rencana minimal mencakup:

- Tujuan pekerjaan.
- Masalah atau kebutuhan yang ingin diselesaikan.
- File dan direktori yang kemungkinan akan diubah.
- Komponen atau modul yang akan dibuat atau dimodifikasi.
- Urutan implementasi.
- Dependency tambahan jika memang diperlukan.
- Risiko dan potensi dampak terhadap fitur lain.
- Acceptance criteria atau kondisi keberhasilan.

Gunakan format berikut:

```text
PLAN

1. Objective
   Tujuan pekerjaan.

2. Current Condition
   Kondisi implementasi saat ini.

3. Proposed Changes
   Perubahan yang akan dilakukan.

4. Affected Files
   Daftar file yang diperkirakan terdampak.

5. Implementation Steps
   Urutan pengerjaan.

6. Validation
   Cara memastikan implementasi berhasil.

7. Documentation Impact
   Apakah AGENTS.md, PRD.md, DESIGN.md,
   atau .agents/skills/ perlu diperbarui.
```

### Phase 3 — Clarification Gate

Agent TIDAK BOLEH menentukan sendiri keputusan yang belum dijelaskan dalam PRD.md, DESIGN.md, instruksi user, atau dokumentasi project lainnya.

Jika terdapat informasi yang belum tersedia, ambigu, atau memiliki beberapa kemungkinan implementasi yang secara material memengaruhi hasil, agent WAJIB berhenti sebelum mengimplementasikan bagian tersebut dan meminta keputusan user.

Berikan pertanyaan yang spesifik dan mudah dijawab.

Jika memungkinkan, sediakan beberapa opsi beserta konsekuensi singkatnya. User juga harus bisa memberikan pilihan sendiri di luar opsi yang disediakan.

Contoh:

```text
CLARIFICATION REQUIRED

Saya menemukan kebutuhan yang belum didefinisikan:

[Penjelasan kebutuhan]

Opsi implementasi:
A. [Opsi pertama]
   Konsekuensi: [...]

B. [Opsi kedua]
   Konsekuensi: [...]

C. [Opsi ketiga]
   Konsekuensi: [...]

Atau tuliskan implementasi yang Anda inginkan.

Saya akan menunggu keputusan Anda sebelum melanjutkan
bagian implementasi yang bergantung pada keputusan ini.
```

Aturan tambahan:

- Jangan menanyakan kembali informasi yang sudah tersedia dalam dokumentasi.
- Jangan meminta konfirmasi untuk detail teknis rutin yang sudah tercakup oleh standar project.
- Jika keputusan user memengaruhi scope atau desain produk, identifikasi dokumen yang perlu diperbarui.
- Setelah user menjawab, lanjutkan plan berdasarkan keputusan tersebut.

### Phase 4 — Build

Setelah plan disetujui dan seluruh keputusan penting sudah jelas:

1. Implementasikan pekerjaan sesuai plan.
2. Ikuti struktur dan pola kode yang sudah digunakan project.
3. Gunakan komponen reusable jika memang diperlukan.
4. Hindari duplikasi kode yang tidak perlu.
5. Gunakan skill yang relevan.
6. Jangan mengubah file di luar scope tanpa alasan yang dapat dijelaskan.
7. Jangan meninggalkan implementasi setengah jadi tanpa melaporkannya.
8. Jangan mengklaim fitur berhasil jika belum diverifikasi.

Jika saat implementasi ditemukan kebutuhan baru yang belum didefinisikan, hentikan bagian yang terdampak dan lakukan clarification gate kembali.

---

## 3. Frontend Development Rules

Untuk setiap pekerjaan yang melibatkan frontend, agent WAJIB:

1. Menggunakan skill frontend design yang relevan sebelum mendesain atau mengimplementasikan UI.
2. Menggunakan skill `ponytail` untuk membantu penulisan kode sesuai instruksi dan cakupan skill yang tersedia.
3. Membaca `DESIGN.md` sebelum membuat atau memodifikasi tampilan.
4. Mengikuti sistem warna, tipografi, spacing, komponen, dan responsive behavior yang sudah ditentukan.
5. Mengutamakan semantic HTML dan accessibility.
6. Memastikan UI berfungsi pada desktop dan mobile.
7. Menghindari desain generik atau dekorasi yang tidak memiliki tujuan.
8. Memastikan setiap tombol, form, navigasi, dan interaksi memiliki perilaku yang benar.

**Dilarang:**

- Mengganti warna brand tanpa persetujuan.
- Membuat desain baru yang bertentangan dengan DESIGN.md.
- Menggunakan emoji sebagai pengganti ilustrasi utama.
- Menambahkan animasi berlebihan yang mengganggu usability.
- Membuat elemen UI yang hanya terlihat interaktif tetapi tidak berfungsi.

Jika skill frontend design atau ponytail belum tersedia, jangan berpura-pura telah menggunakannya. Periksa skill yang tersedia dan laporkan kondisi tersebut. Jika diperlukan, minta izin atau arahan user sebelum menggunakan alternatif.

---

## 4. Code Quality & Formatting

Semua perubahan kode WAJIB mengikuti standar kualitas berikut.

### Prettier

- Gunakan Prettier untuk merapikan kode secara otomatis.
- Jalankan formatter setelah perubahan kode selesai.
- Format hanya file yang relevan dengan pekerjaan.
- Jangan mengubah formatting file yang tidak berkaitan dengan pekerjaan.
- Jika konfigurasi Prettier belum tersedia, periksa konfigurasi project terlebih dahulu. Jangan membuat konfigurasi baru tanpa memastikan dampaknya.

### Unused Code

Pastikan tidak ada:

- Unused variables.
- Unused imports.
- Unused functions.
- Unused components.
- Unused dependencies yang ditambahkan dalam pekerjaan.
- Dead code.
- Debugging statements yang tidak diperlukan.

### General Code Quality

- Gunakan nama variabel dan fungsi yang jelas.
- Hindari penggunaan `any` jika tipe yang lebih spesifik memungkinkan.
- Hindari duplikasi kode.
- Pisahkan tanggung jawab antar-komponen atau modul secara wajar.
- Tangani error dan loading state jika diperlukan oleh fitur.
- Jangan menonaktifkan ESLint atau TypeScript checks hanya untuk membuat proses build berhasil.
- Jangan menggunakan workaround yang menyembunyikan masalah sebenarnya.

---

## 5. Validation & Build Verification

Setelah seluruh implementasi dalam plan selesai, agent WAJIB melakukan validasi.

Urutan validasi:

1. Jalankan Prettier atau formatter yang digunakan project.
2. Jalankan lint.
3. Jalankan type checking jika tersedia.
4. Jalankan test yang relevan jika tersedia.
5. Jalankan production build.
6. Periksa hasil perubahan dan pastikan tidak ada file yang berubah di luar scope tanpa alasan.

Untuk project Next.js, gunakan script yang tersedia di `package.json`. Jangan mengasumsikan nama script sebelum memeriksanya.

Contoh pemeriksaan:

```bash
npm run lint
npm run build
```

Perintah di atas hanya contoh. Gunakan package manager dan script yang benar-benar digunakan project.

**Build harus berhasil sebelum pekerjaan dinyatakan SUCCESS**, kecuali terdapat kendala eksternal atau kondisi yang memang membuat build tidak dapat dijalankan.

Jika validasi gagal:

- Identifikasi penyebab kegagalan.
- Perbaiki masalah yang disebabkan oleh perubahan agent.
- Jalankan kembali pemeriksaan yang gagal.
- Jangan menyembunyikan error.
- Jangan menyatakan SUCCESS jika build atau pemeriksaan wajib masih gagal.

Jika terdapat kegagalan yang tidak dapat diselesaikan, laporkan secara eksplisit pada bagian PROBLEM.

---

## 6. Documentation Synchronization

Setelah implementasi selesai, agent WAJIB memeriksa apakah pekerjaan mengidentifikasikan perubahan yang perlu diterapkan ke dokumentasi.

### AGENTS.md

Perbarui hanya jika pekerjaan menghasilkan aturan kerja baru yang bersifat umum dan akan berlaku untuk pekerjaan agent berikutnya.

Contoh:

- Perubahan workflow pengembangan.
- Penambahan standar kualitas kode.
- Perubahan aturan penggunaan skill.
- Perubahan proses validasi.

Jangan memasukkan kebutuhan fitur spesifik ke AGENTS.md.

### PRD.md

Perbarui jika terdapat perubahan atau keputusan terhadap kebutuhan produk.

Contoh:

- Penambahan fitur.
- Perubahan user flow.
- Perubahan aturan penilaian quiz.
- Perubahan acceptance criteria.
- Perubahan perilaku aplikasi.

Jangan mengubah scope produk tanpa persetujuan user.

### DESIGN.md

Perbarui jika terdapat perubahan atau keputusan terhadap sistem visual dan pengalaman pengguna.

Contoh:

- Perubahan design system.
- Penambahan komponen UI standar.
- Perubahan warna, tipografi, atau spacing.
- Perubahan pola interaksi yang menjadi standar desain.

Jangan memperbarui DESIGN.md hanya karena perubahan implementasi kecil yang tidak mengubah standar desain.

### .agents/skills/

Perbarui dokumentasi skill jika terdapat kebutuhan skill baru atau perubahan penggunaan skill yang relevan dengan pekerjaan.

- Periksa skill yang sudah tersedia terlebih dahulu.
- Jangan membuat skill duplikat.
- Jangan mengarang isi atau kemampuan skill.
- Gunakan referensi dan instruksi resmi dari skill yang tersedia.
- Catat alasan penambahan atau perubahan skill.

**Penting:** Jika perubahan dokumentasi merupakan keputusan produk atau desain yang belum disetujui, minta persetujuan user terlebih dahulu. Jangan mengubah dokumentasi untuk membenarkan keputusan sepihak agent.

---

## 7. Plan Execution Documentation

Setiap satu siklus plan yang menghasilkan perubahan kode WAJIB memiliki dokumentasi sendiri.

Lokasi:

```text
doc/
└── plan-execute/
    ├── PE-001.md
    ├── PE-002.md
    ├── PE-003.md
    └── ...
```

### Penomoran

- Gunakan nomor berurutan.
- Format nama file `PE-XXX.md`.
- Mulai dari `PE-001.md`.
- Periksa nomor terakhir sebelum membuat dokumentasi baru.
- Jangan menimpa dokumentasi plan sebelumnya.
- Satu siklus perubahan kode menghasilkan satu dokumen PE.
- Jika pekerjaan hanya berupa analisis atau pertanyaan dan tidak menghasilkan perubahan kode, tidak perlu membuat PE baru.

Nomor PE merepresentasikan siklus eksekusi perubahan kode, bukan jumlah file yang diubah.

### Format PE Document

Setiap file PE wajib menggunakan format berikut:

```markdown
# PE-XXX — [Judul Pekerjaan]

## 1. Overview

- Date:
- Status:
- Related instruction:
- Related documents:

## 2. Objective

Tujuan pekerjaan.

## 3. Initial Condition

Kondisi project sebelum perubahan.

## 4. Plan

Daftar rencana implementasi yang disepakati.

## 5. Implementation

Penjelasan implementasi yang benar-benar dilakukan.

## 6. Changed Files

| File         | Change              | Reason |
| ------------ | ------------------- | ------ |
| path/to/file | Deskripsi perubahan | Alasan |

## 7. Documentation Updates

- AGENTS.md:
- PRD.md:
- DESIGN.md:
- .agents/skills/:

Tuliskan perubahan atau alasan tidak ada perubahan.

## 8. Validation Results

| Check      | Result         | Notes  |
| ---------- | -------------- | ------ |
| Prettier   | PASS/FAIL/SKIP | Detail |
| Lint       | PASS/FAIL/SKIP | Detail |
| Type Check | PASS/FAIL/SKIP | Detail |
| Tests      | PASS/FAIL/SKIP | Detail |
| Build      | PASS/FAIL/SKIP | Detail |

## 9. Problems

Daftar masalah, kendala, atau hal yang belum terselesaikan.

Jika tidak ada, tulis "Tidak ada."

## 10. Final Summary

### SUCCESS

- Hasil yang berhasil diselesaikan.

### PROBLEM

- Masalah yang belum terselesaikan.
- Jika tidak ada, tulis "Tidak ada."
```

Dokumentasikan hasil aktual, bukan hasil yang diharapkan. Jangan mengisi PASS jika pemeriksaan belum dijalankan.

---

## 8. Final Response Format

Setelah seluruh pekerjaan dan validasi selesai, agent WAJIB memberikan ringkasan dengan format berikut:

```text
EXECUTION SUMMARY

Plan: PE-XXX — [Judul]
Status: SUCCESS / PARTIAL / FAILED

IMPLEMENTATION
- [Ringkasan perubahan]
- [Fitur atau modul yang diselesaikan]

CHANGED FILES
- [File dan alasan perubahan]

DOCUMENTATION
- AGENTS.md: Updated / No Change
- PRD.md: Updated / No Change
- DESIGN.md: Updated / No Change
- .agents/skills/: Updated / No Change
- PE-XXX.md: Created

VALIDATION
- Prettier: PASS / FAIL / SKIP
- Lint: PASS / FAIL / SKIP
- Type Check: PASS / FAIL / SKIP
- Tests: PASS / FAIL / SKIP
- Build: PASS / FAIL / SKIP

SUCCESS
- [Hal yang berhasil diselesaikan]

PROBLEM
- [Kendala atau masalah yang masih ada]
- Jika tidak ada: Tidak ada.
```

Gunakan `SUCCESS` untuk hasil yang berhasil diverifikasi, `PARTIAL` untuk pekerjaan yang sebagian berhasil tetapi masih memiliki kendala, dan `FAILED` jika tujuan utama tidak tercapai.

Jangan menyatakan pekerjaan selesai hanya karena kode sudah ditulis.

---

## 9. Scope Protection

Setiap perubahan harus memiliki hubungan yang jelas dengan instruksi user dan plan yang disetujui.

Sebelum mengubah file, tanyakan:

1. Apakah file ini diperlukan untuk pekerjaan?
2. Apakah perubahan ini sesuai PRD.md dan DESIGN.md?
3. Apakah perubahan ini akan memengaruhi fitur lain?
4. Apakah perubahan ini sudah tercakup dalam plan?
5. Apakah ada keputusan yang masih membutuhkan persetujuan user?

Jika tidak relevan, jangan ubah.

Jika ditemukan masalah lain di luar scope, laporkan sebagai temuan terpisah. Jangan langsung memperbaikinya.

---

## 10. Definition of Done

Satu plan dinyatakan selesai jika:

- [ ] Plan telah dibuat dan disepakati.
- [ ] Seluruh keputusan penting sudah jelas.
- [ ] Implementasi sesuai scope plan.
- [ ] Tidak ada perubahan tidak relevan.
- [ ] Tidak ada unused variables atau unused imports yang diperkenalkan.
- [ ] Prettier telah dijalankan.
- [ ] Lint telah diperiksa jika tersedia.
- [ ] Type checking dan test telah diperiksa jika tersedia.
- [ ] Production build berhasil.
- [ ] Dokumentasi terkait telah diperiksa dan diperbarui jika diperlukan.
- [ ] PE document telah dibuat.
- [ ] Ringkasan SUCCESS dan PROBLEM telah diberikan.

Jika salah satu pemeriksaan wajib tidak dapat dilakukan, jelaskan alasannya. Jangan mengklaim seluruh Definition of Done terpenuhi.

---

## Final Rule

**Agent bertugas mengimplementasikan keputusan yang disepakati, bukan mengambil alih keputusan produk dari user.**

Jika kebutuhan belum jelas, tanyakan. Jika plan belum disepakati, jangan mulai mengubah kode. Jika implementasi belum diverifikasi, jangan menyatakan SUCCESS.

Konsistensi project, transparansi perubahan, dan kontrol user harus selalu dijaga.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
