// Balapan pencarian, jalur di graf, dan koin kembalian: { type: "balapan", jenis: "cari" | "graf" | "koin", label, title, desc }
// Tanpa `jenis`, blok "balapan" adalah balapan sorting di duel.js.
//
// Satu langkah: cari = satu data (kotak) yang diperiksa; graf = satu kotak yang dikunjungi; koin = satu kali mencek apakah koinnya muat.
// Hitungannya sama dengan kode C++ di lab (AL_ALGO), dicek di tests/balapan.mjs.
//
// Tiap jenis: awal = pengaturan pertama, atur(a) = tombol pengaturan, soal(a) = buat soal acak, lari(q) = rekaman tiap lajur { T, .. },
// sel(q, r, i, t) = [kelas, teks] tiap kotak pada langkah t, info(..) = keterangan di bawah kotaknya, benar(R) = indeks pilihan yang tepat.
const bpAcak = n => Math.floor(Math.random() * n);
const bpKoma = x => x.toFixed(1).replace('.', ',').replace(',0', '');

// ---------- Pencarian: linear, biner, hash table ----------
const BP_M = { 8: 11, 16: 23, 32: 47 }; // ukuran hash table: bilangan prima sekitar 1,4 kali banyak data
function bpCari(q) {
  const { a, x, m } = q, n = a.length, urut = a.slice().sort((p, r) => p - r), tabel = Array(m).fill(null);
  let sisip = 0;
  a.forEach(k => { let i = k % m; sisip++; while (tabel[i] != null) { i = (i + 1) % m; sisip++; } tabel[i] = k; });
  const L = { isi: a, cek: [], hit: false }, B = { isi: urut, cek: [], lo: [0], hi: [n - 1], hit: false }, H = { isi: tabel, cek: [], hit: false, sisip };
  for (let i = 0; i < n; i++) { L.cek.push(i); if (a[i] === x) { L.hit = true; break; } }
  let lo = 0, hi = n - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2); B.cek.push(mid);
    if (urut[mid] === x) { B.hit = true; lo = hi = mid; } else if (urut[mid] < x) lo = mid + 1; else hi = mid - 1;
    B.lo.push(lo); B.hi.push(hi); if (B.hit) break;
  }
  for (let i = x % m, k = 0; k < m; k++, i = (i + 1) % m) { H.cek.push(i); if (tabel[i] == null) break; if (tabel[i] === x) { H.hit = true; break; } }
  return [L, B, H].map(r => Object.assign(r, { T: r.cek.length }));
}

// ---------- Graf: BFS dan DFS di peta kotak ----------
const BP_W = 11, BP_H = 7, BP_V = BP_W * BP_H;
// Tetangga dicek dari nomor kotak terkecil, sama seperti `for (int v = 0; v < N; v++)`: atas, kiri, kanan, bawah
const bpTetangga = (peta, u) => [u >= BP_W ? u - BP_W : -1, u % BP_W ? u - 1 : -1, u % BP_W < BP_W - 1 ? u + 1 : -1, u + BP_W < BP_V ? u + BP_W : -1].filter(v => v >= 0 && !peta[v]);
// Telusuri semua kotak dari kotak 0. F[k] = kotak yang dikunjungi di langkah k + 1 dan kotak yang sedang menunggu (antrean atau call stack)
function bpTelusur(peta, dfs) {
  const asal = Array(BP_V).fill(-1), tahu = Array(BP_V).fill(false), F = [];
  if (dfs) {
    const tumpuk = [];
    const masuk = u => { tahu[u] = true; F.push({ u, tunggu: tumpuk.slice() }); tumpuk.push(u); bpTetangga(peta, u).forEach(v => { if (!tahu[v]) { asal[v] = u; masuk(v); } }); tumpuk.pop(); };
    masuk(0);
  } else {
    const antre = [0]; tahu[0] = true;
    while (antre.length) { const u = antre.shift(); bpTetangga(peta, u).forEach(v => { if (!tahu[v]) { tahu[v] = true; asal[v] = u; antre.push(v); } }); F.push({ u, tunggu: antre.slice() }); }
  }
  const jalur = v => { const p = []; for (; v >= 0; v = asal[v]) p.unshift(v); return p; };
  return { F, jalur };
}
function bpPeta(kind) {
  for (;;) {
    const peta = Array(BP_V).fill(false);
    if (kind === 'acak') for (let v = 1; v < BP_V; v++) peta[v] = Math.random() < .27;
    if (kind === 'labirin') { // semua tembok, lalu lorong digali dengan DFS acak: hanya ada satu jalur antara dua kotak
      peta.fill(true); peta[0] = false;
      const gali = u => { const x = u % BP_W, y = (u - x) / BP_W; blKocok([[0, -2], [-2, 0], [2, 0], [0, 2]]).forEach(([dx, dy]) => { const p = x + dx, r = y + dy; if (p < 0 || r < 0 || p >= BP_W || r >= BP_H) return; const v = r * BP_W + p; if (peta[v]) { peta[v] = peta[u + dx / 2 + dy / 2 * BP_W] = false; gali(v); } }); };
      gali(0);
    }
    if (bpTelusur(peta).F.length >= 36) return peta; // peta acak yang terlalu terkurung dibuat ulang
  }
}

