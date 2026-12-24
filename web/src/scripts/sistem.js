// Simulasi System Design: { type: "balapan", jenis: "server" | "lb" | "cache" | "db" | "antrean" | "krs", label, title, desc }
// Memakai kerangka balapan.js (tebak, jalankan, jeda, geser, hasil). Satu langkah = satu detik, dan setiap lajur menerima permintaan yang sama.
//
// Semua angka kapasitas adalah contoh yang dibuat sederhana supaya bisa dihitung sendiri, bukan ukuran mesin sungguhan.
// Hitungannya dihitung ulang dengan cara lain di tests/sistem.mjs.
const SL_SABAR = 5; // pengguna menyerah kalau menunggu lebih dari 5 detik
const slN = x => Math.round(x).toLocaleString('id-ID');
const slJumlah = (L, k) => L.reduce((a, f) => a + f[k], 0);
const slDetik = n => n ? `${n} detik` : 'kurang dari 1 detik';

// Kerjakan kelompok permintaan [{ t, n, j }] urut datang dengan kapasitas kap. Yang menunggu terlalu lama dibuang lebih dulu.
function slTahap(kel, t, kap, ongkos = () => 1, sabar = SL_SABAR) {
  const maju = []; let gagal = 0, sisa = kap;
  while (kel.length && t - kel[0].t > sabar) gagal += kel.shift().n;
  while (kel.length) {
    const g = kel[0], o = ongkos(g.j), n = Math.min(g.n, Math.floor(sisa / o + 1e-9)); if (n < 1) break;
    maju.push({ ...g, n }); sisa -= n * o; g.n -= n; if (!g.n) kel.shift();
  }
  return { maju, gagal, layan: slJumlah(maju, 'n'), lama: maju.reduce((a, g) => Math.max(a, t - g.t), 0), kerja: kap - sisa, antre: slJumlah(kel, 'n') };
}
// Ringkasan satu lajur: jumlah berjalan tiap detik, dipakai angka dan grafik
function slRingkas(F, lain) {
  let layan = 0, gagal = 0, lama = 0;
  F.forEach(f => { layan += f.layan; gagal += f.gagal; lama = Math.max(lama, f.lama); Object.assign(f, { tl: layan, tg: gagal }); });
  return { F, T: F.length, layan, gagal, lama, sisa: F[F.length - 1].antre, ...lain };
}
const slSanggup = r => !r.gagal && !r.sisa;
const slSkala = R => { const m = Math.max(...R.flatMap(r => r.F.map(f => f.layan + f.gagal))); R.forEach(r => { r.skala = m; }); return R; };

// ---------- 1. Satu server ke banyak server ----------
const SL_SERVER = [[100], [400], [100, 100, 100, 100]], SL_DETIK = 60, SL_MATI = 20;
function slServer({ p, mati }) {
  return slSkala(SL_SERVER.map(kap => {
    const antre = kap.map(() => []), F = [];
    for (let t = 0; t < SL_DETIK; t++) {
      const hidup = kap.map((_, i) => !(mati && i === 0 && t >= SL_MATI)), N = hidup.filter(Boolean).length; let gagal = 0, urut = 0;
      const mesin = kap.map((k, i) => {
        if (!hidup[i]) { gagal += slJumlah(antre[i], 'n'); antre[i] = []; return { mati: true, layan: 0, lama: 0, antre: 0, sibuk: 0 }; }
        const n = Math.floor(p / N) + (urut++ < p % N ? 1 : 0); if (n) antre[i].push({ t, n });
        const h = slTahap(antre[i], t, k); gagal += h.gagal; return { ...h, sibuk: h.kerja / k * 100 };
      });
      if (!N) gagal += p;
      F.push({ mesin, gagal, layan: slJumlah(mesin, 'layan'), antre: slJumlah(mesin, 'antre'), lama: Math.max(...mesin.map(m => m.lama)) });
    }
    return slRingkas(F, { kap });
  }));
}

// ---------- 2. Load balancer: round robin dan least connection ----------
const SL_LB = { n: 36, ringan: 2, berat: 8, mati: 12, cek: 3 };
function slLb({ dur, kejadian }) {
  const R = ['rr', 'lc'].map(cara => {
    const srv = [[], [], []], F = [], tunggu = []; let giliran = 0, gagal = 0, layan = 0;
    for (let t = 0; t < dur.length || srv.some(s => s.length); t++) {
      const mati = kejadian !== 'sehat' && t >= SL_LB.mati, keluar = kejadian === 'cek' && t >= SL_LB.mati + SL_LB.cek, f = { ke: -1, gagal: 0, layan: 0, lama: 0 };
      if (mati) { f.gagal += srv[1].length; srv[1] = []; }
      if (t < dur.length) {
        const boleh = [0, 1, 2].filter(i => !(keluar && i === 1)); let i;
        if (cara === 'rr') { while (!boleh.includes(giliran % 3)) giliran++; i = giliran++ % 3; }
        else i = boleh.reduce((a, b) => srv[b].length < srv[a].length ? b : a); // yang permintaannya paling sedikit; kalau seri, nomor terkecil
        f.ke = i; if (mati && i === 1) f.gagal++; else srv[i].push({ k: t, d: dur[t], sisa: dur[t] });
      }
      f.srv = srv.map(s => s.map(x => ({ ...x }))); f.mati = mati; f.keluar = keluar;
      srv.forEach(s => { if (!s.length) return; if (s[0].sisa === s[0].d) { tunggu.push(t - s[0].k); f.lama = Math.max(f.lama, t - s[0].k); } if (!--s[0].sisa) { s.shift(); f.layan++; } });
      gagal += f.gagal; layan += f.layan; f.tl = layan; f.tg = gagal; F.push(f);
    }
    return { F, T: F.length, gagal, layan, lama: Math.max(...tunggu), rata: Math.round(tunggu.reduce((a, b) => a + b, 0) / tunggu.length * 10) / 10 };
  });
  const T = Math.max(...R.map(r => r.T));
  R.forEach(r => { r.usai = r.T; while (r.F.length < T) r.F.push({ ...r.F[r.F.length - 1], ke: -1, gagal: 0, layan: 0, srv: [[], [], []] }); r.T = T; });
  return R;
}
const slLbNilai = ([A, B]) => Math.sign(A.gagal - B.gagal || A.rata - B.rata); // -1 = round robin lebih baik, 1 = least connection

