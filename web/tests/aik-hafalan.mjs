// Tes AIK P15 (hafalan QS. al-Baqarah 284–286) tanpa browser.
// 1) Potongan ayat lengkap: gabungan arti sama dengan terjemah utuh, jumlah kata sesuai mushaf.
// 2) Hukum tajwid cocok dengan kunci dari data @quran.ws/tajweed-annotations 0.3.0 (kunci ditulis di sini, bukan dihitung dari data kita).
// 3) Sambung: pilihan selalu memuat lanjutan yang benar, 4 pilihan berbeda; susun: urutan awal tidak kebetulan benar.
// 4) Pemutar suara: alamat berkas, ulangan, urutan ayat, cadangan saat gagal, dan berhenti saat pindah halaman.
// Jalankan: node tests/aik-hafalan.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

let fail = 0;
const bad = (...m) => { fail++; console.error('✗', ...m); };
const sama = (apa, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) bad(apa, '→', JSON.stringify(a), 'seharusnya', JSON.stringify(b)); };
const req = createRequire(path.resolve('../sumber/build.js'));
const { lib } = req('./build.js');
const AYAT = req('./ayat_aik_p15.js'), J = req('./tajwid_aik_p15.js');
const m = lib.find(c => c.id === 'aik').meetings.find(x => x.id === 'p15');
if (!m) { console.error('AIK p15 tidak ada'); process.exit(1); }

// 1) teks
sama('jumlah kata', AYAT.map(a => a.potong.reduce((t, p) => t + p.kata.length, 0)), [28, 27, 49]);
for (const a of AYAT) {
  sama('arti ' + a.no, a.potong.map(p => p.arti).join(' '), a.arti);
  a.potong.forEach((p, i) => p.kata.forEach(w => { if (!/^[\u0600-\u06FF\u00a0]+$/.test(w)) bad(a.no, 'potongan', i + 1, 'berisi huruf bukan Arab:', w); }));
}

// 2) tajwid: [hukum, kata awal, kata akhir] dengan nomor kata dari awal ayat
// Tambahan di luar data itu: 'aridh pada kata 7 ayat 285, karena halaman ini berhenti di tanda waqaf (datanya hanya menandai akhir ayat).
const KUNCI = {
  284: [['lamtipis', 0, 0], ['syamsiyah', 3, 3], ['ikhfa', 7, 8], ['qalqalah', 8, 8], ['jaiz', 10, 11], ['ikhfa', 11, 11], ['izharsyafawi', 11, 12], ['qalqalah', 14, 14], ['ikhfasyafawi', 14, 15], ['lamtipis', 15, 16], ['bighunnah', 18, 19], ['wajib', 19, 19], ['bighunnah', 21, 22], ['wajib', 22, 22], ['ikhfa', 26, 27], ['aridh', 27, 27]],
  285: [['badal', 0, 0], ['syamsiyah', 1, 1], ['jaiz', 2, 3], ['ikhfa', 3, 3], ['bilaghunnah', 5, 6], ['shilah', 6, 6], ['aridh', 7, 7], ['izhar', 8, 9], ['badal', 9, 9], ['lamtipis', 10, 10], ['wajib', 11, 11], ['shilah', 11, 11], ['bighunnah', 17, 18], ['bilaghunnah', 18, 19], ['aridh', 26, 26]],
  286: [['izhar', 3, 4], ['jaiz', 14, 15], ['bighunnah', 15, 16], ['jaiz', 16, 17], ['jaiz', 22, 23], ['ikhfa', 23, 24], ['shilah', 25, 25], ['ikhfa', 28, 29], ['qalqalah', 29, 29], ['ghunnah', 32, 32], ['ghunnah', 39, 39], ['izharsyafawi', 42, 42], ['ikhfa', 43, 43], ['ikhfa', 45, 45], ['aridh', 48, 48]]
};
const DIPERIKSA = new Set(Object.values(KUNCI).flat().map(x => x[0]));
for (const a of AYAT) {
  let awal = 0; const kita = [];
  a.potong.forEach((p, pi) => { J.TANDA[a.no][pi].forEach(t => t.h.forEach(h => kita.push([h, awal + t.k[0], awal + t.k[1]]))); awal += p.kata.length; });
  for (const [h, x, y] of KUNCI[a.no]) if (!kita.some(k => k[0] === h && k[1] <= x && k[2] >= y)) bad('tajwid', a.no, h, 'pada kata', x, '-', y, 'belum ditandai');
  for (const [h, x, y] of kita) if (DIPERIKSA.has(h) && !KUNCI[a.no].some(k => k[0] === h && k[1] >= x && k[2] <= y)) bad('tajwid', a.no, h, 'pada kata', x, '-', y, 'tidak ada di kunci');
}
Object.values(J.HUKUM).forEach(h => { if (!J.GRUP[h.grup]) bad('grup hukum tidak dikenal:', h.nama); });

