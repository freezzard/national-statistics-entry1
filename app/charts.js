// charts.js — pembangun grafik SVG murni untuk NusaStat.
// Semua grafik digambar dari data lokal; setiap titik membawa <title>
// sehingga nilai terbaca saat kursor melayang di atasnya.
// Pass kedua: margin kiri grafik garis diperlebar dan label sumbu
// menyesuaikan besar nilai supaya tidak terpotong di tepi panel.

export function formatId(nilai, desimal) {
  const pilihan = { minimumFractionDigits: desimal, maximumFractionDigits: desimal };
  const teks = Number(nilai).toLocaleString("id-ID", pilihan);
  return teks;
}

function rentangNilai(titik, kunci) {
  let terkecil = Infinity;
  let terbesar = -Infinity;
  for (const item of titik) {
    const angka = item[kunci];
    if (angka < terkecil) terkecil = angka;
    if (angka > terbesar) terbesar = angka;
  }
  const rentang = { bawah: terkecil, atas: terbesar };
  return rentang;
}

function skalaLinear(domainBawah, domainAtas, jangkauBawah, jangkauAtas) {
  const rentangDomain = domainAtas - domainBawah;
  const pembagi = rentangDomain === 0 ? 1 : rentangDomain;
  const pemeta = function (nilai) {
    const hasil = jangkauBawah + ((nilai - domainBawah) / pembagi) * (jangkauAtas - jangkauBawah);
    return hasil;
  };
  return pemeta;
}

function desimalLabel(atas) {
  const pilihan = atas >= 100 ? 0 : 1;
  return pilihan;
}

export function grafikGaris(seri, lebar, tinggi) {
  const ruang = { kiri: 58, kanan: 12, atas: 14, bawah: 24 };
  const rentangMentah = rentangNilai(seri.titik, "nilai");
  const bantalan = (rentangMentah.atas - rentangMentah.bawah) * 0.15 + 0.001;
  const domainBawah = rentangMentah.bawah - bantalan;
  const domainAtas = rentangMentah.atas + bantalan;
  const sumbuY = skalaLinear(domainBawah, domainAtas, tinggi - ruang.bawah, ruang.atas);
  const sumbuX = skalaLinear(0, seri.titik.length - 1, ruang.kiri, lebar - ruang.kanan);
  const desimal = desimalLabel(rentangMentah.atas);
  const potongan = [];
  potongan.push(`<svg viewBox="0 0 ${lebar} ${tinggi}" class="grafik" role="img" aria-label="${seri.judul}">`);
  for (let g = 0; g <= 4; g++) {
    const nilaiGaris = domainBawah + ((domainAtas - domainBawah) * g) / 4;
    const yGaris = sumbuY(nilaiGaris);
    potongan.push(`<line x1="${ruang.kiri}" y1="${yGaris}" x2="${lebar - ruang.kanan}" y2="${yGaris}" class="gr-grid"/>`);
    potongan.push(`<text x="${ruang.kiri - 6}" y="${yGaris + 4}" class="gr-sumbu" text-anchor="end">${formatId(nilaiGaris, desimal)}</text>`);
  }
  let jalur = "";
  seri.titik.forEach(function (item, urut) {
    const perintah = urut === 0 ? "M" : "L";
    jalur += `${perintah}${sumbuX(urut).toFixed(1)},${sumbuY(item.nilai).toFixed(1)} `;
  });
  potongan.push(`<path d="${jalur}" class="gr-garis"/>`);
  seri.titik.forEach(function (item, urut) {
    const cx = sumbuX(urut);
    const cy = sumbuY(item.nilai);
    potongan.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" class="gr-titik"><title>${item.tahun}: ${formatId(item.nilai, 2)}</title></circle>`);
    potongan.push(`<text x="${cx.toFixed(1)}" y="${tinggi - 6}" class="gr-sumbu" text-anchor="middle">${item.tahun}</text>`);
  });
  potongan.push("</svg>");
  const hasil = potongan.join("");
  return hasil;
}

export function grafikBatang(seri, lebar, tinggi) {
  const ruang = { kiri: 40, kanan: 10, atas: 14, bawah: 24 };
  const rentangMentah = rentangNilai(seri.titik, "nilai");
  const bawahDomain = Math.min(0, rentangMentah.bawah);
  const atasDomain = Math.max(0, rentangMentah.atas);
  const sumbuY = skalaLinear(bawahDomain, atasDomain, tinggi - ruang.bawah, ruang.atas);
  const lebarSlot = (lebar - ruang.kiri - ruang.kanan) / seri.titik.length;
  const lebarBatang = Math.max(8, lebarSlot * 0.62);
  const potongan = [];
  potongan.push(`<svg viewBox="0 0 ${lebar} ${tinggi}" class="grafik" role="img" aria-label="${seri.judul}">`);
  const yNol = sumbuY(0);
  potongan.push(`<line x1="${ruang.kiri}" y1="${yNol}" x2="${lebar - ruang.kanan}" y2="${yNol}" class="gr-nol"/>`);
  seri.titik.forEach(function (item, urut) {
    const xBatang = ruang.kiri + urut * lebarSlot + (lebarSlot - lebarBatang) / 2;
    const yNilai = sumbuY(item.nilai);
    const yAtas = Math.min(yNol, yNilai);
    const tinggiBatang = Math.abs(yNol - yNilai);
    const kelas = item.nilai < 0 ? "gr-batang-neg" : "gr-batang";
    potongan.push(`<rect x="${xBatang.toFixed(1)}" y="${yAtas.toFixed(1)}" width="${lebarBatang.toFixed(1)}" height="${tinggiBatang.toFixed(1)}" class="${kelas}"><title>${item.tahun}: ${formatId(item.nilai, 2)}%</title></rect>`);
    potongan.push(`<text x="${(xBatang + lebarBatang / 2).toFixed(1)}" y="${tinggi - 6}" class="gr-sumbu" text-anchor="middle">${item.tahun}</text>`);
    potongan.push(`<text x="${(xBatang + lebarBatang / 2).toFixed(1)}" y="${(yAtas - 4).toFixed(1)}" class="gr-nilai" text-anchor="middle">${formatId(item.nilai, 1)}</text>`);
  });
  potongan.push("</svg>");
  const hasil = potongan.join("");
  return hasil;
}

