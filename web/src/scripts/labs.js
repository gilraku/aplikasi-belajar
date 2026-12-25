// Lab interaktif tahap 3: DSI (5K), Bahasa Indonesia (imbuhan, kalimat efektif), Bahasa Inggris (kalimat, jam, rute).
// Isi (data tabel, kalimat, rute) ada di sumber/; di sini hanya aturan dan tampilannya.
// Semua blok memakai pola yang sama dengan blok lain: init → render → on (aksi tombol lewat data-act).

const labBtn = (n, action, arg, label, on, extra = '') => `<button ${act(n, action, arg)} aria-pressed="${!!on}" class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold border-[1.5px] transition ${on ? 'border-ink bg-ink text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-ink'} ${extra}">${label}</button>`;
const labCap = t => `<div class="text-xs font-bold uppercase tracking-wider text-slate-500">${t}</div>`;
const labNum = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');

function labSpeak(text, lang = 'en-US', slow = false) {
  const syn = window.speechSynthesis;
  if (!syn || typeof SpeechSynthesisUtterance === 'undefined') { showToast('Browser ini belum mendukung suara. Coba Chrome/Edge/Safari terbaru.', 'warning'); return; }
  try {
    syn.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ''));
    u.lang = lang; u.rate = slow ? 0.65 : 0.95;
    const v = syn.getVoices().find(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(lang.toLowerCase())) || syn.getVoices().find(v => /^en/i.test(v.lang || ''));
    if (v) u.voice = v;
    syn.speak(u);
  } catch (e) { showToast('Suara gagal diputar di browser ini.', 'warning'); }
}

// Bagian blok yang diperbarui saat mengetik, tanpa menggambar ulang kotak isian (supaya kursor tidak hilang)
document.addEventListener('input', e => {
  const el = e.target.closest && e.target.closest('[data-live]'); if (!el) return;
  const n = +el.dataset.live, b = BLOCKS[n]; if (!b || !b.r.live) return;
  b.state.values[el.dataset.key] = el.value;
  const out = document.getElementById('lab-live-' + n); if (out) out.innerHTML = b.r.live(b.def, b.state, n);
  const out2 = document.getElementById('lab-live2-' + n); if (out2 && b.r.live2) out2.innerHTML = b.r.live2(b.def, b.state, n);
  markInteract(n);
});