// ---------- Koin: greedy dan pemrograman dinamis ----------
const BP_KOIN = { rupiah: [20, 10, 5, 2, 1], empat: [4, 3, 1], tujuh: [10, 7, 1], dua: [5, 2] }, BP_MIN = 4, BP_MAX = 30;
function bpKoin({ koin, J }) {
  const G = { F: [], ambil: [], dp: null }, D = { F: [], dp: [0] };
  let sisa = J;
  koin.forEach((c, i) => { for (;;) { const muat = sisa >= c; if (muat) { sisa -= c; G.ambil.push(c); } G.F.push({ i, muat, sisa, n: G.ambil.length }); if (!muat) break; } });
  G.sisa = sisa; G.n = sisa ? Infinity : G.ambil.length;
  const pakai = [0];
  for (let x = 1; x <= J; x++) {
    D.dp[x] = Infinity;
    koin.forEach((c, i) => { if (c <= x && D.dp[x - c] + 1 < D.dp[x]) { D.dp[x] = D.dp[x - c] + 1; pakai[x] = c; } D.F.push({ i, x, c, muat: c <= x, v: D.dp[x] }); });
  }
  D.n = D.dp[J]; D.ambil = [];
  if (D.n < Infinity) for (let x = J; x > 0; x -= pakai[x]) D.ambil.push(pakai[x]);
  G.T = G.F.length; D.T = D.F.length;
  return [G, D];
}

const bpTabel = (judul, kepala, baris, ket) => `<div class="bl-box"><h4>${judul}</h4><table class="td-t"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table><p>${ket}</p></div>`;
const bpHasil = (i, nama, angka, teks) => `<div class="bl-hasil is-${'abc'[i]}"><p class="bl-ht"><b>${nama}</b><span><b>${angka}</b></span></p><p>${teks}</p></div>`;

