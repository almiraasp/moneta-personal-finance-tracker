# Aturan Teknis Proyek Moneta — Catatan Keuangan Pribadi

## 1. Teknologi dan Struktur Proyek

1. Gunakan React Functional Components dengan JavaScript dan ekstensi `.jsx`.
2. Gunakan Vite sebagai build tool.
3. Gunakan React Hooks seperti `useState`, `useEffect`, dan `useMemo` jika diperlukan.
4. Jangan menggunakan TypeScript.
5. Gunakan CSS biasa melalui file `src/App.css` dan `src/index.css`.
6. Jangan menggunakan framework CSS seperti Tailwind CSS atau Bootstrap.
7. Jangan memasang library tambahan tanpa kebutuhan yang jelas dan persetujuan developer.
8. Gunakan `localStorage` sebagai media penyimpanan data.
9. Jangan membuat backend, API, autentikasi, atau database eksternal.
10. Pastikan proyek dapat dijalankan menggunakan `npm run dev` dan dibangun menggunakan `npm run build`.

## 2. Aturan Struktur Folder

Gunakan struktur proyek yang konsisten:

```text
moneta/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── TransactionForm.jsx
│   │   ├── TransactionList.jsx
│   │   ├── TransactionItem.jsx
│   │   ├── TransactionHistory.jsx
│   │   ├── TransactionFilter.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FinancialSummary.jsx
│   │   ├── ExpenseChart.jsx
│   │   ├── BudgetCard.jsx
│   │   └── BudgetForm.jsx
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── PRD.md
├── RULES.md
├── index.html
├── package.json
└── vite.config.js
```

Aturan:

1. Semua komponen anak harus ditempatkan di `src/components/`.
2. Komponen induk utama berada di `src/App.jsx`.
3. Styling utama aplikasi berada di `src/App.css`.
4. Reset CSS dan aturan global sederhana berada di `src/index.css`.
5. Jangan membuat file atau folder baru di luar struktur tanpa alasan yang jelas.
6. Jangan menghapus file konfigurasi bawaan Vite yang masih dibutuhkan.

## 3. Kontrak Struktur Data

AI wajib mengikuti struktur data yang sudah ditentukan dalam `PRD.md`.

### 3.1 Transaction

Gunakan nama properti secara persis:

- `id`
- `title`
- `type`
- `amount`
- `category`
- `date`
- `note`
- `createdAt`

Ketentuan:

1. Jangan mengganti `title` menjadi `name` atau `description`.
2. Jangan mengganti `amount` menjadi `nominal` atau `price`.
3. Jangan mengganti `type` menjadi `jenis`.
4. Nilai `type` hanya boleh `income` atau `expense`.
5. `amount` harus berupa Number positif.
6. `date` menggunakan format `YYYY-MM-DD`.
7. `note` boleh berupa string kosong.
8. `id` harus unik untuk setiap transaksi.

### 3.2 Monthly Budget

Gunakan nama properti secara persis:

- `id`
- `month`
- `limit`

Ketentuan:

1. `id` dan `month` menggunakan format `YYYY-MM`.
2. `limit` harus berupa Number positif.
3. Satu periode bulan hanya boleh memiliki satu data anggaran.
4. Jangan mengganti `limit` menjadi `budget` atau `amount`.

### 3.3 Local Storage

Gunakan key berikut secara konsisten:

- `moneta-transactions`
- `moneta-budgets`

Dilarang mengubah nama key pada komponen tertentu tanpa memperbarui seluruh implementasi dan PRD.md.

## 4. Aturan React dan Pengelolaan State

1. Gunakan Functional Components.
2. Gunakan `useState` untuk mengelola state antarmuka dan data.
3. Gunakan `useEffect` untuk sinkronisasi data dengan `localStorage`.
4. Gunakan `useMemo` jika diperlukan untuk perhitungan atau penyaringan data yang bergantung pada state.
5. Perubahan array dan objek state harus dilakukan secara immutable.
6. Jangan mengubah state secara langsung menggunakan `push()`, `splice()`, atau assignment langsung.
7. Gunakan `.map()` untuk memperbarui data berdasarkan ID.
8. Gunakan `.filter()` untuk menghapus data berdasarkan ID.
9. Gunakan updater function pada state ketika perubahan bergantung pada nilai state sebelumnya.
10. Setiap komponen harus memiliki tanggung jawab yang jelas dan tidak mengulang logika bisnis yang sama.
11. Gunakan props secara konsisten sesuai kontrak komponen.
12. Setiap elemen hasil render dari array harus memiliki `key` yang stabil dan unik.

