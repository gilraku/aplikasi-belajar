// Validasi materi saat build: kalau ada data yang rusak, build GAGAL dan situs tidak diterbitkan.
// Pesan error menyebut matkul, pertemuan, dan lokasi datanya supaya mudah dicari di sumber/.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

// Gambar materi ada di web/public/materi/...; build gagal kalau berkasnya tidak ada
const IMG = /^materi\/[a-z0-9/_-]+\.(webp|png|jpg)$/;
const imgOk = src => IMG.test(String(src)) && fs.existsSync(path.resolve(process.cwd(), 'public', String(src)));

// Jenis blok yang dikenali mesin (objek R di src/scripts/engine.js)
export const BLOCK_TYPES = ['text', 'article', 'ayat', 'code', 'playground', 'callout', 'cards', 'list', 'flow', 'row', 'tabs', 'choices', 'table', 'diagram', 'steps', 'shot', 'symbols', 'cara', 'reveal', 'say', 'detective', 'terminal', 'sql-lab', 'trace-lab', 'algo-lab', 'kompleksitas', 'dg-lab', 'http-lab', 'devtools-lab', 'git-lab', 'lab-5k', 'lab-imbuhan', 'lab-kalimat', 'lab-kalimat-en', 'lab-jam', 'lab-rute', 'lab-bedah', 'lab-periksa', 'lab-paragraf', 'lab-judul', 'lab-pustaka', 'lab-susun', 'lab-revisi', 'lab-sitasi', 'lab-tanya', 'lab-banding', 'lab-angka', 'lab-hafalan', 'adegan', 'penelusur', 'bertahap', 'kode-jelas', 'tebak', 'duel', 'balapan', 'exercise'];

const str = z.string().trim().min(1, 'tidak boleh kosong');
const optValue = o => (o && typeof o === 'object' ? o.value : o);
const normKal = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
function canBuildKalimat(it, target) {
  const want = normKal(target), toks = it.tokens || [], alt = it.alt || {};
  const reach = (i, acc) => i === toks.length ? normKal(acc.join(' ')) === want
    : ['', toks[i], ...(alt[i] || [])].some(w => reach(i + 1, w ? acc.concat(w) : acc));
  return reach(0, []);
}

