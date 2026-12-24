// Tes lab Struktur Data & Algoritma (blok "algo-lab").
// 1) Jejak tiap algoritma dihitung untuk ribuan data acak: hasil akhir harus urut / pencarian harus benar,
//    jumlah batang tetap, tidak ada dua batang di tempat yang sama, jawaban "Tebak dulu" ada di pilihan,
//    dan setiap langkah menyalakan baris kode (C++ dan pseudocode).
// 2) Di browser: semua pelajaran tampil, tombol Lanjut / panah / Tebak dulu / data sendiri bekerja, tanpa galat.
// Jalankan: npm run build && node tests/algo-lab.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { paralel } from './bantu/paralel.mjs';

let fail = 0;
const bad = (...m) => { fail++; if (fail < 20) console.error('✗', ...m); };

// ---------- 1. Jejak ----------
const ctx = { esc: s => String(s), hlCpp: s => s, document: { addEventListener() {} }, Math, JSON };
vm.createContext(ctx);
vm.runInContext(['algo-lab.js', 'algo-lab-linear.js', 'algo-lab-dasar.js', 'algo-lab-cabang.js', 'algo-lab-strategi.js', 'algo-kompleks.js'].map(f => fs.readFileSync(path.resolve('src/scripts', f), 'utf8')).join('\n') + ';this.AL = AL_ALGO; this.alProgram = alProgram; this.alSvg = alSvg;', ctx);
const AL = ctx.AL;
const SORTS = ['bubble', 'selection', 'insertion', 'merge', 'quick'];
let seed = 7; const rnd = k => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % k; };
const cases = [[1, 2, 3], [3, 2, 1], [5, 5, 5], [0, 99, 0, 99], [1, 2, 3, 4, 5, 6, 7, 8], [8, 7, 6, 5, 4, 3, 2, 1]];
for (let t = 0; t < 3000; t++) { const n = 3 + rnd(6); cases.push(Array.from({ length: n }, () => rnd(t % 2 ? 10 : 100))); }
const check = (name, F, n) => F.forEach((f, i) => {
  if (f.bars.length !== n) bad(name, 'jumlah batang', i, f.bars.length);
  const at = f.bars.map(b => `${b.row}:${b.x}:${b.lift ? 1 : 0}`); if (new Set(at).size !== at.length) bad(name, 'batang bertumpuk', i, f.title);
  if (f.q && !(Number.isInteger(f.q.a) && f.q.a >= 0 && f.q.a < f.q.o.length)) bad(name, 'jawaban tebakan', i);
  ['cpp', 'ps'].forEach(l => { const ln = AL[name].lines[l][f.ln]; if (!ln || !ln.length || ln.some(k => !AL[name].code[l][k - 1] || !AL[name].code[l][k - 1].trim())) bad(name, 'baris kode', l, f.ln); });
  if (!f.title || !f.body || !f.grp) bad(name, 'teks kosong', i);
});
for (const d of cases) {
  for (const k of SORTS) {
    const F = AL[k].run(d);
    check(k, F, d.length);
    const got = F[F.length - 1].bars.filter(b => !b.row).sort((p, q) => p.x - q.x).map(b => b.v);
    if (JSON.stringify(got) !== JSON.stringify(d.slice().sort((p, q) => p - q))) bad(k, 'hasil tidak urut', d.join(','), '→', got.join(','));
  }
  const s = d.slice().sort((p, q) => p - q);
  for (const x of [d[rnd(d.length)], 100 - rnd(3), -0 + rnd(100)]) {
    for (const [k, data] of [['linear', d], ['biner', s]]) {
      const F = AL[k].run(data, x), last = F[F.length - 1];
      check(k, F, data.length);
      const m = /^Ketemu: indeks (\d+)$/.exec(last.title);
      if (!!m !== data.includes(x)) bad(k, 'hasil pencarian', data.join(','), x);
      if (m && data[+m[1]] !== x) bad(k, 'indeks salah', data.join(','), x);
      if (k === 'linear' && m && +m[1] !== data.indexOf(x)) bad(k, 'bukan kemunculan pertama', data.join(','), x);
      // Output "Program lengkap" harus sama dengan akhir jejak
      if (AL[k].result(data, x) !== (m ? +m[1] : -1)) bad(k, 'hasil program lengkap beda dengan jejak', data.join(','), x);
    }
  }
}
console.log(`jejak: ${cases.length} data × ${SORTS.length + 2} algoritma diperiksa`);

// ---------- 1a. Struktur linear: jejak dibandingkan dengan simulasi sederhana ----------
const frameOk = (name, F, s) => F.forEach((f, i) => {
  if (f.q && !(Number.isInteger(f.q.a) && f.q.a >= 0 && f.q.a < f.q.o.length && new Set(f.q.o).size === f.q.o.length)) bad(name, 'tebakan rusak', i, JSON.stringify(f.q));
  ['cpp', 'ps'].forEach(l => { const ln = AL[name].lines[l][f.ln]; if (!ln || !ln.length || ln.some(k => !AL[name].code[l][k - 1] || !AL[name].code[l][k - 1].trim())) bad(name, 'baris kode', l, f.ln); });
  if (!f.title || !f.body || !f.grp) bad(name, 'teks kosong', i);
  if (/undefined|NaN|null/.test(f.title + f.body + (f.note ? f.note.join('') : ''))) bad(name, 'teks berisi undefined/NaN', i, f.title);
  const svg = (AL[name].view || ctx.alSvg)(AL[name], s, f); s.anim = true;
  if (/undefined|NaN/.test(svg)) bad(name, 'gambar berisi undefined/NaN', i, f.title);
  // Setiap kotak/node (posisi tujuan + lebar) harus di dalam viewBox, termasuk untuk data terpanjang yang diterima
  { const vb = /viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/.exec(svg), x0 = +vb[1], W = +vb[3], y0 = +vb[2], H = +vb[4];
    for (const m of svg.matchAll(/(?:data-tx="(-?[\d.]+)" data-ty="(-?[\d.]+)"(?: data-go="1")?|transform="translate\((-?[\d.]+),(-?[\d.]+)\)")>\s*<(rect|circle) (?:width="([\d.]+)" height="([\d.]+)"|r="([\d.]+)")/g)) {
      const x = +(m[1] ?? m[3]), y = +(m[2] ?? m[4]), r = m[8] ? +m[8] : 0, w = m[6] ? +m[6] : r, h = m[7] ? +m[7] : r;
      const [l, rr, t, b] = r ? [x - r, x + r, y - r, y + r] : [x, x + w, y, y + h];
      if (l < x0 - 1 || rr > x0 + W + 1 || t < y0 - 1 || b > y0 + H + 1) { bad(name, 'kotak keluar gambar', i, f.title, JSON.stringify(s.data).slice(0, 80), [l, rr, t, b].map(Math.round).join(',')); break; } } }
  Object.values(f.vars || {}).forEach(v => { if (typeof v === 'number' && !Number.isFinite(v)) bad(name, 'variabel NaN', i); });
});
let linCases = 0;
for (let t = 0; t < 1500; t++) {
  for (const [k, word, cap] of [['stack', 'pop', 5], ['queue', 'deq', 5]]) {
    const len = 3 + rnd(8), data = [];
    for (let i = 0; i < len; i++) data.push(rnd(10) < 6 ? rnd(100) : word);
    if (!data.some(v => typeof v === 'number')) data[0] = 1;
    const F = AL[k].run(data), last = F[F.length - 1].S, model = [], outs = [];
    data.forEach(v => { if (typeof v === 'number') { if (model.length < cap) model.push(v); } else if (model.length) outs.push(k === 'stack' ? model.pop() : model.shift()); });
    const got = k === 'stack' ? last.st.map(e => e.v) : Array.from({ length: last.jumlah }, (_, i) => last.q[(last.front + i) % cap].v);
    if (JSON.stringify(got) !== JSON.stringify(model)) bad(k, 'isi akhir salah', data.join(','), got.join(','), '≠', model.join(','));
    if (JSON.stringify(last.out.map(e => e.v)) !== JSON.stringify(outs)) bad(k, 'urutan keluar salah', data.join(','));
    if (t < 300) frameOk(k, F, { data });
    linCases++;
  }
  const n = 2 + rnd(5), data = Array.from({ length: n }, () => rnd(t % 2 ? 8 : 100)), x = rnd(3) ? data[rnd(n)] : rnd(100);
  const F = AL.linked.run(data, x), model = data.slice(), i = model.indexOf(x); if (i >= 0) model.splice(i, 1);
  const got = F[F.length - 1].S.list.map(e => e.v);
  if (JSON.stringify(got) !== JSON.stringify(model)) bad('linked', 'isi akhir salah', data.join(','), x, got.join(','));
  if (t < 300) frameOk('linked', F, { data, target: x });
  linCases++;
}
// Formulir data sendiri: yang sah diterima, yang salah ditolak, dan hasil fmt bisa dibaca ulang
for (const [k, ok, no] of [['stack', ['5, 3, pop, 8', 'pop, 4, 2', '1 2 3', '-, 7, keluar'], ['5, 3', 'pop, pop, pop', '5, abc, 3', '100, 1, 2', '1,2,3,4,5,6,7,8,9,10,11']],
  ['queue', ['4, 9, deq, 2', 'deq, deq, 1', '7 7 7'], ['1', 'deq, deq, deq', '4, -3, 2']]]) {
  ok.forEach(t => { const r = AL[k].input.parse(t); if (r.err) bad(k, 'input sah ditolak', t, r.err); else if (JSON.stringify(AL[k].input.parse(AL[k].input.fmt(r.data)).data) !== JSON.stringify(r.data)) bad(k, 'fmt tidak bisa dibaca ulang', t); });
  no.forEach(t => { if (!AL[k].input.parse(t).err) bad(k, 'input salah diterima', t); });
  for (let i = 0; i < 200; i++) { const r = AL[k].input.acak(); if (AL[k].input.parse(AL[k].input.fmt(r.data)).err) bad(k, 'acak menghasilkan data tidak sah', r.data.join(',')); }
}
[['12, 7, 25', '7', true], ['5', '5', false], ['1, 2, 3, 4, 5, 6, 7', '1', false], ['3, 4', '', false], ['3, 4', '100', false]].forEach(([d, t, ok]) => { if (!AL.linked.input.parse(d, t).err !== ok) bad('linked', 'parse', d, t); });
for (let i = 0; i < 200; i++) { const r = AL.linked.input.acak(); if (AL.linked.input.parse(AL.linked.input.fmt ? AL.linked.input.fmt(r.data) : r.data.join(', '), String(r.target)).err) bad('linked', 'acak tidak sah'); }
console.log(`struktur linear: ${linCases} jejak stack/queue/linked list cocok dengan simulasi`);

