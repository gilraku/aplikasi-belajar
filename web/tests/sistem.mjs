// Tes simulasi System Design (src/scripts/sistem.js) dan pelajarannya (sumber/sistem_design.js).
// 1. Setiap simulasi dihitung ulang dengan cara lain: permintaan satu per satu, bukan per kelompok.
// 2. Angka dan pernyataan di pelajaran cocok dengan simulasinya, dan setiap pilihan tebakan bisa menjadi jawaban.
// 3. Di browser: tebak, jeda, geser, ke hasil, setiap pengaturan, batas koin, gerak dikurangi, mode gelap, dan muat di HP.
// Jalankan: npm run build && node tests/sistem.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { paralel } from './bantu/paralel.mjs';

let cek = 0;
const fails = [];
const ok = (syarat, ...ket) => { cek++; if (!syarat) { fails.push(ket.join(' ')); if (fails.length < 40) console.error('  ✗ ' + ket.join(' ')); } };
const sama = (a, b, ...ket) => ok(JSON.stringify(a) === JSON.stringify(b), ...ket, 'layar', JSON.stringify(a), 'hitungan', JSON.stringify(b));
const ctx = { esc: String, rich: String, hlCpp: String, act: () => '', window: { addEventListener() {} }, document: { addEventListener() {} } };
vm.createContext(ctx);
vm.runInContext(['algo-lab.js', 'duel.js', 'balapan.js', 'sistem.js'].map(f => fs.readFileSync(path.resolve('src/scripts', f), 'utf8')).join('\n') + ';Object.assign(this, { BP, slKrsBiaya, slKrsMurah });', ctx);
const { BP, slKrsBiaya, slKrsMurah } = ctx;
const { lib } = createRequire(path.resolve('../sumber/build.js'))('./build.js');
const JENIS = ['server', 'lb', 'cache', 'db', 'antrean', 'krs'];
const kali = (...L) => L.reduce((a, b) => a.flatMap(x => b.map(y => [...x, y])), [[]]);
const lari = (jenis, a) => { const q = BP[jenis].soal({ ...BP[jenis].awal, ...a }), R = BP[jenis].lari(q); return { q, R, jawab: BP[jenis].benar(R) }; };
const jumlah = r => [r.layan, r.gagal, r.sisa];

