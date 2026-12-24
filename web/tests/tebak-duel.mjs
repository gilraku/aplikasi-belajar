// Tes blok "tebak", "duel", dan "balapan" (src/scripts/duel.js).
// 1. Hitungan langkah balapan = kode C++ di lab (penghitung AL_ALGO), hasilnya terurut, dan setiap bingkai utuh.
// 2. Jawaban, tabel hasil, dan alasan di materi dihitung ulang dari datanya.
// 3. Di browser: tebak salah/benar, langkah maju mundur, langsung ke hasil, ulangi, balapan, datamu sendiri,
//    gerak dikurangi, mode gelap, dan tidak ada yang keluar dari layar HP.
// Jalankan: npm run build && node tests/tebak-duel.mjs
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

let cek = 0;
const fails = [];
const ok = (syarat, ...ket) => { cek++; if (!syarat) { fails.push(ket.join(' ')); if (fails.length < 40) console.error('  ✗ ' + ket.join(' ')); } };
const baca = f => fs.readFileSync(path.resolve('src/scripts', f), 'utf8');

// ---------- 1. Pencatat langkah ----------
const ctx = { esc: String, rich: String, hlCpp: String, act: () => '', window: { addEventListener() {} }, document: { addEventListener() {} } };
vm.createContext(ctx);
vm.runInContext(baca('algo-lab.js') + '\n' + baca('duel.js') + ';this.AL = AL_ALGO; this.rekam = blRekam; this.ALG = BL_ALG; this.buat = blBuat; this.alasan = blAlasan;', ctx);
const { AL, rekam, ALG, buat, alasan } = ctx, KUNCI = Object.keys(ALG);
// Data acak berbenih tetap supaya kegagalan bisa diulang
let benih = 20261224; const acak = m => { benih = (benih * 1103515245 + 12345) % 2147483648; return Math.floor(benih / 2147483648 * m); };
const sets = Array.from({ length: 200 }, (_, i) => {
  const m = i % 5, a = Array.from({ length: 3 + i % 30 }, () => 1 + acak(m === 4 ? 4 : 99));
  return m === 1 ? a.sort((x, y) => x - y) : m === 2 ? a.sort((x, y) => y - x) : a;
});
const hasil = sets.map(a => KUNCI.map(k => rekam(a, k)));
sets.forEach((a, i) => {
  const urut = a.slice().sort((x, y) => x - y).join();
  KUNCI.forEach((k, j) => {
    const r = hasil[i][j], f = r.F[r.T], lab = AL[k].run(a.slice()), c = lab[lab.length - 1].cnt, di = `${k} [${a}]`;
    ok(r.hasil.join() === urut && f.arr.map(x => a[x]).join() === urut && f.inv === 0, di, 'hasil tidak terurut');
    ok(f.at.every(v => v < 100) && new Set(f.at).size === a.length, di, 'batang tidak kembali ke array');
    ok(r.T === r.c + r.s, di, 'langkah bukan perbandingan + salinan');
    ok(c.Perbandingan === r.c, di, `perbandingan ${r.c}, di lab ${c.Perbandingan}`);
    if (c.Pertukaran != null) ok(c.Pertukaran === r.tukar, di, `pertukaran ${r.tukar}, di lab ${c.Pertukaran}`);
    ok(r.F.every((x, t) => x.c + x.s === t), di, 'ada langkah yang terlewat');
  });
});
// Kode C++ yang ditampilkan di lab dikompilasi dengan tipe angka yang menghitung perbandingan dan salinannya sendiri
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'balapan-'));
  const kode = KUNCI.map(k => `namespace X${k} {\n${AL[k].code.cpp.join('\n').replace(/int a\[\]/g, 'N a[]').replace('int tmp[100], i = l', 'N tmp[100]; int i = l').replace(/int (tmp|key|pivot) =/g, 'N $1 =')}\n}`).join('\n');
  fs.writeFileSync(path.join(dir, 'u.cpp'), `#include <cstdio>
#include <utility>
using namespace std;
long C, S;
struct N { int v; N(int x = 0) : v(x) {} N(const N& o) : v(o.v) { S++; } N& operator=(const N& o) { v = o.v; S++; return *this; } };
bool operator<(const N& a, const N& b) { C++; return a.v < b.v; }
bool operator>(const N& a, const N& b) { C++; return a.v > b.v; }
bool operator<=(const N& a, const N& b) { C++; return a.v <= b.v; }
${kode}
int main() { int n; while (scanf("%d", &n) == 1) { static int d[99]; for (int i = 0; i < n; i++) scanf("%d", d + i); N a[99];
${KUNCI.map(k => `for (int i = 0; i < n; i++) a[i].v = d[i]; C = S = 0; X${k}::${AL[k].call}; printf("%ld %ld ", C, S);`).join('\n')}
puts(""); } }`);
  execFileSync('g++', ['-O1', '-o', path.join(dir, 'u'), path.join(dir, 'u.cpp')], { stdio: 'pipe' });
  const out = execFileSync(path.join(dir, 'u'), { input: sets.map(a => a.length + ' ' + a.join(' ')).join('\n') }).toString().trim().split('\n');
  ok(out.length === sets.length, 'keluaran C++ tidak lengkap');
  out.forEach((l, i) => { const v = l.trim().split(/\s+/).map(Number); KUNCI.forEach((k, j) => ok(v[2 * j] === hasil[i][j].c && v[2 * j + 1] === hasil[i][j].s, `${k} [${sets[i]}]`, `C++ ${v[2 * j]}+${v[2 * j + 1]}, balapan ${hasil[i][j].c}+${hasil[i][j].s}`)); });
  fs.rmSync(dir, { recursive: true });
}
// Pernyataan di pelajaran "Balapan Sorting" berlaku untuk setiap data yang bisa muncul, bukan hanya sekali coba
for (let i = 0; i < 100; i++) {
  const T = (k, d) => rekam(d, k).T; let d;
  for (const n of [8, 16, 32]) {
    d = buat('urut', n); ok(T('bubble', d) === T('selection', d), 'data urut: bubble dan selection harus seri', n);
    d = buat('hampir', n); ok(KUNCI.every(k => T('insertion', d) <= T(k, d)), 'data hampir urut: insertion harus paling hemat', d);
    for (const kind of ['acak', 'hampir', 'urut', 'balik', 'kembar']) {
      d = buat(kind, n); ok(d.length === n && d.every(v => v >= 1 && v <= 99), 'data', kind, d);
      ok(T('bubble', d) >= T('selection', d), 'bubble mengalahkan selection', d);
      KUNCI.forEach(k => { const r = rekam(d, k), t = alasan(k, r, d, kind); ok(t.length > 40 && !/undefined|NaN/.test(t), 'alasan', k, kind, t); });
    }
  }
  d = buat('balik', 8); ok(T('selection', d) < T('merge', d), 'terbalik n = 8: selection harus menang', d);
  d = buat('balik', 32); ok(T('merge', d) < T('selection', d), 'terbalik n = 32: merge harus menang', d);
  for (const kind of ['acak', 'urut']) ok(rekam(buat(kind, 32), 'merge').s === 320, 'merge n = 32 harus 320 salinan');
}
console.log(`tebak-duel: ${cek} pemeriksaan hitungan selesai`);