// ---------------------------------------------------------------------
//  DSI P2: data mentah → informasi lewat 5K
// ---------------------------------------------------------------------
const LAB_5K_STEPS = [['kondensasi', 'Kondensasi'], ['koreksi', 'Koreksi'], ['kalkulasi', 'Kalkulasi'], ['kategorisasi', 'Kategorisasi'], ['konteks', 'Kontekstualisasi']];
function lab5kData(d, s) {
  const w = d.weights || {};
  const rows = (d.rows || []).map((r, i) => {
    const fix = (d.fixes || []).filter(f => f.row === i);
    const v = Object.assign({}, r);
    if (s.on.koreksi) fix.forEach(f => { v[f.col] = f.to; });
    v._fix = fix; v._i = i; v._dup = (d.dupes || []).includes(i);
    v._akhir = Object.entries(w).reduce((t, [k, p]) => t + Number(v[k]) * p, 0);
    return v;
  });
  const used = rows.filter(r => !(s.on.koreksi && r._dup));
  const avg = used.length ? used.reduce((t, r) => t + r._akhir, 0) / used.length : 0;
  return { rows, used, avg };
}
const LAB_5K = {
  init: () => ({ on: {}, ctx: '' }),
  render(d, s, n) {
    const { rows, used, avg } = lab5kData(d, s);
    const cols = (d.cols || []).filter(c => !(s.on.kondensasi && c.drop));
    const pass = d.pass || 60;
    const ctx = (d.contexts || []).find(c => c.id === s.ctx);
    const showAkhir = s.on.kalkulasi, showKat = s.on.kalkulasi && s.on.kategorisasi;
    let list = rows.slice();
    if (ctx && ctx.sort && showAkhir) list = list.slice().sort((a, b) => b._akhir - a._akhir);
    const cell = (r, c) => {
      const f = r._fix.find(x => x.col === c.key);
      if (f && s.on.koreksi) return `<span class="stabilo font-bold" title="semula ${esc(f.from)}">${esc(r[c.key])}</span><span class="ml-1 text-[11px] text-slate-400 line-through">${esc(f.from)}</span>`;
      if (f) return `<span class="text-rose-700 font-bold">${esc(r[c.key])}</span>`;
      return esc(r[c.key]);
    };
    const head = `<tr>${cols.map(c => `<th class="text-left px-3 py-2">${esc(c.label)}</th>`).join('')}${showAkhir ? '<th class="text-right px-3 py-2">Akhir</th>' : ''}${showKat ? '<th class="text-left px-3 py-2">Kategori</th>' : ''}</tr>`;
    const body = list.map(r => {
      const gone = s.on.koreksi && r._dup;
      const hit = ctx && ctx.min != null && showAkhir && !gone && r._akhir >= ctx.min;
      return `<tr class="border-t border-slate-100 ${gone ? 'bg-rose-50/60 text-slate-400' : hit ? 'bg-indigo-50' : ''}">${cols.map(c => `<td class="px-3 py-1.5 ${c.mono ? 'font-mono text-xs' : ''} ${gone ? 'line-through' : ''}">${cell(r, c)}</td>`).join('')}
        ${showAkhir ? `<td class="px-3 py-1.5 text-right font-bold tabular-nums ${gone ? 'line-through' : ''}">${gone ? labNum(r._akhir) : `<span class="${r._akhir > 100 ? 'text-rose-700' : 'stabilo'}">${labNum(r._akhir)}</span>`}</td>` : ''}
        ${showKat ? `<td class="px-3 py-1.5">${gone ? '<span class="text-[11px] font-bold text-rose-700">dobel, dihapus</span>' : `<span class="px-2 py-0.5 rounded-md text-xs font-bold ${r._akhir >= pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}">${r._akhir >= pass ? 'Lulus' : 'Remedial'}</span>`}</td>` : ''}</tr>`;
    }).join('');

    // Laporan: ikut berubah sesuai langkah yang menyala
    const lulus = used.filter(r => r._akhir >= pass), rem = used.filter(r => r._akhir < pass);
    let big, small;
    if (!showAkhir) { big = 'Masih data mentah'; small = 'Belum ada nilai akhir, jadi belum ada yang bisa disimpulkan. Nyalakan <strong>Kalkulasi</strong>.'; }
    else if (ctx && ctx.min != null) {
      const top = used.filter(r => r._akhir >= ctx.min).sort((a, b) => b._akhir - a._akhir);
      big = `${top.length} kandidat ${esc(ctx.short || '')}`; small = top.length ? `${top.map(r => `${esc(r.nama.split(' ')[0])} (${labNum(r._akhir)})`).join(', ')}. Syaratnya nilai akhir ≥ ${ctx.min}.` : 'Tidak ada yang memenuhi syarat.';
    } else if (showKat) { big = `${lulus.length} dari ${used.length} lulus`; small = `Rata-rata kelas <strong>${labNum(avg)}</strong>.${rem.length ? ` ${rem.map(r => esc(r.nama.split(' ')[0])).join(' dan ')} perlu remedial.` : ''}`; }
    else { big = `Rata-rata ${labNum(avg)}`; small = 'Angkanya sudah ada, tapi belum dikelompokkan. Nyalakan <strong>Kategorisasi</strong>.'; }
    const warn = [];
    if (!s.on.koreksi) warn.push(d.warnKoreksi || 'Data masih mengandung kesalahan dan ikut terhitung.');
    if (!s.on.kondensasi) warn.push('Tabel masih memuat kolom yang tidak dibutuhkan.');
    if (!s.on.kalkulasi) warn.push('Nilai akhir belum dihitung. Nyalakan <strong>Kalkulasi</strong>.');
    else if (!s.on.kategorisasi) warn.push('Nilai akhir belum dikelompokkan. Nyalakan <strong>Kategorisasi</strong>.');
    if (!ctx) warn.push('Belum jelas laporan ini untuk apa. Pilih tujuannya di <strong>Kontekstualisasi</strong>.');

    const steps = LAB_5K_STEPS.map(([k, label]) => k === 'konteks'
      ? labBtn(n, 'konteks', '', (ctx ? '✓ ' : '') + label, !!ctx)
      : labBtn(n, 'tog', k, (s.on[k] ? '✓ ' : '') + label, !!s.on[k])).join('');
    const ctxPick = s.ctxOpen || ctx ? `<div class="flex flex-wrap items-center gap-2 mt-2 text-sm"><span class="text-slate-600">Data ini untuk:</span>${(d.contexts || []).map(c => labBtn(n, 'ctx', c.id, esc(c.label), s.ctx === c.id)).join('')}</div>` : '';
    const notes = LAB_5K_STEPS.filter(([k]) => k === 'konteks' ? ctx : s.on[k]).map(([k, label]) => `<p><strong>${label}:</strong> ${rich(k === 'konteks' ? ctx.note : (d.notes || {})[k] || '')}</p>`).join('');
    return `<div class="flex flex-wrap gap-2">${steps}</div>${ctxPick}
      <div class="mt-3 rounded-xl border border-slate-200 overflow-x-auto"><table class="w-full text-sm whitespace-nowrap"><thead class="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">${head}</thead><tbody>${body}</tbody></table></div>
      <div class="mt-3 grid gap-3 md:grid-cols-2" aria-live="polite">
        <div class="space-y-3 min-w-0">
          <div class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 sm:p-4 space-y-2">${labCap('Laporan yang terbentuk')}<div class="font-display text-2xl font-extrabold text-ink">${big}</div><div class="text-sm text-slate-700">${small}</div></div>
          ${warn.length ? `<div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm font-semibold text-amber-900 space-y-1">${warn.map(x => `<p>⚠️ ${x}</p>`).join('')}</div>` : `<div class="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-semibold text-emerald-900">✓ Kelima K sudah diterapkan: data mentah sudah menjadi informasi yang bisa dipakai.</div>`}
        </div>
        <div class="min-w-0">
          ${notes ? `<div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1.5 text-sm text-slate-700">${labCap('Apa yang dilakukan tiap langkah')}${notes}</div>` : `<div class="rounded-xl border border-dashed border-slate-300 p-3 text-sm text-slate-500">Nyalakan satu langkah 5K di atas untuk melihat apa yang dikerjakannya.</div>`}
        </div>
      </div>
      <div class="mt-3 flex"><button ${act(n, 'reset')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Kembali ke data mentah</button></div>`;
  },
  on: {
    tog(d, s, k) { s.on[k] = !s.on[k]; if (k === 'kalkulasi' && !s.on[k]) s.on.kategorisasi = false; if (k === 'kategorisasi' && s.on[k] && !s.on.kalkulasi) { s.on.kategorisasi = false; showToast('Kategorisasi butuh nilai akhir. Nyalakan Kalkulasi dulu.', 'warning'); } },
    konteks(d, s) { if (s.ctx) { s.ctx = ''; s.ctxOpen = false; } else s.ctxOpen = !s.ctxOpen; },
    ctx(d, s, id) { s.ctx = s.ctx === id ? '' : id; },
    reset(d, s) { s.on = {}; s.ctx = ''; s.ctxOpen = false; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P3: perakit imbuhan meN- / peN-
// ---------------------------------------------------------------------
const VOK = /[aiueo]/;
function sukuKata(w) { return (w.match(/[aiueo]/g) || []).length; }
// Mengembalikan { base: 'me'|'pe', alo, sisa, luluh, gugus, satu, rule, salah }
function bentukMeN(w, base) {
  const c = w[0], c2 = w[1] || '';
  const r = (alo, sisa, rule, extra = {}) => Object.assign({ alo: base + alo, sisa, rule, luluh: false }, extra);
  if (sukuKata(w) === 1) return r('nge', w, 'satu', { satu: true });
  if (VOK.test(c)) return r('ng', w, 'vokal');
  if (/^(ny|ng)/.test(w) || 'lmnrwy'.includes(c)) return r('', w, 'lmnrwy');
  if (/^kh/.test(w) || 'gh'.includes(c)) return r('ng', w, 'gh');
  if (/^sy/.test(w)) return r('n', w, 'cdj');
  const gugus = !VOK.test(c2);
  if (c === 'k') return gugus ? r('ng', w, 'gugus', { gugus: true, salah: base + 'ng' + w.slice(1) }) : r('ng', w.slice(1), 'k', { luluh: true, salah: base + 'ng' + w });
  if (c === 't') return gugus ? r('n', w, 'gugus', { gugus: true, salah: base + 'n' + w.slice(1) }) : r('n', w.slice(1), 't', { luluh: true, salah: base + 'nt' + w.slice(1) });
  if (c === 's') return gugus ? r('n', w, 'gugus', { gugus: true, salah: base + 'ny' + w.slice(1) }) : r('ny', w.slice(1), 's', { luluh: true, salah: base + 'ns' + w.slice(1) });
  if (c === 'p') return gugus ? r('m', w, 'gugus', { gugus: true, salah: base + 'm' + w.slice(1) }) : r('m', w.slice(1), 'p', { luluh: true, salah: base + 'mp' + w.slice(1) });
  if ('bfv'.includes(c)) return r('m', w, 'bfv');
  if ('cdjz'.includes(c)) return r('n', w, 'cdj');
  return r('ng', w, 'lain');
}
const matchSpec = (d, w, af) => (d.special || []).find(x => x.word === w && (!x.affix || x.affix === af.label) && (!x.pre || x.pre === af.pre));
const LAB_IMBUHAN = {
  init: d => ({ values: { word: d.start || 'sukses' }, af: d.startAffix || 0 }),
  live(d, s) {
    const af = (d.affixes || [])[s.af] || { pre: 'me', label: 'meN-' };
    const w = String(s.values.word || '').trim().toLowerCase();
    if (!w) return `<p class="text-sm text-slate-500">Ketik kata dasar dulu, misalnya <em>sapu</em> atau <em>kritik</em>.</p>`;
    if (!/^[a-z]{2,}$/.test(w)) return `<p class="text-sm text-rose-700 font-bold">Pakai satu kata dasar, huruf saja (tanpa spasi, angka, atau tanda hubung).</p>`;
    const k = matchSpec(d, w, af);
    const b = bentukMeN(w, af.pre);
    const suf = af.suf || '';
    const hasil = k ? k.res : b.alo + b.sisa + suf;
    const firstStruck = b.luluh ? `<s class="text-rose-600">${esc(w[0])}</s>${esc(w.slice(1))}` : esc(w);
    const why = k ? rich(k.note) : b.satu ? `<strong>${esc(w)}</strong> hanya satu suku kata, jadi ${esc(af.label.replace(/…|-kan|-i|-an/g, '').trim())} menjadi <strong>${esc(b.alo)}-</strong>.`
      : b.luluh ? `<strong>${esc(w[0])}</strong> diikuti vokal <strong>${esc(w[1])}</strong>, jadi ${esc(w[0])} luluh dan imbuhannya menjadi <strong>${esc(b.alo)}-</strong>.`
      : b.gugus ? `<strong>${esc(w.slice(0, 2))}</strong> adalah gugus konsonan, jadi <strong>${esc(w[0])}</strong> tidak luluh. Imbuhannya menjadi <strong>${esc(b.alo)}-</strong>.`
      : `Huruf awal <strong>${esc(w[0])}</strong> → imbuhannya menjadi <strong>${esc(b.alo)}-</strong>${b.luluh ? '' : ' dan huruf awal tetap'}.`;
    const salah = !k && b.salah ? b.salah + suf : '';
    return `<div class="flex items-center gap-2 flex-wrap font-mono text-base sm:text-lg">
        <span class="px-2 py-1 rounded-md bg-white border border-slate-300">${esc(af.label)}</span><span class="text-slate-400">+</span>
        <span class="px-2 py-1 rounded-md bg-white border border-slate-300">${k ? esc(w) : firstStruck}</span><span class="text-slate-400">→</span>
      </div>
      <div class="font-display text-2xl sm:text-3xl font-extrabold text-ink break-words">${k ? `<span class="stabilo">${esc(hasil)}</span>` : `<span class="stabilo">${esc(b.alo)}</span>${esc(b.sisa)}${suf ? `<span class="stabilo">${esc(suf)}</span>` : ''}`}</div>
      <div class="text-sm text-slate-800">${why}${suf && !k ? ` Akhiran <strong>-${esc(suf)}</strong> menempel di belakang.` : ''}</div>
      ${salah && salah !== hasil ? `<div class="text-xs font-bold text-rose-700">✗ Bukan: ${esc(salah)}</div>` : ''}
      ${d.cek ? `<div class="text-xs text-slate-500">Hasil ini mengikuti aturan bentuk. Apakah katanya benar-benar dipakai, cek di KBBI.</div>` : ''}
`;
  },
  live2(d, s) {
    const af = (d.affixes || [])[s.af] || { pre: 'me', label: 'meN-' };
    const w = String(s.values.word || '').trim().toLowerCase();
    const cur = /^[a-z]{2,}$/.test(w) && !matchSpec(d, w, af) ? bentukMeN(w, 'me').rule : '';
    return (d.rules || []).map(r => `<tr class="border-t border-slate-100 ${(r.match || [r.id]).includes(cur) ? 'bg-indigo-50 font-semibold' : ''}"><td class="px-3 py-1.5 rich">${rich(r.awal)}</td><td class="px-3 py-1.5 font-mono">${esc(r.jadi)}</td><td class="px-3 py-1.5 rich">${rich(r.contoh)}</td></tr>`).join('');
  },
  render(d, s, n) {
    return `<div class="grid gap-3 md:grid-cols-2">
        <div class="space-y-3">
          <div class="flex flex-wrap gap-2" role="group" aria-label="Pilih imbuhan">${(d.affixes || []).map((a, i) => labBtn(n, 'af', i, esc(a.label), i === s.af)).join('')}</div>
          <label class="block"><span class="text-xs font-bold uppercase tracking-wider text-slate-500">Kata dasar</span>
            <input data-live="${n}" data-key="word" value="${esc(s.values.word)}" autocomplete="off" autocapitalize="off" spellcheck="false" class="mt-1 block w-full h-11 px-3 rounded-xl border-[1.5px] border-ink bg-white font-mono text-base outline-none focus:ring-2 focus:ring-indigo-300"></label>
          <div class="flex flex-wrap gap-1.5 text-xs"><span class="text-slate-500 py-1">Coba:</span>${(d.try || []).map(t => `<button ${act(n, 'try', t)} class="px-2 py-1 rounded-md bg-slate-100 hover:bg-indigo-100 font-mono text-slate-700">${esc(t)}</button>`).join('')}</div>
        </div>
        <div id="lab-live-${n}" class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 sm:p-4 space-y-2.5 min-w-0" aria-live="polite">${LAB_IMBUHAN.live(d, s)}</div>
      </div>
      <div class="mt-3 rounded-xl border border-slate-200 overflow-x-auto"><table class="w-full text-sm">
        <thead class="bg-slate-50 text-xs uppercase tracking-wider text-slate-500"><tr><th class="text-left px-3 py-2">Huruf awal kata dasar</th><th class="text-left px-3 py-2"><span class="normal-case">meN- / peN-</span> menjadi</th><th class="text-left px-3 py-2">Contoh</th></tr></thead>
        <tbody id="lab-live2-${n}">${LAB_IMBUHAN.live2(d, s)}</tbody>
      </table></div>`;
  },
  on: {
    af(d, s, i) { s.af = +i; },
    try(d, s, w) { s.values.word = w; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P5–P6: bengkel kalimat efektif (klik kata → hapus/ganti)
// ---------------------------------------------------------------------
const kalNorm = t => t.toLowerCase().replace(/\s+/g, ' ').trim();
function kalimatSekarang(it, ed) {
  const words = (it.tokens || []).map((t, i) => ed[i] === 'del' ? '' : ed[i] != null ? ed[i] : t).filter(Boolean);
  let out = words.join(' ');
  return out.charAt(0).toUpperCase() + out.slice(1);
}
const LAB_KALIMAT = {
  init: () => ({ c: 0, ed: {}, sel: null, show: false }),
  render(d, s, n) {
    const items = d.items || [], it = items[s.c]; if (!it) return '';
    const ed = s.ed[s.c] || {};
    const now = kalimatSekarang(it, ed), nn = kalNorm(now);
    const okIdx = (it.accept || []).findIndex(a => kalNorm(a.text) === nn);
    const touched = Object.keys(ed).length > 0;
    const hint = okIdx < 0 && touched ? (it.hints || []).find(h => nn.includes(kalNorm(h.has))) : null;
    const tabs = items.length > 1 ? `<div class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Pilih kalimat">${items.map((x, i) => {
      const e2 = s.ed[i] || {}; const done = (x.accept || []).some(a => kalNorm(a.text) === kalNorm(kalimatSekarang(x, e2)));
      return labBtn(n, 'pick', i, `${done ? '✓ ' : ''}Kalimat ${i + 1}`, i === s.c);
    }).join('')}</div>` : '';
    const toks = (it.tokens || []).map((t, i) => {
      const v = ed[i]; const cls = i === s.sel ? 'bg-indigo-100 ring-2 ring-ink' : v === 'del' ? 'text-slate-400 line-through' : v != null ? 'bg-emerald-50 text-emerald-900 font-semibold' : 'hover:bg-slate-100';
      return `<button ${act(n, 'sel', i)} class="px-1.5 py-0.5 rounded-md transition ${cls}">${esc(v != null && v !== 'del' ? v : t)}</button>`;
    }).join(' ');
    const opts = s.sel != null ? (() => {
      const i = s.sel, t = it.tokens[i], alt = (it.alt || {})[i] || [];
      const b = (arg, label, extra = '') => `<button ${act(n, 'set', arg)} class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold border-[1.5px] border-slate-300 bg-white hover:border-ink ${extra}">${label}</button>`;
      return `<div class="mt-3 flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200"><span class="text-xs font-bold text-slate-500">“${esc(t)}”:</span>
        ${alt.map(a => b('=' + a, 'Ganti: ' + esc(a))).join('')}${b('del', 'Hapus kata ini')}${ed[i] != null ? b('keep', 'Kembalikan') : ''}<button ${act(n, 'sel', '')} class="ml-auto px-2 py-1 text-xs text-slate-500 hover:text-ink">Tutup ✕</button></div>`;
    })() : '';
    let verdict;
    if (okIdx >= 0) verdict = `<p class="text-sm font-bold text-emerald-800">✓ Sudah efektif. ${rich(it.accept[okIdx].why || '')}</p>`;
    else if (!touched) verdict = `<p class="text-sm text-slate-600">Klik kata yang menurutmu bermasalah.</p>`;
    else if (hint) verdict = `<p class="text-sm font-bold text-amber-800">Hampir. ${rich(hint.msg)}</p>`;
    else verdict = `<p class="text-sm font-bold text-rose-700">${rich(it.miss || 'Belum cocok dengan versi yang diterima. Mungkin ada kata penting yang ikut terhapus atau terganti.')}</p>`;
    const reveal = okIdx >= 0 || s.show;
    return `${tabs}
      <div class="rounded-xl border border-slate-200 p-3 sm:p-4 text-base sm:text-lg leading-9">${toks}</div>${opts}
      <div class="mt-3 grid gap-3 md:grid-cols-2" aria-live="polite">
        <div class="rounded-xl border-[1.5px] border-ink bg-white p-3 space-y-1.5">${labCap('Versi kamu sejauh ini')}<p class="text-sm">${esc(now)}</p>${verdict}</div>
        <div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1.5 text-sm">${labCap('Versi yang diterima')}
          ${reveal ? (it.accept || []).map((a, i) => `<p class="${i === okIdx ? 'font-bold text-emerald-900' : ''}">✓ ${esc(a.text)}</p>`).join('') + `<p class="text-slate-600">Syarat yang dilatih: <strong>${esc(it.syarat || '')}</strong>. ${rich(it.why || '')}</p>`
            : `<p class="text-slate-600">Ada ${(it.accept || []).length} versi yang diterima. Coba perbaiki sendiri dulu.</p><button ${act(n, 'show')} class="mt-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">Lihat versi yang diterima</button>`}
        </div>
      </div>
      <div class="mt-3 flex"><button ${act(n, 'reset')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Ulang kalimat ini</button></div>`;
  },
  on: {
    pick(d, s, i) { s.c = +i; s.sel = null; s.show = false; },
    sel(d, s, i) { s.sel = i === '' || +i === s.sel ? null : +i; },
    set(d, s, v) {
      if (s.sel == null) return;
      const ed = s.ed[s.c] = s.ed[s.c] || {};
      if (v === 'keep') delete ed[s.sel]; else if (v === 'del') ed[s.sel] = 'del'; else ed[s.sel] = v.slice(1);
      s.sel = null;
    },
    show(d, s) { s.show = true; },
    reset(d, s) { s.ed[s.c] = {}; s.sel = null; s.show = false; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Inggris: perakit kalimat (to be & present simple; tense lain di enTense)
// ---------------------------------------------------------------------
const EN_SUBJ = { I: { p: 1 }, You: { p: 2 }, He: { p: 3, sg: true }, She: { p: 3, sg: true }, It: { p: 3, sg: true }, We: { p: 4 }, They: { p: 6 } };
function enSubj(sub) { const k = EN_SUBJ[sub]; return k || { p: 3, sg: true, noun: true }; }
function enPron(sub) { const k = enSubj(sub); if (!k.noun) return sub; return /brother|father|\bman\b|boy/i.test(sub) ? 'He' : /sister|mother|woman|girl/i.test(sub) ? 'She' : 'It'; }
function enS(v) {
  if (v === 'have') return { w: 'has', why: '<em>have</em> tidak beraturan: menjadi <em>has</em>.' };
  if (v === 'be') return { w: 'is', why: '' };
  if (/(s|sh|ch|x|z|o)$/.test(v)) return { w: v + 'es', suf: 'es', why: `<em>${v}</em> berakhiran ${v.match(/(sh|ch|s|x|z|o)$/)[1]}, jadi tambah <em>-es</em>.` };
  if (/[^aiueo]y$/.test(v)) return { w: v.slice(0, -1) + 'ies', suf: 'ies', why: `<em>${v}</em> berakhiran konsonan + y, jadi y → <em>-ies</em>.` };
  return { w: v + 's', suf: 's', why: 'Tambah <em>-s</em>.' };
}
function enBuild(sub, vb, form) {
  const k = enSubj(sub), low = sub === 'I' ? 'I' : k.noun ? sub.charAt(0).toLowerCase() + sub.slice(1) : sub.toLowerCase();
  const hl = t => `<span class="stabilo">${t}</span>`;
  const pron = enPron(sub), pl = pron === 'I' ? 'I' : pron.toLowerCase();
  if (vb.be) {
    const be = k.p === 1 ? 'am' : k.sg ? 'is' : 'are';
    const comp = k.sg || k.p === 1 || (k.p === 2 && !vb.plYou) ? vb.sg : vb.pl;
    const why = [`Subjek <strong>${esc(sub)}</strong> memakai <strong>${be}</strong>.`];
    if (vb.sg !== vb.pl) why.push(k.sg || k.p <= 2 ? `Satu orang → pakai <em>${esc(vb.sg)}</em> (dengan a/an).` : `Lebih dari satu → bentuk jamak <em>${esc(vb.pl)}</em>, tanpa a/an.`);
    // Jawaban singkat: "Are you…?" dijawab "Yes, I am"
    const ansS = k.p === 1 ? 'you' : k.p === 2 ? 'I' : pl, ansBe = ansS === 'I' ? 'am' : ansS === 'you' || k.p >= 4 ? 'are' : 'is';
    const neg = ansBe === 'am' ? `I'm ${hl('not')}` : `${esc(ansS)} ${hl(ansBe + "n't")}`;
    if (form === 'pos') return { html: `${esc(sub)} ${hl(be)} ${esc(comp)}.`, say: `${sub} ${be} ${comp}.`, why, extra: `Disingkat: ${esc(k.p === 1 ? "I'm" : k.noun ? sub + "'s" : sub + (be === 'is' ? "'s" : "'re"))} ${esc(comp)}.` };
    if (form === 'neg') return { html: `${esc(sub)} ${hl(be + ' not')} ${esc(comp)}.`, say: `${sub} ${be} not ${comp}.`, why: why.concat(['Negatif cukup tambah <strong>not</strong> setelah to be.']), extra: `Disingkat: ${esc(k.p === 1 ? "I'm not" : sub + ' ' + be + "n't")} ${esc(comp)}.` };
    return { html: `${hl(be.charAt(0).toUpperCase() + be.slice(1))} ${esc(low)} ${esc(comp)}?`, say: `${be} ${low} ${comp}?`, why: why.concat(['Pertanyaan: to be pindah ke depan subjek.']), extra: `Jawaban singkat: <strong>Yes, ${esc(ansS)} ${hl(ansBe)}.</strong> / <strong>No, ${neg}.</strong>` };
  }
  const v = vb.v, rest = vb.rest || '';
  const s3 = k.sg ? enS(v) : null;
  const doW = k.sg ? 'does' : 'do';
  const why = [];
  const ansS = k.p === 1 ? 'you' : k.p === 2 ? 'I' : pl;
  if (form === 'pos') {
    if (s3) why.push(`Subjek <strong>${esc(sub)}</strong> orang ketiga tunggal → kata kerja diberi akhiran.`, s3.why);
    else why.push(`Subjek <strong>${esc(sub)}</strong> → kata kerja bentuk dasar (V1), tanpa -s.`);
    const verb = s3 ? (s3.suf ? esc(s3.w.slice(0, -s3.suf.length)) + hl(s3.suf) : hl(s3.w)) : esc(v);
    return { html: `${esc(sub)} ${verb} ${esc(rest)}.`, say: `${sub} ${s3 ? s3.w : v} ${rest}.`, why };
  }
  if (form === 'neg') {
    why.push(`Subjek <strong>${esc(sub)}</strong> memakai <strong>${doW} not (${doW}n't)</strong>.`);
    if (s3) why.push(`Akhiran -s sudah dibawa <em>doesn't</em>, jadi kata kerjanya kembali ke bentuk dasar: <em>${esc(v)}</em>, bukan <em>${esc(s3.w)}</em>.`);
    return { html: `${esc(sub)} ${hl(doW + "n't")} ${esc(v)} ${esc(rest)}.`, say: `${sub} ${doW}n't ${v} ${rest}.`, why };
  }
  why.push(`Subjek <strong>${esc(sub)}</strong> memakai <strong>${doW}</strong> di pertanyaan.`);
  if (s3) why.push(`Karena -s sudah dibawa <em>does</em>, kata kerjanya kembali ke bentuk dasar: <em>${esc(v)}</em>, bukan <em>${esc(s3.w)}</em>.`);
  const ansDo = ansS === 'I' || ansS === 'you' || k.p >= 4 ? 'do' : 'does';
  return { html: `${hl(doW.charAt(0).toUpperCase() + doW.slice(1))} ${esc(low)} ${esc(v)} ${esc(rest)}?`, say: `${doW} ${low} ${v} ${rest}?`, why, extra: `Jawaban singkat: <strong>Yes, ${esc(ansS)} ${hl(ansDo)}.</strong> / <strong>No, ${esc(ansS)} ${hl(ansDo + "n't")}.</strong>` };
}
// Bahasa Inggris P9–P15: kalimat yang sama dalam berbagai tense / pola masa depan
const EN_V2 = { be: 'was', become: 'became', begin: 'began', buy: 'bought', come: 'came', cost: 'cost', do: 'did', drink: 'drank', eat: 'ate', fall: 'fell', find: 'found', get: 'got', give: 'gave', go: 'went', have: 'had', know: 'knew', leave: 'left', lose: 'lost', make: 'made', meet: 'met', read: 'read', ride: 'rode', run: 'ran', say: 'said', see: 'saw', sit: 'sat', sleep: 'slept', speak: 'spoke', spend: 'spent', steal: 'stole', swim: 'swam', take: 'took', tell: 'told', think: 'thought', wear: 'wore', win: 'won', write: 'wrote' };
const EN_CVC = /^[^aeiou]*[aeiou][^aeiouwxy]$|^begin$/; // satu suku kata, konsonan + vokal + konsonan: stop, plan, sit, get (begin: tekanan di akhir)
function enEd(v) {
  if (EN_V2[v]) return { w: EN_V2[v], tak: true, why: `<em>${v}</em> tidak beraturan (irregular): V2-nya <strong>${EN_V2[v]}</strong>, harus dihafal.` };
  if (/e$/.test(v)) return { w: v + 'd', why: `<em>${v}</em> sudah berakhiran -e, jadi cukup tambah <em>-d</em>.` };
  if (/[^aeiou]y$/.test(v)) return { w: v.slice(0, -1) + 'ied', why: `<em>${v}</em> berakhiran konsonan + y, jadi y → <em>-ied</em>.` };
  if (EN_CVC.test(v)) return { w: v + v.slice(-1) + 'ed', why: `<em>${v}</em> berpola konsonan + vokal + konsonan, jadi huruf akhirnya digandakan: <em>${v + v.slice(-1)}ed</em>.` };
  return { w: v + 'ed', why: `<em>${v}</em> beraturan (regular): tambah <em>-ed</em>.` };
}
function enIng(v) {
  if (/ie$/.test(v)) return { w: v.slice(0, -2) + 'ying', why: `<em>${v}</em> berakhiran -ie, jadi ie → <em>-ying</em>.` };
  if (/[^eoy]e$/.test(v) && v !== 'be') return { w: v.slice(0, -1) + 'ing', why: `<em>${v}</em> berakhiran -e: buang e, lalu tambah <em>-ing</em>.` };
  if (EN_CVC.test(v)) return { w: v + v.slice(-1) + 'ing', why: `<em>${v}</em> berpola konsonan + vokal + konsonan, jadi huruf akhirnya digandakan: <em>${v + v.slice(-1)}ing</em>.` };
  return { w: v + 'ing', why: `Tambah <em>-ing</em>: <em>${v}ing</em>.` };
}
const EN_TENSE = {
  pres: 'Present simple', cont: 'Present continuous', past: 'Past simple', going: 'be going to', want: 'want to', like: 'would like to', will: 'will', might: 'might'
};
function enTense(tense, sub, vb, form, waktu) {
  const k = enSubj(sub), low = sub === 'I' ? 'I' : k.noun ? sub.charAt(0).toLowerCase() + sub.slice(1) : sub.toLowerCase();
  const hl = t => `<span class="stabilo">${esc(t)}</span>`, cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const pron = enPron(sub), pl = pron === 'I' ? 'I' : pron.toLowerCase();
  const ansS = k.p === 1 ? 'you' : k.p === 2 ? 'I' : pl;
  const v = vb.be ? 'be' : vb.v, tunggal = k.sg || k.p <= 2;
  const rest = (vb.be ? (tunggal ? vb.sg : vb.pl) : vb.rest || '') + (waktu ? ' ' + waktu : '');
  const beOf = x => x === 'I' ? 'am' : /^(he|she|it)$/i.test(x) || (x === sub && k.sg) ? 'is' : 'are';
  const pendek = (aux, no) => `Jawaban singkat: <strong>Yes, ${esc(ansS)} ${hl(aux)}.</strong> / <strong>No, ${esc(ansS)} ${hl(no)}.</strong>`;
  // susun kalimat dari potongan [teks, disorot?]
  const jadi = (parts, end, why, extra) => {
    const isi = parts.filter(p => p[0]);
    const html = isi.map(([t, on]) => on ? hl(t) : esc(t)).join(' ') + end;
    return { html, say: isi.map(p => p[0]).join(' ') + end, why, extra };
  };
  if (tense === 'pres') {
    const r = enBuild(sub, vb.be ? vb : Object.assign({}, vb, { rest }), form);
    return Object.assign(r, { why: ['<strong>Present simple</strong>: kebiasaan atau hal yang biasanya benar.'].concat(r.why) });
  }
  if (tense === 'past') {
    if (vb.be) {
      const be = tunggal && k.p !== 2 ? 'was' : 'were', ansBe = ansS === 'I' || /^(he|she|it)$/.test(ansS) ? 'was' : 'were';
      const why = [`Bentuk lampau <em>be</em>: <strong>${esc(sub)}</strong> memakai <strong>${be}</strong>. I/he/she/it → was, you/we/they → were.`];
      if (form === 'pos') return jadi([[sub], [be, 1], [rest]], '.', why);
      if (form === 'neg') return jadi([[sub], [be + "n't", 1], [rest]], '.', why.concat(['Negatif: tambah not langsung ke was/were. Tidak memakai <em>didn\'t</em>.']), `Lengkapnya: ${esc(sub)} ${be} not ${esc(rest)}.`);
      return jadi([[cap(be), 1], [low], [rest]], '?', why.concat(['Pertanyaan: was/were pindah ke depan subjek. Tidak memakai <em>did</em>.']), pendek(ansBe, ansBe + "n't"));
    }
    const p = enEd(v);
    if (form === 'pos') return jadi([[sub], [p.w, 1], [rest]], '.', ['Kejadian yang sudah selesai → kata kerja bentuk V2.', p.why, 'V2 sama untuk semua subjek, tidak ada tambahan -s.']);
    if (form === 'neg') return jadi([[sub], ["didn't", 1], [v, 1], [rest]], '.', ["Negatif: <strong>didn't + V1</strong> untuk semua subjek.", p.w === v ? '' : `Tanda lampau sudah dibawa <em>didn't</em>, jadi kata kerjanya kembali ke V1: <em>${esc(v)}</em>, bukan <em>${esc(p.w)}</em>.`]);
    return jadi([['Did', 1], [low], [v, 1], [rest]], '?', ['Pertanyaan: <strong>Did + subjek + V1</strong>.', p.w === v ? '' : `Tanda lampau sudah dibawa <em>did</em>, jadi: <em>${esc(v)}</em>, bukan <em>${esc(p.w)}</em>.`], pendek('did', "didn't"));
  }
  if (tense === 'cont' || tense === 'going') {
    const be = k.p === 1 ? 'am' : k.sg ? 'is' : 'are', ansBe = beOf(ansS), no = ansBe === 'am' ? "'m not" : ansBe + "n't";
    const singkat = sub === 'I' ? "I'm" : sub + (be === 'is' ? "'s" : "'re");
    let inti, why;
    if (tense === 'cont') { const g = enIng(v); inti = [[g.w, 1]]; why = ['Sedang berlangsung sekarang atau di sekitar sekarang → <strong>am/is/are + verb-ing</strong>.', `<strong>${esc(sub)}</strong> memakai <strong>${be}</strong>.`, g.why]; }
    else if (v === 'go') { inti = [['going', 1]]; why = ['Rencana → <strong>am/is/are + going to + V1</strong>.', 'Khusus kata kerja <em>go</em>, <em>to go</em> biasanya dihilangkan: <em>going home</em>, bukan <em>going to go home</em>.']; }
    else { inti = [['going to', 1], [v]]; why = ['Rencana atau niat yang sudah dipikirkan → <strong>am/is/are + going to + V1</strong>.', `<strong>${esc(sub)}</strong> memakai <strong>${be}</strong>; kata kerja sesudah <em>to</em> tetap V1.`]; }
    const ekor = inti.map(x => x[0]).join(' ') + ' ' + rest;
    if (form === 'pos') return jadi([[sub], [be, 1], ...inti, [rest]], '.', why, `Disingkat: <strong>${esc(singkat)}</strong> ${esc(ekor)}.`);
    if (form === 'neg') return jadi([[sub], [be + ' not', 1], ...inti, [rest]], '.', why.concat(['Negatif: <em>not</em> sesudah am/is/are, tanpa <em>don\'t</em>.']), `Disingkat: <strong>${esc(sub === 'I' ? "I'm not" : sub + ' ' + be + "n't")}</strong> ${esc(ekor)}.`);
    const ya = `Jawaban singkat: <strong>Yes, ${esc(ansS)} ${hl(ansBe)}.</strong> / <strong>No, ${esc(ansS)}${no[0] === "'" ? '' : ' '}${hl(no)}.</strong>`;
    return jadi([[cap(be), 1], [low], ...inti, [rest]], '?', why.concat(['Pertanyaan: am/is/are pindah ke depan subjek.']), ya);
  }
  if (tense === 'want') {
    const doW = k.sg ? 'does' : 'do', ansDo = /^(he|she|it)$/.test(ansS) ? 'does' : 'do';
    const why = ['Keinginan → <strong>want to + V1</strong>. <em>want</em> diperlakukan seperti present simple biasa.'];
    if (form === 'pos') return jadi([[sub], [k.sg ? 'wants to' : 'want to', 1], [v], [rest]], '.', why.concat([k.sg ? `<strong>${esc(sub)}</strong> orang ketiga tunggal → <em>wants</em>. Yang mendapat -s adalah <em>want</em>, bukan <em>${esc(v)}</em>.` : '']));
    if (form === 'neg') return jadi([[sub], [doW + "n't want to", 1], [v], [rest]], '.', why.concat([`Negatif memakai <strong>${doW}n't</strong>.`]));
    return jadi([[cap(doW), 1], [low], ['want to', 1], [v], [rest]], '?', why.concat([`Pertanyaan memakai <strong>${doW}</strong> di depan.`]), pendek(ansDo, ansDo + "n't"));
  }
  const m = tense === 'like' ? 'would' : tense;
  const W = {
    like: ['Keinginan yang diucapkan sopan → <strong>would like to + V1</strong>, sama untuk semua subjek.'],
    will: ['Pembicara <strong>yakin</strong> hal itu terjadi → <strong>will + V1</strong>, sama untuk semua subjek (tanpa -s, tanpa <em>to</em>).'],
    might: ['<strong>Mungkin</strong> terjadi, pembicara tidak yakin → <strong>might + V1</strong>, sama untuk semua subjek (tanpa -s, tanpa <em>to</em>).']
  }[tense];
  const l = tense === 'like' ? [['like to', 1]] : [], ekor = (l.length ? 'like to ' : '') + v + ' ' + rest;
  if (form === 'pos') return jadi([[sub], [m, 1], ...l, [v], [rest]], '.', W, tense === 'might' ? '<em>might</em> tidak punya bentuk singkat.' : `Disingkat: <strong>${esc(sub + (tense === 'like' ? "'d" : "'ll"))}</strong> ${esc(ekor)}.`);
  if (form === 'neg') return tense === 'might'
    ? jadi([[sub], ['might not', 1], [v], [rest]], '.', W.concat(['Negatif: <em>might not</em> = mungkin <strong>tidak</strong> terjadi.']))
    : jadi([[sub], [tense === 'like' ? "wouldn't" : "won't", 1], ...l, [v], [rest]], '.', W.concat([tense === 'will' ? "Negatif: <em>will not</em> disingkat <strong>won't</strong> (bukan <em>willn't</em>)." : "Negatif: <em>would not</em> = <strong>wouldn't</strong>."]));
  if (tense === 'might') return jadi([['Do you think'], [low], ['might', 1], [v], [rest]], '?', W.concat(['Pertanyaan langsung (<em>Might you…?</em>) jarang dipakai. Yang wajar: <em>Do you think … might …?</em>']));
  return jadi([[cap(m), 1], [low], ...l, [v], [rest]], '?', W.concat([`Pertanyaan: <em>${m}</em> pindah ke depan subjek, tanpa do/does.`]), pendek(m, tense === 'like' ? "wouldn't" : "won't"));
}
function enNounBuild(it, form) {
  const hl = t => `<span class="stabilo">${t}</span>`;
  const note = it.note ? [it.note] : [];
  if (it.kind === 'sg') {
    const sg = it.sg, pl = it.pl, bare = it.bare || sg.replace(/^an?\s+/, '');
    if (form === 'pos') return { html: `There${hl("'s")} ${hl(esc(sg))}.`, say: `There's ${sg}.`, why: [`<strong>${esc(bare)}</strong> adalah <em>countable tunggal</em> (satu benda) → pakai <strong>There's (There is)</strong> dan <strong>a/an</strong>.`].concat(note) };
    if (form === 'neg') return { html: `There ${hl("isn't")} ${hl(esc(sg))}.`, say: `There isn't ${sg}.`, extra: `Dengan <em>no</em>: <strong>There's ${hl('no')} ${esc(bare)}.</strong>`, why: [`Countable tunggal negatif → <strong>There isn't + a/an</strong> (atau <em>There's no ${esc(bare)}</em>).`].concat(note) };
    if (form === 'q') return { html: `${hl('Is there')} ${hl(esc(sg))}?`, say: `Is there ${sg}?`, extra: `Jawaban singkat: <strong>Yes, there ${hl('is')}.</strong> / <strong>No, there ${hl("isn't")}.</strong>`, why: [`Pertanyaan satu benda → <strong>Is there + a/an…?</strong>`].concat(note) };
    return { html: `${hl('How many')} ${esc(pl)} ${hl('are')} there?`, say: `How many ${pl} are there?`, why: [`Karena <em>countable</em>, saat menanyakan jumlah pakai <strong>How many + bentuk jamak (${esc(pl)})</strong>.`].concat(note) };
  }
  if (it.kind === 'pl') {
    const pl = it.pl, pos = it.pos || 'some ' + pl;
    if (form === 'pos') return { html: `There ${hl('are')} ${hl(esc(pos))}.`, say: `There are ${pos}.`, why: [`<strong>${esc(pl)}</strong> adalah <em>countable jamak</em> (lebih dari satu) → pakai <strong>There are</strong>.`].concat(note) };
    if (form === 'neg') return { html: `There ${hl("aren't")} ${hl('any')} ${esc(pl)}.`, say: `There aren't any ${pl}.`, extra: `Dengan <em>no</em>: <strong>There are ${hl('no')} ${esc(pl)}.</strong>`, why: [`Jamak negatif → <strong>There aren't + any</strong> (atau <em>There are no ${esc(pl)}</em>). Jangan dobel: ✗ <em>There aren't no…</em>`].concat(note) };
    if (form === 'q') return { html: `${hl('Are there')} ${hl('any')} ${esc(pl)}?`, say: `Are there any ${pl}?`, extra: `Jawaban singkat: <strong>Yes, there ${hl('are')}.</strong> / <strong>No, there ${hl("aren't")}.</strong>`, why: [`Pertanyaan jamak → <strong>Are there + any + noun jamak?</strong>`].concat(note) };
    return { html: `${hl('How many')} ${esc(pl)} ${hl('are')} there?`, say: `How many ${pl} are there?`, why: [`<strong>${esc(pl)}</strong> bisa dihitung (countable jamak) → pakai <strong>How many … are there?</strong>`].concat(note) };
  }
  const w = it.w;
  if (form === 'pos') return { html: `There${hl("'s")} ${hl('some')} ${esc(w)}.`, say: `There's some ${w}.`, why: [`<strong>${esc(w)}</strong> adalah <em>uncountable</em> (tidak dihitung satuan) → dianggap tunggal (<strong>There's</strong>) dan memakai <strong>some</strong> di kalimat positif (tanpa a/an, tanpa -s).`].concat(note) };
  if (form === 'neg') return { html: `There ${hl("isn't")} ${hl('any')} ${esc(w)}.`, say: `There isn't any ${w}.`, extra: `Dengan <em>no</em>: <strong>There's ${hl('no')} ${esc(w)}.</strong>`, why: [`Uncountable negatif → <strong>There isn't + any</strong> (atau <em>There's no ${esc(w)}</em>).`].concat(note) };
  if (form === 'q') return { html: `${hl('Is there')} ${hl('any')} ${esc(w)}?`, say: `Is there any ${w}?`, extra: `Jawaban singkat: <strong>Yes, there ${hl('is')}.</strong> / <strong>No, there ${hl("isn't")}.</strong> (Menawarkan: <em>Would you like <strong>some</strong> ${esc(w)}?</em>)`, why: [`Pertanyaan uncountable → <strong>Is there + any…?</strong>`].concat(note) };
  return { html: `${hl('How much')} ${esc(w)} ${hl('is')} there?`, say: `How much ${w} is there?`, why: [`<strong>${esc(w)}</strong> tidak dihitung satu per satu (uncountable) → pakai <strong>How much … is there?</strong>`].concat(note) };
}
const LAB_SENTENCE = {
  init: d => ({ sub: (d.start || {}).sub || 'She', vb: (d.start || {}).vb || 0, form: (d.start || {}).form || 'pos', tense: (d.start || {}).tense || (d.tenses || [])[0] }),
  bangun: (d, s, vb) => d.tenses ? enTense(s.tense, s.sub, vb, s.form, (d.waktu || {})[s.tense]) : enBuild(s.sub, vb, s.form),
  render(d, s, n) {
    const row = (label, html) => `<div class="flex flex-wrap items-center gap-2"><span class="w-full sm:w-24 text-xs font-bold uppercase tracking-wider text-slate-500">${label}</span>${html}</div>`;
    let r, controls;
    if (d.nouns) {
      const nouns = d.nouns || [], it = nouns[s.vb] || nouns[0]; if (!it) return '';
      r = enNounBuild(it, s.form);
      controls = `${row('Kata benda', nouns.map((x, i) => labBtn(n, 'vb', i, esc(x.label), i === s.vb)).join(''))}
        ${row('Bentuk', [['pos', 'Positif (+)'], ['neg', 'Negatif (−)'], ['q', 'Pertanyaan (?)'], ['hm', 'How much / many']].map(([k, l]) => labBtn(n, 'form', k, l, k === s.form)).join(''))}`;
    } else {
      const subs = d.subjects || ['I', 'You', 'He', 'She', 'We', 'They'];
      const vbs = d.verbs || [], vb = vbs[s.vb] || vbs[0]; if (!vb) return '';
      r = LAB_SENTENCE.bangun(d, s, vb);
      controls = `${(d.tenses || []).length > 1 ? row('Pola', d.tenses.map(x => labBtn(n, 'tense', x, EN_TENSE[x], x === s.tense)).join('')) : ''}
        ${row('Subjek', subs.map(x => labBtn(n, 'sub', x, esc(x), x === s.sub)).join(''))}
        ${row('Kata kerja', vbs.map((x, i) => labBtn(n, 'vb', i, esc(x.label), i === s.vb)).join(''))}
        ${row('Bentuk', [['pos', 'Positif'], ['neg', 'Negatif'], ['q', 'Pertanyaan']].map(([k, l]) => labBtn(n, 'form', k, l, k === s.form)).join(''))}`;
    }
    return `<div class="space-y-2.5">${controls}</div>
      <div class="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" aria-live="polite">
        <div class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 sm:p-4 space-y-2">
          <div class="font-display text-2xl sm:text-3xl font-extrabold text-ink break-words">${r.html}</div>
          ${r.extra ? `<div class="text-sm text-slate-700">${r.extra}</div>` : ''}
          <div class="pt-1"><button ${act(n, 'say')} class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 hover:border-ink text-slate-700">🔊 Dengarkan</button></div>
        </div>
        <div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1.5 text-sm text-slate-700">${labCap('Kenapa begini?')}${r.why.filter(Boolean).map(x => `<p>${x}</p>`).join('')}</div>
      </div>`;
  },
  on: {
    sub(d, s, x) { s.sub = x; }, vb(d, s, i) { s.vb = +i; }, form(d, s, f) { s.form = f; }, tense(d, s, t) { s.tense = t; },
    say(d, s) {
      if (d.nouns) { const it = (d.nouns || [])[s.vb]; if (it) labSpeak(enNounBuild(it, s.form).say); return false; }
      const vb = (d.verbs || [])[s.vb]; if (vb) labSpeak(LAB_SENTENCE.bangun(d, s, vb).say); return false;
    }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Inggris P3: jam interaktif (past / to)
// ---------------------------------------------------------------------
const EN_NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const enN = x => x <= 20 ? EN_NUM[x] : x < 30 ? 'twenty-' + EN_NUM[x - 20] : x === 30 ? 'thirty' : x < 40 ? 'thirty-' + EN_NUM[x - 30] : x === 40 ? 'forty' : x < 50 ? 'forty-' + EN_NUM[x - 40] : x === 50 ? 'fifty' : 'fifty-' + EN_NUM[x - 50];
function enTime(t) {
  const h = Math.floor(t / 60) % 12 || 12, m = t % 60, nx = h % 12 + 1;
  const min = x => x === 15 ? 'quarter' : x === 30 ? 'half' : enN(x) + (x % 5 ? (x === 1 ? ' minute' : ' minutes') : '');
  const phrase = m === 0 ? `${enN(h)} o'clock` : m <= 30 ? `${min(m)} past ${enN(h)}` : `${min(60 - m)} to ${enN(nx)}`;
  const digital = m === 0 ? `${enN(h)} o'clock` : `${enN(h)} ${m < 10 ? 'oh ' + enN(m) : enN(m)}`;
  const zone = m === 0 ? 'oclock' : m <= 30 ? 'past' : 'to';
  return { h, m, nx, phrase, digital, zone, text: String(h).padStart(2, '0') + '.' + String(m).padStart(2, '0') };
}
let clockDrag = null;
function clockSet(n, ev) {
  const b = BLOCKS[n], svg = document.getElementById('clk-' + n); if (!b || !svg) return;
  const r = svg.getBoundingClientRect();
  const a = Math.atan2(ev.clientX - (r.left + r.width / 2), -(ev.clientY - (r.top + r.height / 2)));
  const m = Math.round(((a * 180 / Math.PI + 360) % 360) / 6) % 60;
  const s = b.state, old = s.t % 60;
  let h = Math.floor(s.t / 60);
  if (old >= 45 && m < 15) h++; else if (old < 15 && m >= 45) h--;
  s.t = ((h * 60 + m) % 720 + 720) % 720;
  refreshBlock(n);
}
document.addEventListener('pointerdown', e => {
  const el = e.target.closest && e.target.closest('[data-clock]'); if (!el) return;
  clockDrag = +el.dataset.clock; e.preventDefault(); clockSet(clockDrag, e); markInteract(clockDrag);
});
document.addEventListener('pointermove', e => { if (clockDrag != null) { e.preventDefault(); clockSet(clockDrag, e); } }, { passive: false });
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { clockDrag = null; }));
const LAB_CLOCK = {
  init: d => ({ t: d.start != null ? d.start : 8 * 60 + 40 }),
  render(d, s, n) {
    const T = enTime(s.t), C = 110;
    const pt = (deg, len) => [C + len * Math.sin(deg * Math.PI / 180), C - len * Math.cos(deg * Math.PI / 180)];
    const [mx, my] = pt(T.m * 6, 76), [hx, hy] = pt((T.h % 12) * 30 + T.m * 0.5, 50);
    const nums = Array.from({ length: 12 }, (_, i) => { const [x, y] = pt(i * 30, 80); return `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="#17202a" font-family="Bricolage Grotesque, system-ui">${i || 12}</text>`; }).join('');
    const ticks = Array.from({ length: 60 }, (_, i) => { const [x1, y1] = pt(i * 6, 98), [x2, y2] = pt(i * 6, i % 5 ? 94 : 90); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#17202a" stroke-opacity="${i % 5 ? .25 : .6}" stroke-width="${i % 5 ? 1 : 2}"/>`; }).join('');
    const why = T.zone === 'oclock' ? `Tepat jam ${T.h}: pakai <strong>o'clock</strong>.`
      : T.zone === 'past' ? `Menit ${T.m} ada di sisi <strong class="text-emerald-700">past</strong> (1–30): menit + past + jam yang <strong>sedang berjalan</strong> (${enN(T.h)}).`
      : `Menit ${T.m} ada di sisi <strong class="text-rose-700">to</strong> (31–59): sisa ${60 - T.m} menit + to + jam <strong>berikutnya</strong> (${enN(T.nx)}).`;
    const trap = T.m === 30 ? `<p class="text-sm font-bold text-amber-800">⚠️ ${T.text} dalam bahasa Indonesia “setengah ${T.nx === 1 ? 'satu' : ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas'][T.nx]}”, tapi bahasa Inggrisnya <em>half past ${enN(T.h)}</em>.</p>` : '';
    const b = (arg, label) => `<button ${act(n, 'step', arg)} class="px-3 py-2 rounded-lg text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">${label}</button>`;
    return `<div class="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)] items-center">
        <svg id="clk-${n}" data-clock="${n}" viewBox="0 0 220 220" class="w-56 h-56 sm:w-60 sm:h-60 mx-auto touch-none select-none cursor-pointer" role="img" aria-label="Jam ${T.text}. Seret untuk memutar jarum menit.">
          <path d="M110 110 L110 12 A98 98 0 0 1 110 208 Z" fill="#dcfce7"/><path d="M110 110 L110 208 A98 98 0 0 1 110 12 Z" fill="#ffe4e6"/>
          <circle cx="110" cy="110" r="98" fill="none" stroke="#17202a" stroke-width="3"/>${ticks}${nums}
          <text x="152" y="72" font-size="10" font-weight="800" fill="#166534" text-anchor="middle">past</text><text x="68" y="72" font-size="10" font-weight="800" fill="#be123c" text-anchor="middle">to</text>
          <line x1="110" y1="110" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#17202a" stroke-width="6" stroke-linecap="round"/>
          <line x1="110" y1="110" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#1f5c52" stroke-width="4" stroke-linecap="round"/>
          <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="9" fill="#ffe14d" stroke="#17202a" stroke-width="2"/><circle cx="110" cy="110" r="5" fill="#17202a"/>
        </svg>
        <div class="space-y-3 min-w-0">
          <div class="flex flex-wrap items-center gap-2">${b(-5, '− 5')}${b(-1, '− 1')}<span class="font-mono text-2xl font-bold text-ink px-2 tabular-nums">${T.text}</span>${b(1, '+ 1')}${b(5, '+ 5')}</div>
          <div class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 sm:p-4 space-y-1.5" aria-live="polite">
            <div class="font-display text-2xl font-extrabold text-ink">It's <span class="stabilo">${T.phrase}</span>.</div>
            ${T.m ? `<div class="text-sm text-slate-600">Cara digital: It's ${T.digital}.</div>` : ''}
            <div class="pt-1"><button ${act(n, 'say')} class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 hover:border-ink text-slate-700">🔊 Dengarkan</button></div>
          </div>
          <p class="text-sm text-slate-700">${why}</p>${trap}
          <div class="flex flex-wrap gap-1.5 text-xs"><span class="text-slate-500 py-1">Lompat ke:</span>${(d.presets || []).map(p => `<button ${act(n, 'go', p)} class="px-2 py-1 rounded-md bg-slate-100 hover:bg-indigo-100 font-mono text-slate-700">${esc(enTime(p).text)}</button>`).join('')}</div>
        </div>
      </div>`;
  },
  on: {
    step(d, s, x) { s.t = ((s.t + +x) % 720 + 720) % 720; },
    go(d, s, t) { s.t = +t; },
    say(d, s) { labSpeak(`It's ${enTime(s.t).phrase}.`); return false; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Inggris P6: pilih rute (uang & jam tiba)
// ---------------------------------------------------------------------
const hhmm = t => String(Math.floor(t / 60)).padStart(2, '0') + '.' + String(t % 60).padStart(2, '0');
const LAB_ROUTE = {
  init: () => ({ pick: null, tried: {} }),
  render(d, s, n) {
    const start = d.start, money = d.money, due = d.due;
    const r = s.pick != null ? d.routes[s.pick] : null;
    const cards = d.routes.map((x, i) => `<button ${act(n, 'pick', i)} aria-pressed="${i === s.pick}" class="w-full text-left rounded-xl border-[1.5px] p-3 transition ${i === s.pick ? 'border-ink bg-indigo-50' : 'border-slate-300 bg-white hover:border-ink'}">
        <div class="flex items-center justify-between gap-2"><span class="font-bold text-sm text-ink">${esc(x.label)}</span>${s.tried[i] ? `<span class="text-xs font-bold ${x.cost > money ? 'text-rose-700' : start + x.mins > due ? 'text-rose-700' : 'text-emerald-700'}">${x.cost > money ? 'uang kurang' : start + x.mins > due ? 'terlambat' : '✓ bisa'}</span>` : ''}</div>
        <div class="text-xs text-slate-600 rich">${rich(x.info)}</div></button>`).join('');
    let res = `<div class="rounded-xl border border-slate-200 p-4 text-sm text-slate-600">Pilih salah satu rute di kiri.</div>`;
    if (r) {
      const broke = r.cost > money, arr = start + r.mins, late = arr - due;
      const ok = !broke && late <= 0;
      res = `<div class="grid grid-cols-2 gap-2">
          <div class="rounded-xl border border-slate-200 p-3">${labCap('Sisa uang')}<div class="font-mono text-xl sm:text-2xl font-bold ${broke ? 'text-rose-700' : 'text-ink'}">${broke ? `$${money} &lt; $${r.cost}` : `$${money} → <span class="stabilo">$${money - r.cost}</span>`}</div></div>
          <div class="rounded-xl border border-slate-200 p-3">${labCap('Tiba di ' + esc(d.place || 'tujuan'))}<div class="font-mono text-xl sm:text-2xl font-bold ${broke ? 'text-slate-400' : late > 0 ? 'text-rose-700' : 'text-emerald-700'}">${broke ? '–' : hhmm(arr)}</div></div>
        </div>
        ${r.steps ? `<ol class="text-sm text-slate-700 space-y-1">${r.steps.map(x => `<li class="flex gap-2"><span class="font-mono text-xs text-slate-500 pt-0.5 w-12 shrink-0">${esc(hhmm(start + x.at))}</span><span class="rich">${rich(x.text)}</span></li>`).join('')}</ol>` : ''}
        <div class="rounded-xl border-[1.5px] border-ink ${ok ? 'bg-emerald-50' : 'bg-rose-50'} p-3 sm:p-4 space-y-1.5">
          <div class="font-display text-lg font-extrabold ${ok ? 'text-emerald-800' : 'text-rose-800'}">${broke ? 'Uangnya tidak cukup' : late > 0 ? `Terlambat ${late} menit` : `Tepat waktu, ${-late} menit lebih awal`}</div>
          <p class="text-sm text-slate-800 rich">${rich(r.say)}</p>
        </div>`;
    }
    const all = d.routes.every((x, i) => s.tried[i]);
    return `<div class="flex flex-wrap gap-2 mb-3 text-sm">
        <span class="px-3 py-1.5 rounded-lg bg-slate-100 font-bold">🕒 Sekarang ${hhmm(start)}</span><span class="px-3 py-1.5 rounded-lg bg-slate-100 font-bold">💵 $${money}</span><span class="px-3 py-1.5 rounded-lg bg-slate-100 font-bold">🎯 Tiba sebelum ${hhmm(due)}</span>
      </div>
      <div class="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div class="space-y-2">${cards}</div>
        <div class="space-y-3 min-w-0" aria-live="polite">${res}${all && d.wrap ? `<div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 text-sm text-slate-700 space-y-1">${labCap('Rangkuman can / can\'t')}${rich(d.wrap)}</div>` : ''}</div>
      </div>`;
  },
  on: { pick(d, s, i) { s.pick = +i; s.tried[+i] = true; } }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P5: bedah kalimat S-P-O-Pel-K (4 langkah tutor)
// ---------------------------------------------------------------------
const BEDAH_F = {
  S: { name: 'Subjek', cls: 'bg-sky-100 text-sky-900 border-sky-300' },
  P: { name: 'Predikat', cls: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  O: { name: 'Objek', cls: 'bg-amber-100 text-amber-900 border-amber-300' },
  Pel: { name: 'Pelengkap', cls: 'bg-violet-100 text-violet-900 border-violet-300' },
  K: { name: 'Keterangan', cls: 'bg-slate-200 text-slate-800 border-slate-300' }
};
const BEDAH_K = ['waktu', 'tempat', 'cara', 'alat', 'tujuan', 'sebab', 'penyerta'];
const bedahSt = (s, c) => s.st[c] = s.st[c] || { lab: {}, kj: {}, sel: null, msg: null, test: null };
const bedahFase = (it, st) => {
  const ch = it.chunks || [], iP = ch.findIndex(x => x.f === 'P'), iS = ch.findIndex(x => x.f === 'S');
  if (st.lab[iP] !== 'P') return 'P';
  if (st.lab[iS] !== 'S') return 'S';
  return ch.every((x, i) => st.lab[i] === x.f && (x.f !== 'K' || st.kj[i] === x.k)) ? 'done' : 'rest';
};
const bedahTanpa = (it, i) => {
  const t = (it.chunks || []).filter((_, j) => j !== i).map(x => x.t).join(' ').replace(/,\s*$/, '').replace(/^[,\s]+/, '').replace(/\s+([,.])/g, '$1').replace(/,(\s*[.])/, '$1');
  const u = t.charAt(0).toUpperCase() + t.slice(1); return /[.!?]$/.test(u) ? u : u + '.';
};
function bedahUji(it, i, kind) {
  const x = it.chunks[i], core = x.t.replace(/[,.]$/, '');
  if (kind === 'hapus') return x.f === 'K' ? { ok: true, text: `“${bedahTanpa(it, i)}” Kalimat tetap utuh. Bagian ini juga bisa dipindah ke depan atau ke belakang.` }
    : { ok: false, text: x.hapus || `“${bedahTanpa(it, i)}” Maknanya jadi menggantung atau berubah, jadi bagian ini tidak bebas dihapus.` };
  const v = x[kind];
  if (v) return { ok: !v.startsWith('*'), text: v };
  if (x.f === 'K') return { ok: false, text: kind === 'pasif' ? `“${core}” tidak bisa dijadikan subjek kalimat pasif.` : `“${core}” tidak bisa diganti dengan -nya.` };
  return { ok: false, text: 'Uji ini tidak berlaku untuk bagian ini.' };
}
const LAB_BEDAH = {
  init: () => ({ c: 0, st: {}, showNote: false }),
  render(d, s, n) {
    const items = d.items || [], it = items[s.c]; if (!it) return '';
    const st = bedahSt(s, s.c), ch = it.chunks || [], fase = bedahFase(it, st);
    const P = ch.find(x => x.f === 'P');
    const tabs = items.length > 1 ? `<div class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Pilih kalimat">${items.map((x, i) => labBtn(n, 'pick', i, `${s.st[i] && bedahFase(x, s.st[i]) === 'done' ? '✓ ' : ''}${i + 1}`, i === s.c, 'min-w-[2.5rem]')).join('')}</div>` : '';
    const steps = [['P', '1. Cari predikat'], ['S', '2. Cari subjek'], ['rest', '3. Uji unsur setelah P · 4. Cari keterangan']];
    const order = ['P', 'S', 'rest', 'done'];
    const ladder = `<ol class="flex flex-wrap gap-1.5 mb-3 text-xs font-bold">${steps.map(([k, l]) => {
      const done = order.indexOf(fase) > order.indexOf(k), on = fase === k;
      return `<li class="px-2.5 py-1 rounded-full border ${on ? 'border-ink bg-indigo-100 text-ink' : done ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-500'}">${done ? '✓ ' : ''}${l}</li>`;
    }).join('')}</ol>`;
    const ask = fase === 'P' ? 'Klik bagian yang menjadi <strong>predikat</strong>. Tanyakan: sedang apa? bagaimana keadaannya? adalah apa?'
      : fase === 'S' ? `Klik <strong>subjek</strong>. Tanyakan: siapa atau apa yang <em>${esc(P.t.replace(/[,.]$/, ''))}</em>?`
      : fase === 'rest' ? 'Klik setiap bagian yang masih abu-abu. Pakai tombol uji, lalu tentukan: objek, pelengkap, atau keterangan.'
      : '';
    const chips = ch.map((x, i) => {
      const f = st.lab[i], good = f === x.f && (x.f !== 'K' || st.kj[i] === x.k);
      const cls = f ? BEDAH_F[f].cls : i === st.sel ? 'bg-indigo-100 border-ink' : 'bg-white border-slate-300 hover:border-ink';
      const tag = f ? `<span class="block text-[11px] font-bold uppercase tracking-wide opacity-80">${f}${f === 'K' && st.kj[i] ? ' · ' + st.kj[i] : ''}${f === 'K' && !good ? ' · ?' : ''}</span>` : '<span class="block text-[11px] text-slate-400">?</span>';
      return `<button ${act(n, 'sel', i)} aria-pressed="${i === st.sel}" class="px-2.5 py-1.5 rounded-lg border-[1.5px] text-left transition ${cls} ${i === st.sel ? 'ring-2 ring-ink' : ''}"><span class="block text-sm sm:text-base font-semibold">${esc(x.t)}</span>${tag}</button>`;
    }).join('');
    let panel = '';
    if (fase === 'rest' && st.sel != null && !(st.lab[st.sel] === ch[st.sel].f && (ch[st.sel].f !== 'K' || st.kj[st.sel] === ch[st.sel].k))) {
      const x = ch[st.sel], tb = (k, l) => labBtn(n, 'uji', k, l, st.test && st.test.k === k);
      const r = st.test ? bedahUji(it, st.sel, st.test.k) : null;
      const fb = (k) => labBtn(n, 'tandai', k, BEDAH_F[k].name, st.lab[st.sel] === k);
      const kj = st.lab[st.sel] === 'K' && x.f === 'K' ? `<div class="space-y-1.5">${labCap('Jenis keterangan')}<div class="flex flex-wrap gap-1.5">${BEDAH_K.map(k => labBtn(n, 'jenis', k, k, st.kj[st.sel] === k)).join('')}</div></div>` : '';
      panel = `<div class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-3">
        <div class="text-sm"><span class="text-xs font-bold text-slate-500">Bagian yang diuji:</span> <strong>${esc(x.t.replace(/[,.]$/, ''))}</strong></div>
        <div class="space-y-1.5">${labCap('Uji dulu')}<div class="flex flex-wrap gap-1.5">${tb('pasif', 'Uji pasif')}${tb('nya', 'Uji -nya')}${tb('hapus', 'Uji hapus/pindah')}</div>
          ${r ? `<p class="text-sm ${r.ok ? 'text-emerald-800' : 'text-rose-700'}">${r.ok ? '✓' : '✗'} ${rich(r.text)}</p>` : ''}</div>
        <div class="space-y-1.5">${labCap('Lalu tentukan')}<div class="flex flex-wrap gap-1.5">${fb('O')}${fb('Pel')}${fb('K')}</div></div>${kj}
      </div>`;
    }
    const msg = st.msg ? `<p class="mt-3 text-sm font-bold ${st.msg.ok ? 'text-emerald-800' : 'text-amber-800'}" aria-live="polite">${rich(st.msg.text)}</p>` : '';
    const pola = ch.map(x => x.f).join('-');
    const dasar = ['S', 'P', 'O', 'Pel', 'K'].filter(f => ch.some(x => x.f === f)).join('-'); // pola dasar selalu urutan S-P-O-Pel-K, juga untuk kalimat inversi
    const done = fase === 'done' ? `<div class="mt-3 rounded-xl border-[1.5px] border-ink bg-emerald-50 p-3 sm:p-4 space-y-1.5">
        <div class="font-display text-lg font-extrabold text-emerald-800">✓ Selesai dibedah</div>
        <p class="text-sm">Urutan di kalimat: <strong class="font-mono">${esc(pola)}</strong>. Pola dasarnya: <strong class="font-mono">${esc(dasar)}</strong>.</p>
        ${it.note ? `<p class="text-sm text-slate-700 rich">${rich(it.note)}</p>` : ''}</div>` : '';
    return `${tabs}${ladder}
      ${ask ? `<p class="text-sm text-slate-700 mb-2">${ask}</p>` : ''}
      <div class="flex flex-wrap gap-2 rounded-xl border border-slate-200 p-3">${chips}</div>${msg}${panel}${done}
      ${it.src ? `<p class="mt-2 text-xs text-slate-500">${esc(it.src)}</p>` : ''}
      <div class="mt-3 flex gap-2"><button ${act(n, 'reset')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Ulang kalimat ini</button>
        ${s.c < items.length - 1 && fase === 'done' ? `<button ${act(n, 'pick', s.c + 1)} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">Kalimat berikutnya →</button>` : ''}</div>`;
  },
  on: {
    pick(d, s, i) { s.c = +i; },
    reset(d, s) { s.st[s.c] = null; },
    sel(d, s, i) {
      const it = d.items[s.c], st = bedahSt(s, s.c), x = it.chunks[+i], fase = bedahFase(it, st); i = +i;
      st.test = null;
      if (fase === 'P' || fase === 'S') {
        if (x.f === fase) { st.lab[i] = fase; st.sel = null; st.msg = { ok: true, text: `✓ <strong>${esc(x.t.replace(/[,.]$/, ''))}</strong> = ${BEDAH_F[fase].name.toLowerCase()}. ${x.why || ''}` }; }
        else st.msg = { ok: false, text: x.no || (fase === 'P' ? `<em>${esc(x.t.replace(/[,.]$/, ''))}</em> bukan aksi atau keadaan yang diterangkan. Cari kata yang menjawab “sedang apa?” atau “bagaimana?”.` : x.f === 'K' ? `<em>${esc(x.t.replace(/[,.]$/, ''))}</em> keterangan, karena bisa dipindah atau dihapus. Siapa/apa yang melakukan predikat?` : `Tanyakan lagi: siapa atau apa yang ${esc(it.chunks.find(c => c.f === 'P').t.replace(/[,.]$/, ''))}?`) };
        return;
      }
      if (fase === 'done' || st.lab[i] === 'S' || st.lab[i] === 'P') return;
      st.sel = st.sel === i ? null : i; st.msg = null;
    },
    uji(d, s, k) { const st = bedahSt(s, s.c); st.test = { k }; },
    tandai(d, s, f) {
      const it = d.items[s.c], st = bedahSt(s, s.c), i = st.sel; if (i == null) return; const x = it.chunks[i];
      if (f !== x.f) { st.msg = { ok: false, text: x.no2 || `Belum tepat. ${f === 'O' ? 'Objek harus lolos uji pasif dan uji -nya.' : f === 'Pel' ? 'Pelengkap tidak lolos uji pasif, tetapi juga tidak bebas dihapus atau dipindah.' : 'Keterangan bebas dihapus atau dipindah tanpa merusak kalimat.'} Coba tombol uji dulu.` }; return; }
      st.lab[i] = f;
      if (f === 'K' && x.k) { st.msg = { ok: true, text: '✓ Keterangan. Sekarang pilih jenisnya.' }; return; }
      st.msg = { ok: true, text: `✓ <strong>${esc(x.t.replace(/[,.]$/, ''))}</strong> = ${BEDAH_F[f].name.toLowerCase()}. ${x.why || ''}` }; st.sel = null; st.test = null;
    },
    jenis(d, s, k) {
      const it = d.items[s.c], st = bedahSt(s, s.c), i = st.sel; if (i == null) return; const x = it.chunks[i];
      st.kj[i] = k;
      if (k === x.k) { st.msg = { ok: true, text: `✓ Keterangan ${k}. ${x.why || ''}` }; st.sel = null; st.test = null; }
      else st.msg = { ok: false, text: `Bukan keterangan ${k}. Lihat penandanya: ${esc(x.t.replace(/[,.]$/, ''))}.` };
    }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P7: pemeriksa Tugas 1 (aturan dari catatan koreksi dosen)
//  Hanya menandai; tidak menulis ulang teks. Semua berjalan di browser, teks tidak disimpan.
// ---------------------------------------------------------------------
const ptRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PT_NO_SPLIT = /(?:^|\s)(?:dr|prof|ir|h|hj|no|jl|st|dkk|al|hlm|a\.n|u\.p|s\.kom|m\.kom|s\.t|m\.t|s\.pd|m\.pd)\.$/i;
function ptKalimat(par) {
  // Memecah paragraf menjadi kalimat; singkatan gelar/nomor (Dr., No., dkk.) tidak dianggap akhir kalimat
  const out = []; let start = 0;
  const re = /[.!?]+["”’)]*\s+(?=["“(]?[A-Z0-9])/g; let m;
  while ((m = re.exec(par))) {
    const end = m.index + m[0].trimEnd().length;
    const piece = par.slice(start, end);
    if (PT_NO_SPLIT.test(piece)) continue;
    out.push({ t: piece.trim(), at: start }); start = m.index + m[0].length;
  }
  const rest = par.slice(start).trim(); if (rest) out.push({ t: rest, at: start });
  return out;
}
const ptKata = s => (String(s).match(/[A-Za-zÀ-ÿ0-9]+(?:-[A-Za-zÀ-ÿ0-9]+)*/g) || []);
const PT_PERN = /pernyataan\s+(keaslian|orisinalitas)|yang\s+bertanda\s+tangan|^\W*pernyataan\b.*\b(klaim|asli|orisinal)|\btugas\s+ini\s+(adalah\s+|benar-benar\s+)?(asli|orisinal)/i;
const PT_IDEN = /^(nama|nim|kelas|prodi|program\s+studi|mata\s+kuliah|dosen(\s+pengampu)?|tugas(\s+\d+)?)\b[^:]{0,20}:/i;
// Banyak baris di atas judul yang berisi identitas atau pernyataan keaslian
function ptAtas(baris) {
  let n = 0, pern = false;
  while (n < baris.length && n < 12) {
    const b = baris[n];
    if (PT_PERN.test(b)) pern = true;
    else if (!PT_IDEN.test(b) && !(pern && /\bmenyatakan\b|\btugas\s+ini\b/i.test(b))) break;
    n++;
  }
  return n < baris.length ? { n, pern } : { n: 0, pern: false }; // hanya pernyataan yang ditempel: aturan lama
}
function periksaTeks(d, teks) {
  const temuan = [];
  // petaNo: tugas lain memakai aturan yang sama dengan nomor catatan berbeda (Tugas 2 di P15)
  const add = (no, level, judul, saran, kal, idx, len, par) => temuan.push({ no: (d.petaNo && d.petaNo[no]) || no, level, judul, saran, kal: kal || '', idx: idx == null ? -1 : idx, len: len || 0, par: par == null ? -1 : par });
  const semua = String(teks || '').replace(/\r/g, '').split('\n').map(x => x.trim()).filter(Boolean);
  // Pernyataan keaslian dan identitas di atas judul (seperti Contoh Tugas 2) dilewati, isi sesudahnya tetap diperiksa
  const atas = ptAtas(semua), baris = semua.slice(atas.n);
  // Bagian pernyataan keaslian tidak ikut diperiksa (lazim memakai "saya")
  const iPern = baris.findIndex(x => PT_PERN.test(x));
  // Daftar pustaka juga dilewati (esai ilmiah): isinya nama, tahun, dan judul, bukan kalimat
  const iPus = baris.findIndex((x, i) => i > 0 && /^(daftar\s+(pustaka|rujukan|referensi)|referensi)\s*:?$/i.test(x));
  const batas = [iPern, iPus].filter(i => i >= 0);
  const isi = batas.length ? baris.slice(0, Math.min(...batas)) : baris;
  if (!isi.length) return { kosong: true, temuan, kata: 0, paragraf: 0, judul: '', pernyataan: iPern >= 0 || atas.pern };
  // Judul: baris pertama yang pendek
  const b0 = isi[0], k0 = ptKata(b0);
  const capRatio = k0.filter(w => /^[A-Z]/.test(w)).length / Math.max(1, k0.length);
  const adaJudul = k0.length <= 14 && (!/[.!]$/.test(b0) || capRatio >= 0.7) && isi.length > 1;
  const judul = adaJudul ? b0 : '';
  const tugas = new Set((d.kataTugas || []).map(x => x.toLowerCase()));
  if (!adaJudul) add(9, 'cek', 'Judul belum terlihat', 'Baris pertama dianggap judul jika pendek (paling banyak 14 kata). Tulis judul yang singkat dan jelas di baris pertama.');
  else {
    if (k0.length > 10) add(9, 'cek', 'Judul cukup panjang', 'Judul sebaiknya singkat dan jelas. Coba ringkas menjadi intinya saja.', judul, 0, judul.length);
    if (/\.$/.test(judul)) add(10, 'perbaiki', 'Judul diakhiri tanda titik', 'Judul tidak diakhiri tanda titik (EYD V).', judul, judul.length - 1, 1);
    const huruf = judul.replace(/[^A-Za-z]/g, '');
    const kapitalSemua = huruf.length > 0 && huruf === huruf.toUpperCase();
    if (!kapitalSemua) {
      const re = /[A-Za-zÀ-ÿ]+/g; let m, i = 0;
      while ((m = re.exec(judul))) {
        const w = m[0], low = w.toLowerCase();
        if (i > 0 && tugas.has(low) && /^[A-Z]/.test(w)) add(11, 'perbaiki', `Kata tugas “${w}” di judul`, `Kata tugas seperti di, ke, dari, dan, yang, untuk, bagi ditulis huruf kecil jika tidak di awal judul: “${low}”. (Jika seluruh judul ditulis kapital, kata tugas ikut kapital.)`, judul, m.index, w.length);
        else if ((i === 0 || !tugas.has(low)) && /^[a-z]/.test(w)) add(10, 'perbaiki', `“${w}” di judul tidak diawali kapital`, 'Setiap kata di judul diawali huruf kapital, kecuali kata tugas yang tidak di awal judul. Gunakan satu pola yang sama untuk seluruh judul.', judul, m.index, w.length);
        i++;
      }
    }
  }
  const pars = isi.slice(adaJudul ? 1 : 0);
  let kata = 0;
  const reGanti = new RegExp(`\\b(${(d.kataGanti || []).map(ptRe).join('|')})\\b`, 'gi');
  const kerja = new Set((d.kerjaDasar || []).map(x => x.toLowerCase()));
  const awalK = d.awalKalimat || {};
  const reAwalK = new RegExp(`^["“(]?(${Object.keys(awalK).map(ptRe).join('|')})\\b`, 'i');
  const reAwalP = new RegExp(`^["“(]?(${(d.awalParagraf || []).map(ptRe).join('|')})\\b`, 'i');
  const reKoma = new RegExp(`,\\s*(${(d.tanpaKoma || []).map(ptRe).join('|')})\\b(?!\\s+(demikian|itu)\\b)`, 'gi');
  const baku = d.tidakBaku || {}, asing = d.asing || {};
  const reDiPisah = new RegExp(`\\bdi(${(d.diTempat || []).map(ptRe).join('|')})\\b`, 'gi');
  const reDiGabung = new RegExp(`\\bdi\\s+(${(d.kerjaDasar || []).concat(['cadangkan', 'perbarui', 'sebut', 'kenal', 'proses', 'terima', 'beri', 'berikan', 'baca', 'tulis', 'jual', 'beli', 'bayar', 'curi', 'retas', 'hapus', 'sebar', 'sebarkan', 'atur', 'awasi']).map(ptRe).join('|')})\\b`, 'gi');
  const singkatanAda = new Set();
  pars.forEach((p, pi) => {
    kata += ptKata(p).length;
    if (/^([-•*▪●◦]|\d+[.)])\s+/.test(p)) { add(15, 'perbaiki', 'Ditulis sebagai poin/nomor', 'Teks argumentasi ditulis dalam paragraf, bukan daftar poin. Ubah poin menjadi kalimat yang saling berhubungan di dalam paragraf.', p, 0, (p.match(/^\S+/) || [''])[0].length, pi); return; }
    const kal = ptKalimat(p);
    if (kal.length < 3) add(5, 'perbaiki', `Paragraf hanya ${kal.length} kalimat`, 'Satu paragraf minimal 3 kalimat: kalimat utama, kalimat penjelas, dan kalimat penegas.', p.length > 160 ? p.slice(0, 157) + '…' : p, -1, 0, pi);
    const mP = p.match(reAwalP);
    if (mP) add(13, 'perbaiki', `Paragraf dibuka dengan “${mP[1]}”`, `“${mP[1]}” menghubungkan dengan kalimat sebelumnya di paragraf yang sama, jadi tidak dipakai di awal paragraf. Buka paragraf dengan kalimat utama; konjungsi ini boleh dipakai di awal kalimat berikutnya di tengah paragraf.`, kal[0] ? kal[0].t : p, p.indexOf(mP[1]), mP[1].length, pi);
    kal.forEach((k, ki) => {
      const s = k.t; let m;
      const mk = s.match(reAwalK);
      if (mk) add(8, 'perbaiki', `Kalimat diawali “${mk[1]}”`, awalK[mk[1].toLowerCase()] || '', s, s.indexOf(mk[1]), mk[1].length, pi);
      if (/^["“(]?\d/.test(s)) add(7, 'perbaiki', 'Kalimat diawali angka', 'Bilangan di awal kalimat ditulis dengan huruf, misalnya “Tiga mahasiswa …”, atau susun ulang kalimatnya.', s, 0, (s.match(/^["“(]?\d+/) || [''])[0].length, pi);
      reGanti.lastIndex = 0;
      while ((m = reGanti.exec(s))) {
        const sesudah = (s.slice(m.index + m[0].length).match(/^\s+([a-z]+)/i) || [])[1];
        if (sesudah && kerja.has(sesudah.toLowerCase())) add(4, 'perbaiki', `“${m[0]} ${sesudah}”`, `Ganti gabungan kata ganti + kata kerja dengan bentuk di-: “di${sesudah.toLowerCase()}”.`, s, m.index, m[0].length + 1 + sesudah.length, pi);
        else add(3, 'perbaiki', `Kata ganti orang “${m[0]}”`, 'Teks argumentasi akademik tidak memakai kata ganti orang. Ganti dengan “seseorang”, “masyarakat”, atau subjek yang jelas (pengguna, mahasiswa), atau ubah ke bentuk di-. “Menurut saya” cukup dihapus: nyatakan pendapat langsung.', s, m.index, m[0].length, pi);
      }
      reKoma.lastIndex = 0;
      while ((m = reKoma.exec(s))) add(19, 'perbaiki', `Koma sebelum “${m[1]}”`, `Di tengah kalimat, “${m[1]}” tidak didahului koma. (Koma tetap dipakai jika anak kalimat ada di depan: “Karena …, …”.)${m[1].toLowerCase() === 'maka' ? ' Pada pola “Jika …, maka …”, kata “maka” sebaiknya dihapus.' : ''}`, s, m.index, m[0].length, pi);
      if (/\b(tidak|tak|bukan)\s+hanya\b/i.test(s) && !/\b(tetapi|melainkan)\b/i.test(s)) {
        const i = s.search(/\b(tidak|tak|bukan)\s+hanya\b/i);
        add(18, 'perbaiki', '“tidak hanya” tanpa pasangan', '“tidak hanya …” dilanjutkan “tetapi (juga) …”, misalnya “tidak hanya murah, tetapi juga cepat”.', s, i, (s.slice(i).match(/^\S+\s+hanya/) || [''])[0].length, pi);
      }
      const mb = s.match(/(^|[^A-Za-z])(baik)\s+(?:\S+\s+){0,3}?(atau|dan)\b/i);
      if (mb && !/\bmaupun\b/i.test(s) && !/\b(yang|secara|dengan|lebih|sangat|cukup|kurang|paling|amat)\s+baik\s/i.test(s)) {
        const i = mb.index + mb[1].length;
        add(17, 'cek', `“baik … ${mb[3]}”`, 'Jika “baik” di sini kata hubung berpasangan, pasangannya “maupun”: “baik dosen maupun mahasiswa”.', s, i, 4, pi);
      }
      const reW = /[A-Za-z]+/g;
      while ((m = reW.exec(s))) {
        const w = m[0], low = w.toLowerCase();
        if (temuan.some(t => t.kal === s && t.idx === m.index && t.no === 8)) continue;
        if (Object.prototype.hasOwnProperty.call(baku, low)) add(low.length <= 3 && /^(yg|dgn|krn|tdk|utk|dlm|sdh|blm|jg|tsb)$/.test(low) ? 20 : 6, 'perbaiki', `“${w}” tidak baku`, `Bentuk baku: “${baku[low]}”.`, s, m.index, w.length, pi);
        else if (Object.prototype.hasOwnProperty.call(asing, low)) add(14, 'cek', `Kata asing “${w}”`, `Pakai padanannya: “${asing[low]}”. Jika tetap memakai kata asing, cetak miring.`, s, m.index, w.length, pi);
      }
      reDiPisah.lastIndex = 0;
      while ((m = reDiPisah.exec(s))) add(16, 'perbaiki', `“${m[0]}” ditulis serangkai`, `“di” sebagai kata depan ditulis terpisah dari kata tempat: “di ${m[1]}”.`, s, m.index, m[0].length, pi);
      reDiGabung.lastIndex = 0;
      while ((m = reDiGabung.exec(s))) add(16, 'perbaiki', `“${m[0]}” ditulis terpisah`, `“di-” sebagai imbuhan pada kata kerja ditulis serangkai: “di${m[1].toLowerCase()}”.`, s, m.index, m[0].length, pi);
      const reS = /\b[A-Z][A-Z0-9]{1,6}\b/g;
      while ((m = reS.exec(s))) {
        const w = m[0]; if (/^[IVXLCDM]+$/.test(w) || singkatanAda.has(w)) continue;
        singkatanAda.add(w);
        const dalamKurung = s[m.index - 1] === '(' && s[m.index + w.length] === ')';
        if (!dalamKurung) add(20, 'cek', `Singkatan “${w}”`, `Saat pertama muncul, tulis kepanjangannya dulu, lalu singkatan dalam kurung, misalnya “Usaha Mikro, Kecil, dan Menengah (UMKM)”. Setelah itu cukup singkatannya.`, s, m.index, w.length, pi);
      }
    });
  });
  if (d.bersitasi && pars.length) {
    const B = d.bersitasi, isiPar = pars.join('\n'), langsung = (no, judul, saran) => temuan.push({ no, level: 'cek', judul, saran, kal: '', idx: -1, len: 0, par: -1 });
    if (iPern < 0 && !atas.pern) langsung(B.pernyataan, 'Pernyataan orisinalitas belum terlihat', 'Lengkapi tulisan dengan pernyataan keaslian/orisinalitas karya. Abaikan jika memang tidak ikut ditempel.');
    if (!sitasiTeks(isiPar).sitasi.length && !/[¹²³⁴-⁹]|[a-zà-ÿ][.,”"]*\d{1,2}(?=\s|$)/.test(isiPar)) langsung(B.kutipan, 'Belum ada kutipan', 'Tidak ditemukan bodynote seperti (Halik, 2015) atau angka footnote. Tambahkan penjelasan dari pustaka untuk klaim yang perlu didukung.');
    if (iPus < 0) langsung(B.pustaka, 'Daftar pustaka belum terlihat', 'Tulis judul “Daftar Pustaka” di baris sendiri sesudah paragraf terakhir, lalu semua sumber yang dikutip. Abaikan jika memang tidak ikut ditempel.');
  }
  if (pars.length && kata < (d.minKata ?? 350)) add(23, 'cek', `Baru ${kata} kata`, `${d.pesanPendek || `Tugas minimal 1 halaman. Sebagai perkiraan kasar, satu halaman A4 (huruf 12, spasi 1,5) memuat sekitar ${d.minKata || 350}–400 kata.`} Kembangkan penjelasan argumennya, bukan mengulang kalimat.`);
  return { kosong: false, temuan, kata, paragraf: pars.length, judul, pernyataan: iPern >= 0, atas: atas.n > 0, pustaka: iPus >= 0 };
}
function ptKutip(t) {
  if (!t.kal) return '';
  let s = t.kal, a = t.idx, L = t.len, pre = '';
  if (a >= 0 && s.length > 170) { const from = Math.max(0, a - 60); if (from > 0) { pre = '…'; s = s.slice(from); a -= from; } if (s.length > 170) s = s.slice(0, Math.max(170, a + L + 20)) + '…'; }
  const body = a < 0 ? esc(s) : esc(s.slice(0, a)) + `<mark class="bg-[#fff2a8] text-ink rounded px-0.5">${esc(s.slice(a, a + L))}</mark>` + esc(s.slice(a + L));
  return `<div class="mt-1 text-sm text-slate-700 break-words">${pre}${body}</div>`;
}
const LAB_PERIKSA = {
  init: () => ({ values: { teks: '' }, cek: {}, saring: 'semua' }),
  live(d, s) {
    const r = periksaTeks(d, s.values.teks);
    if (r.kosong) return `<p class="text-sm text-slate-600">${r.pernyataan ? 'Hanya bagian pernyataan keaslian yang terbaca. Tempel juga isi tulisannya.' : 'Tempel tulisanmu di kotak di atas, atau tekan “Coba teks latihan” untuk melihat cara kerjanya.'}</p>`;
    const perbaiki = r.temuan.filter(t => t.level === 'perbaiki'), cek = r.temuan.filter(t => t.level === 'cek');
    const list = s.saring === 'perbaiki' ? perbaiki : s.saring === 'cek' ? cek : r.temuan;
    const ord = list.slice().sort((a, b) => a.par - b.par);
    const MAX = 60;
    const kartu = ord.slice(0, MAX).map(t => `<li class="rounded-xl border ${t.level === 'perbaiki' ? 'border-rose-200 bg-rose-50/60' : 'border-amber-200 bg-amber-50/60'} p-3">
        <div class="flex flex-wrap items-center gap-2"><span class="px-2 py-0.5 rounded-md bg-ink text-white text-[11px] font-bold">Catatan no. ${t.no}</span><span class="text-[11px] font-bold ${t.level === 'perbaiki' ? 'text-rose-700' : 'text-amber-800'}">${t.level === 'perbaiki' ? 'Perlu diperbaiki' : 'Perlu dicek'}</span>${t.par >= 0 ? `<span class="text-[11px] text-slate-500">Paragraf ${t.par + 1}</span>` : t.kal ? '<span class="text-[11px] text-slate-500">Judul</span>' : ''}</div>
        <p class="mt-1 text-sm font-bold text-slate-900">${esc(t.judul)}</p>${ptKutip(t)}<p class="mt-1 text-xs sm:text-sm text-slate-700">${esc(t.saran)}</p></li>`).join('');
    return `<div class="flex flex-wrap gap-2 text-xs sm:text-sm">
        <span class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-900 font-bold">${perbaiki.length} perlu diperbaiki</span>
        <span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">${cek.length} perlu dicek</span>
        <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">${r.kata} kata • ${r.paragraf} paragraf${r.judul ? ' • judul terdeteksi' : ''}</span>
      </div>
      ${r.pernyataan ? '<p class="text-xs text-slate-500">Bagian pernyataan keaslian dan sesudahnya tidak ikut diperiksa.</p>' : ''}
      ${r.atas ? '<p class="text-xs text-slate-500">Pernyataan atau identitas di atas judul tidak ikut diperiksa.</p>' : ''}
      ${r.pustaka ? '<p class="text-xs text-slate-500">Daftar pustaka tidak ikut diperiksa.</p>' : ''}
      ${r.temuan.length ? '' : '<p class="text-sm font-bold text-emerald-800">✓ Tidak ada pelanggaran yang bisa dikenali otomatis. Lanjutkan dengan daftar cek manual di bawah.</p>'}
      ${ord.length ? `<ul class="space-y-2">${kartu}</ul>` : ''}${ord.length > MAX ? `<p class="text-xs text-slate-500">Menampilkan ${MAX} dari ${ord.length} temuan. Perbaiki yang ini dulu, lalu periksa lagi.</p>` : ''}`;
  },
  render(d, s, n) {
    const manual = d.manual || [];
    const done = manual.filter((x, i) => s.cek[i]).length;
    return `<label class="block"><span class="text-xs font-bold uppercase tracking-wider text-slate-500">Tulisanmu</span>
        <textarea data-live="${n}" data-key="teks" rows="10" spellcheck="true" lang="id" placeholder="Baris pertama: judul. Baris berikutnya: satu paragraf per baris." class="mt-1 block w-full px-3 py-2.5 rounded-xl border-[1.5px] border-ink bg-white text-sm sm:text-base leading-relaxed outline-none focus:ring-2 focus:ring-indigo-300">${esc(s.values.teks)}</textarea></label>
      <div class="mt-2 flex flex-wrap items-center gap-2">
        ${labBtn(n, 'contoh', '', 'Coba teks latihan', false)}${labBtn(n, 'clear', '', 'Kosongkan', false)}
        <span class="ml-auto flex flex-wrap gap-1.5" role="group" aria-label="Saring temuan">${[['semua', 'Semua'], ['perbaiki', 'Perlu diperbaiki'], ['cek', 'Perlu dicek']].map(([k, l]) => labBtn(n, 'saring', k, l, s.saring === k)).join('')}</span>
      </div>
      <p class="mt-1 text-xs text-slate-500">Teks latihan sengaja dibuat penuh kesalahan, bukan contoh tulisan.</p>
      <div id="lab-live-${n}" class="mt-3 rounded-xl border-[1.5px] border-ink bg-white p-3 sm:p-4 space-y-3 min-w-0" aria-live="polite">${LAB_PERIKSA.live(d, s)}</div>
      <div class="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
        ${labCap(`Tidak bisa dicek otomatis • ${done}/${manual.length} sudah`)}
        <div class="mt-2 grid gap-1.5 sm:grid-cols-2">${manual.map((x, i) => `<button ${act(n, 'cek', i)} aria-pressed="${!!s.cek[i]}" class="text-left flex gap-2 items-start p-2 rounded-lg border transition ${s.cek[i] ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-700 hover:border-ink'}"><span class="font-bold shrink-0">${s.cek[i] ? '☑' : '☐'}</span><span class="text-sm"><span class="text-[11px] font-bold text-slate-500">${esc(d.labelManual || 'No.')} ${x.no}</span> ${esc(x.t)}</span></button>`).join('')}</div>
      </div>`;
  },
  on: {
    contoh(d, s) { s.values.teks = d.contoh || ''; },
    clear(d, s) { s.values.teks = ''; },
    saring(d, s, k) { s.saring = k; },
    cek(d, s, i) { s.cek[i] = !s.cek[i]; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P9: cari kalimat utama → tentukan jenis paragraf menurut letaknya
// ---------------------------------------------------------------------
// Jenis paragraf ditentukan dari posisi kalimat utama (indeks) di antara n kalimat.
function paragrafJenis(utama, n) {
  const u = [...new Set(utama || [])].sort((a, b) => a - b);
  if (!u.length) return 'deskriptif';
  if (u.length === 2 && u[0] === 0 && u[1] === n - 1 && n > 2) return 'campuran';
  if (u.length !== 1) return '';
  if (u[0] === 0) return 'deduktif';
  if (u[0] === n - 1) return 'induktif';
  return 'ineratif';
}
const PG_JENIS = [['deduktif', 'Deduktif (awal)'], ['induktif', 'Induktif (akhir)'], ['ineratif', 'Ineratif (tengah)'], ['campuran', 'Campuran (awal + akhir)'], ['deskriptif', 'Deskriptif (tanpa kalimat utama)']];
const pgSt = (s, i) => s.st[i] || (s.st[i] = { sel: [], tidak: false, ok: false, nyerah: false, jenis: '', msg: null });
const LAB_PARAGRAF = {
  init: () => ({ c: 0, st: {} }),
  render(d, s, n) {
    const items = d.items || [], it = items[s.c]; if (!it) return '';
    const st = pgSt(s, s.c), kal = it.kal || [], benar = paragrafJenis(it.utama, kal.length);
    const selesai = st.ok && st.jenis === benar;
    const tabs = items.length > 1 ? `<div class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Pilih paragraf">${items.map((x, i) => { const t = s.st[i]; return labBtn(n, 'pick', i, `${t && t.ok && t.jenis === paragrafJenis(x.utama, (x.kal || []).length) ? '✓ ' : ''}${i + 1}`, i === s.c, 'min-w-[2.5rem]'); }).join('')}</div>` : '';
    const langkah = `<ol class="flex flex-wrap gap-1.5 mb-3 text-xs font-bold">${[['1. Klik kalimat utama', !st.ok], ['2. Tentukan jenisnya', st.ok && !selesai]].map(([l, on], i) => `<li class="px-2.5 py-1 rounded-full border ${on ? 'border-ink bg-indigo-100 text-ink' : (i === 0 ? st.ok : selesai) ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-500'}">${(i === 0 ? st.ok : selesai) ? '✓ ' : ''}${l}</li>`).join('')}</ol>`;
    const utama = new Set(it.utama || []);
    const chips = kal.map((k, i) => {
      const pilih = st.sel.includes(i), tampil = st.ok || st.nyerah;
      const cls = tampil ? (utama.has(i) ? 'bg-[#fff2a8] border-ink' : 'bg-white border-slate-200 text-slate-600') : pilih ? 'bg-indigo-100 border-ink ring-2 ring-ink' : 'bg-white border-slate-300 hover:border-ink';
      const tag = tampil ? `<span class="block text-[11px] font-bold uppercase tracking-wide ${utama.has(i) ? 'text-ink' : 'text-slate-400'}">${utama.has(i) ? 'Kalimat utama' : 'Kalimat penjelas'}</span>` : `<span class="block text-[11px] text-slate-400">Kalimat ${i + 1}</span>`;
      return `<button ${act(n, 'sel', i)} aria-pressed="${pilih}" ${st.ok ? 'disabled' : ''} class="block w-full text-left px-3 py-2 rounded-lg border-[1.5px] transition ${cls}">${tag}<span class="block text-sm sm:text-base">${esc(k)}</span></button>`;
    }).join('');
    const msg = st.msg ? `<p class="mt-3 text-sm font-bold ${st.msg.ok ? 'text-emerald-800' : 'text-amber-800'}" aria-live="polite">${rich(st.msg.text)}</p>` : '';
    const aksi = st.ok ? '' : `<div class="mt-3 flex flex-wrap gap-2">
        <button ${act(n, 'cek')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">Periksa pilihanku</button>
        ${labBtn(n, 'tidak', '', 'Tidak ada kalimat utama', st.tidak)}
        ${st.salah >= 2 && !st.nyerah ? labBtn(n, 'nyerah', '', 'Tunjukkan jawabannya', false) : ''}</div>`;
    const jenis = st.ok ? `<div class="mt-3 space-y-1.5">${labCap('Paragraf ini termasuk…')}<div class="flex flex-wrap gap-1.5">${PG_JENIS.map(([k, l]) => labBtn(n, 'jenis', k, l, st.jenis === k)).join('')}</div></div>` : '';
    const done = selesai ? `<div class="mt-3 rounded-xl border-[1.5px] border-ink bg-emerald-50 p-3 sm:p-4 space-y-1.5">
        <div class="font-display text-lg font-extrabold text-emerald-800">✓ Paragraf ${esc(benar)}</div>
        ${it.teknik ? `<p class="text-sm"><strong>Teknik pengembangannya:</strong> ${rich(it.teknik)}</p>` : ''}
        ${it.note ? `<p class="text-sm text-slate-700 rich">${rich(it.note)}</p>` : ''}</div>` : '';
    return `${tabs}${langkah}
      <p class="text-sm text-slate-700 mb-2">${st.ok ? 'Kalimat utama sudah ditemukan. Sekarang lihat <strong>letaknya</strong>.' : 'Klik kalimat yang memuat <strong>gagasan umum</strong> paragraf (boleh lebih dari satu). Kalimat lain hanya merinci, memberi contoh, atau alasan.'}</p>
      <div class="space-y-1.5 rounded-xl border border-slate-200 p-2 sm:p-3">${chips}</div>${msg}${aksi}${jenis}${done}
      ${it.src ? `<p class="mt-2 text-xs text-slate-500">${esc(it.src)}</p>` : ''}
      <div class="mt-3 flex flex-wrap gap-2"><button ${act(n, 'reset')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Ulang paragraf ini</button>
        ${s.c < items.length - 1 && selesai ? `<button ${act(n, 'pick', s.c + 1)} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">Paragraf berikutnya →</button>` : ''}</div>`;
  },
  on: {
    pick(d, s, i) { s.c = +i; },
    reset(d, s) { s.st[s.c] = null; },
    sel(d, s, i) {
      const st = pgSt(s, s.c); if (st.ok) return; i = +i;
      st.tidak = false; st.msg = null;
      st.sel = st.sel.includes(i) ? st.sel.filter(x => x !== i) : st.sel.concat(i);
    },
    tidak(d, s) { const st = pgSt(s, s.c); if (st.ok) return; st.tidak = !st.tidak; if (st.tidak) st.sel = []; st.msg = null; },
    cek(d, s) {
      const it = d.items[s.c], st = pgSt(s, s.c), u = [...(it.utama || [])].sort((a, b) => a - b), p = st.sel.slice().sort((a, b) => a - b);
      if (!p.length && !st.tidak) { st.msg = { ok: false, text: 'Klik dulu kalimat yang menurutmu kalimat utama, atau pilih “Tidak ada kalimat utama”.' }; return; }
      if (p.length === u.length && p.every((x, k) => x === u[k])) { st.ok = true; st.msg = { ok: true, text: it.why || (u.length ? '✓ Tepat. Kalimat itu membawahi kalimat lain.' : '✓ Tepat. Semua kalimat sama penting; tidak ada yang membawahi yang lain.') }; return; }
      st.salah = (st.salah || 0) + 1;
      const lebih = p.filter(x => !u.includes(x)), kurang = u.filter(x => !p.includes(x));
      st.msg = { ok: false, text: !u.length ? 'Belum tepat. Coba cek: apakah ada kalimat yang benar-benar merangkum semua kalimat lain? Jika semua kalimat sama-sama merinci (misalnya ciri-ciri benda), paragraf ini tidak punya kalimat utama.'
        : st.tidak ? 'Belum tepat. Ada kalimat yang merangkum isi paragraf. Cari kalimat yang paling umum.'
        : kurang.length && !lebih.length ? 'Sudah benar sebagian. Masih ada kalimat utama lain: perhatikan juga kalimat yang menyimpulkan (jadi, dengan demikian, tak dapat dipungkiri …).'
        : lebih.length && !kurang.length ? `Kalimat ${lebih.map(x => x + 1).join(', ')} masih merinci atau memberi contoh, jadi termasuk kalimat penjelas.`
        : 'Belum tepat. Tanyakan pada setiap kalimat: apakah kalimat lain menjelaskan kalimat ini? Kalimat utama yang “dijelaskan”, bukan yang “menjelaskan”.' };
    },
    nyerah(d, s) { const st = pgSt(s, s.c); st.nyerah = true; st.ok = true; st.sel = (d.items[s.c].utama || []).slice(); st.msg = { ok: true, text: 'Kalimat utama ditandai kuning. Baca lagi dan perhatikan mengapa kalimat itu lebih umum dari yang lain.' }; },
    jenis(d, s, k) {
      const it = d.items[s.c], st = pgSt(s, s.c), benar = paragrafJenis(it.utama, (it.kal || []).length);
      st.jenis = k;
      st.msg = k === benar ? null : { ok: false, text: { deduktif: 'Deduktif berarti kalimat utama di <strong>awal</strong> saja.', induktif: 'Induktif berarti kalimat utama di <strong>akhir</strong> saja (biasanya diawali jadi, dengan demikian, oleh karena itu).', ineratif: 'Ineratif berarti kalimat utama di <strong>tengah</strong>.', campuran: 'Campuran (variatif) berarti kalimat utama di <strong>awal dan akhir</strong>.', deskriptif: 'Deskriptif berarti <strong>tidak ada</strong> kalimat utama.' }[k] + ' Lihat lagi posisi kalimat yang ditandai kuning.' };
    }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P10: pemeriksa judul karya tulis ilmiah (huruf kapital EYD V, kata baku, bentuk terikat)
// ---------------------------------------------------------------------
function judulPerbaiki(d, teks) {
  const catat = [];
  let t = String(teks || '').replace(/\s+/g, ' ').trim();
  if (!t) return { kosong: true, hasil: '', catat };
  const tugas = new Set((d.kataTugas || []).map(x => x.toLowerCase()));
  const baku = d.tidakBaku || {}, asing = new Set((d.asing || []).map(x => x.toLowerCase()));
  const terikat = d.terikat || [];
  const huruf = t.replace(/[^A-Za-z]/g, '');
  const kapitalSemua = huruf.length > 3 && huruf === huruf.toUpperCase();
  if (/[.]$/.test(t)) { t = t.replace(/\.+$/, ''); catat.push({ jenis: 'titik', t: 'Judul tidak diakhiri tanda titik.' }); }
  if (/^["“].*["”]$/.test(t)) { t = t.slice(1, -1); catat.push({ jenis: 'kutip', t: 'Judul yang berdiri sendiri (sampul, kepala bab) tidak diapit tanda petik. Tanda petik dipakai jika judul disebut di dalam kalimat.' }); }
  // bentuk terikat: "non kolesterol" → "nonkolesterol", "swa sembada" → "swasembada"
  const reT = new RegExp(`\\b(${terikat.join('|')})[\\s-]+([A-Za-z]{3,})`, 'gi');
  t = t.replace(reT, (m, a, b) => {
    if (/^[A-Z]{2,}$/.test(b) || (/^[A-Z][a-z]/.test(b) && d.namaDiri && d.namaDiri.includes(b.toLowerCase()))) return m;
    const gabung = (kapitalSemua ? (a + b).toUpperCase() : a + b.toLowerCase());
    catat.push({ jenis: 'terikat', t: `“${m}” → “${gabung}”: bentuk terikat (${a.toLowerCase()}-) ditulis serangkai dengan kata yang mengikutinya.` });
    return gabung;
  });
  const kata = t.split(' ');
  const out = kata.map((w, i) => {
    const m = w.match(/^([("“']*)(.*?)([)"”',:;!?]*)$/); let [, pre, inti, post] = m;
    if (!inti) return w;
    const low = inti.toLowerCase();
    const bersih = low.replace(/\.$/, '');
    // kata tidak baku
    if (Object.prototype.hasOwnProperty.call(baku, bersih)) {
      const ganti = baku[bersih];
      catat.push({ jenis: 'baku', t: `“${inti}” tidak baku → “${ganti}”.` });
      inti = /^[A-Z]/.test(inti) ? ganti[0].toUpperCase() + ganti.slice(1) : ganti;
    }
    // singkatan badan usaha/lembaga: PT, CV, UD (tanpa titik, kapital semua)
    const sk = (d.singkatan || []).find(x => x.toLowerCase() === bersih);
    if (sk) { if (inti !== sk) catat.push({ jenis: 'singkatan', t: `“${inti}” → “${sk}”: singkatan nama badan/lembaga ditulis kapital semua tanpa titik.` }); return pre + sk + post; }
    if (/^[A-Z0-9]{2,}$/.test(inti) && !kapitalSemua) return pre + inti + post; // akronim/singkatan lain dibiarkan
    if (asing.has(bersih)) catat.push({ jenis: 'asing', t: `“${inti}” istilah asing: cetak miring di dokumen, atau pakai padanannya jika ada. Contoh:`, miring: inti });
    if (kapitalSemua) return pre + inti.toUpperCase() + post;
    let jadi;
    if (i > 0 && tugas.has(bersih)) jadi = inti.toLowerCase();
    else jadi = inti.split('-').map(p => p ? p[0].toUpperCase() + p.slice(1) : p).join('-');
    if (jadi !== inti) {
      if (i > 0 && tugas.has(bersih)) catat.push({ jenis: 'tugas', t: `“${inti}” → “${jadi}”: kata tugas (kata depan/kata hubung) ditulis huruf kecil jika tidak di awal judul.` });
      else if (inti.includes('-')) catat.push({ jenis: 'hubung', t: `“${inti}” → “${jadi}”: setiap unsur kata bertanda hubung di judul diawali kapital.` });
      else catat.push({ jenis: 'kapital', t: `“${inti}” → “${jadi}”: kata selain kata tugas diawali huruf kapital.` });
    }
    return pre + jadi + post;
  });
  const hasil = out.join(' ');
  if (kata.length > (d.maksKata || 15)) catat.push({ jenis: 'panjang', t: `Judul ${kata.length} kata. Judul karya tulis sebaiknya ringkas dan langsung menyebut variabel/objek utamanya.` });
  return { kosong: false, hasil, catat, kapitalSemua };
}
const LAB_JUDUL = {
  init: () => ({ values: { judul: '' } }),
  live(d, s) {
    const r = judulPerbaiki(d, s.values.judul);
    if (r.kosong) return '<p class="text-sm text-slate-600">Ketik judul, atau pilih salah satu contoh judul di atas.</p>';
    const aman = !r.catat.some(c => c.jenis !== 'asing' && c.jenis !== 'panjang');
    return `<div class="space-y-2">${labCap('Judul setelah dirapikan')}
        <p class="font-display text-lg sm:text-xl font-extrabold text-ink break-words">${esc(r.hasil)}</p>
        ${r.kapitalSemua ? '<p class="text-xs text-slate-500">Judul ditulis kapital semua: ini boleh (mis. di sampul), asalkan seluruh katanya kapital, termasuk kata tugas, dan tanpa titik.</p>' : ''}
        ${aman ? '<p class="text-sm font-bold text-emerald-800">✓ Huruf kapital, kata tugas, titik, bentuk terikat, dan kata baku sudah sesuai aturan yang bisa dicek otomatis.</p>' : ''}
        ${r.catat.length ? `<ul class="space-y-1.5">${r.catat.map(c => `<li class="rounded-lg border ${c.jenis === 'asing' || c.jenis === 'panjang' ? 'border-amber-200 bg-amber-50/60' : 'border-rose-200 bg-rose-50/60'} px-3 py-2 text-sm">${esc(c.t)}${c.miring ? ` <em>${esc(c.miring)}</em>` : ''}</li>`).join('')}</ul>` : ''}
      </div>`;
  },
  render(d, s, n) {
    return `<label class="block"><span class="text-xs font-bold uppercase tracking-wider text-slate-500">Judul</span>
        <input data-live="${n}" data-key="judul" type="text" lang="id" spellcheck="true" value="${esc(s.values.judul)}" placeholder="mis. Analisa Pengaruh Promosi Terhadap Penjualan pada Pt. Maju" class="mt-1 block w-full px-3 py-2.5 rounded-xl border-[1.5px] border-ink bg-white text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-300"></label>
      ${(d.contoh || []).length ? `<div class="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Contoh judul">${d.contoh.map((c, i) => labBtn(n, 'contoh', i, c.label, s.values.judul === c.t)).join('')}</div>` : ''}
      <div id="lab-live-${n}" class="mt-3 rounded-xl border-[1.5px] border-ink bg-white p-3 sm:p-4 min-w-0" aria-live="polite">${LAB_JUDUL.live(d, s)}</div>
      <p class="mt-2 text-xs text-slate-500">Yang dicek: huruf kapital tiap kata, kata tugas huruf kecil, titik di akhir, bentuk terikat (non-, swa-, pasca-, …), beberapa kata tidak baku, dan singkatan PT/CV. Pilihan kata dan kesesuaian dengan tema tetap harus dinilai sendiri.</p>`;
  },
  on: {
    contoh(d, s, i) { s.values.judul = (d.contoh[+i] || {}).t || ''; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P11: penyusun daftar pustaka, kutipan (bodynote), dan catatan kaki
// ---------------------------------------------------------------------
const PUS_GELAR_DEPAN = /^(prof|dr|drs|dra|ir|h|hj|kh|apt|ns)\.?$/i;
const PUS_GELAR = /^(?:[A-Z][a-z]{0,4}\.){2,3}$|^(?:ph\.?d|mba|mm|ma|msc|bsc|se|sh|st|mt|mpd|spd|mhum|skom|mkom|csa)\.?$/i;
function pustakaNama(raw) {
  // "Prof. Dr. H. Imam Suyitno, M.Pd." → { lengkap: "Imam Suyitno", balik: "Suyitno, Imam", belakang: "Suyitno", apa: "Suyitno, I." }
  let s = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!s) return null;
  const bagian = s.split(',').map(x => x.trim()).filter(x => /[\p{L}\d]/u.test(x));
  if (!bagian.length) return null;
  // Gelar belakang ditulis sesudah koma. Jika sesudah koma bukan gelar ("Rokhman, Fathur"), nama sudah dibalik: kembalikan dulu.
  const sesudah = bagian.slice(1).filter(x => !x.split(' ').every(w => PUS_GELAR.test(w)));
  s = sesudah.length ? `${sesudah.join(' ')} ${bagian[0]}` : bagian[0];
  let tok = s.split(' ').filter(w => /[\p{L}\d]/u.test(w));
  if (!tok.length) return null;
  while (tok.length > 1 && PUS_GELAR_DEPAN.test(tok[0])) tok.shift();
  while (tok.length > 1 && PUS_GELAR.test(tok[tok.length - 1])) tok.pop();
  const lengkap = tok.join(' ');
  if (tok.length === 1) return { lengkap, balik: lengkap, belakang: lengkap, apa: lengkap, tunggal: true };
  const belakang = tok[tok.length - 1], depan = tok.slice(0, -1);
  const ini = depan.map(w => (w.match(/[\p{L}\d]/u) || [w])[0].toUpperCase() + '.').join(' ');
  return { lengkap, balik: `${belakang}, ${depan.join(' ')}`, belakang, apa: `${belakang}, ${ini}`, tunggal: false };
}
const pusDaftar = (arr, sambung) => arr.length < 2 ? arr.join('') : arr.length === 2 ? `${arr[0]} ${sambung} ${arr[1]}` : `${arr.slice(0, -1).join(', ')}, ${sambung} ${arr[arr.length - 1]}`;
function pustakaSusun(v) {
  const orang = String(v.penulis || '').split(/\n|;/).map(pustakaNama).filter(Boolean);
  const jenis = v.jenis || 'buku';
  const th = String(v.tahun || '').trim() || 't.t.', jd = String(v.judul || '').trim(), kota = String(v.kota || '').trim(), pnb = String(v.penerbit || '').trim();
  const hlm = String(v.hlm || '').trim();
  const titik = s => s && !/[.?!]$/.test(s) ? s + '.' : s;
  const kurang = [];
  if (!orang.length) kurang.push('nama penulis');
  if (!jd) kurang.push('judul');
  if (jenis === 'buku' && (!kota || !pnb)) kurang.push('kota dan penerbit');
  if (jenis === 'jurnal' && !String(v.jurnal || '').trim()) kurang.push('nama jurnal');
  if (jenis === 'internet' && !String(v.url || '').trim()) kurang.push('alamat (URL)');
  // nama di daftar pustaka: semua penulis dibalik, dipisah "dan" (gaya modul)
  const namaDP = orang.length ? titik(pusDaftar(orang.map(o => o.balik), 'dan')) : '';
  const miring = s => `<em>${esc(s)}</em>`;
  let dp = '', apa = '';
  const namaAPA = orang.length ? (orang.length === 1 ? orang[0].apa : `${orang.slice(0, -1).map(o => o.apa).join(', ')}, & ${orang[orang.length - 1].apa}`) : '';
  if (jenis === 'buku') {
    dp = `${esc(namaDP)} ${esc(th)}. ${miring(titik(jd))} ${esc(kota)}: ${esc(pnb)}.`;
    apa = `${esc(titik(namaAPA))} (${esc(th)}). ${miring(titik(jd))} ${esc(pnb)}.`;
  } else if (jenis === 'jurnal') {
    const vol = String(v.vol || '').trim(), no = String(v.no || '').trim(), hl = String(v.hlmJurnal || '').trim(), jr = String(v.jurnal || '').trim();
    dp = `${esc(namaDP)} ${esc(th)}. ${esc(titik(jd))} ${miring(jr)}${vol ? `, Vol. ${esc(vol)}` : ''}${no ? `, No. ${esc(no)}` : ''}${hl ? `, hlm. ${esc(hl)}` : ''}.`;
    apa = `${esc(titik(namaAPA))} (${esc(th)}). ${esc(titik(jd))} ${miring(jr)}${vol ? `, ${miring(vol)}` : ''}${no ? `(${esc(no)})` : ''}${hl ? `, ${esc(hl)}` : ''}.`;
  } else {
    const url = String(v.url || '').trim(), akses = String(v.akses || '').trim();
    dp = `${esc(namaDP)} ${esc(th)}. ${miring(titik(jd))} Diakses dari ${esc(url)}${akses ? ` pada ${esc(akses)}` : ''}.`;
    apa = `${esc(titik(namaAPA))} (${esc(th)}). ${miring(titik(jd))} ${esc(url)}`;
  }
  // kutipan di dalam teks (bodynote): nama belakang saja
  const bel = orang.map(o => o.belakang);
  const namaKutip = bel.length > 2 ? `${bel[0]} dkk.` : pusDaftar(bel, 'dan');
  const ket = `${th}${hlm ? ': ' + hlm : ''}`;
  const asli = pustakaNama(v.asli);
  const awal = asli ? `${asli.belakang} (dalam ${namaKutip}, ${ket})` : `${namaKutip} (${ket})`;
  const bodynote = [
    { pola: 'Menurut …', t: `Menurut ${awal}, …` },
    { pola: 'Nama di awal kalimat', t: `${awal} menjelaskan bahwa …` },
    { pola: 'Di akhir kalimat', t: `… (${asli ? `${asli.belakang} dalam ` : ''}${namaKutip}, ${ket}).` }
  ];
  // catatan kaki: nama lengkap tidak dibalik
  const namaFN = pusDaftar(orang.map(o => o.lengkap), 'dan');
  const fn = jenis === 'internet'
    ? `${esc(namaFN)}, ${miring(jd)}, diakses dari ${esc(String(v.url || '').trim())}, ${esc(th)}${String(v.akses || '').trim() ? `, pada ${esc(String(v.akses).trim())}` : ''}.`
    : jenis === 'jurnal'
      ? `${esc(namaFN)}, “${esc(jd)}”, ${miring(String(v.jurnal || '').trim())}${String(v.vol || '').trim() ? `, Vol. ${esc(String(v.vol).trim())}` : ''} (${esc(th)})${hlm ? `, hlm. ${esc(hlm)}` : ''}.`
      : `${esc(namaFN)}, ${miring(jd)}, (${esc(kota)}: ${esc(pnb)}, ${esc(th)})${hlm ? `, hlm. ${esc(hlm)}` : ''}.`;
  return { orang, kurang, dp, apa, bodynote, fn, namaKutip, dkk: orang.length > 2 };
}
const PUS_JENIS = [['buku', 'Buku'], ['jurnal', 'Jurnal'], ['internet', 'Internet']];
const PUS_FIELDS = {
  buku: [['penulis', 'Penulis (satu per baris, gelar boleh ikut)', 'area'], ['tahun', 'Tahun terbit'], ['judul', 'Judul buku'], ['kota', 'Kota terbit'], ['penerbit', 'Penerbit']],
  jurnal: [['penulis', 'Penulis (satu per baris)', 'area'], ['tahun', 'Tahun'], ['judul', 'Judul artikel'], ['jurnal', 'Nama jurnal'], ['vol', 'Volume'], ['no', 'Nomor'], ['hlmJurnal', 'Halaman artikel (mis. 81–100)']],
  internet: [['penulis', 'Penulis (satu per baris)', 'area'], ['tahun', 'Tahun'], ['judul', 'Judul tulisan'], ['url', 'Alamat (URL)'], ['akses', 'Tanggal (dan jam) diakses']]
};
const LAB_PUSTAKA = {
  init: (d) => { const p = (d.presets || [])[0]; return { values: Object.assign({ jenis: 'buku', hlm: '', asli: '' }, p ? p.v : {}), preset: p ? 0 : -1 }; },
  live(d, s) {
    const r = pustakaSusun(s.values);
    const kotak = (judul, isi, note) => `<div class="rounded-xl border border-slate-200 p-3 space-y-1">${labCap(judul)}<div class="text-sm sm:text-base leading-relaxed break-words">${isi}</div>${note ? `<p class="text-xs text-slate-500">${note}</p>` : ''}</div>`;
    const langkah = r.orang.length ? `<ul class="text-xs sm:text-sm text-slate-700 space-y-0.5">${r.orang.map(o => `<li>${esc(o.lengkap)} → <strong>${esc(o.balik)}</strong>${o.tunggal ? ' (nama satu kata, tidak dibalik)' : ''}</li>`).join('')}</ul>` : '';
    return `${r.kurang.length ? `<p class="text-sm font-bold text-amber-800">Masih kosong: ${esc(r.kurang.join(', '))}.</p>` : ''}
      ${kotak('1. Balik nama penulis (gelar dibuang)', langkah || '<span class="text-slate-500">Isi nama penulis.</span>')}
      ${kotak('2. Daftar pustaka • gaya modul', r.dp, 'Urutan: nama (dibalik). tahun. judul (miring). kota: penerbit. Diurutkan menurut abjad nama belakang di halaman Daftar Pustaka.' + (r.dkk ? ' Semua penulis ditulis; contoh modul P10 memakai “dkk.”, sedangkan uraian modul dan P11 menulis semua nama.' : ''))}
      ${kotak('3. Kutipan dalam teks (bodynote)', `<ul class="space-y-1">${r.bodynote.map(b => `<li><span class="text-xs font-bold text-slate-500">${esc(b.pola)}:</span> ${esc(b.t)}</li>`).join('')}</ul>`, `Cukup nama belakang + tahun${s.values.hlm ? ' + halaman' : ' (+ halaman jika ada)'}.${r.dkk ? ' Lebih dari dua penulis: nama pertama + dkk.' : ''}${s.values.asli ? ' Sumber kedua: nama penulis asli, lalu “dalam” + sumber yang benar-benar dibaca.' : ''}`)}
      ${kotak('4. Catatan kaki (footnote)', `<sup>1</sup> ${r.fn}`, 'Nama lengkap tidak dibalik. Sumber yang sama persis dengan catatan tepat di atasnya cukup ditulis <em>Ibid.</em>')}
      ${kotak('➕ Gaya APA (dipakai Mendeley/Zotero/Word)', r.apa, 'Bentuk yang keluar otomatis dari manajer referensi. Pakai satu gaya saja dalam satu tulisan, sesuai pedoman dosen/lembaga.')}`;
  },
  render(d, s, n) {
    const j = s.values.jenis || 'buku';
    const field = ([k, l, t]) => `<label class="block min-w-0"><span class="text-xs font-bold text-slate-600">${esc(l)}</span>${t === 'area'
      ? `<textarea data-live="${n}" data-key="${k}" rows="2" class="mt-1 block w-full px-3 py-2 rounded-lg border-[1.5px] border-slate-300 focus:border-ink bg-white text-sm outline-none">${esc(s.values[k] || '')}</textarea>`
      : `<input data-live="${n}" data-key="${k}" type="text" value="${esc(s.values[k] || '')}" class="mt-1 block w-full px-3 py-2 rounded-lg border-[1.5px] border-slate-300 focus:border-ink bg-white text-sm outline-none">`}</label>`;
    return `${(d.presets || []).length ? `<div class="mb-3 space-y-1.5">${labCap(d.labelContoh || 'Contoh dari modul dan latihan')}<div class="flex flex-wrap gap-1.5">${d.presets.map((p, i) => labBtn(n, 'preset', i, p.label, s.preset === i)).join('')}${labBtn(n, 'kosong', '', 'Kosongkan', false)}</div></div>` : ''}
      <div class="flex flex-wrap gap-1.5 mb-3" role="group" aria-label="Jenis sumber">${PUS_JENIS.map(([k, l]) => labBtn(n, 'jenis', k, l, j === k)).join('')}</div>
      <div class="grid gap-2 sm:grid-cols-2">${PUS_FIELDS[j].map(field).join('')}${field(['hlm', 'Halaman yang dikutip (untuk kutipan)'])}${field(['asli', 'Penulis asli, jika mengutip dari sumber kedua'])}</div>
      <div id="lab-live-${n}" class="mt-3 space-y-2 min-w-0" aria-live="polite">${LAB_PUSTAKA.live(d, s)}</div>`;
  },
  on: {
    preset(d, s, i) { const p = d.presets[+i]; if (!p) return; s.values = Object.assign({ jenis: 'buku', hlm: '', asli: '' }, p.v); s.preset = +i; },
    kosong(d, s) { s.values = { jenis: s.values.jenis || 'buku', hlm: '', asli: '' }; s.preset = -1; },
    jenis(d, s, k) { s.values.jenis = k; s.preset = -1; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Inggris P10 & P13: tebak question word dari bagian kalimat yang ditanyakan
// ---------------------------------------------------------------------
const LAB_TANYA = {
  init: () => ({ c: 0, sel: null, ok: {}, msg: null, salah: 0 }),
  render(d, s, n) {
    const it = d.items[s.c] || d.items[0];
    const bisa = it.kal.map((x, i) => x.tanya ? i : -1).filter(i => i >= 0);
    const ok = i => s.ok[s.c + ':' + i], selesai = bisa.filter(ok).length;
    const cur = s.sel != null ? it.kal[s.sel] : null;
    const semua = d.items.reduce((a, x) => a + x.kal.filter(y => y.tanya).length, 0), sudah = Object.keys(s.ok).length;
    return `<div class="flex flex-wrap gap-1.5 mb-3" role="group" aria-label="Pilih kalimat">${d.items.map((x, i) => labBtn(n, 'item', i, `${esc(x.nama)}${x.kal.every((y, j) => !y.tanya || s.ok[i + ':' + j]) ? ' ✓' : ''}`, i === s.c)).join('')}</div>
      <div class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 sm:p-4">
        ${labCap('Klik bagian yang ingin ditanyakan')}
        <div class="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-base sm:text-lg font-bold text-ink">${it.kal.map((x, i) => x.tanya
          ? `<button ${act(n, 'pilih', i)} aria-pressed="${s.sel === i}" class="px-2.5 py-1.5 rounded-lg border-[1.5px] text-left ${s.sel === i ? 'border-ink bg-ink text-white' : ok(i) ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-dashed border-slate-400 bg-white text-ink hover:border-ink'}">${esc(x.t)}</button>`
          : `<span>${esc(x.t)}</span>`).join('')}</div>
        ${it.arti ? `<p class="mt-2 text-xs sm:text-sm text-slate-600">${it.arti}</p>` : ''}
      </div>
      <div class="mt-3" aria-live="polite">${!cur ? `<p class="text-sm text-slate-600">Jawabannya sudah ada di kalimat. Pilih satu bagian bergaris putus-putus, lalu tentukan kata tanya yang menanyakannya.</p>` : ok(s.sel) ? `
        <div class="rounded-xl border border-emerald-400 bg-emerald-50 p-3 sm:p-4 space-y-1.5">
          <p class="font-display text-xl sm:text-2xl font-extrabold text-ink break-words"><span class="stabilo">${esc(cur.tanya)}</span>${esc(cur.q.slice(cur.tanya.length))}</p>
          <p class="text-sm text-emerald-900">→ ${esc(cur.jawab || cur.t)}</p>
          <p class="text-sm text-slate-700">${cur.why}</p>
          <button ${act(n, 'say')} class="mt-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 hover:border-ink text-slate-700">🔊 Dengarkan</button>
        </div>` : `
        <p class="text-sm font-bold text-slate-800 mb-2">Kata tanya untuk “${esc(cur.t)}”?</p>
        <div class="flex flex-wrap gap-1.5">${it.kata.map(w => labBtn(n, 'kata', w, esc(w), false)).join('')}</div>
        ${s.msg ? `<p class="mt-2 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">${s.msg}</p>` : ''}
        ${s.salah >= 2 ? `<button ${act(n, 'buka')} class="mt-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700">Tunjukkan jawabannya</button>` : ''}`}</div>
      <p class="mt-3 text-xs text-slate-500">Kalimat ini: ${selesai} dari ${bisa.length} bagian. Seluruhnya: ${sudah} dari ${semua}.</p>`;
  },
  on: {
    item(d, s, i) { s.c = +i; s.sel = null; s.msg = null; s.salah = 0; },
    pilih(d, s, i) { s.sel = +i; s.msg = null; s.salah = 0; },
    kata(d, s, w) {
      const x = d.items[s.c].kal[s.sel]; if (!x) return;
      if (w === x.tanya) { s.ok[s.c + ':' + s.sel] = true; s.msg = null; return; }
      s.salah++; s.msg = `<strong>${esc(w)}</strong> menanyakan ${(d.arti || {})[w] || 'hal lain'}. ${(x.salah || {})[w] || `“${esc(x.t)}” bukan itu.`}`;
    },
    buka(d, s) { s.ok[s.c + ':' + s.sel] = true; s.msg = null; },
    say(d, s) { const x = d.items[s.c].kal[s.sel]; if (x) labSpeak(x.q); return false; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Inggris P11: comparative & superlative dari data nyata di tabel
// ---------------------------------------------------------------------
const EN_BANDING = { good: ['better', 'best'], bad: ['worse', 'worst'], far: ['further', 'furthest'] };
function enBanding(a) {
  if (EN_BANDING[a]) return { c: EN_BANDING[a][0], s: EN_BANDING[a][1], why: `<em>${a}</em> tidak beraturan: <strong>${a} → ${EN_BANDING[a][0]} → the ${EN_BANDING[a][1]}</strong>. Hafalkan.` };
  const suku = (a.replace(/e$/, '').replace(/([^aeiou])y$/, '$1i').match(/[aeiou]+/g) || ['']).length;
  if (/[^aeiou]y$/.test(a) && suku <= 2) return { c: a.slice(0, -1) + 'ier', s: a.slice(0, -1) + 'iest', why: `<em>${a}</em> berakhiran -y: y → <strong>-ier / -iest</strong>.` };
  if (suku > 1) return { c: 'more ' + a, s: 'most ' + a, lebih: true, why: `<em>${a}</em> ${suku === 2 ? 'dua suku kata (bukan akhiran -y)' : 'tiga suku kata atau lebih'} → <strong>more / the most</strong>, kata sifatnya tidak berubah.` };
  if (/e$/.test(a)) return { c: a + 'r', s: a + 'st', why: `<em>${a}</em> sudah berakhiran -e → cukup tambah <strong>-r / -st</strong>.` };
  if (EN_CVC.test(a)) return { c: a + a.slice(-1) + 'er', s: a + a.slice(-1) + 'est', why: `<em>${a}</em> satu suku kata berpola konsonan + vokal + konsonan → huruf akhir <strong>digandakan</strong>, lalu -er / -est.` };
  return { c: a + 'er', s: a + 'est', why: `<em>${a}</em> satu suku kata → tambah <strong>-er / -est</strong>.` };
}
const LAB_BANDING = {
  init: () => ({ a: 0, x: 0, y: 1 }),
  hitung(d, s) {
    const f = d.sifat[s.a], v = i => d.barang[i].v[f.k] * f.arah;
    const [menang, kalah] = v(s.x) >= v(s.y) ? [s.x, s.y] : [s.y, s.x];
    const juara = d.barang.reduce((b, _, i) => v(i) > v(b) ? i : b, 0), r = enBanding(f.adj);
    const nm = i => d.barang[i].nama, cap = t => t.charAt(0).toUpperCase() + t.slice(1), ekor = f.ekor ? ' ' + f.ekor : '';
    return { r, f, menang, kalah, juara, seri: v(s.x) === v(s.y),
      banding: v(s.x) === v(s.y) ? `${cap(nm(s.x))} is as ${f.adj}${ekor} as ${nm(s.y)}.` : `${cap(nm(menang))} is ${r.c}${ekor} than ${nm(kalah)}.`,
      super: `${cap(nm(juara))} is the ${r.s}${f.ekor ? ' car' + ekor : ''} of the three.` };
  },
  render(d, s, n) {
    const h = LAB_BANDING.hitung(d, s), { r, f } = h;
    const tebal = (t, w) => esc(t).replace(esc(w), `<span class="stabilo">${esc(w)}</span>`);
    const row = (label, html) => `<div class="flex flex-wrap items-center gap-2"><span class="w-full sm:w-24 text-xs font-bold uppercase tracking-wider text-slate-500">${label}</span>${html}</div>`;
    return `<div class="space-y-2.5">
        ${row('Adjective', d.sifat.map((x, i) => labBtn(n, 'a', i, esc(x.adj + (x.ekor ? ' ' + x.ekor : '')), i === s.a)).join(''))}
        ${row('Barang 1', d.barang.map((x, i) => labBtn(n, 'x', i, esc(x.nama), i === s.x)).join(''))}
        ${row('Barang 2', d.barang.map((x, i) => labBtn(n, 'y', i, esc(x.nama), i === s.y)).join(''))}
      </div>
      <div class="mt-4 overflow-x-auto rounded-xl border border-slate-200"><table class="w-full text-left text-xs sm:text-sm">
        <thead><tr class="bg-slate-800 text-white"><th class="p-2.5 font-bold">Mobil</th>${d.kolom.map(c => `<th class="p-2.5 font-bold whitespace-nowrap">${c.k === f.k ? '▶ ' : ''}${esc(c.t)}</th>`).join('')}</tr></thead>
        <tbody class="divide-y divide-slate-200">${d.barang.map((b, i) => `<tr class="${i === s.x || i === s.y ? '' : 'opacity-60'}"><td class="p-2.5 font-bold whitespace-nowrap">${esc(b.nama)}</td>${d.kolom.map(c => `<td class="p-2.5 whitespace-nowrap">${c.k === f.k ? `<span class="stabilo font-bold">${esc(b.t[c.k])}</span>` : esc(b.t[c.k])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" aria-live="polite">
        <div class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 sm:p-4 space-y-3">
          <div>${labCap('Dua barang: comparative')}<p class="mt-1 font-display text-xl sm:text-2xl font-extrabold text-ink break-words">${tebal(h.banding, h.seri ? `as ${f.adj}` : r.c)}</p></div>
          <div>${labCap('Ketiganya: superlative')}<p class="mt-1 font-display text-xl sm:text-2xl font-extrabold text-ink break-words">${tebal(h.super, 'the ' + r.s)}</p></div>
          <button ${act(n, 'say')} class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 hover:border-ink text-slate-700">🔊 Dengarkan</button>
        </div>
        <div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1.5 text-sm text-slate-700">${labCap('Kenapa begini?')}<p>${r.why}</p>
          <p>${h.seri ? 'Nilainya sama, jadi tidak ada yang lebih: pakai <strong>as … as</strong> (➕ tambahan).' : 'Membandingkan dua barang memakai <strong>than</strong> (daripada).'}</p><p>Yang “paling” selalu memakai <strong>the</strong>.</p>
          <p class="text-slate-500">Salah: <s>${esc(r.lebih ? f.adj.replace(/e$/, '') + 'er' : 'more ' + r.c)}</s>. Pilih salah satu, -er atau more.</p></div>
      </div>
      ${d.catatan ? `<p class="mt-3 text-xs text-slate-500">${d.catatan}</p>` : ''}`;
  },
  on: {
    a(d, s, i) { s.a = +i; },
    x(d, s, i) { if (+i === s.y) s.y = s.x; s.x = +i; },
    y(d, s, i) { if (+i === s.x) s.x = s.y; s.y = +i; },
    say(d, s) { const h = LAB_BANDING.hitung(d, s); labSpeak(h.banding + ' ' + h.super); return false; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Inggris P9 & P13: cara membaca tahun, tanggal, dan angka besar
// ---------------------------------------------------------------------
const EN_SAT = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const EN_PUL = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
const EN_BLN = 'January February March April May June July August September October November December'.split(' ');
const EN_ORD = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
const en99 = x => x < 20 ? EN_SAT[x] : EN_PUL[Math.floor(x / 10)] + (x % 10 ? '-' + EN_SAT[x % 10] : '');
const en999 = x => x < 100 ? en99(x) : EN_SAT[Math.floor(x / 100)] + ' hundred' + (x % 100 ? ' and ' + en99(x % 100) : '');
function enAngka(x) { // bilangan bulat 0 … 999 triliun
  if (x < 1000) return en999(x);
  const g = []; let i = 0; const NM = ['', ' thousand', ' million', ' billion', ' trillion'];
  for (let y = x; y > 0; y = Math.floor(y / 1000), i++) { const r = y % 1000; if (r) g.unshift({ r, i }); }
  return g.map((o, j) => (j && o.i === 0 && o.r < 100 ? 'and ' : '') + en999(o.r) + NM[o.i]).join(' ');
}
const enOrd = x => en99(x).replace(/[a-z]+$/, w => EN_ORD[w] || (/y$/.test(w) ? w.slice(0, -1) + 'ieth' : w + 'th'));
function enTahun(y) {
  if (y % 1000 === 0) return enAngka(y);
  const a = Math.floor(y / 100), b = y % 100;
  if (y > 2000 && y < 2010) return 'two thousand and ' + en99(b);
  if (y < 1000) return enAngka(y);
  return en99(a) + ' ' + (b === 0 ? 'hundred' : b < 10 ? 'oh ' + en99(b) : en99(b));
}
const EN_BACA = {
  tahun: {
    label: 'Tahun', ph: 'mis. 1985',
    baca(t) {
      if (!/^\d{3,4}$/.test(t)) return { galat: 'Ketik tahun 3–4 angka, misalnya <strong>1985</strong>.' };
      const y = +t; if (y < 100 || y > 2099) return { galat: 'Coba tahun antara 100 dan 2099.' };
      const abad = Math.ceil(y / 100), des = Math.floor(y / 10) * 10, p = en99(Math.floor(y / 100)), d2 = des % 100;
      const out = [{ k: 'Tahun', tulis: 'in ' + y, w: 'in ' + enTahun(y) }];
      if (d2 >= 20 && y >= 1000) out.push({ k: 'Dekade', tulis: `in the ${des}s`, w: `in the ${p} ${EN_PUL[d2 / 10].replace(/y$/, 'ies')}` });
      out.push({ k: 'Abad', tulis: `in the ${abad}${abad % 10 === 1 && abad !== 11 ? 'st' : abad % 10 === 2 && abad !== 12 ? 'nd' : abad % 10 === 3 && abad !== 13 ? 'rd' : 'th'} century`, w: `in the ${enOrd(abad)} century` });
      const why = [y < 1000 || (y >= 2000 && y < 2010) ? (y < 1000 ? 'Tahun tiga angka dibaca seperti bilangan biasa.' : 'Tahun 2000–2009 dibaca sebagai bilangan: <em>two thousand (and …)</em>.') : `Dipecah dua-dua: <strong>${String(y).slice(0, 2)} | ${String(y).slice(2)}</strong>.` + (y % 100 > 0 && y % 100 < 10 ? ' Angka 0 di tengah dibaca <em>oh</em>.' : '')];
      why.push(y % 100 ? `Abad = angka di depan dua digit terakhir ditambah satu: ${Math.floor(y / 100)} + 1 = ${abad}.` : `Tahun kelipatan 100 tidak ditambah satu: ${y} masih termasuk abad ke-${abad}.`);
      why.push('Tahun, dekade, dan abad semuanya memakai <strong>in</strong>.');
      return { out, why };
    }
  },
  tanggal: {
    label: 'Tanggal', ph: 'mis. 7/5/1943 (hari/bulan/tahun)',
    baca(t) {
      const m = t.match(/^(\d{1,2})\s*[\/.\-]\s*(\d{1,2})(?:\s*[\/.\-]\s*(\d{4}))?$/);
      if (!m) return { galat: 'Ketik hari/bulan/tahun, misalnya <strong>7/5/1943</strong>.' };
      const d = +m[1], b = +m[2], y = m[3] ? +m[3] : null;
      if (b < 1 || b > 12 || d < 1 || d > new Date(y || 2024, b, 0).getDate()) return { galat: `Tanggal ${esc(t)} tidak ada. Urutannya hari/bulan/tahun.` };
      if (y != null && (y < 1000 || y > 2099)) return { galat: 'Coba tahun antara 1000 dan 2099.' };
      const o = enOrd(d), suf = o.slice(-2), th = y ? ', ' + enTahun(y) : '', B = EN_BLN[b - 1];
      return { out: [{ k: 'Cara 1', tulis: `${d}${suf} ${B}${y ? ' ' + y : ''}`, w: `the ${o} of ${B}${th}` }, { k: 'Cara 2', tulis: `${B} ${d}${suf}${y ? ', ' + y : ''}`, w: `${B} the ${o}${th}` }],
        why: ['Tanggal memakai bilangan <strong>urut</strong> (first, second, third, fourth …), bukan <em>one, two, three</em>.', '<em>the</em> dan <em>of</em> <strong>diucapkan</strong> walaupun tidak ditulis.', `Untuk hari tertentu pakai <strong>on</strong>: <em>on the ${o} of ${B}</em>. Tanpa tanggal pakai <strong>in</strong>: <em>in ${B}</em>.`] };
    }
  },
  angka: {
    label: 'Angka dan satuan', ph: 'mis. 5,000,000 atau 50 kph',
    baca(t) {
      const m = t.match(/^([\d.,]+)\s*(kph|kg|km|cm|m|%|°c|c)?$/i);
      if (!m) return { galat: 'Ketik angka, boleh dengan satuan kph, kg, km, m, cm, %, atau °C.' };
      let a = m[1]; const why = [];
      if (/^\d{1,3}(\.\d{3}){2,}$/.test(a)) { a = a.replace(/\./g, ','); why.push(`Di Inggris pemisah ribuan memakai <strong>koma</strong>: ditulis ${a}.`); }
      if (!/^(\d{1,3}(,\d{3})+|\d+)(\.\d+)?$/.test(a)) return { galat: 'Koma hanya untuk pemisah ribuan (5,000) dan titik untuk desimal (5.5).' };
      const [bulat, des] = a.replace(/,/g, '').split('.'), x = +bulat;
      if (bulat.length > 15) return { galat: 'Angkanya terlalu besar. Coba sampai ratusan triliun.' };
      const w = enAngka(x) + (des ? ' point ' + des.split('').map(c => EN_SAT[+c]).join(' ') : ''), satu = x === 1 && !des;
      const S = { kph: ['kilometres per hour', 'kilometre per hour'], kg: ['kilos', 'kilo'], km: ['kilometres', 'kilometre'], cm: ['centimetres', 'centimetre'], m: ['metres', 'metre'], '%': ['per cent', 'per cent'], '°c': ['degrees Celsius', 'degree Celsius'], c: ['degrees Celsius', 'degree Celsius'] }[(m[2] || '').toLowerCase()];
      const tampil = bulat.replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (des ? '.' + des : '') + (m[2] ? (m[2] === '%' ? '%' : ' ' + m[2].replace(/^c$/i, '°C')) : '');
      if (des) why.push('Titik desimal dibaca <strong>point</strong>, lalu angka di belakangnya disebut satu per satu.');
      if (x >= 100) why.push('<em>hundred, thousand, million, billion</em> <strong>tanpa -s</strong> kalau didahului angka: <em>five million</em>, bukan <em>five millions</em>.');
      if (/ and /.test(w)) why.push('Bahasa Inggris British memakai <strong>and</strong> sebelum puluhan/satuan: <em>five hundred and five</em>.');
      if (x >= 1e9) why.push('<strong>billion</strong> = 1.000.000.000 (miliar), bukan triliun.');
      if (S) why.push(`Satuan dibaca lengkap: <strong>${S[0]}</strong>.`);
      if (!why.length) why.push('Angka 21–99 ditulis dengan tanda hubung: <em>twenty-one</em>, <em>ninety-nine</em>.');
      return { out: [{ k: 'Dibaca', tulis: tampil, w: w + (S ? ' ' + S[satu ? 1 : 0] : '') }], why };
    }
  }
};
const LAB_ANGKA = {
  init: d => ({ mode: d.mode[0], values: { teks: (d.contoh[d.mode[0]] || [])[0] || '' } }),
  live(d, s) {
    const t = String(s.values.teks || '').trim(), r = EN_BACA[s.mode].baca(t);
    if (r.galat) return `<p class="text-sm text-slate-600">${r.galat}</p>`;
    return `<div class="space-y-3">${r.out.map(o => `<div>${labCap(o.k)}<p class="mt-0.5 text-sm font-bold text-slate-700">${esc(o.tulis)}</p><p class="font-display text-xl sm:text-2xl font-extrabold text-ink break-words"><span class="stabilo">${esc(o.w)}</span></p></div>`).join('')}
      <ul class="space-y-1 text-sm text-slate-700 border-t border-slate-200 pt-3">${r.why.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  },
  render(d, s, n) {
    const M = EN_BACA[s.mode];
    return `${d.mode.length > 1 ? `<div class="flex flex-wrap gap-1.5 mb-3" role="group" aria-label="Pilih jenis">${d.mode.map(m => labBtn(n, 'mode', m, EN_BACA[m].label, m === s.mode)).join('')}</div>` : ''}
      <label class="block"><span class="text-xs font-bold uppercase tracking-wider text-slate-500">${M.label}</span>
        <input data-live="${n}" data-key="teks" type="text" inputmode="${s.mode === 'tahun' ? 'numeric' : 'text'}" autocomplete="off" value="${esc(s.values.teks)}" placeholder="${M.ph}" class="mt-1 block w-full max-w-sm px-3 py-2.5 rounded-xl border-[1.5px] border-ink bg-white text-base font-bold outline-none focus:ring-2 focus:ring-indigo-300"></label>
      <div class="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Contoh">${(d.contoh[s.mode] || []).map(c => labBtn(n, 'isi', c, esc(c), s.values.teks === c)).join('')}</div>
      <div id="lab-live-${n}" class="mt-3 rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 sm:p-4 min-w-0" aria-live="polite">${LAB_ANGKA.live(d, s)}</div>
      <button ${act(n, 'say')} class="mt-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 hover:border-ink text-slate-700">🔊 Dengarkan</button>`;
  },
  on: {
    mode(d, s, m) { s.mode = m; s.values.teks = (d.contoh[m] || [])[0] || ''; },
    isi(d, s, t) { s.values.teks = t; },
    say(d, s) { const r = EN_BACA[s.mode].baca(String(s.values.teks || '').trim()); if (!r.galat) labSpeak(r.out.map(o => o.w).join('. '), 'en-GB'); return false; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P12: susun kalimat acak menjadi paragraf argumentasi, sisihkan kalimat sumbang
// ---------------------------------------------------------------------
// Urutan tampil: tetap untuk setiap soal (tidak berubah saat digambar ulang) dan tidak pernah sama dengan jawabannya.
function susunAcak(it, seed) {
  const n = (it.kal || []).length + (it.sumbang ? 1 : 0), a = Array.from({ length: n }, (_, i) => i);
  let x = (seed + 1) * 7919;
  for (let i = n - 1; i > 0; i--) { x = (x * 1103515245 + 12345) % 2147483648; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (a[0] === 0) a.push(a.shift());
  return a;
}
const susunSt = (s, i) => s.st[i] || (s.st[i] = { urut: [], ok: false, cek: false, salah: 0, nyerah: false, msg: null });
const LAB_SUSUN = {
  init: () => ({ c: 0, st: {} }),
  render(d, s, n) {
    const items = d.items || [], it = items[s.c]; if (!it) return '';
    const st = susunSt(s, s.c), K = it.kal || [], teks = i => (i < K.length ? K[i].t : it.sumbang.t);
    const tabs = `<div class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Pilih paragraf">${items.map((x, i) => labBtn(n, 'pick', i, `${s.st[i] && s.st[i].ok ? '✓ ' : ''}${esc(x.nama)}`, i === s.c)).join('')}</div>`;
    if (st.ok) return `${tabs}<p class="text-sm text-slate-700 mb-2">${esc(it.topik)}</p>
      <ol class="space-y-2">${K.map((k, i) => `<li class="rounded-xl border border-emerald-300 bg-emerald-50/60 p-3"><span class="inline-block px-2 py-0.5 rounded-md bg-ink text-white text-[11px] font-bold">${i + 1}. ${esc(k.p)}</span><p class="mt-1 text-sm sm:text-base font-semibold text-slate-900">${esc(k.t)}</p><p class="mt-1 text-xs sm:text-sm text-slate-700 rich">${rich(k.w)}</p></li>`).join('')}</ol>
      ${it.sumbang ? `<div class="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3"><span class="text-[11px] font-bold uppercase tracking-wide text-amber-900">Kalimat sumbang</span><p class="mt-1 text-sm font-semibold text-slate-900">${esc(it.sumbang.t)}</p><p class="mt-1 text-xs sm:text-sm text-slate-700 rich">${rich(it.sumbang.w)}</p></div>` : ''}
      <p class="mt-3 text-sm font-bold text-emerald-800" aria-live="polite">${st.nyerah ? 'Ini urutannya. Baca peran setiap kalimat, lalu coba lagi.' : '✓ Paragraf tersusun. Perhatikan peran setiap kalimat.'}</p>
      <div class="mt-3 flex flex-wrap gap-2"><button ${act(n, 'reset')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Ulang paragraf ini</button>
        ${s.c < items.length - 1 ? `<button ${act(n, 'pick', s.c + 1)} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">Paragraf berikutnya →</button>` : ''}</div>`;
    const sisa = susunAcak(it, s.c).filter(i => !st.urut.includes(i));
    return `${tabs}<p class="text-sm text-slate-700 mb-2">${esc(it.topik)} • ${K.length} kalimat dipakai, 1 disisihkan</p>
      <div class="grid gap-3 lg:grid-cols-2">
        <div class="min-w-0">${labCap('Kalimat acak • klik untuk memasukkan')}
          <div class="mt-1.5 space-y-1.5">${sisa.map(i => `<button ${act(n, 'ambil', i)} class="block w-full text-left px-3 py-2 rounded-lg border-[1.5px] border-slate-300 bg-white hover:border-ink text-sm sm:text-base transition">${esc(teks(i))}</button>`).join('') || '<p class="text-sm text-slate-500">Semua kalimat sudah dipakai.</p>'}</div></div>
        <div class="min-w-0">${labCap('Paragrafmu • klik untuk mengeluarkan')}
          <ol class="mt-1.5 space-y-1.5 rounded-xl border-[1.5px] border-ink bg-slate-50 p-2 min-h-[6rem]">${st.urut.map((i, k) => { const b = st.cek ? i === k : null; return `<li><button ${act(n, 'lepas', i)} class="block w-full text-left px-3 py-2 rounded-lg border-[1.5px] text-sm sm:text-base transition ${b === null ? 'border-slate-300 bg-white hover:border-ink' : b ? 'border-emerald-400 bg-emerald-50' : 'border-amber-400 bg-amber-50'}"><span class="font-bold">${k + 1}.${b === null ? '' : b ? ' ✓' : ' ✗'}</span> ${esc(teks(i))}</button></li>`; }).join('') || '<li class="p-2 text-sm text-slate-500">Belum ada kalimat. Mulai dari pernyataan yang paling umum.</li>'}</ol></div>
      </div>
      ${st.msg ? `<p class="mt-3 text-sm font-bold text-amber-800" aria-live="polite">${rich(st.msg)}</p>` : ''}
      <div class="mt-3 flex flex-wrap gap-2"><button ${act(n, 'cek')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">Periksa urutan</button>
        ${labBtn(n, 'reset', '', 'Kosongkan', false)}${st.salah >= 2 ? labBtn(n, 'nyerah', '', 'Tunjukkan urutannya', false) : ''}</div>`;
  },
  on: {
    pick(d, s, i) { s.c = +i; },
    reset(d, s) { s.st[s.c] = null; },
    ambil(d, s, i) { const st = susunSt(s, s.c); i = +i; if (st.ok || st.urut.includes(i)) return; st.urut.push(i); st.cek = false; st.msg = null; },
    lepas(d, s, i) { const st = susunSt(s, s.c); if (st.ok) return; st.urut = st.urut.filter(x => x !== +i); st.cek = false; st.msg = null; },
    cek(d, s) {
      const it = d.items[s.c], st = susunSt(s, s.c), K = it.kal, u = st.urut;
      if (st.ok) return;
      if (u.length === K.length && u.every((x, i) => x === i)) { st.ok = true; st.msg = null; return; }
      if (!u.length) { st.msg = 'Klik dulu kalimat di daftar acak.'; return; }
      st.cek = true; st.salah++;
      if (u.includes(K.length)) st.msg = `Ada kalimat sumbang yang ikut masuk. Cari kalimat yang tidak menjelaskan <em>${K[0].p.toLowerCase()}</em> paragraf ini.`;
      else if (u.length < K.length && u.every((x, i) => x === i)) st.msg = `Sejauh ini urutannya benar. Masih kurang ${K.length - u.length} kalimat.`;
      else { const i = u.findIndex((x, k) => x !== k); st.msg = i === 0 ? 'Kalimat pertama belum tepat. Pilih kalimat yang bisa berdiri sendiri, tanpa kata rujukan seperti “itu”, “tersebut”, atau “artinya”.' : `Urutan benar sampai nomor ${i}. Untuk nomor ${i + 1}, cari kalimat yang menyambung langsung kalimat sebelumnya: perhatikan kata rujukan atau penghubungnya.`; }
    },
    nyerah(d, s) { const st = susunSt(s, s.c); st.ok = true; st.nyerah = true; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P13: temukan bagian bermasalah di sebuah kalimat, lalu pilih revisinya
// ---------------------------------------------------------------------
const revSt = (s, i) => s.st[i] || (s.st[i] = { kena: {}, bukan: {}, pilih: -1, msg: null });
const revTemu = (it, st) => it.bag.every((b, i) => !b.x || st.kena[i]);
const revOk = (it, st) => revTemu(it, st) && st.pilih >= 0 && !!it.opsi[st.pilih].ok;
const LAB_REVISI = {
  init: () => ({ c: 0, st: {} }),
  render(d, s, n) {
    const items = d.items || [], it = items[s.c]; if (!it) return '';
    const st = revSt(s, s.c), temu = revTemu(it, st), ok = revOk(it, st);
    const total = it.bag.filter(b => b.x).length, dapat = it.bag.filter((b, i) => b.x && st.kena[i]).length;
    const tabs = `<div class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Pilih kalimat">${items.map((x, i) => labBtn(n, 'pick', i, `${s.st[i] && revOk(x, s.st[i]) ? '✓ ' : ''}${i + 1}`, i === s.c, 'min-w-[2.5rem]')).join('')}</div>`;
    const langkah = `<ol class="flex flex-wrap gap-1.5 mb-3 text-xs font-bold">${[[`1. Temukan masalahnya (${dapat}/${total})`, !temu, temu], ['2. Pilih revisinya', temu && !ok, ok]].map(([l, on, done]) => `<li class="px-2.5 py-1 rounded-full border ${on ? 'border-ink bg-indigo-100 text-ink' : done ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-500'}">${done ? '✓ ' : ''}${l}</li>`).join('')}</ol>`;
    const chips = it.bag.map((b, i) => `<button ${act(n, 'sel', i)} aria-pressed="${!!st.kena[i]}" ${temu ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg border-[1.5px] text-left text-sm sm:text-base transition ${st.kena[i] ? 'border-rose-400 bg-rose-50 text-rose-900 font-semibold' : st.bukan[i] ? 'border-slate-200 bg-slate-100 text-slate-500' : 'border-slate-300 bg-white hover:border-ink'}">${esc(b.t)}</button>`).join('');
    const alasan = it.bag.map((b, i) => (b.x && st.kena[i] ? `<li class="text-sm text-slate-700"><strong class="text-rose-800">${esc(b.t.replace(/[,.]$/, ''))}</strong>: <span class="rich">${rich(b.w)}</span></li>` : '')).join('');
    // urutan pilihan digeser per soal supaya jawabannya tidak selalu di atas
    const urut = it.opsi.map((_, i) => (i + s.c + 1) % it.opsi.length);
    const opsi = temu ? `<div class="mt-3 space-y-1.5">${labCap('Revisi yang paling tepat')}${urut.map(i => { const o = it.opsi[i], on = st.pilih === i; return `<button ${act(n, 'opsi', i)} aria-pressed="${on}" ${ok ? 'disabled' : ''} class="block w-full text-left px-3 py-2 rounded-lg border-[1.5px] text-sm sm:text-base transition ${on ? (o.ok ? 'border-emerald-400 bg-emerald-50' : 'border-amber-400 bg-amber-50') : 'border-slate-300 bg-white hover:border-ink'}">${on ? (o.ok ? '✓ ' : '✗ ') : ''}${esc(o.t)}${on ? `<span class="block mt-1 text-xs sm:text-sm text-slate-700 rich">${rich(o.w)}</span>` : ''}</button>`; }).join('')}</div>` : '';
    return `${tabs}${langkah}
      <p class="text-xs font-bold text-slate-500 mb-1.5">${esc(it.src)} • lapisan: ${esc(it.lapis)}</p>
      <div class="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 p-2 sm:p-3">${chips}</div>
      ${st.msg ? `<p class="mt-2 text-sm font-bold text-amber-800" aria-live="polite">${rich(st.msg)}</p>` : ''}
      ${alasan ? `<ul class="mt-2 space-y-1" aria-live="polite">${alasan}</ul>` : ''}${opsi}
      ${ok && it.note ? `<div class="mt-3 rounded-xl border-[1.5px] border-ink bg-emerald-50 p-3 text-sm text-slate-800 rich">${rich(it.note)}</div>` : ''}
      <div class="mt-3 flex flex-wrap gap-2"><button ${act(n, 'reset')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Ulang kalimat ini</button>
        ${temu ? '' : labBtn(n, 'tunjuk', '', 'Tunjukkan masalahnya', false)}
        ${ok && s.c < items.length - 1 ? `<button ${act(n, 'pick', s.c + 1)} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">Kalimat berikutnya →</button>` : ''}</div>`;
  },
  on: {
    pick(d, s, i) { s.c = +i; },
    reset(d, s) { s.st[s.c] = null; },
    sel(d, s, i) {
      const it = d.items[s.c], st = revSt(s, s.c); i = +i; if (revTemu(it, st)) return;
      if (it.bag[i].x) { st.kena[i] = true; st.msg = null; }
      else { st.bukan[i] = true; st.msg = 'Bagian itu sudah baik. Cari yang lain: huruf kapital, kata hubung, subjek yang hilang, atau kata yang berlebihan.'; }
    },
    tunjuk(d, s) { const it = d.items[s.c], st = revSt(s, s.c); it.bag.forEach((b, i) => { if (b.x) st.kena[i] = true; }); st.msg = null; },
    opsi(d, s, i) { const it = d.items[s.c], st = revSt(s, s.c); if (revTemu(it, st) && !revOk(it, st)) st.pilih = +i; }
  }
};

// ---------------------------------------------------------------------
//  Bahasa Indonesia P14: cocokkan sitasi nama-tahun di teks dengan daftar pustaka
// ---------------------------------------------------------------------
const ST_TAHUN = '(?:19|20)\\d{2}[a-z]?';
const ST_BULAN = /^(januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember|tahun|edisi|sejak|pada|hingga|sampai|antara|sekitar|gambar|tabel)$/i;
const ST_UMUM = new Set(['menurut', 'pendapat', 'penelitian', 'studi', 'hasil', 'buku', 'artikel', 'teori', 'dalam', 'dan', 'lihat', 'sedangkan', 'sementara', 'namun', 'selain', 'itu', 'jurnal', 'temuan', 'kajian', 'oleh', 'karena']);
const stNorm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// Jarak ejaan sederhana untuk menemukan salah ketik nama (Khatimah / Khotimah)
function stBeda(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  return p[b.length];
}
function sitasiPustaka(teks) {
  const baris = String(teks || '').replace(/\r/g, '').split('\n').map(x => x.trim()).filter(x => x && !/^(daftar\s+(pustaka|rujukan|referensi)|referensi)\s*:?$/i.test(x));
  const reT = new RegExp(`\\b${ST_TAHUN}\\b`), gab = [];
  for (const b of baris) {
    const mulai = /^[A-ZÀ-Þ][^\s,.]*(?:\s[^\s,.]+){0,3},\s+[A-ZÀ-Þ]/.test(b), last = gab[gab.length - 1];
    // Hasil salin dari PDF sering terpotong di tengah entri: sambungkan ke baris sebelumnya
    if (last != null && (/^[a-zà-ÿ(&]/.test(b) || (!mulai && (!reT.test(b) || !reT.test(last))))) gab[gab.length - 1] = last + ' ' + b;
    else gab.push(b);
  }
  return gab.map((t, i) => {
    const m = t.match(new RegExp(`\\(?\\b(${ST_TAHUN})\\b`)), kepala = (m ? t.slice(0, m.index) : t.slice(0, 80)).replace(/[\s.,(]+$/, '');
    const koma = kepala.indexOf(','), nama = koma > 0 ? kepala.slice(0, koma).trim() : kepala;
    const depan = koma > 0 ? (stNorm(kepala.slice(koma + 1)).split(' ').filter(w => w.length > 2 && w !== 'dan' && w !== 'dkk')) : [];
    return { i, t, tahun: m ? m[1] : '', nama, kunci: stNorm(nama), depan, balik: koma > 0, gaya: m ? (/^\(/.test(m[0]) ? 'apa' : 'modul') : '', kepala };
  });
}
function sitasiTeks(teks) {
  const out = [], par = String(teks || '').replace(/\r/g, '').split('\n').map(x => x.trim()).filter(Boolean);
  const tambah = (p, nama, tahun, asli) => { nama = nama.trim(); if (nama) out.push({ p, nama, tahun, asli }); };
  par.forEach((t, p) => {
    // a) (Nama, tahun), (Nama dan Nama, tahun: halaman), (A, tahun; B, tahun)
    const reK = /\(([^()]*)\)/g; let m;
    while ((m = reK.exec(t))) {
      let bawa = '';
      m[1].split(';').forEach(b => {
        const x = b.trim().match(new RegExp(`^(.*?)[\\s,:]*\\b(${ST_TAHUN})\\b(.*)$`)); if (!x) return;
        let nama = x[1].replace(/^(lihat|bandingkan|misalnya|dikutip\s+dari)\s+/i, '');
        const d = nama.match(/\bdalam\s+(.+)$/i); if (d) nama = d[1];
        if (!nama.trim()) { if (bawa) tambah(p, bawa, x[2], b.trim()); return; }
        if (!/^[A-ZÀ-Þ]/.test(nama.trim()) || nama.trim().split(/\s+/).every(w => ST_BULAN.test(w.replace(/[^A-Za-z]/g, '')))) return;
        if (nama.trim().split(/\s+/).length > 12) return;
        bawa = nama; tambah(p, nama, x[2], b.trim());
        (x[3].match(new RegExp(`,\\s*(${ST_TAHUN})\\b`, 'g')) || []).forEach(y => tambah(p, nama, y.replace(/[,\s]/g, ''), b.trim()));
      });
    }
    // b) Nama (tahun), Nama dkk. (tahun: halaman)
    // Hanya 160 karakter sebelum "(tahun)" yang dibaca, supaya teks panjang tetap cepat diperiksa
    const reY = new RegExp(`\\((${ST_TAHUN})(?:\\s*[:,][^()]*)?\\)`, 'g'), reN = /(?:(?:[A-ZÀ-Þ][\wÀ-ÿ'’.-]*|dan|&|dkk\.?|et\s+al\.?),?\s+)+$/;
    while ((m = reY.exec(t))) {
      const awal = t.slice(Math.max(0, m.index - 160), m.index).match(reN); if (!awal) continue;
      const nama = awal[0].trim().split(/\s+/);
      while (nama.length && (ST_UMUM.has(stNorm(nama[0])) || /^[,&]$/.test(nama[0]))) nama.shift();
      if (nama.length && !nama.every(w => ST_BULAN.test(w.replace(/[^A-Za-z]/g, '')) || !/^[A-ZÀ-Þ]/.test(w))) tambah(p, nama.join(' '), m[1], nama.join(' ') + ' (' + m[1] + ')');
    }
  });
  return { par, sitasi: out };
}
function sitasiPeriksa(teks, pustaka) {
  let isi = String(teks || ''), pus = String(pustaka || '');
  if (!pus.trim()) { const m = isi.match(/^[ \t]*(daftar\s+(pustaka|rujukan|referensi)|referensi)\s*:?[ \t]*$/im); if (m) { pus = isi.slice(m.index); isi = isi.slice(0, m.index); } }
  const E = sitasiPustaka(pus), { par, sitasi: S } = sitasiTeks(isi), temuan = [];
  const add = (level, judul, saran, kutip) => temuan.push({ level, judul, saran, kutip: kutip || '' });
  const kata = c => stNorm(c.nama).split(' ');
  const memuat = (c, e) => { const w = ' ' + stNorm(c.nama) + ' '; return !!e.kunci && (w.includes(' ' + e.kunci + ' ') || (!e.balik && e.kunci.split(' ').length > 1 && e.kunci.split(' ').map(x => x[0]).join('') === stNorm(c.nama))); };
  // Penulis pertama harus sama; kalau yang cocok hanya penulis kedua, itu sumber lain
  const pas = c => E.filter(e => e.tahun && e.tahun === c.tahun && memuat(c, e));
  const dipakai = new Set(), pasang = [];
  const lihat = new Set();
  S.forEach(c => {
    const k = stNorm(c.nama) + c.tahun, calon = pas(c);
    const e = calon.sort((a, b) => kata(c).indexOf(a.kunci.split(' ')[0]) - kata(c).indexOf(b.kunci.split(' ')[0]))[0];
    if (e) { dipakai.add(e.i); c.e = e.i; }
    if (lihat.has(k)) return; lihat.add(k); pasang.push({ c, e: e || null });
    if (e) {
      if (e.depan.some(w => kata(c).includes(w)) && !/\bdan\b|&|,/.test(c.nama)) add('perbaiki', `Sitasi memakai nama lengkap: “${c.nama}”`, `Di dalam teks cukup nama belakang: ${e.nama} (${c.tahun}).`, c.asli);
      return;
    }
    const bedaTahun = E.find(x => x.tahun && memuat(c, x)), mirip = E.find(x => x.tahun === c.tahun && x.kunci.length > 3 && kata(c).some(w => w.length > 3 && stBeda(w, x.kunci) <= 2));
    if (!E.length) return;
    if (bedaTahun) { dipakai.add(bedaTahun.i); add('perbaiki', `Tahun berbeda untuk ${bedaTahun.nama}`, `Di teks tertulis ${c.tahun}, di daftar pustaka ${bedaTahun.tahun}. Buka sumbernya dan samakan. (Jika memang dua sumber berbeda, tambahkan yang ${c.tahun} ke daftar pustaka.)`, c.asli); }
    else if (mirip) { dipakai.add(mirip.i); add('perbaiki', `Ejaan nama berbeda: “${c.nama}” dan “${mirip.nama}”`, 'Tulis nama persis seperti di sumbernya, sama di teks dan di daftar pustaka.', c.asli); }
    else add('perbaiki', `“${c.nama}, ${c.tahun}” tidak ada di daftar pustaka`, 'Tambahkan data lengkap sumbernya. Jika bukan sitasi (misalnya nama peristiwa dan tahunnya), abaikan.', c.asli);
  });
  if (S.length || par.length) E.forEach(e => { if (!dipakai.has(e.i)) add('perbaiki', `“${e.nama}” tidak pernah dikutip`, 'Ada di daftar pustaka, tetapi sitasinya tidak ditemukan di teks. Kutip di tempat yang memakainya, atau hapus dari daftar pustaka.', e.t.slice(0, 110) + (e.t.length > 110 ? '…' : '')); });
  E.forEach(e => {
    const pendek = e.t.slice(0, 110) + (e.t.length > 110 ? '…' : '');
    if (!e.tahun) add('perbaiki', `Tahun tidak ditemukan: “${e.nama.slice(0, 40)}”`, 'Setiap entri daftar pustaka memuat tahun terbit sesudah nama.', pendek);
    if (/\b(Prof|Dr|Drs|Ir|S\.Pd|M\.Pd|M\.Hum|S\.Kom|M\.Kom|M\.Si|Ph\.D)\b\.?/.test(e.kepala)) add('perbaiki', `Gelar ikut ditulis: “${e.kepala.slice(0, 50)}”`, 'Gelar dibuang di daftar pustaka.', pendek);
    else if (e.tahun && !e.balik && e.kunci.split(' ').length === 2) add('cek', `Nama belum dibalik? “${e.nama}”`, 'Nama orang ditulis nama belakang dulu, lalu koma. Abaikan jika ini nama lembaga.', pendek);
    if (/https?:|www\./i.test(e.t) && !/doi\.org/i.test(e.t) && !/\b(diakses|diambil|retrieved)\b/i.test(e.t)) add('cek', `Sumber internet tanpa tanggal akses: “${e.nama}”`, 'Gaya modul menulis “Diakses dari … pada (tanggal)”.', pendek);
  });
  for (let i = 1; i < E.length; i++) if (E[i - 1].kunci && E[i].kunci && E[i - 1].kunci.localeCompare(E[i].kunci, 'id') > 0) { add('perbaiki', 'Daftar pustaka belum urut abjad', `“${E[i].nama}” seharusnya sebelum “${E[i - 1].nama}”. Urutkan menurut nama belakang.`); break; }
  const gaya = new Set(E.map(e => e.gaya).filter(Boolean));
  if (gaya.size > 1) add('perbaiki', 'Dua gaya penulisan tercampur', 'Sebagian entri menulis tahun dalam kurung (gaya APA), sebagian tanpa kurung (gaya modul). Pilih satu gaya untuk semua entri.');
  const semua = par.join('\n');
  if (/\bet\s+al\b/i.test(semua) && /\bdkk\b/i.test(semua)) add('perbaiki', '“et al.” dan “dkk.” dipakai bersamaan', 'Pilih satu: “dkk.” (gaya modul) atau “et al.” (gaya APA).');
  let m; const reM = new RegExp(`\\bmenurut\\s+([A-ZÀ-Þ][^().;]{0,60}?(?:dkk\\.|al\\.)?)\\s*\\((${ST_TAHUN})[^)]*\\)\\s*,?\\s+(menjelaskan|menyatakan|mengatakan|mengemukakan|berpendapat|menyebutkan|bahwa)\\b`, 'gi');
  while ((m = reM.exec(semua))) add('perbaiki', `“Menurut … ${m[3]}”`, m[3].toLowerCase() === 'bahwa' ? 'Sesudah “Menurut X (tahun),” langsung tulis isi pendapatnya, tanpa “bahwa”.' : `Pilih satu pola: “Menurut ${m[1].trim()} (${m[2]}), …” atau “${m[1].trim()} (${m[2]}) ${m[3].toLowerCase()} bahwa …”.`, m[0]);
  const perPar = par.map((t, p) => S.filter(c => c.p === p).length);
  if (S.length && par.length > 2) perPar.forEach((j, p) => { if (!j && p > 0 && p < par.length - 1 && ptKata(par[p]).length > 14) add('cek', `Paragraf ${p + 1} tanpa sitasi`, 'Boleh saja jika isinya pemikiran sendiri. Jika ada data, definisi, atau pendapat orang lain, tambahkan sumbernya.', par[p].slice(0, 110) + (par[p].length > 110 ? '…' : '')); });
  return { kosong: !par.length && !E.length, E, S, pasang, temuan, perPar };
}
const LAB_SITASI = {
  init: () => ({ values: { teks: '', pustaka: '' } }),
  live(d, s) {
    const r = sitasiPeriksa(s.values.teks, s.values.pustaka);
    if (r.kosong) return '<p class="text-sm text-slate-600">Tempel esai dan daftar pustakamu, atau pilih salah satu contoh di atas.</p>';
    const pb = r.temuan.filter(t => t.level === 'perbaiki').length, ck = r.temuan.length - pb;
    const catat = !r.S.length ? '<p class="text-sm font-bold text-amber-800">Belum ada sitasi berpola nama + tahun, misalnya (Halik, 2015) atau Halik (2015).</p>' : !r.E.length ? '<p class="text-sm font-bold text-amber-800">Daftar pustaka masih kosong. Tempel di kotak kedua supaya bisa dicocokkan.</p>' : '';
    const MAX = 40, kartu = r.temuan.slice().sort((a, b) => (a.level === b.level ? 0 : a.level === 'perbaiki' ? -1 : 1)).slice(0, MAX).map(t => `<li class="rounded-xl border ${t.level === 'perbaiki' ? 'border-rose-200 bg-rose-50/60' : 'border-amber-200 bg-amber-50/60'} p-3">
        <span class="text-[11px] font-bold ${t.level === 'perbaiki' ? 'text-rose-700' : 'text-amber-800'}">${t.level === 'perbaiki' ? 'Perlu diperbaiki' : 'Perlu dicek'}</span>
        <p class="mt-0.5 text-sm font-bold text-slate-900 break-words">${esc(t.judul)}</p>${t.kutip ? `<p class="mt-1 text-sm text-slate-700 break-words">${esc(t.kutip)}</p>` : ''}<p class="mt-1 text-xs sm:text-sm text-slate-700">${esc(t.saran)}</p></li>`).join('');
    return `<div class="flex flex-wrap gap-2 text-xs sm:text-sm">
        <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">${r.S.length} sitasi • ${r.E.length} entri daftar pustaka</span>
        <span class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-900 font-bold">${pb} perlu diperbaiki</span>
        <span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold">${ck} perlu dicek</span></div>
      ${catat}
      ${r.pasang.length && r.E.length ? `<div>${labCap('Pasangan yang ditemukan')}<ul class="mt-1.5 space-y-1">${r.pasang.slice(0, MAX).map(x => `<li class="text-sm break-words ${x.e ? 'text-slate-800' : 'text-rose-800'}"><strong>${x.e ? '✓' : '✗'} ${esc(x.c.nama)}, ${esc(x.c.tahun)}</strong> → ${x.e ? esc(x.e.t.slice(0, 70)) + (x.e.t.length > 70 ? '…' : '') : 'tidak ada pasangan yang sama persis'}</li>`).join('')}</ul></div>` : ''}
      ${r.perPar.length ? `<p class="text-xs text-slate-600">Sitasi per paragraf: ${r.perPar.map((j, i) => `P${i + 1} = ${j}`).join(' • ')}</p>` : ''}
      ${kartu ? `<ul class="space-y-2">${kartu}</ul>` : r.S.length && r.E.length ? '<p class="text-sm font-bold text-emerald-800">✓ Semua sitasi punya pasangan dan semua entri dikutip. Sekarang cek apakah isi kutipannya sesuai dengan sumber.</p>' : ''}`;
  },
  render(d, s, n) {
    const kotak = (k, l, rows, ph) => `<label class="block min-w-0"><span class="text-xs font-bold uppercase tracking-wider text-slate-500">${l}</span>
        <textarea data-live="${n}" data-key="${k}" rows="${rows}" lang="id" placeholder="${ph}" class="mt-1 block w-full px-3 py-2.5 rounded-xl border-[1.5px] border-ink bg-white text-sm leading-relaxed outline-none focus:ring-2 focus:ring-indigo-300">${esc(s.values[k])}</textarea></label>`;
    return `<div class="mb-3 flex flex-wrap gap-2">${(d.contoh || []).map((c, i) => labBtn(n, 'contoh', i, esc(c.label), false)).join('')}${labBtn(n, 'clear', '', 'Kosongkan', false)}</div>
      <div class="grid gap-3 lg:grid-cols-2">${kotak('teks', 'Isi esai', 9, 'Satu paragraf per baris.')}${kotak('pustaka', 'Daftar pustaka', 9, 'Satu sumber per baris.')}</div>
      <div id="lab-live-${n}" class="mt-3 rounded-xl border-[1.5px] border-ink bg-white p-3 sm:p-4 space-y-3 min-w-0" aria-live="polite">${LAB_SITASI.live(d, s)}</div>`;
  },
  on: {
    contoh(d, s, i) { const c = d.contoh[+i]; s.values.teks = c.teks; s.values.pustaka = c.pustaka; },
    clear(d, s) { s.values.teks = ''; s.values.pustaka = ''; }
  }
};

// ---------------------------------------------------------------------
//  AIK P15: hafalan ayat (tutup kata, sambung potongan, susun potongan)
//  Teks ayat ada di sumber/ayat_aik_p15.js. Urutan pilihan dibuat dari nomor soal (bukan acak) supaya bisa dites.
// ---------------------------------------------------------------------
const HAF_MODE = { baca: 'Dengar dan tajwid', tutup: 'Tutup kata', sambung: 'Sambung potongan', susun: 'Susun potongan' };
const HAF_LEVEL = ['Lihat semua', 'Tutup sebagian', 'Tutup separuh', 'Kata awal saja', 'Tutup semua'];
const hafSemua = d => d.ayat.flatMap((a, ai) => a.potong.map((p, pi) => Object.assign({ no: a.no, ai, pi, dari: a.potong.length }, p)));
const hafAr = p => p.kata.join(' ');
const hafTutup = (lv, wi) => lv === 4 || (lv === 3 && wi > 0) || (lv === 2 && wi % 2 === 1) || (lv === 1 && wi % 4 === 2);
function hafAcak(arr, seed) { // acak tetap: seed sama → urutan sama
  const a = arr.slice(); let x = seed * 7919 + 17;
  for (let i = a.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) % 2147483648; const j = Math.floor(x / 65536) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Pilihan untuk "sambung": lanjutan yang benar + 3 pengecoh. Potongan yang kata awalnya sama didahulukan karena itu yang sering tertukar.
function hafPilihan(d, q, putaran) {
  const S = hafSemua(d), benar = q + 1, awal = i => S[i].kata[0];
  const lain = hafAcak(S.map((_, i) => i).filter(i => i !== q && i !== benar), q + putaran * 31);
  const mirip = lain.filter(i => awal(i) === awal(benar));
  return hafAcak([benar, ...mirip, ...lain.filter(i => !mirip.includes(i))].slice(0, 4), q * 3 + putaran + 1);
}
function hafUrutan(d, ai, putaran) { // urutan awal "susun", tidak boleh kebetulan sudah benar
  const asli = d.ayat[ai].potong.map((_, i) => i);
  for (let k = 0; ; k++) { const a = hafAcak(asli, ai + 5 + putaran * 13 + k * 101); if (a.some((v, i) => v !== i)) return a; }
}
const hafTeks = (html, cls = '') => `<span class="ayat-ar block ${cls}" dir="rtl" lang="ar">${html}</span>`;
// Suara murattal: satu pemutar untuk seluruh halaman. Berkas per ayat dari CDN Islamic Network, cadangannya EveryAyah.
const HAF_QARI = [
  { nama: 'as-Sudais', id: 'ar.abdurrahmaansudais', ea: 'Abdurrahmaan_As-Sudais_64kbps' },
  { nama: 'al-Mu‘aiqly', id: 'ar.mahermuaiqly', ea: 'Maher_AlMuaiqly_64kbps' }
];
const HAF_PUTAR = { el: null, n: 0, s: null };
// Nomor ayat dihitung dari awal mushaf: 7 ayat al-Fatihah + nomor ayat al-Baqarah
// Huruf Arab di tengah kalimat Latin diisolasi supaya urutannya tidak terbalik.
const hafCampur = t => esc(t).replace(/[\u0600-\u06FF]+/g, '<bdi class="ar" lang="ar">$&</bdi>');
const hafUrl = (q, no, cadangan) => cadangan ? `https://everyayah.com/data/${HAF_QARI[q].ea}/002${no}.mp3` : `https://cdn.islamic.network/quran/audio/64/${HAF_QARI[q].id}/${7 + no}.mp3`;
function hafStop(status) {
  const P = HAF_PUTAR; if (P.el) { P.el.onended = P.el.onerror = P.el.onplaying = P.el.ontimeupdate = null; P.el.pause(); P.el = null; }
  const n = P.n, s = P.s; P.s = null;
  if (s && s.suara) { s.suara = status ? Object.assign(s.suara, { st: status }) : null; if (BLOCKS[n] && BLOCKS[n].state === s) refreshBlock(n); }
}
function hafMain(d, s, n, cadangan) {
  const P = HAF_PUTAR, u = s.suara, el = P.el || (P.el = new Audio());
  P.n = n; P.s = s; el.src = hafUrl(s.qari, u.antre[u.i], cadangan); el.defaultPlaybackRate = el.playbackRate = s.cepat;
  const gambar = () => { if (BLOCKS[n] && BLOCKS[n].state === s) refreshBlock(n); };
  el.onplaying = () => { if (u.st !== 'main') { u.st = 'main'; gambar(); } };
  el.onerror = () => { if (!cadangan) hafMain(d, s, n, true); else hafStop('galat'); };
  el.ontimeupdate = () => { if (!(BLOCKS[n] && BLOCKS[n].state === s && document.getElementById('blk-' + n))) hafStop(); }; // pindah halaman: berhenti
  el.onended = () => { if (++u.ke < s.ulang) { hafMain(d, s, n, cadangan); gambar(); } else if (++u.i < u.antre.length) { u.ke = 0; hafMain(d, s, n); gambar(); } else hafStop(); };
  const p = el.play(); if (p) p.catch(e => { if (e && e.name === 'NotAllowedError') { u.st = 'jeda'; gambar(); } });
}
// Kelas warna tiap kelompok hukum. Kelompoknya juga ditulis di penjelasan, jadi tidak hanya mengandalkan warna.
const HAF_WARNA = { nun: 'bg-emerald-100 border-emerald-600', mim: 'bg-sky-100 border-sky-600', mad: 'bg-rose-100 border-rose-500', qalqalah: 'bg-violet-100 border-violet-600', lam: 'bg-amber-100 border-amber-600', huruf: 'bg-slate-100 border-slate-500' };
const hafAyatKe = (d, s) => s.a === d.ayat.length ? d.ayat.map(a => a.no) : [d.ayat[s.a].no];
const LAB_HAFALAN = {
  init: d => ({ m: d.mode[0], a: 0, lv: 0, latin: true, arti: true, buka: {}, q: 0, putaran: 0, salah: {}, jadi: false, skor: 0, usai: false, ambil: [], keliru: null, luput: 0, qari: 0, cepat: 1, ulang: 1, suara: null, hukum: null }),
  render(d, s, n) {
    const tab = d.mode.length > 1 ? `<div class="flex flex-wrap gap-1.5 mb-3" role="group" aria-label="Pilih latihan">${d.mode.map(m => labBtn(n, 'mode', m, HAF_MODE[m], m === s.m)).join('')}</div>` : '';
    return tab + LAB_HAFALAN[s.m](d, s, n);
  },
  pilihAyat: (d, s, n, semua) => `<div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih ayat">${d.ayat.map((a, i) => labBtn(n, 'ayat', i, 'Ayat ' + a.no, i === s.a)).join('')}${semua ? labBtn(n, 'ayat', d.ayat.length, 'Semuanya', s.a === d.ayat.length) : ''}</div>`,
  suara(d, s, n) {
    const u = s.suara, jalan = u && (u.st === 'main' || u.st === 'muat'), nos = hafAyatKe(d, s);
    return `<div class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <button ${act(n, 'putar')} class="px-4 py-2.5 rounded-xl text-sm font-bold bg-ink text-white">${jalan ? '⏸ Jeda' : u && u.st === 'jeda' ? '▶ Lanjutkan' : `▶ Putar ${nos.length > 1 ? 'ketiga ayat' : 'ayat ' + nos[0]}`}</button>
          ${u && u.st !== 'galat' ? `<button ${act(n, 'henti')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-white border border-slate-300 text-slate-700 hover:border-ink">⏹ Berhenti</button>` : ''}
          <span class="text-sm text-slate-700" aria-live="polite">${!u ? '' : u.st === 'galat' ? '' : `${u.st === 'muat' ? 'Memuat' : u.st === 'jeda' ? 'Dijeda di' : 'Memutar'} ayat ${u.antre[u.i]}${s.ulang > 1 ? `, putaran ${u.ke + 1} dari ${s.ulang}` : ''}`}</span>
        </div>
        ${u && u.st === 'galat' ? `<p role="alert" class="text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">Suara gagal dimuat. Pemutar ini butuh internet. Kalau sudah tersambung tetapi tetap gagal, dengarkan di <a class="underline font-bold" href="https://quran.com/2/284-286" target="_blank" rel="noopener">Quran.com</a>.</p>` : ''}
        <div class="grid gap-3 sm:grid-cols-3">
          <div>${labCap('Suara')}<div class="mt-1 flex flex-wrap gap-1.5" role="group" aria-label="Suara">${HAF_QARI.map((q, i) => labBtn(n, 'qari', i, q.nama, i === s.qari)).join('')}</div></div>
          <div>${labCap('Kecepatan')}<div class="mt-1 flex flex-wrap gap-1.5" role="group" aria-label="Kecepatan">${[[1, 'Biasa'], [0.75, 'Pelan']].map(([v, l]) => labBtn(n, 'cepat', v, l, v === s.cepat)).join('')}</div></div>
          <div>${labCap('Ulangi tiap ayat')}<div class="mt-1 flex flex-wrap gap-1.5" role="group" aria-label="Ulangi tiap ayat">${[1, 3, 5].map(v => labBtn(n, 'ulangi', v, v + '×', v === s.ulang)).join('')}</div></div>
        </div>
        <p class="text-xs text-slate-600">Murattal Syekh Abdurrahman as-Sudais dan Syekh Maher al-Mu‘aiqly, imam Masjidil Haram, Makkah. Rekaman: Islamic Network dan EveryAyah.</p>
      </div>`;
  },
  baca(d, s, n) {
    const J = d.tajwid, P = hafSemua(d).filter(p => s.a === d.ayat.length || p.ai === s.a);
    const baris = p => {
      const T = J.TANDA[p.no][p.pi], id = i => `${p.no}:${p.pi}:${i}`, buka = T.findIndex((_, i) => s.hukum === id(i));
      let html = '';
      for (let i = 0; i < p.kata.length; i++) {
        const t = T.findIndex(x => x.k[0] === i);
        if (t < 0) { html += `<span>${esc(p.kata[i])}</span>`; continue; }
        const x = T[t], on = t === buka;
        html += `<button ${act(n, 'hukum', id(t))} aria-expanded="${on}" class="rounded-md px-1 border-b-[3px] ${HAF_WARNA[J.HUKUM[x.h[0]].grup]} ${on ? 'ring-2 ring-ink' : 'hover:ring-1 hover:ring-ink'}">${esc(p.kata.slice(x.k[0], x.k[1] + 1).join(' '))}</button>`;
        i = x.k[1];
      }
      const x = T[buka];
      return `<li class="rounded-xl border border-slate-200 bg-white p-3">
        <div class="text-xs font-bold text-slate-500">${s.a === d.ayat.length ? `Ayat ${p.no}, potongan` : 'Potongan'} ${p.pi + 1}</div>
        <div class="ayat-ar flex flex-wrap gap-x-1.5 gap-y-1" dir="rtl" lang="ar">${html}</div>
        <p class="mt-1 text-sm sm:text-base italic text-slate-700">${esc(p.latin)}</p>
        <p class="mt-1 text-sm text-slate-600">${esc(p.arti)}</p>
        ${x ? `<div class="mt-2 rounded-lg border border-slate-300 bg-slate-50 p-3 space-y-2" aria-live="polite">
          <p class="text-sm text-slate-800">Dibaca <strong class="stabilo">${esc(x.bunyi)}</strong>. ${hafCampur(x.ket)}</p>
          <ul class="space-y-1.5">${x.h.map(h => `<li class="text-sm text-slate-700"><span class="inline-block px-1.5 rounded border-b-[3px] font-bold text-slate-900 ${HAF_WARNA[J.HUKUM[h].grup]}">${esc(J.HUKUM[h].nama)}</span> ${hafCampur(J.HUKUM[h].cara)}</li>`).join('')}</ul></div>` : ''}
      </li>`;
    };
    return `<div class="space-y-3">${LAB_HAFALAN.pilihAyat(d, s, n, true)}${LAB_HAFALAN.suara(d, s, n)}
      <div class="flex flex-wrap gap-1.5 text-xs font-bold text-slate-900">${Object.entries(J.GRUP).map(([g, l]) => `<span class="px-2 py-0.5 rounded border-b-[3px] ${HAF_WARNA[g]}">${esc(l)}</span>`).join('')}</div>
      <p class="text-sm text-slate-600">Klik bagian yang berwarna untuk melihat hukum tajwid dan cara membacanya. Dalam tulisan Latin penjelasan, <strong>ñ</strong> berarti nun yang disamarkan (ikhfa).</p>
      <ol class="space-y-2">${P.map(baris).join('')}</ol></div>`;
  },
  tutup(d, s, n) {
    const P = hafSemua(d).map((p, k) => Object.assign(p, { k })).filter(p => s.a === d.ayat.length || p.ai === s.a);
    const total = P.reduce((t, p) => t + p.kata.filter((_, i) => hafTutup(s.lv, i)).length, 0);
    const intip = P.reduce((t, p) => t + p.kata.filter((_, i) => hafTutup(s.lv, i) && s.buka[p.k + ':' + i]).length, 0);
    const baris = p => `<li class="rounded-xl border border-slate-200 bg-white p-3">
        <div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-500"><span>${s.a === d.ayat.length ? `Ayat ${p.no}, ` : ''}${s.a === d.ayat.length ? 'potongan' : 'Potongan'} ${p.pi + 1}</span></div>
        <div class="ayat-ar flex flex-wrap gap-x-1.5" dir="rtl" lang="ar">${p.kata.map((w, i) => hafTutup(s.lv, i) && !s.buka[p.k + ':' + i]
          ? `<button ${act(n, 'buka', p.k + ':' + i)} aria-label="Buka kata ke-${i + 1}" lang="id" class="haf-tutup rounded-md border-[1.5px] border-dashed border-slate-400 bg-slate-100 hover:border-ink"><span class="invisible" aria-hidden="true">${esc(w)}</span></button>`
          : `<span class="${hafTutup(s.lv, i) ? 'stabilo' : ''}">${esc(w)}</span>`).join('')}</div>
        ${s.latin ? `<p class="mt-1 text-sm italic text-slate-600">${esc(p.latin)}</p>` : ''}
        ${s.arti ? `<p class="mt-1 text-sm text-slate-700">${esc(p.arti)}</p>` : ''}
      </li>`;
    return `<div class="space-y-3">${LAB_HAFALAN.pilihAyat(d, s, n, true)}
      <div>${labCap('Seberapa banyak yang ditutup')}<div class="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label="Seberapa banyak yang ditutup">${HAF_LEVEL.map((t, i) => labBtn(n, 'lv', i, t, i === s.lv)).join('')}</div></div>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Bantuan">${labBtn(n, 'latin', '', 'Latin', s.latin)}${labBtn(n, 'arti', '', 'Arti', s.arti)}${intip ? `<button ${act(n, 'tutupLagi')} class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Tutup lagi</button>` : ''}</div>
      <p class="text-sm text-slate-600" aria-live="polite">${!total ? 'Baca sambil melihat dulu, lalu naikkan tingkat tutupnya.' : `${total} kata ditutup, ${intip} dibuka. ${intip ? 'Kata yang dibuka diberi stabilo: ulangi bagian itu.' : 'Bacalah sampai habis. Klik kotak hanya kalau lupa.'}`}</p>
      <ol class="space-y-2">${P.map(baris).join('')}</ol></div>`;
  },
  sambung(d, s, n) {
    const S = hafSemua(d), jml = S.length - 1;
    if (s.usai) return `<div class="rounded-xl border-[1.5px] border-ink bg-emerald-50 p-4 space-y-2" aria-live="polite">
        <div class="font-display text-lg font-extrabold text-emerald-800">Selesai: ${s.skor} dari ${jml} benar pada percobaan pertama</div>
        <p class="text-sm text-slate-700">${s.skor === jml ? 'Semua sambungan sudah tepat. Lanjutkan dengan membaca ketiga ayat tanpa melihat.' : 'Sambungan yang sempat keliru muncul lagi di putaran berikutnya. Ulangi sampai semuanya benar pada percobaan pertama.'}</p>
        <button ${act(n, 'ulang')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">↺ Ulangi</button></div>`;
    const p = S[s.q], b = S[s.q + 1], salah = s.salah[s.q] || [];
    const opsi = hafPilihan(d, s.q, s.putaran).map(i => {
      const x = S[i], ok = s.jadi && i === s.q + 1, no = salah.includes(i);
      return `<button ${act(n, 'jawab', i)} ${s.jadi || no ? 'disabled' : ''} class="block w-full rounded-xl border-[1.5px] px-3 py-1 ${ok ? 'border-emerald-500 bg-emerald-50' : no ? 'border-rose-300 bg-rose-50 opacity-70' : 'border-slate-300 bg-white hover:border-ink'}">${hafTeks(esc(hafAr(x)))}</button>`;
    }).join('');
    const akhir = salah.length ? S[salah[salah.length - 1]] : null;
    return `<div class="space-y-3"><p class="text-xs font-bold text-slate-500">Sambungan ${s.q + 1} dari ${jml}</p>
      <div class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3">${labCap(`Ayat ${p.no}, potongan ${p.pi + 1}`)}${hafTeks(esc(hafAr(p)))}</div>
      <p class="text-sm font-bold text-slate-800">${b.ai !== p.ai ? `Ayat ${p.no} selesai. Bagaimana ayat ${b.no} dimulai?` : 'Apa lanjutannya?'}</p>
      <div class="space-y-2">${opsi}</div>
      <div aria-live="polite">${s.jadi ? `<div class="rounded-xl border border-emerald-400 bg-emerald-50 p-3 space-y-1"><p class="text-sm font-bold text-emerald-900">✓ Benar.</p><p class="text-sm italic text-slate-600">${esc(b.latin)}</p><p class="text-sm text-slate-700">${esc(b.arti)}</p>
          <button ${act(n, 'lanjut')} class="mt-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-ink text-white">${s.q + 1 < jml ? 'Lanjut →' : 'Lihat hasil'}</button></div>`
        : akhir ? `<p class="text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">Itu potongan ke-${akhir.pi + 1} ayat ${akhir.no}: <em>${esc(akhir.latin)}</em>. Ingat artinya: sesudah ini tentang “${esc(b.arti.replace(/^\(.*?\),?\s*/, '').replace(/[“”]/g, ''))}”</p>` : ''}</div></div>`;
  },
  susun(d, s, n) {
    const ai = Math.min(s.a, d.ayat.length - 1), a = d.ayat[ai], sisa = hafUrutan(d, ai, s.putaran).filter(i => !s.ambil.includes(i)), usai = !sisa.length;
    return `<div class="space-y-3">${LAB_HAFALAN.pilihAyat(d, Object.assign({}, s, { a: ai }), n, false)}
      <p class="text-sm text-slate-600">Klik potongan sesuai urutan ayat ${a.no}, dari awal sampai akhir.</p>
      <ol class="rounded-xl border-[1.5px] border-ink bg-indigo-50 p-3 min-h-[4rem]" aria-label="Potongan yang sudah tersusun">${s.ambil.map(i => `<li class="flex items-start gap-2 border-b border-slate-200 last:border-0"><span class="mt-3 text-xs font-bold text-slate-500">${i + 1}</span>${hafTeks(esc(hafAr(a.potong[i])), 'flex-1')}</li>`).join('') || '<li class="text-sm text-slate-500">Belum ada potongan.</li>'}</ol>
      ${usai ? '' : `<div class="space-y-2">${sisa.map(i => `<button ${act(n, 'ambil', i)} class="block w-full rounded-xl border-[1.5px] px-3 py-1 ${s.keliru === i ? 'border-rose-300 bg-rose-50' : 'border-slate-300 bg-white hover:border-ink'}">${hafTeks(esc(hafAr(a.potong[i])))}</button>`).join('')}</div>`}
      <div aria-live="polite">${usai ? `<div class="rounded-xl border border-emerald-400 bg-emerald-50 p-3 space-y-1"><p class="text-sm font-bold text-emerald-900">✓ Ayat ${a.no} tersusun, ${s.luput ? `${s.luput} kali keliru` : 'tanpa keliru'}.</p><p class="text-sm text-slate-700">${esc(a.arti)}</p></div>`
        : s.keliru != null ? `<p class="text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">Belum. ${s.ambil.length ? 'Berikutnya' : 'Ayat ini dimulai dengan'} yang artinya: “${esc(a.potong[s.ambil.length].arti.replace(/[“”]/g, ''))}”</p>` : ''}</div>
      ${s.ambil.length ? `<button ${act(n, 'acak')} class="px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-indigo-100">↺ Susun lagi</button>` : ''}</div>`;
  },
  on: {
    putar(d, s, _, n) {
      const P = HAF_PUTAR, u = s.suara;
      if (u && P.s === s && P.el && u.st !== 'galat') {
        if (u.st === 'jeda') { u.st = 'muat'; const p = P.el.play(); if (p) p.catch(() => {}); } else { u.st = 'jeda'; P.el.pause(); }
        return;
      }
      hafStop(); s.suara = { antre: hafAyatKe(d, s), i: 0, ke: 0, st: 'muat' }; hafMain(d, s, n);
    },
    henti() { hafStop(); },
    qari(d, s, i) { hafStop(); s.suara = null; s.qari = +i; },
    cepat(d, s, v) { s.cepat = +v; if (HAF_PUTAR.s === s && HAF_PUTAR.el) HAF_PUTAR.el.defaultPlaybackRate = HAF_PUTAR.el.playbackRate = s.cepat; },
    ulangi(d, s, v) { s.ulang = +v; },
    hukum(d, s, k) { s.hukum = s.hukum === k ? null : k; },
    mode(d, s, m) { hafStop(); s.m = m; if (m === 'susun') s.a = Math.min(s.a, d.ayat.length - 1); s.ambil = []; s.keliru = null; s.luput = 0; },
    ayat(d, s, i) { hafStop(); s.suara = null; s.hukum = null; s.a = +i; s.buka = {}; s.ambil = []; s.keliru = null; s.luput = 0; },
    lv(d, s, i) { s.lv = +i; s.buka = {}; if (s.lv >= 2) s.latin = false; },
    latin(d, s) { s.latin = !s.latin; }, arti(d, s) { s.arti = !s.arti; },
    buka(d, s, k) { s.buka[k] = true; },
    tutupLagi(d, s) { s.buka = {}; },
    jawab(d, s, i) {
      if (s.jadi || s.usai) return;
      if (+i === s.q + 1) { s.jadi = true; if (!s.salah[s.q]) s.skor++; } else (s.salah[s.q] = s.salah[s.q] || []).push(+i);
    },
    lanjut(d, s) { if (!s.jadi) return; s.jadi = false; if (s.q + 1 < hafSemua(d).length - 1) s.q++; else s.usai = true; },
    ulang(d, s) { s.q = 0; s.skor = 0; s.salah = {}; s.usai = false; s.jadi = false; s.putaran++; },
    ambil(d, s, i) { if (+i === s.ambil.length) { s.ambil.push(+i); s.keliru = null; } else { s.keliru = +i; s.luput++; } },
    acak(d, s) { s.ambil = []; s.keliru = null; s.luput = 0; s.putaran++; }
  }
};

const LABS = { 'lab-5k': LAB_5K, 'lab-imbuhan': LAB_IMBUHAN, 'lab-kalimat': LAB_KALIMAT, 'lab-kalimat-en': LAB_SENTENCE, 'lab-jam': LAB_CLOCK, 'lab-rute': LAB_ROUTE, 'lab-bedah': LAB_BEDAH, 'lab-periksa': LAB_PERIKSA, 'lab-paragraf': LAB_PARAGRAF, 'lab-judul': LAB_JUDUL, 'lab-pustaka': LAB_PUSTAKA, 'lab-tanya': LAB_TANYA, 'lab-banding': LAB_BANDING, 'lab-angka': LAB_ANGKA, 'lab-susun': LAB_SUSUN, 'lab-revisi': LAB_REVISI, 'lab-sitasi': LAB_SITASI, 'lab-hafalan': LAB_HAFALAN };