const BP = {
  cari: {
    nama: ['Pencarian linear', 'Pencarian biner', 'Hash table'], pendek: ['Linear', 'Biner', 'Hash'], satuan: 'langkah',
    awal: { letak: 'acak', n: 16 },
    atur: () => [['letak', 'Angka yang dicari', [['acak', 'Acak'], ['awal', 'Paling depan'], ['akhir', 'Paling belakang'], ['kosong', 'Tidak ada']]], ['n', 'Banyak data (n)', [[8, '8'], [16, '16'], [32, '32']]]],
    soal(a) {
      const semua = blKocok(Array.from({ length: 99 }, (_, i) => i + 1)), n = +a.n, d = semua.slice(0, n);
      return { a: d, m: BP_M[n], x: a.letak === 'kosong' ? semua[n] : d[a.letak === 'awal' ? 0 : a.letak === 'akhir' ? n - 1 : bpAcak(n)] };
    },
    tentang: q => `Cari angka <b class="bp-x">${q.x}</b>`,
    tanya: 'Siapa yang selesai dengan langkah paling sedikit?', pilihan: ['Linear', 'Biner', 'Hash table', 'Ada yang seri'],
    benar(R) { const m = Math.min(...R.map(r => r.T)), w = R.map((r, i) => r.T === m ? i : -1).filter(i => i >= 0); return w.length > 1 ? 3 : w[0]; },
    kunci: [['is-on', 'sedang diperiksa'], ['is-ok', 'ketemu'], ['is-off', 'sudah pasti bukan']],
    lari: bpCari, kolom: () => 8,
    sel(q, r, i, t) {
      const k = Math.min(t, r.T), kini = k ? r.cek[k - 1] : -1, lewat = new Set(r.cek.slice(0, Math.max(0, k - 1)));
      const usai = t >= r.T;
      return r.isi.map((v, z) => [(z === kini ? (usai && r.hit ? 'is-ok' : usai ? 'is-off' : 'is-on') : lewat.has(z) || (i === 1 && (z < r.lo[k] || z > r.hi[k])) ? 'is-off' : '') + (v == null ? ' is-kosong' : ''), v == null ? '–' : v, z]);
    },
    info(q, r, i, t) {
      if (!t) return ['Urutan asli, tidak perlu disiapkan', 'Data harus diurutkan dulu', `Tiap angka disimpan di tempat angka % ${q.m}`][i];
      if (t >= r.T) return r.hit ? `Ketemu di indeks ${r.cek[r.T - 1]}` : ['Semua data sudah diperiksa', 'Rentangnya habis', `Tempat ${r.cek[r.T - 1]} kosong, jadi angkanya tidak ada`][i];
      return !i ? `${q.a.length - t} data belum diperiksa` : i === 1 ? `Tersisa ${r.hi[t] - r.lo[t] + 1} data` : `${q.x} % ${q.m} = ${q.x % q.m}, terisi angka lain, coba sebelahnya`;
    },
    hasil(q, R) {
      const n = q.a.length, m = Math.min(...R.map(r => r.T)), w = R.map((r, i) => r.T === m ? this.nama[i] : '').filter(Boolean);
      const semua = q.a.map(x => bpCari({ ...q, x }).map(r => r.T)), kol = i => semua.map(v => v[i]);
      const [L, B, H] = R, sortir = blRekam(q.a, 'merge').T;
      return `<h4>${w.length > 1 ? `Seri: ${w.join(' dan ').toLowerCase()}, ${m} langkah` : `${w[0]} paling hemat: ${m} langkah`}</h4>` +
        bpHasil(0, this.nama[0], `${L.T} langkah`, L.hit ? `Memeriksa dari depan, dan ${q.x} ada di indeks ${L.T - 1}. Makin ke belakang letaknya, makin banyak yang diperiksa.` : `Untuk memastikan ${q.x} tidak ada, semua ${n} data harus diperiksa.`) +
        bpHasil(1, this.nama[1], `${B.T} langkah`, `Setiap pemeriksaan membuang sekitar separuh data. Untuk ${n} data, paling banyak ${Math.floor(Math.log2(n)) + 1} langkah. Syaratnya data sudah urut, dan mengurutkan data ini dengan merge sort butuh ${tdAngka(sortir)} langkah (perbandingan dan salinan).`) +
        bpHasil(2, this.nama[2], `${H.T} langkah`, `Tempat awalnya langsung dihitung: ${q.x} % ${q.m} = ${q.x % q.m}. ${H.T === 1 ? (H.hit ? 'Angkanya ada di sana.' : 'Tempat itu kosong, jadi langsung ketahuan tidak ada.') : `Tempat itu terisi angka lain, jadi sebelahnya diperiksa satu per satu sampai ${H.hit ? 'ketemu' : 'ada yang kosong'}.`} Persiapannya: ${n} angka dimasukkan ke tabel berisi ${q.m} tempat, dan itu memeriksa ${H.sisip} tempat.`) +
        bpTabel(`Kalau semua ${n} angka dicari satu per satu`, ['Algoritma', 'Rata-rata', 'Paling banyak'], this.nama.map((x, i) => [x, `${bpKoma(kol(i).reduce((p, v) => p + v, 0) / n)} langkah`, `${Math.max(...kol(i))} langkah`]), 'Kalau datanya hanya dicari sekali, linear tetap masuk akal karena tidak butuh persiapan. Biner dan hash table menguntungkan kalau data yang sama dicari berkali-kali.');
    }
  },

  graf: {
    nama: ['BFS (melebar)', 'DFS (mendalam)'], pendek: ['BFS', 'DFS'], satuan: 'kotak',
    awal: { peta: 'acak', tuju: 'dekat' },
    atur: () => [['peta', 'Peta', [['acak', 'Banyak halangan'], ['kosong', 'Tanpa halangan'], ['labirin', 'Labirin']]], ['tuju', 'Letak tujuan', [['dekat', 'Dekat'], ['jauh', 'Jauh'], ['acak', 'Acak']]]],
    soal(a) {
      const peta = bpPeta(a.peta), { F, jalur } = bpTelusur(peta), jarak = F.slice(1).map(f => [f.u, jalur(f.u).length - 1]), jauh = Math.max(...jarak.map(v => v[1]));
      const boleh = jarak.filter(([, j]) => a.tuju === 'dekat' ? j >= 3 && j <= 5 : a.tuju === 'jauh' ? j >= jauh * .8 : true);
      return { peta, x: boleh[bpAcak(boleh.length)][0] };
    },
    tentang: () => 'Dari <b class="bp-x">A</b> ke <b class="bp-x">T</b>',
    tanya: 'Siapa yang lebih dulu sampai di T?', pilihan: ['BFS', 'DFS', 'Seri'],
    benar: ([p, r]) => p.T === r.T ? 2 : +(r.T < p.T),
    kunci: [['is-on', 'sedang dikunjungi'], ['is-ok', 'sudah dikunjungi'], ['is-mv', 'menunggu di antrean (BFS) atau call stack (DFS)'], ['is-jalur', 'jalur yang ditemukan']],
    lari: q => [false, true].map(dfs => { const r = bpTelusur(q.peta, dfs); return { F: r.F, T: r.F.findIndex(f => f.u === q.x) + 1, jalur: r.jalur(q.x), r }; }),
    kolom: () => BP_W,
    sel(q, r, i, t) {
      const k = Math.min(t, r.T), usai = t >= r.T, f = k ? r.F[k - 1] : null, sudah = new Set(r.F.slice(0, k).map(v => v.u)), tunggu = new Set(f ? f.tunggu : []), jalur = new Set(usai ? r.jalur : []);
      return q.peta.map((tembok, v) => [tembok ? 'is-tembok' : jalur.has(v) ? 'is-jalur' : f && f.u === v ? 'is-on' : tunggu.has(v) && !usai ? 'is-mv' : sudah.has(v) ? 'is-ok' : '', v === 0 ? 'A' : v === q.x ? 'T' : jalur.has(v) ? '•' : '']);
    },
    info(q, r, i, t) {
      if (!t) return ['Memakai antrean: yang dekat didahulukan', 'Memakai call stack: maju terus sampai buntu'][i];
      if (t >= r.T) return `Jalurnya melewati ${r.jalur.length} kotak`;
      const k = r.F[t - 1].tunggu.length; return i ? `${k} kotak di call stack` : `${k} kotak di antrean`;
    },
    hasil(q, R) {
      const [B, D] = R, w = this.benar(R), sama = B.jalur.length === D.jalur.length;
      const posisi = R.map(r => { const p = {}; r.F.forEach((f, k) => { p[f.u] = k + 1; }); return p; }), lain = B.F.slice(1).map(f => f.u);
      const dulu = R.map((r, i) => lain.filter(v => posisi[i][v] < posisi[1 - i][v]).length), rata = R.map(r => lain.reduce((p, v) => p + r.r.jalur(v).length, 0) / lain.length);
      const s = lain.length - dulu[0] - dulu[1], seri = s ? ` Di ${s} letak lainnya hasilnya seri.` : '';
      const satu = Math.abs(rata[0] - rata[1]) < 1e-9;
      return `<h4>${w === 2 ? `Seri: sama-sama ${B.T} kotak` : `${this.pendek[w]} sampai lebih dulu: ${R[w].T} kotak, ${this.pendek[1 - w]} ${R[1 - w].T} kotak`}</h4>` +
        bpHasil(0, this.nama[0], `${B.T} kotak dikunjungi`, `BFS menghabiskan semua kotak yang jaraknya sama sebelum melangkah lebih jauh. Karena itu jalur yang ditemukannya pasti yang terpendek: ${B.jalur.length} kotak, termasuk A dan T.`) +
        bpHasil(1, this.nama[1], `${D.T} kotak dikunjungi`, 'DFS memilih satu arah dan maju terus, mundur kalau buntu. ' + (satu ? `Jalurnya sama, ${D.jalur.length} kotak, karena di peta ini hanya ada satu jalur ke setiap kotak.` : sama ? `Jalurnya kebetulan sama pendeknya, ${D.jalur.length} kotak, tetapi DFS tidak menjaminnya.` : `Jalur yang ditemukannya ${D.jalur.length} kotak, ${D.jalur.length - B.jalur.length} kotak lebih panjang daripada jalur BFS.`)) +
        bpTabel('Kalau T dipindah ke setiap kotak lain di peta ini', ['Algoritma', 'Sampai lebih dulu', 'Rata-rata panjang jalur'], this.pendek.map((x, i) => [x, `${dulu[i]} dari ${lain.length} letak`, `${bpKoma(rata[i])} kotak`]), satu ? 'Panjang jalurnya selalu sama karena hanya ada satu jalur ke setiap kotak. Yang berbeda hanya urutan mengunjunginya.' + seri : 'Siapa yang sampai lebih dulu tergantung letak tujuannya. Kalau yang dicari jalur terpendek, pakai BFS.' + seri);
    }
  },

  koin: {
    nama: ['Greedy', 'Pemrograman dinamis (DP)'], pendek: ['Greedy', 'DP'], satuan: 'langkah',
    awal: { koin: 'empat', J: 6 },
    atur: () => [['koin', 'Pecahan koin', Object.entries(BP_KOIN).map(([k, v]) => [k, v.join(', ')])]], geser: ['J', 'Jumlah uang', BP_MIN, BP_MAX],
    soal: a => ({ koin: BP_KOIN[a.koin], J: +a.J }),
    tentang: q => `Bentuk <b class="bp-x">${q.J}</b> dari koin ${q.koin.join(', ')}`,
    tanya: 'Apakah greedy menemukan koin paling sedikit?', pilihan: ['Ya, sama sedikitnya dengan DP', 'Tidak, DP lebih sedikit', 'Greedy macet, DP bisa'],
    benar: ([g, d]) => g.n === d.n ? 0 : g.n === Infinity ? 2 : 1,
    kunci: [['is-on', 'sedang dicek atau diisi'], ['is-mv', 'jawaban lama yang dipakai lagi'], ['is-ok', 'koin yang diambil atau sel yang sudah terisi']],
    lari: bpKoin, kolom: () => 8,
    // Greedy: deretan koin yang diambil. DP: tabel dp[0..J].
    sel(q, r, i, t) {
      const k = Math.min(t, r.T), f = k ? r.F[k - 1] : null, usai = t >= r.T;
      if (!i) { const n = f ? f.n : 0; return Array.from({ length: Math.max(r.ambil.length, 1) }, (_, z) => [z < n ? (f.muat && z === n - 1 && !usai ? 'is-on' : 'is-ok') : 'is-kosong', z < n ? r.ambil[z] : '']); }
      return r.dp.map((v, x) => {
        const kini = f && f.x === x, isi = !x || (f && x < f.x), nilai = kini ? f.v : v;
        return [kini && !usai ? 'is-on' : f && !usai && f.muat && x === f.x - f.c ? 'is-mv' : isi || kini ? 'is-ok' : 'is-kosong', !isi && !kini ? '' : nilai === Infinity ? '∞' : nilai, x];
      });
    },
    info(q, r, i, t) {
      if (!t) return ['Selalu ambil koin terbesar yang masih muat', 'Isi dp[0] sampai dp[jumlah], koin paling sedikit untuk tiap jumlah'][i];
      if (t >= r.T) return i ? `dp[${q.J}] = ${r.n}: ${r.ambil.join(' + ')}` : r.sisa ? `Macet: sisa ${r.sisa}, tidak ada koin yang muat` : `${r.n} koin: ${r.ambil.join(' + ')}`;
      const f = r.F[t - 1]; return i ? `dp[${f.x}], coba koin ${f.c}: ${f.muat ? `lihat dp[${f.x - f.c}]` : 'terlalu besar'}` : `Koin ${q.koin[f.i]} ${f.muat ? 'diambil' : 'tidak muat'}, sisa ${f.sisa}`;
    },
    hasil(q, R) {
      const [G, D] = R, w = this.benar(R), meleset = [];
      for (let J = BP_MIN; J <= BP_MAX; J++) { const [g, d] = bpKoin({ koin: q.koin, J }); if (g.n !== d.n) meleset.push(J); }
      const semua = BP_MAX - BP_MIN + 1;
      return `<h4>${w === 2 ? `Greedy macet, DP bisa dengan ${D.n} koin` : w ? `DP cukup ${D.n} koin, greedy butuh ${G.n}` : `Sama-sama ${D.n} koin`}</h4>` +
        bpHasil(0, this.nama[0], `${G.T} langkah`, (w === 2 ? `Greedy mengambil ${G.ambil.join(' + ')}, lalu tersisa ${G.sisa} dan tidak ada koin yang muat. Pilihan yang sudah diambil tidak pernah dibatalkan.` : w ? `Greedy mengambil ${G.ambil.join(' + ')}. Koin terbesar terlihat paling bagus di awal, tetapi sisanya jadi butuh banyak koin.` : `Greedy mengambil ${G.ambil.join(' + ')}, dan untuk jumlah ini memang tidak ada cara yang lebih sedikit.`)) +
        bpHasil(1, this.nama[1], `${D.T} langkah`, `DP mencoba setiap koin untuk setiap jumlah: ${q.J} × ${q.koin.length} = ${D.T} langkah. Hasilnya ${D.ambil.join(' + ')}, dan dijamin paling sedikit.`) +
        `<div class="bl-box"><h4>Semua jumlah dari ${BP_MIN} sampai ${BP_MAX}</h4><p>${meleset.length ? `Dengan koin ${q.koin.join(', ')}, greedy ${meleset.length === 1 ? 'salah di 1 jumlah' : `salah di ${meleset.length} dari ${semua} jumlah`}:` : `Dengan koin ${q.koin.join(', ')}, greedy selalu menemukan koin paling sedikit di semua ${semua} jumlah ini. Jadi untuk pecahan seperti ini greedy cukup, dan langkahnya jauh lebih sedikit.`}</p>${meleset.length ? `<p class="bp-jml">${meleset.map(v => `<span${v === q.J ? ' class="is-ini"' : ''}>${v}</span>`).join('')}</p>` : ''}</div>`;
    }
  }
};