## 5. Aturan Penyimpanan dan Validasi Data

1. Data transaksi harus disimpan otomatis ke `localStorage`.
2. Data anggaran harus disimpan otomatis ke `localStorage`.
3. Gunakan `JSON.stringify()` saat menyimpan data.
4. Gunakan `JSON.parse()` saat membaca data dengan penanganan error.
5. Gunakan nilai awal berupa array kosong jika belum ada data tersimpan.
6. Jangan mengasumsikan data `localStorage` selalu tersedia atau valid.
7. Validasi input dilakukan sebelum data dimasukkan ke state.
8. Nominal tidak boleh kosong, nol, negatif, atau bukan angka.
9. Hindari pembagian dengan nol dalam perhitungan persentase anggaran.
10. Jangan menggunakan angka contoh sebagai nilai permanen dashboard.
11. Data ringkasan harus dihitung dari state transaksi aktual.

## 6. Aturan Format dan Perhitungan Keuangan

1. Gunakan Rupiah sebagai mata uang utama.
2. Gunakan `Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })` untuk menampilkan nominal.
3. Simpan nominal sebagai Number, bukan string hasil format Rupiah.
4. Jangan menghitung saldo dari nilai yang sudah diformat.
5. Pemasukan hanya berasal dari transaksi `income`.
6. Pengeluaran hanya berasal dari transaksi `expense`.
7. Perhitungan periode harus menggunakan bulan dan tahun yang dipilih.
8. Pengeluaran per kategori hanya menghitung transaksi `expense`.
9. Perhitungan anggaran harus menggunakan periode yang sama dengan data anggaran.
10. Hasil perhitungan harus menangani kondisi data kosong dan batas anggaran nol.

## 7. Aturan Komponen dan Props

1. `Dashboard` bertanggung jawab menampilkan ringkasan kondisi keuangan.
2. `TransactionForm` bertanggung jawab menerima dan memvalidasi input transaksi.
3. `TransactionList` bertanggung jawab menampilkan kumpulan transaksi.
4. `TransactionItem` bertanggung jawab menampilkan satu transaksi.
5. `TransactionHistory` bertanggung jawab mengatur tampilan riwayat transaksi.
6. `TransactionFilter` bertanggung jawab mengelola filter transaksi.
7. `SearchBar` bertanggung jawab menerima kata kunci pencarian.
8. `FinancialSummary` bertanggung jawab menampilkan ringkasan analisis.
9. `ExpenseChart` bertanggung jawab menampilkan visualisasi pengeluaran.
10. `BudgetCard` bertanggung jawab menampilkan informasi anggaran.
11. `BudgetForm` bertanggung jawab menerima dan memvalidasi batas anggaran.
12. Nama props harus mengikuti kontrak yang ditentukan pada implementasi dan tidak boleh diganti tanpa memperbarui seluruh komponen terkait.

## 8. Aturan UI/UX dan Desain

1. Gunakan gaya aesthetic, minimalis, modern, dan soft colors.
2. Gunakan palet warna lembut seperti cream, off-white, sage green, dusty pink, dan muted lavender.
3. Hindari warna yang terlalu mencolok dan kombinasi warna yang mengganggu keterbacaan.
4. Gunakan tipografi yang konsisten dan mudah dibaca.
5. Gunakan jarak, padding, dan ukuran elemen secara konsisten.
6. Gunakan card dengan border radius yang lembut.
7. Bedakan pemasukan dan pengeluaran melalui warna yang konsisten.
8. Sediakan feedback visual untuk aksi berhasil, gagal, dan kondisi kosong.
9. Sediakan konfirmasi sebelum menghapus transaksi.
10. Pastikan semua tombol dan input memiliki label atau keterangan yang jelas.
11. Desain harus responsif pada desktop, tablet, dan mobile.
12. Hindari elemen dekoratif berlebihan yang mengurangi fungsi utama aplikasi.