// ---------- 3. Cache: LRU dengan TTL ----------
const SL_HAL = 'ABCDEFGH', SL_MS = { cache: 5, db: 100 };
function slCache({ minta, ubah, k, ttl }) {
  return [0, k].map(muat => {
    const versi = Array(SL_HAL.length).fill(0); let isi = [], db = 0, basi = 0, ms = 0; // isi = halaman tersimpan, paling lama tidak dipakai di depan
    const F = minta.map((h, t) => {
      if (ubah[t] != null) versi[ubah[t]]++;
      isi = isi.filter(x => t - x.t < ttl);
      const ada = isi.find(x => x.h === h), lama = !!ada && ada.v !== versi[h];
      if (ada) { isi = isi.filter(x => x !== ada).concat(ada); basi += lama; ms += SL_MS.cache; }
      else { db++; ms += SL_MS.db + (muat ? SL_MS.cache : 0); if (muat) { isi = isi.concat({ h, t, v: versi[h] }); if (isi.length > muat) isi = isi.slice(1); } }
      return { h, kena: !!ada, basi: lama, isi: isi.map(x => ({ h: x.h, sisa: ttl - (t - x.t) })), db, tb: basi, ubah: ubah[t] };
    });
    return { F, T: F.length, db, basi, rata: Math.round(ms / minta.length), muat };
  });
}

// ---------- 4. Basis data: satu mesin, replika, shard ----------
const SL_DB = { kerja: 1000, bacaIndex: 1, bacaPenuh: 20, tulis: 2, tulisIndex: 3, n: 3 };
function slDb({ p, baca, index }) {
  const b = baca / 100, r = b * (index ? SL_DB.bacaIndex : SL_DB.bacaPenuh), w = (1 - b) * (index ? SL_DB.tulisIndex : SL_DB.tulis), n = SL_DB.n;
  return slSkala([[1, r, w], [n, r / n, w], [n, r / n, w / n]].map(([mesin, br, tl]) => {
    const kap = Math.floor(SL_DB.kerja / (br + tl) + 1e-9), kel = [], F = [];
    for (let t = 0; t < 30; t++) { kel.push({ t, n: p }); F.push(slTahap(kel, t, kap)); }
    return slRingkas(F, { mesin, kap, baca: br / (br + tl) * 100, sibuk: p * (br + tl) / SL_DB.kerja * 100 });
  }));
}

// ---------- 5. Antrean pesan ----------
const SL_EMAIL = 10; // email per detik tiap pengirim
function slAntrean({ ramai, w, gangguan }) {
  return slSkala([SL_SABAR, Infinity].map(sabar => {
    const kel = [], F = [];
    for (let t = 0; t < SL_DETIK; t++) {
      kel.push({ t, n: t < 5 ? ramai : 2 });
      const mati = gangguan && t >= 5 && t < 15, h = slTahap(kel, t, mati ? 0 : w * SL_EMAIL, undefined, sabar); F.push({ ...h, mati });
    }
    return slRingkas(F, { w });
  }));
}

