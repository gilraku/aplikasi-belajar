// Tes lab Alat Kerja Web (http-lab, devtools-lab, git-lab).
// 1) Tanpa browser: terminal Git tiruan menyelesaikan semua misi dengan perintah di tombolnya, dan ribuan urutan
//    perintah acak tidak membuat galat atau keadaan rusak (label cabang/remote menunjuk commit yang ada,
//    commit gabungan punya dua induk, remote hanya maju, misi tidak melompat).
// 2) Di browser (desktop dan HP): HTTP (semua tebakan benar), DevTools (mematikan CSS mengubah halaman tiruan,
//    console, network), Git (misi selesai lewat kotak ketik), tulisan grafik commit tidak saling menimpa,
//    halaman tidak melebar, dan tidak ada galat di konsol.
// Jalankan: npm run build && node tests/web-lab.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { chromium, devices } from 'playwright';

let fail = 0;
const bad = (...m) => { fail++; if (fail < 30) console.error('✗', ...m); };
const { lib } = createRequire(path.resolve('../sumber/build.js'))('./build.js');
const AW = lib.find(c => c.id === 'alat-kerja-web');
if (!AW) { console.error('section alat-kerja-web tidak ada'); process.exit(1); }
const blocksOf = (m, type) => { const out = []; const walk = l => (l || []).forEach(b => { if (!b) return; if (b.type === type) out.push(b); walk(b.blocks); (b.tabs || []).forEach(t => walk(t.blocks)); }); walk(m.materi); return out; };
const all = type => AW.meetings.flatMap(m => blocksOf(m, type).map(b => [m, b]));

