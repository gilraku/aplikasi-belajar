// Tes simulator Bahasa Indonesia P12–P15 (lab-susun, lab-revisi, lab-sitasi, dan pemeriksa esai) tanpa browser.
// 1) Susun: urutan tampil bukan jawabannya, urutan benar diterima, kalimat sumbang dan urutan salah ditolak.
// 2) Revisi: potongan bermasalah harus ditemukan dulu, tepat satu revisi benar, dan revisi yang benar lolos pemeriksa bahasa.
// 3) Sitasi: berbagai bentuk sitasi dikenali, kesalahan yang disengaja ditemukan, teks yang benar tidak diberi temuan palsu.
// 4) Pemeriksa esai melewati daftar pustaka; masukan acak tidak membuat galat dan HTML selalu di-escape.
// Jalankan: node tests/bindo-esai.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

let fail = 0;
const bad = (...m) => { fail++; console.error('✗', ...m); };
const req = createRequire(path.resolve('../sumber/build.js'));
const { lib } = req('./build.js');
const BI = lib.find(c => c.id === 'bahasa-indonesia');
const sim = (id, type) => {
  const b = ((BI.meetings.find(x => x.id === id) || {}).simulator || []).find(x => x.type === type);
  if (!b) { console.error(type, 'tidak ada di Simulator BIndo', id); process.exit(1); }
  return b;
};
const dS = sim('p12', 'lab-susun'), dR = sim('p13', 'lab-revisi'), dC = sim('p14', 'lab-sitasi'), dP = sim('p15', 'lab-periksa');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ctx = { esc, rich: s => String(s), act: () => '', document: { addEventListener() {} }, BLOCKS: {}, window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve('src/scripts/labs.js'), 'utf8') + ';this.LABS = LABS; this.acak = susunAcak; this.P = periksaTeks; this.C = sitasiPeriksa; this.ST = sitasiTeks; this.SP = sitasiPustaka;', ctx);
const { LABS } = ctx;
const dBahasa = { ...dP, bersitasi: null }; // potongan paragraf: hanya aturan bahasanya, bukan kelengkapan Tugas 2

// 1) susun
{
  const L = LABS['lab-susun'];
  dS.items.forEach((it, i) => {
    const n = it.kal.length, a = Array.from(ctx.acak(it, i));
    if ([...a].sort((x, y) => x - y).join() !== Array.from({ length: n + 1 }, (_, k) => k).join()) bad('lab-susun', it.nama, 'urutan acak tidak lengkap', a);
    if (a.filter(x => x < n).every((x, k) => x === k)) bad('lab-susun', it.nama, 'urutan acak sama dengan jawabannya');
    const s = L.init(dS); s.c = i;
    L.on.cek(dS, s); if (s.st[i].ok) bad('lab-susun', it.nama, 'kosong diterima');
    [n, 0].forEach(k => L.on.ambil(dS, s, k)); L.on.cek(dS, s);
    if (s.st[i].ok || !/sumbang/.test(s.st[i].msg)) bad('lab-susun', it.nama, 'kalimat sumbang tidak ditolak');
    L.on.lepas(dS, s, n); L.on.cek(dS, s);
    if (!/Sejauh ini/.test(s.st[i].msg)) bad('lab-susun', it.nama, 'awal yang benar tidak diakui');
    if (!L.render(dS, s, 0).includes('Tunjukkan urutannya')) bad('lab-susun', it.nama, 'tombol bantuan tidak muncul setelah 2 salah');
    L.on.reset(dS, s); it.kal.map((_, k) => k).reverse().forEach(k => L.on.ambil(dS, s, k)); L.on.cek(dS, s);
    if (s.st[i].ok) bad('lab-susun', it.nama, 'urutan terbalik diterima');
    L.on.reset(dS, s); it.kal.forEach((_, k) => L.on.ambil(dS, s, k)); L.on.cek(dS, s);
    if (!s.st[i].ok || !L.render(dS, s, 0).includes('✓ Paragraf tersusun')) bad('lab-susun', it.nama, 'urutan benar ditolak');
    // hanya kalimat pertama yang boleh tanpa penghubung/rujukan: kalau tidak, urutannya bisa lebih dari satu
    const teks = [it.nama, ...it.kal.map(k => k.t)].join('\n');
    if (ctx.P(dBahasa, 'Judul Uji\n' + it.kal.map(k => k.t).join(' ')).temuan.some(t => t.no !== 23)) bad('lab-susun', it.nama, 'paragraf contoh melanggar catatan koreksi', teks.slice(0, 60), ctx.P(dBahasa, 'Judul Uji\n' + it.kal.map(k => k.t).join(' ')).temuan.map(t => t.judul));
  });
}