const Block = z.lazy(() => z.looseObject({
  type: z.enum(BLOCK_TYPES, { error: i => `jenis blok "${i.input}" tidak dikenal (yang ada: ${BLOCK_TYPES.join(', ')})` }),
  blocks: z.array(Block).optional(),
  tabs: z.array(z.looseObject({ blocks: z.array(Block).optional() })).optional()
}).superRefine((b, ctx) => {
  if (b.type === 'exercise') (b.rows || []).forEach((r, ri) => (r.fields || []).forEach((f, fi) => {
    if (Array.isArray(f.options) && f.answer != null && !f.options.map(optValue).includes(f.answer))
      ctx.addIssue({ code: 'custom', path: ['rows', ri, 'fields', fi, 'answer'], message: `jawaban "${f.answer}" tidak ada di pilihan (${f.options.map(optValue).join(' / ')})` });
  }));
  if (b.type === 'shot' && !imgOk(b.src)) ctx.addIssue({ code: 'custom', path: ['src'], message: `gambar "${b.src}" tidak ada (taruh di web/public/materi/<matkul>/<pN>/nama.webp)` });
  if (b.type === 'steps') (b.items || []).forEach((x, i) => { if (x && x.img && !imgOk(x.img.src)) ctx.addIssue({ code: 'custom', path: ['items', i, 'img', 'src'], message: `gambar "${x.img.src}" tidak ada di web/public` }); });
  if (b.type === 'symbols' && !(Array.isArray(b.groups) && b.groups.length && b.groups.every(g => Array.isArray(g.headers) && Array.isArray(g.rows) && g.rows.every(r => r && typeof r.svg === 'string' && typeof r.name === 'string')))) ctx.addIssue({ code: 'custom', path: ['groups'], message: 'symbols butuh groups[] berisi headers[] dan rows[] { svg, name }' });
  if (b.type === 'cara') (b.tabs || []).forEach((t, ti) => ['klik', 'query'].forEach(k => ((t && t[k] && t[k].imgs) || []).forEach((im, ii) => { if (!imgOk(im && im.src)) ctx.addIssue({ code: 'custom', path: ['tabs', ti, k, 'imgs', ii], message: `gambar "${im && im.src}" tidak ada di web/public` }); })));
  if (b.type === 'steps' && !(Array.isArray(b.items) && b.items.length && b.items.every(x => x && typeof x.title === 'string'))) ctx.addIssue({ code: 'custom', path: ['items'], message: 'steps butuh items berisi { title }' });
  if (b.type === 'trace-lab') {
    if (!Array.isArray(b.cases) || !b.cases.length) ctx.addIssue({ code: 'custom', path: ['cases'], message: 'trace-lab butuh minimal 1 kasus' });
    else b.cases.forEach((c, ci) => {
      if (!Array.isArray(c.panes) || !c.panes.length || c.panes.some(p => !Array.isArray(p.code) || !Array.isArray(p.steps) || !p.steps.length))
        ctx.addIssue({ code: 'custom', path: ['cases', ci, 'panes'], message: 'setiap panel butuh code[] dan steps[]' });
      Object.entries(c.asks || {}).forEach(([k, a]) => {
        if (!Array.isArray(a.opts) || a.ans < 0 || a.ans >= a.opts.length) ctx.addIssue({ code: 'custom', path: ['cases', ci, 'asks', k], message: 'jawaban di luar pilihan' });
      });
    });
  }
  if (b.type === 'algo-lab') {
    const ALGO = { linear: 'cari', biner: 'cari-urut', bubble: '', selection: '', insertion: '', merge: '', quick: '', stack: 'ops:pop', queue: 'ops:deq', linked: 'list', bigo: 'n', array1d: '', array2d: 'matriks', rekursi: 'satu', perulangan: 'n0', kembar: '', bst: 'kunci', hash: 'kunci', bfs: 'graf', dfs: 'graf', pointer: 'dua', structsort: 'rekord', traversal: 'pohon', bsthapus: 'pohon-hapus', kurung: 'kurung', postfix: 'postfix', heap: 'ops:ambil', dijkstra: 'graf-bobot', greedy: 'koin:6:99:60', koindp: 'koin:4:12:12', ransel: 'ransel', cocok: 'teks' };
    const d = b.data, int = v => Number.isInteger(v) && v >= 0 && v <= 99, kind = ALGO[b.algo] || '';
    if (!(b.algo in ALGO)) ctx.addIssue({ code: 'custom', path: ['algo'], message: `algo "${b.algo}" tidak dikenal (yang ada: ${Object.keys(ALGO).join(', ')})` });
    if (kind.startsWith('ops:')) {
      const word = kind.slice(4);
      if (!Array.isArray(d) || d.length < 3 || d.length > 10 || !d.every(v => int(v) || v === word) || !d.some(int)) ctx.addIssue({ code: 'custom', path: ['data'], message: `${b.algo} butuh 3–10 perintah: bilangan 0–99 (masuk) atau "${word}" (keluar), minimal satu bilangan` });
    } else if (kind === 'n') {
      if (!Array.isArray(d) || d.length < 2 || d.length > 5 || !d.every(v => Number.isInteger(v) && v >= 1 && v <= 64) || d.some((v, i) => i && d[i - 1] >= v)) ctx.addIssue({ code: 'custom', path: ['data'], message: 'bigo butuh 2–5 nilai n (1–64), urut naik tanpa kembar' });
    } else if (kind === 'matriks') {
      if (!Array.isArray(d) || d.length < 2 || d.length > 4 || !d.every(r => Array.isArray(r) && r.length === d[0].length && r.length >= 2 && r.length <= 5 && r.every(int))) ctx.addIssue({ code: 'custom', path: ['data'], message: 'array2d butuh 2–4 baris, tiap baris 2–5 bilangan 0–99 dengan panjang sama' });
    } else if (kind === 'satu') {
      if (!Array.isArray(d) || d.length !== 1 || !Number.isInteger(d[0]) || d[0] < 1 || d[0] > 7) ctx.addIssue({ code: 'custom', path: ['data'], message: 'rekursi butuh data [n] dengan n 1–7' });
    } else if (kind === 'dua') {
      if (!Array.isArray(d) || d.length !== 2 || !d.every(v => Number.isInteger(v) && v >= 0 && v <= 98) || d[0] + 1 === d[1]) ctx.addIssue({ code: 'custom', path: ['data'], message: 'pointer butuh data [a, b], bilangan 0–98, dengan b bukan a + 1' });
    } else if (kind === 'rekord') {
      if (!Array.isArray(d) || d.length < 3 || d.length > 6 || !d.every(v => Number.isInteger(v) && v >= 0 && v <= 100)) ctx.addIssue({ code: 'custom', path: ['data'], message: 'structsort butuh 3–6 nilai 0–100' });
    } else if (kind === 'pohon' || kind === 'pohon-hapus') {
      if (!Array.isArray(d) || d.length < 3 || d.length > 8 || !d.every(int) || new Set(d).size !== d.length) ctx.addIssue({ code: 'custom', path: ['data'], message: `${b.algo} butuh 3–8 bilangan bulat 0–99 yang berbeda` });
      if (kind === 'pohon-hapus' && !int(b.target)) ctx.addIssue({ code: 'custom', path: ['target'], message: 'bsthapus butuh target (angka yang dihapus, 0–99)' });
    } else if (kind === 'kurung') {
      if (!Array.isArray(d) || d.length < 2 || d.length > 16 || !d.every(c => typeof c === 'string' && /^[()[\]{}a-zA-Z0-9+\-*/]$/.test(c)) || !d.some(c => '()[]{}'.includes(c))) ctx.addIssue({ code: 'custom', path: ['data'], message: 'kurung butuh 2–16 karakter tunggal (kurung, huruf, angka, + - * /), minimal satu kurung' });
    } else if (kind === 'postfix') {
      let depth = 0, okp = Array.isArray(d) && d.length >= 3 && d.length <= 11;
      if (okp) for (const t of d) { if (int(t)) depth++; else if (['+', '-', '*', '/'].includes(t) && depth >= 2) depth--; else { okp = false; break; } }
      if (!okp || depth !== 1) ctx.addIssue({ code: 'custom', path: ['data'], message: 'postfix butuh 3–11 token (bilangan 0–99 atau + - * /) yang membentuk ekspresi postfix sah' });
    } else if (kind === 'graf-bobot') {
      const ok = Array.isArray(d) && d.length >= 2 && d.length <= 10 && d.every(e => { const m = /^([A-F])-([A-F]):(\d+)$/.exec(e); return m && m[1] !== m[2] && +m[3] >= 1 && +m[3] <= 20; }) && new Set(d.map(e => [e[0], e[2]].sort().join(''))).size === d.length;
      if (!ok) ctx.addIssue({ code: 'custom', path: ['data'], message: 'dijkstra butuh 2–10 sisi berbeda berbentuk "A-B:4" (huruf A–F, bobot 1–20)' });
      if (!(typeof b.target === 'string' && /^[A-F]$/.test(b.target) && ok && d.some(e => e.slice(0, 3).includes(b.target)))) ctx.addIssue({ code: 'custom', path: ['target'], message: 'dijkstra butuh target berupa huruf simpul awal yang ada di sisi-sisinya' });
    } else if (kind.startsWith('koin:')) {
      const [, mk, mv, mj] = kind.split(':').map(Number);
      if (!Array.isArray(d) || d.length < 1 || d.length > mk || !d.every(v => Number.isInteger(v) && v >= 1 && v <= mv) || d.some((v, i) => i && d[i - 1] <= v)) ctx.addIssue({ code: 'custom', path: ['data'], message: `${b.algo} butuh 1–${mk} nilai koin 1–${mv} yang berbeda, urut dari besar ke kecil` });
      if (!(Number.isInteger(b.target) && b.target >= 1 && b.target <= mj)) ctx.addIssue({ code: 'custom', path: ['target'], message: `${b.algo} butuh target (jumlah uang 1–${mj})` });
    } else if (kind === 'ransel') {
      if (!Array.isArray(d) || d.length < 2 || d.length > 4 || !d.every(e => { const m = /^(\d+):(\d+)$/.exec(e); return m && +m[1] >= 1 && +m[1] <= 8 && +m[2] >= 1 && +m[2] <= 99; })) ctx.addIssue({ code: 'custom', path: ['data'], message: 'ransel butuh 2–4 barang berbentuk "berat:nilai" (berat 1–8, nilai 1–99)' });
      if (!(Number.isInteger(b.target) && b.target >= 1 && b.target <= 8)) ctx.addIssue({ code: 'custom', path: ['target'], message: 'ransel butuh target (kapasitas 1–8)' });
    } else if (kind === 'teks') {
      const ok = Array.isArray(d) && d.length >= 3 && d.length <= 16 && d.every(c => typeof c === 'string' && /^[A-Za-z0-9]$/.test(c));
      if (!ok) ctx.addIssue({ code: 'custom', path: ['data'], message: 'cocok butuh 3–16 karakter tunggal (huruf atau angka)' });
      if (!(typeof b.target === 'string' && /^[A-Za-z0-9]{1,5}$/.test(b.target) && ok && b.target.length <= d.length)) ctx.addIssue({ code: 'custom', path: ['target'], message: 'cocok butuh target berupa pola 1–5 huruf/angka, tidak lebih panjang dari teks' });
    } else if (kind === 'n0') {
      if (!Array.isArray(d) || d.length !== 1 || !Number.isInteger(d[0]) || d[0] < 0 || d[0] > 6) ctx.addIssue({ code: 'custom', path: ['data'], message: 'perulangan butuh data [n] dengan n 0–6' });
    } else if (kind === 'kunci') {
      if (!Array.isArray(d) || d.length < 3 || d.length > 8 || !d.every(int)) ctx.addIssue({ code: 'custom', path: ['data'], message: `${b.algo} butuh 3–8 bilangan bulat 0–99` });
      if (!int(b.target)) ctx.addIssue({ code: 'custom', path: ['target'], message: `${b.algo} butuh target (angka yang dicari, 0–99)` });
    } else if (kind === 'graf') {
      const ok = Array.isArray(d) && d.length >= 2 && d.length <= 12 && d.every(e => /^[A-H]-[A-H]$/.test(e) && e[0] !== e[2]);
      if (!ok) ctx.addIssue({ code: 'custom', path: ['data'], message: `${b.algo} butuh 2–12 sisi berbentuk "A-B" (huruf A–H, dua huruf berbeda)` });
      if (!(typeof b.target === 'string' && /^[A-H]$/.test(b.target) && ok && d.some(e => e.includes(b.target)))) ctx.addIssue({ code: 'custom', path: ['target'], message: `${b.algo} butuh target berupa huruf simpul awal yang ada di sisi-sisinya` });
    } else if (kind === 'list') {
      if (!Array.isArray(d) || d.length < 2 || d.length > 6 || !d.every(int)) ctx.addIssue({ code: 'custom', path: ['data'], message: 'linked butuh 2–6 bilangan bulat 0–99' });
      if (!int(b.target)) ctx.addIssue({ code: 'custom', path: ['target'], message: 'linked butuh target (angka yang dihapus, 0–99)' });
    } else if (!Array.isArray(d) || d.length < 3 || d.length > 8 || !d.every(int)) ctx.addIssue({ code: 'custom', path: ['data'], message: 'algo-lab butuh data 3–8 bilangan bulat 0–99' });
    else if (ALGO[b.algo] === 'cari-urut' && d.some((v, i) => i && d[i - 1] > v)) ctx.addIssue({ code: 'custom', path: ['data'], message: 'data pencarian biner harus sudah urut naik' });
    if ((kind === 'cari' || kind === 'cari-urut') && !int(b.target)) ctx.addIssue({ code: 'custom', path: ['target'], message: 'algoritma pencarian butuh target (bilangan bulat 0–99)' });
  }
  if (b.type === 'kompleksitas') {
    const ALGOS = ['linear', 'biner', 'bubble', 'selection', 'insertion', 'merge', 'quick', 'stack', 'queue', 'linked', 'bigo', 'array1d', 'array2d', 'rekursi', 'perulangan', 'kembar', 'bst', 'hash', 'bfs', 'dfs', 'pointer', 'structsort', 'traversal', 'bsthapus', 'kurung', 'postfix', 'heap', 'dijkstra', 'greedy', 'koindp', 'ransel', 'cocok'];
    const okUkur = (u, path) => {
      if (u == null) return;
      if (!Array.isArray(u) || u.length < 2 || u.some(x => !x || !Array.isArray(x.data) || !x.data.length)) ctx.addIssue({ code: 'custom', path, message: 'ukur butuh minimal 2 masukan { data: [...] }' });
      else if (u.some((x, i) => i && x.data.length <= u[i - 1].data.length)) ctx.addIssue({ code: 'custom', path, message: 'ukur harus urut dari n kecil ke besar' });
    };
    if (b.banding) {
      if (!Array.isArray(b.banding) || !b.banding.length || b.banding.some(a => !ALGOS.includes(a.algo) || typeof a.hitung !== 'string' || !a.nama)) ctx.addIssue({ code: 'custom', path: ['banding'], message: 'banding butuh [{ algo, hitung, nama }] dengan algo yang dikenal' });
      if (!Array.isArray(b.set) || !b.set.length) ctx.addIssue({ code: 'custom', path: ['set'], message: 'banding butuh set [{ nama, ukur }]' });
      else b.set.forEach((x, i) => { if (!x.nama) ctx.addIssue({ code: 'custom', path: ['set', i, 'nama'], message: 'set butuh nama' }); okUkur(x.ukur || [], ['set', i, 'ukur']); });
    } else {
      if (!ALGOS.includes(b.algo)) ctx.addIssue({ code: 'custom', path: ['algo'], message: `algo "${b.algo}" tidak dikenal` });
      if (!Array.isArray(b.kasus) || !b.kasus.length || b.kasus.some(c => !c || !c.nama || !c.o || !c.kapan || !c.alasan)) ctx.addIssue({ code: 'custom', path: ['kasus'], message: 'kasus butuh [{ nama, o, kapan, alasan }]' });
      else b.kasus.forEach((c, i) => { okUkur(c.ukur, ['kasus', i, 'ukur']); if (c.ukur && typeof b.hitung !== 'string') ctx.addIssue({ code: 'custom', path: ['hitung'], message: 'pengukuran butuh hitung (nama penghitung di lab)' }); });
      if (b.memori && (!b.memori.o || !b.memori.kapan)) ctx.addIssue({ code: 'custom', path: ['memori'], message: 'memori butuh { o, kapan }' });
    }
  }
  if (b.type === 'dg-lab') {
    const issue = (path, message) => ctx.addIssue({ code: 'custom', path, message });
    const keys = Array.isArray(b.opts) ? b.opts.map(o => o && o.k) : [], n = Array.isArray(b.items) ? b.items.length : 0, idx = v => v == null || (Number.isInteger(v) && v >= 0 && v < n);
    if (!['usecase', 'flowchart', 'pos', 'activity', 'class'].includes(b.kind)) issue(['kind'], `kind "${b.kind}" tidak dikenal (usecase, flowchart, pos, activity, class)`);
    if (keys.length < 2 || new Set(keys).size !== keys.length || b.opts.some(o => typeof o.k !== 'string' || typeof o.t !== 'string')) issue(['opts'], 'dg-lab butuh minimal 2 opts { k, t } dengan k berbeda');
    if (!n) issue(['items'], 'dg-lab butuh items[]');
    (b.items || []).forEach((it, i) => {
      if (!it || typeof it.t !== 'string' || typeof it.w !== 'string' || !keys.includes(it.a)) issue(['items', i], `item butuh t, w (alasan), dan a yang ada di opts (${keys.join('/')})`);
      else if (!idx(it.no) || !idx(it.loop) || !idx(it.back)) issue(['items', i], 'no / loop / back harus indeks item yang ada');
      else if (b.kind === 'pos' && (b.shapes || {})[it.a] === 'flow' && !(Array.isArray(it.edge) && it.edge.length === 2 && it.edge.every(v => idx(v)) && typeof it.lx === 'number' && typeof it.ly === 'number')) issue(['items', i], 'aliran data butuh edge [i, j] dan posisi label lx, ly');
      else if (b.kind === 'pos' && !['flow', 'none'].includes((b.shapes || {})[it.a]) && !(typeof it.x === 'number' && typeof it.y === 'number')) issue(['items', i], 'item kind pos butuh x, y');
    });
    if (b.kind === 'pos' && keys.some(k => !['rect', 'ellipse', 'diamond', 'circle', 'store', 'flow', 'none'].includes((b.shapes || {})[k]))) issue(['shapes'], 'shapes harus memberi bentuk untuk setiap opsi');
    if (b.kind === 'usecase' && !(Array.isArray(b.actors) && b.actors.length >= 1 && b.actors.length <= 2 && b.actors.every(x => keys.includes(x.k)))) issue(['actors'], 'usecase butuh 1–2 actors yang k-nya ada di opts');
    if (b.kind === 'class' && keys.some(k => k !== 'X' && !(b.classes || []).some(c => k === c.k + '.a' || k === c.k + '.m'))) issue(['opts'], 'opsi class harus "<kelas>.a", "<kelas>.m", atau "X"');
    if (b.kind === 'pos' && (b.edges || []).some(e => !Array.isArray(e) || !e.every(v => idx(v)))) issue(['edges'], 'edges berisi pasangan indeks item');
  }
  if (b.type === 'http-lab' && !(Array.isArray(b.cases) && b.cases.length && b.cases.every(c => c && typeof c.label === 'string' && c.req && typeof c.req.method === 'string' && typeof c.req.url === 'string' && typeof c.req.host === 'string' && c.res && typeof c.status === 'string' && Array.isArray(c.opts) && c.opts.includes(c.status) && new Set(c.opts).size === c.opts.length && typeof c.why === 'string')))
    ctx.addIssue({ code: 'custom', path: ['cases'], message: 'http-lab butuh cases[] { label, req { method, url, host }, res, status, opts (berisi status, tidak kembar), why }' });
  if (b.type === 'devtools-lab') {
    const ids = (b.nodes || []).map(x => x && x.id);
    if (!Array.isArray(b.nodes) || !b.nodes.length || new Set(ids).size !== ids.length || b.nodes.some((x, i) => typeof x.id !== 'string' || /[|"]/.test(x.id) || typeof x.tag !== 'string' || !Number.isInteger(x.depth) || x.depth < 0 || (i && x.depth > b.nodes[i - 1].depth + 1) || (x.css || []).some(r => !Array.isArray(r) || !/^[a-z-]+$/.test(r[0]) || typeof r[1] !== 'string')))
      ctx.addIssue({ code: 'custom', path: ['nodes'], message: 'devtools-lab butuh nodes[] { id unik tanpa | atau ", tag, depth naik paling banyak 1, css [[properti, nilai]] }' });
    if (!Array.isArray(b.console) || !b.console.length || b.console.some(c => typeof c.cmd !== 'string' || typeof c.out !== 'string')) ctx.addIssue({ code: 'custom', path: ['console'], message: 'devtools-lab butuh console[] { cmd, out }' });
    if (!Array.isArray(b.network) || !b.network.length || b.network.some(f => typeof f.name !== 'string' || typeof f.why !== 'string' || !/^\d{3}$/.test(String(f.status)))) ctx.addIssue({ code: 'custom', path: ['network'], message: 'devtools-lab butuh network[] { name, status (3 angka), type, size, why }' });
  }
  if (b.type === 'git-lab') {
    const CMD = ['edit', 'status', 'add', 'commit', 'log', 'branch', 'switch', 'switchc', 'merge', 'merge-ff', 'push', 'pull'];
    if (!Array.isArray(b.missions) || !b.missions.length || b.missions.some(m => typeof m.t !== 'string' || !CMD.includes(m.cmd) || !Array.isArray(m.chips) || !m.chips.length))
      ctx.addIssue({ code: 'custom', path: ['missions'], message: `git-lab butuh missions[] { t, cmd (${CMD.join('/')}), chips[] }` });
    if (b.start !== undefined && !['awal', 'remote'].includes(b.start)) ctx.addIssue({ code: 'custom', path: ['start'], message: 'start: "awal" atau "remote"' });
  }
  if (b.type === 'diagram' && typeof b.svg !== 'string') ctx.addIssue({ code: 'custom', path: ['svg'], message: 'diagram butuh svg (string)' });
  if (b.type === 'lab-5k' && !(Array.isArray(b.cols) && b.cols.length && Array.isArray(b.rows) && b.rows.length && Array.isArray(b.contexts) && b.contexts.length))
    ctx.addIssue({ code: 'custom', path: ['rows'], message: 'lab-5k butuh cols[], rows[], dan contexts[]' });
  if (b.type === 'lab-imbuhan' && !(Array.isArray(b.affixes) && b.affixes.length && Array.isArray(b.rules) && b.rules.length))
    ctx.addIssue({ code: 'custom', path: ['affixes'], message: 'lab-imbuhan butuh affixes[] dan rules[]' });
  if (b.type === 'lab-kalimat') {
    if (!Array.isArray(b.items) || !b.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'lab-kalimat butuh minimal 1 kalimat di items[]' });
    else b.items.forEach((it, ii) => {
      if (!Array.isArray(it.tokens) || !it.tokens.length || !Array.isArray(it.accept) || !it.accept.length)
        ctx.addIssue({ code: 'custom', path: ['items', ii], message: 'setiap item lab-kalimat butuh tokens[] dan accept[]' });
      else it.accept.forEach((a, ai) => {
        if (!a || !a.text || !canBuildKalimat(it, a.text))
          ctx.addIssue({ code: 'custom', path: ['items', ii, 'accept', ai, 'text'], message: `kalimat "${a && a.text}" tidak bisa dibentuk dari tokens[] dan alt{}` });
      });
    });
  }
  if (b.type === 'lab-kalimat-en' && !((Array.isArray(b.verbs) && b.verbs.length) || (Array.isArray(b.nouns) && b.nouns.length)))
    ctx.addIssue({ code: 'custom', path: ['verbs'], message: 'lab-kalimat-en butuh verbs[] atau nouns[]' });
  if (b.type === 'lab-kalimat-en' && b.tenses !== undefined) {
    const T = ['pres', 'cont', 'past', 'going', 'want', 'like', 'will', 'might'];
    if (!Array.isArray(b.tenses) || !b.tenses.length || b.tenses.some(t => !T.includes(t))) ctx.addIssue({ code: 'custom', path: ['tenses'], message: `tenses berisi: ${T.join(', ')}` });
    else if (b.tenses.includes('cont') && (b.verbs || []).some(v => v.be)) ctx.addIssue({ code: 'custom', path: ['verbs'], message: 'present continuous tidak dipakai bersama be' });
    if (b.start && b.start.tense && !(b.tenses || []).includes(b.start.tense)) ctx.addIssue({ code: 'custom', path: ['start', 'tense'], message: 'start.tense tidak ada di tenses[]' });
  }
  if (b.type === 'lab-tanya') {
    if (!Array.isArray(b.items) || !b.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'lab-tanya butuh minimal 1 kalimat di items[]' });
    else b.items.forEach((it, i) => {
      const k = it && it.kal, w = it && it.kata;
      if (!it || typeof it.nama !== 'string' || !Array.isArray(k) || !k.some(x => x.tanya) || !Array.isArray(w) || w.length < 3 || k.some(x => typeof x.t !== 'string'))
        return ctx.addIssue({ code: 'custom', path: ['items', i], message: 'item lab-tanya butuh nama, kata[] (minimal 3), dan kal[] { t, tanya?, q?, why? }' });
      k.forEach((x, j) => { if (x.tanya && (!w.includes(x.tanya) || typeof x.q !== 'string' || !x.q.startsWith(x.tanya + ' ') || !x.q.endsWith('?') || typeof x.why !== 'string'))
        ctx.addIssue({ code: 'custom', path: ['items', i, 'kal', j], message: `bagian "${x.t}": tanya harus ada di kata[], q diawali kata tanyanya dan diakhiri "?", dan why diisi` });
        Object.keys(x.salah || {}).forEach(z => { if (!w.includes(z) || z === x.tanya) ctx.addIssue({ code: 'custom', path: ['items', i, 'kal', j, 'salah'], message: `petunjuk "${z}" bukan pilihan yang salah` }); }); });
    });
  }
  if (b.type === 'lab-banding') {
    const K = (b.kolom || []).map(c => c && c.k);
    if (!Array.isArray(b.barang) || b.barang.length !== 3 || !K.length || b.barang.some(x => !x || typeof x.nama !== 'string' || !x.v || !x.t || K.some(k => typeof x.v[k] !== 'number' || typeof x.t[k] !== 'string')))
      ctx.addIssue({ code: 'custom', path: ['barang'], message: 'lab-banding butuh tepat 3 barang { nama, v (angka), t (teks) } yang lengkap untuk setiap kolom[] { k, t }' });
    if (!Array.isArray(b.sifat) || !b.sifat.length || b.sifat.some(f => !f || typeof f.adj !== 'string' || !K.includes(f.k) || (f.arah !== 1 && f.arah !== -1)))
      ctx.addIssue({ code: 'custom', path: ['sifat'], message: 'sifat[] butuh { adj, k (kolom), arah: 1 atau -1 }' });
  }
  if (b.type === 'lab-angka' && (!Array.isArray(b.mode) || !b.mode.length || b.mode.some(m => !['tahun', 'tanggal', 'angka'].includes(m) || !(b.contoh && Array.isArray(b.contoh[m]) && b.contoh[m].length))))
    ctx.addIssue({ code: 'custom', path: ['mode'], message: 'lab-angka butuh mode[] (tahun, tanggal, angka) dan contoh[] untuk setiap mode' });
  if (b.type === 'lab-hafalan') {
    if (!Array.isArray(b.mode) || !b.mode.length || b.mode.some(m => !['baca', 'tutup', 'sambung', 'susun'].includes(m))) ctx.addIssue({ code: 'custom', path: ['mode'], message: 'lab-hafalan butuh mode[] (baca, tutup, sambung, susun)' });
    if (!Array.isArray(b.ayat) || !b.ayat.length) ctx.addIssue({ code: 'custom', path: ['ayat'], message: 'lab-hafalan butuh ayat[]' });
    else b.ayat.forEach((a, i) => {
      if (!a || !Number.isInteger(a.no) || typeof a.arti !== 'string' || !Array.isArray(a.potong) || a.potong.length < 2 || a.potong.some(p => !p || !Array.isArray(p.kata) || !p.kata.length || p.kata.some(w => typeof w !== 'string' || !w.trim()) || typeof p.latin !== 'string' || typeof p.arti !== 'string'))
        ctx.addIssue({ code: 'custom', path: ['ayat', i], message: 'setiap ayat butuh no, arti, dan potong[] (minimal 2) { kata[], latin, arti }' });
      else if ((b.mode || []).includes('baca')) {
        const T = b.tajwid && b.tajwid.TANDA && b.tajwid.TANDA[a.no], H = (b.tajwid || {}).HUKUM || {};
        if (!Array.isArray(T) || T.length !== a.potong.length || T.some((r, pi) => r.some((x, xi) => !(x.k[0] <= x.k[1] && x.k[1] < a.potong[pi].kata.length) || (xi && r[xi - 1].k[1] >= x.k[0]) || !x.h.length || x.h.some(h => !H[h]) || !x.bunyi || !x.ket)))
          ctx.addIssue({ code: 'custom', path: ['tajwid'], message: `tajwid ayat ${a.no}: butuh satu daftar per potongan, urut dan tidak tumpang tindih, dengan hukum yang ada di HUKUM` });
      }
    });
  }
  if (b.type === 'lab-jam' && (typeof b.start !== 'number' || !Array.isArray(b.presets) || !b.presets.length))
    ctx.addIssue({ code: 'custom', path: ['presets'], message: 'lab-jam butuh start (angka) dan presets[]' });
  if (b.type === 'adegan') {
    if (typeof b.scene !== 'string' || !/^[a-z0-9-]+$/.test(b.scene)) ctx.addIssue({ code: 'custom', path: ['scene'], message: 'adegan butuh scene berupa id adegan (huruf kecil, angka, tanda -)' });
    if (!Array.isArray(b.steps) || b.steps.some(x => !x || typeof x.sorot !== 'string' || typeof x.html !== 'string')) ctx.addIssue({ code: 'custom', path: ['steps'], message: 'setiap langkah adegan butuh { sorot, html }' });
    if (b.pilih !== undefined && (!b.pilih || !Array.isArray(b.pilih.opsi) || b.pilih.opsi.length < 2 || b.pilih.opsi.some(o => !o || typeof o.v !== 'string' || typeof o.t !== 'string')))
      ctx.addIssue({ code: 'custom', path: ['pilih'], message: 'pilih butuh opsi[] (minimal 2), masing-masing { v, t } berupa teks' });
  }
  if (b.type === 'penelusur') {
    if (!Array.isArray(b.nodes) || b.nodes.length !== 2) ctx.addIssue({ code: 'custom', path: ['nodes'], message: 'penelusur butuh tepat 2 simpul di nodes[]' });
    if (!Array.isArray(b.steps) || !b.steps.length || b.steps.some(x => !x || typeof x.say !== 'string')) ctx.addIssue({ code: 'custom', path: ['steps'], message: 'penelusur butuh minimal 1 langkah, masing-masing dengan say' });
  }
  if (b.type === 'bertahap') {
    if (typeof b.svg !== 'string' || !b.svg.includes('<svg')) ctx.addIssue({ code: 'custom', path: ['svg'], message: 'bertahap butuh svg berupa teks <svg>' });
    if (!Array.isArray(b.steps) || b.steps.length < 2 || b.steps.length > 7 || b.steps.some(x => !x || typeof x.t !== 'string' || typeof x.html !== 'string'))
      ctx.addIssue({ code: 'custom', path: ['steps'], message: 'bertahap butuh 2–7 langkah { t, html }' });
    else if (typeof b.svg === 'string') b.steps.forEach((x, i) => { if (!new RegExp('data-s="[^"]*\\b' + (i + 1) + '\\b').test(b.svg)) ctx.addIssue({ code: 'custom', path: ['steps', i], message: `langkah ${i + 1} tidak menyalakan bagian SVG mana pun (data-s)` }); });
  }
  if (b.type === 'kode-jelas') {
    const kode = b.kode;
    if (!Array.isArray(kode) || !kode.length || kode.some(x => typeof x !== 'string')) ctx.addIssue({ code: 'custom', path: ['kode'], message: 'kode-jelas butuh kode[] berupa baris teks' });
    else {
      if (!Array.isArray(b.catatan) || !b.catatan.length) ctx.addIssue({ code: 'custom', path: ['catatan'], message: 'kode-jelas butuh minimal 1 catatan' });
      else {
        const seen = new Set();
        b.catatan.forEach((x, i) => {
          if (!x || typeof x.judul !== 'string' || typeof x.arti !== 'string' || !Array.isArray(x.at) || !x.at.length || x.at.some(l => !Number.isInteger(l) || l < 0 || l >= kode.length || seen.has(l)))
            ctx.addIssue({ code: 'custom', path: ['catatan', i], message: 'catatan butuh { at: [indeks baris yang ada, tidak dipakai catatan lain], judul, arti }' });
          (x && Array.isArray(x.at) ? x.at : []).forEach(l => seen.add(l));
        });
      }
      if (b.urut !== undefined && (!Array.isArray(b.urut) || b.urut.length !== kode.length || !Array.isArray(b.urutan)))
        ctx.addIssue({ code: 'custom', path: ['urut'], message: 'urut harus sepanjang kode[] dan butuh urutan[] (nama tiap langkah)' });
      else if (b.urut !== undefined && b.urut.some(u => !Number.isInteger(u) || u < 1 || u > b.urutan.length))
        ctx.addIssue({ code: 'custom', path: ['urut'], message: `urut berisi nomor langkah 1–${b.urutan.length} (mulai dari 1, sesuai urutan[])` });
    }
    if (!b.inti || typeof b.inti !== 'object') ctx.addIssue({ code: 'custom', path: ['inti'], message: 'kode-jelas butuh inti { judul, html } (tampil sebelum ada baris yang diklik)' });
  }
  if (b.type === 'tebak' || b.type === 'duel') {
    const issue = (path, message) => ctx.addIssue({ code: 'custom', path, message }), teks = x => typeof x === 'string' && x.trim() !== '';
    const L = Array.isArray(b.langkah) ? b.langkah : [];
    if (!teks(b.title) || !teks(b.q) || !teks(b.why)) issue(['q'], `${b.type} butuh title, q, dan why`);
    if (!Array.isArray(b.opts) || b.opts.length < 2 || !b.opts.every(teks) || !Number.isInteger(b.ans) || !b.opts[b.ans]) issue(['ans'], `${b.type} butuh opts[] (minimal 2) dan ans (indeks pilihan yang benar)`);
    if (!b.sort && (L.length < 2 || !L.every(x => x && teks(x.say)))) issue(['langkah'], `${b.type} butuh minimal 2 langkah { say }`);
    else if (b.type === 'tebak') {
      const isi = b.array || (b.tabel && b.tabel.baris) || b.kandidat || [];
      if (b.tabel && (!Array.isArray(b.tabel.kolom) || !Array.isArray(b.tabel.baris) || b.tabel.baris.some(r => !Array.isArray(r) || r.length !== b.tabel.kolom.length))) issue(['tabel'], 'tabel butuh { kolom, baris } dengan banyak sel yang sama');
      if ([b.array, b.tabel, b.kandidat].filter(Boolean).length > 1) issue(['array'], 'pilih salah satu: array, tabel, atau kandidat (indeks on/ok/off menunjuk ke situ)');
      L.forEach((x, i) => {
        if (['on', 'ok', 'off'].some(k => (x[k] || []).some(v => !Number.isInteger(v) || v < 0 || v >= isi.length))) issue(['langkah', i], 'on/ok/off menunjuk indeks yang tidak ada');
        if ((x.baris || []).some(v => !Number.isInteger(v) || !(b.kode || [])[v])) issue(['langkah', i, 'baris'], 'baris menunjuk baris kode yang tidak ada');
        if (x.kartu && (!Array.isArray(x.kartu) || x.kartu.length !== 2)) issue(['langkah', i, 'kartu'], 'kartu butuh [judul, teks]');
      });
      if (L.some(x => x.out != null) !== teks(b.keluaran)) issue(['keluaran'], 'keluaran (judul kotak) dan out di salah satu langkah harus dipakai berpasangan');
    } else {
      if (!Array.isArray(b.nama) || b.nama.length !== 2 || !b.nama.every(teks)) issue(['nama'], 'duel butuh nama: [kiri, kanan]');
      if (b.menang != null && b.menang !== 0 && b.menang !== 1) issue(['menang'], 'menang berisi 0 (kiri) atau 1 (kanan)');
      const sorts = ['bubble', 'selection', 'insertion', 'merge', 'quick'];
      if (b.sort) { if (!Array.isArray(b.sort.algo) || b.sort.algo.length !== 2 || !b.sort.algo.every(a => sorts.includes(a)) || !Array.isArray(b.sort.data) || b.sort.data.length < 3 || !b.sort.data.every(v => Number.isInteger(v) && v > 0)) issue(['sort'], `sort butuh algo: [dua dari ${sorts.join(', ')}] dan data (minimal 3 bilangan bulat positif)`); }
      else if (b.kolom) L.forEach((x, i) => { if ([x.kiri, x.kanan].some(r => !Array.isArray(r) || r.some(v => !Array.isArray(v) || v.length !== b.kolom.length))) issue(['langkah', i], 'langkah tabel butuh kiri dan kanan berupa baris sepanjang kolom[]'); });
      else L.forEach((x, i) => { if (!teks(x.a) || !teks(x.kiri) || !teks(x.kanan)) issue(['langkah', i], 'langkah duel butuh a (sisi yang dibandingkan), kiri, dan kanan'); });
    }
  }
  if (b.type === 'balapan' && b.jenis !== undefined && !['cari', 'graf', 'koin', 'rute', 'server', 'lb', 'cache', 'db', 'antrean', 'krs'].includes(b.jenis)) ctx.addIssue({ code: 'custom', path: ['jenis'], message: 'jenis balapan: cari, graf, koin, rute, server, lb, cache, db, antrean, atau krs (tanpa jenis = sorting)' });
  if (b.type === 'lab-periksa') {
    ['kataGanti', 'awalParagraf', 'tanpaKoma', 'diTempat', 'kataTugas', 'manual'].forEach(k => { if (!Array.isArray(b[k]) || !b[k].length) ctx.addIssue({ code: 'custom', path: [k], message: `lab-periksa butuh ${k}[]` }); });
    ['awalKalimat', 'tidakBaku', 'asing'].forEach(k => { const o = b[k]; if (!o || typeof o !== 'object' || !Object.keys(o).length || Object.values(o).some(v => typeof v !== 'string' || !v.trim())) ctx.addIssue({ code: 'custom', path: [k], message: `lab-periksa butuh ${k} {kata: saran} tanpa saran kosong` }); });
    (b.manual || []).forEach((x, i) => { if (!x || !Number.isInteger(x.no) || typeof x.t !== 'string') ctx.addIssue({ code: 'custom', path: ['manual', i], message: 'item manual butuh { no, t }' }); });
  }
  if (b.type === 'lab-paragraf') {
    const JENIS = ['deduktif', 'induktif', 'ineratif', 'campuran', 'deskriptif'];
    if (!Array.isArray(b.items) || !b.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'lab-paragraf butuh minimal 1 paragraf di items[]' });
    else b.items.forEach((it, ii) => {
      const k = it && it.kal, u = it && it.utama;
      if (!Array.isArray(k) || k.length < 3 || k.some(x => typeof x !== 'string' || !x.trim()) || !Array.isArray(u) || u.some(x => !Number.isInteger(x) || x < 0 || x >= k.length) || new Set(u).size !== u.length)
        return ctx.addIssue({ code: 'custom', path: ['items', ii], message: 'item lab-paragraf butuh kal[] (minimal 3 kalimat) dan utama[] (indeks kalimat utama, boleh kosong untuk paragraf deskriptif)' });
      // jenis yang ditulis harus cocok dengan letak kalimat utama (aturan yang sama dengan paragrafJenis di labs.js)
      const s = [...u].sort((a, b) => a - b), n = k.length;
      const hitung = !s.length ? 'deskriptif' : s.length === 2 && s[0] === 0 && s[1] === n - 1 ? 'campuran' : s.length !== 1 ? '' : s[0] === 0 ? 'deduktif' : s[0] === n - 1 ? 'induktif' : 'ineratif';
      if (!JENIS.includes(it.jenis) || it.jenis !== hitung) ctx.addIssue({ code: 'custom', path: ['items', ii, 'jenis'], message: `jenis "${it.jenis}" tidak cocok dengan letak kalimat utama (seharusnya "${hitung || 'tidak sah'}")` });
    });
  }
  if (b.type === 'lab-judul') {
    ['kataTugas', 'terikat', 'singkatan'].forEach(k => { if (!Array.isArray(b[k]) || !b[k].length || b[k].some(x => typeof x !== 'string' || !/^[A-Za-z]+$/.test(x))) ctx.addIssue({ code: 'custom', path: [k], message: `lab-judul butuh ${k}[] berisi kata (huruf saja)` }); });
    const o = b.tidakBaku; if (!o || typeof o !== 'object' || Object.values(o).some(v => typeof v !== 'string' || !v.trim())) ctx.addIssue({ code: 'custom', path: ['tidakBaku'], message: 'lab-judul butuh tidakBaku {kata: baku}' });
    (b.contoh || []).forEach((c, i) => { if (!c || typeof c.label !== 'string' || typeof c.t !== 'string') ctx.addIssue({ code: 'custom', path: ['contoh', i], message: 'contoh butuh { label, t }' }); });
  }
  if (b.type === 'lab-pustaka') {
    if (!Array.isArray(b.presets) || !b.presets.length) ctx.addIssue({ code: 'custom', path: ['presets'], message: 'lab-pustaka butuh presets[]' });
    else b.presets.forEach((p, i) => {
      if (!p || typeof p.label !== 'string' || !p.v || !['buku', 'jurnal', 'internet'].includes(p.v.jenis) || typeof p.v.penulis !== 'string' || typeof p.v.judul !== 'string')
        ctx.addIssue({ code: 'custom', path: ['presets', i], message: 'preset butuh { label, v: { jenis (buku/jurnal/internet), penulis, judul, … } }' });
    });
  }
  if (b.type === 'lab-susun') {
    const ok = x => x && ['t', 'w'].every(k => typeof x[k] === 'string' && x[k].trim());
    if (!Array.isArray(b.items) || !b.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'lab-susun butuh items[]' });
    else b.items.forEach((it, i) => { if (!it || typeof it.nama !== 'string' || typeof it.topik !== 'string' || !Array.isArray(it.kal) || it.kal.length < 3 || !it.kal.every(k => ok(k) && typeof k.p === 'string') || !ok(it.sumbang))
      ctx.addIssue({ code: 'custom', path: ['items', i], message: 'item lab-susun butuh nama, topik, kal[] (minimal 3, urut benar) { t, p (peran), w (alasan) }, dan sumbang { t, w }' }); });
  }
  if (b.type === 'lab-revisi') {
    if (!Array.isArray(b.items) || !b.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'lab-revisi butuh items[]' });
    else b.items.forEach((it, i) => { if (!it || typeof it.src !== 'string' || typeof it.lapis !== 'string' || !Array.isArray(it.bag) || !it.bag.some(x => x.x) || it.bag.every(x => x.x) || it.bag.some(x => typeof x.t !== 'string' || (x.x && !x.w)) || !Array.isArray(it.opsi) || it.opsi.length < 2 || it.opsi.filter(o => o.ok).length !== 1 || it.opsi.some(o => !o.t || !o.w))
      ctx.addIssue({ code: 'custom', path: ['items', i], message: 'item lab-revisi butuh src, lapis, bag[] { t, x, w } (ada yang bermasalah dan ada yang tidak), dan opsi[] { t, w, ok } dengan tepat satu jawaban benar' }); });
  }
  if (b.type === 'lab-sitasi' && !(Array.isArray(b.contoh) && b.contoh.length && b.contoh.every(c => c && ['label', 'teks', 'pustaka'].every(k => typeof c[k] === 'string' && c[k].trim()))))
    ctx.addIssue({ code: 'custom', path: ['contoh'], message: 'lab-sitasi butuh contoh[] { label, teks, pustaka }' });
  if (b.type === 'lab-bedah') {
    if (!Array.isArray(b.items) || !b.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'lab-bedah butuh minimal 1 kalimat di items[]' });
    else b.items.forEach((it, ii) => {
      const ch = it && it.chunks;
      if (!Array.isArray(ch) || ch.filter(x => x.f === 'P').length !== 1 || ch.filter(x => x.f === 'S').length !== 1 || !ch.every(x => typeof x.t === 'string' && ['S', 'P', 'O', 'Pel', 'K'].includes(x.f) && (x.f !== 'K' || x.k === undefined || ['waktu', 'tempat', 'cara', 'alat', 'tujuan', 'sebab', 'penyerta'].includes(x.k))))
        ctx.addIssue({ code: 'custom', path: ['items', ii], message: 'setiap item lab-bedah butuh chunks[] {t, f} dengan tepat satu S dan satu P; k (jenis) pada K harus dari daftar tombol atau dikosongkan' });
    });
  }
  if (b.type === 'lab-rute' && !(typeof b.start === 'number' && typeof b.money === 'number' && typeof b.due === 'number' && Array.isArray(b.routes) && b.routes.length && b.routes.every(r => r && typeof r.label === 'string' && typeof r.cost === 'number' && typeof r.mins === 'number' && typeof r.say === 'string')))
    ctx.addIssue({ code: 'custom', path: ['routes'], message: 'lab-rute butuh start, money, due, dan routes[] { label, cost, mins, say }' });
}));