// ---------- 1. Terminal Git tanpa browser ----------
const ctx = { esc: s => String(s), rich: s => String(s), act: () => '', document: { addEventListener() {} }, CSS: { escape: s => s }, Math, JSON, setTimeout() {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve('src/scripts/web-lab.js'), 'utf8') + ';this.init = wlGitInit; this.run = wlGitRun; this.GIT = GIT_LAB; this.HTTP = HTTP_LAB; this.DT = DEVTOOLS_LAB;', ctx);
const sehat = (G, d, where) => {
  const n = G.commits.length, ok = i => Number.isInteger(i) && i >= 0 && i < n;
  Object.entries(G.br).forEach(([b, i]) => { if (!ok(i)) bad(where, 'label cabang rusak', b, i); });
  Object.entries(G.remote || {}).forEach(([b, i]) => { if (!ok(i)) bad(where, 'label remote rusak', b, i); });
  G.commits.forEach((k, i) => { if (k.p.some(p => !ok(p) || p >= i)) bad(where, 'induk commit rusak', k.h); if (/^Merge/.test(k.m) && k.p.length !== 2) bad(where, 'commit gabungan tanpa dua induk', k.h); });
  if (G.br[G.head] == null) bad(where, 'HEAD menunjuk cabang yang tidak ada', G.head);
  if (G.step < 0 || G.step > (d.missions || []).length) bad(where, 'nomor misi rusak', G.step);
  try { ctx.GIT.render(d, G, 0); } catch (e) { bad(where, 'galat saat menggambar', e.message); }
};
let seed = 11; const rnd = k => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % k; };
for (const [m, d] of all('git-lab')) {
  // semua misi selesai dengan tombol yang disediakan, satu per satu
  const G = ctx.init(d);
  d.missions.forEach((ms, i) => { for (const c of ms.chips) { if (G.step > i) break; ctx.run(d, G, c); } if (G.step !== i + 1) bad(m.id, `misi ${i + 1} tidak selesai dengan tombolnya`, ms.chips.join(' | ')); sehat(G, d, m.id); });
  // urutan acak
  const POOL = [...new Set(d.missions.flatMap(x => x.chips)), 'git status', 'git log --oneline', 'git branch', 'git switch main', 'git switch fitur', 'git merge main', 'git pull', 'git push', 'git commit -m "x"', 'git add .', 'git branch coba', 'git switch coba', 'git merge coba', ...d.files.map(f => 'ubah ' + f), 'git diff', 'perintah aneh', ''];
  for (let r = 0; r < 300; r++) {
    const H = ctx.init(d); let lastRemote = JSON.stringify(H.remote);
    for (let k = 0; k < 25; k++) {
      const before = H.step, rem = H.remote ? { ...H.remote } : null;
      try { ctx.run(d, H, POOL[rnd(POOL.length)]); } catch (e) { bad(m.id, 'galat perintah acak', e.message); break; }
      if (H.step - before > 1) bad(m.id, 'misi melompat lebih dari satu');
      if (rem) Object.entries(rem).forEach(([b, i]) => { if (H.remote[b] !== i && H.commits.slice(0).length && !(function anc(a, x) { const st = [x], seen = new Set(); while (st.length) { const y = st.pop(); if (y === a) return true; if (seen.has(y)) continue; seen.add(y); st.push(...H.commits[y].p); } return false; })(i, H.remote[b])) bad(m.id, 'remote mundur', b); });
    }
    sehat(H, d, m.id + ' acak');
    lastRemote = JSON.stringify(H.remote);
  }
}
for (const [m, d] of all('http-lab')) d.cases.forEach((c, i) => { const s = ctx.HTTP.init(d); s.sel = i; c.opts.forEach(o => { s.guess[i] = o; try { ctx.HTTP.render(d, s, 0); } catch (e) { bad(m.id, 'http galat', e.message); } }); });
for (const [m, d] of all('devtools-lab')) { const s = ctx.DT.init(d); for (const t of ['elements', 'console', 'network']) { s.tab = t; d.nodes.forEach(x => { s.sel = x.id; (x.css || []).forEach(([p]) => { s.off[x.id] = { [p]: true }; }); try { ctx.DT.render(d, s, 0); } catch (e) { bad(m.id, 'devtools galat', e.message); } }); } }
if (!all('git-lab').length || !all('http-lab').length || !all('devtools-lab').length) bad('setiap jenis lab harus dipakai minimal sekali');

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
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const tulisanGraf = () => { const svg = document.querySelector('.wl-gsvg'); if (!svg) return ['grafik tidak ada']; const vb = svg.viewBox.baseVal, out = [];
  const bx = [...svg.querySelectorAll('text')].map(t => ({ t: t.textContent, b: t.getBBox() }));
  bx.forEach(o => { if (o.b.x < -1 || o.b.x + o.b.width > vb.width + 1 || o.b.y < -1 || o.b.y + o.b.height > vb.height + 1) out.push('keluar kanvas: ' + o.t); });
  for (let i = 0; i < bx.length; i++) for (let j = i + 1; j < bx.length; j++) { const a = bx[i].b, b = bx[j].b;
    if (Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 1 && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 2) out.push(`menimpa: ${bx[i].t} / ${bx[j].t}`); }
  return out; };