// ---------- 1a'. Bab Dasar ----------
let dasar = 0;
const fact = n => n <= 1 ? 1 : n * fact(n - 1);
for (let t = 0; t < 400; t++) {
  const ns = [...new Set(Array.from({ length: 2 + rnd(4) }, () => 1 + rnd(64)))].sort((p, q) => p - q);
  if (ns.length >= 2) { frameOk('bigo', AL.bigo.run(ns), { data: ns }); dasar++; }
  const a = Array.from({ length: 3 + rnd(6) }, () => rnd(t % 3 ? 100 : 5)), F1 = AL.array1d.run(a), v1 = F1[F1.length - 1].vars;
  const mi = a.indexOf(Math.max(...a));
  if (v1.total !== a.reduce((p, q) => p + q, 0) || v1.maks !== a[mi] || v1.posisi !== mi) bad('array1d', 'hasil salah', a.join(','), JSON.stringify(v1));
  frameOk('array1d', F1, { data: a }); check('array1d', F1, a.length);
  const R = 2 + rnd(3), C = 2 + rnd(4), m = Array.from({ length: R }, () => Array.from({ length: C }, () => rnd(100))), F2 = AL.array2d.run(m), S2 = F2[F2.length - 1].S;
  if (JSON.stringify(S2.rs) !== JSON.stringify(m.map(r => r.reduce((p, q) => p + q, 0))) || JSON.stringify(S2.cs) !== JSON.stringify(m[0].map((_, j) => m.reduce((p, r) => p + r[j], 0)))) bad('array2d', 'jumlah salah', JSON.stringify(m));
  frameOk('array2d', F2, { data: m });
  const n = 1 + rnd(7), F3 = AL.rekursi.run([n]);
  if (F3[F3.length - 1].vars.hasil !== fact(n)) bad('rekursi', 'hasil salah', n);
  frameOk('rekursi', F3, { data: [n] });
  dasar += 3;
}
[['bigo', ['4, 8, 16', '64 1', '2, 2, 3'], ['5', '0, 4', '1, 2, 3, 4, 5, 6', '65, 2', '3, 3']], ['array2d', ['3 5 1; 2 8 4', '1,2;3,4;5,6;7,8', '0 99\n99 0'], ['1 2 3', '1 2; 3', '1;2', '1 2 3 4 5 6; 1 2 3 4 5 6', '1 2; 3 100']], ['rekursi', ['4', '1', '7'], ['0', '8', '3, 4', 'x']]].forEach(([k, ok, no]) => {
  ok.forEach(t => { const r = AL[k].input.parse(t); if (r.err) bad(k, 'input sah ditolak', t, r.err); else { const f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); if (JSON.stringify(AL[k].input.parse(f).data) !== JSON.stringify(r.data)) bad(k, 'fmt tidak bisa dibaca ulang', t); } });
  no.forEach(t => { if (!AL[k].input.parse(t).err) bad(k, 'input salah diterima', t); });
  for (let i = 0; i < 200; i++) { const r = AL[k].input.acak(), f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); if (AL[k].input.parse(f).err) bad(k, 'acak tidak sah', f); }
});
// Perulangan: total, banyak putaran, dan cek kondisi tiap bentuk loop dicocokkan dengan hitungan langsung
for (let n = 0; n <= 6; n++) {
  const F = AL.perulangan.run([n]), L = F[F.length - 1].S.L, sum = n * (n + 1) / 2;
  [['f', sum, n, n + 1], ['w', sum, n, n + 1], ['d', n ? sum : 1, Math.max(n, 1), Math.max(n, 1)]].forEach(([k, tot, put, cek]) => {
    if (L[k].ret !== tot || L[k].put.length !== put || L[k].cek !== cek) bad('perulangan', 'hitungan salah', n, k, JSON.stringify(L[k]));
  });
  ['fret', 'wret', 'dret'].forEach(ln => { const f = F.find(x => x.ln === ln); if (!f || f.cnt.Putaran !== (ln === 'dret' ? Math.max(n, 1) : n)) bad('perulangan', 'penghitung putaran', n, ln); });
  frameOk('perulangan', F, { data: [n] }); dasar++;
}
for (let t = 0; t < 400; t++) {
  const a = Array.from({ length: 3 + rnd(6) }, () => rnd(t % 2 ? 6 : 100)), F = AL.kembar.run(a), n = a.length;
  let k = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (a[i] === a[j]) k++;
  const last = F[F.length - 1];
  if (last.vars.kembar !== k || last.cnt.Perbandingan !== n * (n - 1) / 2 || last.S.seen.length !== n * (n - 1) / 2) bad('kembar', 'hasil salah', a.join(','), JSON.stringify(last.vars));
  if (last.S.seen.some(([i, j]) => j <= i)) bad('kembar', 'pasangan di bawah diagonal', a.join(','));
  if (t < 150) frameOk('kembar', F, { data: a });
  dasar++;
}
for (let i = 0; i < 300; i++) { const d = AL.kembar.input.acak().data; if (d.length < 3 || d.length > 8 || d.some(v => !Number.isInteger(v) || v < 0 || v > 99) || new Set(d).size === d.length) bad('kembar', 'acak tidak sah atau tanpa kembar', d.join(',')); }
[['0', '6', '3'], ['7', '-1', '2, 3', 'x', '']].forEach((list, bad0) => list.forEach(t => { const r = AL.perulangan.input.parse(t); if (!!r.err !== !!bad0) bad('perulangan', bad0 ? 'input salah diterima' : 'input sah ditolak', t); }));
for (let i = 0; i < 100; i++) { const r = AL.perulangan.input.acak(); if (AL.perulangan.input.parse(r.data.join(', ')).err) bad('perulangan', 'acak tidak sah', r.data); }
// Pointer: nilai a dan b di setiap langkah cocok dengan simulasi tiga fungsi tukar
for (let t = 0; t < 300; t++) {
  let A0 = rnd(99), B0 = rnd(99); if (B0 === A0 + 1) B0 = (B0 + 2) % 99;
  const F = AL.pointer.run([A0, B0]), last = F[F.length - 1], a1 = A0 + 1;
  const at = ln => F.find(f => f.ln === ln).vars;
  if (at('retV').a !== a1 || at('retV').b !== B0) bad('pointer', 'tukarNilai mengubah a/b', A0, B0);
  if (at('retR').a !== B0 || at('retR').b !== a1) bad('pointer', 'tukarRef tidak menukar', A0, B0);
  if (last.vars.a !== a1 || last.vars.b !== B0 || last.vars['*p'] !== a1) bad('pointer', 'hasil akhir salah', A0, B0, JSON.stringify(last.vars));
  if (t < 100) frameOk('pointer', F, { data: [A0, B0] });
  dasar++;
}
// Array of struct: hasil urut dari nilai terbesar, nama selalu ikut nilainya, dan pengurutannya stabil (bubble sort)
for (let t = 0; t < 600; t++) {
  const d = Array.from({ length: 3 + rnd(4) }, () => rnd(t % 2 ? 5 : 101)), F = AL.structsort.run(d), m = F[F.length - 1].S.m;
  const want = d.map((v, k) => ({ v, k })).sort((p, q) => q.v - p.v || p.k - q.k);
  if (JSON.stringify(m.map(e => [e.nilai, e.id])) !== JSON.stringify(want.map(e => [e.v, e.k]))) bad('structsort', 'hasil salah', d.join(','));
  F.forEach(f => f.S.m.forEach(e => { if (e.nama !== AL.structsort.NAMA[e.id] || e.nilai !== d[e.id]) bad('structsort', 'nama terpisah dari nilainya', d.join(',')); }));
  if (t < 150) frameOk('structsort', F, { data: d });
  dasar++;
}
[['pointer', ['7, 3', '0 98', '5, 5'], ['7', '7, 8', '99, 1', '1, 2, 3', 'x, y']], ['structsort', ['72, 90, 65', '0 100 50 50 1 2'], ['1, 2', '1, 2, 3, 4, 5, 6, 7', '101, 2, 3', 'a, b, c']]].forEach(([k, ok, no]) => {
  ok.forEach(t => { const r = AL[k].input.parse(t); if (r.err) bad(k, 'input sah ditolak', t, r.err); });
  no.forEach(t => { if (!AL[k].input.parse(t).err) bad(k, 'input salah diterima', t); });
  for (let i = 0; i < 200; i++) { const r = AL[k].input.acak(), f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); if (AL[k].input.parse(f).err) bad(k, 'acak tidak sah', f); }
});
console.log(`dasar: ${dasar} jejak perulangan/Big-O/array/rekursi/pointer/struct diperiksa`);

