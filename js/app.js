// =========================================================================
// LOGIKA UTAMA APLIKASI SiKAKKU (Simulasi KAK KU)
// =========================================================================

// Kunci penyimpanan LocalStorage
const STORAGE_KEY_KEGIATAN = "sikakku_daftar_kegiatan";
const STORAGE_KEY_PELANGGARAN = "sikakku_daftar_pelanggaran";
const STORAGE_KEY_PROFIL = "sikakku_profil_mahasiswa";

// State aplikasi
var daftarKegiatan = [];
var daftarPelanggaranAktif = [];
var profilMahasiswa = {
    nama: "",
    nim: "",
    jenjangId: ""
};

// Jalankan inisialisasi saat halaman selesai dimuat
window.onload = function () {
    muatDataDariStorage();

    // Cek apakah sedang berada di halaman Kalkulator
    if (document.getElementById("select-jenjang")) {
        inisialisasiHalamanKalkulator();
    }

    // Cek apakah sedang berada di halaman Rubrik
    if (document.getElementById("tbody-rubrik")) {
        filterRubrik();
    }
};

// =========================================================================
// 1. MANAJEMEN PENYIMPANAN (LOCALSTORAGE)
// =========================================================================
function muatDataDariStorage() {
    var dataKeg = localStorage.getItem(STORAGE_KEY_KEGIATAN);
    var dataPel = localStorage.getItem(STORAGE_KEY_PELANGGARAN);
    var dataProf = localStorage.getItem(STORAGE_KEY_PROFIL);

    if (dataKeg) {
        daftarKegiatan = JSON.parse(dataKeg);
    }
    if (dataPel) {
        daftarPelanggaranAktif = JSON.parse(dataPel);
    }
    if (dataProf) {
        profilMahasiswa = JSON.parse(dataProf);
    }
}

function simpanSemuaKeStorage() {
    localStorage.setItem(STORAGE_KEY_KEGIATAN, JSON.stringify(daftarKegiatan));
    localStorage.setItem(STORAGE_KEY_PELANGGARAN, JSON.stringify(daftarPelanggaranAktif));
    localStorage.setItem(STORAGE_KEY_PROFIL, JSON.stringify(profilMahasiswa));
}

// =========================================================================
// 2. INISIALISASI & PROFIL HALAMAN KALKULATOR
// =========================================================================
function inisialisasiHalamanKalkulator() {
    document.getElementById("input-nama").value = profilMahasiswa.nama;
    document.getElementById("input-nim").value = profilMahasiswa.nim;

    var selectJenjang = document.getElementById("select-jenjang");
    selectJenjang.innerHTML = '<option value="">-- Pilih Jenjang Studi / Jalur Mahasiswa --</option>';
    for (var i = 0; i < TARGET_JENJANG.length; i++) {
        var opt = document.createElement("option");
        opt.value = TARGET_JENJANG[i].id;
        opt.text = TARGET_JENJANG[i].label + " (Minimal " + TARGET_JENJANG[i].minPoin + " Poin)";
        if (TARGET_JENJANG[i].id === profilMahasiswa.jenjangId) {
            opt.selected = true;
        }
        selectJenjang.appendChild(opt);
    }

    var selectKategori = document.getElementById("select-kategori");
    selectKategori.innerHTML = '<option value="">-- Pilih Kategori Unsur Penilaian --</option>';
    var kategoriUnik = [];
    for (var j = 0; j < RUBRIK_KAK.length; j++) {
        if (kategoriUnik.indexOf(RUBRIK_KAK[j].kategori) === -1) {
            kategoriUnik.push(RUBRIK_KAK[j].kategori);
        }
    }
    for (var k = 0; k < kategoriUnik.length; k++) {
        var optKat = document.createElement("option");
        optKat.value = kategoriUnik[k];
        optKat.text = kategoriUnik[k];
        selectKategori.appendChild(optKat);
    }

    var selectPel = document.getElementById("select-pelanggaran");
    selectPel.innerHTML = '<option value="">-- Pilih Jenis Pelanggaran Kode Etik --</option>';
    for (var p = 0; p < DAFTAR_PELANGGARAN.length; p++) {
        var optPel = document.createElement("option");
        optPel.value = DAFTAR_PELANGGARAN[p].id;
        optPel.text = DAFTAR_PELANGGARAN[p].label + " (-" + DAFTAR_PELANGGARAN[p].pengurangan + " Poin)";
        selectPel.appendChild(optPel);
    }

    isiDropdownKegiatan();
    renderTabelKegiatan();
    renderDaftarPelanggaran();
    hitungDanPerbaruiDashboard();
}

