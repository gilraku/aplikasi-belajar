// Tes blok "kompleksitas" (src/scripts/algo-kompleks.js) dan pelajaran "Memilih Algoritma".
// 1) Setiap kasus yang punya pengukuran dijalankan dengan kode lab, lalu pertumbuhannya (n dua kali lipat) harus cocok
//    dengan notasi yang ditulis di kartu. Beberapa rumus dicek persis (mis. bubble n(n−1)/2, biner ⌊log₂ n⌋ + 1).
// 2) Masukan "terbaik" quick sort dan "terburuk" merge sort dicek dengan mencoba SEMUA susunan (n kecil).
// 3) Di browser: kartu bisa diklik, angka tabel sama dengan hitungan di Node, tanpa galat, tidak melebar di HP.
// Jalankan: npm run build && node tests/kompleksitas.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

let fail = 0, cek = 0;
const bad = (...m) => { fail++; if (fail < 30) console.error('✗', ...m); };
const ok = (c, ...m) => { cek++; if (!c) bad(...m); };

const ctx = { esc: s => String(s), hlCpp: s => s, rich: s => String(s), act: () => '', document: { addEventListener() {} }, Math, JSON };
vm.createContext(ctx);
vm.runInContext(['algo-lab.js', 'algo-lab-linear.js', 'algo-lab-dasar.js', 'algo-lab-cabang.js', 'algo-lab-strategi.js', 'algo-kompleks.js'].map(f => fs.readFileSync(path.resolve('src/scripts', f), 'utf8')).join('\n') + ';this.AL = AL_ALGO; this.kxKelas = kxKelas; this.kxHitung = kxHitung; this.kxUkur = kxUkur;', ctx);
const { AL, kxKelas, kxHitung, kxUkur } = ctx;
const req = createRequire(path.resolve('../sumber/build.js'));
const { lib } = req('./build.js');
const H = req('./sda_kompleksitas.js').helpers;
const sda = lib.find(c => c.id === 'struktur-data-algoritma');

// ---------- 1. Notasi di kartu = hasil ukur ----------
const blocks = [];
const walk = (b, m) => { if (!b || typeof b !== 'object') return; if (b.type === 'kompleksitas') blocks.push({ b, m: m.id }); (b.blocks || []).forEach(x => walk(x, m)); (b.tabs || []).forEach(t => (t.blocks || []).forEach(x => walk(x, m))); };
sda.meetings.forEach(m => m.materi.forEach(b => walk(b, m)));
const HARAP = { 'O(1)': 'O(1)', 'O(log n)': 'O(log n)', 'O(n)': 'O(n)', 'O(n log n)': 'O(n log n)', 'O(n²)': 'O(n²)', 'O(n × m)': 'O(n)' /* m tetap saat diukur */ };
let diukur = 0;
const nilai = (b, c) => kxUkur(b, c);
for (const { b, m } of blocks) {
  if (b.banding) continue;
  ok(Array.isArray(b.kasus) && b.kasus.length >= 3, m, 'butuh 3 kasus');
  ok(b.memori && b.memori.o, m, 'butuh memori');
  for (const c of b.kasus) {
    if (!c.ukur) continue;
    diukur++;
    const v = nilai(b, c).val;
    const want = HARAP[c.o];
    ok(want, m, c.nama, 'notasi tidak dikenal', c.o);
    ok(kxKelas(v) === want, m, c.nama, `ditulis ${c.o}, hasil ukur ${kxKelas(v)}`, v.join(' '));
  }
}
console.log(`kompleksitas: ${blocks.length} blok, ${diukur} kasus diukur`);

