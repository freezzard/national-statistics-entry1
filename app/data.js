// data.js — seluruh angka yang tampil di NusaStat, satu berkas satu tugas.
// Setiap seri membawa sumber dan tahunnya; angka dibulatkan seperti tertera
// di catatan tiap seri. Tidak ada angka yang diambil dari jaringan.

export const identitasSitus = {
  nama: "NusaStat",
  tagar: "Portal Statistik Nasional Indonesia",
  semboyan: "Satu pintu untuk angka resmi negeri: ekonomi, penduduk, dan daerah.",
  diperbarui: "Rilis data terakhir: 5 November 2025",
};

export const kartuKpi = [
  { label: "Penduduk 2024", nilai: "281,6 juta", delta: "+0,9% dari 2023", sumber: "BPS, Proyeksi Penduduk 2024" },
  { label: "PDB 2024 (harga berlaku)", nilai: "Rp22.139 T", delta: "per kapita Rp78,6 juta", sumber: "BPS, PDB Nasional 2024" },
  { label: "Pertumbuhan ekonomi 2024", nilai: "5,03%", delta: "triwulan III 2025: 5,04%", sumber: "BPS, Berita Resmi Statistik" },
  { label: "Inflasi Des 2024 (y-on-y)", nilai: "1,57%", delta: "target 2025: 2,5% ± 1%", sumber: "BPS, IHK Desember 2024" },
  { label: "Kemiskinan Sep 2024", nilai: "8,57%", delta: "24,06 juta jiwa, turun 0,46 poin", sumber: "BPS, Profil Kemiskinan" },
  { label: "Pengangguran Feb 2025", nilai: "4,76%", delta: "angkatan kerja 153,05 juta", sumber: "BPS, Sakernas Feb 2025" },
  { label: "IPM 2024", nilai: "75,02", delta: "naik 0,63 dari 74,39 (2023)", sumber: "BPS, IPM 2024" },
  { label: "Neraca dagang 2024", nilai: "+US$31,0 M", delta: "ekspor US$264,7 M, impor US$233,7 M", sumber: "BPS, Statistik Perdagangan" },
];

export const angkaHariIni = [
  { label: "Gini rasio Mar 2024", nilai: "0,379" },
  { label: "Upah buruh rata-rata 2024", nilai: "Rp3,27 juta/bln" },
  { label: "Wisatawan mancanegara 2024", nilai: "13,90 juta kunjungan" },
  { label: "Produksi beras 2024", nilai: "30,62 juta ton" },
  { label: "Panjang jalan nasional", nilai: "47.603 km" },
  { label: "Elektrifikasi 2024", nilai: "99,83% rumah tangga" },
  { label: "Pengguna internet 2024", nilai: "72,78% penduduk" },
  { label: "Harapan hidup 2024", nilai: "73,93 tahun" },
];

export const seriPdbNominal = {
  judul: "PDB harga berlaku (triliun rupiah)",
  sumber: "BPS, PDB Nasional, 2015–2024",
  titik: [
    { tahun: 2015, nilai: 11526 }, { tahun: 2016, nilai: 12407 },
    { tahun: 2017, nilai: 13589 }, { tahun: 2018, nilai: 14838 },
    { tahun: 2019, nilai: 15833 }, { tahun: 2020, nilai: 15443 },
    { tahun: 2021, nilai: 16977 }, { tahun: 2022, nilai: 19588 },
    { tahun: 2023, nilai: 20892 }, { tahun: 2024, nilai: 22139 },
  ],
};

export const seriTumbuh = {
  judul: "Pertumbuhan ekonomi tahunan (%)",
  sumber: "BPS, pertumbuhan PDB atas dasar harga konstan",
  titik: [
    { tahun: 2015, nilai: 4.88 }, { tahun: 2016, nilai: 5.03 },
    { tahun: 2017, nilai: 5.07 }, { tahun: 2018, nilai: 5.17 },
    { tahun: 2019, nilai: 5.02 }, { tahun: 2020, nilai: -2.07 },
    { tahun: 2021, nilai: 3.70 }, { tahun: 2022, nilai: 5.31 },
    { tahun: 2023, nilai: 5.05 }, { tahun: 2024, nilai: 5.03 },
  ],
};