export function grafikDagang(seri, lebar, tinggi) {
  const ruang = { kiri: 40, kanan: 10, atas: 14, bawah: 24 };
  let terbesar = 0;
  for (const item of seri.titik) {
    if (item.ekspor > terbesar) terbesar = item.ekspor;
    if (item.impor > terbesar) terbesar = item.impor;
  }
  const sumbuY = skalaLinear(0, terbesar * 1.1, tinggi - ruang.bawah, ruang.atas);
  const lebarSlot = (lebar - ruang.kiri - ruang.kanan) / seri.titik.length;
  const lebarBatang = Math.max(9, lebarSlot * 0.3);
  const potongan = [];
  potongan.push(`<svg viewBox="0 0 ${lebar} ${tinggi}" class="grafik" role="img" aria-label="${seri.judul}">`);
  seri.titik.forEach(function (item, urut) {
    const xTengah = ruang.kiri + urut * lebarSlot + lebarSlot / 2;
    const yEkspor = sumbuY(item.ekspor);
    const yImpor = sumbuY(item.impor);
    const yDasar = sumbuY(0);
    potongan.push(`<rect x="${(xTengah - lebarBatang - 2).toFixed(1)}" y="${yEkspor.toFixed(1)}" width="${lebarBatang.toFixed(1)}" height="${(yDasar - yEkspor).toFixed(1)}" class="gr-ekspor"><title>Ekspor ${item.tahun}: US$${formatId(item.ekspor, 1)} M</title></rect>`);
    potongan.push(`<rect x="${(xTengah + 2).toFixed(1)}" y="${yImpor.toFixed(1)}" width="${lebarBatang.toFixed(1)}" height="${(yDasar - yImpor).toFixed(1)}" class="gr-impor"><title>Impor ${item.tahun}: US$${formatId(item.impor, 1)} M</title></rect>`);
    potongan.push(`<text x="${xTengah.toFixed(1)}" y="${tinggi - 6}" class="gr-sumbu" text-anchor="middle">${item.tahun}</text>`);
  });
  potongan.push("</svg>");
  const hasil = potongan.join("");
  return hasil;
}

export function grafikPiramida(piramida, lebar, tinggi) {
  const ruang = { tengah: 46, tepi: 8, atas: 6, bawah: 6 };
  const setengah = (lebar - ruang.tengah) / 2 - ruang.tepi;
  const tinggiBaris = (tinggi - ruang.atas - ruang.bawah) / piramida.kelompok.length;
  const tinggiBatang = Math.max(6, tinggiBaris * 0.66);
  let terbesar = 0;
  for (const grup of piramida.kelompok) {
    if (grup.pria > terbesar) terbesar = grup.pria;
    if (grup.wanita > terbesar) terbesar = grup.wanita;
  }
  const skala = skalaLinear(0, terbesar, 0, setengah);
  const potongan = [];
  potongan.push(`<svg viewBox="0 0 ${lebar} ${tinggi}" class="grafik" role="img" aria-label="${piramida.judul}">`);
  piramida.kelompok.forEach(function (grup, urut) {
    const yBaris = ruang.atas + urut * tinggiBaris + (tinggiBaris - tinggiBatang) / 2;
    const lebarPria = skala(grup.pria);
    const lebarWanita = skala(grup.wanita);
    const xPusat = lebar / 2;
    potongan.push(`<rect x="${(xPusat - ruang.tengah / 2 - lebarPria).toFixed(1)}" y="${yBaris.toFixed(1)}" width="${lebarPria.toFixed(1)}" height="${tinggiBatang.toFixed(1)}" class="gr-pria"><title>Pria ${grup.umur}: ${formatId(grup.pria, 1)}%</title></rect>`);
    potongan.push(`<rect x="${(xPusat + ruang.tengah / 2).toFixed(1)}" y="${yBaris.toFixed(1)}" width="${lebarWanita.toFixed(1)}" height="${tinggiBatang.toFixed(1)}" class="gr-wanita"><title>Wanita ${grup.umur}: ${formatId(grup.wanita, 1)}%</title></rect>`);
    potongan.push(`<text x="${xPusat}" y="${(yBaris + tinggiBatang / 2 + 4).toFixed(1)}" class="gr-umur" text-anchor="middle">${grup.umur}</text>`);
  });
  potongan.push("</svg>");
  const hasil = potongan.join("");
  return hasil;
}

export function batangMendatar(sektor) {
  const potongan = [];
  potongan.push('<div class="sektor-list">');
  for (const baris of sektor.baris) {
    const lebarPersen = Math.max(2, baris.pangsa * 4.4);
    potongan.push(`<div class="sektor-row"><span class="sektor-nama">${baris.nama}</span><span class="sektor-track"><span class="sektor-isi" style="width:${lebarPersen.toFixed(1)}%"></span></span><span class="sektor-angka">${formatId(baris.pangsa, 2)}%</span></div>`);
  }
  potongan.push("</div>");
  const hasil = potongan.join("");
  return hasil;
}