function simpanProfil() {
    profilMahasiswa.nama = document.getElementById("input-nama").value;
    profilMahasiswa.nim = document.getElementById("input-nim").value;
    simpanSemuaKeStorage();
    perbaruiHeaderCetak();
}

function ubahJenjang() {
    profilMahasiswa.jenjangId = document.getElementById("select-jenjang").value;
    simpanSemuaKeStorage();
    hitungDanPerbaruiDashboard();
}

// =========================================================================
// 3. DROPDOWN BERTINGKAT & MODE INPUT KEGIATAN
// =========================================================================
function gantiModeInput() {
    var radios = document.getElementsByName("modeInput");
    var modeTerpilih = "rubrik";
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            modeTerpilih = radios[i].value;
            break;
        }
    }

    if (modeTerpilih === "rubrik") {
        document.getElementById("form-mode-rubrik").style.display = "block";
        document.getElementById("form-mode-kustom").style.display = "none";
    } else {
        document.getElementById("form-mode-rubrik").style.display = "none";
        document.getElementById("form-mode-kustom").style.display = "block";
    }
}

function isiDropdownKegiatan() {
    var kategoriTerpilih = document.getElementById("select-kategori").value;
    var selectKegiatan = document.getElementById("select-kegiatan");

    if (kategoriTerpilih === "") {
        selectKegiatan.innerHTML = '<option value="">-- Pilih Kategori Terlebih Dahulu --</option>';
        isiDropdownTingkatan();
        return;
    }

    selectKegiatan.innerHTML = '<option value="">-- Pilih Jenis Kegiatan --</option>';
    for (var i = 0; i < RUBRIK_KAK.length; i++) {
        if (RUBRIK_KAK[i].kategori === kategoriTerpilih) {
            var opt = document.createElement("option");
            opt.value = RUBRIK_KAK[i].id;
            opt.text = RUBRIK_KAK[i].kegiatan;
            selectKegiatan.appendChild(opt);
        }
    }

    isiDropdownTingkatan();
}

function isiDropdownTingkatan() {
    var kegiatanId = document.getElementById("select-kegiatan").value;
    var selectTingkatan = document.getElementById("select-tingkatan");

    if (kegiatanId === "") {
        selectTingkatan.innerHTML = '<option value="">-- Pilih Jenis Kegiatan Terlebih Dahulu --</option>';
        tampilkanPreviewRubrik();
        return;
    }

    selectTingkatan.innerHTML = '<option value="">-- Pilih Tingkat / Peran Kegiatan --</option>';
    var itemRubrik = cariRubrikById(kegiatanId);
    if (itemRubrik) {
        for (var i = 0; i < itemRubrik.tingkatan.length; i++) {
            var opt = document.createElement("option");
            opt.value = i;
            opt.text = itemRubrik.tingkatan[i].nama + " (" + itemRubrik.tingkatan[i].poin + " Poin)";
            selectTingkatan.appendChild(opt);
        }
    }

    tampilkanPreviewRubrik();
}

function tampilkanPreviewRubrik() {
    var kegiatanId = document.getElementById("select-kegiatan").value;
    var tingkatVal = document.getElementById("select-tingkatan").value;
    var itemRubrik = cariRubrikById(kegiatanId);

    var elPoin = document.getElementById("preview-poin");
    var elPeriode = document.getElementById("preview-periode");
    var ulDokumen = document.getElementById("preview-dokumen");

    if (!itemRubrik) {
        elPoin.innerHTML = "-";
        elPeriode.innerHTML = "-";
        ulDokumen.innerHTML = "<li>Pilih kategori, jenis kegiatan, dan tingkat untuk melihat syarat berkas SISPEMA.</li>";
        return;
    }

    elPeriode.innerHTML = itemRubrik.periode;
    ulDokumen.innerHTML = "";
    for (var i = 0; i < itemRubrik.dokumen.length; i++) {
        var li = document.createElement("li");
        li.innerHTML = itemRubrik.dokumen[i];
        ulDokumen.appendChild(li);
    }

    if (tingkatVal === "") {
        elPoin.innerHTML = "- (Pilih tingkat kegiatan)";
    } else {
        var indexTingkat = parseInt(tingkatVal);
        elPoin.innerHTML = itemRubrik.tingkatan[indexTingkat].poin;
    }
}

