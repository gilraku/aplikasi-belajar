// Tes halaman UAS (P16) semua matkul, tanpa browser (tampilannya dibuka oleh smoke.mjs).
// 1) Setiap matkul berkuliah punya P16 bertanda UAS, semua tabnya berisi, dan bank soalnya memuat setiap pertemuan dalam cakupan.
// 2) Soal, latihan, dan bagian "cari kesalahan": kunci ada di pilihan, tidak ada pilihan kembar, sel yang ditunjuk ada.
// 3) Tautan internal menunjuk pertemuan yang ada, dan tidak ada undefined/NaN di teks yang disusun otomatis.
// 4) Contoh SQL berjalan sesuai labelnya, dan jejak lab C++ berakhir dengan output yang sama dengan program aslinya.
// 5) Lab Bahasa Indonesia dan Bahasa Inggris: jenis paragraf cocok dengan letak kalimat utama, semua kombinasi kalimat tampil.
// 6) CAKUPAN benar-benar mengubah pertemuan yang diulas.
// Jalankan: node tests/uas-p16.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

let fail = 0, n = 0;
const bad = (...m) => { fail++; console.error('✗', ...m); };
const cek = (ok, ...m) => { n++; if (!ok) bad(...m); };
const req = createRequire(path.resolve('../sumber/build.js'));
const { lib } = req('./build.js');
const pasang = req('./uas_p16.js');
const { CAKUPAN } = pasang;
const MATKUL = ['dasar-sistem-informasi', 'bahasa-indonesia', 'aik', 'pemrograman-web-dinamis', 'sif002-basis-data', 'algoritma-pemrograman', 'bahasa-inggris'];
const p16 = id => lib.find(c => c.id === id)?.meetings.find(m => m.id === 'p16');
const kembar = a => new Set(a.map(x => String(x).trim())).size !== a.length;
const TAB = ['materi', 'cheatsheet', 'simulator', 'flashcards', 'quiz'];