// 2) revisi
{
  const L = LABS['lab-revisi'], posisi = new Set();
  dR.items.forEach((it, i) => {
    const s = L.init(dR); s.c = i; const benar = it.opsi.findIndex(o => o.ok);
    posisi.add((benar - (i + 1) % it.opsi.length + it.opsi.length) % it.opsi.length);
    L.on.opsi(dR, s, benar); if (s.st[i] && s.st[i].pilih >= 0) bad('lab-revisi', i + 1, 'revisi bisa dipilih sebelum masalah ditemukan');
    const baik = it.bag.findIndex(b => !b.x); L.on.sel(dR, s, baik);
    if (!s.st[i].msg) bad('lab-revisi', i + 1, 'bagian yang baik tidak diberi tahu');
    it.bag.forEach((b, k) => { if (b.x) L.on.sel(dR, s, k); });
    const salah = it.opsi.findIndex(o => !o.ok); L.on.opsi(dR, s, salah);
    if (L.render(dR, s, 0).includes('bg-emerald-50 p-3 text-sm text-slate-800')) bad('lab-revisi', i + 1, 'selesai walau revisi salah');
    L.on.opsi(dR, s, benar);
    if (it.note && !L.render(dR, s, 0).includes(it.note)) bad('lab-revisi', i + 1, 'catatan tidak tampil setelah benar');
    // revisi yang benar tidak boleh melanggar aturan yang diajarkan sendiri
    const t = ctx.P(dBahasa, 'Judul Uji\nKalimat pertama. ' + it.opsi[benar].t.replace(/^… yang/, 'Media itu') + ' Kalimat ketiga.').temuan.filter(x => ![5, 23].includes(x.no));
    if (t.length) bad('lab-revisi', i + 1, 'revisi yang benar masih melanggar', t.map(x => x.judul).join(' | '));
  });
  if (posisi.size < 3) bad('lab-revisi: letak jawaban benar kurang bervariasi', [...posisi]);
}