function cariRubrikById(id) {
    for (var i = 0; i < RUBRIK_KAK.length; i++) {
        if (RUBRIK_KAK[i].id === id) {
            return RUBRIK_KAK[i];
        }
    }
    return null;
}

// =========================================================================
// 4. TAMBAH, HAPUS, & RENDER DAFTAR KEGIATAN
// =========================================================================
function tambahKegiatan() {
    var radios = document.getElementsByName("modeInput");
    var mode = "rubrik";
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            mode = radios[i].value;
            break;
        }
    }

    if (mode === "rubrik") {
        var kategoriVal = document.getElementById("select-kategori").value;
        var kegiatanId = document.getElementById("select-kegiatan").value;
        var tingkatVal = document.getElementById("select-tingkatan").value;
        var keterangan = document.getElementById("input-keterangan-rubrik").value.trim();

        if (kategoriVal === "" || kegiatanId === "" || tingkatVal === "") {
            alert("Silakan pilih Kategori, Jenis Kegiatan, dan Tingkat/Peran terlebih dahulu!");
            return;
        }

        var itemRubrik = cariRubrikById(kegiatanId);
        var indexTingkat = parseInt(tingkatVal);
        var tingkatObj = itemRubrik.tingkatan[indexTingkat];

        var dataBaru = {
            kategori: itemRubrik.kategori,
            namaKegiatan: itemRubrik.kegiatan,
            keterangan: keterangan,
            tingkat: tingkatObj.nama,
            poin: parseInt(tingkatObj.poin),
            dokumen: itemRubrik.dokumen
        };

        daftarKegiatan.push(dataBaru);
        resetInputKegiatan();
    } else {
        var namaKustom = document.getElementById("input-kustom-nama").value.trim();
        var kategoriKustom = document.getElementById("input-kustom-kategori").value.trim();
        var poinKustom = parseInt(document.getElementById("input-kustom-poin").value);

        if (namaKustom === "" || isNaN(poinKustom) || poinKustom <= 0) {
            alert("Harap isi Nama Kegiatan dan Bobot Poin (angka lebih dari 0)!");
            return;
        }

        var dataKustomBaru = {
            kategori: kategoriKustom !== "" ? kategoriKustom : "Kegiatan Kustom",
            namaKegiatan: namaKustom,
            keterangan: "Input Manual",
            tingkat: "Kustom",
            poin: poinKustom,
            dokumen: ["Sertifikat / Surat Keterangan Kegiatan"]
        };

        daftarKegiatan.push(dataKustomBaru);
        resetInputKegiatan();
    }

    simpanSemuaKeStorage();
    renderTabelKegiatan();
    hitungDanPerbaruiDashboard();
}

function hapusKegiatan(index) {
    if (confirm("Hapus kegiatan ini dari daftar simulasi?")) {
        daftarKegiatan.splice(index, 1);
        simpanSemuaKeStorage();
        renderTabelKegiatan();
        hitungDanPerbaruiDashboard();
    }
}