for (const c of lib.filter(c => c.meetings.some(m => m.id === 'p8'))) cek(MATKUL.includes(c.id), c.id, 'punya P8 tetapi belum dicek di sini');
for (const id of MATKUL) {
  const c = lib.find(x => x.id === id), m = p16(id);
  if (!m) { bad(id, 'tidak punya P16'); continue; }
  cek(m.ujian === 'UAS' && m.nomor === 16, id, 'P16 tidak bertanda UAS');
  cek(c.meetings.filter(x => x.nomor === 16).length === 1, id, 'P16 lebih dari satu');
  for (const t of TAB) cek(m[t].length > 0, id, 'tab kosong:', t);
  cek(m.ringkasan.length > 200, id, 'rangkuman terlalu pendek');
  const dari = CAKUPAN.khusus[id] || CAKUPAN.dari, ms = c.meetings.filter(x => x.nomor >= dari && ![8, 16].includes(x.nomor));
  for (const x of ms) {
    cek(m.quiz.some(q => q.q.startsWith(`[P${x.nomor}]`)), id, `bank soal tidak memuat P${x.nomor}`);
    cek(m.ringkasan.includes(`P${x.nomor} `), id, `rangkuman tidak memuat P${x.nomor}`);
  }
  m.quiz.forEach((q, i) => {
    cek(Number.isInteger(q.ans) && q.ans >= 0 && q.ans < q.opts.length, id, 'soal', i, 'kunci di luar pilihan');
    if (q.topic) cek(!kembar(q.opts) && q.exp, id, 'soal lintas', i, 'pilihan kembar atau tanpa pembahasan');
  });
  cek(new Set(m.quiz.map(q => q.q + q.opts.slice().sort())).size === m.quiz.length, id, 'ada soal yang sama persis');
  const lintas = m.quiz.filter(q => q.topic).map(q => q.ans);
  cek(new Set(lintas).size >= 3, id, 'kunci soal lintas menumpuk di posisi yang sama');

  const blok = [...m.materi, ...m.cheatsheet, ...m.simulator], js = JSON.stringify(blok) + m.hero.text + m.ringkasan;
  for (const b of blok) {
    if (b.type === 'exercise') for (const r of b.rows) for (const f of r.fields) if (f.options) cek(f.options.includes(f.answer) && !kembar(f.options), id, b.title, 'kunci/pilihan', f.answer);
    if (b.type === 'detective') for (const x of b.errors || []) cek(b.rows[x.row]?.[x.col] !== undefined, id, b.title, 'sel tidak ada', x.row, x.col);
    if (b.type === 'table') for (const r of b.rows) cek(r.length === b.headers.length, id, b.title, 'jumlah kolom', r[0]);
  }
  for (const [, cc, mm] of js.matchAll(/href=\\?"#\/c\/([a-z0-9-]+)\/m\/([a-z0-9-]+)\\?"/g)) cek(lib.find(x => x.id === cc)?.meetings.some(x => x.id === mm), id, 'tautan putus', cc, mm);
  cek(!/undefined|\[object|\bNaN\b(?!\()/.test(m.ringkasan + JSON.stringify(m.materi.slice(0, 3)) + m.hero.text), id, 'ada undefined/NaN di bagian otomatis');
}

// 4) SQL dan C++
{
  const ctx = {};
  vm.runInNewContext(fs.readFileSync('src/scripts/sql-lab.js', 'utf8') + '\nthis.runSqlLab = runSqlLab; this.sqlSession = sqlSession;', ctx);
  for (const id of MATKUL) for (const b of p16(id).simulator.filter(b => b.type === 'sql-lab')) {
    const db = ctx.sqlSession(); db.dialect = b.dialek;
    cek(ctx.runSqlLab(db, b.seed).ok, id, 'data awal SQL gagal');
    for (const e of b.examples) { const r = ctx.runSqlLab(db, e.sql); const galat = (e.label.match(/\((\d{4})\)/) || [])[1]; cek(galat ? !r.ok && r.text.includes('ERROR ' + galat + ':') : r.ok, id, e.label, r.text); }
  }
  const { LAB } = req('./uas_alp.js'), HARAP = ['', '2', '-1', '5\n000']; // keluaran program aslinya (g++)
  cek(p16('algoritma-pemrograman').simulator.some(b => b.type === 'trace-lab' && b.cases === LAB), 'ALP: trace-lab tidak memakai LAB');
  cek(LAB[0].panes[0].steps.at(-1).v.kelas === 'Tono 60, Budi 75, Sari 82, Ani 90', 'ALP: data belum terurut di akhir jejak');
  LAB.forEach((cs, i) => cs.panes.forEach(p => {
    p.steps.forEach((st, k) => cek(st.l === -1 || (p.code[st.l] !== undefined && (!st.p || p.code[st.l].includes(st.p))), 'ALP', cs.label, 'langkah', k));
    cek(p.steps.at(-1).o === HARAP[i], 'ALP', cs.label, JSON.stringify(p.steps.at(-1).o), '≠', JSON.stringify(HARAP[i]));
  }));
}

// 5) lab bahasa
{
  for (const b of p16('bahasa-indonesia').simulator.filter(b => b.type === 'lab-paragraf')) for (const it of b.items) {
    const u = it.utama, z = it.kal.length - 1;
    const jenis = !u.length ? 'deskriptif' : u.length === 2 && u[0] === 0 && u[1] === z ? 'campuran' : u.length > 1 ? '?' : u[0] === 0 ? 'deduktif' : u[0] === z ? 'induktif' : 'ineratif';
    cek(jenis === it.jenis, 'BIndo: letak kalimat utama', it.kal[0], jenis, '≠', it.jenis);
  }
  const ctx = { esc: String, rich: String, act: () => '', document: { addEventListener() {} }, BLOCKS: {}, window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('src/scripts/labs.js', 'utf8') + ';this.LABS = LABS;', ctx);
  const L = ctx.LABS['lab-kalimat-en'];
  for (const d of p16('bahasa-inggris').simulator.filter(b => b.type === 'lab-kalimat-en')) for (const tense of d.tenses) for (const sub of d.subjects) d.verbs.forEach((_, vb) => {
    for (const form of ['pos', 'neg', 'q']) cek(!/undefined|NaN|\[object|null/.test(L.render(d, Object.assign(L.init(d), { tense, sub, vb, form }), 0)), 'BIng', tense, sub, vb, form);
  });
}

// 6) cakupan bisa diubah
{
  CAKUPAN.khusus.aik = 1;
  const salinan = lib.map(c => ({ ...c, meetings: c.meetings.filter(m => m.nomor !== 16) }));
  pasang(salinan, x => x);
  delete CAKUPAN.khusus.aik;
  const nomor = salinan.find(c => c.id === 'aik').meetings.find(m => m.id === 'p16').quiz.map(q => +(q.q.match(/^\[P(\d+)\]/) || [])[1]).filter(Boolean);
  cek(nomor.includes(1) && nomor.includes(14) && !nomor.includes(16), 'CAKUPAN khusus tidak dipakai');
}

if (fail) { console.error(`\n${fail} masalah dari ${n} cek`); process.exit(1); }
console.log(`uas-p16: ${n} cek lulus`);