// ---------- 1b. Rumus persis ----------
const run = (algo, data, t) => { const F = AL[algo].run(data.slice(), t); return F[F.length - 1].cnt; };
const lg = n => Math.log2(n);
for (const n of [4, 8, 16, 32]) {
  const u = H.kUrut(n), r = H.kTerbalik(n), a = H.kAcak(n), nn = n * (n - 1) / 2;
  for (const d of [u, r, a]) { ok(run('bubble', d).Perbandingan === nn, 'bubble selalu n(n−1)/2', n); ok(run('selection', d).Perbandingan === nn, 'selection selalu n(n−1)/2', n); ok(run('selection', d).Pertukaran <= n - 1, 'selection pertukaran ≤ n−1', n); }
  ok(run('bubble', u).Pertukaran === 0 && run('bubble', r).Pertukaran === nn, 'bubble pertukaran 0 / n(n−1)/2', n);
  ok(Math.abs(run('bubble', a).Pertukaran - nn / 2) <= nn * 0.25, 'bubble acak pertukaran ≈ n(n−1)/4', n, run('bubble', a).Pertukaran);
  ok(run('insertion', u).Perbandingan === n - 1, 'insertion terbaik n−1', n);
  ok(run('insertion', r).Perbandingan === nn, 'insertion terburuk n(n−1)/2', n);
  ok(run('merge', u).Perbandingan === n / 2 * lg(n), 'merge urut (n/2) log n', n, run('merge', u).Perbandingan);
  ok(run('merge', H.kMergeBuruk(n)).Perbandingan === n * lg(n) - n + 1, 'merge terburuk n log n − n + 1', n);
  ok(run('quick', u).Perbandingan === nn && run('quick', r).Perbandingan === nn, 'quick urut / terbalik n(n−1)/2', n);
  ok(run('quick', Array(n).fill(7)).Perbandingan === nn, 'quick semua sama n(n−1)/2', n);
  const Q = k => (k <= 1 ? 0 : k - 1 + Q(Math.floor((k - 1) / 2)) + Q(Math.ceil((k - 1) / 2)));
  ok(run('quick', H.kQuickBaik(n)).Perbandingan === Q(n), 'quick terbaik = pembagian rata', n);
  const qa = run('quick', a).Perbandingan; ok(qa >= Q(n) && qa < nn && (n < 16 || qa > Q(n)), 'quick acak di antara terbaik dan terburuk', n, qa);
  ok(run('linear', u, 3).Perbandingan === 1 && run('linear', u, 100).Perbandingan === n, 'linear 1 / n', n);
  ok(run('biner', u, 100).Pemeriksaan === Math.floor(lg(n)) + 1, 'biner terburuk ⌊log₂ n⌋ + 1', n);
  ok(run('biner', u, u[Math.floor((n - 1) / 2)]).Pemeriksaan === 1, 'biner terbaik 1', n);
  let heapW = 0; for (let i = 2; i <= n; i++) heapW += Math.floor(lg(i));
  ok(run('heap', u).Perbandingan === heapW, 'heap sisip naik terus = Σ⌊log₂ i⌋', n, run('heap', u).Perbandingan);
  ok(run('heap', r).Perbandingan === n - 1, 'heap sisip turun = n − 1', n);
  const ha = run('heap', a).Perbandingan / n; ok(ha >= 0.8 && ha <= 3, 'heap acak ≈ 1–3 perbandingan per sisip', n, ha);
  // Pohon "seimbang" benar-benar setinggi ⌊log₂ n⌋ + 1
  const ins = (t, x) => (t ? (x < t.v ? { ...t, l: ins(t.l, x) } : { ...t, r: ins(t.r, x) }) : { v: x }), h = t => (t ? 1 + Math.max(h(t.l), h(t.r)) : 0);
  ok(h(H.kSeimbang(n).reduce(ins, null)) === Math.floor(lg(n)) + 1, 'kSeimbang setinggi log n', n);
}
for (const n of [8, 16, 32]) {
  const T = 'A'.repeat(n).split('');
  ok(run('cocok', T, 'BAAA').Perbandingan === n - 3, 'string terbaik n − m + 1', n);
  ok(run('cocok', T, 'AAAB').Perbandingan === (n - 3) * 4, 'string terburuk (n − m + 1) × m', n);
}
// Hash: terbaik 1 probe, terburuk melewati seluruh deretan
for (const n of [2, 4, 8]) {
  ok(kxHitung('hash', 'Probe cari', null, { data: Array.from({ length: n }, (_, i) => 11 * (i + 1)), target: 11 }) === 1, 'hash terbaik 1 probe', n);
  ok(kxHitung('hash', 'Probe cari', null, { data: Array.from({ length: n }, (_, i) => 5 + 10 * i), target: 95 }) >= n, 'hash terburuk ≥ n probe', n);
}