function renderTabelKegiatan() {
    var tbody = document.getElementById("tbody-kegiatan");
    tbody.innerHTML = "";

    if (daftarKegiatan.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #64748b;">Belum ada kegiatan yang ditambahkan.</td></tr>';
        return;
    }

    for (var i = 0; i < daftarKegiatan.length; i++) {
        var item = daftarKegiatan[i];
        var ketTeks = item.keterangan !== "" ? "<br><small style='color:#0f766e;'>Ket: " + item.keterangan + "</small>" : "";

        var dokumenHtml = "<ul class='doc-list'>";
        for (var d = 0; d < item.dokumen.length; d++) {
            dokumenHtml += "<li>" + item.dokumen[d] + "</li>";
        }
        dokumenHtml += "</ul>";

        var row = "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            "<td>" + item.kategori + "</td>" +
            "<td><strong>" + item.namaKegiatan + "</strong>" + ketTeks + "</td>" +
            "<td>" + item.tingkat + "</td>" +
            "<td>" + dokumenHtml + "</td>" +
            "<td style='text-align: center;'><strong>+" + item.poin + "</strong></td>" +
            "<td class='no-print'><button type='button' class='btn btn-danger btn-sm' onclick='hapusKegiatan(" + i + ")'>Hapus</button></td>" +
            "</tr>";

        tbody.innerHTML += row;
    }
}

// =========================================================================
// 5. PENGURANGAN POIN PELANGGARAN (PASAL 6)
// =========================================================================
function tambahPelanggaran() {
    var pelId = document.getElementById("select-pelanggaran").value;
    var catatan = document.getElementById("input-catatan-pelanggaran").value.trim();

    if (pelId === "") {
        alert("Silakan pilih jenis pelanggaran kode etik terlebih dahulu!");
        return;
    }

    var objekPel = null;
    for (var i = 0; i < DAFTAR_PELANGGARAN.length; i++) {
        if (DAFTAR_PELANGGARAN[i].id === pelId) {
            objekPel = DAFTAR_PELANGGARAN[i];
            break;
        }
    }

    if (objekPel) {
        daftarPelanggaranAktif.push({
            label: objekPel.label,
            pengurangan: objekPel.pengurangan,
            catatan: catatan
        });
        resetInputPelanggaran();
        simpanSemuaKeStorage();
        renderDaftarPelanggaran();
        hitungDanPerbaruiDashboard();
    }
}

function hapusPelanggaran(index) {
    daftarPelanggaranAktif.splice(index, 1);
    simpanSemuaKeStorage();
    renderDaftarPelanggaran();
    hitungDanPerbaruiDashboard();
}

function renderDaftarPelanggaran() {
    var container = document.getElementById("list-pelanggaran-aktif");
    container.innerHTML = "";

    if (daftarPelanggaranAktif.length === 0) {
        container.innerHTML = '<p style="font-size: 0.88rem; color: #64748b;">Tidak ada pengurangan poin pelanggaran.</p>';
        return;
    }

    for (var i = 0; i < daftarPelanggaranAktif.length; i++) {
        var p = daftarPelanggaranAktif[i];
        var teksCatatan = p.catatan !== "" ? " (" + p.catatan + ")" : "";
        container.innerHTML +=
            "<div class='pelanggaran-item'>" +
            "<span><strong>" + p.label + "</strong>" + teksCatatan + " &mdash; <strong>-" + p.pengurangan + " Poin</strong></span>" +
            "<button type='button' class='btn btn-danger btn-sm' onclick='hapusPelanggaran(" + i + ")'>Hapus</button>" +
            "</div>";
    }
}

