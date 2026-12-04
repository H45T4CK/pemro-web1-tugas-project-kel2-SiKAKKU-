// =========================================================================
// DATABASE ATURAN & RUBRIK KAK - SiKAKKU
// Acuan: Peraturan Rektor No. 1 Tahun 2024 tentang KAK
// =========================================================================

// 1. Nilai Kumulatif Minimal per Jenjang (Pasal 5)
const TARGET_JENJANG = [
    { id: "s1_d4", label: "Sarjana (S-1) & Diploma IV (D-IV)", minPoin: 100, durasi: "4 Tahun" },
    { id: "d3", label: "Diploma III (D-III)", minPoin: 75, durasi: "3 Tahun" },
    { id: "rpl", label: "Program RPL (Rekognisi Pembelajaran Lampau)", minPoin: 50, durasi: "2 Tahun" },
    { id: "beasiswa", label: "Mahasiswa Penerima Beasiswa Full (APBN/APBD)", minPoin: 150, durasi: "4 Tahun" }
];

// 2. Pengurangan Nilai Kumulatif Akibat Pelanggaran Kode Etik (Pasal 6)
const DAFTAR_PELANGGARAN = [
    { id: "ringan", label: "Pelanggaran Ringan", pengurangan: 10 },
    { id: "sedang", label: "Pelanggaran Sedang", pengurangan: 15 },
    { id: "berat", label: "Pelanggaran Berat", pengurangan: 20 }
];

// 3. Ketentuan Pemberian Predikat Kualitatif (Pasal 8)
const ATURAN_PREDIKAT = [
    { nama: "Unggul", min: 200, max: Infinity, warna: "#059669", keterangan: "Perolehan 200 poin atau lebih" },
    { nama: "Sangat Baik", min: 100, max: 199, warna: "#2563eb", keterangan: "Perolehan 100 – 199 poin" },
    { nama: "Baik", min: 50, max: 99, warna: "#d97706", keterangan: "Perolehan 50 – 99 poin" },
    { nama: "Kurang", min: -Infinity, max: 49, warna: "#dc2626", keterangan: "Perolehan kurang dari 50 poin" }
];