// ---------- 1a''. Bab Bercabang ----------
let cab = 0;
const LET = 'ABCDEFGH';
const refAdj = E => { const a = {}; E.forEach(e => { const [x, y] = e.split('-'); (a[x] = a[x] || []).push(y); (a[y] = a[y] || []).push(x); }); Object.keys(a).forEach(k => a[k] = [...new Set(a[k])].sort()); return a; };
const refBfs = (E, st) => { const a = refAdj(E), vis = new Set([st]), q = [st], o = []; while (q.length) { const u = q.shift(); o.push(u); a[u].forEach(v => { if (!vis.has(v)) { vis.add(v); q.push(v); } }); } return o; };
const refDfs = (E, st) => { const a = refAdj(E), vis = new Set(), o = []; const go = u => { vis.add(u); o.push(u); a[u].forEach(v => { if (!vis.has(v)) go(v); }); }; go(st); return o; };
for (let t = 0; t < 500; t++) {
  const n = 3 + rnd(6), keys = Array.from({ length: n }, () => rnd(t % 2 ? 20 : 100)), x = rnd(3) ? keys[rnd(n)] : rnd(100);
  const F1 = AL.bst.run(keys, x), L1 = F1[F1.length - 2];
  if ((L1.ln === 'sFound') !== keys.includes(x)) bad('bst', 'hasil cari salah', keys.join(','), x);
  const ino = F1[0].S.T.slice().sort((a, b) => a.rank - b.rank).map(q => q.v);
  if (JSON.stringify(ino) !== JSON.stringify(keys.slice().sort((p, q) => p - q))) bad('bst', 'inorder tidak urut', keys.join(','));
  if (t < 150) frameOk('bst', F1, { data: keys, target: x });
  const F2 = AL.hash.run(keys, x), tb = F2[F2.length - 1].S.tb, model = Array(10).fill(null);
  keys.forEach(k => { let i = k % 10; while (model[i] != null) i = (i + 1) % 10; model[i] = k; });
  if (JSON.stringify(tb.map(e => e ? e.k : null)) !== JSON.stringify(model)) bad('hash', 'isi tabel salah', keys.join(','));
  const L2 = F2[F2.length - 2];
  if ((L2.ln === 'sfound') !== keys.includes(x)) bad('hash', 'hasil cari salah', keys.join(','), x);
  if (t < 150) frameOk('hash', F2, { data: keys, target: x });
  const k = 2 + rnd(7), E = new Set(); for (let i = 0; i < 2 + rnd(11); i++) { const a = rnd(k), b = rnd(k); if (a !== b) E.add(LET[Math.min(a, b)] + '-' + LET[Math.max(a, b)]); }
  if (E.size >= 2) { const edges = [...E], st = edges[rnd(edges.length)][0];
    const Fb = AL.bfs.run(edges, st), Fd = AL.dfs.run(edges, st);
    if (JSON.stringify(Fb[Fb.length - 1].S.ord) !== JSON.stringify(refBfs(edges, st))) bad('bfs', 'urutan salah', edges.join(','), st);
    if (JSON.stringify(Fd[Fd.length - 1].S.ord) !== JSON.stringify(refDfs(edges, st))) bad('dfs', 'urutan salah', edges.join(','), st);
    if (t < 150) { frameOk('bfs', Fb, { data: edges, target: st }); frameOk('dfs', Fd, { data: edges, target: st }); }
    cab += 2; }
  cab += 2;
}
[['bst', [['50, 30, 70', '30'], ['1, 1, 1, 1, 1, 1, 1, 1', '0']], [['50, 30', '30'], ['1, 2, 3', ''], ['1, 2, 3', '100'], ['a, b, c', '1']]],
 ['hash', [['25, 35, 41', '15']], [['25', '5'], ['1,2,3,4,5,6,7,8,9', '1']]],
 ['bfs', [['A-B, B-C', 'A'], ['AB ac', 'c'], ['A-B, B-A, B-C', 'B']], [['A-B', 'A'], ['A-B, B-C', 'D'], ['A-A, B-C', 'B'], ['A-I, B-C', 'A'], ['A-B, B-C', ''], ['A-B, B-C', 'AB']]]].forEach(([k, ok, no]) => {
  ok.forEach(([d, t]) => { const r = AL[k].input.parse(d, t); if (r.err) bad(k, 'input sah ditolak', d, t, r.err); else { const f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); const r2 = AL[k].input.parse(f, String(r.target)); if (JSON.stringify(r2.data) !== JSON.stringify(r.data)) bad(k, 'fmt tidak bisa dibaca ulang', d); } });
  no.forEach(([d, t]) => { if (!AL[k].input.parse(d, t).err) bad(k, 'input salah diterima', d, t); });
  for (let i = 0; i < 200; i++) { const r = AL[k].input.acak(), f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); if (AL[k].input.parse(f, String(r.target)).err) bad(k, 'acak tidak sah', f, r.target); }
});
console.log(`bercabang: ${cab} jejak BST/hash/BFS/DFS cocok dengan simulasi`);

// ---------- Lanjutan pohon dan stack: traversal, hapus BST, cek kurung, postfix ----------
{
  let n = 0;
  // Pohon pembanding dibuat terpisah dari kode lab
  const build = keys => { let root = null; const ins = (p, v) => p ? (v < p.v ? (p.l = ins(p.l, v), p) : (p.r = ins(p.r, v), p)) : { v, l: null, r: null }; keys.forEach(v => { root = ins(root, v); }); return root; };
  const walk = (p, k, o = []) => { if (!p) return o; if (k === 'pre') o.push(p.v); walk(p.l, k, o); if (k === 'in') o.push(p.v); walk(p.r, k, o); if (k === 'post') o.push(p.v); return o; };
  const del = (p, x) => { if (!p) return null; if (x < p.v) p.l = del(p.l, x); else if (x > p.v) p.r = del(p.r, x); else { if (!p.l) return p.r; if (!p.r) return p.l; let s = p.r; while (s.l) s = s.l; p.v = s.v; p.r = del(p.r, s.v); } return p; };
  const distinct = len => { const d = []; while (d.length < len) { const v = rnd(100); if (!d.includes(v)) d.push(v); } return d; };
  const snapPre = (nodes, root) => { const by = {}; nodes.forEach(t => { by[t.id] = t; }); const o = []; (function w(i) { if (i == null) return; o.push(by[i].v); w(by[i].l); w(by[i].r); })(root); return o; };
  const isBst = (nodes, root) => { const by = {}; nodes.forEach(t => { by[t.id] = t; }); let ok = true, cnt = 0; (function w(i, lo, hi) { if (i == null) return; cnt++; const v = by[i].v; if (v < lo || v > hi) ok = false; w(by[i].l, lo, v); w(by[i].r, v, hi); })(root, -1, 100); return ok && cnt === nodes.length; };
  for (let t = 0; t < 600; t++) {
    const keys = distinct(3 + rnd(6)), ref = build(keys);
    const F = AL.traversal.run(keys), last = F[F.length - 1].S, T = last.T;
    ['pre', 'in', 'post'].forEach(k => { if (JSON.stringify(last.out[k].map(i => T[i].v)) !== JSON.stringify(walk(ref, k))) bad('traversal', k + 'order salah', keys.join(',')); });
    if (F.filter(f => f.kind === 'Cetak').length !== keys.length * 3) bad('traversal', 'jumlah langkah cetak salah', keys.join(','));
    if (t < 120) frameOk('traversal', F, { data: keys });
    const x = rnd(4) ? keys[rnd(keys.length)] : rnd(100), Fh = AL.bsthapus.run(keys, x), lh = Fh[Fh.length - 1].S, want = del(build(keys), x);
    if (JSON.stringify(snapPre(lh.nodes, lh.root)) !== JSON.stringify(walk(want, 'pre'))) bad('bsthapus', 'pohon akhir salah', keys.join(','), x);
    Fh.forEach(f => { if (f.kind !== 'Salin' && !isBst(f.S.nodes, f.S.root)) bad('bsthapus', 'aturan BST rusak di langkah', f.title, keys.join(','), x); });
    if (t < 120) frameOk('bsthapus', Fh, { data: keys, target: x });
    n += 2;
  }
  const P = { ')': '(', ']': '[', '}': '{' }, CH = '()[]{}a+';
  const seimbang = s => { const st = []; for (const c of s) { if ('([{'.includes(c)) st.push(c); else if (P[c]) { if (!st.length || st.pop() !== P[c]) return false; } } return !st.length; };
  for (let t = 0; t < 1500; t++) {
    let s = Array.from({ length: 2 + rnd(15) }, () => CH[rnd(CH.length)]); if (!s.some(c => '()[]{}'.includes(c))) s[0] = '(';
    if (t % 3 === 0) s = AL.kurung.input.acak().data;
    const F = AL.kurung.run(s);
    if (!!F[F.length - 1].S.badEnd === seimbang(s)) bad('kurung', 'hasil salah', s.join(''));
    if (t < 150) frameOk('kurung', F, { data: s });
    n++;
  }
  const evalPf = t => { const st = []; for (const x of t) { if (typeof x === 'number') st.push(x); else { const b = st.pop(), a = st.pop(); st.push(x === '+' ? a + b : x === '-' ? a - b : x === '*' ? a * b : Math.trunc(a / b)); } } return st; };
  for (let t = 0; t < 1500; t++) {
    const d = AL.postfix.input.acak().data, F = AL.postfix.run(d), st = F[F.length - 1].S.st, want = evalPf(d);
    if (st.length !== 1 || st[0].v !== want[0]) bad('postfix', 'hasil salah', d.join(' '), st.map(e => e.v));
    if (t < 150) frameOk('postfix', F, { data: d });
    n++;
  }
  // Data terpanjang yang masih diterima
  for (const [k, d] of [['kurung', '(((((((((((((((('], ['kurung', '{[({[({[({[({[(a'], ['postfix', '1 2 3 4 5 6 + + + + +'], ['traversal', '1, 2, 3, 4, 5, 6, 7, 8'], ['bsthapus', '8, 7, 6, 5, 4, 3, 2, 1']]) {
    const r = AL[k].input.parse(d, '1'); if (r.err) { bad(k, 'data ekstrem ditolak', d, r.err); continue; } frameOk(k, AL[k].run(r.data, r.target), { data: r.data, target: r.target }); }
  console.log(`lanjutan pohon & stack: ${n} jejak traversal/hapus/kurung/postfix cocok dengan simulasi`);
}
[['traversal', [['50, 30, 70', ''], ['0 99 50 1 2 3 4 5', '']], [['50, 30', ''], ['5, 5, 3', ''], ['1,2,3,4,5,6,7,8,9', ''], ['a, b, c', '']]],
 ['bsthapus', [['50, 30, 70', '30'], ['50, 30, 70', '45']], [['50, 30, 70', ''], ['50, 50, 70', '50'], ['50, 30', '30'], ['1, 2, 3', '100']]],
 ['kurung', [['{[(a+b)*c]}', ''], ['( ] ', ''], ['((((((((((((((((', '']], [['(', ''], ['abc', ''], ['(a=b)', ''], ['(((((((((((((((((', '']]],
 ['postfix', [['5 3 + 2 *', ''], ['9 4 -', ''], ['8, 2, /', ''], ['2 3 x', '']], [['5 +', ''], ['5 3', ''], ['5 3 + +', ''], ['5 0 /', ''], ['53+', ''], ['99 99 * 99 *', ''], ['1 2 + 3 + 4 + 5 + 6 + 7', '']]]].forEach(([k, ok, no]) => {
  ok.forEach(([d, t]) => { const r = AL[k].input.parse(d, t); if (r.err) bad(k, 'input sah ditolak', d, t, r.err); else { const f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); const r2 = AL[k].input.parse(f, String(r.target)); if (JSON.stringify(r2.data) !== JSON.stringify(r.data)) bad(k, 'fmt tidak bisa dibaca ulang', d); } });
  no.forEach(([d, t]) => { if (!AL[k].input.parse(d, t).err) bad(k, 'input salah diterima', d, t); });
  for (let i = 0; i < 200; i++) { const r = AL[k].input.acak(), f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); if (AL[k].input.parse(f, String(r.target)).err) bad(k, 'acak tidak sah', f, r.target); }
});

