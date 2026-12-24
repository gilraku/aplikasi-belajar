// Blok "tebak" (tebak dulu, lalu lihat prosesnya), "duel" (dua hal diberi masukan yang sama dan berjalan bersamaan),
// dan "balapan" (dua algoritma sorting adu sedikit langkah). Isi tebak dan duel berupa data, jadi satu komponen
// dipakai di semua matkul.
//
// { type: "tebak", label, title, desc, q, opts: [..], ans, why,
//   kode?: [baris], array?: [..], tabel?: { kolom, baris }, kandidat?: [..], keluaran?: "judul kotak keluaran",
//   langkah: [{ say, baris?: [indeks kode], on?: [indeks], ok?: [indeks], off?: [indeks], out?: "teks", kartu?: [judul, teks] }] }
//   on menyala di langkah itu saja; ok/off/out/kartu menumpuk sampai akhir. Indeksnya untuk array/baris tabel/kandidat.
// { type: "duel", label, title, desc, q, opts, ans, why, nama: [kiri, kanan], menang?: 0|1, satuan?: "baris",
//   sort?: { algo: [kunci BL_ALG, kunci BL_ALG], data }                      → batang, satu langkah bersamaan
//   kolom?: [..], langkah: [{ say, kiri: [[..]], kanan: [[..]] }]              → baris tabel bertambah (NULL disorot)
//   langkah: [{ a: "sisi", kiri: "..", kanan: "..", nada?: [ok|bad, ok|bad], say }] → kartu dibuka satu per satu }
// { type: "balapan", label, title, desc, a?: "bubble", b?: "insertion" }  (dengan jenis: "cari" | "graf" | "koin" → balapan.js)

