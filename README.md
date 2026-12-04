
# SiKAKKU (Simulasi KAK KU) シカック

Aplikasi web interaktif untuk mensimulasikan perhitungan perolehan poin **Kredit Aktivitas Kemahasiswaan (KAK)**, mengecek kelengkapan syarat berkas pelaporan **SISPEMA**, serta memantau pemenuhan batas minimal poin syarat sidang tugas akhir berdasarkan **Peraturan Rektor Universitas Pamulang Nomor 1 Tahun 2024**.

🔗 **Live Demo (GitHub Pages):**
[https://h45t4ck.github.io/pemro-web1-tugas-project-kel2-SiKAKKU-/](https://h45t4ck.github.io/pemro-web1-tugas-project-kel2-SiKAKKU-/)

---

## 👥 Identitas Kelompok

Proyek ini disusun untuk memenuhi tugas mata kuliah **Pemrograman Web 1** — Program Studi Teknik Informatika (S-1), Fakultas Ilmu Komputer, **Universitas Pamulang** (2026):

| No | Nama Mahasiswa                           | NIM              |
| :-: | :--------------------------------------- | :--------------- |
| 1 | **Ahmad Firdaus**                  | `241011401761` |
| 2 | **Gregorius Gilbert Ieli Sarjana** | `241011402382` |
| 3 | **Servatius Hasta Kristanto**      | `241011400076` |

---

## ✨ Fitur Utama

1. **Dashboard Akumulasi Poin Real-Time**
   - Menghitung otomatis total poin kotor kegiatan, pengurangan kode etik, total poin bersih, persentase progres terhadap target minimal, status kelayakan sidang akhir, serta predikat KAK (*Kurang*, *Baik*, *Sangat Baik*, dan *Unggul* sesuai **Pasal 8**).
2. **Target Minimal Berdasarkan Jenjang Studi (Pasal 5)**
   - **Sarjana (S-1) & Diploma IV:** `100 Poin`
   - **Diploma III (D-III):** `75 Poin`
   - **Program RPL:** `50 Poin`
   - **Penerima Beasiswa Full (APBN/APBD):** `150 Poin`
3. **Dua Mode Input Aktivitas Kemahasiswaan**
   - **Pilih dari Rubrik KAK 2024:** Otomatis menampilkan estimasi bobot poin, periode penilaian, dan daftar berkas bukti wajib yang harus diunggah ke SISPEMA.
   - **Kegiatan Kustom (Manual):** Mendukung simulasi kegiatan tambahan di luar daftar standar rubrik.
4. **Simulasi Pengurangan Poin Pelanggaran (Pasal 6)**
   - Simulasi pemotongan poin kumulatif untuk catatan pelanggaran kode etik kategori **Ringan (-10 Poin)**, **Sedang (-15 Poin)**, dan **Berat (-20 Poin)**.
5. **Katalog Rubrik & Pencarian Instan (Pasal 9)**
   - Dilengkapi fitur pencarian kata kunci dan filter kategori (*Tri Dharma Perguruan Tinggi*, *Organisasi & Kegiatan Internal Kampus*, dan *Organisasi Ekstra Kampus*).
6. **Panduan & Navigasi Cepat Antar-Pasal**
   - Ringkasan aturan penting (**Pasal 2, 3, 5, 6, 8, dan 9**) dengan tautan lompat (*anchor link*) langsung ke penjelasan pasal terkait serta glosarium istilah KAK/TKAK.
7. **Penyimpanan Lokal Otomatis (`LocalStorage`) & Cetak PDF A4**
   - Data simulasi otomatis tersimpan di browser perangkat pengguna dan dapat diekspor menjadi lembar rekapitulasi formal berukuran **A4** melalui fitur *Cetak / Simpan PDF*.

---

## 📁 Struktur Proyek

```text
SiKAKKU/
├── index.html             # Halaman Beranda & ringkasan aturan KAK
├── kalkulator.html        # Halaman Kalkulator simulasi poin & cetak PDF A4
├── rubrik.html            # Halaman Katalog rubrik penilaian & syarat berkas
├── panduan.html           # Halaman Panduan penggunaan & ringkasan pasal
├── css/
│   └── style.css          # Stylesheet utama & aturan tata letak cetak (@media print)
├── js/
│   ├── data-kak.js        # Data rubrik KAK 2024, jenjang studi, & kategori pelanggaran
│   └── app.js             # Logika kalkulator, filter rubrik, LocalStorage, & cetak
├── img/
│   └── logo-sikakku.png   # Logo aplikasi SiKAKKU
└── README.md              # Dokumentasi proyek
```

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** — Struktur semantik halaman web.
- **CSS3** — Tata letak responsif (*CSS Grid & Flexbox*), variabel tema, dan format cetak dokumen A4 (`@media print`).
- **JavaScript (Vanilla ES6+)** — Perhitungan poin dinamis, pencarian/filter rubrik, dan manajemen data via `window.localStorage`.
- **GitHub Pages** — Hosting statis untuk publikasi aplikasi web.

---

## 🚀 Cara Menjalankan Secara Lokal

1. *Clone* repositori ini atau unduh sebagai ZIP:
   ```bash
   git clone [https://github.com/H45T4CK/pemro-web1-tugas-project-kel2-SiKAKKU-.git](https://github.com/H45T4CK/pemro-web1-tugas-project-kel2-SiKAKKU-.git)
   ```
2. Masuk ke folder proyek `SiKAKKU`.
3. Buka file `index.html` langsung menggunakan peramban (*Google Chrome*, *Microsoft Edge*, *Firefox*, atau *Safari*), atau jalankan menggunakan ekstensi **Live Server** di Visual Studio Code.

---

## 📚 Referensi

- **Peraturan Rektor Universitas Pamulang Nomor 1 Tahun 2024** tentang *Kredit Aktivitas Kemahasiswaan (KAK)*.
- **Portal SISPEMA Universitas Pamulang** — [https://sispema.unpam.ac.id](https://sispema.unpam.ac.id)
