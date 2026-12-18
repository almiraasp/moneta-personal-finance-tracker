# Product Requirements Document (PRD) Moneta — Catatan Keuangan Pribadi

## 1. Tujuan Produk

Membangun aplikasi web Catatan Keuangan Pribadi berbasis React yang membantu pengguna mencatat pemasukan dan pengeluaran, memantau saldo, mengelola anggaran bulanan, serta memahami pola pengeluaran melalui ringkasan dan visualisasi data.

Aplikasi menggunakan penyimpanan lokal browser (`localStorage`) sehingga data tetap tersedia ketika halaman dimuat ulang pada browser yang sama.

### 1.1 Target Pengguna

Individu yang ingin mengelola keuangan pribadi secara sederhana, praktis, dan mandiri.

### 1.2 Tujuan Utama

- Mempermudah pencatatan pemasukan dan pengeluaran.
- Menampilkan kondisi keuangan secara ringkas.
- Membantu pengguna memantau pengeluaran berdasarkan kategori.
- Membantu pengguna mengendalikan pengeluaran melalui anggaran bulanan.
- Menyediakan tampilan yang nyaman, minimalis, dan responsif.

### 1.3 Batasan Produk

- Aplikasi merupakan aplikasi frontend tanpa backend.
- Data disimpan menggunakan `localStorage`.
- Tidak menyediakan autentikasi atau akun pengguna.
- Data hanya tersedia pada browser dan perangkat tempat data disimpan.
- Tidak terhubung dengan rekening bank atau layanan pembayaran.
- Mata uang yang digunakan adalah Rupiah (IDR).

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: Fondasi Aplikasi dan Manajemen Transaksi

Tujuan: membangun struktur aplikasi, dashboard dasar, dan fitur CRUD transaksi.

Fitur:

1. Menampilkan dashboard dengan ringkasan:
   - Total saldo.
   - Total pemasukan.
   - Total pengeluaran.
2. Menyediakan formulir tambah transaksi.
3. Pengguna dapat memilih jenis transaksi: `income` atau `expense`.
4. Pengguna dapat mengisi nama transaksi, nominal, kategori, tanggal, dan catatan opsional.
5. Menyediakan validasi formulir:
   - Nama transaksi wajib diisi.
   - Nominal harus berupa angka lebih besar dari nol.
   - Jenis transaksi wajib dipilih.
   - Kategori wajib dipilih.
   - Tanggal wajib diisi.
6. Pengguna dapat mengedit transaksi yang sudah tersimpan.
7. Pengguna dapat menghapus transaksi dengan konfirmasi.
8. Data transaksi disimpan secara otomatis ke `localStorage`.
9. Dashboard diperbarui setelah transaksi ditambahkan, diubah, atau dihapus.

Komponen yang direncanakan:

- `src/App.jsx`
- `src/components/Dashboard.jsx`
- `src/components/TransactionForm.jsx`
- `src/components/TransactionList.jsx`
- `src/components/TransactionItem.jsx`

### Iterasi 2: Riwayat, Pencarian, dan Filter Transaksi

Tujuan: mempermudah pengguna menemukan dan mengelola transaksi.

Fitur:

1. Menampilkan seluruh transaksi dalam daftar berdasarkan tanggal terbaru.
2. Menyediakan kolom pencarian berdasarkan nama transaksi dan catatan.
3. Menyediakan filter jenis transaksi:
   - Semua.
   - Pemasukan.
   - Pengeluaran.
4. Menyediakan filter kategori transaksi.
5. Menyediakan filter bulan dan tahun.
6. Menyediakan pengurutan transaksi berdasarkan tanggal terbaru atau terlama.
7. Menampilkan pesan informatif ketika tidak ada transaksi yang sesuai dengan pencarian atau filter.
8. Pencarian dan filter tidak boleh mengubah atau menghapus data asli.

Komponen yang direncanakan:

- `src/components/TransactionHistory.jsx`
- `src/components/TransactionFilter.jsx`
- `src/components/SearchBar.jsx`

### Iterasi 3: Analisis Keuangan dan Anggaran Bulanan

Tujuan: memberikan informasi yang membantu pengguna memahami kondisi dan kebiasaan keuangannya.

Fitur:

1. Menampilkan ringkasan pemasukan dan pengeluaran berdasarkan bulan yang dipilih.
2. Menampilkan grafik perbandingan pemasukan dan pengeluaran.
3. Menampilkan visualisasi pengeluaran berdasarkan kategori.
4. Menyediakan pengaturan batas anggaran bulanan.
5. Menampilkan total anggaran, jumlah pengeluaran, dan sisa anggaran.
6. Menampilkan persentase penggunaan anggaran.
7. Memberikan indikator visual ketika pengeluaran mendekati atau melewati batas anggaran.
8. Data anggaran disimpan berdasarkan bulan dan tahun.
9. Menyediakan tampilan kondisi kosong apabila belum ada transaksi pada periode terpilih.

Komponen yang direncanakan:

- `src/components/FinancialSummary.jsx`
- `src/components/ExpenseChart.jsx`
- `src/components/BudgetCard.jsx`
- `src/components/BudgetForm.jsx`

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)

### 3.1 Objek Transaction

Seluruh transaksi harus menggunakan struktur objek berikut:

```json
{
  "id": 1734230000000,
  "title": "Makan siang",
  "type": "expense",
  "amount": 15000,
  "category": "Makanan",
  "date": "2026-12-19",
  "note": "Makan siang di kampus",
  "createdAt": "2026-12-19T08:00:00.000Z"
}
```

Ketentuan properti:

| Properti    | Tipe   | Keterangan                            |
| ----------- | ------ | ------------------------------------- |
| `id`        | Number | Identitas unik transaksi              |
| `title`     | String | Nama transaksi                        |
| `type`      | String | `income` atau `expense`               |
| `amount`    | Number | Nominal positif dalam Rupiah          |
| `category`  | String | Kategori transaksi                    |
| `date`      | String | Tanggal format `YYYY-MM-DD`           |
| `note`      | String | Catatan opsional                      |
| `createdAt` | String | Waktu pembuatan dalam format ISO 8601 |

### 3.2 Objek Monthly Budget

```json
{
  "id": "2026-12",
  "month": "2026-12",
  "limit": 1000000
}
```

Ketentuan properti:

| Properti | Tipe   | Keterangan                           |
| -------- | ------ | ------------------------------------ |
| `id`     | String | Identitas anggaran berdasarkan bulan |
| `month`  | String | Periode format `YYYY-MM`             |
| `limit`  | Number | Batas anggaran dalam Rupiah          |

### 3.3 Kategori Transaksi

Kategori pemasukan:

- Gaji
- Uang Saku
- Bonus
- Hadiah
- Lainnya

Kategori pengeluaran:

- Makanan
- Transportasi
- Belanja
- Pendidikan
- Tagihan
- Hiburan
- Kesehatan
- Lainnya

Nilai `type` hanya boleh menggunakan `income` atau `expense`.

### 3.4 Penyimpanan Data

Gunakan key `moneta-transactions` untuk menyimpan array transaksi dan `moneta-budgets` untuk menyimpan array anggaran di `localStorage`.

Struktur penyimpanan:

```json
{
  "moneta-transactions": [
    {
      "id": 1734230000000,
      "title": "Makan siang",
      "type": "expense",
      "amount": 15000,
      "category": "Makanan",
      "date": "2026-12-19",
      "note": "Makan siang di kampus",
      "createdAt": "2026-12-19T08:00:00.000Z"
    }
  ],
  "moneta-budgets": [
    {
      "id": "2026-12",
      "month": "2026-12",
      "limit": 1000000
    }
  ]
}
```

Catatan: kedua key tersebut merupakan dua entri `localStorage` yang terpisah, bukan satu objek gabungan.

## 4. Aturan Perhitungan dan Logika Bisnis

1. Saldo dihitung dari total pemasukan dikurangi total pengeluaran.
2. Pemasukan hanya dihitung dari transaksi dengan `type: "income"`.
3. Pengeluaran hanya dihitung dari transaksi dengan `type: "expense"`.
4. Semua nominal transaksi harus bernilai positif.
5. Jenis transaksi menentukan apakah nominal masuk ke pemasukan atau pengeluaran.
6. Ringkasan bulanan hanya menghitung transaksi pada bulan dan tahun yang dipilih.
7. Pengeluaran kategori dihitung dari transaksi `expense` pada periode terpilih.
8. Sisa anggaran dihitung dari batas anggaran dikurangi total pengeluaran pada bulan yang sama.
9. Persentase anggaran dihitung dari total pengeluaran dibagi batas anggaran, kemudian dikalikan 100.
10. Jika batas anggaran belum diatur atau bernilai nol, persentase anggaran tidak boleh menghasilkan `NaN` atau `Infinity`.
11. Jika pengeluaran melebihi anggaran, sisa anggaran dapat ditampilkan sebagai nilai negatif dan indikator harus menunjukkan kondisi melewati batas.