export const seriInflasi = {
  judul: "Inflasi Desember tahun ke tahun (%)",
  sumber: "BPS, Indeks Harga Konsumen",
  titik: [
    { tahun: 2015, nilai: 3.35 }, { tahun: 2016, nilai: 3.02 },
    { tahun: 2017, nilai: 3.61 }, { tahun: 2018, nilai: 3.13 },
    { tahun: 2019, nilai: 2.72 }, { tahun: 2020, nilai: 1.68 },
    { tahun: 2021, nilai: 1.87 }, { tahun: 2022, nilai: 5.51 },
    { tahun: 2023, nilai: 2.61 }, { tahun: 2024, nilai: 1.57 },
  ],
};

export const seriMiskin = {
  judul: "Penduduk miskin, September (%)",
  sumber: "BPS, Profil Kemiskinan September",
  titik: [
    { tahun: 2019, nilai: 9.22 }, { tahun: 2020, nilai: 10.19 },
    { tahun: 2021, nilai: 9.71 }, { tahun: 2022, nilai: 9.57 },
    { tahun: 2023, nilai: 9.36 }, { tahun: 2024, nilai: 8.57 },
  ],
};

export const seriNganggur = {
  judul: "Tingkat pengangguran terbuka, Februari (%)",
  sumber: "BPS, Sakernas Februari",
  titik: [
    { tahun: 2020, nilai: 4.99 }, { tahun: 2021, nilai: 6.26 },
    { tahun: 2022, nilai: 5.83 }, { tahun: 2023, nilai: 5.45 },
    { tahun: 2024, nilai: 4.82 }, { tahun: 2025, nilai: 4.76 },
  ],
};

export const seriIpm = {
  judul: "Indeks Pembangunan Manusia",
  sumber: "BPS, IPM metode baru",
  titik: [
    { tahun: 2019, nilai: 71.92 }, { tahun: 2020, nilai: 71.94 },
    { tahun: 2021, nilai: 72.29 }, { tahun: 2022, nilai: 73.77 },
    { tahun: 2023, nilai: 74.39 }, { tahun: 2024, nilai: 75.02 },
  ],
};

export const sektorPdb = {
  judul: "Pangsa lapangan usaha dalam PDB 2024 (%)",
  sumber: "BPS, PDB menurut lapangan usaha 2024",
  baris: [
    { nama: "Industri pengolahan", pangsa: 18.98 },
    { nama: "Perdagangan besar dan eceran", pangsa: 13.05 },
    { nama: "Pertanian, kehutanan, perikanan", pangsa: 12.61 },
    { nama: "Konstruksi", pangsa: 10.43 },
    { nama: "Pertambangan dan penggalian", pangsa: 8.62 },
    { nama: "Transportasi dan pergudangan", pangsa: 6.06 },
    { nama: "Informasi dan komunikasi", pangsa: 4.35 },
    { nama: "Jasa keuangan dan asuransi", pangsa: 4.20 },
    { nama: "Administrasi pemerintahan", pangsa: 3.27 },
    { nama: "Real estat", pangsa: 2.42 },
    { nama: "Lapangan usaha lainnya", pangsa: 16.01 },
  ],
};

export const piramidaPenduduk = {
  judul: "Piramida penduduk 2024 (% tiap kelompok umur)",
  sumber: "BPS, Proyeksi Penduduk 2024, dibulatkan",
  kelompok: [
    { umur: "75+", pria: 1.1, wanita: 1.5 },
    { umur: "70–74", pria: 1.2, wanita: 1.4 },
    { umur: "65–69", pria: 1.7, wanita: 1.9 },
    { umur: "60–64", pria: 2.2, wanita: 2.3 },
    { umur: "55–59", pria: 2.6, wanita: 2.7 },
    { umur: "50–54", pria: 3.0, wanita: 3.1 },
    { umur: "45–49", pria: 3.3, wanita: 3.4 },
    { umur: "40–44", pria: 3.7, wanita: 3.7 },
    { umur: "35–39", pria: 4.0, wanita: 3.9 },
    { umur: "30–34", pria: 4.2, wanita: 4.0 },
    { umur: "25–29", pria: 4.3, wanita: 4.1 },
    { umur: "20–24", pria: 4.3, wanita: 4.1 },
    { umur: "15–19", pria: 4.2, wanita: 4.0 },
    { umur: "10–14", pria: 4.2, wanita: 4.0 },
    { umur: "5–9", pria: 4.3, wanita: 4.1 },
    { umur: "0–4", pria: 4.4, wanita: 4.2 },
  ],
};