// ---------- 2. Masukan khusus = benar-benar terbaik / terburuk (semua susunan) ----------
const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
for (const n of [4, 5, 6, 7]) {
  const all = perms(H.kUrut(n)).map(p => run('quick', p).Perbandingan);
  ok(run('quick', H.kQuickBaik(n)).Perbandingan === Math.min(...all), 'quick: kQuickBaik paling sedikit dari semua susunan', n);
  ok(run('quick', H.kUrut(n)).Perbandingan === Math.max(...all), 'quick: data urut paling banyak dari semua susunan', n);
}
for (const n of [4, 6, 8]) {
  const all = perms(H.kUrut(n)).map(p => run('merge', p).Perbandingan);
  ok(run('merge', H.kMergeBuruk(n)).Perbandingan === Math.max(...all), 'merge: kMergeBuruk paling banyak dari semua susunan', n);
  // n pangkat 2 (yang dipakai di pengukuran): data urut dan urut terbalik sama-sama paling sedikit
  if ((n & (n - 1)) === 0) ok(run('merge', H.kUrut(n)).Perbandingan === Math.min(...all) && run('merge', H.kTerbalik(n)).Perbandingan === Math.min(...all), 'merge: data urut / terbalik paling sedikit dari semua susunan', n);
  const ins = perms(H.kUrut(n)).map(p => run('insertion', p).Perbandingan);
  ok(run('insertion', H.kUrut(n)).Perbandingan === Math.min(...ins) && run('insertion', H.kTerbalik(n)).Perbandingan === Math.max(...ins), 'insertion: urut / terbalik = terbaik / terburuk', n);
}

// ---------- 2b. Perbandingan pertumbuhan di pelajaran Memilih Algoritma = isi tabel ----------
const pilih = sda.meetings.find(m => m.id === 'memilih-algoritma');
ok(pilih, 'pelajaran memilih-algoritma tidak ada');
const band = blocks.find(x => x.b.banding).b;
const TABEL = { Acak: { bubble: 'O(n²)', selection: 'O(n²)', insertion: 'O(n²)', merge: 'O(n log n)', quick: 'O(n log n)' },
  'Sudah urut': { bubble: 'O(n²)', selection: 'O(n²)', insertion: 'O(n)', merge: 'O(n log n)', quick: 'O(n²)' },
  'Urut terbalik': { bubble: 'O(n²)', selection: 'O(n²)', insertion: 'O(n²)', merge: 'O(n log n)', quick: 'O(n²)' } };