// 3) lab
const audio = [];
class Audio { constructor() { audio.push(this); this.log = []; } play() { this.log.push(this.src); return Promise.resolve(); } pause() { this.jeda = true; } }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let adaDiHalaman = true;
const ctx = { esc, rich: String, act: (n, a, x = '') => `data-act="${a}" data-arg="${esc(x)}"`, document: { addEventListener() {}, getElementById: () => adaDiHalaman ? {} : null }, BLOCKS: {}, window: {}, Audio, refreshBlock() {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve('src/scripts/labs.js'), 'utf8') + ';Object.assign(this, { LABS, hafPilihan, hafUrutan, hafSemua, hafUrl });', ctx);
const L = ctx.LABS['lab-hafalan'];
const blok = [...m.materi, ...m.simulator].filter(b => b.type === 'lab-hafalan');
sama('mode yang terpasang', blok.flatMap(b => b.mode), ['baca', 'tutup', 'sambung', 'susun']);
const bersih = (apa, h) => { if (/undefined|NaN|\[object|null/.test(h)) bad(apa, 'menampilkan undefined/NaN/null'); return h; };
const d = Object.assign({}, blok[0], { mode: ['baca', 'tutup', 'sambung', 'susun'] });
const S = ctx.hafSemua(d);
sama('jumlah potongan', S.length, 16);
for (let r = 0; r < 6; r++) for (let q = 0; q < S.length - 1; q++) {
  const p = [...ctx.hafPilihan(d, q, r)];
  if (!p.includes(q + 1) || p.includes(q) || new Set(p).size !== 4) bad('sambung', q, 'putaran', r, 'pilihannya keliru:', p);
}
for (let r = 0; r < 20; r++) d.ayat.forEach((a, i) => { const u = [...ctx.hafUrutan(d, i, r)]; if (u.every((v, k) => v === k) || new Set(u).size !== a.potong.length) bad('susun', a.no, 'putaran', r, u); });
{
  const s = L.init(d);
  for (let a = 0; a <= 3; a++) {
    s.m = 'baca'; L.on.ayat(d, s, a); bersih('baca', L.render(d, s, 1));
    d.ayat.forEach((x, ai) => { if (a === 3 || a === ai) x.potong.forEach((_, pi) => J.TANDA[x.no][pi].forEach((t, i) => { L.on.hukum(d, s, `${x.no}:${pi}:${i}`); if (!bersih('hukum', L.render(d, s, 1)).includes(esc(t.bunyi))) bad('penjelasan tajwid tidak muncul', x.no, pi, i); })); });
    s.m = 'tutup';
    for (let lv = 0; lv < 5; lv++) {
      L.on.lv(d, s, lv); const h = bersih('tutup', L.render(d, s, 1)), n = (h.match(/data-act="buka"/g) || []).length;
      const kata = S.filter(p => a === 3 || p.ai === a).reduce((t, p) => t + p.kata.length, 0);
      if ((lv === 0 && n) || (lv === 4 && n !== kata) || (lv && !n)) bad('tutup tingkat', lv, 'ayat', a, 'menutup', n, 'dari', kata);
    }
  }
  s.m = 'sambung';
  for (let q = 0; q < 15; q++) {
    if (q === 3) { const x = [...ctx.hafPilihan(d, q, 0)].find(i => i !== q + 1); L.on.jawab(d, s, x); if (s.jadi || !/Itu potongan/.test(L.render(d, s, 1))) bad('sambung: jawaban salah diterima atau tanpa penjelasan'); }
    L.on.lanjut(d, s); if (s.q !== q) bad('sambung: bisa lanjut tanpa menjawab');
    L.on.jawab(d, s, q + 1); bersih('sambung', L.render(d, s, 1)); L.on.lanjut(d, s);
  }
  sama('sambung: skor', [s.usai, s.skor], [true, 14]); bersih('hasil', L.render(d, s, 1));
  d.ayat.forEach((a, i) => { L.on.mode(d, s, 'susun'); L.on.ayat(d, s, i); L.on.ambil(d, s, 1); if (s.ambil.length || !/Belum\./.test(L.render(d, s, 1))) bad('susun: urutan salah diterima'); a.potong.forEach((_, k) => L.on.ambil(d, s, k)); if (!/tersusun, 1 kali keliru/.test(bersih('susun', L.render(d, s, 1)))) bad('susun', a.no, 'tidak selesai'); });
}

// 4) suara
sama('alamat suara', [ctx.hafUrl(0, 284), ctx.hafUrl(1, 286), ctx.hafUrl(0, 285, true)], ['https://cdn.islamic.network/quran/audio/64/ar.abdurrahmaansudais/291.mp3', 'https://cdn.islamic.network/quran/audio/64/ar.mahermuaiqly/293.mp3', 'https://everyayah.com/data/Abdurrahmaan_As-Sudais_64kbps/002285.mp3']);
{
  const s = L.init(d); ctx.BLOCKS[7] = { state: s };
  L.on.ulangi(d, s, 3); L.on.ayat(d, s, 3); L.on.putar(d, s, '', 7);
  const el = audio.at(-1); el.onplaying(); if (!/Memutar ayat 284, putaran 1 dari 3/.test(L.render(d, s, 7))) bad('suara: status putar tidak tampil');
  for (let i = 0; i < 9; i++) el.onended();
  sama('suara: urutan putar', el.log.map(u => u.match(/(\d+)\.mp3/)[1]), ['291', '291', '291', '292', '292', '292', '293', '293', '293']);
  if (s.suara) bad('suara: tidak selesai sesudah ayat terakhir');
  L.on.ayat(d, s, 0); L.on.putar(d, s, '', 7); const e2 = audio.at(-1);
  L.on.putar(d, s, '', 7); if (s.suara.st !== 'jeda' || !e2.jeda) bad('suara: jeda tidak jalan');
  e2.onerror(); if (!/everyayah/.test(e2.src)) bad('suara: cadangan tidak dipakai'); e2.onerror();
  if (!/Suara gagal dimuat/.test(L.render(d, s, 7))) bad('suara: pesan gagal tidak tampil');
  L.on.putar(d, s, '', 7); const e3 = audio.at(-1); adaDiHalaman = false; e3.ontimeupdate(); if (!e3.jeda || s.suara) bad('suara: tetap berputar sesudah pindah halaman');
}

// 5) kuis
m.quiz.forEach((q, i) => { if (new Set(q.opts).size !== q.opts.length || !q.exp || q.optExp.length !== q.opts.length || !/^Benar/.test(q.optExp[q.ans])) bad('kuis', i + 1, 'kunci atau pembahasannya tidak cocok'); });

if (fail) { console.error(`\n${fail} masalah`); process.exit(1); }
console.log('✓ aik-hafalan: teks, tajwid, latihan, suara, kuis OK');
