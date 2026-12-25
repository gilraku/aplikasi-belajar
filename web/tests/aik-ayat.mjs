// Memeriksa semua ayat berharakat di AIK: bacaannya (huruf, harakat, tasydid, tanwin, panjang) harus sama dengan
// teks Utsmani di bantu/ayat-utsmani.json, dan hurufnya tidak memakai kode yang salah tampil di font situs.
// Teks situs memakai Mushaf Standar Indonesia (npm quran-kemenag), pembandingnya dari sumber lain (npm quran-json 3.1.2).
// Ayat baru: salin teks Utsmaninya ke ayat-utsmani.json dengan kunci "surah:ayat", dari quran-json, bukan diketik.
// Jalankan: node tests/aik-ayat.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
const { lib } = createRequire(import.meta.url)('../../sumber/build.js');
const UTSMANI = JSON.parse(fs.readFileSync(new URL('./bantu/ayat-utsmani.json', import.meta.url), 'utf8'));
const fails = [];

const VOKAL = { '\u064E': 'a', '\u064F': 'u', '\u0650': 'i', '\u064B': 'an', '\u064C': 'un', '\u064D': 'in' };
const TANWIN = { '\u064E': '\u064B', '\u064F': '\u064C', '\u0650': '\u064D' };
// Ubah satu ayat menjadi daftar bunyi per kata. Kedua mushaf mengeja dengan cara berbeda, tetapi bunyinya harus sama.
function bunyi(t, utsmani) {
  if (utsmani) t = t.replace(/\u065E/g, '\u064C').replace(/\u0656/g, '\u064D').replace(/\u0657/g, '\u064B') // kode tanwin terbuka
    .replace(/([\u064E-\u0650])[\u06E2\u06ED]/g, (_, v) => TANWIN[v]);                                          // tanwin iqlab
  else t = t.replace(/\u0656/g, '\u0650L').replace(/\u0657/g, '\u064FL');                                       // kasrah tegak, damah terbalik
  t = t.replace(/أٓ/g, 'ءَ\u0670').replace(/[\u06E5-\u06E7]/g, 'L').replace(/[\u06D6-\u06DE\u06DF\u06E0\u06E2\u06E8\u06EA-\u06ED\u0640]/g, '')
    .replace(/[\u0652\u06E1\u0653\u06E4]/g, '').replace(/[أإؤئ\u0654\u0655]/g, 'ء').replace(/[يى]ء/g, 'ء').replace(/ء+/g, 'ء')
    .replace(/ٱ/g, '\u0001').replace(/ى/g, 'ي').replace(/ة/g, 'ت').replace(/ءَا/g, 'ءَ\u0670');
  if (!utsmani) t = t.replace(/اٰ/g, 'ءَ\u0670').replace(/\u0651\u0670/g, '\u0651\u064E\u0670')
    .replace(/([ب-ي])\u0670/g, '$1\u064E\u0670'); // alif kecil selalu di atas huruf yang dibaca panjang
  return t.replace(/\u00a0/g, ' ').trim().split(/\s+/).filter(Boolean).map(k => {
    const h = []; let o = '';
    for (const c of k) {
      if (/[\u0621-\u063A\u0641-\u064A\u0001L]/.test(c)) { h.push({ c, v: '', s: '', d: '' }); continue; }
      const x = h[h.length - 1];
      if (!x) h.push({ c: '?', v: c, s: '', d: '' });
      else if (c === '\u0651') x.s = '~';
      else if (c === '\u0670') x.d = ':';
      else x.v += VOKAL[c] || `<${c.codePointAt(0).toString(16)}>`;
    }
    if (h[0]) h[0].s = ''; // tasydid idgham di awal kata hanya ditulis di sebagian mushaf
    h.forEach((x, i) => {
      if (x.c === '\u0001') return;
      if (x.c === 'L') { o += ':'; return; }
      if (x.c === 'ا') { if (x.v) o += 'ء' + x.v + x.d; else if (/a$/.test(o)) o += ':'; return; }
      if (/[وي]/.test(x.c) && !x.v && !x.s) {
        if (x.d) { if (/a$/.test(o)) o += ':'; return; }
        if (/a:$/.test(o) || (x.c === 'و' && /u$/.test(o)) || (x.c === 'ي' && /i$/.test(o)) || (x.c === 'ي' && /a$/.test(o) && i === h.length - 1)) { o += ':'; return; }
      }
      o += x.c + x.s + x.v + x.d;
    });
    return o.replace(/::+/g, ':').replace(/^([وفلكب]a):(?=[^aiu]([^aiu]|~))/, '$1').replace(/an[:ي]$/, 'an').replace(/ل~a:ه/, 'ل~aه').replace(/^ءaل/, 'ل');
  });
}