try {
  for (const [nama, opsi] of [['desk', { viewport: { width: 1280, height: 900 } }], ['hp', { ...devices['iPhone 13'] }]]) {
    const page = await (await browser.newContext(opsi)).newPage();
    const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(URL0 + '#/'); await page.waitForSelector('#mk-' + AW.id);
    if ((await page.$$eval(`#mk-${AW.id} li`, l => l.length)) !== AW.meetings.length) bad(nama, 'beranda: jumlah pelajaran');
    for (const m of AW.meetings) {
      await page.goto(URL0 + `#/c/${AW.id}/m/${m.id}`); await page.waitForSelector('main .article, main .wl');
      for (const d of blocksOf(m, 'http-lab')) {
        for (let i = 0; i < d.cases.length; i++) { await page.click(`.wl [data-act="sel"][data-arg="${i}"]`); await page.click(`.wl [data-act="tebak"][data-arg="${d.cases[i].status}"]`);
          if (!(await page.$eval('.wl .al-note b', e => /tepat/i.test(e.textContent)))) bad(nama, m.id, 'tebakan benar tidak dinilai tepat', d.cases[i].label);
          const st = await page.$eval('.wl .wl-st', e => e.textContent); if (st !== d.cases[i].status) bad(nama, m.id, 'status di response salah', st); }
        if ((await page.$$('.wl [data-act="sel"]')).length !== d.cases.length) bad(nama, m.id, 'jumlah tombol permintaan');
        await page.click('.wl [data-act="ulang"]'); if (await page.$('.wl .wl-st')) bad(nama, m.id, 'Tebak ulang tidak menutup response');
      }
      for (const d of blocksOf(m, 'devtools-lab')) {
        const target = d.nodes.find(x => (x.css || []).some(r => r[0] === 'color'));
        await page.click(`.wl [data-act="pilih"][data-arg="${target.id}"]`);
        const warna = () => page.$eval(`.wl-page [data-dt="${target.id}"]`, e => getComputedStyle(e).color);
        const w1 = await warna(); await page.click(`.wl [data-act="css"][data-arg="${target.id}|color"]`); const w2 = await warna();
        if (w1 === w2) bad(nama, m.id, 'mematikan color tidak mengubah halaman tiruan');
        if (!(await page.$(`.wl-page [data-dt="${target.id}"].is-sel`))) bad(nama, m.id, 'elemen terpilih tidak disorot');
        await page.click('.wl [data-act="tab"][data-arg="console"]');
        for (let i = 0; i < d.console.length; i++) await page.click(`.wl [data-act="jalan"][data-arg="${i}"]`);
        if ((await page.$$('.wl-out .wl-err')).length !== d.console.filter(c => c.err).length) bad(nama, m.id, 'jumlah error console');
        await page.click('.wl [data-act="tab"][data-arg="network"]');
        if (await page.$('.wl-net table')) bad(nama, m.id, 'network tercatat sebelum dimuat ulang');
        await page.click('.wl [data-act="muat"]');
        if ((await page.$$('.wl-net tr.is-bad')).length !== d.network.filter(f => +f.status >= 400).length) bad(nama, m.id, 'baris gagal di network');
      }
      for (const d of blocksOf(m, 'git-lab')) {
        for (const ms of d.missions) for (const c of ms.chips) { await page.fill('.wl-prompt input', c); await page.press('.wl-prompt input', 'Enter'); }
        const done = await page.$$eval('.wl-mis li.done', l => l.length);
        if (done !== d.missions.length) bad(nama, m.id, `misi selesai ${done}/${d.missions.length}`);
        if (!(await page.waitForFunction(() => document.activeElement && document.activeElement.closest && !!document.activeElement.closest('[data-wl-git]'), null, { timeout: 2000 }).then(() => true, () => false))) bad(nama, m.id, 'fokus pindah dari kotak ketik');
        for (const x of await page.evaluate(tulisanGraf)) bad(nama, m.id, x);
        const kecil = await page.evaluate(() => { const svg = document.querySelector('.wl-gsvg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width; return [...svg.querySelectorAll('text')].filter(t => parseFloat(getComputedStyle(t).fontSize) * k < 9).length; });
        if (kecil) bad(nama, m.id, `${kecil} tulisan grafik < 9px`);
        await page.click('.wl [data-act="ulang"]');
        if ((await page.$$('.wl-mis li.done')).length) bad(nama, m.id, 'Ulang tidak mengosongkan misi');
      }
      const lebar = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (lebar > 0) bad(nama, m.id, 'halaman melebar', lebar);
    }
    if (errs.length) bad(nama, 'galat di konsol', errs.slice(0, 3).join(' | '));
  }
} finally { await browser.close(); server.close(); }
if (fail) { console.error(`web-lab: ${fail} masalah`); process.exit(1); }
console.log(`web-lab: ${AW.meetings.length} pelajaran; Git acak, HTTP, DevTools, dan Git lulus di desktop dan HP`);