const bpInit = d => ({ a: { ...BP[d.jenis].awal }, q: null, ph: 'siap', t: 0, sp: 1, guess: null, hit: 0, tot: 0, seen: false });
function bpRender(d, s, n) {
  const J = BP[d.jenis], g = J.geser;
  const seg = ([p, t, o]) => `<div class="bl-set"><span class="bl-lbl" id="bl-${n}-${p}">${t}</span><div class="bl-seg" role="group" aria-labelledby="bl-${n}-${p}">${o.map(([v, x]) => `<button type="button" data-set="${p}" data-v="${v}">${x}</button>`).join('')}</div></div>`;
  return `<div class="bl is-${d.jenis}"><div class="bl-sets">${J.atur().map(seg).join('')}${g ? `<div class="bl-set"><label class="bl-lbl" for="bl-${n}-g">${g[1]}: <b data-r="gv"></b></label><input id="bl-${n}-g" type="range" data-r="g" min="${g[2]}" max="${g[3]}"></div>` : ''}</div>
    <div class="bl-arena"><p class="bp-soal" data-r="soal"></p><div class="bl-lanes is-${J.nama.length}">${J.nama.map((x, i) => `<div class="bl-lane" data-r="lane${i}"><div class="bl-lh"><b class="bp-nama"><i class="bl-dot is-${'abc'[i]}"></i>${x}</b><span class="bl-fin"></span></div><div class="bp-sel" role="img"></div><p class="bp-info"></p></div>`).join('')}</div>
      <div class="bl-key">${J.kunci.map(([c, t]) => `<span><i class="${c}"></i>${t}</span>`).join('')}</div>
      <div class="bl-deck"><div data-r="tebak"><p class="td-q">${J.tanya}</p><div class="bl-row">${J.pilihan.map((x, i) => `<button type="button" class="td-btn is-main" data-g="${i}">${x}</button>`).join('')}<button type="button" class="td-btn is-teks" data-g="">Langsung jalan</button>${g ? '' : '<button type="button" class="td-btn is-teks" data-do="acak">Ganti soal</button>'}</div></div>
        <div data-r="ctl" hidden><div class="bl-row"><span class="bl-clock">Langkah <b data-r="now">0</b> <small data-r="max"></small></span><div class="bl-seg is-sp" role="group" aria-label="Kecepatan">${[[0.3, 'Pelan'], [1, 'Sedang'], [3, 'Cepat']].map(([v, t]) => `<button type="button" data-sp="${v}">${t}</button>`).join('')}</div></div>
          <input type="range" data-r="scrub" min="0" value="0" step="1" aria-label="Geser ke langkah">
          <div class="bl-row"><button type="button" class="td-btn" data-do="pp" data-r="pp"></button><button type="button" class="td-btn" data-do="bk" data-r="bk" aria-label="Mundur satu langkah">← 1</button><button type="button" class="td-btn" data-do="fw" data-r="fw" aria-label="Maju satu langkah">1 →</button><button type="button" class="td-btn" data-do="skip" data-r="skip">Ke hasil</button><button type="button" class="td-btn is-main" data-do="baru" data-r="baru">${g ? 'Tebak lagi' : 'Balapan baru'}</button></div></div></div></div>
    <div class="bl-res" data-r="res" aria-live="polite"></div>
    <sinau-balapan data-n="${n}" hidden></sinau-balapan></div>`;
}
// Dipanggil blPasang (duel.js) saat blok tampil; mengembalikan fungsi untuk berhenti saat blok hilang dari halaman.
function bpPasang(box, n, J, s) {
  const $r = k => box.querySelector(`[data-r="${k}"]`), N = tdAngka;
  let R = [], T = 1, L = [], raf = 0, last = 0, mati = false, tampil = -1;
  const laju = () => T / Math.min(14, Math.max(4, T * .3)) * s.sp; // langkah per detik
  const redup = (k, v) => $r(k).setAttribute('aria-disabled', String(!!v));

  function lukis() {
    const t = Math.floor(s.t); if (t === tampil) return; tampil = t;
    R.forEach((r, i) => {
      const { el, kotak, ingat } = L[i], usai = t >= r.T && s.ph !== 'siap', cepat = Math.min(...R.map(v => v.T));
      J.sel(s.q, r, i, t).forEach(([c, x], k) => { const h = c + '|' + x; if (ingat[k] !== h) { ingat[k] = h; kotak[k].className = c; kotak[k].firstChild.textContent = x; } });
      el.querySelector('.bp-info').textContent = J.info(s.q, r, i, t);
      const fin = el.querySelector('.bl-fin'); fin.textContent = usai ? `${N(r.T)} ${J.satuan}` : ''; fin.className = 'bl-fin' + (usai ? ' is-on' : '') + (r.T === cepat ? ' is-win' : '');
    });
    $r('now').textContent = N(t); $r('scrub').value = t; $r('scrub').setAttribute('aria-valuetext', `Langkah ${t} dari ${T}`);
  }
  function putar(now) {
    if (mati) return;
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000 || 0)); last = now;
    if (s.ph === 'jalan') { s.t = Math.min(T, s.t + dt * laju()); if (s.t >= T) selesai(); }
    lukis(); raf = s.ph === 'jalan' ? requestAnimationFrame(putar) : 0;
  }
  const jalan = () => { if (!raf && !mati) { last = performance.now(); raf = requestAnimationFrame(putar); } };
  function selesai() {
    s.ph = 'selesai'; s.t = T;
    if (!s.seen) {
      s.seen = true;
      const w = J.benar(R); let kata = '';
      if (s.guess != null) { s.tot++; if (s.guess === w) s.hit++; kata = `<p><b>${s.guess === w ? 'Tebakanmu tepat.' : 'Tebakanmu meleset.'} Sejauh ini ${s.hit} dari ${s.tot} tebakan benar.</b></p>`; }
      s.res = J.hasil(s.q, R).replace('</h4>', '</h4>' + kata);
    }
    kontrol();
  }
  function kontrol() {
    const siap = s.ph === 'siap', end = s.t >= T;
    box.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', String(String(s.a[b.dataset.set]) === b.dataset.v)));
    box.querySelectorAll('[data-sp]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.sp === s.sp)));
    if (J.geser) { $r('g').value = s.a[J.geser[0]]; $r('gv').textContent = s.a[J.geser[0]]; }
    $r('tebak').hidden = !siap; $r('ctl').hidden = siap;
    const res = s.seen ? s.res : ''; if ($r('res')._h !== res) $r('res').innerHTML = $r('res')._h = res;
    $r('scrub').max = T; $r('max').textContent = `dari ${N(T)}`;
    $r('pp').textContent = s.ph === 'jalan' ? 'Jeda' : end ? 'Putar ulang' : 'Lanjutkan';
    redup('bk', s.t < 1); redup('fw', end); $r('skip').hidden = s.seen; $r('baru').hidden = !s.seen;
  }
  function bangun() {
    R = J.lari(s.q); T = Math.max(...R.map(r => r.T)); tampil = -1;
    $r('soal').innerHTML = J.tentang(s.q);
    L = R.map((r, i) => {
      const el = $r('lane' + i), kisi = el.querySelector('.bp-sel');
      kisi.style.setProperty('--k', J.kolom());
      kisi.innerHTML = J.sel(s.q, r, i, 0).map(([, , idx]) => `<span><b></b>${idx != null ? `<small>${idx}</small>` : ''}</span>`).join('');
      kisi.setAttribute('aria-label', J.nama[i]);
      return { el, kotak: [...kisi.children], ingat: [] };
    });
  }
  function ulang(baru) {
    if (baru || !s.q) s.q = J.soal(s.a);
    Object.assign(s, { ph: 'siap', t: 0, guess: null, seen: false, res: '' });
    bangun(); kontrol(); lukis();
  }
  const geser = t => { s.t = Math.max(0, Math.min(T, t)); s.ph = 'jeda'; if (s.t >= T) selesai(); kontrol(); lukis(); };
  const LAKU = {
    acak: () => ulang(true), baru: () => { ulang(true); box.querySelector('[data-g="0"]').focus({ preventScroll: true }); }, skip: () => { geser(T); $r('pp').focus({ preventScroll: true }); },
    bk: () => geser(Math.floor(s.t) - 1), fw: () => geser(Math.floor(s.t) + 1),
    pp: () => { if (s.ph === 'jalan') s.ph = 'jeda'; else { if (s.t >= T) s.t = 0; s.ph = 'jalan'; } kontrol(); jalan(); }
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const x = b.dataset;
    if (x.set) { s.a[x.set] = x.v; ulang(true); }
    else if (x.sp) { s.sp = +x.sp; kontrol(); }
    else if (x.do) LAKU[x.do]();
    else if (x.g != null) {
      s.guess = x.g === '' ? null : +x.g; s.ph = 'jalan'; s.t = 0; markInteract(n);
      if (tdDiam()) selesai(); // gerak dikurangi: langsung ke hasil, langkahnya bisa digeser sendiri
      kontrol(); tampil = -1; lukis(); jalan(); $r('pp').focus({ preventScroll: true });
    }
  });
  $r('scrub').addEventListener('input', e => geser(+e.target.value));
  if (J.geser) $r('g').addEventListener('input', e => { s.a[J.geser[0]] = +e.target.value; ulang(true); });
  ulang();
  return () => { mati = true; cancelAnimationFrame(raf); };
}
