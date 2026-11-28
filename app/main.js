// main.js — router hash dan pengikat interaksi NusaStat.
// Satu berkas satu tugas: membaca rute, merender halaman dari views.js,
// lalu memasang penangan khusus halaman (saklar PDB, urut dan cari provinsi).

import { daftarProvinsi, seriPdbNominal, seriTumbuh } from "./data.js";
import { grafikBatang, grafikGaris } from "./charts.js";
import {
  halamanBeranda, halamanEkonomi, halamanPenduduk, halamanProvinsi,
  halamanSumber, renderBarisProvinsi,
} from "./views.js";

const petaRute = {
  "/": halamanBeranda,
  "/ekonomi": halamanEkonomi,
  "/penduduk": halamanPenduduk,
  "/provinsi": halamanProvinsi,
  "/sumber": halamanSumber,
};

const keadaanProvinsi = { kunci: "pop", naik: false, saring: "" };

function ruteDariHash() {
  const mentah = window.location.hash.replace(/^#/, "");
  const bersih = mentah === "" ? "/" : mentah;
  const hasil = petaRute[bersih] ? bersih : "/";
  return hasil;
}

function tandaiNavigasi(rute) {
  const tautan = document.querySelectorAll(".nav-tautan");
  tautan.forEach(function (item) {
    const target = item.getAttribute("data-rute");
    item.classList.toggle("aktif", target === rute);
  });
}

function pasangSaklarPdb() {
  const wadah = document.getElementById("wadah-pdb");
  const sumber = document.getElementById("sumber-pdb");
  if (!wadah || !sumber) {
    const selesai = "tidak-ada";
    return selesai;
  }
  const tombol = document.querySelectorAll("[data-mode-pdb]");
  tombol.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-mode-pdb");
      tombol.forEach(function (lain) { lain.classList.toggle("aktif", lain === btn); });
      if (mode === "tumbuh") {
        wadah.innerHTML = grafikBatang(seriTumbuh, 640, 240);
        sumber.textContent = seriTumbuh.sumber;
      }
      if (mode === "nominal") {
        wadah.innerHTML = grafikGaris(seriPdbNominal, 640, 240);
        sumber.textContent = seriPdbNominal.sumber;
      }
    });
  });
  const hasil = "terpasang";
  return hasil;
}

function daftarProvinsiTampil() {
  const kata = keadaanProvinsi.saring.trim().toLowerCase();
  const tersaring = daftarProvinsi.filter(function (prov) {
    const cocok = kata === "" || prov.nama.toLowerCase().includes(kata) || prov.ibu.toLowerCase().includes(kata);
    return cocok;
  });
  const kunci = keadaanProvinsi.kunci;
  const terurut = [...tersaring].sort(function (a, b) {
    const nilaiA = a[kunci];
    const nilaiB = b[kunci];
    let banding = 0;
    if (typeof nilaiA === "string") banding = nilaiA.localeCompare(nilaiB);
    if (typeof nilaiA === "number") banding = nilaiA - nilaiB;
    const arah = keadaanProvinsi.naik ? banding : -banding;
    return arah;
  });
  return terurut;
}

function gambarUlangProvinsi() {
  const badan = document.getElementById("badan-tabel-prov");
  const hitung = document.getElementById("hitung-prov");
  if (!badan || !hitung) {
    const selesai = "tidak-ada";
    return selesai;
  }
  const daftar = daftarProvinsiTampil();
  badan.innerHTML = renderBarisProvinsi(daftar);
  hitung.textContent = `${daftar.length} provinsi tampil`;
  const hasil = "digambar";
  return hasil;
}

function pasangKontrolProvinsi() {
  const kotak = document.getElementById("kotak-cari-prov");
  if (!kotak) {
    const selesai = "tidak-ada";
    return selesai;
  }
  kotak.addEventListener("input", function () {
    keadaanProvinsi.saring = kotak.value;
    gambarUlangProvinsi();
  });
  const kepala = document.querySelectorAll("#tabel-prov th[data-urut]");
  kepala.forEach(function (th) {
    th.addEventListener("click", function () {
      const kunci = th.getAttribute("data-urut");
      if (keadaanProvinsi.kunci === kunci) keadaanProvinsi.naik = !keadaanProvinsi.naik;
      if (keadaanProvinsi.kunci !== kunci) {
        keadaanProvinsi.kunci = kunci;
        keadaanProvinsi.naik = kunci === "nama" || kunci === "ibu";
      }
      gambarUlangProvinsi();
    });
  });
  const hasil = "terpasang";
  return hasil;
}

function renderHalaman() {
  const rute = ruteDariHash();
  const perender = petaRute[rute];
  const wadah = document.getElementById("app");
  wadah.innerHTML = perender();
  tandaiNavigasi(rute);
  if (rute === "/") pasangSaklarPdb();
  if (rute === "/provinsi") pasangKontrolProvinsi();
  window.scrollTo(0, 0);
}

function mulai() {
  window.addEventListener("hashchange", renderHalaman);
  renderHalaman();
}

try { mulai(); } catch (galatMulai) {
  const wadahGagal = document.getElementById("app");
  if (wadahGagal) wadahGagal.innerHTML = "<p class=\"gagal-muat\">Halaman gagal dimuat. Muat ulang halaman ini.</p>";
  console.error(galatMulai);
}
