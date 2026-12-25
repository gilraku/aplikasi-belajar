// Tes balapan pencarian, jalur di graf, koin, dan rute terdekat (src/scripts/balapan.js).
// 1. Langkah tiap lajur = kode C++ yang ditampilkan di lab, dikompilasi dan dihitung ulang.
// 2. Pernyataan di pelajarannya berlaku untuk data yang bisa muncul, bukan hanya sekali coba.
// 3. Di browser: tebak, jeda, maju mundur, ke hasil, ganti pengaturan, gerak dikurangi, mode gelap, dan muat di HP.
// Jalankan: npm run build && node tests/balapan.mjs
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { paralel } from './bantu/paralel.mjs';

let cek = 0;
const fails = [];
const ok = (syarat, ...ket) => { cek++; if (!syarat) { fails.push(ket.join(' ')); if (fails.length < 40) console.error('  ✗ ' + ket.join(' ')); } };
const baca = f => fs.readFileSync(path.resolve('src/scripts', f), 'utf8');

const ctx = { esc: String, rich: String, hlCpp: String, act: () => '', window: { addEventListener() {} }, document: { addEventListener() {} } };
vm.createContext(ctx);
vm.runInContext(['algo-lab.js', 'algo-lab-linear.js', 'algo-lab-dasar.js', 'algo-lab-cabang.js', 'algo-lab-strategi.js', 'duel.js', 'balapan.js'].map(baca).join('\n') + ';Object.assign(this, { AL: AL_ALGO, BP, BP_M, BP_V, BP_W, BP_KOIN, BP_MIN, BP_MAX, bpTelusur, bpTetangga, bpKoin, BR_N, BR_L, BR_T, brTetangga, brLurus, brKm, brGaris, brDijkstra });', ctx);
const { AL, BP, BP_M, BP_V, BP_W, BP_KOIN, BP_MIN, BP_MAX, bpTelusur, bpTetangga, bpKoin, BR_N, BR_L, BR_T, brTetangga, brLurus, brKm, brGaris, brDijkstra } = ctx;
const { lib } = createRequire(path.resolve('../sumber/build.js'))('./build.js');

// ---------- 1. Sama dengan kode C++ di lab ----------
const cpp = (nama, isi, input) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'balapan-'));
  try {
    fs.writeFileSync(path.join(dir, 'u.cpp'), `#include <iostream>\n#include <cstring>\nusing namespace std;\n${isi}`);
    execFileSync('g++', ['-O1', '-o', path.join(dir, 'u'), path.join(dir, 'u.cpp')], { stdio: 'pipe' });
    return execFileSync(path.join(dir, 'u'), { input }).toString().trim().split('\n').map(l => l.trim().split(/\s+/).map(Number));
  } finally { fs.rmSync(dir, { recursive: true }); }
};
const ganti = (s, a, b) => { ok(s.includes(a), `kode lab berubah: "${a}" tidak ada`); return s.split(a).join(b); };
const kode = k => AL[k].code.cpp.join('\n');
// Array yang menghitung berapa tempat berbeda yang dibuka berurutan: a[mid] yang dibaca dua kali tetap satu tempat
const HITUNG = 'long C; struct Arr { int v[99]; int akhir; int& operator[](int i) { if (i != akhir) { C++; akhir = i; } return v[i]; } };\nvoid baru(Arr& a) { C = 0; a.akhir = -1; }\n';