// 3) sitasi
{
  const S = t => Array.from(ctx.ST(t).sitasi, c => `${c.nama}|${c.tahun}`);
  const sama = (t, ...h) => { const r = S(t); if (r.join(' ; ') !== h.join(' ; ')) bad('sitasi', JSON.stringify(t), '→', r, 'seharusnya', h); };
  sama('Media itu luas (Khatimah, 2018).', 'Khatimah|2018');
  sama('Dialog interaktif (Liedfray et al., 2022).', 'Liedfray et al.|2022');
  sama('Bahasa (Keraf, 2004: 121) dan makna (Chaer dan Agustina, 2004: 69).', 'Keraf|2004', 'Chaer dan Agustina|2004');
  sama('Keduanya sepakat (Khatimah, 2018; Halik, 2015).', 'Khatimah|2018', 'Halik|2015');
  sama('Menurut Halik (2015: 84), budaya penting.', 'Halik|2015');
  sama('Suyitno dkk. (2018) meneliti hal itu.', 'Suyitno dkk.|2018');
  sama('Widia & Nurramdhani (2020) meneliti hal itu.', 'Widia & Nurramdhani|2020');
  sama('Badan Pusat Statistik (2023) mencatat hal itu.', 'Badan Pusat Statistik|2023');
  sama('King (dalam Pratama, 2013: 29) menulisnya.', 'Pratama|2013');
  sama('Data itu lengkap (lihat Keraf, 2004a).', 'Keraf|2004a');
  sama('Pandemi itu (tahun 2020) berat. Rapat (Januari 2023) batal. Usaha (UMKM) tumbuh. Pada masa itu (2020) sepi.');
  const [baik, buruk] = dC.contoh.map(c => ctx.C(c.teks, c.pustaka));
  if (baik.temuan.length || baik.S.length !== 3) bad('contoh cocok diberi temuan', baik.temuan.map(t => t.judul));
  const J = buruk.temuan.map(t => t.judul).join('\n');
  for (const k of ['Tahun berbeda untuk Khatimah', 'nama lengkap: “Yunus Abidin”', '“Mulyana, 2010” tidak ada', '“Keraf” tidak pernah dikutip', 'belum urut abjad', 'Dua gaya penulisan', '“Menurut … menjelaskan”']) if (!J.includes(k)) bad('contoh bermasalah tidak menemukan:', k, '\n' + J);
  const ada = (t, p, k) => { const r = ctx.C(t, p).temuan.map(x => x.judul); if (!r.some(x => x.includes(k))) bad('sitasi tidak menemukan', k, r); };
  const tidak = (t, p, k) => { const r = ctx.C(t, p).temuan.map(x => x.judul).filter(x => x.includes(k)); if (r.length) bad('temuan palsu', k, r); };
  ada('Media luas (Khotimah, 2018).', 'Khatimah, H. (2018). Posisi.', 'Ejaan nama berbeda');
  ada('Media luas (Rokhman, 2020).', 'Prof. Dr. Rokhman, Fathur. 2020. Linguistik.', 'Gelar ikut ditulis');
  ada('Media luas (Mangkoediharjo, 2009).', 'Sarwoko Mangkoediharjo. 2009. Strategi.', 'Nama belum dibalik');
  ada('Media (Halik, 2015) dan (Suyitno dkk., 2018), juga (Liedfray et al., 2022).', '', '“et al.” dan “dkk.”');
  ada('A (Aisyah, 2016).', 'Aisyah, Nyimas. 2016. Pendekatan. http://staff.uny.ac.id', 'tanpa tanggal akses');
  tidak('Penduduk bertambah (Badan Pusat Statistik, 2023).', 'Badan Pusat Statistik. (2023). Statistik Indonesia.', '');
  tidak('Penduduk bertambah (BPS, 2023).', 'Badan Pusat Statistik. (2023). Statistik Indonesia.', '');
  tidak('Bahasa itu alat (Abidin, 2019).', 'Abidin, Yunus. 2019. Konsep Dasar Bahasa Indonesia. Jakarta Timur: Bumi Aksara.', '');
  tidak('Mesin (Anwar dkk., 2015).', 'Anwar, Syaiful, Purnomo, Puji, dan Mukhlis. 2015. Perkembangan Mesin Industri di Indonesia. Yogyakarta: Media Pustaka.', '');
  tidak('Mesin (Anwar dan Purnomo, 2015).', 'Anwar, Syaiful dan Purnomo, Puji. 2015. Perkembangan Mesin.', '');
  // daftar pustaka hasil salin dari PDF: baris terpotong tetap satu entri
  const p = ctx.SP('Halik, A. (2015). Peran Media Massa dalam Komunikasi Antarbudaya. Jurnal Al-Khitabah, 2(1), 83–92.\nLiedfray, T., Waani, F. J., & Lasut, J. J. (2022). Peran Media Sosial dalam Mempererat Interaksi antar\nKeluarga di Desa Esandom Kecamatan Tombatu Timur Kabupaten Minahasa Tenggara. Jurnal Ilmiah\nSociety, 2(1).');
  if (p.length !== 2) bad('baris terpotong tidak disambung', p.length, Array.from(p, x => x.nama));
  // semua ditempel di kotak pertama: bagian “Daftar Pustaka” dipisah otomatis
  const g = ctx.C(dC.contoh[0].teks + '\nDaftar Pustaka\n' + dC.contoh[0].pustaka, '');
  if (g.E.length !== 3 || g.temuan.length) bad('daftar pustaka di kotak pertama tidak dipisah', g.E.length, g.temuan.map(t => t.judul));
}