// ---------- Heap dan Dijkstra ----------
{
  let n = 0;
  for (let t = 0; t < 1500; t++) {
    const len = 3 + rnd(8), data = []; for (let i = 0; i < len; i++) data.push(rnd(10) < 7 ? rnd(100) : 'ambil'); if (!data.some(v => typeof v === 'number')) data[0] = 5;
    const F = AL.heap.run(data), last = F[F.length - 1].S, pool = [], outs = [];
    data.forEach(v => { if (typeof v === 'number') pool.push(v); else if (!pool.length) outs.push(-1); else { pool.sort((a, b) => b - a); outs.push(pool.shift()); } });
    if (JSON.stringify(last.out) !== JSON.stringify(outs)) bad('heap', 'urutan ambil salah', data.join(','), last.out.join(','));
    if (JSON.stringify(last.h.slice().sort((a, b) => a - b)) !== JSON.stringify(pool.sort((a, b) => a - b))) bad('heap', 'isi akhir salah', data.join(','));
    // Sifat heap: dicek di setiap langkah yang tidak sedang menukar/menaikkan (awal tiap perintah dan hasil akhir)
    const h = last.h; for (let i = 1; i < h.length; i++) if (h[(i - 1) >> 1] < h[i]) { bad('heap', 'sifat heap rusak di akhir', data.join(','), h.join(',')); break; }
    F.forEach(f => { if (f.kind === 'Selesai' || (f.ln === 'upCmp' && f.q && f.q.a === 1)) { const hh = f.S.h; for (let i = 1; i < hh.length; i++) if (hh[(i - 1) >> 1] < hh[i]) { bad('heap', 'sifat heap rusak setelah selesai naik/turun', data.join(','), hh.join(',')); break; } } });
    if (t < 150) frameOk('heap', F, { data });
    n++;
  }
  const L6 = 'ABCDEF';
  for (let t = 0; t < 1500; t++) {
    const k = 2 + rnd(5), E = new Map(); for (let i = 0; i < 2 + rnd(9); i++) { const a = rnd(k), b = rnd(k); if (a !== b) E.set(L6[Math.min(a, b)] + '-' + L6[Math.max(a, b)], 1 + rnd(20)); }
    if (E.size < 2) continue;
    const data = [...E].slice(0, 10).map(([e, w]) => `${e}:${w}`), nodes = [...new Set(data.flatMap(e => [e[0], e[2]]))].sort(), st = nodes[rnd(nodes.length)];
    // Pembanding: relaksasi berulang (Bellman-Ford) — cara lain yang pasti benar untuk bobot positif
    const D = {}; nodes.forEach(x => { D[x] = Infinity; }); D[st] = 0;
    for (let r = 0; r < nodes.length; r++) data.forEach(e => { const a = e[0], b = e[2], w = +e.slice(4); if (D[a] + w < D[b]) D[b] = D[a] + w; if (D[b] + w < D[a]) D[a] = D[b] + w; });
    const F = AL.dijkstra.run(data, st), got = F[F.length - 1].S.D;
    if (nodes.some(x => got[x] !== D[x])) bad('dijkstra', 'jarak salah', data.join(','), st, JSON.stringify(got), JSON.stringify(D));
    // Urutan pemilihan tidak pernah turun jaraknya
    const picks = F.filter(f => f.kind === 'Pilih').map(f => f.vars['jarak[u]']); if (picks.some((v, i) => i && v < picks[i - 1])) bad('dijkstra', 'urutan pilih tidak naik', data.join(','));
    if (t < 150) frameOk('dijkstra', F, { data, target: st });
    n++;
  }
  for (const [k, d, tg] of [['heap', '99, 98, 97, 96, 95, 94, 93, 92, 91, 90', ''], ['heap', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10', ''], ['dijkstra', 'A-B:20, A-C:20, A-D:20, A-E:20, A-F:20, B-C:20, B-D:20, C-E:20, D-F:20, E-F:20', 'A'], ['dijkstra', 'A-D:1, B-E:2, C-F:3', 'C']]) {
    const r = AL[k].input.parse(d, tg); if (r.err) { bad(k, 'data ekstrem ditolak', d, r.err); continue; } frameOk(k, AL[k].run(r.data, r.target), { data: r.data, target: r.target }); }
  console.log(`heap & dijkstra: ${n} jejak cocok dengan simulasi`);
}
[['heap', [['5, 3, ambil', ''], ['ambil, 4, 2', ''], ['1 2 3', ''], ['-, 7, pop', '']], [['5, 3', ''], ['ambil, ambil, ambil', ''], ['5, abc, 3', ''], ['100, 1, 2', ''], ['1,2,3,4,5,6,7,8,9,10,11', '']]],
 ['dijkstra', [['A-B:4, A-C:2', 'A'], ['ab:3 bc=5', 'c'], ['A-B:20, B-C:1', 'B']], [['A-B:4', 'A'], ['A-B:4, B-C:2', 'D'], ['A-B:0, B-C:2', 'A'], ['A-B:21, B-C:2', 'A'], ['A-B, B-C', 'A'], ['A-G:4, B-C:2', 'A'], ['A-B:4, B-A:3', 'A'], ['A-A:4, B-C:2', 'B'], ['A-B:4, B-C:2', '']]]].forEach(([k, ok, no]) => {
  ok.forEach(([d, t]) => { const r = AL[k].input.parse(d, t); if (r.err) bad(k, 'input sah ditolak', d, t, r.err); else { const f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); const r2 = AL[k].input.parse(f, String(r.target)); if (JSON.stringify(r2.data) !== JSON.stringify(r.data)) bad(k, 'fmt tidak bisa dibaca ulang', d); } });
  no.forEach(([d, t]) => { if (!AL[k].input.parse(d, t).err) bad(k, 'input salah diterima', d, t); });
  for (let i = 0; i < 200; i++) { const r = AL[k].input.acak(), f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); if (AL[k].input.parse(f, String(r.target)).err) bad(k, 'acak tidak sah', f, r.target); }
});

