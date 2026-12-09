// Mesin aplikasi (src/scripts/engine.js) disajikan sebagai skrip klasik (bukan module),
// karena tombol-tombolnya memakai onclick="go(...)" yang butuh fungsi global.
// Diperkecil dengan esbuild dan diberi hash di nama file supaya cache browser aman.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { transform } from 'esbuild';

const SCRIPTS = ['stick.js', 'adegan.js', 'bertahap.js', 'sql-lab.js', 'trace-lab.js', 'algo-lab.js', 'algo-lab-linear.js', 'algo-lab-dasar.js', 'algo-lab-cabang.js', 'algo-lab-strategi.js', 'diagram-lab.js', 'web-lab.js', 'labs.js', 'playground-assessment.js', 'engine.js'].map(file => path.resolve(process.cwd(), 'src/scripts', file));
let cache = null;
export async function engine() {
  const raw = "'use strict';\n" + SCRIPTS.map(file => fs.readFileSync(file, 'utf8')).join('\n');
  if (cache && cache.raw === raw) return cache;
  const { code } = await transform(raw, { loader: 'js', minify: true, target: 'es2019', charset: 'utf8' });
  cache = { raw, code, hash: crypto.createHash('sha1').update(code).digest('hex').slice(0, 10) };
  return cache;
}
