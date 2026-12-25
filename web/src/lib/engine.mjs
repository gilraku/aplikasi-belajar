// Mesin aplikasi (src/scripts/engine.js) disajikan sebagai skrip klasik (bukan module),
// karena tombol-tombolnya memakai onclick="go(...)" yang butuh fungsi global.
// Modul lab opsional dipecah ke chunks/<nama>-<hash>.js supaya bundel awal ringan;
// offline.html tetap memakai bundel utuh (engineFull) agar mandiri tanpa internet.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { transform } from 'esbuild';

const SCRIPTS_DIR = path.resolve(process.cwd(), 'src/scripts');
const ALL_SCRIPTS = ['stick.js', 'adegan.js', 'bertahap.js', 'duel.js', 'balapan.js', 'sistem.js', 'sql-lab.js', 'trace-lab.js', 'algo-lab.js', 'algo-lab-linear.js', 'algo-lab-dasar.js', 'algo-lab-cabang.js', 'algo-lab-strategi.js', 'algo-kompleks.js', 'diagram-lab.js', 'web-lab.js', 'labs.js', 'playground-assessment.js', 'engine.js'];

export const CHUNK_DEFS = {
  algo: {
    files: ['algo-lab.js', 'algo-lab-linear.js', 'algo-lab-dasar.js', 'algo-lab-cabang.js', 'algo-lab-strategi.js', 'algo-kompleks.js'],
    blocks: ['algo-lab', 'kompleksitas'],
    register: 'Object.assign(R,{"algo-lab":ALGO_LAB,kompleksitas:KOMPLEKS_BLOCK});'
  },
  adegan: {
    files: ['stick.js', 'adegan.js'],
    blocks: ['adegan', 'penelusur'],
    register: 'Object.assign(R,{adegan:ADEGAN_BLOCK,penelusur:PENELUSUR_BLOCK});'
  },
  sql: {
    files: ['sql-lab.js'],
    blocks: ['sql-lab'],
    register: ''
  },
  labs: {
    files: ['labs.js'],
    blocks: ['lab-5k', 'lab-imbuhan', 'lab-kalimat', 'lab-kalimat-en', 'lab-jam', 'lab-rute', 'lab-bedah', 'lab-periksa', 'lab-paragraf', 'lab-judul', 'lab-pustaka', 'lab-susun', 'lab-revisi', 'lab-sitasi', 'lab-tanya', 'lab-banding', 'lab-angka', 'lab-hafalan'],
    register: 'Object.assign(R,LABS);'
  },
  web: {
    files: ['web-lab.js'],
    blocks: ['http-lab', 'devtools-lab', 'git-lab'],
    register: 'Object.assign(R,{"http-lab":HTTP_LAB,"devtools-lab":DEVTOOLS_LAB,"git-lab":GIT_LAB});'
  },
  diagram: {
    files: ['diagram-lab.js'],
    blocks: ['dg-lab'],
    register: 'Object.assign(R,{"dg-lab":DG_LAB});'
  },
  bertahap: {
    files: ['bertahap.js'],
    blocks: ['bertahap', 'kode-jelas'],
    register: 'Object.assign(R,{bertahap:BERTAHAP_BLOCK,"kode-jelas":KODE_JELAS_BLOCK});'
  },
  tebak: {
    files: ['duel.js', 'balapan.js', 'sistem.js'],
    blocks: ['tebak', 'duel', 'balapan'],
    register: 'Object.assign(R,{tebak:TEBAK_BLOCK,duel:DUEL_BLOCK,balapan:BALAPAN_BLOCK});'
  },
  trace: {
    files: ['trace-lab.js'],
    blocks: ['trace-lab'],
    register: 'Object.assign(R,{"trace-lab":TRACE_LAB});'
  },
  playground: {
    files: ['playground-assessment.js'],
    blocks: ['playground'],
    register: ''
  }
};

// Pastikan semua skrip di ALL_SCRIPTS tercakup tepat satu kali (engine.js di inti, lainnya di CHUNK_DEFS)
{
  const covered = ['engine.js', ...Object.values(CHUNK_DEFS).flatMap(c => c.files)];
  const missing = ALL_SCRIPTS.filter(f => !covered.includes(f));
  const extra = covered.filter(f => !ALL_SCRIPTS.includes(f));
  if (missing.length || extra.length || covered.length !== ALL_SCRIPTS.length) {
    throw new Error(`Daftar skrip CHUNK_DEFS tidak cocok dengan ALL_SCRIPTS (kurang: ${missing.join(',')}; lebih: ${extra.join(',')})`);
  }
}

const readScript = file => fs.readFileSync(path.join(SCRIPTS_DIR, file), 'utf8');
const minify = raw => transform(raw, { loader: 'js', minify: true, target: 'es2019', charset: 'utf8' });
const sha10 = text => crypto.createHash('sha1').update(text).digest('hex').slice(0, 10);

let coreCache = null;
export async function engine() {
  const sig = ALL_SCRIPTS.map(f => readScript(f)).join('\n');
  if (coreCache && coreCache.sig === sig) return coreCache;
  const { code } = await minify("'use strict';\n" + readScript('engine.js'));
  const hash = sha10(code);
  const chunks = [];
  const manifest = {};
  for (const [name, def] of Object.entries(CHUNK_DEFS)) {
    const raw = "'use strict';\n" + def.files.map(readScript).join('\n') + (def.register ? '\n' + def.register : '');
    const out = await minify(raw);
    const chHash = sha10(out.code);
    const file = `chunks/${name}-${chHash}.js`;
    chunks.push({ name, hash: chHash, file, blocks: def.blocks, code: out.code });
    for (const blk of def.blocks) manifest[blk] = file;
  }
  coreCache = { sig, code, hash, chunks, manifest };
  return coreCache;
}

let fullCache = null;
export async function engineFull() {
  const raw = "'use strict';\n" + ALL_SCRIPTS.map(readScript).join('\n');
  if (fullCache && fullCache.raw === raw) return fullCache;
  const { code } = await minify(raw);
  fullCache = { raw, code, hash: sha10(code) };
  return fullCache;
}
