// serve.ts — pelayan statis lokal untuk meninjau app/ NusaStat.
//
// Karangan sendiri untuk keperluan pengembangan: menyajikan folder app/
// di http://localhost:8080 (atau --port <angka>) supaya situs dapat dibuka
// di peramban desktop dan ukuran telepon sebelum ditangkap layarnya.
// Berkas ini tidak dipakai penilai; program penyerah adalah main.ts.

import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const TIPE_KONTEN = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function portDariArgumen() {
  const daftar = process.argv.slice(2);
  const posisi = daftar.indexOf('--port');
  let hasil = 8080;
  if (posisi >= 0) {
    const calon = Number(daftar[posisi + 1]);
    if (Number.isFinite(calon) && calon > 0) hasil = calon;
  }
  return hasil;
}

function folderSitus() {
  const alamatBerkas = new URL('.', import.meta.url);
  const basis = fileURLToPath(alamatBerkas);
  const hasil = join(basis, 'app');
  return hasil;
}

function lintasanAman(akar, urlJalan) {
  const bersih = normalize(decodeURIComponent(urlJalan)).replace(/^[/\\]+/, '');
  const gabungan = join(akar, bersih);
  const hasil = gabungan.startsWith(akar) ? gabungan : join(akar, 'index.html');
  return hasil;
}

function layani(permintaan, jawaban) {
  const akar = folderSitus();
  const urlMentah = permintaan.url ? permintaan.url : '/';
  const tanpaKueri = urlMentah.split('?')[0].split('#')[0];
  let lintasan = lintasanAman(akar, tanpaKueri === '/' ? '/index.html' : tanpaKueri);
  if (existsSync(lintasan) && statSync(lintasan).isDirectory()) lintasan = join(lintasan, 'index.html');
  if (!existsSync(lintasan)) {
    jawaban.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    jawaban.end('tidak ditemukan');
    const status = 404;
    return status;
  }
  const ekstensi = extname(lintasan).toLowerCase();
  const tipe = TIPE_KONTEN[ekstensi] ? TIPE_KONTEN[ekstensi] : 'application/octet-stream';
  const isi = readFileSync(lintasan);
  jawaban.writeHead(200, { 'content-type': tipe });
  jawaban.end(isi);
  const status = 200;
  return status;
}

function mulaiPelayan() {
  const port = portDariArgumen();
  const pelayan = createServer(layani);
  pelayan.listen(port, function () {
    console.log(`NusaStat disajikan di http://localhost:${port}/`);
  });
  return pelayan;
}

try { mulaiPelayan(); } catch (galatPelayan) {
  console.error('pelayan gagal mulai:', galatPelayan);
  process.exitCode = 1;
}