// ---------- Teknik lanjut: greedy, DP koin, knapsack 0/1, pencocokan string ----------
{
  let n = 0;
  // Pembanding koin minimum: BFS atas jumlah uang (cara lain dari tabel DP di lab)
  const minKoin = (koin, J) => { const d = { 0: 0 }, q = [0]; while (q.length) { const x = q.shift(); if (x === J) return d[x]; koin.forEach(c => { if (x + c <= J && d[x + c] === undefined) { d[x + c] = d[x] + 1; q.push(x + c); } }); } return null; };
  const koinAcak = (mk, mv) => { const k = 1 + rnd(mk), d = []; while (d.length < k) { const v = 1 + rnd(mv); if (!d.includes(v)) d.push(v); } return d.sort((a, b) => b - a); };
  for (let t = 0; t < 1500; t++) {
    const koin = koinAcak(6, t % 2 ? 12 : 99), J = 1 + rnd(60), F = AL.greedy.run(koin, J), last = F[F.length - 1].S;
    let sisa = J, b = 0; koin.forEach(c => { while (sisa >= c) { sisa -= c; b++; } });
    if (last.sisa !== sisa || last.banyak !== b || !!last.fail !== (sisa > 0)) bad('greedy', 'hasil salah', koin.join(','), J);
    if (last.cnt.reduce((a, c, i) => a + c * koin[i], 0) !== J - sisa) bad('greedy', 'jumlah koin tidak sama dengan uang', koin.join(','), J);
    const m = minKoin(koin, J); if ((last.opt ? last.opt.length : null) !== m || (last.opt && last.opt.reduce((a, c) => a + c, 0) !== J)) bad('greedy', 'cara terbaik salah', koin.join(','), J, m);
    if (t < 150) frameOk('greedy', F, { data: koin, target: J });
    const kd = koinAcak(4, 12), Jd = 1 + rnd(12), Fd = AL.koindp.run(kd, Jd), dp = Fd[Fd.length - 1].S.dp;
    for (let x = 0; x <= Jd; x++) { const want = minKoin(kd, x); if ((dp[x] === Infinity ? null : dp[x]) !== want) { bad('koindp', 'isi tabel salah', kd.join(','), Jd, x, dp[x], want); break; } }
    if (t < 150) frameOk('koindp', Fd, { data: kd, target: Jd });
    n += 2;
  }
  for (let t = 0; t < 1500; t++) {
    const k = 2 + rnd(3), it = Array.from({ length: k }, () => ({ b: 1 + rnd(8), v: 1 + rnd(99) })), W = 1 + rnd(8), data = it.map(x => `${x.b}:${x.v}`);
    const F = AL.ransel.run(data, W), last = F[F.length - 1].S;
    let best = 0; for (let m = 0; m < 1 << k; m++) { let bb = 0, vv = 0; it.forEach((x, i) => { if (m >> i & 1) { bb += x.b; vv += x.v; } }); if (bb <= W && vv > best) best = vv; }
    if (last.dp[k][W] !== best) bad('ransel', 'nilai terbaik salah', data.join(','), W, last.dp[k][W], best);
    const pb = last.pick.reduce((a, i) => a + it[i - 1].b, 0), pv = last.pick.reduce((a, i) => a + it[i - 1].v, 0);
    if (pb > W || pv !== best || new Set(last.pick).size !== last.pick.length) bad('ransel', 'barang yang dilacak salah', data.join(','), W, last.pick.join(','));
    if (t < 150) frameOk('ransel', F, { data, target: W });
    n++;
  }
  for (let t = 0; t < 1500; t++) {
    const al = ['AB', 'ABC', 'AaB1'][t % 3], len = 3 + rnd(14), txt = Array.from({ length: len }, () => al[rnd(al.length)]).join(''), m = 1 + rnd(Math.min(5, len)), s0 = rnd(len - m + 1);
    const pola = rnd(4) ? txt.slice(s0, s0 + m) : Array.from({ length: m }, () => al[rnd(al.length)]).join('');
    const F = AL.cocok.run(txt.split(''), pola), last = F[F.length - 1];
    const want = []; for (let i = 0; i + pola.length <= txt.length; i++) if (txt.slice(i, i + pola.length) === pola) want.push(i);
    if (JSON.stringify(last.S.found) !== JSON.stringify(want)) bad('cocok', 'posisi ketemu salah', txt, pola, last.S.found.join(','));
    let cmp = 0; for (let i = 0; i + pola.length <= txt.length; i++) { let j = 0; for (;;) { cmp++; if (txt[i + j] !== pola[j]) break; j++; if (j === pola.length) break; } }
    if (last.cnt.Perbandingan !== cmp) bad('cocok', 'banyak perbandingan salah', txt, pola);
    if (t < 150) frameOk('cocok', F, { data: txt.split(''), target: pola });
    n++;
  }
  for (const [k, d, tg] of [['greedy', '99, 98, 97, 96, 95, 1', '60'], ['greedy', '99, 98, 97, 96, 95, 94', '60'], ['greedy', '7, 5, 3', '59'], ['koindp', '12, 11, 10, 9', '12'], ['koindp', '12', '11'], ['ransel', '1:99, 2:98, 3:97, 4:96', '8'], ['ransel', '8:99, 8:99', '1'], ['cocok', 'ABCDEFGHIJKLMNOP', 'ABCDE'], ['cocok', 'AAAAAAAAAAAAAAAA', 'AAAAA']]) {
    const r = AL[k].input.parse(d, tg); if (r.err) { bad(k, 'data ekstrem ditolak', d, r.err); continue; } frameOk(k, AL[k].run(r.data, r.target), { data: r.data, target: r.target }); }
  console.log(`teknik lanjut: ${n} jejak greedy/DP/knapsack/pencocokan cocok dengan pembanding`);
}
[['greedy', [['25, 10, 5, 1', '30'], ['1 5 10 25', '60'], ['7', '1'], ['99, 98, 97, 96, 95, 94', '60']], [['25, 10', ''], ['25, 10', '0'], ['25, 10', '61'], ['25, 25', '30'], ['0, 5', '10'], ['100, 1', '5'], ['1, 2, 3, 4, 5, 6, 7', '9'], ['a, 2', '5'], ['', '5']]],
 ['koindp', [['4, 3, 1', '6'], ['12', '12'], ['5 2', '7']], [['4, 3, 1', '13'], ['13, 1', '5'], ['5, 4, 3, 2, 1', '6'], ['4, 4', '6'], ['4, 3', '0']]],
 ['ransel', [['1:1, 3:4, 4:5, 5:7', '7'], ['2/3 3/4', '5'], ['8:99, 1:1', '8']], [['1:1', '5'], ['1:1, 2:2, 3:3, 4:4, 5:5', '5'], ['0:5, 1:1', '3'], ['9:5, 1:1', '3'], ['1:0, 1:1', '3'], ['1:100, 1:1', '3'], ['1:1, 2:2', '9'], ['1:1, 2:2', '0'], ['1-1, 2:2', '3'], ['1:1, 2:2', '']]],
 ['cocok', [['ABABCABAB', 'ABAB'], ['abc', 'c'], ['A B A', 'AB'], ['Sinau2026', 'au2'], ['ABCDEFGHIJKLMNOP', 'ABCDE']], [['AB', 'A'], ['ABC', ''], ['ABC', 'ABCD'], ['ABCDEFGHIJKLMNOPQ', 'A'], ['AB-C', 'A'], ['ABCDEFG', 'ABCDEF'], ['ABC', 'A?']]]].forEach(([k, ok, no]) => {
  ok.forEach(([d, t]) => { const r = AL[k].input.parse(d, t); if (r.err) bad(k, 'input sah ditolak', d, t, r.err); else { const f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); const r2 = AL[k].input.parse(f, String(r.target)); if (JSON.stringify(r2.data) !== JSON.stringify(r.data)) bad(k, 'fmt tidak bisa dibaca ulang', d); } });
  no.forEach(([d, t]) => { if (!AL[k].input.parse(d, t).err) bad(k, 'input salah diterima', d, t); });
  for (let i = 0; i < 200; i++) { const r = AL[k].input.acak(), f = AL[k].input.fmt ? AL[k].input.fmt(r.data) : r.data.join(', '); if (AL[k].input.parse(f, String(r.target)).err) bad(k, 'acak tidak sah', f, r.target); }
});

