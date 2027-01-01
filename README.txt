SKD CPNS 2026 — TRYOUT & LATIHAN
==================================
Cara membuka (offline maupun GitHub Pages):
1. Ekstrak ZIP. Jangan membuka index langsung dari dalam ZIP.
2. Pastikan index.html, styles.css, app.js, bank-twk.js, bank-tiu.js,
   dan bank-tkp.js berada di folder yang sama.
3. Buka index.html melalui browser. Untuk publikasi GitHub Pages, unggah
   SEMUA enam file tersebut ke folder publikasi yang sama, bukan hanya index.
   Tidak ada CDN, server database, atau koneksi internet yang wajib untuk latihan.

Konten bank:
- TWK 600 (30 × 20); TKP 900 (45 × 20); TIU 700 (35 × 20).
- 2.200 soal terbagi pada 20 paket tetap; satu soal tidak dipakai ulang 
  antarpaket. Soal figural dibedakan berdasarkan stimulus gambarnya.
- 600 TWK dan 900 TKP diambil persis dari hasil revisi JSON sebelumnya.
  Urutan dan bobot opsi TKP tidak diacak karena pembahasan memakai huruf A–E.
- TIU mencakup silogisme (80), penalaran induktif (60), analitis (80),
  berhitung (80), deret angka (80), perbandingan kuantitatif (60),
  soal cerita (80), figural serial (60), figural analogi (60), 
  figural penalaran matriks (60). Figural berjumlah 180, disimpan sebagai
  stimulus dan opsi visual yang dirender dalam SVG tanpa aset eksternal.
- TIU dibuat sebagai bank statis sebelum aplikasi dijalankan menggunakan
  keluarga pola penalaran, variasi kasus, nilai, dan transformasi visual.
  Sebagian butir adalah variasi dari pola atau metode yang sejenis.
  Label kesulitan editorial; belum dilakukan uji psikometris peserta.
- Kisi-kisi TIU dan format SKD merujuk KepmenPANRB Nomor 674 Tahun 2026.
  https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140
  Distribusi submateri per paket adalah susunan latihan, bukan komposisi
  resmi per submateri. Bank latihan bukan soal resmi atau bocoran BKN.

Fitur:
- Pop-up pengingat doa sebelum memulai sesi baru; timer baru berjalan
  setelah konfirmasi. Sesi yang belum selesai tidak tertimpa tanpa konfirmasi.
- 100/130 menit, latihan kustom, pilihan submateri, mode ujian/pembahasan,
  navigasi soal, ragu-ragu, bookmark, ukuran teks, tema, detail riwayat,
  analisis skor, ekspor CSV, dan impor JSON tetap tersedia.
- Prioritaskan soal salah/belum dikerjakan pada latihan kustom.
- Riwayat disimpan pada perangkat melalui localStorage dengan kunci lama.
  Jika dipasang pada origin/browser yang sama, riwayat lama dan sesi lama
  yang masih tersimpan dapat dibaca. Skor terbaik paket sebelumnya
  dipertahankan terpisah karena bank soal telah berubah. Jika origin/browser
  berbeda, penyimpanan tidak otomatis ikut berpindah. Tidak ada sinkronisasi cloud.
- Untuk navigasi dalam ujian: A–E pilih opsi, panah kiri/kanan pindah,
  R untuk ragu, Shift+B untuk bookmark. Enter untuk cek saat latihan.
- Dari halaman ujian mobile, gunakan logo SKD untuk kembali ke beranda.

Pemeriksaan:
- Seluruh referensi aset lokal ditemukan, seluruh file JS lolos pemeriksaan sintaks.
- Uji logika JS dengan DOM simulasi: 20 × 110 soal, 2.200 identitas/stimulus unik,
  skor, doa, navigasi, bookmark, riwayat, resume, kustom, impor, dan tema.
- Pengujian visual browser sungguhan belum terlaksana karena binary Chromium
  lokal tidak tersedia; lakukan smoke test pada browser/perangkat sasaran.

Pembaruan notasi: pecahan numerik TIU otomatis ditampilkan vertikal di
soal, pilihan jawaban, dan pembahasan (termasuk riwayat). Data dan kunci
jawaban asli tidak diubah; satuan seperti km/jam tetap ditampilkan biasa.

Pembaruan welcome: pop-up doa dua tahap dari index fix tampil ketika
aplikasi dibuka. Pengingat sebelum sesi baru tetap ada. Jika ingin
menampilkan foto asli, letakkan couple-sticker.png di folder yang sama;
file foto tidak termasuk dalam kiriman dan disembunyikan jika tidak ada.