const Quiz = z.looseObject({
  q: str,
  opts: z.array(z.string()).min(2, 'minimal 2 opsi'),
  ans: z.number().int('ans harus bilangan bulat'),
  exp: z.string().optional(),
  optExp: z.array(z.string()).optional()
}).superRefine((q, ctx) => {
  if (q.ans < 0 || q.ans >= q.opts.length) ctx.addIssue({ code: 'custom', path: ['ans'], message: `ans = ${q.ans}, padahal opsinya hanya ${q.opts.length} (0–${q.opts.length - 1})` });
  if (q.optExp && q.optExp.length !== q.opts.length) ctx.addIssue({ code: 'custom', path: ['optExp'], message: `optExp ada ${q.optExp.length}, opts ada ${q.opts.length}` });
  if (new Set(q.opts.map(o => o.trim())).size !== q.opts.length) ctx.addIssue({ code: 'custom', path: ['opts'], message: 'ada opsi yang kembar' });
});

const Flashcard = z.looseObject({ q: str, a: str, tag: z.string().optional() });

const Referensi = z.object({
  judul: str,
  url: z.url({ protocol: /^https$/, error: 'url harus https://' }).nullable(),
  sumber: str,
  bahasa: z.enum(['ID', 'EN', 'AR']),
  ket: z.string().optional(),
  bagian: z.string().optional()
});

