// Tes lab Diagram & Pemodelan (blok "dg-lab").
// 1) Tanpa browser: setiap lab digambar dengan semua kombinasi pilihan (kosong, semua benar, setiap opsi untuk semua item,
//    dan acak) tanpa galat, dan gambar "semua benar" memuat setiap item yang seharusnya tergambar.
// 2) Di browser (desktop dan HP): setiap pelajaran tampil, lab bisa diselesaikan sampai "Benar semua", jawaban keliru
//    menampilkan alasan, Ulang mengosongkan, tulisan di gambar tidak saling menimpa dan tidak keluar kanvas,
//    halaman tidak melebar, dan tidak ada galat di konsol.
// Jalankan: npm run build && node tests/diagram-lab.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { chromium, devices } from 'playwright';

let fail = 0;
const bad = (...m) => { fail++; if (fail < 30) console.error('✗', ...m); };
const { lib } = createRequire(path.resolve('../sumber/build.js'))('./build.js');
const DG = lib.find(c => c.id === 'diagram-pemodelan');
if (!DG) { console.error('section diagram-pemodelan tidak ada'); process.exit(1); }
const labsOf = m => { const out = []; const walk = l => (l || []).forEach(b => { if (!b) return; if (b.type === 'dg-lab') out.push(b); walk(b.blocks); (b.tabs || []).forEach(t => walk(t.blocks)); }); walk(m.materi); return out; };

// ---------- 1. Gambar tanpa browser ----------
const ctx = { esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), rich: s => String(s), act: () => '', document: {}, CSS: { escape: s => s }, Math, JSON, setTimeout() {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve('src/scripts/diagram-lab.js'), 'utf8') + ';this.V = DG_VIEW; this.B = DG_LAB;', ctx);
let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
for (const m of DG.meetings) {
  const labs = labsOf(m);
  if (labs.length !== 1) bad(m.id, 'harus punya tepat 1 lab, ada', labs.length);
  for (const d of labs) {
    const states = [{}, Object.fromEntries(d.items.map((it, i) => [i, it.a]))];
    d.opts.forEach(o => states.push(Object.fromEntries(d.items.map((_, i) => [i, o.k]))));
    for (let r = 0; r < 40; r++) states.push(Object.fromEntries(d.items.map((_, i) => [i, d.opts[rnd(d.opts.length)].k]).filter(() => rnd(4))));
    for (const pick of states) for (const cek of [false, true]) {
      try { const html = ctx.B.render(d, { pick, cek }, 0); if (!html.includes('<svg') || /undefined|NaN/.test(html)) bad(m.id, 'gambar memuat undefined/NaN atau tanpa svg', JSON.stringify(pick)); }
      catch (e) { bad(m.id, 'galat saat menggambar', JSON.stringify(pick), e.message); }
    }
    const ok = ctx.B.render(d, { pick: states[1], cek: true }, 0);
    if (!ok.includes('Benar semua')) bad(m.id, 'jawaban kunci tidak dinilai benar semua');
    if (d.after && !ok.includes(d.after.slice(0, 30))) bad(m.id, 'catatan setelah benar tidak tampil');
    // setiap item yang bukan "tidak digambar" muncul di gambar
    const hidden = k => (d.kind === 'pos' && (d.shapes || {})[k] === 'none') || (d.kind === 'usecase' && !(d.actors || []).some(a => a.k === k)) || (d.kind === 'class' && k === 'X');
    d.items.forEach(it => { if (hidden(it.a)) return; const words = ctx.esc(it.t).split(' ')[0]; if (!ok.includes(words)) bad(m.id, 'item tidak tergambar', it.t); });
  }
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
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});

