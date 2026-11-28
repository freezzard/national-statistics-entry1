// views.js — perender lima halaman NusaStat: beranda, ekonomi, penduduk,
// provinsi, dan sumber. Setiap halaman dirangkai dari data.js dan charts.js.
// Pass kedua: beranda mendapat paragraf sorotan utama berisi ringkasan
// keadaan negeri dalam satu bacaan cepat.

import {
  angkaHariIni, catatanSumber, daftarProvinsi, identitasSitus, jadwalRilis,
  kartuKpi, piramidaPenduduk, sektorPdb, seriInflasi, seriIpm, seriMiskin,
  seriNganggur, seriPdbNominal, seriTumbuh, dagangLuarNegeri,
} from "./data.js";
import {
  batangMendatar, formatId, grafikBatang, grafikDagang, grafikGaris, grafikPiramida,
} from "./charts.js";

function panelGrafik(judul, sumber, isiSvg, tambahan) {
  const ekstra = tambahan ? tambahan : "";
  const html = `<section class="panel"><div class="panel-head"><h3>${judul}</h3><span class="panel-sumber">${sumber}</span></div>${isiSvg}${ekstra}</section>`;
  return html;
}

function kartuKpiHtml() {
  const potongan = [];
  for (const kartu of kartuKpi) {
    potongan.push(`<article class="kpi"><span class="kpi-label">${kartu.label}</span><strong class="kpi-nilai">${kartu.nilai}</strong><span class="kpi-delta">${kartu.delta}</span><span class="kpi-sumber">${kartu.sumber}</span></article>`);
  }
  const hasil = potongan.join("");
  return hasil;
}

function stripAngkaHtml() {
  const potongan = [];
  for (const angka of angkaHariIni) {
    potongan.push(`<div class="strip-item"><strong>${angka.nilai}</strong><span>${angka.label}</span></div>`);
  }
  const hasil = `<section class="strip"><h2 class="strip-judul">Angka hari ini</h2><div class="strip-grid">${potongan.join("")}</div></section>`;
  return hasil;
}

function sorotanHtml() {
  const teks = "Keadaan negeri dalam satu bacaan: ekonomi tumbuh 5,03% pada 2024 dengan PDB Rp22.139 triliun, inflasi terkendali di 1,57%, kemiskinan turun ke 8,57% — terendah dalam catatan September — dan pengangguran menyentuh 4,76%. Indeks Pembangunan Manusia naik ke 75,02, sementara kesenjangan antarprovinsi tetap lebar: IPM tertinggi di DKI Jakarta (83,1) dan terendah di Papua Pegunungan (55,6). Semua angka di halaman ini menyebut sumber dan tahunnya.";
  const hasil = `<section class="sorotan"><h2 class="sorotan-judul">Sorotan utama</h2><p>${teks}</p></section>`;
  return hasil;
}

function rilisHtml(batas) {
  const potongan = [];
  const daftar = batas ? jadwalRilis.slice(0, batas) : jadwalRilis;
  for (const rilis of daftar) {
    potongan.push(`<li><span class="rilis-tanggal">${rilis.tanggal}</span><span class="rilis-nama">${rilis.rilis}</span><span class="rilis-bidang">${rilis.bidang}</span></li>`);
  }
  const hasil = `<ul class="rilis-list">${potongan.join("")}</ul>`;
  return hasil;
}

function provinsiTeratasHtml() {
  const terurut = [...daftarProvinsi].sort(function (a, b) { return b.pop - a.pop; });
  const lima = terurut.slice(0, 6);
  const potongan = [];
  for (const prov of lima) {
    potongan.push(`<tr><td>${prov.nama}</td><td class="num">${formatId(prov.pop, 0)}</td><td class="num">${formatId(prov.ipm, 1)}</td><td class="num">${formatId(prov.miskin, 1)}%</td></tr>`);
  }
  const hasil = `<table class="tabel-mini"><thead><tr><th>Provinsi</th><th class="num">Penduduk (ribu)</th><th class="num">IPM</th><th class="num">Miskin</th></tr></thead><tbody>${potongan.join("")}</tbody></table>`;
  return hasil;
}

