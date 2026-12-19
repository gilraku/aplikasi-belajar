// Blok "kompleksitas": kasus terbaik / rata-rata / terburuk + memori sebuah algoritma, dan pengukuran langsung.
// Angka yang ditampilkan TIDAK ditulis tangan: algoritmanya dijalankan dengan AL_ALGO (kode yang sama dengan lab
// langkah demi langkah) untuk beberapa ukuran n, lalu penghitungnya (mis. "Perbandingan") dibaca dari langkah terakhir.
//
// Satu algoritma:
//   { type: "kompleksitas", algo: "bubble", hitung: "Perbandingan", mulai?: "^cari", per?: "sisip",
//     kasus: [{ nama, o, kapan, alasan, ukur?: [{ data, target? }, …] }], memori: { o, kapan }, sifat?: [[nama, nilai]], catatan? }
//   mulai = regex nama bagian langkah (grp) tempat hitungan dimulai, mis. hanya bagian "cari" setelah pohon dibangun.
//   per   = hasil dibagi n (total n kali operasi → rata-rata per operasi), mis. n kali sisip ke heap.
// Banyak algoritma sekaligus (perbandingan pertumbuhan):
//   { type: "kompleksitas", banding: [{ algo, hitung, nama }], set: [{ nama, ukur: [{ data }, …] }], ket? }

// Ciri pertumbuhan dari hasil hitungan saat n terus dua kali lipat.
function kxKelas(v) {
  const k = v.length, a = v[k - 2], b = v[k - 1], hi = Math.max(...v), lo = Math.min(...v);
  if (hi - lo <= Math.max(1, hi * 0.1)) return 'O(1)';
  const r = b / Math.max(a, 1e-9);
  if (r >= 3.3) return 'O(n²)';
  if (r >= 2.3) return 'O(n log n)';
  if (r >= 1.7) return 'O(n)';
  return 'O(log n)';
}
const KX_CIRI = {
  'O(1)': 'hampir tidak berubah, ciri O(1)',
  'O(log n)': 'hanya bertambah sedikit, ciri O(log n)',
  'O(n)': 'ikut naik sekitar dua kali lipat, ciri O(n)',
  'O(n log n)': 'naik sedikit lebih dari dua kali lipat, ciri O(n log n)',
  'O(n²)': 'naik sekitar empat kali lipat, ciri O(n²)'
};
// Jalankan satu masukan dan baca penghitungnya.
function kxHitung(algo, hitung, mulai, u) {
  const A = AL_ALGO[algo];
  if (!A) return 0;
  const data = Array.isArray(u.data) ? u.data.slice() : u.data;
  const F = A.run(data, u.target);
  const end = (F[F.length - 1].cnt || {})[hitung] || 0;
  if (!mulai) return end;
  const re = new RegExp(mulai, 'i'), f0 = F.find(f => re.test(String(f.grp || '')));
  return f0 ? end - ((f0.cnt || {})[hitung] || 0) : end;
}
const KX_CACHE = new WeakMap();
function kxUkur(d, c) {
  let m = KX_CACHE.get(c);
  if (!m) {
    const n = (c.ukur || []).map(u => (Array.isArray(u.data) ? u.data.length : 0));
    const raw = (c.ukur || []).map(u => kxHitung(d.algo, d.hitung, d.mulai, u));
    const val = d.per ? raw.map((x, i) => x / Math.max(1, n[i])) : raw;
    m = { n, raw, val, kelas: val.length >= 2 ? kxKelas(val) : '' };
    KX_CACHE.set(c, m);
  }
  return m;
}
const kxAngka = x => (Number.isInteger(x) ? String(x) : x.toFixed(1)).replace('.', ',');
const kxData = u => {
  const a = Array.isArray(u.data) ? u.data : [], txt = a.every(x => typeof x === 'string' && x.length === 1);
  const sep = txt ? '' : ', ';
  const body = a.length > 7 ? a.slice(0, 3).join(sep) + (txt ? '…' : ', …, ') + a.slice(-2).join(sep) : a.join(sep);
  return (txt ? body : '[' + body + ']') + (u.target != null ? `, cari ${u.target}` : '');
};