// Tulisan di gambar: tidak saling menimpa (kecuali baris-baris dari satu label) dan tetap di dalam kanvas
const cekTulisan = () => {
  const svg = document.querySelector('.dg-svg'), vb = svg.viewBox.baseVal, out = [];
  const bx = [...svg.querySelectorAll('text')].map(t => { const b = t.getBBox(); return { t: t.textContent, x: +t.getAttribute('x'), b }; }).filter(o => o.t.trim());
  bx.forEach(o => { if (o.b.x < -1 || o.b.y < -1 || o.b.x + o.b.width > vb.width + 1 || o.b.y + o.b.height > vb.height + 1) out.push('keluar kanvas: ' + o.t); });
  for (let i = 0; i < bx.length; i++) for (let j = i + 1; j < bx.length; j++) {
    const a = bx[i].b, b = bx[j].b, ix = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), iy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    if (ix > 1 && iy > 2 && !(bx[i].x === bx[j].x && Math.abs(a.y - b.y) > 8)) out.push(`menimpa: "${bx[i].t}" dan "${bx[j].t}"`);
  }
  return out;
};

try {
  for (const [nama, opsi] of [['desk', { viewport: { width: 1280, height: 900 } }], ['hp', { ...devices['iPhone 13'] }]]) {
    const page = await (await browser.newContext(opsi)).newPage();
    const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(URL0 + '#/'); await page.waitForSelector('#mk-' + DG.id);
    const rows = await page.$$eval(`#mk-${DG.id} li`, l => l.length);
    if (rows !== DG.meetings.length) bad(nama, 'beranda: jumlah pelajaran', rows);
    for (const m of DG.meetings) {
      const d = labsOf(m)[0]; if (!d) continue;
      await page.goto(URL0 + `#/c/${DG.id}/m/${m.id}`); await page.waitForSelector('.dg');
      const pick = async (i, k) => page.click(`.dg [data-act="pick"][data-arg="${i}:${k}"]`);
      // jawaban keliru → alasan tampil
      const salahK = d.opts.find(o => o.k !== d.items[0].a).k;
      await pick(0, salahK); await page.click('.dg [data-act="cek"]');
      if (!(await page.$('.dg-it.no .dg-why'))) bad(nama, m.id, 'jawaban keliru tidak menampilkan alasan');
      if (!(await page.$eval('.dg-stat', e => /Ada yang keliru/i.test(e.textContent)))) bad(nama, m.id, 'status tidak menyebut ada yang keliru');
      if (!(await page.waitForFunction(() => document.activeElement && document.activeElement.dataset.act === 'cek', null, { timeout: 2000 }).catch(() => null))) bad(nama, m.id, 'fokus hilang setelah Cek');
      // Ulang
      await page.click('.dg [data-act="ulang"]');
      if ((await page.$$('.dg-pick button[aria-pressed="true"]')).length) bad(nama, m.id, 'Ulang tidak mengosongkan pilihan');
      // selesaikan
      for (let i = 0; i < d.items.length; i++) await pick(i, d.items[i].a);
      await page.click('.dg [data-act="cek"]');
      if (!(await page.$eval('.dg-stat', e => /Benar semua/i.test(e.textContent)))) bad(nama, m.id, 'tidak benar semua setelah memilih kunci');
      if (d.after && !(await page.$('.dg-after'))) bad(nama, m.id, 'catatan setelah benar tidak tampil');
      for (const x of await page.evaluate(cekTulisan)) bad(nama, m.id, x);
      // ukuran tulisan di layar (setelah gambar diperkecil) minimal 9px
      const kecil = await page.evaluate(() => { const svg = document.querySelector('.dg-svg'), k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
        return [...svg.querySelectorAll('text')].map(t => parseFloat(getComputedStyle(t).fontSize) * k).filter(s => s < 9).length; });
      if (kecil) bad(nama, m.id, `${kecil} tulisan di gambar lebih kecil dari 9px`);
      const lebar = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (lebar > 0) bad(nama, m.id, 'halaman melebar', lebar);
    }
    if (errs.length) bad(nama, 'galat di konsol', errs.slice(0, 3).join(' | '));
  }
} finally { await browser.close(); server.close(); }
if (fail) { console.error(`diagram-lab: ${fail} masalah`); process.exit(1); }
console.log(`diagram-lab: ${DG.meetings.length} pelajaran, semua lab benar di desktop dan HP`);