const cariSoal = [];
for (const n of [8, 16, 32]) for (const letak of ['acak', 'awal', 'akhir', 'kosong']) for (let i = 0; i < 60; i++) {
  const q = BP.cari.soal({ n, letak }); cariSoal.push({ q, letak });
  ok(q.a.length === n && new Set(q.a).size === n && q.a.every(v => v >= 1 && v <= 99), 'data pencarian', q.a);
  ok(letak === 'kosong' ? !q.a.includes(q.x) : letak === 'awal' ? q.x === q.a[0] : letak === 'akhir' ? q.x === q.a.at(-1) : q.a.includes(q.x), 'letak angka', letak);
}
{
  const hash = ganti(ganti(kode('hash'), 'const int M = 10;', 'int M;'), 'int tabel[M];', 'Arr tabel;');
  const out = cpp('cari', `#include <algorithm>\n${HITUNG}${ganti(kode('linear'), 'int a[]', 'Arr& a')}\n${ganti(kode('biner'), 'int a[]', 'Arr& a')}\n${hash}
int main() { int n, x; while (cin >> n >> M >> x) { Arr a; for (int i = 0; i < n; i++) cin >> a.v[i];
  for (int i = 0; i < M; i++) tabel.v[i] = -1;
  long s = 0; for (int i = 0; i < n; i++) { baru(tabel); sisip(a.v[i]); s += C; }
  baru(a); int p = linearSearch(a, n, x); cout << C << " " << p << " "; sort(a.v, a.v + n);
  baru(a); p = binarySearch(a, n, x); cout << C << " " << p << " "; baru(tabel); p = cari(x); cout << C << " " << p << " " << s << "\\n"; } }`,
    cariSoal.map(({ q }) => [q.a.length, q.m, q.x, ...q.a].join(' ')).join('\n'));
  ok(out.length === cariSoal.length, 'keluaran C++ pencarian tidak lengkap');
  cariSoal.forEach(({ q }, i) => {
    const R = BP.cari.lari(q), v = out[i];
    R.forEach((r, k) => ok(v[2 * k] === r.T && v[2 * k + 1] === (r.hit ? r.cek.at(-1) : -1), 'pencarian', k, `[${q.a}] cari ${q.x}: C++ ${v.slice(2 * k, 2 * k + 2)}, balapan ${r.T}`));
    ok(v[6] === R[2].sisip, 'biaya mengisi hash table', v[6], R[2].sisip);
  });
}
const grafSoal = [];
for (const peta of ['acak', 'kosong', 'labirin']) for (const tuju of ['dekat', 'jauh', 'acak']) for (let i = 0; i < 40; i++) grafSoal.push({ peta, tuju, q: BP.graf.soal({ peta, tuju }) });
{
  const siap = k => ganti(ganti(kode(k), 'const int N = 8;', `const int N = ${BP_V};`), "cout << char('A' + u) << \" \";", 'cout << u << " ";');
  const out = cpp('graf', `namespace B {\n${siap('bfs')}\n}\nnamespace D {\n${siap('dfs')}\n}
int main() { string s; while (cin >> s) { memset(B::adj, 0, sizeof B::adj); memset(B::dikunjungi, 0, sizeof B::dikunjungi); memset(D::dikunjungi, 0, sizeof D::dikunjungi);
  for (int u = 0; u < ${BP_V}; u++) for (int v = 0; v < ${BP_V}; v++) { int a = u / ${BP_W} - v / ${BP_W}, b = u % ${BP_W} - v % ${BP_W}; B::adj[u][v] = s[u] == '.' && s[v] == '.' && a * a + b * b == 1; }
  memcpy(D::adj, B::adj, sizeof B::adj); B::bfs(0); cout << "\\n"; D::dfs(0); cout << "\\n"; } }`, grafSoal.map(({ q }) => q.peta.map(t => t ? '#' : '.').join('')).join('\n'));
  ok(out.length === 2 * grafSoal.length, 'keluaran C++ graf tidak lengkap');
  grafSoal.forEach(({ q, peta, tuju }, i) => {
    const R = BP.graf.lari(q), di = `${peta}/${tuju}`;
    // Jarak terpendek dihitung ulang dengan cara lain: perbaiki jarak sampai tidak berubah
    const j = Array(BP_V).fill(Infinity); j[0] = 0; for (let k = 0, ubah = true; ubah; k++) { ubah = false; for (let u = 0; u < BP_V; u++) if (!q.peta[u]) for (const v of bpTetangga(q.peta, u)) if (j[u] + 1 < j[v]) { j[v] = j[u] + 1; ubah = true; } }
    R.forEach((r, k) => {
      ok(out[2 * i + k].join() === r.F.map(f => f.u).join(), di, k ? 'DFS' : 'BFS', 'urutan kunjungan berbeda dari C++');
      ok(out[2 * i + k].indexOf(q.x) + 1 === r.T && r.T > 1, di, 'langkah sampai tujuan');
      ok(r.jalur[0] === 0 && r.jalur.at(-1) === q.x && new Set(r.jalur).size === r.jalur.length && r.jalur.every((v, z) => !z || bpTetangga(q.peta, r.jalur[z - 1]).includes(v)), di, 'jalur terputus');
      ok(r.jalur.every(v => r.F.slice(0, r.T).some(f => f.u === v)), di, 'jalur melewati kotak yang belum dikunjungi');
    });
    ok(R[0].jalur.length === j[q.x] + 1, di, 'jalur BFS bukan yang terpendek'); ok(R[1].jalur.length >= R[0].jalur.length, di, 'jalur DFS lebih pendek dari BFS');
    if (peta === 'labirin') ok(R[1].jalur.join() === R[0].jalur.join(), 'labirin punya lebih dari satu jalur');
  });
}
{
  const soal = Object.values(BP_KOIN).flatMap(koin => Array.from({ length: BP_MAX - BP_MIN + 1 }, (_, i) => ({ koin, J: i + BP_MIN })));
  const g = ganti(ganti(kode('greedy'), 'while (jumlah >= koin[i])', 'while (C++, jumlah >= koin[i])'), 'cout << koin[i] << " ";', ''), d = ganti(kode('koindp'), 'if (c <= x &&', 'if (C++, c <= x &&');
  const out = cpp('koin', `long C;\n${g}\n${d}\nint main() { int n, J, k[9]; while (cin >> n >> J) { for (int i = 0; i < n; i++) cin >> k[i]; C = 0; int a = koinGreedy(k, n, J); cout << a << " " << C << " "; C = 0; a = koinMinimum(k, n, J); cout << a << " " << C << "\\n"; } }`, soal.map(q => [q.koin.length, q.J, ...q.koin].join(' ')).join('\n'));
  ok(out.length === soal.length, 'keluaran C++ koin tidak lengkap');
  soal.forEach((q, i) => {
    const R = bpKoin(q), di = `koin ${q.koin} jumlah ${q.J}`, n = v => v === Infinity ? -1 : v;
    ok(out[i].join() === [n(R[0].n), R[0].T, n(R[1].n), R[1].T].join(), di, 'C++', out[i], 'balapan', R.map(r => [r.n, r.T]));
    ok(R[1].n < Infinity && R[1].ambil.length === R[1].n && R[1].ambil.reduce((a, b) => a + b, 0) === q.J, di, 'koin DP tidak pas');
    ok(R[0].ambil.reduce((a, b) => a + b, 0) + R[0].sisa === q.J, di, 'koin greedy tidak pas');
    ok(R[0].T < R[1].T && R[1].T === q.J * q.koin.length, di, 'greedy harus selesai lebih dulu, DP = jumlah × koin');
    if (q.koin === BP_KOIN.rupiah) ok(R[0].n === R[1].n, di, 'greedy harus tepat untuk 20, 10, 5, 2, 1');
  });
}

