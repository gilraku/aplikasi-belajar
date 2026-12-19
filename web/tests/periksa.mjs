// Tes Pemeriksa Tugas 1 (lab-periksa, BIndo P7) tanpa browser.
// 1) Teks latihan memicu setiap aturan yang memang sengaja dilanggar di dalamnya.
// 2) Teks yang benar tidak memicu temuan palsu (kecuali pengingat panjang tulisan).
// 3) Kasus tepi: anak kalimat di depan + koma, gelar "Dr.", kata seperti dimasak/diatasi, judul kapital semua,
//    bagian pernyataan keaslian dilewati, dan ribuan teks acak tidak membuat galat.
// Jalankan: node tests/periksa.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

let fail = 0;
const bad = (...m) => { fail++; console.error('✗', ...m); };
const req = createRequire(path.resolve('../sumber/build.js'));
const { lib } = req('./build.js');
const P7 = lib.find(c => c.id === 'bahasa-indonesia').meetings.find(m => m.id === 'p7');
const d = (P7.simulator || []).find(b => b.type === 'lab-periksa');
if (!d) { console.error('lab-periksa tidak ada di Simulator BIndo P7'); process.exit(1); }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ctx = { esc, rich: s => String(s), act: () => '', document: { addEventListener() {} }, BLOCKS: {}, window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve('src/scripts/labs.js'), 'utf8') + ';this.P = periksaTeks; this.L = LAB_PERIKSA;', ctx);
const cek = t => ctx.P(d, t);
const nomor = r => new Set(r.temuan.map(t => t.no));

// 1) teks latihan
{
  const r = cek(d.contoh), n = nomor(r);
  for (const no of [3, 4, 5, 6, 7, 8, 10, 11, 13, 15, 16, 17, 18, 19, 20, 23]) if (!n.has(no)) bad('teks latihan tidak memicu catatan no.', no);
  // tanda di kutipan harus menunjuk teks yang benar
  for (const t of r.temuan) if (t.idx >= 0 && !t.kal.slice(t.idx, t.idx + t.len).trim()) bad('penanda kosong', t.no, t.judul);
  const html = ctx.L.live(d, { values: { teks: d.contoh }, cek: {}, saring: 'semua' });
  if (!html.includes('<mark')) bad('hasil tidak menandai bagian kalimat');
  if (/<script|onerror=/i.test(ctx.L.live(d, { values: { teks: 'Judul\n<img src=x onerror=alert(1)> dan <script>x</script>. Satu. Dua.' }, cek: {}, saring: 'semua' }))) bad('teks tempelan tidak di-escape');
}

// 2) teks yang benar
{
  const baik = `Peran Aplikasi Kasir Digital bagi Usaha Kecil
Pencatatan penjualan di warung kecil masih banyak dilakukan secara manual. Buku catatan mudah hilang dan sulit dihitung ulang pada akhir bulan. Kondisi ini membuat pemilik usaha tidak mengetahui keuntungan yang sebenarnya.
Aplikasi kasir digital membantu pemilik usaha mencatat setiap transaksi secara otomatis. Data penjualan tersimpan rapi dan dapat dilihat kapan saja. Oleh karena itu, keputusan belanja stok dapat dibuat berdasarkan data, bukan perkiraan.
Biaya sering dianggap sebagai hambatan utama. Akan tetapi, banyak aplikasi kasir yang dapat digunakan tanpa biaya di ponsel biasa. Usaha Mikro, Kecil, dan Menengah (UMKM) tidak hanya menghemat waktu, tetapi juga mengurangi kesalahan hitung. Baik pemilik maupun karyawan dapat mempelajarinya jika diberi pendampingan.
Karena aplikasi lambat, pengguna kecewa. Pendampingan dilakukan oleh Dr. Rahmat dari kampus setempat. Masalah itu diatasi dengan cara yang baik dan sederhana, seperti makanan yang dimasak di rumah.
Pernyataan Keaslian
Saya yang bertanda tangan di bawah ini menyatakan bahwa tulisan ini asli.`;
  const r = cek(baik);
  const palsu = r.temuan.filter(t => t.no !== 23);
  if (palsu.length) bad('temuan palsu pada teks yang benar:', palsu.map(t => `${t.no} ${t.judul}`).join(' | '));
  if (!r.pernyataan) bad('bagian pernyataan keaslian tidak dikenali');
  if (r.judul !== 'Peran Aplikasi Kasir Digital bagi Usaha Kecil') bad('judul tidak dikenali', r.judul);
  const kap = cek('PERAN APLIKASI KASIR DIGITAL BAGI USAHA KECIL\nSatu dua tiga. Empat lima. Enam tujuh.');
  if (kap.temuan.some(t => [10, 11].includes(t.no))) bad('judul kapital semua dianggap salah');
}

