// Tes regresi aksesibilitas, dark mode, responsive viewport, dan code-splitting chunk lab.
// Jalankan: ASTRO_BASE=/ npm run build && ASTRO_BASE=/ node tests/a11y-theme.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST = path.resolve(process.cwd(), process.env.ASTRO_OUT || 'dist');
const BASE = (process.env.ASTRO_BASE || (process.env.VERCEL ? '/' : '/aplikasi-belajar/')).replace(/\/?$/, '/');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('dist/ belum ada. Jalankan "npm run build" dulu.');
  process.exit(1);
}

const fails = [];
const ok = [];
const check = (cond, msg) => {
  if (cond) ok.push(msg);
  else { fails.push(msg); console.error('  ✗ ' + msg); }
};

// ---------- 1. Pemeriksaan statis hasil build (ukuran bundel & sw.js precache) ----------
const appFiles = fs.readdirSync(DIST).filter(f => /^app-[0-9a-f]+\.js$/.test(f));
check(appFiles.length === 1, `tepat 1 bundel inti app-*.js (ditemukan ${appFiles.length})`);
const appSize = appFiles.length ? fs.statSync(path.join(DIST, appFiles[0])).size : 0;
check(appSize > 40_000 && appSize < 250_000, `ukuran bundel inti ${Math.round(appSize / 1024)} KB (< 250 KB)`);

const chunksDir = path.join(DIST, 'chunks');
const chunkFiles = fs.existsSync(chunksDir) ? fs.readdirSync(chunksDir).filter(f => f.endsWith('.js')) : [];
check(chunkFiles.length >= 6, `chunk lab terpisah terbentuk (${chunkFiles.length} berkas)`);

const swCode = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
for (const cf of chunkFiles) {
  check(swCode.includes(`chunks/${cf}`), `sw.js precache chunks/${cf}`);
}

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

const waitReady = page => page.waitForFunction(
  () => {
    const m = document.querySelector('#appMain');
    return m && m.children.length > 0 && !m.querySelector('.animate-spin');
  },
  null,
  { timeout: 15000 }
);