// Rute terdekat: BFS dan Dijkstra dari lab, A* dari kode yang ditampilkan di pelajarannya
const ruteSoal = [];
for (const jalan of ['memutar', 'lurus']) for (const tuju of ['jauh', 'dekat', 'acak']) for (let i = 0; i < 150; i++) ruteSoal.push({ jalan, tuju, q: BP.rute.soal({ jalan, tuju }) });
{
  const V = BR_N, bintang = lib.flatMap(c => c.meetings).find(m => m.id === 'balapan-rute').materi.find(b => b.type === 'kode-jelas').kode.join('\n');
  const bfs = ganti(ganti(kode('bfs'), 'const int N = 8;', `const int N = ${V};`), "cout << char('A' + u) << \" \";", 'cout << u << " ";');
  const dij = ganti(ganti(kode('dijkstra'), 'const int N = 6; ', `const int N = ${V}; `), 'selesai[u] = true;', 'selesai[u] = true; cout << u << " ";');
  const out = cpp('rute', `namespace B {\n${bfs}\n}\nnamespace D {\n${dij}\n}\nnamespace S {\n${ganti(bintang, 'selesai[u] = true;', 'selesai[u] = true; cout << u << " ";')}\n}
int main() { int m, x; while (cin >> m >> x) { memset(B::adj, 0, sizeof B::adj); memset(B::dikunjungi, 0, sizeof B::dikunjungi); memset(D::w, 0, sizeof D::w);
  while (m--) { int u, v, k; cin >> u >> v >> k; B::adj[u][v] = B::adj[v][u] = 1; D::w[u][v] = D::w[v][u] = k; }
  for (int i = 0; i < ${V}; i++) cin >> S::h[i];
  memcpy(S::w, D::w, sizeof D::w); B::bfs(0); cout << "\\n"; D::dijkstra(0); cout << "\\n"; for (int i = 0; i < ${V}; i++) cout << D::jarak[i] << " "; cout << "\\n"; int r = S::aStar(0, x); cout << x << " " << r << "\\n"; } }`,
    ruteSoal.map(({ q }) => [q.ruas.length, q.x, ...q.ruas.flatMap(e => e.slice(0, 3)), ...q.titik.map((_, u) => brLurus(q, u, q.x))].join(' ')).join('\n'));
  ok(out.length === 4 * ruteSoal.length, 'keluaran C++ rute tidak lengkap');
  ruteSoal.forEach(({ q, jalan, tuju }, i) => {
    const R = BP.rute.lari(q), di = `rute ${jalan}/${tuju}`, [b, d, jarak, s] = out.slice(4 * i, 4 * i + 4), urut = r => r.F.map(f => f.u);
    // Jarak km terpendek dan perkiraan dihitung ulang dengan cara lain (Floyd-Warshall)
    const w = Array.from({ length: V }, (_, u) => Array.from({ length: V }, (_, v) => u === v ? 0 : Infinity)); q.ruas.forEach(([u, v, k]) => { w[u][v] = w[v][u] = k; });
    for (let k = 0; k < V; k++) for (let u = 0; u < V; u++) for (let v = 0; v < V; v++) w[u][v] = Math.min(w[u][v], w[u][k] + w[k][v]);
    ok(b.join() === urut(R[0]).join(), di, 'urutan BFS berbeda dari C++'); ok(d.join() === urut(R[1]).join(), di, 'urutan Dijkstra berbeda dari C++');
    ok(s.slice(0, -1).join() === urut(R[2]).slice(0, R[2].T).join() && s.at(-1) === R[2].km, di, 'A* berbeda dari kode di pelajaran', s, urut(R[2]).slice(0, R[2].T), R[2].km);
    ok(jarak.join() === w[0].join() && R[1].km === w[0][q.x] && R[2].km === w[0][q.x] && R[0].km >= w[0][q.x], di, 'panjang rute', R.map(r => r.km), w[0][q.x]);
    ok(q.titik.every((_, u) => brLurus(q, u, q.x) <= w[u][q.x]), di, 'perkiraan melebihi jarak sebenarnya');
    ok(q.ruas.every(([u, v, k]) => k >= Math.hypot(q.titik[u][0] - q.titik[v][0], q.titik[u][1] - q.titik[v][1]) / 10 && k > 0), di, 'jalan lebih pendek dari garis lurus');
    ok(R[2].T <= R[1].T, di, 'A* memeriksa lebih banyak dari Dijkstra');
    R.forEach((r, k) => ok(r.jalur[0] === 0 && r.jalur.at(-1) === q.x && brKm(q, r.jalur) === r.km && r.F[r.T - 1].u === q.x, di, k, 'rute dan km tidak cocok'));
    const juara = BP.rute.juara(R); ok(juara.some(Boolean) && R.every((r, k) => !juara[k] || r.km === w[0][q.x]) && (R[0].km === w[0][q.x] || !juara[0]), di, 'juara bukan rute terdekat');
    const G = q.ruas.map(e => brGaris(q, e)); ok(G.every((g, a) => g.mx > 12 && g.mx < BR_L - 12 && g.my > 12 && g.my < BR_T - 12 && q.titik.every(p => Math.hypot(p[0] - g.mx, p[1] - g.my) >= 28) && G.every((h, c) => c <= a || Math.hypot(h.mx - g.mx, h.my - g.my) >= 23) && G.every((h, c) => c === a || h.titik.every(p => Math.hypot(p[0] - g.mx, p[1] - g.my) >= 12))), di, 'angka km bertumpuk');
    // Perkiraan nol = Dijkstra
    if (i % 10 === 0) ok(brDijkstra(q).F.map(f => f.u).join() === d.join(), di, 'tanpa perkiraan harus sama dengan Dijkstra');
  });
}