// =========================================================================
// 6. PERHITUNGAN TOTAL, TARGET JENJANG, PREDIKAT, & HEADER CETAK
// =========================================================================
function hitungDanPerbaruiDashboard() {
    var totalKotor = 0;
    for (var i = 0; i < daftarKegiatan.length; i++) {
        totalKotor += parseInt(daftarKegiatan[i].poin);
    }

    var totalKurang = 0;
    for (var j = 0; j < daftarPelanggaranAktif.length; j++) {
        totalKurang += parseInt(daftarPelanggaranAktif[j].pengurangan);
    }

    var totalBersih = totalKotor - totalKurang;

    var targetMin = 100;
    for (var k = 0; k < TARGET_JENJANG.length; k++) {
        if (TARGET_JENJANG[k].id === profilMahasiswa.jenjangId) {
            targetMin = TARGET_JENJANG[k].minPoin;
            break;
        }
    }

    document.getElementById("stat-poin-kotor").innerHTML = totalKotor;
    document.getElementById("stat-poin-kurang").innerHTML = totalKurang > 0 ? "-" + totalKurang : "0";
    document.getElementById("stat-poin-bersih").innerHTML = totalBersih;
    document.getElementById("stat-target-min").innerHTML = targetMin;

    var poinUntukPersen = totalBersih < 0 ? 0 : totalBersih;
    var persentase = Math.round((poinUntukPersen / targetMin) * 100);
    var lebarBar = persentase > 100 ? 100 : persentase;

    var progressFill = document.getElementById("progress-fill");
    progressFill.style.width = lebarBar + "%";
    document.getElementById("progress-text").innerHTML = totalBersih + " / " + targetMin + " Poin (" + persentase + "%)";

    var banner = document.getElementById("status-kelayakan");
    if (totalBersih >= targetMin) {
        progressFill.style.backgroundColor = "#059669";
        banner.className = "status-banner lulus";
        banner.innerHTML = "Status: MEMENUHI SYARAT MINIMAL (" + targetMin + " Poin) untuk pengajuan Sidang Tugas Akhir / Beasiswa / Seleksi Mawapres.";
    } else {
        var kekurangan = targetMin - totalBersih;
        progressFill.style.backgroundColor = "#0d9488";
        banner.className = "status-banner";
        banner.innerHTML = "Status: Belum memenuhi target minimal. Kamu masih membutuhkan " + kekurangan + " poin lagi.";
    }

    var predikatAktif = ATURAN_PREDIKAT[ATURAN_PREDIKAT.length - 1];
    for (var m = 0; m < ATURAN_PREDIKAT.length; m++) {
        if (totalBersih >= ATURAN_PREDIKAT[m].min && totalBersih <= ATURAN_PREDIKAT[m].max) {
            predikatAktif = ATURAN_PREDIKAT[m];
            break;
        }
    }

    var badgePredikat = document.getElementById("badge-predikat");
    badgePredikat.innerHTML = "Predikat: " + predikatAktif.nama;
    badgePredikat.style.backgroundColor = predikatAktif.warna;

    perbaruiHeaderCetak();
}

function perbaruiHeaderCetak() {
    var printNama = document.getElementById("print-nama");
    if (!printNama) return;

    var namaTampil = profilMahasiswa.nama.trim() !== "" ? profilMahasiswa.nama.trim() : "(Belum diisi)";
    var nimTampil = profilMahasiswa.nim.trim() !== "" ? profilMahasiswa.nim.trim() : "-";

    var labelJenjang = "Sarjana (S-1) / Diploma IV (Min. 100 Poin)";
    for (var i = 0; i < TARGET_JENJANG.length; i++) {
        if (TARGET_JENJANG[i].id === profilMahasiswa.jenjangId) {
            labelJenjang = TARGET_JENJANG[i].label + " (Min. " + TARGET_JENJANG[i].minPoin + " Poin)";
            break;
        }
    }

    var sekarang = new Date();
    var namaBulan = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    var tanggalTampil = sekarang.getDate() + " " + namaBulan[sekarang.getMonth()] + " " + sekarang.getFullYear();

    printNama.innerHTML = namaTampil;
    document.getElementById("print-nim").innerHTML = nimTampil;
    document.getElementById("print-jenjang").innerHTML = labelJenjang;
    document.getElementById("print-tanggal").innerHTML = tanggalTampil;

    var printPelBox = document.getElementById("print-pelanggaran-section");
    var printPelList = document.getElementById("print-pelanggaran-list");
    if (daftarPelanggaranAktif.length > 0) {
        printPelBox.style.display = "block";
        printPelList.innerHTML = "";
        for (var j = 0; j < daftarPelanggaranAktif.length; j++) {
            var p = daftarPelanggaranAktif[j];
            var ket = p.catatan !== "" ? " — " + p.catatan : "";
            printPelList.innerHTML += "<li><strong>" + p.label + "</strong> (-" + p.pengurangan + " Poin)" + ket + "</li>";
        }
    } else {
        printPelBox.style.display = "none";
        printPelList.innerHTML = "";
    }
}

// =========================================================================
// 7. CETAK REKAP, RESET INPUT PER BAGIAN, & RESET DATA SIMULASI
// =========================================================================
function cetakRekap() {
    if (daftarKegiatan.length === 0) {
        alert("Daftar kegiatan masih kosong. Tambahkan minimal satu kegiatan sebelum mencetak rekap.");
        return;
    }
    perbaruiHeaderCetak();
    window.print();
}