// ---------- 1b. Program lengkap: dikompilasi g++ dan output-nya dicocokkan ----------
{
  const { execFile, execFileSync } = await import('node:child_process');
  const jalankan = (await import('node:util')).promisify(execFile);
  const os = await import('node:os');
  let gpp = true; try { execFileSync('g++', ['--version'], { stdio: 'ignore' }); } catch (e) { gpp = false; }
  if (!gpp) console.log('program lengkap: g++ tidak ada, kompilasi dilewati');
  else {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'al-cpp-'));
    const tugas = [];
    const OWN = { stack: [['5, 3, -, 8', ''], ['1, 2, 3, 4, 5, 6, -, -', ''], ['-, 4, -, -', '']], queue: [['4, 9, -, 2', ''], ['1, 2, 3, 4, 5, 6, -, 7, 8', ''], ['-, 4, -, -', '']],
      linked: [['12, 7, 25', '7'], ['12, 7', '12'], ['3, 3, 9', '42'], ['8, 1', '1']],
      bigo: [['1, 2, 64', ''], ['4, 8, 16, 32', '']], perulangan: [['0', ''], ['1', ''], ['6', '']], array2d: [['3 5 1; 2 8 4', ''], ['0 99; 99 0; 5 5; 1 2', ''], ['1 2 3 4 5; 6 7 8 9 10', '']], rekursi: [['1', ''], ['7', ''], ['4', '']], pointer: [['7, 3', ''], ['0, 98', ''], ['5, 5', '']], structsort: [['72, 90, 65, 88, 79', ''], ['50, 50, 50', ''], ['0, 100, 7, 7, 3, 99', '']],
      bst: [['50, 30, 70, 20, 40, 60, 80', '60'], ['10, 20, 30', '5'], ['5, 5, 3', '5']], hash: [['25, 35, 41, 15, 9, 19', '15'], ['25, 35, 5', '45'], ['9, 19, 29, 39', '39']],
      bfs: [['A-B, A-C, B-D, C-D, C-E, D-F, E-F', 'A'], ['H-A, G-H, B-C', 'B']],
      traversal: [['50, 30, 70, 20, 40, 60, 80', ''], ['10, 20, 30', ''], ['5, 3, 8, 1', '']],
      bsthapus: [['50, 30, 70, 20, 40, 60, 80', '50'], ['50, 30, 70, 20, 40, 60, 80', '20'], ['50, 30, 70, 60', '70'], ['50, 30, 70', '45'], ['50, 70, 60', '50'], ['5, 3, 8', '5']],
      kurung: [['{[(a+b)*c]}', ''], ['([)]', ''], ['(()', ''], ['())', ''], [')(', '']],
      heap: [['40, 25, 60, ambil, 50, 10, ambil, ambil', ''], ['ambil, 5, ambil', ''], ['1, 2, 3, 4, 5, 6, 7, 8, 9, 10', ''], ['10, 9, 8, ambil, ambil, ambil, ambil', '']],
      dijkstra: [['A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:2', 'A'], ['A-B:3, C-D:1', 'A'], ['B-D:7, D-F:1, B-F:9', 'F']],
      greedy: [['25, 10, 5, 1', '40'], ['4, 3, 1', '6'], ['5, 2', '6'], ['99', '5'], ['50, 20, 10, 5, 2, 1', '59']],
      koindp: [['4, 3, 1', '6'], ['5, 3', '7'], ['12, 11, 10, 9', '12'], ['1', '1']],
      ransel: [['1:1, 3:4, 4:5, 5:7', '7'], ['8:1, 7:2', '3'], ['1:99, 2:98, 3:97, 4:96', '8'], ['2:3, 2:3', '4']],
      cocok: [['ABABCABAB', 'ABAB'], ['AAAAAB', 'AAB'], ['abc', 'x'], ['AAAA', 'AA'], ['Sinau', 'Sinau']],
      postfix: [['5 3 + 2 *', ''], ['9 4 - 7 2 / *', ''], ['2 9 - 4 /', ''], ['3 7 -', ''], ['2 3 4 * +', '']], dfs: [['A-B, A-C, B-D, C-D, C-E, D-F, E-F', 'A'], ['A-H, H-B, B-G', 'G']] };
    for (const k of Object.keys(AL)) {
      const sample = OWN[k] ? OWN[k].map(([d, t]) => AL[k].input.parse(d, t)) : [[5, 1, 4, 2, 8], [7, 7, 3], [0, 99, 0, 99, 50, 1, 2, 3], [3, 1, 2]].flatMap(d0 => {
        const data = AL[k].sorted ? d0.slice().sort((p, q) => p - q) : d0;
        return (AL[k].target ? [data[1], 42] : [undefined]).map(target => ({ data, target }));
      });
      for (const { data, target, err } of sample) {
        if (err) { bad(k, 'contoh program tidak sah', err); continue; }
        tugas.push({ k, P: ctx.alProgram(AL[k], { data, target }) });
      }
    }
    await paralel(tugas, { buka: async () => {}, kerja: async (_, { k, P }, i) => {
      if (!/^#include <iostream>/.test(P.code) || !/int main\(\)/.test(P.code)) bad(k, 'program lengkap tanpa include/main');
      const src = path.join(dir, `${k}-${i}.cpp`), bin = path.join(dir, `${k}-${i}`);
      fs.writeFileSync(src, P.code);
      try {
        await jalankan('g++', ['-std=c++11', '-Wall', '-Werror', '-o', bin, src]);
        const out = (await jalankan(bin)).stdout.split('\n').map(l => l.trimEnd()).join('\n').trim();
        if (out !== P.out) bad(k, 'output program beda', JSON.stringify(out), '≠', JSON.stringify(P.out));
      } catch (e) { bad(k, 'gagal kompilasi', String(e.stderr || e.message).slice(0, 400)); }
    } });
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`program lengkap: ${tugas.length} program dikompilasi g++ dan output-nya cocok`);
  }
}

// ---------- 1b. Graf contoh BFS/DFS: simpul di lingkaran disusun tanpa sisi bersilang ----------
{
  const O = vm.runInContext('alGraphOrder', ctx);
  const silang = (ord, E) => { const pos = {}; ord.forEach((n, i) => { pos[n] = i; }); let c = 0;
    for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) { let [a, b] = E[i].split('-').map(v => pos[v]), [p, q] = E[j].split('-').map(v => pos[v]);
      if (a > b) [a, b] = [b, a]; if (p > q) [p, q] = [q, p]; if (new Set([a, b, p, q]).size < 4) continue; if ((a < p && p < b) !== (a < q && q < b)) c++; } return c; };
  const E = ['A-B', 'A-C', 'B-D', 'C-D', 'C-E', 'D-F', 'E-F'], ord = O([...'ABCDEF'], E);
  if (silang(ord, E)) bad('graf contoh masih punya sisi bersilang', ord.join(''));
  if (ord.length !== 6 || new Set(ord).size !== 6 || ord[0] !== 'A') bad('urutan simpul graf rusak', ord.join(''));
}