export function halamanBeranda() {
  const potongan = [];
  potongan.push(`<header class="masthead"><p class="masthead-kicker">${identitasSitus.diperbarui}</p><h1 class="masthead-judul">${identitasSitus.nama}<span class="masthead-titik">.</span></h1><p class="masthead-semboyan">${identitasSitus.semboyan}</p></header>`);
  potongan.push(sorotanHtml());
  potongan.push(`<section class="kpi-grid">${kartuKpiHtml()}</section>`);
  potongan.push(stripAngkaHtml());
  const panelPdb = `<section class="panel"><div class="panel-head"><h3>Produk Domestik Bruto</h3><div class="saklar" role="group" aria-label="Pilih tampilan PDB"><button type="button" class="saklar-btn aktif" data-mode-pdb="nominal">Nominal</button><button type="button" class="saklar-btn" data-mode-pdb="tumbuh">Pertumbuhan</button></div></div><div id="wadah-pdb">${grafikGaris(seriPdbNominal, 640, 240)}</div><p class="panel-sumber" id="sumber-pdb">${seriPdbNominal.sumber}</p></section>`;
  potongan.push(`<div class="kolom-dua">${panelPdb}${panelGrafik(seriInflasi.judul, seriInflasi.sumber, grafikGaris(seriInflasi, 420, 240))}</div>`);
  potongan.push(`<div class="kolom-dua">${panelGrafik(sektorPdb.judul, sektorPdb.sumber, batangMendatar(sektorPdb))}${panelGrafik(piramidaPenduduk.judul, piramidaPenduduk.sumber, grafikPiramida(piramidaPenduduk, 420, 300))}</div>`);
  const panelProv = `<section class="panel"><div class="panel-head"><h3>Provinsi terpadat</h3><a class="tautan-halaman" href="#/provinsi">Lihat 38 provinsi</a></div>${provinsiTeratasHtml()}<p class="panel-sumber">BPS, Proyeksi Penduduk dan IPM 2024; kemiskinan September 2024</p></section>`;
  const panelRilis = `<section class="panel"><div class="panel-head"><h3>Jadwal rilis berikutnya</h3><a class="tautan-halaman" href="#/sumber">Semua sumber</a></div>${rilisHtml(4)}</section>`;
  potongan.push(`<div class="kolom-dua">${panelProv}${panelRilis}</div>`);
  const hasil = potongan.join("");
  return hasil;
}

export function halamanEkonomi() {
  const potongan = [];
  potongan.push(`<header class="halaman-head"><h2>Ekonomi</h2><p>Neraca nasional, harga, dan perdagangan: angka yang menggerakkan keputusan usaha dan kebijakan.</p></header>`);
  potongan.push(`<div class="kolom-dua">${panelGrafik(seriPdbNominal.judul, seriPdbNominal.sumber, grafikGaris(seriPdbNominal, 460, 250))}${panelGrafik(seriTumbuh.judul, seriTumbuh.sumber, grafikBatang(seriTumbuh, 460, 250))}</div>`);
  potongan.push(`<div class="kolom-dua">${panelGrafik(seriInflasi.judul, seriInflasi.sumber, grafikGaris(seriInflasi, 460, 250))}${panelGrafik(dagangLuarNegeri.judul, dagangLuarNegeri.sumber, grafikDagang(dagangLuarNegeri, 460, 250), '<p class="legenda"><span class="kunci kunci-ekspor"></span>Ekspor<span class="kunci kunci-impor"></span>Impor</p>')}</div>`);
  potongan.push(panelGrafik(sektorPdb.judul, sektorPdb.sumber, batangMendatar(sektorPdb)));
  const barisDagang = [];
  for (const item of dagangLuarNegeri.titik) {
    const neraca = item.ekspor - item.impor;
    barisDagang.push(`<tr><td>${item.tahun}</td><td class="num">${formatId(item.ekspor, 1)}</td><td class="num">${formatId(item.impor, 1)}</td><td class="num">${neraca >= 0 ? "+" : ""}${formatId(neraca, 1)}</td></tr>`);
  }
  const tabelDagang = `<section class="panel"><div class="panel-head"><h3>Neraca perdagangan barang (miliar US$)</h3><span class="panel-sumber">${dagangLuarNegeri.sumber}</span></div><table class="tabel-mini"><thead><tr><th>Tahun</th><th class="num">Ekspor</th><th class="num">Impor</th><th class="num">Neraca</th></tr></thead><tbody>${barisDagang.join("")}</tbody></table></section>`;
  potongan.push(tabelDagang);
  const hasil = potongan.join("");
  return hasil;
}

export function halamanPenduduk() {
  const potongan = [];
  potongan.push(`<header class="halaman-head"><h2>Penduduk dan Sosial</h2><p>281,6 juta jiwa pada 2024: komposisi umur, pembangunan manusia, dan kesejahteraan.</p></header>`);
  const fakta = `<section class="panel"><div class="panel-head"><h3>Fakta penduduk</h3><span class="panel-sumber">BPS, 2024</span></div><div class="fakta-grid"><div class="fakta"><strong>58,6%</strong><span>tinggal di perkotaan</span></div><div class="fakta"><strong>147</strong><span>jiwa per km² kepadatan</span></div><div class="fakta"><strong>73,93 th</strong><span>angka harapan hidup</span></div><div class="fakta"><strong>43,8</strong><span>rasio ketergantungan</span></div><div class="fakta"><strong>30,5 th</strong><span>umur median penduduk</span></div><div class="fakta"><strong>69,9%</strong><span>penduduk usia produktif</span></div></div></section>`;
  potongan.push(`<div class="kolom-dua">${panelGrafik(piramidaPenduduk.judul, piramidaPenduduk.sumber, grafikPiramida(piramidaPenduduk, 460, 340), '<p class="legenda"><span class="kunci kunci-pria"></span>Pria<span class="kunci kunci-wanita"></span>Wanita</p>')}${fakta}</div>`);
  potongan.push(`<div class="kolom-dua">${panelGrafik(seriIpm.judul, seriIpm.sumber, grafikGaris(seriIpm, 460, 240))}${panelGrafik(seriMiskin.judul, seriMiskin.sumber, grafikGaris(seriMiskin, 460, 240))}</div>`);
  potongan.push(panelGrafik(seriNganggur.judul, seriNganggur.sumber, grafikBatang(seriNganggur, 700, 240)));
  const hasil = potongan.join("");
  return hasil;
}

