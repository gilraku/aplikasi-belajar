// Tes simulator Bahasa Indonesia P9–P11 (lab-paragraf, lab-judul, lab-pustaka) tanpa browser.
// 1) Setiap paragraf latihan: jenis yang tertulis = jenis dari letak kalimat utama; render + semua aksi tidak galat.
// 2) Judul latihan modul dirapikan menjadi bentuk yang benar (kunci latihan P10), judul benar tidak diberi catatan palsu.
// 3) Nama penulis dibalik dan gelar dibuang seperti contoh modul; daftar pustaka 3 penulis sama dengan contoh modul P11.
// 4) Ribuan masukan acak tidak membuat galat, dan masukan berisi HTML selalu di-escape.
// Jalankan: node tests/bindo-uas.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

let fail = 0;
const bad = (...m) => { fail++; console.error('✗', ...m); };
const req = createRequire(path.resolve('../sumber/build.js'));
const { lib } = req('./build.js');
const BI = lib.find(c => c.id === 'bahasa-indonesia');
const sim = (id, type) => {
  const m = BI.meetings.find(x => x.id === id);
  if (!m) { console.error('BIndo', id, 'tidak ada'); process.exit(1); }
  const b = (m.simulator || []).find(x => x.type === type);
  if (!b) { console.error(type, 'tidak ada di Simulator BIndo', id); process.exit(1); }
  return b;
};
const dP = sim('p9', 'lab-paragraf'), dJ = sim('p10', 'lab-judul'), dK = sim('p11', 'lab-pustaka');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ctx = { esc, rich: s => String(s), act: () => '', document: { addEventListener() {} }, BLOCKS: {}, window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve('src/scripts/labs.js'), 'utf8') + ';this.LABS = LABS; this.pj = paragrafJenis; this.jp = judulPerbaiki; this.pn = pustakaNama; this.ps = pustakaSusun;', ctx);
const { LABS } = ctx;
const strip = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

// 1) paragraf
{
  const L = LABS['lab-paragraf'];
  if (dP.items.length < 8) bad('lab-paragraf: paragraf latihan terlalu sedikit', dP.items.length);
  const ada = new Set();
  dP.items.forEach((it, i) => {
    const j = ctx.pj(it.utama, it.kal.length); ada.add(j);
    if (j !== it.jenis) bad('lab-paragraf item', i + 1, 'jenis tertulis', it.jenis, 'tetapi dari letak =', j);
    const s = L.init(dP); s.c = i;
    L.render(dP, s, 0);
    // jawaban salah dua kali → tombol nyerah muncul; jawaban benar → pilih jenis benar → selesai
    const salah = it.utama.length ? [] : [0];
    L.on.sel(dP, s, salah.length ? 0 : (it.utama[0] + 1) % it.kal.length); L.on.cek(dP, s);
    L.on.cek(dP, s);
    if (!s.st[i].ok && !L.render(dP, s, 0).includes('Tunjukkan jawabannya')) bad('lab-paragraf item', i + 1, 'tombol “Tunjukkan jawabannya” tidak muncul setelah 2 salah');
    L.on.reset(dP, s);
    if (it.utama.length) it.utama.forEach(k => L.on.sel(dP, s, k)); else L.on.tidak(dP, s);
    L.on.cek(dP, s);
    if (!s.st[i].ok) bad('lab-paragraf item', i + 1, 'jawaban benar ditolak');
    L.on.jenis(dP, s, j === 'deduktif' ? 'induktif' : 'deduktif');
    if (!s.st[i].msg) bad('lab-paragraf item', i + 1, 'jenis salah tidak diberi tahu');
    L.on.jenis(dP, s, j);
    if (!L.render(dP, s, 0).includes('✓ Paragraf ' + j)) bad('lab-paragraf item', i + 1, 'tidak menampilkan selesai');
  });
  for (const j of ['deduktif', 'induktif', 'ineratif', 'campuran', 'deskriptif']) if (!ada.has(j)) bad('lab-paragraf: belum ada contoh paragraf', j);
}

// 2) judul
{
  const J = t => ctx.jp(dJ, t);
  const harus = {
    'Pemanfaatan Kotoran Hewan Sebagai Bahan Bakar Gas Alternatif': 'Pemanfaatan Kotoran Hewan sebagai Bahan Bakar Gas Alternatif',
    'Pemanfaatan Jamur sebagai Makanan Non Kolesterol': 'Pemanfaatan Jamur sebagai Makanan Nonkolesterol',
    'Peningkatan kesejahteraan Bangsa Dengan Swasembada Pangan': 'Peningkatan Kesejahteraan Bangsa dengan Swasembada Pangan',
    'Peningkatan Kesejahteraan Bangsa dengan Swa Sembada Pangan.': 'Peningkatan Kesejahteraan Bangsa dengan Swasembada Pangan',
    'Analisa Pengaruh Promosi Terhadap Penjualan pada Pt. Maju': 'Analisis Pengaruh Promosi terhadap Penjualan pada PT Maju',
    'Efektivitas pembelajaran e-learning di masa pandemi': 'Efektivitas Pembelajaran E-Learning di Masa Pandemi',
    'PENGARUH MEDIA SOSIAL TERHADAP MINAT BACA.': 'PENGARUH MEDIA SOSIAL TERHADAP MINAT BACA',
    'Sistem Informasi Akademik Berbasis Web di SMA Negeri 1': 'Sistem Informasi Akademik Berbasis Web di SMA Negeri 1'
  };
  for (const [a, b] of Object.entries(harus)) { const r = J(a); if (r.hasil !== b) bad('lab-judul', JSON.stringify(a), '→', JSON.stringify(r.hasil), 'seharusnya', JSON.stringify(b)); }
  for (const b of Object.values(harus)) { const r = J(b); const c = r.catat.filter(x => x.jenis !== 'asing' && x.jenis !== 'panjang'); if (c.length) bad('lab-judul: judul benar diberi catatan', JSON.stringify(b), c.map(x => x.t)); }
  for (const c of dJ.contoh) { const r = J(c.t); if (r.kosong || !r.hasil) bad('lab-judul contoh kosong', c.label); if (/\.$/.test(r.hasil)) bad('lab-judul: titik akhir tersisa', c.label); }
  const L = LABS['lab-judul'], s = L.init(dJ);
  s.values.judul = '<img src=x onerror=alert(1)> "Tes" <b>non</b> kolesterol e-<script>';
  const h = L.live(dJ, s) + L.render(dJ, s, 0);
  if (/<img|<script|<b>/i.test(h)) bad('lab-judul: masukan tidak di-escape');
}