Pembaruan bank TIU berdasarkan Referensi TIU.docx:
- 80 soal diadaptasi dan menggantikan 80 soal sebelumnya dalam submateri
  yang sesuai, sehingga tetap 700 TIU dan 20 paket (35 soal TIU/paket).
- 20 silogisme multi-kesimpulan; 20 pola hubungan bilangan dalam tabel;
  20 deret dengan nomor urut; 10 kesetaraan perkalian dan 10 pembagian.
- Soal tabel dirender menjadi tabel responsif dalam pengerjaan serta
  tinjauan pembahasan. Opsi kesetaraan tetap berupa ekspresi hitung.
- Butir yang berubah memiliki ID baru. Skor paket versi lama dipertahankan
  sebagai riwayat versi sebelumnya; sesi tersimpan tetap dapat dibuka.
- Pembahasan logika diuji terhadap model himpunan; kunci numerik dihitung
  dari aturan yang dinyatakan. Label kesulitan merupakan penilaian editorial.

Pembaruan Drill TIU:
- File baru bank-drill-tiu.js berisi 1.000 soal latihan independen: 100
  tiap submateri, lima opsi, kunci dan pembahasan; 320 menengah atas,
  477 sulit, 203 sangat sulit (label editorial). Variasi latihan mencakup
  keluarga pola yang sama dengan data dan stimulus berbeda untuk mengasah
  kemampuan, bukan 1.000 mekanisme penalaran unik.
- Paket CAT tetap berisi 700 TIU asli, tanpa perubahan data. Soal TIU di
  Latihan Kustom berasal dari bank drill atau impor, bukan soal CAT.
- Menu Drill TIU hanya memakai file baru. Pilih submateri, level, jumlah,
  timer; pembahasan langsung dan remedial soal salah/belum dijawab.
- TWK dan TKP belum memiliki bank drill tersendiri; Latihan Kustom untuk
  keduanya masih memakai bank CAT sementara.
- Untuk GitHub Pages unggah juga bank-drill-tiu.js di folder index.html.
- Bank CAT dan drill memakai ID berbeda, dan progres skor CAT tidak berubah.

Pembaruan Drill TWK:
- 600 soal baru khusus drill: 120 Nasionalisme, 120 Integritas, 120 Bela Negara,
  120 Empat Konsensus Kebangsaan, 120 Bahasa Indonesia. 224 menengah atas,
  367 sulit, 9 sangat sulit (label editorial, bukan hasil uji psikometris).
- Menu Drill kini memiliki pilihan TWK/TIU, masing-masing bank dan filter
  sendiri. Latihan Kustom TWK/TIU juga memakai bank drill (atau impor),
  tidak mengambil soal CAT. Latihan Kustom TKP masih menggunakan bank CAT
  sementara karena bank drill TKP belum dibuat.
- Paket CAT (2.200 soal, 20 paket) serta bank drill TIU 1.000 tidak diubah.
- Bank drill TWK tersimpan dalam bank-drill-twk.js, unggah juga ke GitHub Pages.
- Rujukan materi konstitusi: UUD NRI 1945 (JDIH DPR); lima nilai dasar bela
  negara: Permenhan 8 Tahun 2022; ejaan: EYD V (Badan Bahasa).
  Soal latihan disusun sendiri, bukan soal resmi/bocoran.

Pembaruan Drill TKP (status terkini):
- 900 butir, 150 per kompetensi: Pelayanan Publik, Jejaring Kerja,
  Sosial Budaya, Teknologi Informasi dan Komunikasi, Profesionalisme,
  dan Anti Radikalisme. 750 menengah atas, 150 sulit (penilaian editorial).
  Latihan menggunakan 150 keluarga kasus, masing-masing 6 situasi berbeda.
  Opsi respons digunakan kembali dalam keluarga yang sama untuk melatih
  perubahan prioritas ketika konteks berubah; bukan 900 keluarga kasus unik.
  Setiap opsi memiliki skor 1, 2, 3, 4, atau 5. Skor terbaik dan urutan
  relatif dijelaskan sesuai konteks; bukan kunci resmi atau uji psikometrik.
- Menu Drill untuk TWK/TIU/TKP dan Latihan Kustom semuanya memakai bank
  drill khusus (ditambah impor untuk Kustom), bukan soal CAT. Saat memilih
  soal TKP, keluarga kasus berbeda didahulukan jika tersedia.
  Remedial TKP memasukkan skor di bawah 5 dan jawaban kosong. Indikator
  ketepatan skor >=4 serta penilaian CAT tidak berubah.
- Total: 2.200 soal CAT (20 paket tetap), 2.500 drill, seluruhnya 4.700.
  File bank-drill-tkp.js wajib diunggah bersama index.html ke GitHub Pages.
- Pop-up pengingat doa, riwayat, pengaturan, dan paket lama dipertahankan.