## 9. Aturan Kualitas Kode dan Keamanan

1. Gunakan nama variabel dan fungsi yang deskriptif.
2. Hindari duplikasi kode dan logika perhitungan.
3. Pisahkan logika tampilan dan logika bisnis jika memungkinkan.
4. Jangan meninggalkan `console.log()` untuk debugging pada kode final.
5. Jangan mengabaikan error dengan `catch` kosong.
6. Jangan menggunakan `dangerouslySetInnerHTML`.
7. Jangan menyimpan informasi sensitif atau kredensial dalam kode frontend.
8. Pastikan data dari input pengguna ditampilkan sebagai teks React biasa.
9. Jangan menambahkan dependensi yang tidak digunakan.
10. Jangan menghapus validasi atau fitur yang sudah ditetapkan dalam PRD.

## 10. Alur Kerja AI (Spec-Driven Vibe Coding)

Setiap permintaan pembuatan atau perubahan kode wajib mengikuti langkah berikut:

1. Baca bagian PRD.md yang berkaitan dengan fitur.
2. Baca RULES.md sebelum menghasilkan kode.
3. Kerjakan satu komponen atau satu bagian fitur dalam satu permintaan.
4. Sebutkan file yang dibuat atau diubah.
5. Pastikan nama properti, props, dan struktur data sesuai PRD.
6. Jangan mengubah fitur lain di luar ruang lingkup permintaan.
7. Jangan menghapus kode yang masih digunakan oleh komponen lain.
8. Jelaskan integrasi komponen dengan file yang sudah ada.
9. Identifikasi potensi error dan kasus tepi sebelum menyelesaikan perubahan.
10. Jika spesifikasi tidak jelas atau bertentangan, tanyakan kepada developer sebelum mengubah kontrak.

## 11. Audit dan Pengujian Wajib

Setelah setiap fitur dibuat:

1. Periksa seluruh perubahan kode.
2. Pastikan tidak ada import yang salah atau file yang hilang.
3. Uji fungsi utama dan validasi input.
4. Uji kondisi data kosong.
5. Uji penyimpanan setelah halaman di-refresh.
6. Uji perubahan data setelah edit dan hapus.
7. Jalankan `npm run build`.
8. Perbaiki seluruh error sebelum membuat commit.
9. Jangan menyatakan fitur berhasil jika belum diuji.
10. Catat hasil pengujian untuk dimasukkan ke deskripsi Pull Request.

## 12. Aturan GitHub dan Pull Request

1. Jangan mengerjakan fitur langsung pada cabang `main`.
2. Buat feature branch untuk setiap kelompok fitur.
3. Gunakan nama branch yang deskriptif, misalnya:
   - `feature/transaksi-crud`
   - `feature/riwayat-filter`
   - `feature/analisis-anggaran`
4. Gunakan commit message yang menjelaskan perubahan.
5. Ajukan Pull Request untuk setiap feature branch.
6. Isi deskripsi PR dengan ringkasan perubahan, pengujian, dan bukti Preview Deployment.
7. Periksa perubahan sebelum melakukan merge.
8. Setelah merge, jalankan `git checkout main` dan `git pull origin main` untuk menyinkronkan perubahan lokal.
9. Jangan melakukan force push pada `main`.
10. Pertahankan riwayat commit yang jelas dan mudah ditinjau.

## 13. Kriteria Build dan Deployment

1. Aplikasi harus dapat dijalankan dengan `npm run dev`.
2. Aplikasi harus lolos `npm run build`.
3. Tidak boleh ada error build akibat import, sintaks, atau dependensi.
4. Pastikan aplikasi dapat berjalan pada Preview Deployment.
5. Pastikan aplikasi dapat berjalan pada Production Deployment Vercel.
6. Jangan menggunakan konfigurasi yang hanya bekerja pada localhost.
7. Uji fitur utama kembali setelah deployment.