// 3) pustaka
{
  const N = t => ctx.pn(t);
  const nama = {
    'Prof. Dr. H. Imam Suyitno, M.Pd.': 'Suyitno, Imam', 'Imam Suyitno': 'Suyitno, Imam', 'Surahmat': 'Surahmat',
    'Rokhman, Fathur': 'Rokhman, Fathur', 'Ach. Muhib Zainuri': 'Zainuri, Ach. Muhib', 'Dr. Syaiful Anwar, S.T., M.T.': 'Anwar, Syaiful',
    'Drs. Yunus Abidin, M.Pd.': 'Abidin, Yunus'
  };
  for (const t of ['a . b', ',', '  ,  ', '- x', '.', ', M.Pd.']) { try { ctx.pn(t); ctx.ps({ jenis: 'buku', penulis: t }); } catch (e) { bad('pustakaNama galat pada', JSON.stringify(t), e.message); } }
  for (const [a, b] of Object.entries(nama)) { const r = N(a); if (!r || r.balik !== b) bad('pustakaNama', JSON.stringify(a), '→', r && r.balik, 'seharusnya', b); }
  const r3 = ctx.ps({ jenis: 'buku', penulis: 'Syaiful Anwar\nPuji Purnomo\nMukhlis', tahun: '2015', judul: 'Bahasa Indonesia untuk Perguruan Tinggi', kota: 'Yogyakarta', penerbit: 'Media Pustaka' });
  if (!strip(r3.dp).startsWith('Anwar, Syaiful, Purnomo, Puji, dan Mukhlis. 2015.')) bad('daftar pustaka 3 penulis', strip(r3.dp));
  if (!r3.dkk || !r3.bodynote[0].t.includes('Anwar dkk. (2015)')) bad('bodynote >2 penulis harus “dkk.”', r3.bodynote[0].t);
  const r2 = ctx.ps({ jenis: 'buku', penulis: 'Imam Suyitno; Fathur Rokhman', tahun: '2010', judul: 'X', kota: 'Malang', penerbit: 'Y', hlm: '12', asli: 'Gorys Keraf' });
  if (r2.bodynote[2].t !== '… (Keraf dalam Suyitno dan Rokhman, 2010: 12).') bad('bodynote sumber kedua', r2.bodynote[2].t);
  for (const p of dK.presets) {
    const s = LABS['lab-pustaka'].init(dK); LABS['lab-pustaka'].on.preset(dK, s, dK.presets.indexOf(p));
    const r = ctx.ps(s.values); const h = LABS['lab-pustaka'].render(dK, s, 0);
    if (!r.orang.length || !r.dp || r.kurang.length) bad('preset pustaka', p.label, 'kurang:', r.kurang);
    if (/undefined|NaN/.test(h)) bad('preset pustaka', p.label, 'menampilkan undefined/NaN');
  }
  const s = LABS['lab-pustaka'].init(dK);
  for (const j of ['buku', 'jurnal', 'internet']) {
    LABS['lab-pustaka'].on.jenis(dK, s, j);
    for (const k of ['penulis', 'judul', 'kota', 'penerbit', 'jurnal', 'url', 'akses', 'vol', 'asli', 'hlm']) s.values[k] = `<img src=x onerror=alert(1)>${k}`;
    if (/<img/i.test(LABS['lab-pustaka'].render(dK, s, 0))) bad('lab-pustaka: masukan tidak di-escape', j);
  }
}

// 4) masukan acak
{
  const abjad = ' ,.;-\n"“”()\'<>&aAbBdDnNsSmMpPtT.0123456789éÉ';
  let seed = 7; const rnd = n => { seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return ((x ^ (x >>> 14)) >>> 0) % n; };
  const acak = () => Array.from({ length: rnd(40) }, () => abjad[rnd(abjad.length)]).join('');
  for (let i = 0; i < 4000; i++) {
    const t = acak();
    try { ctx.jp(dJ, t); LABS['lab-judul'].live(dJ, { values: { judul: t } }); } catch (e) { bad('lab-judul galat pada', JSON.stringify(t), e.message); break; }
    try {
      ctx.pn(t);
      const v = { jenis: ['buku', 'jurnal', 'internet'][i % 3], penulis: t, tahun: acak(), judul: acak(), kota: acak(), penerbit: acak(), jurnal: acak(), url: acak(), asli: i % 2 ? acak() : '', hlm: acak() };
      LABS['lab-pustaka'].live(dK, { values: v });
    } catch (e) { bad('lab-pustaka galat pada', JSON.stringify(t), e.message); break; }
  }
}

if (fail) { console.error(`\n${fail} masalah`); process.exit(1); }
console.log('✓ bindo-uas: paragraf, judul, pustaka OK');
