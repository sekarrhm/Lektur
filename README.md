# Lektur

Bahan ajar pendamping Bahasa Indonesia kelas XI untuk membaca teks argumentatif melalui Planning, Monitoring, dan Evaluating (PME). Skor adalah bahan tinjauan, bukan kriteria kelulusan.

## Menjalankan

Gunakan Node dan pnpm sesuai `.mise.toml`.

```sh
pnpm install
pnpm dev
pnpm exec tsc --noEmit
pnpm build
pnpm preview
```

## Mencoba dan meninjau progres

- Masuk sebagai siswa dengan **nama samaran** dan kelas **XI-1** / **LEKTUR11** (alternatif XI-2 / LEKTUR12 atau XI-3 / LEKTUR13).
- Gunakan nama dan kelas yang sama saat masuk kembali. Progres tersimpan di `localStorage`; peran aktif tersimpan di `sessionStorage`.
- Untuk melihat hasil di ruang guru, keluar dari sesi siswa dan masuk sebagai guru dengan **GURUDEMO** di browser yang sama.
- Kode DEMO bersifat terbuka. Mode ini **bukan autentikasi**, tidak boleh memuat data siswa nyata dan tidak berbagi data lintas perangkat. Data lokal hilang jika penyimpanan situs dibersihkan.
- Selesaikan Planning, tiga blok Monitoring, enam soal objektif, esai, dan Refleksi untuk membuka unit berikutnya. Kategori skor tidak memengaruhi akses. Respons yang belum dikirim tidak disimpan.

## Struktur

- `src/pages`: landing, ruang siswa/guru, tahap PME, grafik, hasil, dan refleksi.
- `src/content/source*.json`: judul, paragraf, dan rujukan masing-masing bacaan dari dokumen pengguna.
- `src/content/unit*.ts`: tujuan, blok argumen, soal dan pembahasan. Bank soal tidak disertakan dalam lampiran; soal disusun berdasarkan teks dan visual.
- `src/lib/scoring.ts`: penilaian objektif (empat soal × 15; checkbox dan pencocokan benar lengkap masing-masing 20).
- `src/lib/repository.ts`: kontrak penyimpanan, adapter lokal, aturan urutan/penguncian serta perhitungan progres.

## Menghubungkan backend produksi

Belum ada adapter Supabase aktif. Gunakan `.env.example` saat menambahkan adapter asinkron dengan URL proyek dan *publishable key* saja di frontend; jangan menyimpan `service_role` di frontend atau Git.

1. Tambahkan Supabase Auth dan model `profiles`, `classrooms`, `memberships`, `unit_progress`, `submissions`, dan `final_reflections`. Ikat identitas ke `auth.uid()`, bukan nama dan kode bersama. Kode kelas hanya untuk pendaftaran, bukan bukti identitas.
2. Terapkan Row-Level Security: siswa hanya membaca rekamannya, guru hanya membaca kelas yang diampu. Verifikasi kode kelas di server, batasi percobaan, dan sediakan kebijakan retensi data.
3. Gunakan operasi server/transaksi dan batas unik `(siswa, unit, tahap, bagian)` untuk memastikan kiriman tidak bisa ditimpa. Pindahkan kunci soal, pemeriksaan urutan, penilaian dan pembukaan unit ke server; kirim pembahasan setelah jawaban terkunci.
4. Ganti adapter lokal dengan adapter asinkron dan tambahkan keadaan pemuatan, galat, serta pengujian otorisasi lintas akun. Jangan unggah data demo ke basis data produksi.

## Pengembangan di GitHub

Buat cabang fitur, jalankan pemeriksaan TypeScript dan build, lalu buka pull request. Tinjau soal dan naskah dengan guru sebelum publikasi, dan simpan migrasi/kebijakan backend bersama proyek tanpa kredensial. `dist/` adalah keluaran Vite yang dapat dihosting statis; navigasi hash tidak memerlukan konfigurasi fallback.