// Judul bagian di tab Materi (termasuk blok di dalam row/tabs), untuk mencocokkan "bagian" referensi
export function sectionTitles(m) {
  const t = [];
  const walk = list => (Array.isArray(list) ? list : []).forEach(b => {
    if (!b || typeof b !== 'object') return;
    if (typeof b.title === 'string') t.push(b.title);
    if (b.type === 'row') walk(b.blocks);
    if (b.type === 'tabs') (b.tabs || []).forEach(x => walk(x.blocks));
  });
  walk(m.materi);
  return t;
}

const Meeting = z.looseObject({
  id: z.string().regex(/^[a-z0-9-]+$/, 'id hanya huruf kecil, angka, dan "-"'),
  nomor: z.number().int().positive(),
  judul: str,
  ujian: str,
  materi: z.array(Block).optional(),
  cheatsheet: z.array(Block),
  simulator: z.array(Block),
  flashcards: z.array(Flashcard),
  quiz: z.array(Quiz),
  referensi: z.array(Referensi).optional()
}).superRefine((m, ctx) => {
  const titles = sectionTitles(m);
  (m.referensi || []).forEach((r, i) => {
    if (r.bagian && !titles.some(t => t.includes(r.bagian))) ctx.addIssue({ code: 'custom', path: ['referensi', i, 'bagian'], message: `tidak ada bagian Materi yang judulnya memuat "${r.bagian}"` });
  });
});