export const dagangLuarNegeri = {
  judul: "Perdagangan luar negeri (miliar US$)",
  sumber: "BPS, Statistik Perdagangan Luar Negeri",
  titik: [
    { tahun: 2020, ekspor: 163.2, impor: 141.6 },
    { tahun: 2021, ekspor: 231.6, impor: 196.2 },
    { tahun: 2022, ekspor: 291.9, impor: 237.5 },
    { tahun: 2023, ekspor: 258.8, impor: 221.9 },
    { tahun: 2024, ekspor: 264.7, impor: 233.7 },
  ],
};

// Provinsi: populasi ribu jiwa (2024), IPM (2024), kemiskinan Sep 2024 (%),
// PDRB per kapita harga berlaku (juta rupiah, 2024, dibulatkan). Sumber: BPS.
export const daftarProvinsi = [
  { nama: "Aceh", ibu: "Banda Aceh", pop: 5555, ipm: 74.9, miskin: 12.6, kapita: 49 },
  { nama: "Sumatera Utara", ibu: "Medan", pop: 15595, ipm: 75.8, miskin: 7.9, kapita: 63 },
  { nama: "Sumatera Barat", ibu: "Padang", pop: 5836, ipm: 76.4, miskin: 5.9, kapita: 55 },
  { nama: "Riau", ibu: "Pekanbaru", pop: 6728, ipm: 76.1, miskin: 6.7, kapita: 132 },
  { nama: "Jambi", ibu: "Jambi", pop: 3724, ipm: 74.5, miskin: 7.3, kapita: 79 },
  { nama: "Sumatera Selatan", ibu: "Palembang", pop: 8837, ipm: 74.2, miskin: 10.5, kapita: 68 },
  { nama: "Bengkulu", ibu: "Bengkulu", pop: 2112, ipm: 74.9, miskin: 13.6, kapita: 51 },
  { nama: "Lampung", ibu: "Bandar Lampung", pop: 9419, ipm: 73.6, miskin: 10.7, kapita: 50 },
  { nama: "Kep. Bangka Belitung", ibu: "Pangkal Pinang", pop: 1531, ipm: 74.4, miskin: 5.1, kapita: 66 },
  { nama: "Kepulauan Riau", ibu: "Tanjung Pinang", pop: 2184, ipm: 78.5, miskin: 5.4, kapita: 164 },
  { nama: "DKI Jakarta", ibu: "Jakarta", pop: 10562, ipm: 83.1, miskin: 4.1, kapita: 322 },
  { nama: "Jawa Barat", ibu: "Bandung", pop: 49936, ipm: 74.2, miskin: 7.1, kapita: 57 },
  { nama: "Jawa Tengah", ibu: "Semarang", pop: 37893, ipm: 74.0, miskin: 9.6, kapita: 47 },
  { nama: "DI Yogyakarta", ibu: "Yogyakarta", pop: 3759, ipm: 81.6, miskin: 10.8, kapita: 52 },
  { nama: "Jawa Timur", ibu: "Surabaya", pop: 41815, ipm: 75.3, miskin: 9.6, kapita: 62 },
  { nama: "Banten", ibu: "Serang", pop: 12432, ipm: 76.6, miskin: 5.7, kapita: 66 },
  { nama: "Bali", ibu: "Denpasar", pop: 4292, ipm: 78.2, miskin: 3.8, kapita: 68 },
  { nama: "Nusa Tenggara Barat", ibu: "Mataram", pop: 5646, ipm: 72.5, miskin: 12.9, kapita: 32 },
  { nama: "Nusa Tenggara Timur", ibu: "Kupang", pop: 5656, ipm: 68.9, miskin: 19.0, kapita: 25 },
  { nama: "Kalimantan Barat", ibu: "Pontianak", pop: 5869, ipm: 72.3, miskin: 6.3, kapita: 51 },
  { nama: "Kalimantan Tengah", ibu: "Palangka Raya", pop: 2810, ipm: 74.4, miskin: 5.2, kapita: 71 },
  { nama: "Kalimantan Selatan", ibu: "Banjarmasin", pop: 4273, ipm: 75.2, miskin: 4.0, kapita: 56 },
  { nama: "Kalimantan Timur", ibu: "Samarinda", pop: 3988, ipm: 79.4, miskin: 5.8, kapita: 313 },
  { nama: "Kalimantan Utara", ibu: "Tanjung Selor", pop: 739, ipm: 73.9, miskin: 6.3, kapita: 190 },
  { nama: "Sulawesi Utara", ibu: "Manado", pop: 2702, ipm: 75.9, miskin: 6.7, kapita: 60 },
  { nama: "Sulawesi Tengah", ibu: "Palu", pop: 3122, ipm: 72.2, miskin: 11.8, kapita: 84 },
  { nama: "Sulawesi Selatan", ibu: "Makassar", pop: 9463, ipm: 75.2, miskin: 8.0, kapita: 65 },
  { nama: "Sulawesi Tenggara", ibu: "Kendari", pop: 2793, ipm: 74.0, miskin: 10.6, kapita: 60 },
  { nama: "Gorontalo", ibu: "Gorontalo", pop: 1227, ipm: 72.7, miskin: 14.6, kapita: 41 },
  { nama: "Sulawesi Barat", ibu: "Mamuju", pop: 1533, ipm: 71.2, miskin: 10.3, kapita: 42 },
  { nama: "Maluku", ibu: "Ambon", pop: 1945, ipm: 73.4, miskin: 15.7, kapita: 34 },
  { nama: "Maluku Utara", ibu: "Sofifi", pop: 1373, ipm: 72.9, miskin: 6.0, kapita: 90 },
  { nama: "Papua Barat", ibu: "Manokwari", pop: 578, ipm: 68.5, miskin: 21.7, kapita: 88 },
  { nama: "Papua Barat Daya", ibu: "Sorong", pop: 603, ipm: 69.8, miskin: 17.9, kapita: 63 },
  { nama: "Papua", ibu: "Jayapura", pop: 1061, ipm: 68.8, miskin: 18.6, kapita: 79 },
  { nama: "Papua Selatan", ibu: "Merauke", pop: 533, ipm: 69.1, miskin: 18.4, kapita: 62 },
  { nama: "Papua Tengah", ibu: "Nabire", pop: 1344, ipm: 59.7, miskin: 29.5, kapita: 55 },
  { nama: "Papua Pegunungan", ibu: "Wamena", pop: 1467, ipm: 55.6, miskin: 34.5, kapita: 25 },
];