for (const s of band.set) for (const a of band.banding) {
  const v = s.ukur.map(u => kxHitung(a.algo, a.hitung, a.mulai, u));
  ok(kxKelas(v) === TABEL[s.nama][a.algo], 'banding', s.nama, a.algo, kxKelas(v), v.join(' '));
}
// Tabel pengurutan di pelajaran itu harus sama dengan kartu di pelajaran masing-masing
const urutTbl = pilih.materi.find(b => b.type === 'table' && b.label === 'Pengurutan');
const kartu = id => blocks.find(x => x.m === id).b;
for (const [nama, id] of [['Selection sort', 'selection-sort'], ['Insertion sort', 'insertion-sort'], ['Merge sort', 'merge-sort'], ['Quick sort', 'quick-sort']]) {
  const row = urutTbl.rows.find(r => r[0] === nama), k = kartu(id).kasus;
  ok(row[1] === k[0].o && row[2] === k[1].o && row[3] === k[2].o && row[4] === kartu(id).memori.o, 'tabel ringkasan beda dengan kartu', nama, row.slice(1, 5).join('|'), k.map(c => c.o).join('|'));
}
// Mode tabel menunjuk baris yang ada
for (const t of pilih.materi.filter(b => b.type === 'table')) for (const md of t.modes || []) ok(md.row < t.rows.length && (md.marks || []).every(r => r < t.rows.length), 'mode tabel menunjuk baris di luar tabel', t.title, md.label);
// Tautan internal menunjuk pelajaran yang ada
const ids = new Set(sda.meetings.map(m => m.id));
JSON.stringify(sda.meetings).replace(/#\/c\/struktur-data-algoritma\/m\/([a-z0-9-]+)/g, (_, id) => { ok(ids.has(id), 'tautan ke pelajaran yang tidak ada', id); return _; });
for (const q of pilih.quiz) ok(q.ans >= 0 && q.ans < q.opts.length, 'jawaban kuis di luar pilihan', q.q);
console.log(`kompleksitas: ${cek} pemeriksaan angka selesai`);

// ---------- 3. Browser ----------
const DIST = path.resolve(process.cwd(), process.env.ASTRO_OUT || 'dist');
const BASE = (process.env.ASTRO_BASE || (process.env.VERCEL ? '/' : '/aplikasi-belajar/')).replace(/\/?$/, '/');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('dist/ belum ada. Jalankan "npm run build" dulu.'); process.exit(1); }
const server = http.createServer((rq, res) => {
  const u = decodeURIComponent(rq.url.split('?')[0]);
  if (!u.startsWith(BASE)) { res.writeHead(404); return res.end(); }
  let f = path.join(DIST, u.slice(BASE.length));
  if (!f.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const URL0 = `http://127.0.0.1:${server.address().port}${BASE}`;
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
  for (const [nama, vp, dark] of [['desktop', { width: 1280, height: 900 }, false], ['HP', { width: 390, height: 844 }, false], ['HP gelap', { width: 390, height: 844 }, true]]) {
    const cx = await browser.newContext({ viewport: vp, colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' });
    if (dark) await cx.addInitScript(() => { try { localStorage.setItem('sinau:theme', 'dark'); } catch (e) {} });
    const page = await cx.newPage();
    const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    const lessons = [...new Set(blocks.map(x => x.m))];
    for (const id of (nama === 'desktop' ? lessons : lessons.filter((_, i) => i % 4 === 0).concat('memilih-algoritma'))) {
      await page.goto(URL0 + `#/c/${sda.id}/m/${id}`); await page.waitForSelector('.kx');
      const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > vp.width) bad(nama, id, 'halaman melebar', w);
      const mine = blocks.filter(x => x.m === id).map(x => x.b), els = page.locator('.kx');
      ok(await els.count() === mine.length, nama, id, 'jumlah blok kompleksitas', await els.count());
      for (let bi = 0; bi < mine.length; bi++) {
        const b = mine[bi], el = els.nth(bi);
        if (b.banding) {
          for (let si = 0; si < b.set.length; si++) {
            await el.locator('.kx-seg button').nth(si).click();
            const got = await page.locator('.kx').nth(bi).locator('tbody tr').evaluateAll(rs => rs.map(r => [...r.querySelectorAll('.kx-v')].map(t => t.textContent)));
            const want = b.banding.map(a => b.set[si].ukur.map(u => String(kxHitung(a.algo, a.hitung, a.mulai, u))));
            ok(JSON.stringify(got) === JSON.stringify(want), nama, id, 'angka banding', b.set[si].nama, JSON.stringify(got));
          }
          continue;
        }
        for (let ci = 0; ci < b.kasus.length; ci++) {
          await page.locator('.kx').nth(bi).locator('button.kx-case').nth(ci).click();
          const k = page.locator('.kx').nth(bi);
          ok(await k.locator('button.kx-case').nth(ci).getAttribute('aria-pressed') === 'true', nama, id, 'kartu tidak aktif setelah diklik', ci);
          const why = await k.locator('.kx-why').textContent();
          ok(why.includes(b.kasus[ci].o), nama, id, 'penjelasan kasus tidak berganti', ci);
          if (b.kasus[ci].ukur) {
            const got = await k.locator('.kx-t tbody tr').evaluateAll(rs => rs.map(r => r.querySelector('.kx-v').textContent));
            const want = nilai(b, b.kasus[ci]).raw.map(String);
            ok(JSON.stringify(got) === JSON.stringify(want), nama, id, 'angka ukur', b.kasus[ci].nama, got.join(' '), 'vs', want.join(' '));
          } else ok(await k.locator('.kx-t').count() === 0, nama, id, 'tabel ukur muncul untuk kasus tanpa ukur');
        }
      }
    }
    // Kontras teks utama kartu (mode gelap pernah bermasalah dengan sorotan stabilo)
    if (dark) {
      await page.goto(URL0 + `#/c/${sda.id}/m/bubble-sort`); await page.waitForSelector('.kx');
      const c = await page.evaluate(() => { const o = document.querySelector('.kx-case.is-on .kx-o'), w = document.querySelector('.kx-why'); return [getComputedStyle(o).color, getComputedStyle(w).color]; });
      ok(c.every(x => x !== 'rgb(23, 32, 42)' && x !== 'rgb(19, 25, 31)'), 'mode gelap: teks kartu gelap di atas latar gelap', c.join(' '));
    }
    if (errs.length) bad(nama, 'galat browser', errs.slice(0, 3).join(' | '));
    await cx.close();
  }
  // Pencarian menemukan isi kartu dan membuka kasusnya
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(URL0 + `#/c/${sda.id}/m/quick-sort`); await page.waitForSelector('.kx');
    ok(await page.locator('.kx-case.is-on .kx-nm').textContent() === 'Terburuk', 'kartu bawaan harus Terburuk');
    await page.close();
  }
} finally { await browser.close(); server.close(); }
if (fail) { console.error(`kompleksitas: ${fail} masalah`); process.exit(1); }
console.log('kompleksitas: semua lolos');