const Course = z.looseObject({
  id: z.string().regex(/^[a-z0-9-]+$/, 'id hanya huruf kecil, angka, dan "-"'),
  nama: str,
  semester: str.optional(),
  meetings: z.array(Meeting).min(1, 'belum ada pertemuan')
}).superRefine((c, ctx) => {
  const seen = new Set();
  c.meetings.forEach((m, i) => { if (seen.has(m.id)) ctx.addIssue({ code: 'custom', path: ['meetings', i, 'id'], message: `id pertemuan "${m.id}" dipakai dua kali` }); seen.add(m.id); });
});

const Library = z.array(Course).superRefine((lib, ctx) => {
  const seen = new Set();
  lib.forEach((c, i) => { if (seen.has(c.id)) ctx.addIssue({ code: 'custom', path: [i, 'id'], message: `id matkul "${c.id}" dipakai dua kali` }); seen.add(c.id); });
});

// Ubah path zod (mis. [2,'meetings',3,'quiz',4,'ans']) jadi "AIK › P4 › quiz[4].ans"
function where(lib, path) {
  const out = []; let i = 0;
  const c = lib[path[0]]; out.push(c && c.nama ? c.nama : `matkul[${path[0]}]`); i = 1;
  if (path[1] === 'meetings') { const m = c && c.meetings && c.meetings[path[2]]; out.push(m && m.nomor ? `P${m.nomor}` : `meetings[${path[2]}]`); i = 3; }
  const rest = path.slice(i).map(p => (typeof p === 'number' ? `[${p}]` : '.' + p)).join('').replace(/^\./, '');
  return out.join(' › ') + (rest ? ' › ' + rest : '');
}

export function validateLibrary(lib) {
  const r = Library.safeParse(lib);
  if (r.success) return [];
  return r.error.issues.map(is => `${where(lib, is.path)}: ${is.message}`);
}

// Kunci referensi.js harus menunjuk pertemuan yang ada (salah ketik id tidak boleh diam-diam hilang)
export function validateReferensiKeys(lib, refs) {
  const ada = new Set(lib.flatMap(c => c.meetings.map(m => `${c.id}/${m.id}`)));
  return Object.keys(refs || {}).filter(k => !ada.has(k)).map(k => `referensi.js: kunci "${k}" tidak cocok dengan pertemuan mana pun`);
}