// Reset khusus input Bagian 1 (Profil & Jenjang)
function resetProfil() {
    profilMahasiswa = {
        nama: "",
        nim: "",
        jenjangId: ""
    };

    document.getElementById("input-nama").value = "";
    document.getElementById("input-nim").value = "";
    document.getElementById("select-jenjang").value = "";

    simpanSemuaKeStorage();
    hitungDanPerbaruiDashboard();
}

// Reset khusus input Bagian 2 (Tambah Aktivitas Kemahasiswaan)
function resetInputKegiatan() {
    document.getElementById("select-kategori").value = "";
    document.getElementById("input-keterangan-rubrik").value = "";
    isiDropdownKegiatan();

    document.getElementById("input-kustom-nama").value = "";
    document.getElementById("input-kustom-kategori").value = "";
    document.getElementById("input-kustom-poin").value = "";
}

// Reset khusus input Bagian 3 (Simulasi Pengurangan Poin)
function resetInputPelanggaran() {
    document.getElementById("select-pelanggaran").value = "";
    document.getElementById("input-catatan-pelanggaran").value = "";
}

// Reset khusus Data Tabel Kegiatan & Daftar Pelanggaran Aktif
function resetDataSimulasi() {
    if (confirm("Hapus seluruh daftar kegiatan dan pengurangan poin dari tabel simulasi? (Data profil Nama & NIM tetap tersimpan)")) {
        daftarKegiatan = [];
        daftarPelanggaranAktif = [];
        simpanSemuaKeStorage();
        renderTabelKegiatan();
        renderDaftarPelanggaran();
        hitungDanPerbaruiDashboard();
        alert("Data simulasi kegiatan dan pelanggaran berhasil direset.");
    }
}

function resetSemuaData() {
    resetDataSimulasi();
}

// =========================================================================
// 8. HALAMAN KATALOG RUBRIK & PENCARIAN (rubrik.html)
// =========================================================================
function filterRubrik() {
    var kataKunci = document.getElementById("search-rubrik").value.toLowerCase();
    var filterKategori = document.getElementById("filter-kategori-rubrik").value;
    var tbody = document.getElementById("tbody-rubrik");
    tbody.innerHTML = "";

    var jumlahTampil = 0;

    for (var i = 0; i < RUBRIK_KAK.length; i++) {
        var item = RUBRIK_KAK[i];

        var cocokKategori = (filterKategori === "SEMUA" || item.kategori === filterKategori);
        var teksGabungan = (item.kegiatan + " " + item.dokumen.join(" ")).toLowerCase();
        var cocokKataKunci = (teksGabungan.indexOf(kataKunci) !== -1);

        if (cocokKategori && cocokKataKunci) {
            jumlahTampil++;

            var tingkatHtml = "<ul class='doc-list'>";
            for (var t = 0; t < item.tingkatan.length; t++) {
                tingkatHtml += "<li>" + item.tingkatan[t].nama + ": <strong>" + item.tingkatan[t].poin + " Poin</strong></li>";
            }
            tingkatHtml += "</ul>";

            var docHtml = "<ul class='doc-list'>";
            for (var d = 0; d < item.dokumen.length; d++) {
                docHtml += "<li>" + item.dokumen[d] + "</li>";
            }
            docHtml += "</ul>";

            var row = "<tr>" +
                "<td>" + jumlahTampil + "</td>" +
                "<td>" + item.kategori + "</td>" +
                "<td><strong>" + item.kegiatan + "</strong></td>" +
                "<td>" + tingkatHtml + "</td>" +
                "<td>" + item.periode + "</td>" +
                "<td>" + docHtml + "</td>" +
                "</tr>";

            tbody.innerHTML += row;
        }
    }

    document.getElementById("jumlah-rubrik-tampil").innerHTML = jumlahTampil + " Kegiatan";

    if (jumlahTampil === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #64748b;">Tidak ada kegiatan yang cocok dengan kata kunci pencarian.</td></tr>';
    }
}