// 4. Tabel Penilaian Kegiatan KAK (Pasal 9)
const RUBRIK_KAK = [
    // =====================================================================
    // KATEGORI 1: TRI DHARMA PERGURUAN TINGGI
    // =====================================================================
    {
        id: "td-a",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Pemakalah dalam Pertemuan Ilmiah",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Internasional", poin: 25 },
            { nama: "Nasional", poin: 20 },
            { nama: "Regional / Daerah", poin: 15 },
            { nama: "Internal Kampus", poin: 10 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "Surat Tugas", "Surat Undangan", "URL Kegiatan / Link OJS", "Makalah / Artikel / Laporan"]
    },
    {
        id: "td-b",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Publikasi Ilmiah dalam Jurnal",
        periode: "Tiap Jurnal",
        tingkatan: [
            { nama: "Jurnal Internasional", poin: 25 },
            { nama: "Jurnal Terakreditasi Nasional", poin: 20 },
            { nama: "Jurnal Belum Terakreditasi", poin: 15 },
            { nama: "Jurnal Internal Kampus", poin: 10 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "Surat Tugas", "Surat Undangan", "URL Link OJS / Publikasi", "Naskah Jurnal / Artikel"]
    },
    {
        id: "td-c",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Menulis Artikel di Media Massa",
        periode: "Tiap Tulisan",
        tingkatan: [
            { nama: "Internasional", poin: 15 },
            { nama: "Nasional", poin: 10 },
            { nama: "Regional / Daerah", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Naskah Artikel", "URL Publikasi Media"]
    },
    {
        id: "td-d",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Peserta Pertemuan Ilmiah / Minat Bakat (Workshop / Seminar)",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Internasional", poin: 7 },
            { nama: "Nasional", poin: 5 },
            { nama: "Regional / Daerah", poin: 2 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "Surat Tugas / Undangan", "URL Kegiatan", "Laporan Kegiatan"]
    },
    {
        id: "td-e",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Kegiatan Kepedulian Sosial / Pengabdian Masyarakat",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Internasional", poin: 25 },
            { nama: "Nasional", poin: 20 },
            { nama: "Regional / Daerah", poin: 10 },
            { nama: "Internal Kampus", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "Surat Tugas", "Surat Undangan", "URL Kegiatan", "Laporan Pengabdian"]
    },
    {
        id: "td-f",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Kompetisi Bidang Ilmiah / Minat Bakat",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Prestasi Internasional (Juara I, II, III)", poin: 30 },
            { nama: "Prestasi Nasional (Juara I, II, III)", poin: 25 },
            { nama: "Peserta Kejuaraan Internasional", poin: 10 },
            { nama: "Peserta Kejuaraan Nasional", poin: 5 },
            { nama: "Prestasi Internal Kampus (Juara I, II, III)", poin: 5 },
            { nama: "Peserta Internal Kampus", poin: 1 }
        ],
        dokumen: ["Dokumentasi Kegiatan", "Link Publikasi / Pemberitaan", "Sertifikat Penghargaan", "Surat Tugas Delegasi", "Surat Undangan / Flyer"]
    },
    {
        id: "td-g",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Asisten Praktikum / Laboratorium / Mentor",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Koordinator Asisten", poin: 15 },
            { nama: "Asisten Praktikum / Lab", poin: 10 },
            { nama: "Study Group / Research Group", poin: 7 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "SK / Surat Tugas / Undangan", "URL Penyelenggara"]
    },
    {
        id: "td-h",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Ikut Serta dalam Pameran",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Internasional", poin: 20 },
            { nama: "Nasional", poin: 15 },
            { nama: "Regional / Daerah", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "SK / Surat Tugas / Undangan", "URL Penyelenggara"]
    },
    {
        id: "td-i",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Proyek Riset",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Proyek Riset Tingkat Universitas", poin: 20 },
            { nama: "Proyek Riset Tingkat Fakultas", poin: 15 },
            { nama: "Proyek Riset Tingkat Lembaga", poin: 10 },
            { nama: "Proyek Riset Tingkat Program Studi", poin: 7 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "Surat Tugas", "URL Publikasi", "Laporan Riset"]
    },
    {
        id: "td-j",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Mahasiswa Bekerja / Wirausaha",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Pegawai Tetap Perusahaan", poin: 15 },
            { nama: "Wirausaha / Entrepreneur", poin: 15 },
            { nama: "Part Time (Jam/Minggu)", poin: 7 }
        ],
        dokumen: ["Surat Keterangan Pegawai / Surat Izin Usaha (Kecamatan)", "Scan ID Card"]
    },
    {
        id: "td-k",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Pendaftaran Paten",
        periode: "Tiap Tahun",
        tingkatan: [
            { nama: "Tingkat Nasional", poin: 100 }
        ],
        dokumen: ["Foto Produk", "Naskah Spesifikasi Produk", "Bukti Pendaftaran / Sertifikat Paten"]
    },
    {
        id: "td-l",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Hak Cipta Buku Ber-ISBN",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Buku Asli Ber-ISBN (Diserahkan ke LKA)", poin: 30 }
        ],
        dokumen: ["Foto Buku", "Naskah Buku Ber-ISBN"]
    },
    {
        id: "td-m",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Karya Cipta Lagu Dipublikasikan / Diakui",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Lokal / Wilayah / Nasional", poin: 30 }
        ],
        dokumen: ["Naskah Lagu", "Link Publikasi", "Video Rekaman Lagu"]
    },
    {
        id: "td-n",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Karya Cipta Seni Tari Dipentaskan / Didokumentasikan",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Lokal / Wilayah / Nasional", poin: 30 }
        ],
        dokumen: ["Naskah Tari", "Link Publikasi", "Video Rekaman Tari"]
    },
    {
        id: "td-o",
        kategori: "Tri Dharma Perguruan Tinggi",
        kegiatan: "Hak Kekayaan Intelektual (HKI)",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Tingkat Nasional", poin: 20 }
        ],
        dokumen: ["Sertifikat HKI", "Naskah / Karya yang di-HKI-kan"]
    },

    // =====================================================================
    // KATEGORI 2: ORGANISASI & KEGIATAN KEMAHASISWAAN INTERNAL KAMPUS
    // =====================================================================
    {
        id: "in-a",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Pengurus Organisasi Kemahasiswaan (HIMA / UKM)",
        periode: "Tiap Tahun",
        tingkatan: [
            { nama: "Ketua / Wakil Ketua", poin: 15 },
            { nama: "Sekretaris / Bendahara / Kabid / Steering Committee", poin: 10 },
            { nama: "Anggota", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan Pengukuhan", "SK Pengukuhan"]
    },
    {
        id: "in-b",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Panitia Kegiatan Tingkat Universitas",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Ketua / Wakil Ketua", poin: 10 },
            { nama: "Sekretaris / Bendahara / Kabid / Steering Committee", poin: 7 },
            { nama: "Anggota", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Sertifikat Panitia", "Surat Undangan"]
    },
    {
        id: "in-c",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Panitia Kegiatan Tingkat Nasional",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Ketua / Wakil Ketua", poin: 15 },
            { nama: "Sekretaris / Bendahara / Kabid / Steering Committee", poin: 10 },
            { nama: "Anggota", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Sertifikat Panitia", "Surat Undangan"]
    },
    {
        id: "in-d",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Panitia Kegiatan Tingkat Internasional",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Ketua / Wakil Ketua", poin: 20 },
            { nama: "Sekretaris / Bendahara / Kabid / Steering Committee", poin: 15 },
            { nama: "Anggota", poin: 10 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Sertifikat Panitia", "Surat Undangan"]
    },
    {
        id: "in-e",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Peserta Pelatihan Kepemimpinan",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "LKMM (Pra-Dasar / Dasar / Menengah / Lanjutan)", poin: 25 },
            { nama: "LDKO", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Sertifikat", "Surat Undangan"]
    },
    {
        id: "in-f",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Peserta PKKMB",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "PKKMB Tingkat Universitas", poin: 10 },
            { nama: "PKKMB Tingkat Program Studi", poin: 7 }
        ],
        dokumen: ["URL Penyelenggara", "Sertifikat PKKMB"]
    },
    {
        id: "in-g",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Promosi Kampus",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Kegiatan Promosi", poin: 7 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Sertifikat"]
    },
    {
        id: "in-h",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Upacara Bendera",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Petugas Upacara", poin: 4 },
            { nama: "Peserta Upacara", poin: 2 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara"]
    },
    {
        id: "in-i",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Magang Internal Kampus",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Pengembang Sistem", poin: 20 },
            { nama: "Tim Magang", poin: 15 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Laporan Hasil Kegiatan"]
    },
    {
        id: "in-j",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Pengusulan Proposal Kompetisi Kemdikbudristek",
        periode: "Tiap Tahun",
        tingkatan: [
            { nama: "Sebagai Ketua", poin: 10 },
            { nama: "Sebagai Anggota", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Sertifikat", "Surat Tugas", "Surat Undangan", "URL Publikasi", "Proposal / Laporan"]
    },
    {
        id: "in-k",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Tim Operator Tracer Study",
        periode: "Tiap Tahun",
        tingkatan: [
            { nama: "Sebagai Ketua", poin: 10 },
            { nama: "Sebagai Anggota", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Laporan Hasil Kegiatan"]
    },
    {
        id: "in-l",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Panitia Penyelenggara Kejuaraan Tingkat Nasional",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Sebagai Ketua", poin: 15 },
            { nama: "Sebagai Anggota", poin: 10 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Sertifikat Panitia", "Surat Undangan"]
    },
    {
        id: "in-m",
        kategori: "Organisasi & Kegiatan Internal Kampus",
        kegiatan: "Juri / Pelatih",
        periode: "Tiap Kegiatan",
        tingkatan: [
            { nama: "Regional / Nasional / Internasional", poin: 15 }
        ],
        dokumen: ["Foto Kegiatan", "Surat Tugas Kegiatan", "URL Penyelenggara", "Sertifikat Juri / Pelatih"]
    },

    // =====================================================================
    // KATEGORI 3: ORGANISASI EKSTRA KAMPUS
    // =====================================================================
    {
        id: "ek-a",
        kategori: "Organisasi Ekstra Kampus",
        kegiatan: "Organisasi Tingkat Internasional",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Ketua / Sekretaris / Bendahara / Kabid", poin: 25 },
            { nama: "Anggota Biasa", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "SK Penetapan", "URL Penyelenggara"]
    },
    {
        id: "ek-b",
        kategori: "Organisasi Ekstra Kampus",
        kegiatan: "Organisasi Tingkat Nasional / Provinsi",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Ketua / Sekretaris / Bendahara / Kabid", poin: 20 },
            { nama: "Anggota Biasa", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "SK Penetapan", "URL Penyelenggara"]
    },
    {
        id: "ek-c",
        kategori: "Organisasi Ekstra Kampus",
        kegiatan: "Organisasi Tingkat Kabupaten / Kecamatan",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Ketua / Sekretaris / Bendahara / Kabid", poin: 15 },
            { nama: "Anggota Biasa", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "SK Penetapan", "URL Penyelenggara"]
    },
    {
        id: "ek-d",
        kategori: "Organisasi Ekstra Kampus",
        kegiatan: "Organisasi Tingkat RT / RW",
        periode: "Tiap Semester",
        tingkatan: [
            { nama: "Ketua / Sekretaris / Bendahara / Kabid", poin: 10 },
            { nama: "Anggota Biasa", poin: 5 }
        ],
        dokumen: ["Foto Kegiatan", "SK Penetapan", "URL Penyelenggara"]
    }
];