## 5. Kriteria Penerimaan (Acceptance Criteria)

### 5.1 Manajemen Transaksi

1. Pengguna dapat menambahkan transaksi pemasukan dan pengeluaran.
2. Formulir menolak nama transaksi kosong.
3. Formulir menolak nominal kosong, nol, negatif, atau bukan angka.
4. Formulir menolak tanggal dan kategori yang belum dipilih.
5. Transaksi yang berhasil ditambahkan muncul pada daftar transaksi.
6. Pengguna dapat mengubah data transaksi yang sudah ada.
7. Pengguna dapat menghapus transaksi setelah memberikan konfirmasi.
8. Dashboard langsung memperbarui nilai ringkasan setelah perubahan transaksi.

### 5.2 Penyimpanan Data

1. Perubahan data transaksi disimpan ke `localStorage`.
2. Data tetap tersedia setelah halaman di-refresh.
3. Data anggaran disimpan secara terpisah dari data transaksi.
4. Aplikasi dapat menangani kondisi ketika belum ada data tersimpan.
5. Aplikasi tidak boleh gagal dirender ketika data `localStorage` tidak tersedia atau tidak dapat dibaca; tampilkan kondisi awal yang aman.

### 5.3 Pencarian dan Filter

1. Pencarian dapat menemukan transaksi berdasarkan `title` dan `note`.
2. Filter jenis transaksi menampilkan data sesuai pilihan.
3. Filter kategori menampilkan transaksi dari kategori yang dipilih.
4. Filter periode menampilkan transaksi pada bulan dan tahun yang sesuai.
5. Kombinasi pencarian dan filter bekerja tanpa mengubah data asli.
6. Daftar menampilkan pesan kondisi kosong jika tidak ada hasil.

### 5.4 Analisis dan Anggaran

1. Ringkasan pemasukan dan pengeluaran sesuai dengan data transaksi.
2. Grafik kategori hanya menghitung transaksi pengeluaran.
3. Anggaran tersimpan berdasarkan periode bulan dan tahun.
4. Perubahan anggaran langsung memperbarui indikator.
5. Perhitungan tidak menghasilkan `NaN` atau `Infinity`.
6. Kondisi anggaran terlampaui dapat dibedakan secara visual.

### 5.5 Antarmuka dan Deployment

1. Antarmuka menggunakan gaya aesthetic, minimalis, dan soft colors.
2. Tata letak responsif pada desktop dan perangkat mobile.
3. Nominal ditampilkan dengan format Rupiah, misalnya `Rp15.000`.
4. Formulir, tombol, filter, dan pesan kondisi kosong dapat digunakan.
5. Aplikasi lolos pemeriksaan `npm run build`.
6. Seluruh fitur utama dapat digunakan pada Production URL Vercel.

## 6. Rencana Pengembangan GitHub

Seluruh pengembangan fitur dilakukan melalui feature branch dan Pull Request. Cabang `main` harus selalu berisi versi aplikasi yang sudah diperiksa.

| Tahap | Feature Branch              | Ruang Lingkup PR                                        |
| ----- | --------------------------- | ------------------------------------------------------- |
| Awal  | `main`                      | Fondasi proyek, PRD, RULES, dan struktur aplikasi       |
| PR 1  | `feature/transaksi-crud`    | Formulir, CRUD transaksi, dashboard dasar, localStorage |
| PR 2  | `feature/riwayat-filter`    | Riwayat, pencarian, filter, dan pengurutan              |
| PR 3  | `feature/analisis-anggaran` | Ringkasan analisis, grafik, dan anggaran bulanan        |

Setiap PR harus memiliki:

- Ringkasan perubahan.
- Daftar fitur yang ditambahkan.
- Hasil pengujian.
- Bukti Preview Deployment Vercel jika tersedia.
- Catatan perubahan atau risiko yang perlu diperiksa.

## 7. Kriteria Keberhasilan Produk

Produk dinyatakan berhasil apabila:

1. Seluruh fitur yang tercantum dalam PRD telah diimplementasikan.
2. Struktur data dan nama properti konsisten pada semua komponen.
3. CRUD transaksi berjalan dengan benar.
4. Data tersimpan dan dapat dimuat kembali melalui `localStorage`.
5. Pencarian, filter, analisis, dan anggaran menghasilkan data yang sesuai.
6. Antarmuka responsif dan mudah digunakan.
7. Proyek lolos `npm run build` tanpa error.
8. Aplikasi berhasil di-deploy dan dapat diakses melalui Production URL Vercel.