// ---------- 2. Pernyataan di pelajaran ----------
const T = q => BP.cari.lari(q).map(r => r.T);
for (const { q, letak } of cariSoal) {
  const [l, b] = T(q), n = q.a.length;
  if (letak === 'awal') ok(l === 1, 'linear paling depan harus 1');
  if (letak === 'akhir' || letak === 'kosong') ok(l === n, 'linear paling belakang/tidak ada harus n');
  if (letak === 'kosong' && n === 32) ok(b === 5 || b === 6, 'biner tidak ada, n = 32', b);
}
for (const [n, paling] of [[8, 4], [16, 5], [32, 6]]) { const q = BP.cari.soal({ n, letak: 'acak' }); ok(Math.max(...q.a.map(x => T({ ...q, x })[1])) === paling, 'langkah terbanyak biner', n); }
ok(BP_M[16] === 23, 'kuis memakai 23 tempat');
{
  const g = grafSoal.map(s => ({ ...s, R: BP.graf.lari(s.q) })), acak = g.filter(s => s.peta === 'acak'), b = s => BP.graf.benar(s.R);
  ok(acak.some(s => b(s) === 0) && acak.some(s => b(s) === 1), 'peta berhalangan: BFS dan DFS harus sama-sama bisa menang');
  ok(g.filter(s => s.peta === 'kosong' && s.tuju === 'jauh').some(s => s.R[1].jalur.length > s.R[0].jalur.length + 10), 'tanpa halangan: jalur DFS harus sering berkelok');
}
{
  const jauh = Array.from({ length: 1500 }, () => BP.rute.lari(BP.rute.soal({ jalan: 'memutar', tuju: 'jauh' }))), rata = i => jauh.reduce((a, R) => a + R[i].T, 0) / jauh.length, pas = jauh.filter(R => R[0].km === R[1].km).length / jauh.length;
  ok(pas > .4 && pas < .6, 'BFS menemukan rute terdekat kira-kira separuhnya', pas); ok(Math.abs(rata(1) - 15) < 1 && Math.abs(rata(2) - 10) < 1, 'Dijkstra sekitar 15 dan A* sekitar 10 simpul', rata(1), rata(2));
}
const nk = (koin, J) => bpKoin({ koin: BP_KOIN[koin], J }).map(r => r.n).join();
[['empat', 6, '3,2'], ['tujuh', 14, '5,2'], ['dua', 6, 'Infinity,3'], ['empat', 10, '4,3'], ...[4, 5, 7, 8, 9].map(J => ['empat', J, null])].forEach(([k, J, h]) => { const x = nk(k, J); ok(h ? x === h : x.split(',')[0] === x.split(',')[1], 'contoh koin', k, J, x); });
// Teks hasil tidak pernah kosong atau berisi nilai yang rusak
const periksaTeks = (jenis, q) => {
  const J = BP[jenis], R = J.lari(q), h = J.hasil(q, R); ok(!/undefined|NaN|Infinity|null|\u0000/.test(h), jenis, 'teks hasil', h.slice(0, 200)); if (!J.main) ok(J.pilihan[J.benar(R)], jenis, 'jawaban di luar pilihan');
  R.forEach((r, i) => { const m = J.sel(q, r, i, 0).length; for (let t = 0; t <= r.T; t++) { const s = J.sel(q, r, i, t), k = J.info(q, r, i, t); ok(s.length === m && s.every(v => !/undefined|NaN|Infinity|null/.test(v.join())) && k && !/undefined|NaN|Infinity|null|,\s*$/.test(k), jenis, i, t, 'bingkai', k); } });
};
cariSoal.filter((_, i) => i % 6 === 0).forEach(s => periksaTeks('cari', s.q)); grafSoal.filter((_, i) => i % 6 === 0).forEach(s => periksaTeks('graf', s.q)); ruteSoal.filter((_, i) => i % 12 === 0).forEach(s => periksaTeks('rute', s.q));
Object.keys(BP_KOIN).forEach(koin => { for (let J = BP_MIN; J <= BP_MAX; J++) periksaTeks('koin', BP.koin.soal({ koin, J })); });

