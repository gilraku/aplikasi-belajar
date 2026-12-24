// Tes tombol "Putar otomatis" di lab Struktur Data & Algoritma.
// Untuk setiap lab di setiap pelajaran: maju sendiri sampai langkah terakhir lalu berhenti, Jeda menghentikan,
// Lanjut/Kembali tetap jalan saat berputar, mode Tebak dulu menunggu jawaban, data sendiri menghentikan putaran,
// pindah halaman tidak meninggalkan timer yang error, dan fokus keyboard tidak hilang saat langkah berganti.
// Juga: setiap lab benar-benar bergerak saat pindah langkah (>= 80% langkah), dan diam dengan "kurangi gerakan".
// Waktu dipercepat dengan jam palsu Playwright (page.clock), jadi tes tetap cepat.
// Jalankan: npm run build && node tests/algo-lab-otomatis.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { paralel } from './bantu/paralel.mjs';

let fail = 0;
const bad = (...a) => { fail++; console.log('  ✗', ...a); };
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

const MIN = 1200, MAX = 1600; // batas lama satu langkah (AL_DWELL)
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
  for (const [nama, vp] of [['desktop', { width: 1280, height: 900 }], ['HP', { width: 360, height: 800 }]]) {
    const errs = [];
    const buka = async () => {
      const page = await browser.newPage({ viewport: vp });
      page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      // Jam palsu yang diam: hanya maju lewat runFor, jadi hasilnya tidak bergantung pada cepat lambatnya mesin
      await page.clock.install({ time: 0 });
      await page.goto(URL0 + '#/'); await page.waitForSelector('#mk-' + sda.id);
      await page.clock.pauseAt(3600e3);
      return page;
    };
    // Di HP cukup beberapa pelajaran (tata letak tombol); di desktop semua pelajaran
    const daftar = nama === 'HP' ? sda.meetings.filter(adaLab).filter((_, i) => i % 6 === 0) : sda.meetings.filter(adaLab);
    await paralel(daftar, { buka, tutup: p => p.close(), kerja: async (page, m) => {
      await page.goto(URL0 + `#/c/${sda.id}/m/${m.id}`); await page.waitForSelector('.al');
      const labs = page.locator('.al'), nLab = await labs.count();
      for (let li = 0; li < nLab; li++) {
        const L = labs.nth(li), who = `${nama} ${m.id} lab ${li + 1}`;
        const info = async () => { const t = await L.locator('.tabular-nums').first().textContent(); const r = /Langkah (\d+) dari (\d+)/.exec(t); return { k: +r[1], n: +r[2] }; };
        const auto = L.locator('[data-act="auto"]');
        // Majukan jam 100 ms sekali sampai langkah berganti; kembalikan lama tunggunya (ms), atau -1 bila tidak berganti
        const wait = async (limit = MAX + 400) => { const k = (await info()).k; for (let t = 100; t <= limit; t += 100) { await page.clock.runFor(100); if ((await info()).k !== k) return t; } return -1; };
        const playing = async () => (await auto.getAttribute('aria-pressed')) === 'true';
        const others = async () => Promise.all([...Array(nLab).keys()].filter(i => i !== li).map(i => labs.nth(i).locator('.tabular-nums').first().textContent()));
        await L.scrollIntoViewIfNeeded();
        if (await auto.count() !== 1) { bad(who, 'tombol Putar otomatis tidak ada'); continue; }
        if (!/Putar otomatis/.test(await auto.textContent())) bad(who, 'label awal', await auto.textContent());
        // Tombol muat di layar (HP)
        const bx = await auto.boundingBox(); if (!bx || bx.x < 0 || bx.x + bx.width > vp.width) bad(who, 'tombol keluar layar', JSON.stringify(bx));
        const before = await others();
        // 1. Mulai: belum maju sebelum MIN, sudah maju setelah MAX
        await auto.click();
        if (!(await playing()) || !/Jeda/.test(await auto.textContent())) bad(who, 'tidak berubah jadi Jeda');
        const { n } = await info();
        const t1 = await wait();
        if (t1 < 0) bad(who, 'tidak maju sendiri');
        else if (t1 < MIN) bad(who, 'maju terlalu cepat', t1);
        if ((await info()).k !== 2) bad(who, 'maju lebih dari satu langkah', (await info()).k);
        // 2. Lanjut manual saat berputar: tetap berputar
        if (n > 3) {
          await L.locator('[data-act="next"]').click();
          if ((await info()).k !== 3 || !(await playing())) bad(who, 'Lanjut saat berputar');
          await L.locator('[data-act="prev"]').click();
          if ((await info()).k !== 2 || !(await playing())) bad(who, 'Kembali saat berputar');
        }
        // 3. Fokus keyboard tetap di tombol Jeda saat langkah berganti
        await auto.focus();
        const k0 = (await info()).k;
        if (n > k0 && (await wait() < 0 || (await info()).k !== k0 + 1)) bad(who, 'langkah berikut tidak datang');
        if (!(await page.evaluate(() => document.activeElement && document.activeElement.dataset.act === 'auto'))) bad(who, 'fokus hilang saat langkah berganti');
        // 4. Jeda: berhenti
        await auto.click();
        const k1 = (await info()).k;
        await page.clock.runFor(MAX * 3);
        if ((await info()).k !== k1 || await playing()) bad(who, 'Jeda tidak menghentikan');
        // 5. Putar lagi sampai habis: berhenti di langkah terakhir
        await auto.click();
        for (let i = 0; i < 500 && await playing(); i++) await page.clock.runFor(MAX + 100);
        const end = await info();
        if (end.k !== end.n) bad(who, 'tidak sampai langkah terakhir', end.k, end.n);
        if (await playing()) bad(who, 'masih berputar di akhir');
        if (!/Putar dari awal/.test(await auto.textContent())) bad(who, 'label di akhir', await auto.textContent());
        if (!(await L.locator('[data-act="next"]').isDisabled())) bad(who, 'Lanjut tidak mati di akhir');
        // Lab lain di halaman yang sama tidak ikut bergerak
        if (JSON.stringify(await others()) !== JSON.stringify(before)) bad(who, 'lab lain ikut bergerak');
        // 6. Dari akhir: mulai lagi dari langkah 1
        await auto.click();
        if ((await info()).k !== 1 || !(await playing())) bad(who, 'Putar dari awal tidak kembali ke langkah 1', (await info()).k);
        // 7. Lompat lewat rel ke bagian terakhir saat berputar
        const rails = L.locator('.al-rail:not([disabled])');
        const rc = await rails.count();
        if (rc > 1) { await rails.nth(rc - 1).click(); await page.clock.runFor(MAX * 3); }
        // 8. Data sendiri (Acak) menghentikan putaran
        if (!(await playing())) await auto.click();
        await L.locator('[data-act="acak"]').click();
        if (await playing()) bad(who, 'Acak tidak menghentikan');
        await page.clock.runFor(MAX * 2);
        if ((await info()).k !== 1) bad(who, 'masih maju setelah Acak');
        // 9. Tebak dulu: berhenti menunggu jawaban, lalu lanjut sendiri setelah dijawab
        await L.locator('[data-act="mode"][data-arg="tebak"]').click();
        await auto.click();
        let tunggu = false;
        for (let i = 0; i < 500 && await playing(); i++) {
          if (await L.locator('.al-guess [data-act="ans"]:not([disabled])').count()) { tunggu = true; break; }
          await page.clock.runFor(MAX + 100);
        }
        if (tunggu) {
          const k2 = (await info()).k;
          await page.clock.runFor(MAX * 3);
          if ((await info()).k !== k2) bad(who, 'maju tanpa menunggu tebakan');
          if (!(await playing())) bad(who, 'berhenti saat menunggu tebakan');
          await L.locator('.al-guess [data-act="ans"]').first().click();
          if (k2 < (await info()).n) { const tw = await wait(), kk = (await info()).k; if (tw < 0 || kk !== k2 + 1) bad(who, 'tidak lanjut setelah menjawab', { k2, kk, tw }); }
        }
        await L.locator('[data-act="mode"][data-arg="lihat"]').click();
        if (await playing()) await auto.click();
        await L.locator('[data-act="awal"]').click();
      }
      // 10. Pindah halaman saat berputar: timer lama tidak error dan halaman baru tidak berputar
      await labs.first().locator('[data-act="auto"]').click();
      await page.goto(URL0 + '#/'); await page.clock.runFor(MAX * 3);
    } });
    const page = await buka(), m0 = daftar[0];
    await page.goto(URL0 + `#/c/${sda.id}/m/${m0.id}`); await page.waitForSelector('.al');
    await page.locator('.al [data-act="auto"]').first().click();
    await page.goto(URL0 + '#/'); await page.clock.runFor(MAX * 3);
    await page.goto(URL0 + `#/c/${sda.id}/m/${m0.id}`); await page.waitForSelector('.al');
    if ((await page.locator('.al [data-act="auto"]').first().getAttribute('aria-pressed')) === 'true') bad(nama, 'masih berputar setelah pindah halaman');
    await page.clock.runFor(MAX * 2);
    if (!/Langkah 1 dari/.test(await page.locator('.al .tabular-nums').first().textContent())) bad(nama, 'halaman baru maju sendiri');
    if (errs.length) bad(nama, 'galat di browser', errs.slice(0, 5));
    await page.close();
  }
  // 11. Gambar benar-benar bergerak saat pindah langkah (semua lab), bayangan benda yang hilang dibersihkan,
  //     dan dengan "kurangi gerakan" tidak ada animasi sorot sama sekali.
  for (const reduced of [false, true]) {
    const errs = [];
    const buka = async () => { const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' }); page.on('pageerror', e => errs.push(e.message)); return page; };
    await paralel(sda.meetings.filter(adaLab), { buka, tutup: p => p.close(), kerja: async (page, m) => {
      await page.goto(URL0 + `#/c/${sda.id}/m/${m.id}`); await page.waitForSelector('.al');
      const labs = page.locator('.al');
      for (let li = 0; li < await labs.count(); li++) {
        const L = labs.nth(li);
        // 40 langkah pertama tiap lab cukup; diklik dari dalam halaman supaya jeda per langkah hanya untuk animasinya
        const { gerak, tot, sorot } = await page.evaluate(async ({ li, reduced }) => {
          const lab = () => document.querySelectorAll('.al')[li], bingkai = () => new Promise(requestAnimationFrame);
          let gerak = 0, tot = 0, sorot = 0;
          for (let i = 0; i < 40; i++) {
            const nx = lab().querySelector('[data-act="next"]'); if (nx.disabled) break;
            nx.click(); await bingkai(); await bingkai(); await bingkai(); // animasi dipasang alSettle setelah 2 bingkai
            const a = lab().querySelector('.al-stage').getAnimations({ subtree: true }).map(x => x.constructor.name);
            tot++; if (a.length) gerak++; sorot += a.filter(x => x !== 'CSSTransition').length;
            if (!reduced) await new Promise(r => setTimeout(r, 60));
          }
          return { gerak, tot, sorot };
        }, { li, reduced });
        if (!tot) bad(m.id, `lab ${li + 1}: tidak ada langkah yang diperiksa`);
        const who = `${m.id} lab ${li + 1}${reduced ? ' (kurangi gerakan)' : ''}`;
        if (!reduced && gerak < tot * 0.8) bad(who, `hanya ${gerak}/${tot} langkah yang bergerak`);
        if (reduced && sorot) bad(who, `${sorot} animasi masih jalan`);
        await page.waitForTimeout(400);
        const sisa = await L.locator('.al-ghost').count(); if (sisa) bad(who, `${sisa} bayangan tertinggal`);
      }
    } });
    if (errs.length) bad('gerak', 'galat di browser', errs.slice(0, 5));
  }
} finally { await browser.close(); server.close(); }
if (fail) { console.error(`algo-lab-otomatis: ${fail} masalah`); process.exit(1); }
console.log('algo-lab-otomatis: semua lolos');