// 4) pemeriksa esai + masukan acak
{
  const t = 'Peran Media bagi Budaya\nMedia sosial memudahkan orang berbagi. Liedfray et al. (2022) menyebutnya dialog interaktif. Jaringan itu terus tumbuh.\nDaftar Pustaka\nLiedfray, T., Waani, F. J., & Lasut, J. J. (2022). Peran Media Sosial. Jurnal Ilmiah Society, 2(1).';
  const r = ctx.P(dP, t);
  if (r.paragraf !== 1 || r.temuan.map(x => x.no).join() !== '2') bad('pemeriksa esai: daftar pustaka ikut diperiksa', r.paragraf, r.temuan.map(x => x.judul));
  const n = new Set(ctx.P(dP, dP.contoh).temuan.map(x => x.no));
  for (const no of [2, 3, 8, 10, 12, 15, 17, 18]) if (!n.has(no)) bad('teks latihan pemeriksa esai tidak memicu catatan no.', no);
  if (Math.max(...n) > 22) bad('nomor di luar 22 catatan Tugas 2', [...n]);
  // Kelengkapan Tugas 2: pernyataan (2), kutipan (21), daftar pustaka (22)
  const isi = 'Media sosial memudahkan orang berbagi. Jaringan itu terus tumbuh. Budaya daerah ikut dikenal', pus = '\nDaftar Pustaka\nHalik, A. (2015). Peran Media Massa.';
  const nomor = (d, t) => Array.from(ctx.P(d, t).temuan, x => x.no).sort((a, b) => a - b).join();
  const cocok = (nama, t, h, d = dP) => { const r = nomor(d, t); if (r !== h) bad('kelengkapan Tugas 2:', nama, '→', r, 'seharusnya', h || '(kosong)'); };
  const PERN = 'Pernyataan (klaim): Tugas ini asli (orisinal) dan ditulis secara mandiri.\n';
  cocok('tanpa apa-apa', `Peran Media\n${isi}.`, '2,21,22');
  cocok('lengkap, bentuk Contoh Tugas 2', `${PERN}Peran Media\n${isi} (Halik, 2015).${pus}`, '');
  cocok('identitas + pernyataan panjang', `Nama: Budi\nNIM: 123\nPernyataan Orisinalitas\nSaya menyatakan bahwa tugas ini hasil karya saya sendiri.\nPeran Media\n${isi} (Halik, 2015).${pus}`, '');
  cocok('footnote', `${PERN}Peran Media\n${isi}.1${pus}`, '');
  cocok('footnote superskrip', `${PERN}Peran Media\n${isi}.²${pus}`, '');
  cocok('pernyataan di akhir', `Peran Media\n${isi} (Halik, 2015).${pus}\nPernyataan Keaslian\nSaya menulis sendiri tugas ini.`, '');
  cocok('kesalahan sesudah pernyataan tetap terlihat', `${PERN}Peran Media\nMenurut saya media itu penting. ${isi} (Halik, 2015).${pus}`, '3');
  const rA = ctx.P(dP, `${PERN}Peran Media\n${isi} (Halik, 2015).${pus}`); if (rA.judul !== 'Peran Media' || !rA.atas) bad('judul sesudah pernyataan tidak dikenali', rA.judul);
  // P7 (Tugas 1) tidak ikut menuntut sumber dan tetap memakai nomornya sendiri
  const d7 = sim('p7', 'lab-periksa'); cocok('P7', `${PERN}Peran Media Bagi Budaya\n${isi}, karena murah.`, '11,19,23', d7);
  const jahat = '<img src=x onerror=alert(1)>';
  const h = LABS['lab-sitasi'].render(dC, { values: { teks: `${jahat} (Halik${jahat}, 2015). Halik ${jahat} (2016) x.`, pustaka: `${jahat}, A. (2015). ${jahat}` } }, 0);
  if (/<img/i.test(h)) bad('lab-sitasi: masukan tidak di-escape');
  let seed = 11; const rnd = k => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % k; };
  const potong = ((dC.contoh[1].teks + '\n' + dC.contoh[1].pustaka) + ' ( ) ; , & et al. dkk. 2015 2004: 12 dalam Pratama, <b> “ ” \n \n').split(/(\s+)/);
  const mulai = Date.now();
  for (let i = 0; i < 2500; i++) {
    const a = Array.from({ length: 1 + rnd(140) }, () => potong[rnd(potong.length)]).join(''), b = Array.from({ length: rnd(80) }, () => potong[rnd(potong.length)]).join('');
    try { const x = LABS['lab-sitasi'].live(dC, { values: { teks: a, pustaka: b } }); if (/undefined|NaN/.test(x)) { bad('lab-sitasi menampilkan undefined/NaN', JSON.stringify(a).slice(0, 90)); break; } } catch (e) { bad('lab-sitasi galat', e.message, JSON.stringify(a).slice(0, 90)); break; }
  }
  // teks panjang tanpa sitasi tidak boleh membuat halaman macet saat mengetik
  const t0 = Date.now(); ctx.C('Kata Besar Dan, Lagi '.repeat(4000), 'Halik, A. (2015). Peran.'); if (Date.now() - t0 > 1500) bad('lab-sitasi lambat pada teks panjang', Date.now() - t0, 'ms');
  if (Date.now() - mulai > 60000) bad('uji acak terlalu lama');
}

if (fail) { console.error(`\n${fail} masalah`); process.exit(1); }
console.log('✓ bindo-esai: susun paragraf, revisi, sitasi, dan pemeriksa esai OK');