// ---------- Pencatat langkah sorting ----------
// Satu langkah = satu perbandingan antar angka, atau satu kali menyalin angka (menukar = 3 salinan, lewat tmp).
// Hitungannya sama dengan kode C++ di AL_ALGO (dicek di tests/tebak-duel.mjs).
// Tiap langkah: arr = identitas angka per posisi; at = letak batang (posisi + 100 × baris: 0 array, 1 tmp, 2 diangkat).
function blRekam(data, algo) {
  const n = data.length, id = data.map((_, i) => i), at = data.map((_, i) => i), F = [], ok = new Set();
  let c = 0, s = 0, tukar = 0, inv = 0;
  const val = i => data[id[i]];
  const hitung = () => { let k = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (val(i) > val(j)) k++; return k; };
  const push = (cmp, mv) => F.push({ arr: id.slice(), at: at.slice(), cmp, mv, ok: [...ok], c, s, inv });
  const R = {
    n, id, at, ok, val, data,
    cmp(x, y) { c++; push([x, y], []); }, // x, y = identitas angka
    copy(ids) { s++; push([], ids); },
    recount() { inv = hitung(); },
    swap(i, j) {
      const p = id[i], q = id[j];
      if (i !== j) tukar++;
      at[p] = j; at[q] = i;
      R.copy([p, q]); R.copy([p, q]); id[i] = q; id[j] = p; inv = hitung(); R.copy([p, q]);
    }
  };
  inv = hitung(); push([], []);
  BL_ALG[algo].run(R);
  for (let i = 0; i < n; i++) ok.add(i);
  Object.assign(F[F.length - 1] = { ...F[F.length - 1] }, { arr: id.slice(), cmp: [], mv: [], ok: [...ok], inv: hitung() });
  return { F, T: F.length - 1, c, s, tukar, hasil: id.map(i => data[i]) };
}
const BL_ALG = {
  bubble: { nama: 'Bubble sort', run({ n, id, val, ok, cmp, swap }) {
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) { cmp(id[j], id[j + 1]); if (val(j) > val(j + 1)) swap(j, j + 1); }
      ok.add(id[n - 1 - i]);
    }
  } },
  selection: { nama: 'Selection sort', run({ n, id, val, ok, cmp, swap }) {
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      for (let j = i + 1; j < n; j++) { cmp(id[j], id[min]); if (val(j) < val(min)) min = j; }
      if (min !== i) swap(i, min);
      ok.add(id[i]);
    }
  } },
  insertion: { nama: 'Insertion sort', run({ n, id, at, data, cmp, copy, recount }) {
    for (let i = 1; i < n; i++) {
      const key = id[i]; let j = i - 1;
      at[key] = 200 + i; copy([key]); // key = a[i]
      while (j >= 0) {
        cmp(id[j], key);
        if (!(data[id[j]] > data[key])) break;
        const q = id[j]; id[j + 1] = q; id[j] = key; at[q] = j + 1; at[key] = 200 + j; recount(); copy([q]); j--;
      }
      at[key] = j + 1; copy([key]); // a[j + 1] = key
    }
  } },
  merge: { nama: 'Merge sort', run({ n, id, at, data, cmp, copy, recount }) {
    const sort = (l, r) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2); sort(l, m); sort(m + 1, r);
      let i = l, j = m + 1; const tmp = [];
      const ambil = p => { tmp.push(id[p]); at[id[p]] = 100 + l + tmp.length - 1; copy([id[p]]); };
      while (i <= m && j <= r) { cmp(id[i], id[j]); ambil(data[id[i]] <= data[id[j]] ? i++ : j++); }
      while (i <= m) ambil(i++);
      while (j <= r) ambil(j++);
      tmp.forEach((q, k) => { at[q] = l + k; if (k === tmp.length - 1) { tmp.forEach((x, y) => { id[l + y] = x; }); recount(); } copy([q]); });
    };
    sort(0, n - 1);
  } },
  quick: { nama: 'Quick sort', run({ id, data, n, ok, cmp, copy, swap }) {
    const qs = (lo, hi) => {
      if (lo > hi) return;
      if (lo === hi) { ok.add(id[lo]); return; }
      const pivot = id[hi]; copy([pivot]); let i = lo - 1;
      for (let j = lo; j < hi; j++) { cmp(id[j], pivot); if (data[id[j]] < data[pivot]) { i++; swap(i, j); } }
      swap(i + 1, hi); ok.add(id[i + 1]); qs(lo, i); qs(i + 2, hi);
    };
    qs(0, n - 1);
  } }
};
const blPendek = k => BL_ALG[k].nama.split(' ')[0];
const tdAngka = x => x.toLocaleString('id-ID');
const tdDiam = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Bersama: tebak & duel ----------
// Status: ans = pilihan, k = langkah yang tampil (0 = belum mulai), seen = pernah sampai hasil, play = sedang jalan sendiri.
const TD_TIMER = new WeakMap();
const tdStop = s => { clearTimeout(TD_TIMER.get(s)); TD_TIMER.delete(s); s.play = false; };
const tdInit = () => ({ ans: null, k: 0, seen: false, play: false });
// Bagian blok ditulis ulang satu per satu (bukan seluruh blok) supaya fokus keyboard dan area aria-live tidak hilang
function tdGambar(K, d, s, n) {
  const box = document.querySelector(`#blk-${n} .td`); if (!box) return false;
  const P = tdBagian(K, d, s, n);
  Object.keys(P).forEach(k => { const el = box.querySelector(`[data-p="${k}"]`); if (el && el._h !== P[k]) { el._h = P[k]; el.innerHTML = P[k]; } });
  box.classList.toggle('is-jalan', s.ans != null);
  return true;
}
function tdBagian(K, d, s, n) {
  const total = K.total(d), akhir = s.k >= total, pilih = s.ans != null;
  const opts = d.opts.map((o, i) => {
    const c = !pilih ? ' is-main' : s.seen && i === d.ans ? ' is-ok' : s.seen && i === s.ans ? ' is-no' : i === s.ans ? ' is-pick' : ' is-off';
    return `<button type="button" class="td-btn${c}" ${act(n, 'pilih', i)}${pilih ? ' aria-disabled="true"' : ''}><span class="rich">${rich(o)}</span>${i === s.ans ? '<small>pilihanmu</small>' : ''}</button>`;
  }).join('');
  const t = K.langkah(d);
  const nav = !pilih ? '' : `<button type="button" class="td-btn is-kecil" ${act(n, 'geser', -1)} aria-label="Langkah sebelumnya"${s.k <= 1 ? ' aria-disabled="true"' : ''}>←</button><button type="button" class="td-btn is-kecil" ${act(n, 'geser', 1)} aria-label="Langkah berikutnya"${akhir ? ' aria-disabled="true"' : ''}>→</button><span class="td-no">Langkah ${Math.max(1, Math.min(s.k, t))} dari ${t}</span>${s.seen ? `<button type="button" class="td-btn" ${act(n, 'ulang')}>Ulangi</button>` : `<button type="button" class="td-btn" ${act(n, 'hasil')}>Langsung ke hasil</button>`}`;
  return { opsi: opts, isi: K.isi(d, s, akhir), kata: pilih ? rich(K.kata(d, s.k)) : '', nav,
    alasan: s.seen ? `<div class="td-why${s.ans === d.ans ? '' : ' is-no'}"><b>${s.ans === d.ans ? 'Tepat.' : 'Belum tepat.'}</b> <span class="rich">${rich(d.why)}</span></div>` : '' };
}
function tdJalan(K, d, s, n) {
  s.play = true;
  TD_TIMER.set(s, setTimeout(() => {
    // Blok sudah tidak tampil (pindah halaman/tab): berhenti di tempat
    if (!s.play || !BLOCKS[n] || BLOCKS[n].state !== s || !document.getElementById('blk-' + n)) return tdStop(s);
    s.k++;
    if (s.k >= K.total(d)) { s.seen = true; tdStop(s); }
    tdGambar(K, d, s, n);
    if (s.play) tdJalan(K, d, s, n);
  }, s.k ? K.jeda(d, s.k) : 300));
}
const tdBlok = K => ({
  init: tdInit,
  render(d, s, n) {
    const P = tdBagian(K, d, s, n), kotak = (k, cls, extra = '') => `<div class="${cls}" data-p="${k}"${extra}>${P[k]}</div>`;
    return `<div class="td${s.ans != null ? ' is-jalan' : ''}"><div class="td-top"><p class="td-q rich">${rich(d.q)}</p>${kotak('opsi', 'td-opts', ' role="group" aria-label="Pilih jawaban"')}</div>
      ${kotak('isi', K.kelas)}
      <div class="td-foot">${kotak('kata', 'td-say rich')}${kotak('nav', 'td-nav')}${kotak('alasan', 'td-live', ' aria-live="polite"')}</div></div>`;
  },
  on: {
    pilih(d, s, a, n) {
      if (s.ans != null) return false;
      s.ans = +a;
      if (tdDiam()) { s.k = K.total(d); s.seen = true; } else tdJalan(K, d, s, n); // gerak dikurangi: langsung ke hasil
      tdGambar(K, d, s, n); return false;
    },
    geser(d, s, a, n) {
      const k = Math.max(1, Math.min(K.total(d), s.k + +a));
      tdStop(s); s.k = k; if (k >= K.total(d)) s.seen = true;
      tdGambar(K, d, s, n); return false;
    },
    hasil(d, s, a, n) { tdStop(s); s.k = K.total(d); s.seen = true; tdGambar(K, d, s, n); tdFokus(n, 'ulang'); return false; },
    ulang(d, s, a, n) { tdStop(s); Object.assign(s, tdInit()); tdGambar(K, d, s, n); tdFokus(n, 'pilih'); return false; }
  }
});
const tdFokus = (n, a) => { const el = document.querySelector(`#blk-${n} [data-act="${a}"]`); if (el) el.focus({ preventScroll: true }); };
const tdTabel = (kolom, baris, cls) => `<div class="td-tw"><table class="td-t"><thead><tr>${kolom.map(k => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${baris.map((r, i) => `<tr class="${cls(r, i)}">${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// ---------- Blok "tebak" ----------
const TEBAK_BLOCK = tdBlok({
  kelas: 'td-body',
  langkah: d => d.langkah.length,
  total: d => d.langkah.length + 1, // satu keadaan lagi di akhir: hasil tanpa sorotan
  jeda: (d, k) => Math.max(1400, Math.min(3400, String((d.langkah[k - 1] || {}).say || '').replace(/<[^>]+>/g, '').length * 32)),
  kata: (d, k) => (d.langkah[Math.min(k, d.langkah.length) - 1] || { say: '' }).say,
  isi(d, s, akhir) {
    const lalu = d.langkah.slice(0, s.k), kini = !akhir && d.langkah[s.k - 1] || {};
    const kum = k => new Set(lalu.flatMap(x => x[k] || [])), ok = kum('ok'), off = kum('off'), on = new Set(kini.on || []);
    const cls = i => [on.has(i) && 'is-on', ok.has(i) && 'is-ok', off.has(i) && 'is-off'].filter(Boolean).join(' ');
    let h = '';
    if (d.kode) h += `<pre class="td-kode">${d.kode.map((l, i) => `<div class="${(kini.baris || []).includes(i) ? 'is-on' : ''}">${esc(l) || ' '}</div>`).join('')}</pre>`;
    if (d.array) h += `<div class="td-cells" role="img" aria-label="Isi array: ${esc(d.array.join(', '))}">${d.array.map((v, i) => `<div class="td-cell ${cls(i)}">${esc(v)}<small>[${i}]</small></div>`).join('')}</div>`;
    if (d.tabel) h += tdTabel(d.tabel.kolom, d.tabel.baris, (r, i) => cls(i));
    if (d.kandidat) h += `<div class="td-cand">${d.kandidat.map((v, i) => `<span class="${cls(i)}">${esc(v)}</span>`).join('')}</div>`;
    const kartu = d.langkah.filter(x => x.kartu);
    if (kartu.length) h += `<div class="td-cards">${kartu.map(x => `<div class="${lalu.includes(x) ? '' : 'is-tutup'}"><b>${esc(x.kartu[0])}</b><span class="rich">${lalu.includes(x) ? rich(x.kartu[1]) : '…'}</span></div>`).join('')}</div>`;
    if (d.keluaran) h += `<div class="td-cards"><div><b>${esc(d.keluaran)}</b>${lalu.filter(x => x.out != null).map(x => `<span class="td-out">${esc(x.out)}</span>`).join('') || '<span>…</span>'}</div></div>`;
    return h;
  }
});

// ---------- Blok "duel" ----------
const DUEL_REKAM = new WeakMap();
const duelRekam = d => { let r = DUEL_REKAM.get(d); if (!r) DUEL_REKAM.set(d, r = d.sort.algo.map(k => blRekam(d.sort.data, k))); return r; };
function duelBatang(r, k, data) {
  const f = r.F[Math.min(k, r.T)], mx = Math.max(...data);
  return `<div class="td-bars${k >= r.T ? ' is-ok' : ''}">${f.arr.map(b => `<i class="${f.mv.includes(b) ? 'is-mv' : f.cmp.includes(b) ? 'is-on' : ''}" style="height:${(data[b] / mx * 100).toFixed(1)}%"></i>`).join('')}</div>`;
}
const DUEL_BLOCK = tdBlok({
  kelas: 'td-arena',
  langkah: d => d.sort ? Math.max(...duelRekam(d).map(r => r.T)) : d.langkah.length,
  total(d) { return this.langkah(d); },
  jeda(d, k) { return d.sort ? Math.max(45, Math.min(260, 9000 / this.langkah(d))) : Math.max(1700, Math.min(3600, String(d.langkah[k - 1].say).replace(/<[^>]+>/g, '').length * 34)); },
  kata: (d, k) => d.sort ? 'Kuning: dibandingkan. Merah muda: dipindah. Keduanya maju satu langkah bersamaan.' : (d.langkah[k - 1] || { say: '' }).say,
  isi(d, s, akhir) {
    const nama = (i, ket) => `<p class="td-nama${akhir && s.seen && d.menang === i ? ' is-win' : ''}"><b>${esc(d.nama[i])}</b>${ket ? `<small>${ket}</small>` : ''}</p>`;
    // Kartu per sisi yang dibandingkan: judulnya satu untuk kiri dan kanan, supaya keduanya selalu sebaris
    if (!d.sort && !d.kolom) return `<div class="td-aspek">${nama(0) + nama(1)}${d.langkah.map((x, z) => `<p class="td-asp">${esc(x.a)}</p>${['kiri', 'kanan'].map((sisi, i) => `<div class="${z >= s.k ? 'is-tutup' : x.nada && x.nada[i] ? 'is-' + x.nada[i] : ''}"><span class="rich">${z < s.k ? rich(x[sisi]) : '…'}</span></div>`).join('')}`).join('')}</div>`;
    return `<div class="td-duo">${['kiri', 'kanan'].map((sisi, i) => {
      if (d.sort) { const r = duelRekam(d)[i]; return `<div class="td-sisi">${nama(i, `${tdAngka(Math.min(s.k, r.T))} langkah`)}${duelBatang(r, s.k, d.sort.data)}</div>`; }
      const baris = d.langkah.slice(0, s.k).flatMap(x => x[sisi]);
      // Baris yang belum tampil sudah disediakan tempatnya, supaya halaman tidak bergeser saat baris bertambah
      const tempat = s.ans == null ? 1 : Math.max(...['kiri', 'kanan'].map(k => d.langkah.flatMap(x => x[k]).length)), kosong = s.ans == null ? '…' : '\u00a0';
      return `<div class="td-sisi">${nama(i, `${baris.length} ${esc(d.satuan || 'baris')}`)}${tdTabel(d.kolom, baris.concat(Array.from({ length: tempat - baris.length }, () => d.kolom.map(() => kosong))), r => r[0] === kosong ? 'is-kosong' : r.includes('NULL') ? 'is-nul' : '')}</div>`;
    }).join('')}</div>`;
  }
});

// ---------- Blok "balapan" ----------
const BL_DATA = [['acak', 'Acak'], ['hampir', 'Hampir urut'], ['urut', 'Sudah urut'], ['balik', 'Terbalik'], ['kembar', 'Banyak kembar']];
const blKocok = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function blBuat(kind, n) {
  if (kind === 'kembar') return blKocok(Array.from({ length: n }, (_, i) => [20, 45, 70, 95][i % 4]));
  const a = blKocok(Array.from({ length: 95 }, (_, i) => i + 5)).slice(0, n); // semua angka berbeda
  if (kind === 'acak') return a;
  a.sort((x, y) => x - y);
  if (kind === 'balik') a.reverse();
  // beberapa pasang tetangga ditukar
  if (kind === 'hampir') blKocok(Array.from({ length: Math.floor(n / 2) }, (_, i) => i * 2)).slice(0, Math.max(1, Math.round(n / 8))).forEach(i => { [a[i], a[i + 1]] = [a[i + 1], a[i]]; });
  return a;
}
// Alasan hasil balapan, memakai angka dari balapan yang baru saja dijalankan
function blAlasan(key, r, data, kind) {
  const n = data.length, all = n * (n - 1) / 2, N = tdAngka;
  const urut = data.every((v, i) => !i || data[i - 1] <= v);
  if (key === 'bubble') return `Selalu memeriksa semua pasangan bersebelahan: n(n − 1) / 2 = ${N(all)} perbandingan. ` + (r.tukar ? `Setiap pertukaran hanya memindahkan angka satu posisi, jadi butuh ${N(r.tukar)} pertukaran, masing-masing 3 salinan.` : 'Tidak ada yang ditukar, tetapi pemeriksaannya tetap jalan sampai habis. Versi dengan tanda berhenti (<code>if (!tukar) break;</code>) selesai setelah satu putaran.');
  if (key === 'selection') return `Perbandingannya selalu n(n − 1) / 2 = ${N(all)}, apa pun isi datanya. ` + (r.tukar ? `Kelebihannya, pertukarannya sedikit: hanya ${N(r.tukar)}, paling banyak satu per putaran.` : 'Di sini tidak ada yang perlu ditukar.');
  if (key === 'insertion') return urut ? `Setiap angka langsung berhenti di perbandingan pertama karena tetangga kirinya tidak lebih besar. Cukup n − 1 = ${n - 1} perbandingan.`
    : r.c === all ? `Setiap angka harus dibandingkan dengan semua angka di kirinya, jadi ${N(r.c)} perbandingan, sebanyak bubble sort. Menggeser tetap lebih hemat daripada menukar: 1 salinan, bukan 3.`
    : kind === 'hampir' ? `Hampir semua angka berhenti di perbandingan pertama. Hanya ${N(r.c)} perbandingan, karena sedikit sekali yang perlu digeser.`
    : `Setiap angka berhenti begitu bertemu angka yang tidak lebih besar, jadi tidak semua pasangan diperiksa: ${N(r.c)} dari ${N(all)}. Menggeser juga hanya 1 salinan, bukan 3 seperti menukar.`;
  if (key === 'merge') return `Selalu membelah di tengah, jadi perbandingannya sedikit: ${N(r.c)}. Harganya ada di salinan: setiap penggabungan menyalin ke <code>tmp</code> lalu kembali ke array, total ${N(r.s)} salinan, bahkan saat datanya sudah urut.`;
  return r.c === all ? `Pivot diambil dari ujung kanan, dan di data ini setiap partisi hanya menyisihkan satu angka. Perbandingannya jadi ${N(r.c)}, sebanyak bubble sort.` + (urut && r.tukar === 0 && r.s > 3 * n ? ' Ditambah lagi, <code>swap()</code> tetap dipanggil walaupun angkanya sudah di tempatnya.' : '')
    : kind === 'hampir' ? `Pivot dari ujung kanan hampir selalu yang terbesar di bagiannya, jadi pembagiannya timpang: ${N(r.c)} perbandingan dari paling banyak ${N(all)}.`
    : kind === 'kembar' ? `Angka yang sama dengan pivot semuanya masuk ke sisi kanan, jadi pembagiannya kurang seimbang: ${N(r.c)} perbandingan.`
    : `Pivot membelah data menjadi dua kelompok, dan setiap kelompok diurutkan sendiri. Angka di kelompok berbeda tidak pernah dibandingkan lagi, jadi cukup ${N(r.c)} perbandingan dari ${N(all)}.`;
}
const BL_W = 480, BL_H = 196;
const BALAPAN_BLOCK = {
  init: d => d.jenis ? bpInit(d) : ({ a: d.a || 'bubble', b: d.b || 'insertion', kind: 'acak', n: 16, data: null, ph: 'siap', t: 0, sp: 1, guess: null, hit: 0, tot: 0, log: {}, seen: false, own: '7, 3, 9, 1, 8, 2' }),
  render(d, s, n) {
    if (d.jenis) return bpRender(d, s, n); // pencarian, graf, dan koin: balapan.js
    const opsi = Object.entries(BL_ALG).map(([k, a]) => `<option value="${k}">${a.nama}</option>`).join('');
    const seg = (p, t, o) => `<div class="bl-set" data-r="set-${p}"><span class="bl-lbl" id="bl-${n}-${p}">${t}</span><div class="bl-seg" role="group" aria-labelledby="bl-${n}-${p}">${o.map(([v, x]) => `<button type="button" data-${p}="${v}">${x}</button>`).join('')}</div></div>`;
    const lajur = (x, nama) => `<div class="bl-lane" data-r="lane${x}"><div class="bl-lh"><label class="bl-pick"><i class="bl-dot is-${x}"></i><select data-r="s${x}" aria-label="Algoritma ${nama}">${opsi}</select></label><span class="bl-fin"></span></div><svg viewBox="0 0 ${BL_W} ${BL_H}" role="img"></svg><div class="bl-cnt"></div></div>`;
    return `<div class="bl"><div class="bl-sets">${seg('kind', 'Keadaan data', [...BL_DATA, ['sendiri', 'Datamu sendiri']])}${seg('n', 'Banyak data (n)', [[8, '8'], [16, '16'], [32, '32']])}</div>
      <form class="bl-own" data-r="own" hidden><label class="bl-lbl" for="bl-${n}-in">Angkamu, dipisah koma (3 sampai 32 angka, 1–99)</label><div class="bl-row"><input id="bl-${n}-in" data-r="ownin" autocomplete="off" value="${esc(s.own)}"><button class="td-btn">Pakai data ini</button></div><p class="bl-err" data-r="err" role="alert" hidden></p></form>
      <div class="bl-arena"><div class="bl-lanes">${lajur('a', 'pertama')}${lajur('b', 'kedua')}</div>
        <div class="bl-key"><span><i class="is-on"></i>dibandingkan</span><span><i class="is-mv"></i>dipindah</span><span><i class="is-ok"></i>sudah di posisi akhir</span></div>
        <div class="bl-deck"><div data-r="tebak"><p class="td-q">Siapa yang selesai lebih dulu?</p><div class="bl-row"><button type="button" class="td-btn is-main" data-g="a"></button><button type="button" class="td-btn is-main" data-g="b"></button><button type="button" class="td-btn" data-g="s">Seri</button><button type="button" class="td-btn is-teks" data-g="">Langsung balapan</button><button type="button" class="td-btn is-teks" data-do="acak" data-r="acak">Ganti angka</button></div></div>
          <div data-r="ctl" hidden><div class="bl-row"><span class="bl-clock">Langkah <b data-r="now">0</b> <small data-r="max"></small></span><div class="bl-seg is-sp" role="group" aria-label="Kecepatan">${[[0.3, 'Pelan'], [1, 'Sedang'], [3, 'Cepat']].map(([v, t]) => `<button type="button" data-sp="${v}">${t}</button>`).join('')}</div></div>
            <input type="range" data-r="scrub" min="0" value="0" step="1" aria-label="Geser ke langkah">
            <div class="bl-row"><button type="button" class="td-btn" data-do="pp" data-r="pp"></button><button type="button" class="td-btn" data-do="bk" data-r="bk" aria-label="Mundur satu langkah">← 1</button><button type="button" class="td-btn" data-do="fw" data-r="fw" aria-label="Maju satu langkah">1 →</button><button type="button" class="td-btn" data-do="skip" data-r="skip">Ke hasil</button><button type="button" class="td-btn is-main" data-do="baru" data-r="baru">Balapan baru</button></div></div></div></div>
      <div class="bl-res" data-r="res" aria-live="polite"></div>
      <div class="bl-two"><div class="bl-box"><h4>Pasangan angka yang masih terbalik</h4><p data-r="chsub"></p><svg class="bl-ch" data-r="ch" role="img" aria-label="Grafik sisa pasangan terbalik per langkah"></svg></div>
        <div class="bl-box"><h4>Pemenangnya tergantung data</h4><p data-r="logsub"></p><table class="td-t"><thead><tr data-r="lh"></tr></thead><tbody data-r="lb"></tbody></table></div></div>
      <sinau-balapan data-n="${n}" hidden></sinau-balapan></div>`;
  },
  on: {}
};
// Semua perilaku balapan menempel di sini: mulai saat blok tampil, berhenti saat blok hilang dari halaman.
function blPasang(box, n) {
  const { def, state } = BLOCKS[n]; if (def.jenis) return bpPasang(box, n, BP[def.jenis], state);
  const s = BLOCKS[n].state, $r = k => box.querySelector(`[data-r="${k}"]`), N = tdAngka;
  let R = [], T = 1, L = [], raf = 0, last = 0, mati = false;
  const press = (k, v) => box.querySelectorAll(`[data-${k}]`).forEach(b => { if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(b.dataset[k] === String(v))); });
  const redup = (k, v) => $r(k).setAttribute('aria-disabled', String(!!v));
  const laju = () => T / Math.min(14, Math.max(5, T * .11)) * s.sp; // langkah per detik

  function bangun() {
    const { data } = s, m = data.length;
    R = [s.a, s.b].map(k => blRekam(data, k)); T = Math.max(R[0].T, R[1].T);
    L = R.map((r, i) => {
      const key = i ? s.b : s.a, el = $r('lane' + 'ab'[i]), svg = el.querySelector('svg');
      const dua = key === 'merge', base = dua ? [88, 184] : [184], hm = dua ? 66 : key === 'insertion' ? 122 : 150;
      const g = m > 20 ? 3 : m > 10 ? 5 : 10, bw = Math.min(52, (BL_W - 16 - g * (m - 1)) / m), x0 = (BL_W - bw * m - g * (m - 1)) / 2, mx = Math.max(...data);
      const h = v => 8 + v / mx * (hm - 8);
      svg.innerHTML = base.map(y => `<line class="bl-floor" x1="4" x2="${BL_W - 4}" y1="${y}" y2="${y}"/>`).join('') + (dua ? '<text class="bl-tmp" x="6" y="108">tmp</text>' : '') +
        data.map(v => `<g class="bl-bar"><rect y="${-h(v)}" width="${bw}" height="${h(v)}" rx="${Math.min(4, bw / 4)}"/>${m <= 12 ? `<text x="${bw / 2}" y="${-h(v) - 5}">${v}</text>` : ''}</g>`).join('');
      svg.setAttribute('aria-label', `${BL_ALG[key].nama} mengurutkan: ${data.join(', ')}`);
      const tuju = v => { const row = Math.floor(v / 100); return [x0 + (v % 100) * (bw + g), row === 1 ? base[1] : base[0] - (row === 2 ? 26 : 0)]; };
      return { r, tuju, el, bars: [...svg.querySelectorAll('.bl-bar')], pos: r.F[0].at.map(tuju), cls: [] };
    });
  }
  // k = seberapa jauh batang bergeser ke tujuannya pada bingkai ini (1 = langsung)
  function lukis(k) {
    const t = Math.floor(s.t); let diam = true;
    L.forEach((q, qi) => {
      const f = q.r.F[Math.min(t, q.r.T)], lain = L[1 - qi].r.T, on = t >= q.r.T && s.ph !== 'siap';
      q.bars.forEach((g, i) => {
        const to = q.tuju(f.at[i]), p = q.pos[i]; p[0] += (to[0] - p[0]) * k; p[1] += (to[1] - p[1]) * k;
        if (Math.abs(to[0] - p[0]) + Math.abs(to[1] - p[1]) < .3) { p[0] = to[0]; p[1] = to[1]; } else diam = false;
        g.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
        const c = 'bl-bar' + (f.mv.includes(i) ? ' is-mv' : f.cmp.includes(i) ? ' is-on' : f.ok.includes(i) ? ' is-ok' : '');
        if (q.cls[i] !== c) { q.cls[i] = c; g.setAttribute('class', c); }
      });
      q.el.querySelector('.bl-cnt').innerHTML = `<span>Perbandingan <b>${N(f.c)}</b></span><span>Salinan <b>${N(f.s)}</b></span>`;
      const fin = q.el.querySelector('.bl-fin');
      fin.innerHTML = on ? `${q.r.T === lain ? 'Seri' : q.r.T < lain ? 'Menang' : 'Selesai'}, <span>langkah </span>${N(q.r.T)}` : '';
      fin.className = 'bl-fin' + (on ? ' is-on' : '') + (q.r.T <= lain ? ' is-win' : '');
    });
    $r('now').textContent = N(t); $r('scrub').value = t; $r('scrub').setAttribute('aria-valuetext', `Langkah ${t} dari ${T}`);
    grafik(t); return diam;
  }
  function putar(now) {
    if (mati) return;
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000 || 0)); last = now; // waktu bingkai pertama bisa sedikit lebih awal dari performance.now()
    if (s.ph === 'jalan') { s.t = Math.min(T, s.t + dt * laju()); if (s.t >= T) selesai(); }
    const diam = lukis(tdDiam() ? 1 : 1 - Math.exp(-dt / Math.min(.09, 1.1 / laju())));
    raf = s.ph === 'jalan' || !diam ? requestAnimationFrame(putar) : 0;
  }
  const jalan = () => { if (!raf && !mati) { last = performance.now(); raf = requestAnimationFrame(putar); } };

  function grafik(t) {
    const svg = $r('ch'), w = svg.clientWidth || 440, h = 210, m = { l: 36, r: 10, t: 24, b: 28 }, iw = w - m.l - m.r, ih = h - m.t - m.b;
    const mx = Math.max(1, ...R.map(r => r.top != null ? r.top : (r.top = Math.max(...r.F.map(f => f.inv))))), X = k => m.l + k / T * iw, Y = v => m.t + (1 - v / mx) * ih;
    const dekat = Math.abs(X(R[0].T) - X(R[1].T)) < 170;
    const garis = i => {
      const r = R[i], e = Math.min(t, r.T), x = X(e), y = Y(r.F[e].inv), end = t >= r.T && t > 0, kanan = x > m.l + iw * .72;
      let p = r.F[0].inv, dd = `M${X(0)} ${Y(p)}`;
      for (let k = 1; k <= e; k++) if (r.F[k].inv !== p) dd += `H${X(k).toFixed(1)}V${Y(p = r.F[k].inv).toFixed(1)}`;
      return `<g class="is-${'ab'[i]}"><path d="${dd}H${x.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${end ? 6 : 4.5}"/>` +
        (end ? `<text x="${(x + (kanan ? 4 : 0)).toFixed(1)}" y="${(y - (!i && dekat ? 30 : 12)).toFixed(1)}" text-anchor="${kanan ? 'end' : x < 90 ? 'start' : 'middle'}">${blPendek(i ? s.b : s.a)} ${N(r.T)}</text>` : '') + '</g>';
    };
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `<line class="is-nol" x1="${m.l}" x2="${w - m.r}" y1="${Y(0)}" y2="${Y(0)}"/><line x1="${m.l}" x2="${w - m.r}" y1="${Y(mx)}" y2="${Y(mx)}"/><text x="${m.l - 6}" y="${Y(mx) + 4}" text-anchor="end">${mx}</text><text x="${m.l - 6}" y="${Y(0) + 4}" text-anchor="end">0</text><text x="${m.l}" y="${h - 6}">langkah 0</text>${s.ph === 'siap' ? '' : `<text x="${w - m.r}" y="${h - 6}" text-anchor="end">${N(T)}</text>`}${garis(1)}${garis(0)}`;
  }

  function selesai() {
    s.ph = 'selesai'; s.t = T;
    if (!s.seen) {
      s.seen = true;
      const [A, B] = R, w = A.T === B.T ? 's' : A.T < B.T ? 'a' : 'b', lo = Math.min(A.T, B.T), hi = Math.max(A.T, B.T), x = hi / lo;
      if (s.guess) { s.tot++; if (s.guess === w) s.hit++; }
      if (s.kind !== 'sendiri') s.log[s.kind] = [A.T, B.T];
      const menang = BL_ALG[w === 'b' ? s.b : s.a].nama, kalah = BL_ALG[w === 'b' ? s.a : s.b].nama;
      const lebih = x >= 1.95 ? `sekitar ${x.toFixed(1).replace('.', ',').replace(',0', '')} kali langkah ${menang.toLowerCase()}` : `${N(hi - lo)} langkah lebih banyak`;
      const baris = (key, r, c) => `<div class="bl-hasil is-${c}"><p class="bl-ht"><b>${BL_ALG[key].nama}</b><span><b>${N(r.T)} langkah</b> (${N(r.c)} perbandingan + ${N(r.s)} salinan)</span></p><div class="bl-st" aria-hidden="true"><i style="width:${(r.c / hi * 100).toFixed(1)}%"></i><i style="width:${(r.s / hi * 100).toFixed(1)}%"></i></div><p class="rich">${rich(blAlasan(key, r, s.data, s.kind))}</p></div>`;
      s.res = `<h4>${w === 's' ? `Seri di langkah ${N(lo)}` : `${menang} menang. ${kalah} butuh ${lebih}.`}</h4>${s.guess ? `<p><b>${s.guess === w ? 'Tebakanmu tepat.' : 'Tebakanmu meleset.'} Sejauh ini ${s.hit} dari ${s.tot} tebakan benar.</b></p>` : ''}${baris(s.a, A, 'a')}${baris(s.b, B, 'b')}`;
      catat();
    }
    kontrol();
  }
  function catat() {
    $r('lh').innerHTML = `<th>Data</th><th>${blPendek(s.a)}</th><th>${blPendek(s.b)}</th>`;
    $r('lb').innerHTML = BL_DATA.map(([k, t]) => { const g = s.log[k];
      return `<tr><td>${t}</td>${g ? g.map((v, i) => `<td class="${v <= g[1 - i] ? 'bl-w' : ''}"><span>${N(v)}</span></td>`).join('') : `<td colspan="2">${k === s.kind ? 'Belum dibalap' : `<button type="button" class="td-btn" data-log="${k}">Pilih data ini</button>`}</td>`}</tr>`; }).join('');
    $r('logsub').textContent = `Banyak langkah untuk n = ${s.n}. ` + (Object.keys(s.log).length === BL_DATA.length ? 'Semua keadaan sudah dibalap.' : 'Tabel terisi setiap kali satu keadaan data dibalapkan.');
  }
  function kontrol() {
    const siap = s.ph === 'siap', end = s.t >= T, sendiri = s.kind === 'sendiri';
    press('kind', s.kind); press('n', s.n); press('sp', s.sp);
    $r('own').hidden = !sendiri; $r('set-n').hidden = sendiri; $r('acak').hidden = sendiri;
    $r('sa').value = s.a; $r('sb').value = s.b;
    box.querySelector('[data-g="a"]').textContent = BL_ALG[s.a].nama; box.querySelector('[data-g="b"]').textContent = BL_ALG[s.b].nama;
    $r('tebak').hidden = !siap; $r('ctl').hidden = siap;
    if ($r('res')._h !== (s.seen ? s.res : '')) $r('res').innerHTML = $r('res')._h = s.seen ? s.res : '';
    $r('scrub').max = T; $r('max').textContent = `dari ${N(T)}`;
    $r('pp').textContent = s.ph === 'jalan' ? 'Jeda' : end ? 'Putar ulang' : 'Lanjutkan';
    redup('bk', s.t < 1); redup('fw', end); $r('skip').hidden = s.seen; $r('baru').hidden = !s.seen;
    $r('chsub').textContent = R[0].F[0].inv ? 'Garis yang turun lebih cepat berarti datanya lebih cepat rapi. Nol berarti sudah urut.' : 'Datanya sudah urut dari awal. Yang dilihat di sini: kapan programnya selesai memeriksa.';
  }
  function ulang(baru) {
    if (baru || !s.data) s.data = blBuat(s.kind, s.n);
    Object.assign(s, { ph: 'siap', t: 0, guess: null, seen: false, res: '' });
    bangun(); kontrol(); catat(); lukis(1);
  }
  const geser = t => { s.t = Math.max(0, Math.min(T, t)); s.ph = 'jeda'; if (s.t >= T) selesai(); kontrol(); jalan(); };
  const fokus = () => box.querySelector('[data-g="a"]').focus({ preventScroll: true });
  function sendiri() {
    s.own = $r('ownin').value;
    const v = s.own.split(/[\s,;]+/).filter(Boolean).map(Number), salah = v.length < 3 || v.length > 32 || v.some(x => !Number.isInteger(x) || x < 1 || x > 99);
    $r('err').hidden = !salah; $r('err').textContent = salah ? 'Isi 3 sampai 32 bilangan bulat dari 1 sampai 99, dipisah koma. Contoh: 7, 3, 9, 1' : '';
    if (salah) return;
    s.data = v; ulang();
  }
  const pilihData = k => { s.kind = k; if (k === 'sendiri') { kontrol(); sendiri(); } else ulang(true); };
  const LAKU = {
    acak: () => ulang(true), baru: () => { ulang(s.kind !== 'sendiri'); fokus(); }, skip: () => { geser(T); $r('pp').focus({ preventScroll: true }); },
    bk: () => geser(Math.floor(s.t) - 1), fw: () => geser(Math.floor(s.t) + 1),
    pp: () => { if (s.ph === 'jalan') s.ph = 'jeda'; else { if (s.t >= T) s.t = 0; s.ph = 'jalan'; } kontrol(); jalan(); }
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const x = b.dataset;
    if (x.kind) pilihData(x.kind);
    else if (x.log) { pilihData(x.log); box.querySelector('.bl-arena').scrollIntoView({ block: 'center', behavior: tdDiam() ? 'auto' : 'smooth' }); fokus(); }
    else if (x.n) { s.n = +x.n; s.log = {}; ulang(true); }
    else if (x.sp) { s.sp = +x.sp; press('sp', s.sp); }
    else if (x.do) LAKU[x.do]();
    else if (x.g != null) {
      s.guess = x.g || null; s.ph = 'jalan'; s.t = 0; markInteract(n);
      if (tdDiam()) selesai(); // gerak dikurangi: langsung ke hasil, langkahnya bisa digeser sendiri
      kontrol(); jalan(); $r('pp').focus({ preventScroll: true });
    }
  });
  box.addEventListener('submit', e => { e.preventDefault(); sendiri(); });
  $r('scrub').addEventListener('input', e => geser(+e.target.value));
  [['sa', 'a', 'b'], ['sb', 'b', 'a']].forEach(([k, me, ot]) => $r(k).addEventListener('change', e => { const lama = s[me]; s[me] = e.target.value; if (s[ot] === s[me]) s[ot] = lama; s.log = {}; ulang(); }));
  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { if (!mati) grafik(Math.floor(s.t)); }) : null;
  if (ro) ro.observe($r('ch'));
  ulang();
  return () => { mati = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); };
}
if (window.customElements && !customElements.get('sinau-balapan')) {
  customElements.define('sinau-balapan', class extends HTMLElement {
    connectedCallback() { const n = +this.dataset.n; if (!this._lepas && BLOCKS[n]) this._lepas = blPasang(this.closest('.bl'), n); }
    disconnectedCallback() { if (this._lepas) { this._lepas(); this._lepas = null; } }
  });
}