// ---------- 2. Isi materi ----------
const { lib } = createRequire(path.resolve('../sumber/build.js'))('./build.js');
const found = [];
for (const c of lib) for (const m of c.meetings) (m.materi || []).forEach(b => { if (b && ['tebak', 'duel', 'balapan'].includes(b.type)) found.push({ c: c.id, m: m.id, b }); });
for (const c of ['algoritma-pemrograman', 'sif002-basis-data', 'pemrograman-web-dinamis', 'dasar-sistem-informasi'])
  for (const t of ['tebak', 'duel']) ok(found.some(x => x.c === c && x.b.type === t), `${c} belum punya blok ${t}`);
const depan = s => Number(String(s).match(/\d+/)[0]);
for (const { c, m, b } of found) {
  const di = `${c}/${m} "${b.title}"`, benar = b.opts && b.opts[b.ans];
  if (b.sort) {
    const [x, y] = b.sort.algo.map(k => rekam(b.sort.data, k).T);
    ok(b.ans === (x === y ? 2 : x < y ? 0 : 1) && b.menang === (x === y ? undefined : +(x > y)), di, 'pemenang tidak sesuai hitungan', x, y);
    [x, y].forEach(v => ok(b.why.includes(`<strong>${v}</strong>`), di, 'alasan tidak menyebut', v));
  }
  if (b.type === 'duel' && b.kolom) {
    const [ki, ka] = ['kiri', 'kanan'].map(k => b.langkah.flatMap(x => x[k]));
    ok(depan(benar) === ka.length, di, `jawaban ${benar}, tabel berisi ${ka.length} baris`);
    ok(ka.filter(r => !r.includes('NULL')).join(';') === ki.join(';'), di, 'LEFT JOIN tanpa baris NULL harus sama dengan INNER JOIN');
  }
  if (b.tabel) {
    const lolos = b.tabel.baris.map((r, i) => r[1] >= 2020 || r[2] >= 3 ? i : -1).filter(i => i >= 0);
    ok(b.langkah.flatMap(x => x.ok || []).join() === lolos.join() && depan(benar) === lolos.length && b.langkah.at(-1).out.startsWith(lolos.length + ' '), di, 'baris yang lolos tidak sesuai syarat');
    ok(b.tabel.baris.filter(r => r[1] >= 2020 && r[2] >= 3).length === 2, di, 'hasil AND harus 2 baris');
  }
  if (b.array) {
    const K = depan(b.desc.match(/K = \d+/)[0]), at = b.array.indexOf(K);
    ok(depan(benar) === at + 1 && b.langkah.at(-1).out === String(at) && b.langkah.filter(x => (x.on || []).length).length === at + 1, di, 'banyak perbandingan tidak sesuai data');
  }
}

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
const URL0 = `http://127.0.0.1:${server.address().port}${BASE}`;
const FOTO = process.env.FOTO; // folder untuk menyimpan tangkapan layar (opsional)
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
  for (const [nama, vw, diam, gelap] of [['hp', 360, false, false], ['desktop', 1280, true, true], ['desktop-gerak', 1280, false, false]]) {
    const c = await browser.newContext({ viewport: { width: vw, height: 844 }, deviceScaleFactor: FOTO ? 2 : 1, reducedMotion: diam ? 'reduce' : 'no-preference' });
    await c.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const page = await c.newPage(); let cur = '';
    // HP memakai huruf cadangan yang lebar: tampilan tetap harus muat saat font situs belum atau gagal dimuat
    if (nama === 'hp') await page.addInitScript(() => addEventListener('DOMContentLoaded', () => { const x = document.createElement('style'); x.textContent = '.td *, .bl * { font-family: "DejaVu Sans", Verdana, sans-serif !important; letter-spacing: .02em !important; }'; document.head.append(x); }));
    page.on('pageerror', e => ok(false, `${cur}: error JS: ${e.message}`));
    for (const { c: cid, m, b } of found) {
      cur = `${cid}/${m} "${b.title}" @${nama}`;
      await page.goto(`${URL0}#/c/${cid}/m/${m}/materi`);
      await page.waitForFunction(() => document.querySelector('#appMain') && !document.querySelector('#appMain .animate-spin'), null, { timeout: 15000 });
      if (gelap) await page.evaluate(() => document.documentElement.classList.add('dark'));
      const blk = page.locator('#appMain [id^="blk-"]').filter({ has: page.locator('h3', { hasText: b.title }) }).filter({ has: page.locator('.td, .bl') });
      if (await blk.count() !== 1) { ok(false, `${cur}: blok tidak ditemukan (${await blk.count()})`); continue; }
      const foto = async k => { if (FOTO) await blk.screenshot({ path: path.join(FOTO, `${nama}-${m}-${b.type}-${k}.png`) }); };
      const lebar = async k => {
        const w = await blk.evaluate(el => ({ hal: document.documentElement.scrollWidth - innerWidth, luber: [...el.querySelectorAll('*')].filter(x => x.getClientRects().length && !x.closest('svg') && x.getBoundingClientRect().right > el.getBoundingClientRect().right + 1).map(x => x.className).slice(0, 3), geser: [...el.querySelectorAll('.td-tw, .td-kode, .bl-lane, .bl-box')].filter(x => x.scrollWidth > x.clientWidth + 1).map(x => x.className) }));
        ok(w.hal <= 0 && !w.luber.length && !w.geser.length, cur, k, 'keluar dari layar', JSON.stringify(w));
        const kecil = await blk.evaluate(el => [...el.querySelectorAll('.td button, .td-btn, .bl button, .bl select')].filter(x => x.getClientRects().length && x.getBoundingClientRect().height < 43.5).map(x => x.textContent));
        ok(!kecil.length, cur, k, 'tombol lebih pendek dari 44px', kecil.join('|'));
      };
      if (b.type === 'balapan') { await balapan(page, blk, cur, diam, foto, lebar); continue; }
      const opsi = blk.locator('[data-act="pilih"]'), why = blk.locator('.td-why'), say = blk.locator('.td-say'), klik = a => blk.locator(`[data-act="${a}"]`).click();
      ok(await opsi.count() === b.opts.length && !await why.count() && !await blk.locator('.td-foot').isVisible(), cur, 'keadaan awal');
      ok(!(await blk.innerText()).includes(b.langkah ? String(b.langkah.at(-1).say).replace(/<[^>]+>/g, '').slice(0, 30) : '39 langkah'), cur, 'jawaban sudah terlihat sebelum menebak');
      await lebar('awal'); await foto('1awal');
      // Tebakan salah
      const salah = b.ans === 0 ? 1 : 0;
      await opsi.nth(salah).click();
      if (diam) ok(await why.count() === 1, cur, 'gerak dikurangi harus langsung ke hasil');
      else {
        ok(!await why.count(), cur, 'alasan muncul sebelum prosesnya selesai');
        await page.waitForFunction(id => !!document.querySelector(`#${id} .td-say`).textContent, await blk.getAttribute('id'), { timeout: 4000 });
        await blk.locator('[data-act="geser"]').last().click(); await blk.locator('[data-act="geser"]').last().click();
        const diTempat = await say.textContent(); await page.waitForTimeout(500);
        ok(await say.textContent() === diTempat, cur, 'tidak berhenti setelah dimajukan sendiri');
        await lebar('tengah'); await foto('2tengah');
        await klik('hasil');
      }
      ok(await why.count() === 1 && (await why.textContent()).startsWith('Belum tepat'), cur, 'tebakan salah');
      ok(await opsi.nth(b.ans).evaluate(e => e.classList.contains('is-ok')) && await opsi.nth(salah).evaluate(e => e.classList.contains('is-no')), cur, 'tanda pilihan');
      await lebar('hasil'); await foto('3hasil');
      if (b.type === 'duel') ok(await blk.locator('.is-win').count() === (b.menang == null ? 0 : 1), cur, 'tanda pemenang');
      if (b.kolom) ok(await blk.locator('.td-sisi').last().locator('tbody tr:not(.is-kosong)').count() === depan(b.opts[b.ans]), cur, 'baris tabel kanan');
      // Mundur sampai awal, lalu ulangi dan tebak benar
      const total = b.sort ? 5 : b.langkah.length + 1;
      for (let i = 0; i < total; i++) await blk.locator('[data-act="geser"]').first().click({ force: true });
      ok(await why.count() === 1, cur, 'alasan hilang saat mundur');
      if (!b.sort) ok((await blk.locator('.td-no').textContent()).startsWith('Langkah 1 '), cur, 'mundur sampai langkah 1');
      await klik('ulang');
      ok(!await why.count() && await opsi.first().evaluate(e => e === document.activeElement), cur, 'ulangi mengembalikan ke awal dan fokus ke pilihan');
      await opsi.nth(b.ans).click(); if (!diam) await klik('hasil');
      ok((await why.textContent()).startsWith('Tepat'), cur, 'tebakan benar');
      ok(await page.evaluate(id => { const x = BLOCKS[+id.slice(4)]; return S.prog.interacted.has(x.path); }, await blk.getAttribute('id')), cur, 'tidak tercatat sebagai dikerjakan');
    }
    await c.close();
  }
} finally { await browser.close(); server.close(); }