// ---------- 6. Studi kasus: KRS online ----------
const SL_KRS = { koin: 10, web: 150, email: 50, baca: .8, kena: .9, harga: { cache: 2, replika: 2, antrean: 1 } };
const slKrsMasuk = t => t < 20 ? 1000 : t < 40 ? 500 : 200;
const slKrsBiaya = a => a.web + (a.cache ? SL_KRS.harga.cache : 0) + a.replika * SL_KRS.harga.replika + (a.antrean ? SL_KRS.harga.antrean : 0);
function slKrs(a) {
  const web = [], db = [], email = [], F = [], K = SL_KRS;
  const ongkos = j => j === 'baca' ? (a.index ? SL_DB.bacaIndex : SL_DB.bacaPenuh) / (1 + a.replika) : a.index ? SL_DB.tulisIndex : SL_DB.tulis;
  for (let t = 0; t < SL_DETIK; t++) {
    const m = slKrsMasuk(t), b = Math.round(m * K.baca); web.push({ t, n: b, j: 'baca' }, { t, n: m - b, j: 'ambil' });
    const W = slTahap(web, t, a.web * K.web); let layan = 0, lama = 0; const selesai = g => { layan += g.n; lama = Math.max(lama, t - g.t); };
    W.maju.forEach(g => { const kena = a.cache && g.j === 'baca' ? Math.round(g.n * K.kena) : 0; if (kena) selesai({ ...g, n: kena }); if (g.n > kena) db.push({ ...g, n: g.n - kena }); });
    const D = slTahap(db, t, SL_DB.kerja, ongkos);
    D.maju.forEach(g => { if (g.j === 'baca' || a.antrean) selesai(g); if (g.j === 'ambil') email.push({ ...g }); });
    const E = slTahap(email, t, K.email, undefined, a.antrean ? Infinity : SL_SABAR); if (!a.antrean) E.maju.forEach(selesai);
    F.push({ layan, lama, gagal: W.gagal + D.gagal + E.gagal, antre: W.antre + D.antre + (a.antrean ? 0 : E.antre),
      tahap: [W, D, E].map((h, i) => ({ antre: h.antre, gagal: h.gagal, sibuk: h.kerja / [a.web * K.web, SL_DB.kerja, K.email][i] * 100 })) });
  }
  const r = slRingkas(F), per = [0, 1, 2].map(i => F.reduce((s, f) => s + f.tahap[i].gagal, 0));
  return Object.assign(r, { per, sempit: per.indexOf(Math.max(...per)), biaya: slKrsBiaya(a) });
}
let slMurah = 0; // biaya terendah yang membuat semua mahasiswa terlayani, dicari dengan mencoba semua susunan
function slKrsMurah() {
  if (!slMurah) { slMurah = 99; for (let web = 1; web <= 10; web++) for (const replika of [0, 1, 2]) for (const cache of [false, true]) for (const antrean of [false, true]) { const a = { web, replika, cache, antrean, index: true }, b = slKrsBiaya(a); if (b < slMurah && !slKrs(a).gagal) slMurah = b; } }
  return slMurah;
}

// ---------- Gambar lajur ----------
const slBaris = (nama, gaya = '') => `<div data-k${gaya && ` style="${gaya}"`}><span>${nama}</span><i></i><b></b></div>`;
const slAngka = L => `<div class="sl-angka">${L.map(x => `<p data-k><b></b> ${x}</p>`).join('')}</div>`;
const slGrafik = r => `<div class="sl-graf">${r.F.map(f => `<i data-k style="--h:${(f.layan / r.skala * 100).toFixed(1)}%;--g:${(f.gagal / r.skala * 100).toFixed(1)}%"></i>`).join('')}</div>`;
const slMesin = (m, siap) => siap ? ['sl-baris', 'siap', 0, 0] : m.mati ? ['sl-baris is-mati', 'mati', 0, 0] : m.antre ? ['sl-baris is-penuh', `antre ${slN(m.antre)}`, 0, 100] : ['sl-baris is-jalan', `${slN(m.sibuk)}% sibuk`, 0, Math.min(100, m.sibuk)];
const slSelAngka = L => L.map(([x, c]) => [c && x ? 'is-buruk' : '', slN(x)]);
const slSelGrafik = (r, t) => r.F.map((_, k) => [k < t ? 'is-on' : '', '']);
const slHitung = (r, t) => { const f = t ? r.F[t - 1] : { tl: 0, tg: 0, antre: 0 }; return slSelAngka([[f.tl], [f.tg, true], [f.antre]]); };
const SL_KUNCI = [['is-layan', 'dilayani'], ['is-gagal', 'gagal'], ['is-off', 'grafik: satu batang tiap detik']];
const slLencana = r => r.gagal ? `${slN(r.gagal)} gagal` : r.sisa ? `${slN(r.sisa)} menunggu` : 'semua dilayani';
const slJuara = R => { const m = Math.min(...R.map(r => r.gagal + r.sisa)); return R.map(r => r.gagal + r.sisa === m); };
const slUmum = { kelas: 'is-sl', waktu: 'Detik', satuan: 'detik', kolom: () => 1, lencana: slLencana, juara: slJuara, kunci: SL_KUNCI };
const slInfo = f => f.antre ? `Yang baru dilayani menunggu ${slDetik(f.lama)}.` : f.gagal ? `${slN(f.gagal)} permintaan gagal di detik ini.` : 'Semua permintaan langsung dilayani.';

