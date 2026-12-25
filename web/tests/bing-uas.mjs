// Tes simulator Bahasa Inggris P9–P15 (perakit kalimat semua tense, lab-tanya, lab-banding, lab-angka) tanpa browser.
// 1) Ejaan -ed, -ing, comparative/superlative cocok dengan daftar kunci.
// 2) Kalimat yang dirakit cocok dengan kunci, dan semua kombinasi pola × subjek × kata kerja × bentuk tampil tanpa undefined/NaN.
// 3) Pembuat pertanyaan: kunci diterima, kata tanya lain ditolak dengan alasan, kata tanyanya memang mengawali pertanyaan.
// 4) Tahun, tanggal, dan angka dibaca benar; masukan aneh ditolak; HTML di-escape.
// 5) Kuis dan latihan P9–P15: tidak ada pilihan kembar, jawaban ada di pilihan.
// Jalankan: node tests/bing-uas.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

let fail = 0;
const bad = (...m) => { fail++; console.error('✗', ...m); };
const sama = (apa, a, b) => { if (a !== b) bad(apa, '→', JSON.stringify(a), 'seharusnya', JSON.stringify(b)); };
const { lib } = createRequire(path.resolve('../sumber/build.js'))('./build.js');
const EN = lib.find(c => c.id === 'bahasa-inggris');
const UAS = ['p9', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15'].map(id => EN.meetings.find(m => m.id === id) || (console.error('BIng', id, 'tidak ada'), process.exit(1)));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ctx = { esc, rich: s => String(s), act: () => '', document: { addEventListener() {} }, BLOCKS: {}, window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve('src/scripts/labs.js'), 'utf8') + ';Object.assign(this, { LABS, enEd, enIng, enBanding, enTense, EN_BACA });', ctx);
const { LABS } = ctx;
const bersih = (apa, h) => { if (/undefined|NaN|\[object|null/.test(h)) bad(apa, 'menampilkan undefined/NaN/null'); };
const labs = type => UAS.flatMap(m => m.simulator.filter(b => b.type === type).map(b => ({ id: m.id, d: b })));

// 1) ejaan
for (const [v, w] of Object.entries({ work: 'worked', like: 'liked', study: 'studied', play: 'played', stop: 'stopped', plan: 'planned', visit: 'visited', watch: 'watched', clean: 'cleaned', show: 'showed', fix: 'fixed', go: 'went', buy: 'bought', read: 'read', write: 'wrote' })) sama('-ed ' + v, ctx.enEd(v).w, w);
for (const [v, w] of Object.entries({ eat: 'eating', buy: 'buying', read: 'reading', play: 'playing', sit: 'sitting', drink: 'drinking', drive: 'driving', get: 'getting', ride: 'riding', clean: 'cleaning', study: 'studying', lie: 'lying', see: 'seeing', be: 'being', begin: 'beginning', visit: 'visiting', wear: 'wearing', fix: 'fixing', swim: 'swimming' })) sama('-ing ' + v, ctx.enIng(v).w, w);
for (const [a, [c, s]] of Object.entries({ cheap: ['cheaper', 'cheapest'], big: ['bigger', 'biggest'], hot: ['hotter', 'hottest'], large: ['larger', 'largest'], easy: ['easier', 'easiest'], noisy: ['noisier', 'noisiest'], expensive: ['more expensive', 'most expensive'], interesting: ['more interesting', 'most interesting'], modern: ['more modern', 'most modern'], good: ['better', 'best'], bad: ['worse', 'worst'], far: ['further', 'furthest'], slow: ['slower', 'slowest'], new: ['newer', 'newest'] })) { const r = ctx.enBanding(a); sama('comparative ' + a, r.c, c); sama('superlative ' + a, r.s, s); }

// 2) kalimat
{
  const K = (t, s, v, f) => ctx.enTense(t, s, v, f, '').say.trim().replace(/\s+([.?])/, '$1');
  const go = { v: 'go', rest: 'home' }, st = { v: 'study', rest: 'law' }, be = { be: true, sg: 'a teacher', pl: 'teachers' };
  for (const [a, b] of [
    [['past', 'She', st, 'pos'], 'She studied law.'], [['past', 'She', st, 'neg'], "She didn't study law."], [['past', 'She', st, 'tanya'], 'Did she study law?'],
    [['past', 'They', be, 'pos'], 'They were teachers.'], [['past', 'I', be, 'neg'], "I wasn't a teacher."], [['past', 'You', be, 'tanya'], 'Were you a teacher?'],
    [['cont', 'He', st, 'pos'], 'He is studying law.'], [['cont', 'I', st, 'neg'], 'I am not studying law.'], [['cont', 'They', st, 'tanya'], 'Are they studying law?'],
    [['going', 'She', st, 'pos'], 'She is going to study law.'], [['going', 'I', go, 'pos'], 'I am going home.'], [['going', 'You', st, 'tanya'], 'Are you going to study law?'],
    [['want', 'She', st, 'pos'], 'She wants to study law.'], [['want', 'He', st, 'neg'], "He doesn't want to study law."], [['want', 'You', st, 'tanya'], 'Do you want to study law?'],
    [['like', 'She', st, 'pos'], 'She would like to study law.'], [['like', 'You', st, 'tanya'], 'Would you like to study law?'],
    [['will', 'She', be, 'pos'], 'She will be a teacher.'], [['will', 'She', st, 'neg'], "She won't study law."], [['might', 'She', st, 'pos'], 'She might study law.'], [['might', 'They', be, 'neg'], 'They might not be teachers.']
  ]) sama('kalimat ' + a[0] + '/' + a[1] + '/' + a[3], K(...a), b);
  const L = LABS['lab-kalimat-en'], semua = labs('lab-kalimat-en');
  sama('jumlah perakit kalimat', semua.length, 5);
  for (const { id, d } of semua) for (const tense of d.tenses) for (const sub of d.subjects) d.verbs.forEach((vb, i) => {
    for (const form of ['pos', 'neg', 'tanya']) {
      const s = Object.assign(L.init(d), { sub, vb: i, form, tense });
      if (tense === 'cont' && vb.be) continue;
      const h = L.render(d, s, 0); bersih(`perakit ${id} ${tense} ${sub} ${vb.label} ${form}`, h);
    }
  });
}

// 3) pembuat pertanyaan
{
  const L = LABS['lab-tanya'], semua = labs('lab-tanya'); sama('jumlah lab-tanya', semua.length, 2);
  for (const { id, d } of semua) d.items.forEach((it, c) => {
    const s = L.init(d); L.on.item(d, s, c);
    it.kal.forEach((x, i) => {
      if (!x.tanya) return;
      const nama = `lab-tanya ${id} "${it.nama}" bagian ${i + 1}`;
      if (!it.kata.includes(x.tanya)) bad(nama, 'kuncinya tidak ada di pilihan');
      if (!x.q.startsWith(x.tanya) || !x.q.endsWith('?')) bad(nama, 'pertanyaan tidak diawali kata tanyanya:', x.q);
      L.on.pilih(d, s, i); bersih(nama, L.render(d, s, 0));
      for (const w of it.kata.filter(w => w !== x.tanya)) { L.on.kata(d, s, w); if (s.ok[c + ':' + i] || !s.msg || /hal lain/.test(s.msg)) bad(nama, 'pilihan salah', w, 'diterima atau tanpa alasan'); }
      if (!L.render(d, s, 0).includes('Tunjukkan jawabannya')) bad(nama, 'tombol jawaban tidak muncul');
      L.on.kata(d, s, x.tanya); if (!s.ok[c + ':' + i]) bad(nama, 'kunci ditolak');
      bersih(nama, L.render(d, s, 0));
    });
  });
}

// lab-banding: pemenang benar-benar unggul di data, semua pasangan tampil
for (const { id, d } of labs('lab-banding')) {
  const L = LABS['lab-banding'];
  d.sifat.forEach((f, a) => d.barang.forEach((_, x) => d.barang.forEach((_, y) => {
    if (x === y) return;
    const s = { a, x, y }, h = L.hitung(d, s), v = i => d.barang[i].v[f.k] * f.arah;
    if (!Number.isFinite(v(x)) || v(h.menang) < v(h.kalah) || d.barang.some((_, i) => v(i) > v(h.juara))) bad('lab-banding', id, f.adj, 'pemenang salah');
    if (d.barang.filter((_, i) => v(i) === v(h.juara)).length > 1) bad('lab-banding', id, f.adj, 'juaranya lebih dari satu');
    bersih('lab-banding ' + f.adj, L.render(d, s, 0));
  })));
}

// 4) angka
{
  const B = (m, t) => { const r = ctx.EN_BACA[m].baca(t); return r.galat ? 'galat' : r.out.map(o => o.w).join(' | '); };
  for (const [m, t, w] of [
    ['tahun', '1985', 'in nineteen eighty-five | in the nineteen eighties | in the twentieth century'], ['tahun', '1900', 'in nineteen hundred | in the nineteenth century'], ['tahun', '1906', 'in nineteen oh six | in the twentieth century'],
    ['tahun', '2000', 'in two thousand | in the twentieth century'], ['tahun', '2005', 'in two thousand and five | in the twenty-first century'], ['tahun', '2026', 'in twenty twenty-six | in the twenty twenties | in the twenty-first century'], ['tahun', '99999', 'galat'],
    ['tanggal', '7/5/1943', 'the seventh of May, nineteen forty-three | May the seventh, nineteen forty-three'], ['tanggal', '12/8', 'the twelfth of August | August the twelfth'], ['tanggal', '31/2/2020', 'galat'], ['tanggal', '29/2/2023', 'galat'], ['tanggal', '29/2/2024', 'the twenty-ninth of February, twenty twenty-four | February the twenty-ninth, twenty twenty-four'],
    ['angka', '505', 'five hundred and five'], ['angka', '5,000', 'five thousand'], ['angka', '250,000', 'two hundred and fifty thousand'], ['angka', '5,000,000', 'five million'], ['angka', '5.5', 'five point five'], ['angka', '99.9', 'ninety-nine point nine'], ['angka', '50 kph', 'fifty kilometres per hour'], ['angka', '1 kg', 'one kilo'], ['angka', '1,005', 'one thousand and five'], ['angka', '10%', 'ten per cent'], ['angka', '5,00', 'galat']
  ]) sama('baca ' + t, B(m, t), w);
  const L = LABS['lab-angka'], semua = labs('lab-angka'); sama('jumlah lab-angka', semua.length, 2);
  for (const { id, d } of semua) for (const mode of d.mode) {
    const s = L.init(d); L.on.mode(d, s, mode);
    for (const c of d.contoh[mode]) { if (B(mode, c) === 'galat') bad('lab-angka', id, 'contoh ditolak:', c); L.on.isi(d, s, c); bersih('lab-angka ' + c, L.render(d, s, 0)); }
    for (const t of ['<img src=x onerror=alert(1)>', '', ' ', '-5', '1.2.3', '0', '000', '999999999999999', '0/0/0']) { s.values.teks = t; const h = L.render(d, s, 0); bersih('lab-angka ' + t, h); if (/<img/.test(h)) bad('lab-angka: masukan tidak di-escape'); }
  }
}

// 5) kuis dan latihan
for (const m of UAS) {
  m.quiz.forEach((q, i) => { if (new Set(q.opts).size !== q.opts.length || q.opts[q.ans] == null || !q.exp) bad(m.id, 'kuis', i + 1, 'pilihan kembar atau kunci/penjelasan kosong'); });
  if (new Set(m.quiz.map(q => q.q)).size !== m.quiz.length) bad(m.id, 'ada soal kuis kembar');
  if (m.quiz.length < 15 || m.flashcards.length < 10) bad(m.id, 'kuis/flashcard terlalu sedikit');
}

if (fail) { console.error(`\n${fail} masalah`); process.exit(1); }
console.log('✓ bing-uas: ejaan, kalimat, pertanyaan, perbandingan, angka OK');