async function balapan(page, blk, cur, diam, foto, lebar) {
  const r = k => blk.locator(`[data-r="${k}"]`), b = s => blk.locator(s), hasilnya = () => r('res').innerText();
  await lebar('awal'); await foto('1awal');
  ok(await r('ctl').isHidden() && await r('res').isHidden(), cur, 'keadaan awal');
  // Jalan, jeda, geser, lalu ke hasil
  await b('[data-g="b"]').click();
  if (!diam) {
    await page.waitForTimeout(700);
    ok(Number((await r('now').textContent()).replace(/\D/g, '')) > 0, cur, 'balapan tidak jalan');
    await r('pp').click(); const t = await r('now').textContent(); await page.waitForTimeout(250);
    ok(await r('now').textContent() === t, cur, 'jeda');
    await r('fw').click(); await page.waitForTimeout(80); ok(Number((await r('now').textContent()).replace(/\D/g, '')) === Number(t.replace(/\D/g, '')) + 1, cur, 'maju satu langkah');
    await lebar('tengah'); await foto('2tengah');
    await r('skip').click();
  }
  ok(/menang|Seri/.test(await hasilnya()) && /Tebakanmu/.test(await hasilnya()), cur, 'hasil', (await hasilnya()).slice(0, 80));
  await page.waitForTimeout(diam ? 50 : 400); await lebar('hasil'); await foto('3hasil');
  // Waktu bingkai animasi yang lebih awal dari performance.now() tidak boleh membuat langkah menjadi negatif
  if (!diam) {
    await r('baru').click();
    await page.evaluate(() => { const asli = window.requestAnimationFrame; window.requestAnimationFrame = f => asli(t => { window.requestAnimationFrame = asli; f(t - 200); }); });
    await b('[data-g=""]').click(); await page.waitForTimeout(400);
    ok(Number((await r('now').textContent()).replace(/\D/g, '')) > 0, cur, 'balapan berhenti karena waktu bingkai mundur'); await r('skip').click();
  }
  // Mundur setelah selesai tidak menghilangkan hasil; putar ulang mulai dari nol
  await r('bk').click(); ok(await r('res').isVisible(), cur, 'hasil hilang saat mundur');
  // Setiap keadaan data dan ukuran: angka di layar = hitungan
  const semua = diam ? ['acak', 'hampir', 'urut', 'balik', 'kembar'] : ['urut', 'balik'];
  for (const n of diam ? [8, 32] : [16]) {
    await b(`[data-n="${n}"]`).click();
    for (const k of semua) {
      await b(`[data-kind="${k}"]`).click(); await b('[data-g=""]').click(); if (!diam) await r('skip').click();
      const id = await blk.getAttribute('id'), st = await page.evaluate(x => { const s = BLOCKS[+x.slice(4)].state; return { data: s.data, a: s.a, b: s.b }; }, id);
      const T = [st.a, st.b].map(x => rekam(st.data, x).T.toLocaleString('id-ID')), teks = await hasilnya();
      ok(T.every(v => teks.includes(`${v} langkah`)) && !/undefined|NaN/.test(teks), cur, k, n, 'angka hasil', T.join(), teks.slice(0, 120));
      ok(!teks.includes('Tebakanmu'), cur, 'langsung balapan tidak boleh dinilai');
    }
    ok(await blk.locator('.bl-w').count() >= semua.length, cur, 'tabel catatan');
  }
  await lebar('tabel'); await foto('4tabel');
  // Memilih algoritma yang sama menukar lawannya
  await r('sa').selectOption('insertion'); ok(await r('sb').inputValue() === 'bubble', cur, 'algoritma tidak ditukar');
  await r('sb').selectOption('merge'); await b('[data-g="a"]').click(); if (!diam) await r('skip').click(); await page.waitForTimeout(50); await foto('5merge'); await lebar('merge');
  // Data sendiri
  await b('[data-kind="sendiri"]').click(); await r('ownin').fill('1, x'); await r('own').locator('button').click();
  ok(await r('err').isVisible(), cur, 'data salah tidak ditolak');
  await r('ownin').fill('5 5 1 99'); await r('own').locator('button').click();
  ok(await r('err').isHidden(), cur, 'data benar ditolak'); await b('[data-g="s"]').click(); if (!diam) await r('skip').click();
  ok(/langkah/.test(await hasilnya()), cur, 'data sendiri tidak jalan'); await lebar('data sendiri');
  // Pindah halaman saat jalan tidak meninggalkan gerakan
  if (!diam) { await r('baru').click(); await b('[data-g="a"]').click(); await page.evaluate(() => { location.hash = '#/'; }); await page.waitForTimeout(300); ok(!await page.locator('.bl').count(), cur, 'pindah halaman'); }
}

console.log(`tebak-duel: ${found.length} blok, ${cek} pemeriksaan`);
if (fails.length) { console.error(`tebak-duel: ${fails.length} masalah`); process.exit(1); }
console.log('tebak-duel: semua lolos');