Object.assign(BP, {
  server: {
    ...slUmum, nama: ['1 server kecil', '1 server besar', '4 server kecil'], pendek: ['1 kecil', '1 besar', '4 kecil'],
    awal: { p: 300, mati: 'tidak' },
    geser: ['p', 'Permintaan tiap detik', 50, 600, 50],
    atur: () => [['mati', 'Kejadian', [['tidak', 'Semua sehat'], ['ya', `Satu server mati setelah detik ${SL_MATI}`]]]],
    soal: a => ({ p: a.p, mati: a.mati === 'ya' }),
    tentang: q => `<b class="bp-x">${q.p}</b> permintaan tiap detik${q.mati ? `, dan satu server mati setelah detik ${SL_MATI}` : ''}`,
    tanya: 'Susunan mana yang melayani semua permintaan tanpa ada yang gagal?', pilihan: ['Ketiganya', '1 besar dan 4 kecil', 'Hanya 4 kecil', 'Tidak ada'],
    benar: R => { const s = R.map(slSanggup); return s[0] ? 0 : s[1] ? 1 : s[2] ? 2 : 3; },
    lari: slServer,
    rupa: (q, r) => r.kap.map((_, i) => slBaris(r.kap.length > 1 ? `Server ${i + 1}` : 'Server')).join('') + slAngka(['dilayani', 'gagal', 'menunggu']) + slGrafik(r),
    sel: (q, r, i, t) => (t ? r.F[t - 1].mesin : r.kap).map(m => slMesin(m, !t)).concat(slHitung(r, t), slSelGrafik(r, t)),
    info: (q, r, i, t) => t ? r.F[t - 1].mesin.every(m => m.mati) ? 'Server satu-satunya mati, jadi semua permintaan gagal.' : slInfo(r.F[t - 1]) : `Sanggup ${slN(r.kap.reduce((a, b) => a + b))} permintaan tiap detik.`,
    hasil(q, R) {
      const [K, B, E] = R, s = R.filter(slSanggup).length, teks = (r, kap) => slSanggup(r) ? `Kapasitasnya ${kap} tiap detik, cukup untuk ${q.p} permintaan.` : r.gagal ? `${q.p > kap ? `Yang datang ${q.p}, yang sanggup dikerjakan hanya ${kap} tiap detik. Antreannya terus bertambah sampai pengguna menunggu lebih dari ${SL_SABAR} detik dan menyerah.` : ''}` : 'Antreannya masih bertambah saat simulasi berhenti.';
      const mati = (r, kap) => `${q.p > kap ? teks(r, kap) + ' ' : ''}Setelah detik ${SL_MATI} tidak ada server lain yang bisa menggantikan, jadi semua permintaan gagal.`, tiga = q.mati ? 300 : 400;
      return `<h4>${s === 3 ? 'Ketiganya sanggup' : s ? `Yang sanggup: ${s === 2 ? '1 server besar dan 4 server kecil' : '4 server kecil'}` : 'Tidak ada yang sanggup'}</h4>` +
        bpHasil(0, '1 server kecil', slLencana(K), q.mati ? mati(K, 100) : teks(K, 100)) +
        bpHasil(1, '1 server besar', slLencana(B), q.mati ? mati(B, 400) : teks(B, 400)) +
        bpHasil(2, '4 server kecil', slLencana(E), q.mati ? `Tiga server yang tersisa masih sanggup 300 permintaan tiap detik. ${slSanggup(E) ? `Itu cukup untuk ${q.p}, jadi pengguna tidak merasakan gangguan.` : `Yang datang ${q.p}, jadi antreannya bertambah dan sebagian gagal.`}` : teks(E, tiga));
    }
  },

  lb: {
    ...slUmum, nama: ['Round robin', 'Least connection'], pendek: ['Round robin', 'Least connection'], kunci: [['is-on', 'sedang dikerjakan'], ['is-ok', 'menunggu, ringan'], ['is-mv', 'menunggu, berat'], ['is-off', 'angka: sisa detik']],
    awal: { isi: 'campur', kejadian: 'sehat' },
    atur: () => [['isi', 'Isi permintaan', [['campur', 'Ada yang berat'], ['sama', 'Semua ringan']]], ['kejadian', 'Kejadian', [['sehat', 'Semua sehat'], ['mati', 'Server 2 mati'], ['cek', 'Server 2 mati, ada health check']]]],
    soal(a) { const n = SL_LB.n, berat = new Set(a.isi === 'campur' ? blKocok(Array.from({ length: n }, (_, i) => i)).slice(0, 5) : []); return { dur: Array.from({ length: n }, (_, i) => berat.has(i) ? SL_LB.berat : SL_LB.ringan), kejadian: a.kejadian }; },
    tentang: q => `<b class="bp-x">${q.dur.length}</b> permintaan, satu tiap detik, dibagi ke 3 server${q.kejadian === 'sehat' ? '' : `. Server 2 mati setelah detik ${SL_LB.mati}`}`,
    tanya: 'Cara membagi mana yang hasilnya lebih baik?', pilihan: ['Round robin', 'Least connection', 'Sama saja'],
    benar: R => { const n = slLbNilai(R); return n < 0 ? 0 : n > 0 ? 1 : 2; },
    juara: R => { const n = slLbNilai(R); return [n <= 0, n >= 0]; },
    lencana: r => r.gagal ? `${r.gagal} gagal` : `tunggu ${bpKoma(r.rata)} detik`,
    lari: slLb,
    rupa: () => [1, 2, 3].map(i => `${slBaris(`Server ${i}`)}<div class="sl-slot">${'<span data-k><b></b></span>'.repeat(8)}</div>`).join('') + slAngka(['selesai', 'gagal', 'menunggu']),
    sel(q, r, i, t) {
      const f = t ? r.F[t - 1] : null;
      return [0, 1, 2].flatMap(s => {
        const isi = f ? f.srv[s] : [], mati = f && f.mati && s === 1;
        return [[`sl-baris is-lb${mati ? ' is-mati' : f && f.ke === s ? ' is-tuju' : ''}`, !f ? 'siap' : mati ? (f.keluar ? 'dilewati' : 'mati') : isi.length ? `${isi.length} permintaan` : 'kosong'],
          ...Array.from({ length: 8 }, (_, k) => isi[k] ? [k ? isi[k].d === SL_LB.berat ? 'is-mv' : 'is-ok' : 'is-on', k === 7 && isi.length > 8 ? `+${isi.length - 7}` : isi[k].sisa] : ['is-kosong', ''])];
      }).concat(slSelAngka([[f ? f.tl : 0], [f ? f.tg : 0, true], [f ? f.srv.reduce((a, s) => a + Math.max(0, s.length - 1), 0) : 0]]));
    },
    info(q, r, i, t) {
      if (!t) return i ? 'Pilih server yang permintaannya paling sedikit' : 'Bergiliran: 1, 2, 3, lalu kembali ke 1';
      const f = r.F[t - 1]; if (f.ke < 0) return t > r.usai ? 'Semua permintaan sudah selesai.' : 'Tidak ada permintaan baru, tinggal menyelesaikan antrean.';
      return `Permintaan ${t} (${q.dur[t - 1]} detik) dikirim ke server ${f.ke + 1}${f.mati && f.ke === 1 ? ', dan gagal' : ''}.`;
    },
    hasil(q, R) {
      const n = slLbNilai(R), [A, B] = R, w = r => `${r.gagal ? `${r.gagal} gagal, ` : ''}tunggu ${bpKoma(r.rata)} detik`, campur = q.dur.includes(SL_LB.berat);
      const mati = q.kejadian === 'mati', cek = q.kejadian === 'cek';
      return `<h4>${n ? `${n < 0 ? 'Round robin' : 'Least connection'} lebih baik` : 'Hasilnya sama'}</h4>` +
        bpHasil(0, 'Round robin', w(A), mati ? 'Giliran untuk server 2 tetap dikirim ke server 2, jadi sekitar sepertiga permintaan sesudah itu gagal.' : `Permintaan dibagi sama banyak tanpa melihat isinya. ${campur ? 'Server yang kebetulan mendapat permintaan berat tetap diberi giliran, walaupun antreannya panjang.' : 'Karena semua permintaan sama ringan, pembagian ini sudah adil.'}`) +
        bpHasil(1, 'Least connection', w(B), mati ? 'Server yang mati selalu terlihat kosong, jadi justru sering dipilih. Tanpa health check, cara ini bisa membuat lebih banyak permintaan gagal.' : `Permintaan dikirim ke server yang sedang menangani paling sedikit. ${campur ? 'Server yang sibuk dengan permintaan berat jadi lebih jarang dipilih. Yang dihitung banyaknya permintaan, bukan beratnya, jadi pilihannya tidak selalu tepat.' : 'Kalau semua permintaan sama ringan, tidak ada bedanya dengan bergiliran.'}`) +
        `<p>${mati ? 'Coba nyalakan health check. Load balancer akan berhenti mengirim ke server 2 beberapa detik setelah server itu mati.' : cek ? `Health check butuh ${SL_LB.cek} detik untuk menyadari server 2 mati. Hanya permintaan di sekitar waktu itu yang gagal.` : `Ganti soal beberapa kali. ${campur ? 'Least connection biasanya lebih baik, tetapi tidak selalu.' : ''}`}</p>`;
    }
  },

  cache: {
    ...slUmum, nama: ['Tanpa cache', 'Dengan cache'], pendek: ['Tanpa', 'Dengan'], kunci: [['is-ok', 'dijawab cache'], ['is-mv', 'ke basis data'], ['is-on', 'dijawab cache, tetapi isinya sudah lama']],
    awal: { pola: 'ramai', k: 4, ttl: 20 },
    atur: () => [['pola', 'Halaman yang dibuka', [['ramai', 'Beberapa paling ramai'], ['rata', 'Merata']]], ['k', 'Muatan cache', [[2, '2 halaman'], [4, '4 halaman'], [8, '8 halaman']]], ['ttl', 'Disimpan selama (TTL)', [[5, '5 detik'], [20, '20 detik'], [60, '60 detik']]]],
    soal(a) {
      const bobot = a.pola === 'ramai' ? [16, 10, 5, 3, 2, 1, 1, 1] : Array(8).fill(1), kantong = bobot.flatMap((b, h) => Array(b).fill(h));
      return { minta: Array.from({ length: SL_DETIK }, () => kantong[bpAcak(kantong.length)]), ubah: { 15: 0, 30: 1, 45: 0 }, k: +a.k, ttl: +a.ttl };
    },
    tentang: q => `<b class="bp-x">${q.minta.length}</b> orang membuka 8 halaman (A sampai H), satu tiap detik`,
    tanya: 'Dengan cache, berapa permintaan yang tetap sampai ke basis data?', pilihan: ['20 atau kurang', '21 sampai 40', 'Lebih dari 40'],
    benar: R => R[1].db <= 20 ? 0 : R[1].db <= 40 ? 1 : 2,
    juara: R => { const m = Math.min(...R.map(r => r.rata)); return R.map(r => r.rata === m); },
    lencana: r => `${r.db} ke basis data`,
    lari: slCache,
    rupa: (q, r) => `${slBaris('Diminta')}${r.muat ? `<div class="sl-slot is-cache">${'<span data-k><b></b></span>'.repeat(r.muat)}</div>` : '<p class="sl-kosong">Tidak ada tempat simpan. Setiap permintaan menghitung ulang di basis data.</p>'}${slAngka(['ke basis data', 'dijawab cache', 'data lama'])}<div class="sl-pita">${'<i data-k></i>'.repeat(r.T)}</div>`,
    sel(q, r, i, t) {
      const f = t ? r.F[t - 1] : null;
      return [['sl-baris is-teks', f ? `Halaman ${SL_HAL[f.h]}` : 'siap'], ...Array.from({ length: r.muat }, (_, k) => { const x = f && f.isi[k]; return x ? [x.h === f.h ? 'is-on' : 'is-ok', `${SL_HAL[x.h]} ${x.sisa}`] : ['is-kosong', '']; }),
        ...slSelAngka([[f ? f.db : 0], [f ? t - f.db : 0], [f ? f.tb : 0, true]]), ...r.F.map((x, k) => [k < t ? x.basi ? 'is-on' : x.kena ? 'is-ok' : 'is-mv' : '', ''])];
    },
    info(q, r, i, t) {
      if (!t) return i ? 'Angka di kotak: sisa detik sebelum isinya dibuang' : 'Setiap permintaan dikerjakan basis data';
      const f = r.F[t - 1], n = SL_HAL[f.h];
      return f.basi ? `Halaman ${n} ada di cache, tetapi datanya sudah berubah.` : f.kena ? `Halaman ${n} ada di cache (${SL_MS.cache} ms).` : `Halaman ${n} ${i ? 'tidak ada di cache, ambil' : 'diambil'} dari basis data (${SL_MS.db + (i ? SL_MS.cache : 0)} ms).${f.ubah != null ? ` Data halaman ${SL_HAL[f.ubah]} baru saja berubah.` : ''}`;
    },
    hasil(q, R) {
      const [A, B] = R, hemat = Math.round((1 - B.db / A.db) * 100);
      return `<h4>Beban basis data turun ${hemat}%</h4>` +
        bpHasil(0, 'Tanpa cache', `rata-rata ${A.rata} ms`, `Semua ${A.db} permintaan sampai ke basis data, walaupun halaman yang sama diminta berkali-kali.`) +
        bpHasil(1, 'Dengan cache', `rata-rata ${B.rata} ms`, `${B.db} permintaan sampai ke basis data, ${A.db - B.db} dijawab dari cache. ${B.basi ? `${B.basi} jawaban berisi data lama, karena halamannya berubah saat salinannya masih disimpan.` : 'Tidak ada jawaban yang berisi data lama.'}`) +
        bpTabel('Permintaan yang sama dengan pengaturan lain', ['Muatan', 'TTL 5', 'TTL 20', 'TTL 60'], [2, 4, 8].map(k => [`${k} halaman`, ...[5, 20, 60].map(ttl => { const r = slCache({ ...q, k, ttl })[1]; return `${r.db} ke DB, ${r.basi} lama`; })]), 'TTL yang panjang mengurangi beban basis data, tetapi menambah kemungkinan pengguna melihat data lama.');
    }
  },

  db: {
    ...slUmum, nama: ['1 mesin', '1 utama + 2 replika', '3 shard'], pendek: ['1 mesin', 'Replika', 'Shard'], kunci: [['is-baca', 'kerja membaca'], ['is-tulis', 'kerja menulis'], ...SL_KUNCI.slice(0, 2)],
    awal: { p: 1200, baca: 90, index: 'ya' },
    geser: ['p', 'Permintaan tiap detik', 100, 2000, 100],
    atur: () => [['baca', 'Isi permintaan', [[90, '90% membaca'], [50, 'Separuh menulis'], [10, '90% menulis']]], ['index', 'Index di kolom pencarian', [['ya', 'Ada'], ['tidak', 'Tidak ada']]]],
    soal: a => ({ p: a.p, baca: +a.baca, index: a.index === 'ya' }),
    tentang: q => `<b class="bp-x">${slN(q.p)}</b> permintaan tiap detik, ${q.baca}% membaca, ${q.index ? 'dengan' : 'tanpa'} index`,
    tanya: 'Susunan mana yang sanggup melayani semuanya?', pilihan: ['Ketiganya', 'Replika dan shard', 'Hanya shard', 'Tidak ada'],
    benar: R => { const s = R.map(slSanggup); return s[0] ? 0 : s[1] ? 1 : s[2] ? 2 : 3; },
    lari: slDb,
    rupa: (q, r, i) => Array.from({ length: r.mesin }, (_, k) => slBaris(i === 0 ? 'Mesin' : i === 2 ? `Shard ${k + 1}` : k ? `Replika ${k}` : 'Utama', `--r:${r.baca.toFixed(1)}%`)).join('') + slAngka(['dilayani', 'gagal', 'menunggu']) + slGrafik(r),
    sel: (q, r, i, t) => Array.from({ length: r.mesin }, () => t ? [`sl-baris is-campur${r.sibuk > 100.001 ? ' is-penuh' : ' is-jalan'}`, `${slN(r.sibuk)}% beban`, 0, Math.min(100, r.sibuk)] : ['sl-baris is-campur', 'siap', 0, 0]).concat(slHitung(r, t), slSelGrafik(r, t)),
    info: (q, r, i, t) => t ? slInfo(r.F[t - 1]) : ['Semua dibaca dan ditulis di satu tempat', 'Membaca dibagi tiga, menulis diulang di semua mesin', 'Datanya dibagi tiga, setiap mesin memegang sepertiga'][i],
    hasil(q, R) {
      const [A, B, C] = R, s = R.filter(slSanggup).length, l = r => `sanggup ${slN(r.kap)} tiap detik`, b = r => `${slN(r.sibuk)}%`;
      const tanpa = q.index ? null : slDb({ ...q, index: true });
      return `<h4>${s === 3 ? 'Ketiganya sanggup' : s === 2 ? 'Yang sanggup: replika dan shard' : s ? 'Hanya shard yang sanggup' : 'Tidak ada yang sanggup'}</h4>` +
        bpHasil(0, '1 mesin', l(A), `Bebannya ${b(A)} dari kemampuan satu mesin.`) +
        bpHasil(1, '1 utama + 2 replika', l(B), `Beban tiap mesin ${b(B)}. Pekerjaan membaca terbagi tiga, tetapi setiap perubahan data harus ditulis di ketiga mesin. ${q.baca === 10 ? 'Karena hampir semuanya menulis, replika nyaris tidak menolong.' : q.baca === 90 ? 'Karena hampir semuanya membaca, replika sangat menolong.' : ''}`) +
        bpHasil(2, '3 shard', l(C), `Beban tiap mesin ${b(C)}. Membaca dan menulis sama-sama terbagi tiga, karena setiap mesin hanya memegang sepertiga data.`) +
        (tanpa ? `<p><b>Periksa index dulu.</b> Tanpa index, setiap pencarian membaca seluruh tabel. Dengan index, satu mesin saja sanggup ${slN(tanpa[0].kap)} permintaan tiap detik, dari ${slN(A.kap)} tanpa index.</p>` : '');
    }
  },

  antrean: {
    ...slUmum, nama: ['Langsung dikirim', 'Lewat antrean'], pendek: ['Langsung', 'Antrean'], tetap: true, kunci: [['is-layan', 'email terkirim'], ...SL_KUNCI.slice(1)],
    awal: { ramai: 40, w: 1, gangguan: 'tidak' },
    atur: () => [['ramai', 'Pesanan di 5 detik pertama', [[15, '15 tiap detik'], [40, '40 tiap detik']]], ['w', 'Pengirim email', [[1, '1'], [2, '2'], [3, '3']]], ['gangguan', 'Kejadian', [['tidak', 'Lancar'], ['ya', 'Layanan email mati 10 detik']]]],
    soal: a => ({ ramai: +a.ramai, w: +a.w, gangguan: a.gangguan === 'ya' }),
    tentang: q => `<b class="bp-x">${q.ramai}</b> pesanan tiap detik selama 5 detik, lalu 2 tiap detik. Setiap pesanan butuh satu email`,
    tanya: 'Dengan antrean, email yang paling terlambat datang berapa lama sesudah pesanannya?', pilihan: ['5 detik atau kurang', '6 sampai 15 detik', 'Lebih dari 15 detik'],
    benar: R => R[1].lama <= 5 ? 0 : R[1].lama <= 15 ? 1 : 2,
    lari: slAntrean,
    rupa: (q, r, i) => slBaris(i ? 'Antrean' : 'Pengguna') + Array.from({ length: r.w }, (_, k) => slBaris(`Pengirim ${k + 1}`)).join('') + slAngka(['email terkirim', 'gagal', 'menunggu']) + slGrafik(r),
    sel(q, r, i, t) {
      const f = t ? r.F[t - 1] : null, kap = SL_EMAIL;
      return [['sl-baris is-teks' + (f && f.antre && !i ? ' is-penuh' : ''), !f ? 'siap' : f.antre ? i ? `${slN(f.antre)} pesan` : `${slN(f.antre)} menunggu` : 'kosong'],
        ...Array.from({ length: r.w }, (_, k) => { const n = f ? Math.min(kap, Math.max(0, f.layan - k * kap)) : 0; return slMesin(f && f.mati ? { mati: true } : { antre: 0, sibuk: n / kap * 100 }, !f); }), ...slHitung(r, t), ...slSelGrafik(r, t)];
    },
    info(q, r, i, t) {
      if (!t) return i ? 'Pesanan dicatat, pengguna langsung selesai, email menyusul' : 'Pengguna menunggu sampai emailnya terkirim';
      const f = r.F[t - 1]; return f.mati ? i ? 'Layanan email mati. Pesannya aman di antrean.' : 'Layanan email mati. Pengguna terus menunggu.' : f.antre || f.lama ? `Email yang terkirim sekarang: pesanan ${slDetik(f.lama)} lalu.` : 'Email langsung terkirim.';
    },
    hasil(q, R) {
      const [A, B] = R;
      return `<h4>Email paling terlambat ${slDetik(B.lama)}</h4>` +
        bpHasil(0, 'Langsung dikirim', A.gagal ? `${slN(A.gagal)} pesanan gagal` : 'tidak ada yang gagal', A.gagal ? `Pengguna ikut menunggu giliran email. Yang menunggu lebih dari ${SL_SABAR} detik menyerah, dan pesanannya hilang.` : `Pengguna menunggu paling lama ${slDetik(A.lama)}. Masih bisa diterima, karena lonjakannya kecil dibanding jumlah pengirim.`) +
        bpHasil(1, 'Lewat antrean', 'tidak ada yang gagal', `Pengguna selesai begitu pesanannya dicatat. Lonjakannya ditampung antrean, lalu dikerjakan ${B.w} pengirim dengan kecepatan ${B.w * SL_EMAIL} email tiap detik.${q.gangguan ? ' Selama layanan email mati, pesannya menunggu dan tidak hilang.' : ''}`) +
        bpTabel('Kalau jumlah pengirimnya diubah', ['Pengirim', 'Gagal tanpa antrean', 'Email paling terlambat'], [1, 2, 3].map(w => { const [a, b] = slAntrean({ ...q, w }); return [w, slN(a.gagal), slDetik(b.lama)]; }), 'Antrean tidak mempercepat pengiriman. Antrean membuat pengguna tidak ikut menunggu.');
    }
  },

  krs: {
    ...slUmum, nama: ['Sistem KRS rancanganmu'], pendek: ['Sistem'],
    awal: { web: 4, index: 'tidak', cache: 'tidak', replika: 0, antrean: 'tidak' },
    geser: ['web', 'Server web (1 koin tiap server)', 1, 10, 1],
    atur: () => [['index', 'Index jadwal (gratis)', [['tidak', 'Tidak'], ['ya', 'Ya']]], ['cache', 'Cache jadwal (2 koin)', [['tidak', 'Tidak'], ['ya', 'Ya']]], ['replika', 'Replika (2 koin tiap mesin)', [[0, '0'], [1, '1'], [2, '2']]], ['antrean', 'Email lewat antrean (1 koin)', [['tidak', 'Tidak'], ['ya', 'Ya']]]],
    soal: a => ({ web: a.web, replika: +a.replika, index: a.index === 'ya', cache: a.cache === 'ya', antrean: a.antrean === 'ya' }),
    boleh: q => slKrsBiaya(q) <= SL_KRS.koin,
    tentang: q => { const b = slKrsBiaya(q); return `Biaya <b class="bp-x">${b}</b> dari ${SL_KRS.koin} koin${b > SL_KRS.koin ? `. Kurangi ${b - SL_KRS.koin} koin dulu` : ''}`; },
    tanya: 'KRS dibuka: 1.000 permintaan tiap detik. Apakah rancanganmu kuat?', pilihan: ['Kuat', 'Ada yang gagal'],
    benar: R => R[0].gagal ? 1 : 0,
    juara: R => [!R[0].gagal],
    lari: q => slSkala([slKrs(q)]),
    rupa: (q, r) => slBaris(`Web ×${q.web}`) + slBaris(q.replika ? `Basis data ×${1 + q.replika}` : 'Basis data') + slBaris(q.antrean ? 'Antrean email' : 'Email') + slAngka(['dilayani', 'gagal', 'menunggu']) + slGrafik(r),
    sel(q, r, i, t) { const f = t ? r.F[t - 1] : null; return [0, 1, 2].map(k => f && k === 2 && q.antrean && f.tahap[2].antre ? ['sl-baris is-jalan', `${slN(f.tahap[2].antre)} pesan`, 0, 100] : slMesin(f && f.tahap[k], !f)).concat(slHitung(r, t), slSelGrafik(r, t)); },
    info: (q, r, i, t) => t ? slInfo(r.F[t - 1]) : `Detik 1 sampai 20: 1.000 permintaan. Sampai 40: 500. Sesudahnya: 200. Dari semuanya, ${SL_KRS.baca * 100}% melihat jadwal dan sisanya mengambil kelas.`,
    hasil(q, R) {
      const [r] = R, m = slKrsMurah(), n = ['Server web', 'Basis data', 'Pengiriman email'][r.sempit];
      const saran = [`${q.web} server web hanya sanggup ${slN(q.web * SL_KRS.web)} permintaan tiap detik. Tambah server web.`,
        q.index ? 'Kurangi pekerjaan basis data: simpan jadwal di cache, atau tambah replika untuk pekerjaan membaca.' : 'Setiap kali jadwal dibuka, seluruh tabel dibaca. Pasang index dulu, karena gratis.',
        `Setiap pengambilan kelas menunggu emailnya terkirim, padahal hanya sanggup ${SL_KRS.email} email tiap detik. Pindahkan email ke antrean.`][r.sempit];
      return `<h4>${r.gagal ? `${slN(r.gagal)} permintaan gagal` : 'Semua mahasiswa terlayani'}</h4>` +
        bpHasil(0, r.gagal ? `Yang paling sesak: ${n}` : `Biaya ${r.biaya} koin`, r.gagal ? `${slN(r.per[r.sempit])} gagal di sini` : `tunggu paling lama ${slDetik(r.lama)}`, r.gagal ? saran : r.biaya > m ? `Rancanganmu kuat, tetapi masih ada yang lebih murah: ${m} koin. Coba cari.` : 'Ini rancangan termurah yang kuat untuk beban ini.') +
        bpTabel('Permintaan yang gagal di tiap bagian', ['Bagian', 'Gagal'], ['Server web', 'Basis data', 'Email'].map((x, i) => [x, slN(r.per[i])]), r.gagal ? 'Setelah satu bagian diperbaiki, permintaan yang tadinya berhenti di sana sampai ke bagian berikutnya. Jalankan lagi, karena yang sesak bisa berpindah.' : 'Tidak ada bagian yang sesak terlalu lama.');
    }
  }
});