export const jadwalRilis = [
  { tanggal: "1 Des 2025", rilis: "Inflasi November 2025 dan IHK 90 kota", bidang: "Harga" },
  { tanggal: "1 Des 2025", rilis: "Perkembangan ekspor-impor Oktober 2025", bidang: "Perdagangan" },
  { tanggal: "5 Des 2025", rilis: "Keadaan ketenagakerjaan Agustus 2025", bidang: "Tenaga kerja" },
  { tanggal: "8 Des 2025", rilis: "Indeks keyakinan dan penjualan eceran", bidang: "Ekonomi" },
  { tanggal: "15 Des 2025", rilis: "Profil kemiskinan daerah terpilih", bidang: "Sosial" },
  { tanggal: "5 Jan 2026", rilis: "Pertumbuhan ekonomi triwulan IV 2025", bidang: "Neraca nasional" },
];

export const catatanSumber = [
  { nama: "Badan Pusat Statistik (BPS)", peran: "Sumber utama seluruh angka di portal ini: sensus, survei, dan neraca nasional.", cakupan: "Nasional dan 38 provinsi" },
  { nama: "Sensus Penduduk 2020", peran: "Basis proyeksi penduduk 2020–2050 dan piramida umur.", cakupan: "270,20 juta jiwa tercatat" },
  { nama: "Sakernas Februari & Agustus", peran: "Survei angkatan kerja: pengangguran, upah, dan sektor pekerjaan.", cakupan: "Sampel rumah tangga nasional" },
  { nama: "Susenas Maret & September", peran: "Survei sosial ekonomi: kemiskinan, gini, dan konsumsi rumah tangga.", cakupan: "Sampel rumah tangga nasional" },
];