// ---------- 2. Browser ----------
const DIST = path.resolve(process.cwd(), process.env.ASTRO_OUT || 'dist');
const BASE = (process.env.ASTRO_BASE || (process.env.VERCEL ? '/' : '/aplikasi-belajar/')).replace(/\/?$/, '/');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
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
const URL0 = `http://127.0.0.1:${server.address().port}${BASE}`;
const { lib } = createRequire(path.resolve('../sumber/build.js'))('./build.js');
const sda = lib.find(c => c.id === 'struktur-data-algoritma');
// Pelajaran tanpa lab (mis. "Memilih Algoritma") dilewati di tes lab
const adaLab = m => m.materi.some(b => b.type === 'algo-lab');
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
  const errs = [];
  const bukaDesktop = async () => { const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); return p; };
  const page = await bukaDesktop();
  await page.goto(URL0 + '#/'); await page.waitForSelector('#mk-' + sda.id);
  const rows = await page.$$eval(`#mk-${sda.id} li`, l => l.length);
  if (rows !== sda.meetings.length) bad('beranda: jumlah pelajaran', rows);
  if (await page.$(`.peta th button:text("${sda.nama}")`)) bad('section ikut peta P1–P16');
  await paralel(sda.meetings.filter(adaLab), { buka: bukaDesktop, tutup: p => p.close(), kerja: async (page, m) => {
    await page.goto(URL0 + `#/c/${sda.id}/m/${m.id}`); await page.waitForSelector('.al');
    const step = () => page.$eval('.al .tabular-nums', e => e.textContent);
    await page.click('.al [data-act="next"]');
    if (!/Langkah 2 dari/.test(await step())) bad(m.id, 'Lanjut', await step());
    // Fokus dikembalikan ke blok lewat setTimeout setelah klik; tunggu dulu supaya tes panah tidak balapan.
    await page.waitForFunction(() => document.activeElement && document.activeElement.closest('[id^="blk-"]'));
    await page.keyboard.press('ArrowRight');
    if (!/Langkah 3 dari/.test(await step())) bad(m.id, 'panah kanan', await step());
    await page.keyboard.press('ArrowLeft');
    if (!/Langkah 2 dari/.test(await step())) bad(m.id, 'panah kiri', await step());
    await page.click('.al [data-act="lang"][data-arg="ps"]');
    if (await page.$$eval('.al .al-code .trc-cur', l => l.length) === 0) bad(m.id, 'pseudocode tidak menyala');
    // Tebak dulu: Lanjut terkunci sampai dijawab
    await page.click('.al [data-act="mode"][data-arg="tebak"]');
    for (let i = 0; i < 60; i++) {
      if (await page.$('.al .al-guess [data-act="ans"]:not([disabled])')) {
        if (!(await page.$eval('.al [data-act="next"]', e => e.disabled))) bad(m.id, 'Lanjut tidak terkunci saat menebak');
        // Rel juga terkunci: tombol kelompok setelah langkah ini tidak bisa dipakai melompat
        const cur = +(await step()).match(/Langkah (\d+)/)[1] - 1;
        // Satu pelajaran bisa punya lebih dari satu lab: rel yang diperiksa hanya milik lab pertama
        const rails = await page.$eval('.al', el => [...el.querySelectorAll('.al-rail')].map(e => ({ i: +e.dataset.arg, off: e.disabled })));
        if (rails.some(r => r.i > cur && !r.off)) bad(m.id, 'rel bisa melompati tebakan', JSON.stringify(rails));
        if (rails.some(r => r.i <= cur && r.off)) bad(m.id, 'rel ke belakang ikut terkunci');
        const later = rails.filter(r => r.i > cur).pop();
        if (later) {
          await page.$eval(`.al .al-rail[data-arg="${later.i}"]`, e => { e.disabled = false; e.click(); });
          if (+(await step()).match(/Langkah (\d+)/)[1] - 1 !== cur) bad(m.id, 'lompat paksa lewat rel tidak ditahan');
        }
        await page.click('.al .al-guess [data-act="ans"]'); break;
      }
      if (await page.$eval('.al [data-act="next"]', e => e.disabled)) break;
      await page.click('.al [data-act="next"]');
    }
    // Program lengkap: dibuka, berisi include + main + output, tetap terbuka saat pindah langkah
    await page.click('.al [data-act="full"]');
    const full = await page.$eval('.al .al-full', e => e.textContent);
    if (!/#include <iostream>/.test(full) || !/int main\(\)/.test(full) || !(await page.$('.al .al-out'))) bad(m.id, 'program lengkap tidak tampil');
    await page.click('.al [data-act="prev"]');
    if (!(await page.$('.al .al-out'))) bad(m.id, 'program lengkap tertutup saat pindah langkah');
    // Data sendiri: [isi, target, teks yang harus ada di program lengkap, isi yang harus ditolak]
    const algo = (m.materi.find(b => b.type === 'algo-lab') || {}).algo;
    const OWNS = {
      bigo: ['4, 8, 16', '', ['daftarN[] = {4, 8, 16}'], '5'],
      perulangan: ['5', '', ['int n = 5;'], '9'],
      array2d: ['3 5 1; 2 8 4', '', ['{3, 5, 1}', '{2, 8, 4}'], '1 2 3'],
      rekursi: ['5', '', ['int n = 5;'], '9'],
      pointer: ['9, 4', '', ['int a = 9, b = 4;'], '9, 10'],
      structsort: ['81, 64, 93', '', ['{"Ani", 81}', '{"Citra", 93}'], '1, 2'],
      bst: ['9, 4, 7, 1', '7', ['akar = sisip(akar, 9);', 'cari(akar, 7)'], '9'],
      hash: ['9, 4, 7, 1', '7', ['sisip(9);', 'cari(7)'], '9'],
      bfs: ['A-B, B-C, C-D', 'B', ["sambung('A', 'B');", "bfs('B' - 'A');"], 'A-A, B-C'],
      dfs: ['A-B, B-C, C-D', 'B', ["sambung('C', 'D');", "dfs('B' - 'A');"], 'A-B'],
      stack: ['9, 4, pop, 1', '', ['push(9);', 'push(4);', 'x = pop();', 'push(1);'], 'pop, pop, pop'],
      queue: ['9, 4, deq, 1', '', ['enqueue(9);', 'enqueue(4);', 'x = dequeue();', 'enqueue(1);'], '9, abc, 1'],
      linked: ['9, 4, 7, 1', '7', ['tambahBelakang(9);', 'hapus(7);'], '9'],
      traversal: ['9, 4, 7, 1', '', ['akar = sisip(akar, 9);', 'postorder(akar);'], '9, 9, 1'],
      bsthapus: ['9, 4, 7, 1', '4', ['akar = sisip(akar, 7);', 'akar = hapus(akar, 4);'], '9, 4'],
      kurung: ['(a[b]{c})', '', ['string s = "(a[b]{c})";'], 'a+b'],
      heap: ['9, 4, ambil, 1', '', ['sisip(9);', 'sisip(4);', 'ambil()', 'sisip(1);'], 'ambil, ambil, ambil'],
      dijkstra: ['A-B:3, B-C:4, A-C:9', 'B', ["sambung('A', 'B', 3);", "dijkstra('B' - 'A');"], 'A-B:3, B-C'],
      greedy: ['9, 4, 1', '17', ['int koin[] = {9, 4, 1};', 'koinGreedy(koin, n, 17)'], '9, 9'],
      koindp: ['5, 2', '9', ['int koin[] = {5, 2};', 'koinMinimum(koin, n, 9)'], '13, 1'],
      ransel: ['2:3, 3:4, 4:5', '5', ['tambah(2, 3);', 'ransel(5)'], '2:3'],
      cocok: ['XYXYX', 'XYX', ['string teks = "XYXYX";', 'string pola = "XYX";'], 'XY'] 
    }, OWN = OWNS[algo] || ['9, 4, 7, 1', '7', [m.id === 'pencarian-biner' ? '{1, 4, 7, 9}' : '{9, 4, 7, 1}'], '1, 2'];
    // Keyboard HP harus bisa mengetik isi yang sah: ada huruf → inputmode wajib text
    for (const [key, val] of [['data', OWN[0]], ['target', OWN[1]]]) {
      const im = await page.$eval(`.al input[data-key="${key}"]`, e => e.getAttribute('inputmode')).catch(() => null);
      if (im && /[A-Za-z]/.test(val) && im !== 'text') bad(m.id, `kotak ${key} memakai inputmode=${im} padahal isinya huruf`);
    }
    await page.fill('.al input[data-key="data"]', OWN[0]);
    if (await page.$('.al input[data-key="target"]')) await page.fill('.al input[data-key="target"]', OWN[1]);
    await page.press('.al input[data-key="data"]', 'Enter');
    if (!/Langkah 1 dari/.test(await step())) bad(m.id, 'data sendiri tidak dimulai ulang');
    if (await page.$('.al [role="alert"]')) bad(m.id, 'data sendiri yang sah ditolak', await page.$eval('.al [role="alert"]', e => e.textContent));
    if (!OWNS[algo]) { if (!(await page.$eval('.al svg', e => e.getAttribute('aria-label'))).includes(m.id === 'pencarian-biner' ? '1, 4, 7, 9' : '9, 4, 7, 1')) bad(m.id, 'data sendiri tidak dipakai'); }
    const fullTxt = await page.$eval('.al .al-full', e => e.textContent);
    OWN[2].forEach(t => { if (!fullTxt.includes(t)) bad(m.id, 'program lengkap tidak ikut data sendiri', t); });
    if (await page.$eval('.al input[data-key="data"]', e => e.value) !== (m.id === 'pencarian-biner' ? '1, 4, 7, 9' : OWN[0])) bad(m.id, 'isian data berubah setelah dijalankan', await page.$eval('.al input[data-key="data"]', e => e.value));
    await page.fill('.al input[data-key="data"]', OWN[3]);
    await page.click('.al button[type="submit"]');
    if (!(await page.$('.al [role="alert"]'))) bad(m.id, 'data salah tidak ditolak');
    // Acak menghasilkan data yang sah
    await page.click('.al [data-act="acak"]');
    if (await page.$('.al [role="alert"]') || !/Langkah 1 dari/.test(await step())) bad(m.id, 'Acak gagal');
    // Sampai selesai (diklik dari dalam halaman; klik sungguhan sudah diuji di atas)
    await page.evaluate(async () => {
      for (let i = 0; i < 400; i++) { const nx = document.querySelector('.al [data-act="next"]'); if (nx.disabled) break; nx.click(); await new Promise(requestAnimationFrame); }
    });
  } });
  // Pelajaran dengan dua lab (Perulangan): lab kedua juga harus bisa dipakai, dan tautan internal ke ALP P6/P7 tampil sebagai tautan
  {
    const m = sda.meetings.find(x => x.materi.filter(b => b.type === 'algo-lab').length > 1);
    if (!m) bad('tidak ada pelajaran dengan dua lab');
    else {
      await page.goto(URL0 + `#/c/${sda.id}/m/${m.id}`); await page.waitForSelector('.al');
      const labs = page.locator('.al');
      if (await labs.count() !== 2) bad(m.id, 'jumlah lab', await labs.count());
      const L2 = labs.nth(1), step2 = () => L2.locator('.tabular-nums').textContent();
      await L2.locator('[data-act="next"]').click();
      if (!/Langkah 2 dari/.test(await step2())) bad(m.id, 'lab kedua: Lanjut', await step2());
      if (!/Langkah 1 dari/.test(await labs.nth(0).locator('.tabular-nums').textContent())) bad(m.id, 'lab pertama ikut bergerak');
      await L2.locator('[data-act="mode"][data-arg="tebak"]').click();
      for (let i = 0; i < 20 && !(await L2.locator('.al-guess [data-act="ans"]:not([disabled])').count()); i++) await L2.locator('[data-act="next"]').click();
      if (!(await L2.locator('[data-act="next"]').isDisabled())) bad(m.id, 'lab kedua: Lanjut tidak terkunci saat menebak');
      await L2.locator('.al-guess [data-act="ans"]').first().click();
      if (await L2.locator('[data-act="next"]').isDisabled()) bad(m.id, 'lab kedua: Lanjut tetap terkunci setelah menjawab');
      await L2.locator('input[data-key="data"]').fill('3, 3, 1');
      await L2.locator('button[type="submit"]').click();
      await L2.locator('[data-act="full"]').click();
      const t = await L2.locator('.al-full').textContent();
      if (!t.includes('{3, 3, 1}') || !t.includes('Pasangan kembar: 1') || !t.includes('Perbandingan: 3')) bad(m.id, 'lab kedua: program lengkap tidak ikut data sendiri', t.slice(-200));
      await L2.locator('[data-act="acak"]').click();
      if (await L2.locator('[role="alert"]').count()) bad(m.id, 'lab kedua: Acak gagal');
      const hrefs = await page.$$eval('.article a[href^="#/c/"]', l => l.map(a => a.getAttribute('href')));
      for (const h of ['#/c/algoritma-pemrograman/m/p6', '#/c/algoritma-pemrograman/m/p7', '#/c/struktur-data-algoritma/m/big-o']) if (!hrefs.includes(h)) bad(m.id, 'tautan internal tidak tampil', h);
      await page.click('.article a[href="#/c/algoritma-pemrograman/m/p6"]');
      await page.waitForFunction(() => location.hash.includes('/m/p6'));
    }
    // Arah sebaliknya: ALP P6 dan P7 menautkan ke pelajaran Perulangan
    for (const p of ['p6', 'p7']) {
      await page.goto(URL0 + `#/c/algoritma-pemrograman/m/${p}`); await page.waitForSelector('main');
      await page.waitForTimeout(300);
      if (!(await page.$('a[href="#/c/struktur-data-algoritma/m/perulangan"]'))) bad('ALP', p, 'tidak menautkan ke pelajaran Perulangan');
    }
  }
  // Keterbacaan gambar: teks tidak bergaris tepi (tebal menggumpal), tidak terlalu kecil, tidak keluar gambar,
  // dan tidak saling menumpuk. Diperiksa di setiap langkah, di HP (gambar mengecil) dan di desktop.
  // Seluruh langkah ditelusuri dari dalam halaman: per langkah hanya menunggu gambarnya selesai ditata, bukan bolak-balik ke Playwright.
  const telusur = async ({ li, desktop }) => {
    const bingkai = async n => { for (; n; n--) await new Promise(requestAnimationFrame); };
    const temu = new Set(), lab = () => document.querySelectorAll('.al')[li];
    const gambar = () => [...document.querySelectorAll('.al-stage svg')].flatMap((s, li) => {
      const o = [], sb = s.getBoundingClientRect(), sc = sb.width / s.viewBox.baseVal.width;
      const ts = [...s.querySelectorAll('text')].filter(t => t.textContent.trim() && t.getBoundingClientRect().width)
        .map(t => ({ t: t.textContent.trim(), b: t.getBoundingClientRect(), px: parseFloat(getComputedStyle(t).fontSize) * sc, st: getComputedStyle(t).stroke }));
      ts.forEach(x => {
        if (x.st !== 'none') o.push(`teks bergaris tepi "${x.t}"`);
        if (x.px < 8.9) o.push(`teks terlalu kecil ${x.px.toFixed(1)}px "${x.t}"`);
        if (x.b.left < sb.left - 1 || x.b.right > sb.right + 1 || x.b.top < sb.top - 1 || x.b.bottom > sb.bottom + 1) o.push(`teks keluar gambar "${x.t}"`);
      });
      for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) { const p = ts[i].b, q = ts[j].b;
        if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 2) o.push(`teks menumpuk "${ts[i].t}" / "${ts[j].t}"`); }
      return o.map(x => `lab ${li + 1}: ${x}`);
    });
    let langkah = 0;
    for (let k = 0; k < 400; k++) {
      await bingkai(3); // alCodeFocus menunggu 1 bingkai, alSettle 2 bingkai
      gambar().forEach(x => temu.add(x)); langkah++;
      // Nama dan isi kartu variabel tidak terpotong
      [...document.querySelectorAll('.al-var-k, .al-var-v')].filter(e => e.scrollWidth > e.clientWidth + 1).forEach(e => temu.add(`kartu variabel terpotong: ${e.textContent}`));
      if (desktop) {
        // Panel kode yang dibatasi tingginya harus memperlihatkan (baris pertama dari) baris yang sedang jalan
        const pre = lab().querySelector('.al-code'), on = pre.querySelector('.trc-cur');
        if (on) { const a = pre.getBoundingClientRect(), b = on.getBoundingClientRect(); if (b.top < a.top - 1 || b.bottom > a.bottom + 1) temu.add(`lab ${li + 1}: baris kode yang jalan tersembunyi di panel kode`); }
      }
      const nx = lab().querySelector('[data-act="next"]'); if (nx.disabled) break; nx.click();
    }
    const [, k, n] = /Langkah (\d+) dari (\d+)/.exec(lab().querySelector('.tabular-nums').textContent);
    return { temu: [...temu], langkah, k: +k, n: +n };
  };
  const N8 = '99, 1, 98, 2, 97, 3, 96, 4';
  const XL = { linear: [N8, '4'], biner: [N8, '4'], bubble: [N8], selection: [N8], insertion: [N8], merge: [N8], quick: [N8], array1d: [N8], kembar: [N8],
    stack: ['1, 2, 3, 4, 5, 6, pop, pop, pop, pop'], queue: ['1, 2, 3, 4, 5, 6, deq, 7, 8, deq'], linked: ['99, 98, 97, 96, 95, 94', '94'],
    bigo: ['1, 8, 16, 32, 64'], array2d: ['99 98 97 96 95; 1 2 3 4 5; 50 51 52 53 54; 7 8 9 10 11'], rekursi: ['7'], perulangan: ['6'], pointer: ['98, 0'], structsort: ['100, 0, 99, 1, 98, 2'],
    bst: ['10, 20, 30, 40, 50, 60, 70, 80', '80'], hash: ['9, 19, 29, 39, 49, 59, 69, 79', '79'], bfs: ['A-B, B-C, C-D, D-E, E-F, F-G, G-H, A-H, B-G, C-F', 'D'], dfs: ['A-B, B-C, C-D, D-E, E-F, F-G, G-H, A-H, B-G, C-F', 'D'],
    traversal: ['1, 2, 3, 4, 5, 6, 7, 8'], bsthapus: ['8, 7, 6, 5, 4, 3, 2, 1', '1'], kurung: ['(((((((((((((((('], postfix: ['1 2 3 4 5 6 + + + + +'],
    heap: ['99, 98, 97, 96, 95, 94, 93, 92, 91, 90'], greedy: ['99, 98, 97, 96, 95, 1', '60'], koindp: ['12, 11, 10, 9', '12'], ransel: ['1:99, 2:98, 3:97, 4:96', '8'], cocok: ['ABCDEFGHIJKLMNOP', 'ABCDE'], dijkstra: ['A-B:20, A-C:20, A-D:20, A-E:20, A-F:20, B-C:20, B-D:20, C-E:20, D-F:20, E-F:20', 'A'] };
  const lupa = Object.keys(AL).filter(k => !XL[k]); if (lupa.length) bad('data terpanjang belum didaftarkan untuk', lupa.join(', '));
  const UKURAN = [['HP', { width: 360, height: 800 }], ['desktop', { width: 1280, height: 900 }]];
  let total = 0;
  for (const [nama, vp] of UKURAN) await paralel(sda.meetings.filter(adaLab), {
    buka: async () => { const pg = await browser.newPage({ viewport: vp, reducedMotion: 'reduce' }); pg.on('pageerror', e => errs.push(e.message)); return pg; },
    tutup: pg => pg.close(),
    kerja: async (pg, m) => {
      await pg.goto(URL0 + `#/c/${sda.id}/m/${m.id}`); await pg.waitForSelector('.al'); await pg.evaluate(() => document.fonts.ready);
      if (nama === 'HP') { const w = await pg.evaluate(() => document.documentElement.scrollWidth); if (w > vp.width) bad(m.id, 'HP melebar', w); }
      const temu = new Set(), labs = pg.locator('.al'), algos = m.materi.filter(b => b.type === 'algo-lab').map(b => b.algo);
      if (await labs.count() !== algos.length) bad(m.id, nama, 'jumlah lab', await labs.count());
      for (let li = 0; li < algos.length; li++) for (const xl of [null, XL[algos[li]]]) {
        const L = labs.nth(li);
        if (xl === undefined) continue;
        // Putaran kedua: data terpanjang/terbesar yang masih diterima, supaya gambar tetap muat untuk isian pengguna
        if (xl) { await L.locator('input[data-key="data"]').fill(xl[0]); if (xl[1] != null) await L.locator('input[data-key="target"]').fill(xl[1]); await L.locator('button[type="submit"]').click();
          if (await L.locator('[role="alert"]').count()) { temu.add(`lab ${li + 1}: data terpanjang ditolak ${xl[0]}`); continue; } }
        // Satu klik sungguhan per lab memastikan tombolnya bisa ditekan di ukuran layar ini; sisanya ditelusuri dari dalam halaman
        else { await L.locator('[data-act="next"]').click(); await L.locator('[data-act="prev"]').click(); }
        const h = await pg.evaluate(telusur, { li, desktop: nama === 'desktop' });
        h.temu.forEach(x => temu.add(x)); total += h.langkah;
        if (h.k !== h.n || h.langkah !== h.n) bad(m.id, nama, `lab ${li + 1}: hanya ${h.langkah} dari ${h.n} langkah diperiksa`);
      }
      // Catatan: hanya judulnya yang huruf besar dan berdiri sendiri; teks tebal di isinya tetap sebaris.
      const nb = await pg.evaluate(() => [...document.querySelectorAll('.al-note .rich b')].filter(b => getComputedStyle(b).display !== 'inline').length);
      if (nb) temu.add(`${nb} teks tebal di catatan tidak sebaris`);
      [...temu].slice(0, 6).forEach(x => bad(m.id, nama, x));
    } });
  console.log(`gambar lab: ${total} langkah diperiksa di HP dan desktop`);
  if (errs.length) bad('galat di browser', errs.slice(0, 5));
} finally { await browser.close(); server.close(); }
if (fail) { console.error(`algo-lab: ${fail} masalah`); process.exit(1); }
console.log('algo-lab: semua lolos');