function barisProvinsiHtml(prov) {
  const baris = `<tr><td class="prov-nama">${prov.nama}</td><td>${prov.ibu}</td><td class="num">${formatId(prov.pop, 0)}</td><td class="num">${formatId(prov.ipm, 1)}</td><td class="num">${formatId(prov.miskin, 1)}</td><td class="num">${formatId(prov.kapita, 0)}</td></tr>`;
  return baris;
}

export function halamanProvinsi() {
  const potongan = [];
  potongan.push(`<header class="halaman-head"><h2>38 Provinsi</h2><p>Bandingkan seluruh provinsi: penduduk, pembangunan manusia, kemiskinan, dan PDRB per kapita. Klik kepala kolom untuk mengurutkan, atau cari nama provinsi.</p></header>`);
  potongan.push(`<section class="panel"><div class="prov-kontrol"><label class="prov-cari">Cari provinsi <input type="search" id="kotak-cari-prov" placeholder="mis. Jawa, Papua, Bali" autocomplete="off"></label><span class="prov-hitung" id="hitung-prov">${daftarProvinsi.length} provinsi tampil</span></div>`);
  potongan.push(`<div class="tabel-bungkus"><table class="tabel-prov" id="tabel-prov"><thead><tr><th data-urut="nama" class="dapat-urut">Provinsi</th><th data-urut="ibu" class="dapat-urut">Ibu kota</th><th data-urut="pop" class="dapat-urut num">Penduduk (ribu)</th><th data-urut="ipm" class="dapat-urut num">IPM 2024</th><th data-urut="miskin" class="dapat-urut num">Miskin %</th><th data-urut="kapita" class="dapat-urut num">PDRB/kapita (juta Rp)</th></tr></thead><tbody id="badan-tabel-prov">`);
  for (const prov of daftarProvinsi) {
    potongan.push(barisProvinsiHtml(prov));
  }
  potongan.push(`</tbody></table></div><p class="panel-sumber">Sumber: BPS — Proyeksi Penduduk 2024, IPM 2024, Profil Kemiskinan September 2024, PDRB per kapita 2024 (dibulatkan).</p></section>`);
  const hasil = potongan.join("");
  return hasil;
}

export function renderBarisProvinsi(daftar) {
  const potongan = [];
  for (const prov of daftar) {
    potongan.push(barisProvinsiHtml(prov));
  }
  const hasil = potongan.join("");
  return hasil;
}

export function halamanSumber() {
  const potongan = [];
  potongan.push(`<header class="halaman-head"><h2>Sumber dan Metode</h2><p>Portal ini merangkum publikasi resmi. Setiap angka menyebut sumber dan tahunnya agar dapat ditelusuri kembali.</p></header>`);
  const kartu = [];
  for (const sumber of catatanSumber) {
    kartu.push(`<article class="sumber-kartu"><h3>${sumber.nama}</h3><p>${sumber.peran}</p><span>${sumber.cakupan}</span></article>`);
  }
  potongan.push(`<section class="sumber-grid">${kartu.join("")}</section>`);
  potongan.push(`<section class="panel"><div class="panel-head"><h3>Kalender rilis</h3><span class="panel-sumber">Jadwal terbit publikasi</span></div>${rilisHtml(0)}</section>`);
  potongan.push(`<section class="panel metode"><h3>Catatan metode</h3><p>Pertumbuhan ekonomi dihitung dari PDB atas dasar harga konstan 2010. Kemiskinan diukur dengan garis kemiskinan makanan dan bukan makanan per kapita per bulan. IPM adalah gabungan indeks kesehatan, pendidikan, dan pengeluaran per kapita yang disesuaikan. Angka provinsi dibulatkan; penjumlahan komponen dapat berbeda dari total nasional karena pembulatan.</p><p>NusaStat adalah portal rangkuman independen untuk keperluan penelusuran cepat. Untuk angka resmi yang mengikat, pembaca dirujuk ke publikasi asal yang disebut pada tiap panel.</p></section>`);
  const hasil = potongan.join("");
  return hasil;
}