const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
  // ---------- 2. Lazy-loading chunk lab sesuai kebutuhan halaman ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const page = await ctx.newPage();
    const requestedChunks = [];
    page.on('request', req => {
      const u = req.url();
      const m = /\/chunks\/([a-z]+-[0-9a-f]+\.js)/.exec(u);
      if (m) requestedChunks.push(m[1]);
    });
    page.on('pageerror', e => check(false, `lazy-load pageerror: ${e.message}`));

    await page.goto(`${URL0}#/`);
    await waitReady(page);
    check(requestedChunks.length === 0, `beranda tidak memuat chunk lab (dimuat: ${requestedChunks.length})`);

    await page.goto(`${URL0}#/c/dasar-sistem-informasi/m/p3/materi`);
    await waitReady(page);
    check(requestedChunks.length === 0, `DSI P3 (tanpa blok interaktif besar) tidak memuat chunk (dimuat: ${requestedChunks.join(', ') || 0})`);

    await page.goto(`${URL0}#/c/dasar-sistem-informasi/m/p15/materi`);
    await waitReady(page);
    check(requestedChunks.length === 1 && requestedChunks[0].startsWith('tebak-'), `DSI P15 (punya duel) hanya memuat chunk tebak-* (dimuat: ${requestedChunks.join(', ') || 0})`);

    await page.goto(`${URL0}#/c/sif002-basis-data/m/p6/simulator`);
    await waitReady(page);
    check(requestedChunks.some(f => f.startsWith('sql-')), 'Basis Data P6 memuat chunk sql-*');
    check(!requestedChunks.some(f => f.startsWith('algo-')), 'Basis Data P6 tidak memuat chunk algo-*');
    check((await page.locator('#appMain').innerText()).includes('SQL'), 'Simulator SQL Basis Data P6 terender');

    await page.goto(`${URL0}#/c/struktur-data-algoritma/m/bubble-sort/materi`);
    await waitReady(page);
    check(requestedChunks.some(f => f.startsWith('algo-')), 'SDA Bubble Sort memuat chunk algo-*');
    check(await page.locator('.al-wrap, [data-algo]').count() > 0 || (await page.locator('#appMain svg').count()) > 0, 'Lab algoritma Bubble Sort terender');

    await page.goto(`${URL0}#/c/alat-kerja-web/m/git-dasar/materi`);
    await waitReady(page);
    check(requestedChunks.some(f => f.startsWith('web-')), 'Alat Kerja Web Git memuat chunk web-*');
    await ctx.close();
  }

  // ---------- 3. Dark mode toggle, persistensi localStorage, theme-color, dan offline.html ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', e => check(false, `theme pageerror: ${e.message}`));

    await page.goto(`${URL0}#/`);
    await waitReady(page);
    const lightState = await page.evaluate(() => ({
      dark: document.documentElement.classList.contains('dark'),
      bg: getComputedStyle(document.body).backgroundColor,
      meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      pressed: document.querySelector('button[onclick="toggleTheme()"]')?.getAttribute('aria-pressed')
    }));
    check(!lightState.dark, 'tema awal adalah light');
    check(lightState.bg === 'rgb(251, 251, 248)', `background light mode #fbfbf8 (dapat ${lightState.bg})`);
    check(lightState.meta === '#fbfbf8', `meta theme-color light #fbfbf8 (dapat ${lightState.meta})`);
    check(lightState.pressed === 'false', `tombol tema aria-pressed=false saat light`);

    await page.click('button[onclick="toggleTheme()"]');
    const darkState = await page.evaluate(() => ({
      dark: document.documentElement.classList.contains('dark'),
      ls: localStorage.getItem('sinau:theme'),
      bg: getComputedStyle(document.body).backgroundColor,
      meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      pressed: document.querySelector('button[onclick="toggleTheme()"]')?.getAttribute('aria-pressed')
    }));
    check(darkState.dark, 'klik toggle mengaktifkan html.dark');
    check(darkState.ls === 'dark', `localStorage sinau:theme tersimpan "dark"`);
    check(darkState.bg === 'rgb(19, 25, 31)', `background dark mode #13191f (dapat ${darkState.bg})`);
    check(darkState.meta === '#13191f', `meta theme-color dark #13191f (dapat ${darkState.meta})`);
    check(darkState.pressed === 'true', `tombol tema aria-pressed=true saat dark`);

    await page.reload();
    await waitReady(page);
    const persisted = await page.evaluate(() => ({
      dark: document.documentElement.classList.contains('dark'),
      meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content')
    }));
    check(persisted.dark && persisted.meta === '#13191f', 'dark mode bertahan setelah reload');

    await page.click('button[onclick="toggleTheme()"]');
    const restored = await page.evaluate(() => ({
      dark: document.documentElement.classList.contains('dark'),
      ls: localStorage.getItem('sinau:theme'),
      meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content')
    }));
    check(!restored.dark && restored.ls === 'light' && restored.meta === '#fbfbf8', 'toggle kedua mengembalikan ke light mode');

    // offline.html juga mendukung dark mode
    await page.goto(`${URL0}offline.html#/`);
    await waitReady(page);
    await page.click('button[onclick="toggleTheme()"]');
    const offlineDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    check(offlineDark, 'offline.html mendukung toggle dark mode');
    await ctx.close();
  }

  // ---------- 3b. Sorotan tabel (kolom, baris, sel, PK) tetap terbaca di mode gelap ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await ctx.addInitScript(() => { localStorage.setItem('sinau:theme', 'dark'); });
    const page = await ctx.newPage();
    page.on('pageerror', e => check(false, `kontras tabel pageerror: ${e.message}`));
    let sel = 0;
    const buruk = new Set();
    for (const [c, m, tab] of [['aik', 'p15', 'materi'], ['aik', 'p15', 'cheatsheet'], ['sif002-basis-data', 'p2', 'materi'], ['sif002-basis-data', 'p3', 'materi'], ['sif002-basis-data', 'p7', 'materi']]) {
      await page.goto(`${URL0}#/`);
      await waitReady(page);
      await page.evaluate(([c, m, tab]) => { const k = LIB.find(x => x.id === c); go(routeFor(k, k.meetings.find(x => x.id === m), tab)); }, [c, m, tab]);
      await waitReady(page);
      const hasil = await page.evaluate(async () => {
        const urai = w => { const a = (w.match(/[\d.]+/g) || []).map(Number); return { r: a[0], g: a[1], b: a[2], a: a.length > 3 ? a[3] : 1 }; };
        const campur = (d, b) => ({ r: d.r * d.a + b.r * (1 - d.a), g: d.g * d.a + b.g * (1 - d.a), b: d.b * d.a + b.b * (1 - d.a), a: 1 });
        const terang = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
        const latar = el => { const lap = []; for (let e = el; e; e = e.parentElement) { const w = urai(getComputedStyle(e).backgroundColor); if (w.a) lap.push(w); if (w.a === 1) break; } return lap.reverse().reduce((b, w) => campur(w, b), { r: 19, g: 25, b: 31, a: 1 }); };
        const buruk = []; let n = 0;
        const ukur = () => {
          for (const t of document.querySelectorAll('#appMain table')) {
            const kotak = t.parentElement.previousElementSibling;
            for (const el of [...t.querySelectorAll('td, th, th span'), ...(kotak ? kotak.querySelectorAll('.rich') : [])]) {
              if (!el.textContent.trim()) continue;
              const b = latar(el), d = campur(urai(getComputedStyle(el).color), b), x = terang(b), y = terang(d);
              const k = (Math.max(x, y) + .05) / (Math.min(x, y) + .05); n++;
              if (k < 4.5) buruk.push(`${k.toFixed(1)} ${el.className.trim().slice(0, 90)}`);
            }
          }
        };
        ukur();
        const jumlah = document.querySelectorAll('#appMain [data-act="mode"]').length;
        for (let i = 0; i < jumlah; i++) { document.querySelectorAll('#appMain [data-act="mode"]')[i]?.click(); ukur(); }
        return { n, buruk };
      });
      sel += hasil.n;
      hasil.buruk.forEach(x => buruk.add(`${c}/${m}/${tab}: ${x}`));
    }
    check(sel > 200 && buruk.size === 0, `teks tabel di mode gelap punya kontras >= 4,5 (${sel} teks; ${[...buruk].slice(0, 6).join(' | ') || 'ok'})`);
    await ctx.close();
  }

  // ---------- 4. Responsive overflow (mobile/tablet/desktop) pada light & dark mode ----------
  const routes = [
    '#/',
    '#/c/dasar-sistem-informasi',
    '#/c/dasar-sistem-informasi/m/p15/materi',
    '#/c/dasar-sistem-informasi/m/p15/simulator',
    '#/c/dasar-sistem-informasi/m/p15/flashcard',
    '#/c/dasar-sistem-informasi/m/p15/quiz',
    '#/c/sif002-basis-data/m/p6/simulator'
  ];
  const viewports = [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1280, height: 800 }
  ];

  for (const vp of viewports) {
    for (const theme of ['light', 'dark']) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
      await ctx.addInitScript(t => { localStorage.setItem('sinau:theme', t); }, theme);
      const page = await ctx.newPage();
      page.on('pageerror', e => check(false, `${vp.name}/${theme} pageerror: ${e.message}`));

      for (const r of routes) {
        await page.goto(`${URL0}${r}`);
        await waitReady(page);
        const ov = await page.evaluate(() => ({
          sw: document.documentElement.scrollWidth,
          cw: document.documentElement.clientWidth
        }));
        check(ov.sw <= ov.cw, `tanpa overflow horizontal @${vp.name}/${theme} ${r} (${ov.sw} <= ${ov.cw})`);
      }

      if (vp.name === 'mobile' && theme === 'light') {
        await page.goto(`${URL0}#/c/dasar-sistem-informasi/m/p15/materi`);
        await waitReady(page);
        const tapInfo = await page.evaluate(() => {
          const btns = [...document.querySelectorAll('#appHeader button')].filter(b => b.getClientRects().length > 0);
          return btns.map(b => {
            const r = b.getBoundingClientRect();
            return { text: (b.getAttribute('aria-label') || b.textContent || '').trim(), w: Math.round(r.width), h: Math.round(r.height) };
          });
        });
        check(tapInfo.length > 0 && tapInfo.every(b => b.h >= 44 && b.w >= 44), `tap target header mobile >= 44px (${JSON.stringify(tapInfo)})`);

        await page.evaluate(() => window.scrollTo(0, 140));
        await page.waitForTimeout(120);
        const compact = await page.evaluate(() => document.querySelector('#appHeader')?.classList.contains('hdr-compact'));
        check(compact, 'header mobile berubah compact saat scrollY > 80');
      }
      await ctx.close();
    }
  }

  // ---------- 5. Aksesibilitas: skip link, heading hierarchy, keyboard flashcard, label, cursor, reduced-motion ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', e => check(false, `a11y pageerror: ${e.message}`));

    await page.goto(`${URL0}#/`);
    await waitReady(page);
    const skipOk = await page.evaluate(() => {
      const a = document.querySelector('a.skip-link[href="#appMain"]');
      const m = document.querySelector('#appMain');
      return !!a && m?.getAttribute('tabindex') === '-1';
    });
    check(skipOk, 'skip link #appMain dan tabindex=-1 tersedia');

    // Periksa hierarki heading pada halaman utama, matkul, materi, simulator, flashcard, quiz
    for (const r of ['#/','#/c/dasar-sistem-informasi','#/c/dasar-sistem-informasi/m/p15/materi','#/c/dasar-sistem-informasi/m/p15/simulator','#/c/dasar-sistem-informasi/m/p15/flashcard','#/c/dasar-sistem-informasi/m/p15/quiz']) {
      await page.goto(`${URL0}${r}`);
      await waitReady(page);
      const skipped = await page.evaluate(() => {
        const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h => !h.closest('dialog:not([open])'));
        const lvls = hs.map(h => Number(h.tagName[1]));
        const bad = [];
        for (let i = 1; i < lvls.length; i++) if (lvls[i] > lvls[i - 1] + 1) bad.push(`H${lvls[i - 1]}->H${lvls[i]}`);
        return { count: lvls.length, bad };
      });
      check(skipped.count > 0 && skipped.bad.length === 0, `hierarki heading rapi pada ${r} (${skipped.bad.join(', ') || 'ok'})`);
    }

    // Keyboard flip pada flashcard (Enter & Space + aria-pressed)
    await page.goto(`${URL0}#/c/dasar-sistem-informasi/m/p15/flashcard`);
    await waitReady(page);
    const fc = page.locator('#fc-0');
    await fc.focus();
    check((await fc.getAttribute('aria-pressed')) === 'false', 'flashcard awal aria-pressed=false');
    await page.keyboard.press('Enter');
    check((await fc.getAttribute('aria-pressed')) === 'true', 'flashcard Enter membalik kartu (aria-pressed=true)');
    await page.keyboard.press('Space');
    check((await fc.getAttribute('aria-pressed')) === 'false', 'flashcard Space membalik kembali (aria-pressed=false)');

    // Label aksesibel pada kontrol Simulator
    await page.goto(`${URL0}#/c/dasar-sistem-informasi/m/p15/simulator`);
    await waitReady(page);
    const unlabeledSim = await page.evaluate(() => {
      const ctrls = [...document.querySelectorAll('#appMain input, #appMain select, #appMain textarea')].filter(el => el.getClientRects().length > 0 && el.type !== 'hidden');
      return ctrls.filter(el => {
        if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) return false;
        if (el.closest('label')) return false;
        if (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) return false;
        return true;
      }).length;
    });
    check(unlabeledSim === 0, `semua kontrol Simulator DSI P15 memiliki label aksesibel (tanpa label: ${unlabeledSim})`);

    // Label aksesibel pada modal Cari dan modal Impor
    await page.evaluate(() => openSearch());
    const cariLabeled = await page.evaluate(() => {
      const i = document.getElementById('cariQ');
      return !!i && !!(i.getAttribute('aria-label') || i.closest('label') || document.querySelector('label[for="cariQ"]'));
    });
    check(cariLabeled, 'input modal Cari (#cariQ) punya label aksesibel');
    await page.evaluate(() => closeModal());

    await page.evaluate(() => openImportModal());
    const importLabeled = await page.evaluate(() => {
      const ta = document.getElementById('importText');
      return !!ta && !!(ta.getAttribute('aria-label') || ta.closest('label') || document.querySelector('label[for="importText"]'));
    });
    check(importLabeled, 'textarea modal Impor (#importText) punya label aksesibel');
    await page.evaluate(() => closeModal());

    // cursor: pointer pada tombol aktif
    await page.goto(`${URL0}#/`);
    await waitReady(page);
    const badCursor = await page.evaluate(() => {
      const btns = [...document.querySelectorAll('button:not([disabled])')].filter(b => b.getClientRects().length > 0);
      return btns.filter(b => getComputedStyle(b).cursor !== 'pointer').length;
    });
    check(badCursor === 0, `semua tombol aktif memakai cursor: pointer (gagal: ${badCursor})`);
    await ctx.close();
  }

  // Reduced motion
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', e => check(false, `reduced-motion pageerror: ${e.message}`));
    await page.goto(`${URL0}#/c/dasar-sistem-informasi/m/p15/flashcard`);
    await waitReady(page);
    const dur = await page.evaluate(() => getComputedStyle(document.querySelector('#fc-0 .card-inner') || document.body).transitionDuration);
    check(dur === '0.001s' || dur === '0s' || dur === '0.01ms' || parseFloat(dur) <= 0.01, `prefers-reduced-motion menonaktifkan durasi transisi panjang (dapat ${dur})`);
    await ctx.close();
  }

  // ---------- 6. Dukungan multi-semester (tersembunyi saat 1 semester, aktif & persisten saat >1 semester) ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', e => check(false, `multi-semester pageerror: ${e.message}`));

    await page.goto(`${URL0}#/`);
    await waitReady(page);
    const single = await page.evaluate(() => ({
      hasSwitcher: !!document.getElementById('semSwitcher'),
      groups: document.querySelectorAll('#selCourse-list .dd-group').length,
      hdr: document.querySelector('#appHeader')?.textContent || ''
    }));
    check(!single.hasSwitcher, 'pemilih semester tersembunyi saat baru ada 1 semester');
    check(single.groups === 0, 'dropdown matkul tidak berkelompok saat 1 semester');
    check(single.hdr.includes('Semester 1'), 'header menampilkan Semester 1 secara default');

    // Tambahkan 1 matkul Semester 2 via saveImported untuk menguji mode multi-semester
    await page.evaluate(() => {
      saveImported([{
        id: 'pbo-uji-s2',
        nama: 'Pemrograman Berorientasi Objek',
        semester: 'Semester 2',
        meetings: [{
          id: 'p1',
          nomor: 1,
          judul: 'Konsep Kelas dan Objek',
          ujian: 'UTS',
          cheatsheet: [{ type: 'text', body: 'Materi uji Semester 2.' }],
          simulator: [],
          flashcards: [{ q: 'Apa itu kelas?', a: 'Cetak biru objek.' }],
          quiz: [{ q: 'Objek adalah?', opts: ['Instans kelas', 'Kompiler'], ans: 0 }]
        }]
      }]);
      route('#/');
    });
    await waitReady(page);

    const multi = await page.evaluate(() => ({
      hasSwitcher: !!document.getElementById('semSwitcher'),
      btns: [...document.querySelectorAll('#semSwitcher button')].map(b => ({ text: b.textContent.trim(), pressed: b.getAttribute('aria-pressed') })),
      groups: [...document.querySelectorAll('#selCourse-list .dd-group')].map(g => g.textContent.trim()),
      mainText: document.querySelector('#appMain')?.textContent || '',
      title: document.title
    }));
    check(multi.hasSwitcher, 'pemilih semester muncul otomatis saat ada >1 semester');
    check(multi.btns.length === 2 && multi.btns[0].text === 'Semester 1' && multi.btns[1].text === 'Semester 2' && multi.btns[1].pressed === 'true', `default memilih semester terbaru Semester 2 (${JSON.stringify(multi.btns)})`);
    check(JSON.stringify(multi.groups) === JSON.stringify(['Semester 1', 'Semester 2', 'Jalur Mandiri']), `dropdown matkul dikelompokkan per semester & Jalur Mandiri (${JSON.stringify(multi.groups)})`);
    check(multi.mainText.includes('Pemrograman Berorientasi Objek'), 'matkul Semester 2 tampil saat Semester 2 aktif');
    check(multi.mainText.includes('Struktur Data & Algoritma'), 'jalur mandiri tetap tampil saat Semester 2 aktif');
    check(multi.title.includes('Semester 2'), `document.title mengikuti semester aktif (${multi.title})`);

    // Pindah ke Semester 1 dan cek persistensi setelah reload
    await page.click('#semSwitcher button[data-sem="Semester 1"]');
    await waitReady(page);
    const s1 = await page.evaluate(() => ({
      ls: localStorage.getItem('sinau:semester'),
      pressed: document.querySelector('#semSwitcher button[data-sem="Semester 1"]')?.getAttribute('aria-pressed'),
      hasPeta: !!document.querySelector('table.peta'),
      mainText: document.querySelector('#appMain')?.textContent || ''
    }));
    check(s1.ls === 'Semester 1' && s1.pressed === 'true', 'pindah ke Semester 1 tersimpan di localStorage');
    check(s1.hasPeta && !s1.mainText.includes('Pemrograman Berorientasi Objek'), 'Peta belajar Semester 1 tidak tercampur matkul Semester 2');

    await page.reload();
    await waitReady(page);
    const s1Reload = await page.evaluate(() => document.querySelector('#semSwitcher button[data-sem="Semester 1"]')?.getAttribute('aria-pressed'));
    check(s1Reload === 'true', 'pilihan Semester 1 bertahan setelah reload');

    // Deep-link ke matkul Semester 1 tetap terbuka walau Semester 2 sedang dipilih
    await page.click('#semSwitcher button[data-sem="Semester 2"]');
    await waitReady(page);
    await page.goto(`${URL0}#/c/dasar-sistem-informasi`);
    await waitReady(page);
    const deepText = await page.locator('#appMain').innerText();
    check(deepText.includes('Dasar-dasar Sistem Informasi'), 'tautan langsung ke matkul Semester 1 tetap bisa dibuka saat Semester 2 aktif');

    // Cek overflow mobile + dark mode saat pemilih semester tampil
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${URL0}#/`);
    await waitReady(page);
    await page.click('button[onclick="toggleTheme()"]');
    const ovDark = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    check(ovDark.sw <= ovDark.cw, `multi-semester tanpa overflow horizontal di mobile dark mode (${ovDark.sw} <= ${ovDark.cw})`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (fails.length) {
  console.error(`\na11y-theme: ${fails.length} gagal dari ${ok.length + fails.length} pemeriksaan.`);
  process.exit(1);
}
console.log(`a11y-theme: ${ok.length} pemeriksaan lulus (bundle split, dark mode, responsive, a11y, multi-semester).`);