const found = lib.flatMap(c => c.meetings.flatMap(m => (m.materi || []).filter(b => b && b.type === 'balapan' && ['cari', 'graf', 'koin', 'rute'].includes(b.jenis)).map(b => ({ c: c.id, m: m.id, b }))));
ok(found.map(f => f.b.jenis).join() === 'cari,graf,rute,koin', 'balapan yang terpasang', found.map(f => f.b.jenis));
console.log(`balapan: ${cek} pemeriksaan hitungan selesai`);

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
const URL0 = `http://127.0.0.1:${server.address().port}${BASE}`, FOTO = process.env.FOTO;
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const UKURAN = [['hp', 360, false, false], ['hp-gelap', 390, true, true], ['desktop', 1280, false, false], ['desktop-gelap', 1280, true, true]];
try {
  await paralel(UKURAN.flatMap(u => found.map(f => [u, f])), {
    buka: async () => ({}), tutup: async () => {},
    kerja: async (_, [[nama, vw, diam, gelap], { c, m, b }]) => {
      const cur = `${m} @${nama}`, k = await browser.newContext({ viewport: { width: vw, height: 844 }, deviceScaleFactor: FOTO ? 2 : 1, reducedMotion: diam ? 'reduce' : 'no-preference' });
      await k.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
      const page = await k.newPage(); page.on('pageerror', e => ok(false, cur, 'error JS:', e.message));
      // HP: huruf cadangan yang lebar, supaya tetap muat saat font situs gagal dimuat
      if (nama === 'hp') await page.addInitScript(() => addEventListener('DOMContentLoaded', () => { const x = document.createElement('style'); x.textContent = '.bl * { font-family: "DejaVu Sans", Verdana, sans-serif !important; }'; document.head.append(x); }));
      await page.goto(`${URL0}#/c/${c}/m/${m}/materi`);
      const bl = page.locator('.bl'), r = x => bl.locator(`[data-r="${x}"]`), g = x => bl.locator(`[data-g="${x}"]`), angka = async () => Number((await r('now').textContent()).replace(/\D/g, ''));
      await bl.waitFor({ timeout: 15000 });
      if (gelap) await page.evaluate(() => document.documentElement.classList.add('dark'));
      const foto = async x => { if (FOTO) { await page.waitForTimeout(250); await bl.screenshot({ path: path.join(FOTO, `${b.jenis}-${nama}-${x}.png`) }); } };
      const muat = async x => {
        const w = await bl.evaluate(el => ({
          hal: document.documentElement.scrollWidth - innerWidth,
          luber: [...el.querySelectorAll('*')].filter(y => y.getClientRects().length && y.getBoundingClientRect().right > el.getBoundingClientRect().right + 1).map(y => y.className || y.tagName).slice(0, 3),
          teks: [...el.querySelectorAll('.bp-sel span, .bl-fin, .bp-nama, .bl-box, .bl-lane')].filter(y => y.scrollWidth > y.clientWidth + 1).map(y => y.className + ':' + y.textContent).slice(0, 3),
          rapat: (() => { const p = [...el.querySelectorAll('.br-peta button')].map(y => y.getBoundingClientRect()); return p.some((a, i) => p.some((c, j) => j > i && Math.abs(a.left - c.left) < 43.5 && Math.abs(a.top - c.top) < 43.5)); })(),
          kecil: [...el.querySelectorAll('button')].filter(y => y.getClientRects().length && y.getBoundingClientRect().height < 43.5).map(y => y.textContent),
          lawan: [...el.querySelectorAll('.bl-lh')].filter(y => { const [p, q] = [...y.children].map(z => z.getBoundingClientRect()); return q.width && p.right > q.left + 1; }).length
        }));
        ok(w.hal <= 0 && !w.luber.length && !w.teks.length && !w.rapat && !w.kecil.length && !w.lawan, cur, x, 'tampilan', JSON.stringify(w));
      };
      const state = () => bl.evaluate(el => BLOCKS[+el.querySelector('sinau-balapan').dataset.n].state);
      const sesuai = async x => {
        const s = await state(), J = BP[b.jenis], R = J.lari(s.q), teks = await r('res').innerText();
        ok(R.every(v => teks.includes(`${v.T.toLocaleString('id-ID')} ${J.satuan}`)) && !/undefined|NaN/.test(teks), cur, x, 'angka hasil', teks.slice(0, 150));
        ok(await bl.locator('.bl-fin.is-on').count() === R.length, cur, x, 'lencana selesai');
        if (J.main && s.guess != null) ok(teks.includes(J.kata(R, s)) && teks.includes(brKm(s.q, s.rute) === R[1].km ? 'memang yang terdekat' : 'lebih jauh dari yang terdekat'), cur, x, 'penilaian rute');
        else if (s.guess != null) ok(teks.includes(s.guess === J.benar(R) ? 'Tebakanmu tepat' : 'Tebakanmu meleset'), cur, x, 'penilaian tebakan'); else ok(!/Tebakanmu|Rutemu/.test(teks), cur, x, 'tidak menebak tetapi dinilai');
      };
      // Peta rute: gambar rute BFS (jalan paling sedikit) atau rute terdekat dengan mengetuk persimpangan
      const titik = v => bl.locator(`.br-peta [data-v="${v}"]`), gambar = async i => { const J = BP.rute.lari((await state()).q)[i].jalur; for (const v of J.slice(1)) await titik(v).click(); };
      const mulai = async () => { if (b.jenis === 'rute') { await gambar(1); await g(0).click(); } else await g(1).click(); };
      if (b.jenis === 'rute') {
        const q = (await state()).q, [v, km] = brTetangga(q, 0)[0], kata = () => r('rutekata').innerText(), jauh = q.titik.findIndex((_, u) => u && !brTetangga(q, 0).some(t => t[0] === u));
        ok(await bl.locator('.bl-lanes').isHidden() && await g(0).getAttribute('aria-disabled') === 'true', cur, 'belum sampai T sudah bisa diadu');
        await titik(jauh).click({ force: true }); ok((await state()).rute.join() === '0', cur, 'melompat ke simpul yang tidak tersambung');
        await titik(v).click(); ok((await kata()).includes(`${km} km`) && (await titik(v).getAttribute('aria-label')).includes('batalkan'), cur, 'panjang rute', await kata()); await muat('menggambar');
        await titik(v).click(); ok((await state()).rute.join() === '0' && (await kata()).includes('Ketuk persimpangan'), cur, 'mundur satu');
        await titik(v).focus(); await page.keyboard.press('Enter'); ok((await state()).rute.join() === `0,${v}`, cur, 'keyboard');
        await r('hapus').click(); ok((await state()).rute.join() === '0', cur, 'hapus rute');
      }
      ok(await r('ctl').isHidden() && await r('res').isHidden() && !await bl.locator('.bl-fin.is-on').count(), cur, 'keadaan awal'); await muat('awal'); await foto('1awal');
      await mulai();
      if (!diam) {
        await page.waitForFunction(() => +document.querySelector('.bl [data-r="now"]').textContent > 0, null, { timeout: 4000 });
        if (await r('pp').textContent() === 'Jeda') await r('pp').click();
        await r('scrub').fill('1'); ok(await angka() === 1, cur, 'geser'); ok(await r('ctl').isVisible(), cur, 'kendali hilang');
        // Soalnya acak: angka yang dicari bisa ketemu di langkah 1 atau 2, jadi "maju" sudah sampai akhir dan tombol ke hasil hilang
        const akhir = +await r('scrub').getAttribute('max'), dua = Math.min(2, akhir);
        if (akhir > 1) await r('fw').click(); ok(await angka() === dua, cur, 'maju satu langkah'); await page.waitForTimeout(150); ok(await angka() === dua, cur, 'jeda');
        await r('scrub').fill(String(Math.round(+await r('scrub').getAttribute('max') * .5))); await muat('tengah'); await foto('2tengah');
        if (await r('skip').isVisible()) await r('skip').click(); else await r('scrub').fill(String(akhir));
      }
      await sesuai('hasil'); await muat('hasil'); await foto('3hasil');
      await r('bk').click(); ok(await r('res').isVisible(), cur, 'hasil hilang saat mundur');
      ok(await page.evaluate(() => S.prog.interacted.has(BLOCKS[+document.querySelector('.bl sinau-balapan').dataset.n].path)), cur, 'tidak tercatat sebagai dikerjakan');
      await r('baru').click(); ok(await (b.jenis === 'rute' ? bl.locator('.br-peta .is-maju').first() : g(0)).evaluate(e => e === document.activeElement) && await r('res').isHidden(), cur, 'soal baru');
      // Setiap pengaturan
      const set = bl.locator('[data-set]');
      for (let i = 0; i < await set.count(); i++) {
        await set.nth(i).click(); ok(await set.nth(i).getAttribute('aria-pressed') === 'true', cur, 'pengaturan tidak terpilih');
        await g('').click(); if (!diam) await r('skip').click(); await sesuai(await set.nth(i).textContent()); await muat(await set.nth(i).textContent());
      }
      if (b.jenis === 'koin') { await r('g').fill('30'); ok((await r('soal').textContent()).includes('30') && await r('ctl').isHidden(), cur, 'jumlah uang'); await bl.locator('[data-v="tujuh"]').click(); await g(1).click(); if (!diam) await r('skip').click(); await sesuai('30'); }
      if (b.jenis === 'rute') { await r('baru').click(); await gambar(0); await foto('5gambar'); await g(0).click(); if (!diam) await r('skip').click(); await sesuai('rute BFS'); }
      await muat('akhir'); await foto('4akhir');
      if (!diam) { await r('baru').click(); await g('').click(); await page.evaluate(() => { location.hash = '#/'; }); await page.waitForTimeout(300); ok(!await page.locator('.bl').count(), cur, 'pindah halaman'); }
      await k.close();
    }
  });
} finally { await browser.close(); server.close(); }
console.log(`balapan: ${found.length} blok × ${UKURAN.length} layar, ${cek} pemeriksaan`);
if (fails.length) { console.error(`balapan: ${fails.length} masalah`); process.exit(1); }
console.log('balapan: semua lolos');
