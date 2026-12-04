
<div align="center">
  <img src="img/logo-sikakku.png" alt="Logo SiKAKKU" width="96" />

---

## 📌 Tentang Proyek

**SiKAKKU (Simulasi KAK KU)** adalah aplikasi web statis interaktif yang dirancang untuk membantu mahasiswa Universitas Pamulang merencanakan tabungan poin **Kredit Aktivitas Kemahasiswaan (KAK)** secara mandiri. Aplikasi ini mempermudah pengecekan bobot kegiatan, identifikasi dokumen bukti wajib sebelum diunggah ke portal **SISPEMA**, serta pemantauan kelayakan syarat sidang tugas akhir.

> **Akses Aplikasi Secara Langsung:**
> 👉 **[https://h45t4ck.github.io/pemro-web1-tugas-project-kel2-SiKAKKU-/](https://h45t4ck.github.io/pemro-web1-tugas-project-kel2-SiKAKKU-/)**

---

## ✨ Fitur Utama

| Modul / Fitur                            | Deskripsi Fungsional                                                                                                                                                   |
| :--------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **📊 Dashboard Poin Real-Time**    | Menghitung otomatis total poin kotor, pengurangan kode etik, poin bersih, persentase *progress bar*, status kelayakan sidang akhir, dan predikat KAK.                |
| **🎯 Target Jenjang Otomatis**     | Menyesuaikan batas minimal poin secara dinamis berdasarkan jenjang studi mahasiswa (**S-1/D-IV**, **D-III**, **RPL**, atau **Beasiswa Full**). |
| **📝 Dual Mode Input Kegiatan**    | Mendukung pemilihan kegiatan terstandar dari **Rubrik KAK 2024** (lengkap dengan pratinjau syarat berkas) maupun **Kegiatan Kustom (Manual)**.             |
| **⚠️ Simulasi Pengurangan Etik** | Menghitung dampak pengurangan poin kumulatif untuk pelanggaran tata tertib kategori **Ringan**, **Sedang**, dan **Berat**.                           |
| **🔍 Katalog Rubrik & Filter**     | Pencarian kata kunci instan dan penyaringan kategori (*Tri Dharma*, *Internal Kampus*, dan *Ekstra Kampus*).                                                     |
| **🔗 Navigasi Cepat Antar-Pasal**  | Ringkasan aturan (**Pasal 2, 3, 5, 6, 8, dan 9**) dengan tautan lompat (*anchor link*) langsung ke penjelasan detail tiap pasal.                               |
| **🖨️ Cetak & Simpan PDF (A4)**   | Tata letak cetak khusus (`@media print`) yang menyembunyikan elemen navigasi dan menghasilkan lembar rekapitulasi formal siap simpan ke PDF.                         |
| **💾 Penyimpanan Lokal Otomatis**  | Menggunakan `window.localStorage` sehingga seluruh progres simulasi tetap tersimpan di browser perangkat pengguna tanpa memerlukan database eksternal.               |

---

## ⚖️ Acuan Peraturan

Seluruh logika perhitungan pada **SiKAKKU** mengacu pada **Peraturan Rektor Universitas Pamulang Nomor 1 Tahun 2024**:

### 1. Batas Minimal Poin Kumulatif (Pasal 5) & Predikat KAK (Pasal 8)

| Jenjang / Jalur Studi                | Target Minimal | Masa Studi |  | Rentang Poin Bersih |     Predikat TKAK     |
| :----------------------------------- | :------------: | :--------: | - | :-----------------: | :-------------------: |
| **Sarjana (S-1) & Diploma IV** |  `100 Poin`  |  4 Tahun  |  |   `≥ 200 Poin`   |   **Unggul**   |
| **Diploma III (D-III)**        |  `75 Poin`  |  3 Tahun  |  | `100 – 199 Poin` | **Sangat Baik** |
| **Program RPL**                |  `50 Poin`  |  2 Tahun  |  |  `50 – 99 Poin`  |    **Baik**    |
| **Penerima Beasiswa Full**     |  `150 Poin`  |  4 Tahun  |  |    `< 50 Poin`    |   **Kurang**   |

### 2. Pengurangan Poin Pelanggaran Kode Etik (Pasal 6)

* **Pelanggaran Ringan:** `-10 Poin`
* **Pelanggaran Sedang:** `-15 Poin`
* **Pelanggaran Berat:** `-20 Poin`

---

## 📁 Struktur Proyek

```text
SiKAKKU/
├── index.html             # Halaman Beranda, ringkasan target jenjang, fungsi KAK, & predikat
├── kalkulator.html        # Halaman Kalkulator simulasi poin, pelanggaran, & cetak PDF A4
├── rubrik.html            # Halaman Katalog lengkap rubrik penilaian & filter syarat berkas
├── panduan.html           # Halaman Panduan penggunaan, navigasi cepat pasal, & glosarium
├── css/
│   └── style.css          # Stylesheet utama (Responsive Grid/Flexbox & @media print A4)
├── js/
│   ├── data-kak.js        # Dataset rubrik KAK 2024, jenjang studi, & kategori pelanggaran
│   └── app.js             # Logika kalkulator, filter rubrik, LocalStorage, & mode cetak
├── img/
│   └── logo-sikakku.png   # Aset logo resmi aplikasi SiKAKKU
└── README.md              # Dokumentasi repositori proyek
```

---

## 🚀 Instalasi Lokal

1. **Clone repositori** ke komputer lokal:
   ```bash
   git clone [https://github.com/H45T4CK/pemro-web1-tugas-project-kel2-SiKAKKU-.git](https://github.com/H45T4CK/pemro-web1-tugas-project-kel2-SiKAKKU-.git)
   ```
2. **Masuk ke direktori proyek**:
   ```bash
   cd pemro-web1-tugas-project-kel2-SiKAKKU-
   ```
3. **Jalankan aplikasi**:
   * Buka langsung file `index.html` menggunakan peramban (*Google Chrome*, *Microsoft Edge*, *Firefox*, atau *Safari*), **atau**
   * Gunakan ekstensi **Live Server** pada Visual Studio Code untuk pratinjau pengembangan lokal.

---

## 👥 Tim Pengembang

Disusun oleh **Kelompok 2** — Mata Kuliah **Pemrograman Web 1**, Program Studi **Teknik Informatika (S-1)**, Fakultas Ilmu Komputer, **Universitas Pamulang** (2026):

| No | Nama Mahasiswa                           |       NIM       |
| :-: | :--------------------------------------- | :--------------: |
| 1 | **Ahmad Firdaus**                  | `241011401761` |
| 2 | **Gregorius Gilbert Ieli Sarjana** | `241011402382` |
| 3 | **Servatius Hasta Kristanto**      | `241011400076` |

---

## 📚 Referensi

* [Peraturan Rektor Universitas Pamulang Nomor 1 Tahun 2024 tentang Kredit Aktivitas Kemahasiswaan (PDF)](https://cms.unpam.ac.id/storage/assets/documents/O4SftkZ6ZrpAly89y3KRNAk4fuypMvNW8HKo5hiS.pdf)
* [Portal Sistem Informasi Pelayanan Mahasiswa (SISPEMA) Universitas Pamulang](https://sispema.unpam.ac.id)

---

<div align="center">
  <sub>© 2026 <strong>SiKAKKU (Simulasi KAK KU)</strong> — Kelompok 2 Teknik Informatika Universitas Pamulang</sub>
</div>