let ayat = 0;
const periksa = (teks, surah, dari, sampai, letak) => {
  const bagian = teks.split('۝');
  if (bagian.length !== sampai - dari + 1) return fails.push(`${letak}: jumlah ayat tidak sesuai dengan sumbernya`);
  bagian.forEach((b, i) => {
    const kunci = `${surah}:${dari + i}`; ayat++;
    if (!UTSMANI[kunci]) return fails.push(`${letak}: ${kunci} belum ada di bantu/ayat-utsmani.json`);
    const kita = bunyi(b), asli = bunyi(UTSMANI[kunci], true);
    // kutipan boleh sebagian ayat, tetapi kata-katanya harus berurutan
    if (!asli.some((_, k) => kita.every((x, j) => x === asli[k + j]))) {
      const k = asli.map((_, k) => kita.filter((x, j) => x === asli[k + j]).length), m = k.indexOf(Math.max(...k));
      fails.push(`${letak} (${kunci}): ${kita.map((x, j) => (x === asli[m + j] ? '' : `${x} ≠ ${asli[m + j]}`)).filter(Boolean).slice(0, 4).join(' | ')}`);
    }
  });
};
// Kode huruf yang tampil salah atau terlepas dari hurufnya
const SALAH = [[/[\u065E\u06E1]/, 'kode khusus font Madinah (tanwin terbuka atau sukun)'], [/(^|[\s\u00a0>"(])[\u064B-\u0652\u0670]/, 'harakat tanpa huruf'],
  [/[^\u00a0][\u06D6-\u06DC]/, 'tanda waqaf harus didahului spasi tak terputus (\\u00a0) supaya tidak menimpa harakat'], [/[\u06D6-\u06DC][\u0621-\u064A]/, 'tanda waqaf menempel di awal kata'], [/[\u06D5\u06DE\u08D6]/, 'tanda baca mushaf yang tidak ikut dikutip'], [/[\u064B-\u0650]{2}/, 'dua harakat pada satu huruf']];
const telusuri = (v, letak) => {
  if (typeof v === 'string') { for (const [re, ket] of SALAH) if (re.test(v)) fails.push(`${letak}: ${ket}`); return; }
  if (!v || typeof v !== 'object') return;
  const m = v.arab && /\[(\d+)\]: (\d+)(?:–(\d+))?/.exec(v.sumber || '');
  if (m) periksa(v.arab, +m[1], +m[2], +(m[3] || m[2]), letak);
  for (const k in v) telusuri(v[k], `${letak}/${k}`);
};
for (const m of lib.find(c => c.id === 'aik').meetings) telusuri(m, m.id);
const hafalan = lib.find(c => c.id === 'aik').meetings.find(m => m.id === 'p15').materi.find(b => b.type === 'lab-hafalan');
for (const a of hafalan.ayat) periksa(a.potong.flatMap(p => p.kata).join(' '), 2, a.no, a.no, `p15/${a.no}`);

if (ayat < 60) fails.push(`hanya ${ayat} ayat yang ditemukan`);
if (fails.length) { console.error(`aik-ayat: ${fails.length} masalah\n  ` + fails.join('\n  ')); process.exit(1); }
console.log(`✓ aik-ayat: ${ayat} kutipan ayat sama bacaannya dengan mushaf`);