// 3) kasus tepi per aturan
const ada = (t, no, pesan) => { if (!nomor(cek('Judul Uji\n' + t)).has(no)) bad(pesan || `tidak memicu no. ${no}:`, t); };
const tidak = (t, no, pesan) => { if (nomor(cek('Judul Uji\n' + t)).has(no)) bad(pesan || `salah memicu no. ${no}:`, t); };
ada('Data yang kami kumpulkan cukup. Dua. Tiga.', 3);
ada('Semua itu kita lakukan bersama. Dua. Tiga.', 4);
tidak('Kitab itu tebal. Diamati dengan teliti. Dua.', 3);
ada('Biaya murah. Tetapi pelatihannya kurang. Tiga.', 8);
tidak('Biaya murah. Akan tetapi, pelatihannya kurang. Tiga.', 8);
ada('Namun, biaya itu murah. Dua. Tiga.', 13);
tidak('Biaya itu murah. Namun, pelatihannya kurang. Tiga.', 13);
ada('Jika server mati, maka transaksi gagal. Dua. Tiga.', 19);
tidak('Jika server mati, transaksi gagal. Dua. Tiga.', 19);
tidak('Ada tiga alasan, dengan demikian perlu dukungan. Dua. Tiga.', 19);
ada('Aplikasi itu tidak hanya murah. Dua. Tiga.', 18);
tidak('Aplikasi itu bukan hanya murah, melainkan juga cepat. Dua. Tiga.', 18);
ada('Data disimpan disana. Dua. Tiga.', 6);
ada('Data disimpan didalam ponsel. Dua. Tiga.', 16);
ada('Data itu di simpan rapi. Dua. Tiga.', 16);
tidak('Masalah itu diatasi segera. Makanan dimasak. Data diluncurkan.', 16);
ada('Data dikirim lewat email. Dua. Tiga.', 14);
ada('Sistem SIAKAD sering lambat. Dua. Tiga.', 20);
tidak('Sistem Informasi Akademik (SIAKAD) sering lambat. SIAKAD dipakai semua. Tiga.', 20);
ada('Satu kalimat saja.', 5);
tidak('Satu. Dua. Tiga.', 5);
ada('- poin pertama', 15);
ada('15 mahasiswa hadir. Dua. Tiga.', 7);
if (!nomor(cek('Peran Aplikasi Bagi Usaha.\nSatu. Dua. Tiga.')).has(11)) bad('kata tugas kapital di judul tidak ditandai');
if (!nomor(cek('peran aplikasi bagi usaha\nSatu. Dua. Tiga.')).has(10)) bad('judul tanpa kapital tidak ditandai');
if (cek('').kosong !== true) bad('teks kosong tidak dikenali');

// 4) ribuan teks acak dari potongan kata: tidak boleh galat, penanda selalu di dalam kalimat
let seed = 7; const rnd = k => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % k; };
const potong = (d.contoh + ' Dr. Budi, (UMKM) di antara. Karena itu, 3. “Sehingga” — tidak hanya baik atau dan, maka! ? \n\n- • 1) ').split(/(\s+)/);
for (let i = 0; i < 3000; i++) {
  const t = Array.from({ length: 1 + rnd(120) }, () => potong[rnd(potong.length)]).join('');
  try {
    const r = cek(t);
    for (const x of r.temuan) if (x.idx >= 0 && (x.idx + x.len > x.kal.length || x.idx < 0)) { bad('penanda di luar kalimat', JSON.stringify(t).slice(0, 80)); break; }
    ctx.L.live(d, { values: { teks: t }, cek: {}, saring: ['semua', 'perbaiki', 'cek'][i % 3] });
  } catch (e) { bad('galat pada teks acak:', e.message, JSON.stringify(t).slice(0, 80)); break; }
}

if (fail) { console.error(`periksa: ${fail} masalah`); process.exit(1); }
console.log('periksa: Pemeriksa Tugas 1 lolos (aturan, temuan palsu, kasus tepi, 3000 teks acak)');