// ---------- 1. Hitung ulang satu per satu ----------
// Satu baris antre: setiap angka di larik adalah detik datangnya satu permintaan. bisa(t) = banyak yang dikerjakan pada detik t.
const barisan = (datang, detik, bisa, sabar = 5) => {
  const antre = []; let layan = 0, gagal = 0, lama = 0;
  for (let t = 0; t < detik; t++) {
    for (let i = 0; i < datang(t); i++) antre.push(t);
    while (antre.length && antre[0] < t - sabar) { antre.shift(); gagal++; }
    for (let i = 0; i < bisa(t) && antre.length; i++) { lama = Math.max(lama, t - antre.shift()); layan++; }
  }
  return { layan, gagal, sisa: antre.length, lama };
};
const gabung = L => [L.reduce((a, x) => a + x.layan, 0), L.reduce((a, x) => a + x.gagal, 0), L.reduce((a, x) => a + x.sisa, 0)];
const SERVER = kali([50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600], ['tidak', 'ya']);
for (const [p, mati] of SERVER) {
  const { R } = lari('server', { p, mati });
  [[100], [400], [100, 100, 100, 100]].forEach((kap, i) => {
    // Server pertama mati di detik ke-20: isi antreannya gagal, dan yang datang sesudahnya dibagi ke server lain
    const L = kap.map((k, j) => {
      const mulai = (n, urut) => Math.floor(p / n) + (urut < p % n ? 1 : 0), awal = mulai(kap.length, j);
      if (mati === 'tidak') return barisan(() => awal, 60, () => k);
      if (j === 0) { const x = barisan(() => awal, 20, () => k), sisa = kap.length === 1 ? p * 40 : 0; return { layan: x.layan, gagal: x.gagal + x.sisa + sisa, sisa: 0 }; }
      return barisan(t => t < 20 ? awal : mulai(kap.length - 1, j - 1), 60, () => k);
    });
    sama(jumlah(R[i]), gabung(L), 'server', p, mati, BP.server.nama[i]);
    ok(R[i].layan + R[i].gagal + R[i].sisa === p * 60, 'server', p, mati, 'ada permintaan yang tidak terhitung');
  });
}
// Load balancer: jam mulai dan selesai setiap permintaan dihitung langsung, tanpa menyimulasikan antrean
const lbUlang = ({ dur, kejadian }, cara) => {
  const mulai = [], selesai = [], ke = []; const kosong = [0, 0, 0]; let giliran = 0; const gagal = new Set();
  dur.forEach((d, t) => {
    const mati = kejadian !== 'sehat' && t >= 12, lewati = kejadian === 'cek' && t >= 15;
    if (mati) dur.forEach((_, k) => { if (k < t && ke[k] === 1 && selesai[k] > 12) gagal.add(k); });
    const isi = s => mati && s === 1 ? 0 : ke.filter((x, k) => x === s && selesai[k] > t).length;
    let s; if (cara === 0) { s = giliran % 3; if (lewati && s === 1) s = 2, giliran++; giliran++; } else s = [0, 1, 2].filter(x => !(lewati && x === 1)).sort((a, b) => isi(a) - isi(b) || a - b)[0];
    ke[t] = s; if (mati && s === 1) { gagal.add(t); mulai[t] = selesai[t] = t; return; }
    mulai[t] = Math.max(t, kosong[s]); selesai[t] = kosong[s] = mulai[t] + d;
  });
  // Yang sudah sempat mulai sebelum server mati tetap tercatat waktu tunggunya
  const tunggu = dur.map((_, k) => ke[k] === 1 && kejadian !== 'sehat' && (mulai[k] >= 12 || k >= 12) ? null : mulai[k] - k).filter(x => x != null);
  return { gagal: gagal.size, rata: Math.round(tunggu.reduce((a, b) => a + b, 0) / tunggu.length * 10) / 10, ke };
};
const LB = {}, lbSoal = [];
for (const [isi, kejadian] of kali(['campur', 'sama'], ['sehat', 'mati', 'cek'])) {
  const n = LB[isi + kejadian] = { jawab: [0, 0, 0], gagal: [0, 0], cekMaks: 0 };
  for (let i = 0; i < 300; i++) {
    const { q, R, jawab } = lari('lb', { isi, kejadian }); n.jawab[jawab]++; if (i < 6) lbSoal.push(q);
    R.forEach((r, c) => {
      const u = lbUlang(q, c); n.gagal[c] += r.gagal / 300; n.cekMaks = Math.max(n.cekMaks, r.gagal);
      sama([r.gagal, r.rata, r.F.slice(0, 36).map(f => f.ke)], [u.gagal, u.rata, u.ke], 'lb', isi, kejadian, c);
      ok(r.gagal + r.layan === 36, 'lb', isi, kejadian, c, 'ada permintaan yang tidak terhitung');
    });
  }
}
// Cache: sebuah halaman masih tersimpan kalau disimpan kurang dari TTL detik lalu dan belum ada `muat` halaman lain yang dipakai sesudahnya
const cacheUlang = ({ minta, ubah, k, ttl }) => {
  const simpan = {}, pakai = {}; let db = 0, basi = 0;
  minta.forEach((h, t) => {
    const hidup = x => simpan[x] != null && t - simpan[x] < ttl, lain = Object.keys(simpan).map(Number).filter(x => x !== h && hidup(x));
    if (hidup(h)) { if (Object.entries(ubah).some(([d, x]) => x === h && +d > simpan[h] && +d <= t)) basi++; }
    else { db++; if (lain.length >= k) delete simpan[lain.sort((a, b) => pakai[a] - pakai[b])[0]]; simpan[h] = t; }
    pakai[h] = t;
  });
  return [db, basi];
};
const CACHE = {}, cacheSoal = [];
for (const [pola, k, ttl] of kali(['ramai', 'rata'], [2, 4, 8], [5, 20, 60])) {
  const n = CACHE[[pola, k, ttl]] = { jawab: [0, 0, 0], db: 0, basi: 0, maks: 0 };
  for (let i = 0; i < 150; i++) {
    const { q, R: [A, B], jawab } = lari('cache', { pola, k, ttl }); n.jawab[jawab]++; if (i < 2) cacheSoal.push(q);
    sama([B.db, B.basi], cacheUlang(q), 'cache', pola, k, ttl); ok(A.db === 60 && !A.basi && A.rata === 100, 'tanpa cache harus selalu ke basis data');
    ok(B.rata === Math.round((60 * 5 + B.db * 100) / 60), 'cache rata-rata waktu', B.rata); n.db += B.db / 150; n.basi += B.basi / 150; n.maks = Math.max(n.maks, B.db);
  }
}
// Basis data: biaya satu permintaan rata-rata dihitung dari pecahan persen
const DB = kali(Array.from({ length: 20 }, (_, i) => (i + 1) * 100), [90, 50, 10], ['ya', 'tidak']);
for (const [p, baca, index] of DB) {
  const { R } = lari('db', { p, baca, index }), b = baca * (index === 'ya' ? 1 : 20), w = (100 - baca) * (index === 'ya' ? 3 : 2);
  const sanggup = [100000 / (b + w), 300000 / (b + 3 * w), 300000 / (b + w)].map(x => Math.floor(x + 1e-9));
  R.forEach((r, i) => { sama([r.kap, ...jumlah(r)], [sanggup[i], ...gabung([barisan(() => p, 30, () => sanggup[i])])], 'db', p, baca, index, i); ok(Math.abs(r.sibuk - p / [100000 / (b + w), 300000 / (b + 3 * w), 300000 / (b + w)][i] * 100) < 1e-6, 'beban', r.sibuk); });
}
const ANTRE = kali([15, 40], [1, 2, 3], ['tidak', 'ya']);
for (const [ramai, w, gangguan] of ANTRE) lari('antrean', { ramai, w, gangguan }).R.forEach((r, i) => {
  const u = barisan(t => t < 5 ? ramai : 2, 60, t => gangguan === 'ya' && t >= 5 && t < 15 ? 0 : w * 10, i ? Infinity : 5);
  sama([...jumlah(r), r.lama], [u.layan, u.gagal, u.sisa, u.lama], 'antrean', ramai, w, gangguan, i);
});
// KRS: setiap permintaan satu objek yang berjalan dari web ke basis data lalu email
const krsUlang = a => {
  let web = [], db = [], email = [], layan = 0, lama = 0; const per = [0, 0, 0];
  const buang = (L, k) => { const n = L.findIndex(x => t - x.t <= 5), m = n < 0 ? L.length : n; per[k] += m; return L.slice(m); }; let t;
  const beres = x => { layan++; lama = Math.max(lama, t - x.t); };
  for (t = 0; t < 60; t++) {
    const m = t < 20 ? 1000 : t < 40 ? 500 : 200; for (let i = 0; i < m; i++) web.push({ t, baca: i < m * .8 });
    web = buang(web, 0); const lewat = web.splice(0, a.web * 150), kel = {};
    lewat.filter(x => x.baca).forEach(x => (kel[x.t] ??= []).push(x)); const kena = new Set(Object.values(kel).flatMap(L => a.cache ? L.slice(0, Math.round(L.length * .9)) : []));
    lewat.forEach(x => kena.has(x) ? beres(x) : db.push(x));
    db = buang(db, 1); let kerja = 1000;
    while (db.length) { const c = db[0].baca ? (a.index ? 1 : 20) / (1 + a.replika) : a.index ? 3 : 2; if (kerja + 1e-6 < c) break; kerja -= c; const x = db.shift(); if (x.baca) beres(x); else { if (a.antrean) beres(x); email.push(x); } }
    if (!a.antrean) email = buang(email, 2); const kirim = email.splice(0, 50); if (!a.antrean) kirim.forEach(beres);
  }
  return [layan, per[0] + per[1] + per[2], per, lama];
};
const KRS = kali([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ['tidak', 'ya'], ['tidak', 'ya'], [0, 1, 2], ['tidak', 'ya']).map(([web, index, cache, replika, antrean]) => ({ web, index, cache, replika, antrean }));
const krsMuat = KRS.filter(a => slKrsBiaya(BP.krs.soal(a)) <= 10), krsHasil = krsMuat.map(a => ({ a, ...lari('krs', a) }));
krsHasil.filter((x, i) => i % 5 === 0 || !x.R[0].gagal).forEach(({ a, q, R: [r] }) => sama([r.layan, r.gagal, r.per, r.lama], krsUlang(q), 'krs', JSON.stringify(a)));
KRS.forEach(a => { const q = BP.krs.soal(a), b = a.web + (a.cache === 'ya' ? 2 : 0) + a.replika * 2 + (a.antrean === 'ya' ? 1 : 0); ok(slKrsBiaya(q) === b && BP.krs.boleh(q) === b <= 10, 'biaya krs', JSON.stringify(a)); });

// ---------- 2. Pernyataan di pelajaran ----------
const kuat = r => !r.gagal && !r.sisa;
{
  const s = (p, mati) => lari('server', { p, mati }).R;
  ok(s(150, 'tidak')[0].gagal === 2200, '2.200 gagal'); ok(s(300, 'ya').map(kuat).join() === 'false,false,true', '300 dan satu mati'); ok(!s(400, 'ya').some(kuat), '400 dan satu mati');
  SERVER.forEach(([p, m]) => ok(kuat(s(p, m)[2]) === p <= (m === 'ya' ? 300 : 400), 'batas 4 server kecil', p, m));
  const { jawab } = LB.campursehat; ok(jawab[1] > 270, 'least connection biasanya menang', jawab); // sesekali seri atau kalah, sesuai kata "biasanya" ok(LB.samasehat.jawab[2] === 300, 'semua ringan harus sama');
  ok(LB.campurmati.jawab[0] === 300 && LB.samamati.jawab[0] === 300 && LB.campurmati.gagal[1] > LB.campurmati.gagal[0] * 1.4, 'tanpa health check'); ok(LB.campurmati.gagal[0] > 7 && LB.campurmati.gagal[0] < 11, 'round robin kehilangan sekitar sepertiga dari 24', LB.campurmati.gagal);
  ok(LB.campurcek.cekMaks <= 8 && LB.campurcek.gagal[1] < 5, 'dengan health check tinggal beberapa', LB.campurcek.cekMaks, LB.campurcek.gagal);
  ok(CACHE['ramai,8,60'].maks <= 8, 'paling banyak 8 ke basis data'); ok(CACHE['ramai,8,5'].basi < CACHE['ramai,8,60'].basi / 4 && CACHE['ramai,8,5'].db > 25, 'TTL 5'); ok(CACHE['rata,2,60'].db > 42, 'cache kecil dan merata', CACHE['rata,2,60'].db);
  const d = (p, baca, index) => lari('db', { p, baca, index }).R, kap = (...a) => d(...a).map(r => r.kap).join();
  ok(!d(200, 90, 'tidak').some(kuat) && kap(200, 90, 'tidak').startsWith('54,') && kap(200, 90, 'tidak').endsWith(',164') && d(200, 90, 'ya')[0].kap === 833, 'db tanpa index', kap(200, 90, 'tidak'));
  ok(d(1200, 90, 'ya').map(kuat).join() === 'false,true,true', 'db 1.200'); ok(d(1000, 10, 'ya').map(kuat).join() === 'false,false,true' && kap(1000, 10, 'ya').startsWith('357,365,'), 'db menulis', kap(1000, 10, 'ya')); ok(kuat(d(300, 10, 'ya')[0]) && !kuat(d(300, 10, 'tidak')[0]), 'db index saat banyak menulis');
  ok(833 > 3 * 54 && d(100, 90, 'tidak').every(r => r.kap < 833), 'satu index lebih menolong daripada dua mesin tambahan');
  const a = (ramai, w, gangguan) => lari('antrean', { ramai, w, gangguan }).R; ok(a(40, 1, 'tidak')[0].gagal === 100 && a(40, 1, 'tidak')[1].lama === 15 && a(40, 1, 'ya')[1].lama === 25 && a(40, 3, 'tidak')[1].lama === 2, 'antrean'); ANTRE.forEach(x => ok(kuat(a(...x)[1]), 'antrean kehilangan pesan', x));
  const awal = lari('krs', {}).R[0], k = x => lari('krs', x).R[0]; ok(awal.gagal && awal.sempit === 1, 'krs awal'); const t = k({ web: 7, index: 'ya' }); ok(!t.per[0] && t.per[1] && t.per[2], 'krs 7 server', t.per);
  const murah = krsHasil.filter(x => !x.R[0].gagal), min = Math.min(...murah.map(x => x.R[0].biaya)); ok(min === 9 && slKrsMurah() === 9, 'krs termurah', min);
  const ini = murah.filter(x => x.R[0].biaya === 9); ok(ini.length === 2 && ini.every(({ a: x, R }) => x.web === 6 && x.index === 'ya' && x.antrean === 'ya' && (x.cache === 'ya') !== (x.replika === 1) && R[0].lama === 3), 'krs dua rancangan termurah', JSON.stringify(ini.map(x => x.a)));
}
// Setiap pilihan tebakan pernah menjadi jawaban
const capai = { server: SERVER.map(([p, mati]) => lari('server', { p, mati }).jawab), db: DB.map(([p, baca, index]) => lari('db', { p, baca, index }).jawab), antrean: ANTRE.map(([ramai, w, gangguan]) => lari('antrean', { ramai, w, gangguan }).jawab), krs: krsHasil.map(x => x.jawab), lb: Object.values(LB).flatMap(n => n.jawab.flatMap((v, i) => v ? [i] : [])), cache: Object.values(CACHE).flatMap(n => n.jawab.flatMap((v, i) => v ? [i] : [])) };
JENIS.forEach(j => BP[j].pilihan.forEach((x, i) => ok(capai[j].includes(i), j, 'pilihan tidak pernah benar:', x)));
// Teks tidak pernah kosong atau rusak, dan jumlah kotaknya tetap sama dengan yang digambar
const rusak = /undefined|NaN|Infinity|null/, teks = (jenis, q) => {
  const J = BP[jenis], R = J.lari(q), h = J.hasil(q, R) + J.tentang(q) + R.map(J.lencana).join(); ok(!rusak.test(h), jenis, 'teks hasil', h.slice(0, 200)); ok(R.every(r => r.T === R[0].T) && J.juara(R).length === R.length, jenis, 'panjang lajur');
  R.forEach((r, i) => { const m = (J.rupa(q, r, i).match(/data-k/g) || []).length; for (let t = 0; t <= r.T; t++) { const s = J.sel(q, r, i, t), k = J.info(q, r, i, t); ok(s.length === m && s.every(v => !rusak.test(v.join())) && k && !rusak.test(k), jenis, i, t, 'bingkai', s.length, m, k); } });
};
lbSoal.forEach(q => teks('lb', q)); cacheSoal.forEach(q => teks('cache', q)); SERVER.forEach(([p, mati]) => teks('server', BP.server.soal({ p, mati }))); ANTRE.forEach(([ramai, w, gangguan]) => teks('antrean', BP.antrean.soal({ ramai, w, gangguan })));
DB.filter((_, i) => i % 3 === 0).forEach(([p, baca, index]) => teks('db', BP.db.soal({ p, baca, index }))); krsHasil.filter((_, i) => i % 6 === 0).forEach(x => teks('krs', x.q));

const c = lib.find(x => x.id === 'system-design'), found = c.meetings.flatMap(m => m.materi.filter(b => b.type === 'balapan').map(b => ({ m: m.id, b })));
ok(found.map(f => f.b.jenis).join() === JENIS.join(), 'simulasi yang terpasang', found.map(f => f.b.jenis));
// Tautan ke pelajaran lain harus ada tujuannya
const tujuan = new Set(lib.flatMap(x => [x.id, ...x.meetings.map(m => `${x.id}/m/${m.id}`)]));
[...JSON.stringify(c).matchAll(/#\/c\/([a-z0-9/-]+)/g)].forEach(x => ok(tujuan.has(x[1]), 'tautan mati', x[1]));
console.log(`sistem: ${cek} pemeriksaan hitungan selesai`);

// ---------- 3. Di browser ----------
const DIST = path.resolve(process.cwd(), process.env.ASTRO_OUT || 'dist');
const BASE = (process.env.ASTRO_BASE || (process.env.VERCEL ? '/' : '/aplikasi-belajar/')).replace(/\/?$/, '/');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('dist/ belum ada. Jalankan "npm run build" dulu.'); process.exit(1); }
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (!u.startsWith(BASE)) { res.writeHead(404); return res.end(); }
  let f = path.join(DIST, u.slice(BASE.length));
  if (!f.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const URL0 = `http://127.0.0.1:${server.address().port}${BASE}`, FOTO = process.env.FOTO;
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const UKURAN = [['hp', 360, false, false], ['hp-gelap', 390, true, true], ['desktop', 1280, false, false]].concat(FOTO ? [['desktop-gelap', 1280, true, true]] : []);
try {
  await paralel(UKURAN.flatMap(u => found.map(f => [u, f])), {
    buka: async () => ({}), tutup: async () => {},
    kerja: async (_, [[nama, vw, diam, gelap], { m, b }]) => {
      const cur = `${m} @${nama}`, J = BP[b.jenis], k = await browser.newContext({ viewport: { width: vw, height: 844 }, deviceScaleFactor: 1, reducedMotion: diam ? 'reduce' : 'no-preference' });
      await k.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
      const page = await k.newPage(); page.on('pageerror', e => ok(false, cur, 'error JS:', e.message));
      // HP: huruf cadangan yang lebar, supaya tetap muat saat font situs gagal dimuat
      if (nama === 'hp') await page.addInitScript(() => addEventListener('DOMContentLoaded', () => { const x = document.createElement('style'); x.textContent = '.bl * { font-family: "DejaVu Sans", Verdana, sans-serif !important; }'; document.head.append(x); }));
      await page.goto(`${URL0}#/c/system-design/m/${m}/materi`);
      const bl = page.locator('.bl'), r = x => bl.locator(`[data-r="${x}"]`), g = x => bl.locator(`[data-g="${x}"]`), angka = async () => Number((await r('now').textContent()).replace(/\D/g, ''));
      await bl.waitFor({ timeout: 15000 });
      if (gelap) await page.evaluate(() => document.documentElement.classList.add('dark'));
      const foto = async x => { if (FOTO) { await page.waitForTimeout(250); await bl.screenshot({ path: path.join(FOTO, `${b.jenis}-${nama}-${x}.png`) }); } };
      const muat = async x => {
        const w = await bl.evaluate(el => ({
          hal: document.documentElement.scrollWidth - innerWidth,
          luber: [...el.querySelectorAll('*')].filter(y => y.getClientRects().length && y.getBoundingClientRect().right > el.getBoundingClientRect().right + 1).map(y => y.className || y.tagName).slice(0, 3),
          teks: [...el.querySelectorAll('.sl-baris, .sl-baris > *, .sl-slot span, .sl-angka p, .bl-fin, .bp-nama, .bl-box, .bl-lane')].filter(y => y.scrollWidth > y.clientWidth + 1).map(y => y.className + ':' + y.textContent).slice(0, 3),
          kecil: [...el.querySelectorAll('button')].filter(y => y.getClientRects().length && y.getBoundingClientRect().height < 43.5).map(y => y.textContent),
          lawan: [...el.querySelectorAll('.bl-lh')].filter(y => { const [p, q] = [...y.children].map(z => z.getBoundingClientRect()); return q.width && p.right > q.left + 1; }).length
        }));
        ok(w.hal <= 0 && !w.luber.length && !w.teks.length && !w.kecil.length && !w.lawan, cur, x, 'tampilan', JSON.stringify(w));
      };
      const state = () => bl.evaluate(el => BLOCKS[+el.querySelector('sinau-balapan').dataset.n].state);
      const sesuai = async x => {
        const s = await state(), R = J.lari(s.q), isi = await r('res').innerText();
        sama(await bl.locator('.bl-fin.is-on').allTextContents(), R.map(J.lencana), cur, x, 'lencana'); ok(!rusak.test(isi) && isi.length > 80, cur, x, 'hasil', isi.slice(0, 150));
        if (s.guess != null) ok(isi.includes(s.guess === J.benar(R) ? 'Tebakanmu tepat' : 'Tebakanmu meleset'), cur, x, 'penilaian tebakan'); else ok(!/Tebakanmu/.test(isi), cur, x, 'tidak menebak tetapi dinilai');
      };
      ok(await r('ctl').isHidden() && await r('res').isHidden() && !await bl.locator('.bl-fin.is-on').count(), cur, 'keadaan awal'); await muat('awal'); await foto('1awal');
      await g(1).click();
      if (!diam) {
        await page.waitForFunction(() => +document.querySelector('.bl [data-r="now"]').textContent > 0, null, { timeout: 10000 });
        if (await r('pp').textContent() === 'Jeda') await r('pp').click();
        await r('scrub').fill('1'); await r('fw').click(); ok(await angka() === 2 && (await r('scrub').getAttribute('aria-valuetext')).startsWith('Detik 2 dari'), cur, 'maju satu detik');
        await r('scrub').fill(String(Math.round(+await r('scrub').getAttribute('max') * .5))); await muat('tengah'); await foto('2tengah'); await r('skip').click();
      }
      await sesuai('hasil'); await muat('hasil'); await foto('3hasil');
      await r('baru').click(); ok(await r('res').isHidden(), cur, 'soal baru');
      // Setiap pengaturan. Kalau koin KRS terlampaui, tombol tebakannya mati sampai biayanya diturunkan.
      const set = bl.locator('[data-set]'), n = await set.count();
      for (let i = 0; i < n; i++) {
        await set.nth(i).click(); ok(await set.nth(i).getAttribute('aria-pressed') === 'true', cur, 'pengaturan tidak terpilih');
        const boleh = !J.boleh || J.boleh((await state()).q); ok((await g('').getAttribute('aria-disabled') === 'true') === !boleh, cur, 'tombol saat koin kurang');
        if (!boleh) { await g('').click({ force: true }); ok(await r('ctl').isHidden(), cur, 'jalan padahal koinnya kurang'); continue; }
        await g('').click(); if (!diam) await r('skip').click(); await sesuai(await set.nth(i).textContent()); await muat(await set.nth(i).textContent());
      }
      if (J.geser) for (const v of [J.geser[2], J.geser[3]]) {
        await r('g').fill(String(v)); ok((await state()).a[J.geser[0]] === v && await r('ctl').isHidden(), cur, 'penggeser', v); await muat('geser ' + v);
        if (J.boleh && !J.boleh((await state()).q)) { ok((await r('soal').textContent()).includes('Kurangi') && await g(0).getAttribute('aria-disabled') === 'true', cur, 'pesan koin'); await foto('5koin'); continue; }
        await g(0).click(); if (!diam) await r('skip').click(); await sesuai('geser ' + v); await muat('hasil geser ' + v);
      }
      await foto('4akhir'); await k.close();
    }
  });
} finally { await browser.close(); server.close(); }
console.log(`sistem: ${found.length} blok × ${UKURAN.length} layar, ${cek} pemeriksaan`);
if (fails.length) { console.error(`sistem: ${fails.length} masalah`); process.exit(1); }
console.log('sistem: semua lolos');
