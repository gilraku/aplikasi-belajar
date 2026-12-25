// Distribusi HTML mandiri memakai mesin dan gaya yang sama dengan versi Astro.
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import tailwind from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { library, renderOffline } from '../lib/library.mjs';
import { engineFull } from '../lib/engine.mjs';

export async function GET() {
  const from = path.resolve('src/styles/global.css');
  const { css } = await postcss([tailwind(path.resolve('tailwind.config.cjs')), autoprefixer()])
    .process(fs.readFileSync(from, 'utf8'), { from });
  // Satu berkas mandiri: huruf Arab ikut ditanam supaya harakatnya tetap benar tanpa internet
  const arab = fs.readFileSync(path.resolve('public/fonts/sinau-arab.woff2')).toString('base64');
  const font = `@font-face{font-family:'Sinau Arab';font-display:swap;src:url(data:font/woff2;base64,${arab}) format('woff2');unicode-range:U+0600-06FF}`;
  const { code } = await engineFull();
  return new Response(renderOffline({ library, css: font + css, code }), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