function kxSatu(d, s, n) {
  const kasus = d.kasus || [], cur = kasus[s.sel] || kasus[0] || {}, mem = d.memori;
  const ada = kasus.some(c => (c.ukur || []).length);
  const maxAll = ada ? Math.max(1, ...kasus.filter(c => (c.ukur || []).length).flatMap(c => kxUkur(d, c).val)) : 1;
  const cards = kasus.map((c, i) => `<button type="button" ${act(n, 'pick', i)} aria-pressed="${i === s.sel}" class="kx-case${i === s.sel ? ' is-on' : ''}">
      <span class="kx-nm">${esc(c.nama)}</span><span class="kx-o">${esc(c.o)}</span><span class="kx-when rich">${rich(c.kapan || '')}</span></button>`).join('')
    + (mem ? `<div class="kx-case kx-mem"><span class="kx-nm">Memori tambahan</span><span class="kx-o">${esc(mem.o)}</span><span class="kx-when rich">${rich(mem.kapan || '')}</span></div>` : '');
  let tabel = '';
  if ((cur.ukur || []).length) {
    const m = kxUkur(d, cur), label = esc(d.hitung) + (d.per ? ` (total)` : '');
    const rows = (cur.ukur || []).map((u, i) => {
      const v = m.val[i], prev = i ? m.val[i - 1] : null;
      const naik = prev == null ? '' : prev > 0 ? '×' + kxAngka(Math.round(v / prev * 10) / 10) : (v === prev ? 'sama' : '');
      return `<tr><td class="kx-n">${m.n[i]}</td><td class="kx-data">${esc(kxData(u))}</td><td class="kx-v">${kxAngka(m.raw[i])}</td>${d.per ? `<td class="kx-v">${kxAngka(Math.round(v * 10) / 10)}</td>` : ''}
        <td class="kx-barcell"><span class="kx-bar" style="width:${Math.max(v > 0 ? 2 : 0, Math.round(v / maxAll * 100))}%"></span></td><td class="kx-up">${naik}</td></tr>`;
    }).join('');
    tabel = `<div class="kx-ukur">
        <div class="kx-cap">Diukur langsung: kasus ${esc(String(cur.nama || '').toLowerCase())}</div>
        <div class="overflow-x-auto"><table class="kx-t"><thead><tr><th>n</th><th class="kx-hd-data">Masukan</th><th>${label}</th>${d.per ? `<th>per ${esc(d.per)}</th>` : ''}<th class="kx-barcell"><span class="sr-only">Grafik</span></th><th>Naik</th></tr></thead><tbody>${rows}</tbody></table></div>
        <p class="kx-sum">Setiap n dua kali lipat, ${esc(d.per ? `rata-rata ${d.hitung.toLowerCase()} per ${d.per}` : d.hitung.toLowerCase())} ${esc(KX_CIRI[m.kelas] || '')}. Dihitung dari kode C++ yang sama dengan lab di atas.</p>
      </div>`;
  }
  const sifat = (d.sifat || []).length ? `<div class="kx-sifat">${d.sifat.map(x => `<span><span class="kx-sk">${esc(x[0])}</span> <span class="rich">${rich(x[1])}</span></span>`).join('')}</div>` : '';
  return `<div class="kx">
    <div class="kx-cases" role="group" aria-label="Pilih kasus">${cards}</div>
    <div class="kx-detail" aria-live="polite">
      <div class="kx-why"><b>${esc(cur.nama || '')}: ${esc(cur.o || '')}.</b> <span class="rich">${rich(cur.alasan || '')}</span></div>
      ${tabel}
    </div>
    ${sifat}
    ${d.catatan ? `<div class="kx-note rich">${rich(d.catatan)}</div>` : ''}
  </div>`;
}

function kxBanding(d, s, n) {
  const sets = d.set || [], cur = sets[s.sel] || sets[0] || { ukur: [] }, algos = d.banding || [];
  const key = 'b' + s.sel;
  let m = KX_CACHE.get(cur);
  if (!m) {
    m = algos.map(a => { const raw = cur.ukur.map(u => kxHitung(a.algo, a.hitung, a.mulai, u)); return { raw, kelas: kxKelas(raw) }; });
    KX_CACHE.set(cur, m);
  }
  const ns = cur.ukur.map(u => u.data.length), last = ns.length - 1;
  const max = Math.max(1, ...m.map(x => x.raw[last]));
  const btns = `<div class="al-seg kx-seg" role="group" aria-label="Pilih keadaan data">${sets.map((x, i) => `<button type="button" ${act(n, 'pick', i)} aria-pressed="${i === s.sel}">${esc(x.nama)}</button>`).join('')}</div>`;
  const rows = algos.map((a, i) => `<tr><th scope="row" class="kx-alg"><span class="rich">${rich(a.nama)}</span><span class="kx-unit">${esc(a.hitung.toLowerCase())}</span></th>
      ${m[i].raw.map(v => `<td class="kx-v">${kxAngka(v)}</td>`).join('')}
      <td class="kx-barcell"><span class="kx-bar" style="width:${Math.max(m[i].raw[last] > 0 ? 2 : 0, Math.round(m[i].raw[last] / max * 100))}%"></span></td>
      <td class="kx-ciri">${esc(m[i].kelas)}</td></tr>`).join('');
  return `<div class="kx" data-k="${key}">
    ${btns}
    ${cur.ket ? `<p class="kx-sum rich">${rich(cur.ket)}</p>` : ''}
    <div class="overflow-x-auto"><table class="kx-t kx-tb"><thead><tr><th>Algoritma</th>${ns.map(x => `<th>n = ${x}</th>`).join('')}<th class="kx-barcell">Grafik (n = ${ns[last]})</th><th>Ciri</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${d.ket ? `<p class="kx-sum rich">${rich(d.ket)}</p>` : ''}
  </div>`;
}

const KOMPLEKS_BLOCK = {
  init: d => {
    if (d.banding) return { sel: Math.max(0, Math.min((d.set || []).length - 1, d.awal || 0)) };
    const k = d.kasus || [];
    // Bawaan: kasus terburuk (biasanya yang paling penting saat memilih), atau d.awal bila ditentukan.
    const w = k.findIndex(c => /terburuk/i.test(c.nama || ''));
    return { sel: d.awal != null ? d.awal : (w >= 0 ? w : 0) };
  },
  render: (d, s, n) => (d.banding ? kxBanding(d, s, n) : kxSatu(d, s, n)),
  on: { pick(d, s, a) { const v = +a; if (v === s.sel) return false; s.sel = v; } }
};
