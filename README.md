<div align="center">
  <img src="img/logo-sikakku.png" alt="Logo SiKAKKU" width="90" />
  <h1>SiKAKKU (Simulasi KAK KU) シカック</h1>
  <p>
    <strong>Platform Simulasi Mandiri Kredit Aktivitas Kemahasiswaan (KAK) & Kelengkapan Berkas SISPEMA</strong><br />
    Berdasarkan <em>Peraturan Rektor Universitas Pamulang Nomor 1 Tahun 2024</em>
  </p>
  <p>
    <a href="https://h45t4ck.github.io/pemro-web1-tugas-project-kel2-SiKAKKU-/">
      <img src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-0d9488?style=for-the-badge&logo=github" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  </p>
  <p>
    <a href="#-tentang-proyek">Tentang</a> •
    <a href="#-fitur-utama">Fitur Utama</a> •
    <a href="#-acuan-peraturan">Acuan Peraturan</a> •
    <a href="#-struktur-proyek">Struktur Proyek</a> •
    <a href="#-instalasi-lokal">Instalasi</a> •
    <a href="#-tim-pengembang">Tim Pengembang</a>
  </p>
</div>

---

## 📌 Tentang Proyek

**SiKAKKU (Simulasi KAK KU)** adalah aplikasi web statis interaktif untuk membantu mahasiswa Universitas Pamulang merencanakan dan menghitung tabungan poin **Kredit Aktivitas Kemahasiswaan (KAK)** secara mandiri. Aplikasi ini memudahkan pengecekan bobot kegiatan, identifikasi dokumen bukti wajib sebelum diunggah ke portal **SISPEMA**, serta pemantauan kelayakan syarat sidang tugas akhir.

> **Live Demo Aplikasi:** [https://h45t4ck.github.io/pemro-web1-tugas-project-kel2-SiKAKKU-/](https://h45t4ck.github.io/pemro-web1-tugas-project-kel2-SiKAKKU-/)

---

## ✨ Fitur Utama

| Modul / Fitur                            | Deskripsi Fungsional                                                                                                                                       |
| :--------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **📊 Dashboard Poin Real-Time**    | Menghitung otomatis total poin kotor, pengurangan kode etik, poin bersih, persentase *progress bar*, status kelayakan sidang akhir, dan predikat KAK.    |
| **🎯 Target Jenjang Otomatis**     | Menyesuaikan batas minimal poin secara dinamis sesuai jenjang studi (**S-1/D-IV**, **D-III**, **RPL**, atau **Beasiswa Full**).    |
| **📝 Dual Mode Input Kegiatan**    | Mendukung pemilihan kegiatan terstandar dari **Rubrik KAK 2024** (lengkap dengan pratinjau syarat berkas) maupun **Kegiatan Kustom (Manual)**. |
| **⚠️ Simulasi Pengurangan Etik** | Menghitung dampak pemotongan poin kumulatif untuk pelanggaran tata tertib kategori **Ringan**, **Sedang**, dan **Berat**.                |
| **🔍 Katalog Rubrik & Filter**     | Pencarian kata kunci instan serta filter kategori (*Tri Dharma*, *Internal Kampus*, dan *Ekstra Kampus*).                                            |
| **🔗 Navigasi Cepat Antar-Pasal**  | Ringkasan aturan (**Pasal 2, 3, 5, 6, 8, dan 9**) dengan tautan lompat (*anchor link*) langsung ke penjelasan detail tiap pasal.                   |
| **🖨️ Cetak & Simpan PDF (A4)**   | Tata letak cetak khusus (`@media print`) yang menyembunyikan navigasi dan menghasilkan lembar rekapitulasi formal siap simpan ke PDF.                    |
| **💾 Penyimpanan Lokal Otomatis**  | Menggunakan `window.localStorage` sehingga progres simulasi tetap tersimpan di browser perangkat pengguna tanpa memerlukan database eksternal.           |

---

## ⚖️ Acuan Peraturan

Seluruh logika perhitungan pada **SiKAKKU** mengacu pada **Peraturan Rektor Universitas Pamulang Nomor 1 Tahun 2024**:

### 1. Batas Minimal Poin Kumulatif (Pasal 5)

| Jenjang / Jalur Studi                        | Target Minimal | Masa Studi Normal |
| :------------------------------------------- | :------------: | :---------------: |
| **Sarjana (S-1) & Diploma IV**         |  `100 Poin`  |      4 Tahun      |
| **Diploma III (D-III)**                |  `75 Poin`  |      3 Tahun      |
| **Program RPL**                        |  `50 Poin`  |      2 Tahun      |
| **Penerima Beasiswa Full (APBN/APBD)** |  `150 Poin`  |      4 Tahun      |

### 2. Ketentuan Predikat TKAK (Pasal 8)

| Predikat              | Rentang Perolehan Poin Bersih |
| :-------------------- | :---------------------------: |
| **Unggul**      |        `≥ 200 Poin`        |
| **Sangat Baik** |      `100 – 199 Poin`      |
| **Baik**        |       `50 – 99 Poin`       |
| **Kurang**      |         `< 50 Poin`         |

### 3. Pengurangan Poin Pelanggaran Kode Etik (Pasal 6)

| Kategori Pelanggaran         | Pengurangan Poin |
| :--------------------------- | :--------------: |
| **Pelanggaran Ringan** |   `-10 Poin`   |
| **Pelanggaran Sedang** |   `-15 Poin`   |
| **Pelanggaran Berat**  |   `-20 Poin`   |

---

## 📁 Struktur Proyek

```text
SiKAKKU/
├── index.html           # Halaman Beranda & ringkasan aturan KAK
├── kalkulator.html      # Kalkulator simulasi poin & cetak PDF A4
├── rubrik.html          # Katalog rubrik penilaian & filter berkas
├── panduan.html         # Panduan penggunaan, ringkasan pasal, & glosarium
├── css/
│   └── style.css        # Stylesheet utama & aturan cetak (@media print)
├── js/
│   ├── data-kak.js      # Dataset rubrik KAK 2024, jenjang, & pelanggaran
│   └── app.js           # Logika kalkulator, filter, LocalStorage, & cetak
├── img/
│   └── logo-sikakku.png # Aset logo aplikasi SiKAKKU
└── README.md            # Dokumentasi repositori proyek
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
   - Buka langsung file `index.html` menggunakan peramban (*Google Chrome*, *Microsoft Edge*, *Firefox*, atau *Safari*), **atau**
   - Jalankan melalui ekstensi **Live Server** di Visual Studio Code.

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

- [Peraturan Rektor Universitas Pamulang Nomor 1 Tahun 2024 tentang Kredit Aktivitas Kemahasiswaan (PDF)](https://cms.unpam.ac.id/storage/assets/documents/O4SftkZ6ZrpAly89y3KRNAk4fuypMvNW8HKo5hiS.pdf)
- [Portal Sistem Informasi Pelayanan Mahasiswa (SISPEMA) Universitas Pamulang](https://sispema.unpam.ac.id)

---

<p align="center">
  <sub>© 2026 <strong>SiKAKKU (Simulasi KAK KU)</strong> — Kelompok 2 Teknik Informatika Universitas Pamulang</sub>
</p>
