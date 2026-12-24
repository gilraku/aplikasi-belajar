// Memasang blok "tebak" dan "duel" di matkul jurusan (Algoritma, Basis Data, PWD, DSI), P9 ke atas.
// Isi bloknya ada di tebak_duel_alp.js, tebak_duel_bd.js, tebak_duel_pwd.js, dan tebak_duel_dsi.js.
// Menambah satu: tulis bloknya di berkas matkulnya, lalu tambahkan { di: "matkul/pertemuan", sesudah: "judul blok materi", blok } di PASANG.
const A = require("./tebak_duel_alp.js"), B = require("./tebak_duel_bd.js"), W = require("./tebak_duel_pwd.js"), D = require("./tebak_duel_dsi.js");

const ALP = "algoritma-pemrograman", BD = "sif002-basis-data", WEB = "pemrograman-web-dinamis", DSI = "dasar-sistem-informasi";
const PASANG = [
  { di: `${ALP}/p9`, sesudah: "Mengakses Elemen", blok: A.tebakArray },
  { di: `${ALP}/p10`, sesudah: "Contoh Program Struct, Dibaca Baris per Baris", blok: A.tebakStruct },
  { di: `${ALP}/p11`, sesudah: "Iterasi vs Rekursi", blok: A.duelFibonacci },
  { di: `${ALP}/p12`, sesudah: "static.cpp", blok: A.duelStatic },
  { di: `${ALP}/p13`, sesudah: "Jejak Bubble Sort pada Data Slide (90 50 70 95 30 35 15)", blok: A.duelSorting },
  { di: `${ALP}/p14`, sesudah: "sequential-search.cpp", blok: A.tebakSequential },
  { di: `${ALP}/p15`, sesudah: "Biasa vs Sentinel (Latihan 3)", blok: A.duelSentinel },
  { di: `${BD}/p9`, sesudah: "Membaca Pesan Hasil: rows affected", blok: B.tebakAffected },
  { di: `${BD}/p10`, sesudah: "AND, OR, dan NOT", blok: B.tebakOr },
  { di: `${BD}/p11`, sesudah: "Cocok atau Tidak?", blok: B.duelLike },
  { di: `${BD}/p12`, sesudah: "WHERE atau HAVING?", blok: B.duelHaving },
  { di: `${BD}/p13`, sesudah: "Penjagaan Kunci Tamu Bekerja", blok: B.tebakFk },
  { di: `${BD}/p14`, sesudah: "Kalau ingin buku yang belum pernah dipinjam ikut tampil", blok: B.duelJoin },
  { di: `${WEB}/p9`, sesudah: "Yang Terjadi Saat Tombol Simpan Diklik", blok: W.duelPreventDefault },
  { di: `${WEB}/p10`, sesudah: "Hasil echo", blok: W.tebakKutip },
  { di: `${WEB}/p11`, sesudah: "2c. Validasi di Server: empty() dan filter_var()", blok: W.duelValidasi },
  { di: `${WEB}/p12`, sesudah: "Arti Setiap Kata Kunci", blok: W.tebakAuto },
  { di: `${WEB}/p13`, sesudah: "prepared.php", blok: W.duelInjection },
  { di: `${DSI}/p9`, sesudah: "Intranet ⊂ Extranet ⊂ Internet", blok: D.duelIntranet },
  { di: `${DSI}/p10`, sesudah: "Sembilan Klasifikasi E-Commerce", blok: D.tebakEcommerce },
  { di: `${DSI}/p11`, sesudah: "Perbandingan 3 Development Methods", blok: D.tebakMetode },
  { di: `${DSI}/p12`, sesudah: "Jebakan Latihan 2: 4 Feasibility Study", blok: D.tebakKelayakan },
  { di: `${DSI}/p13`, sesudah: "System Construction: Build, Bespoke, atau Package", blok: D.duelBespoke },
  { di: `${DSI}/p14`, sesudah: "Direct Conversion vs Parallel vs Hybrid", blok: D.duelImplementasi },
  { di: `${DSI}/p15`, sesudah: "Explicit vs Tacit Knowledge, Content, dan Susunan", blok: D.duelKnowledge }
];
// Sisipkan setiap blok sesudah blok materi yang judulnya (atau nama berkas kodenya) persis sama
module.exports = lib => PASANG.forEach(({ di, sesudah, blok }) => {
  const [cid, mid] = di.split("/"), c = lib.find(x => x.id === cid), m = c && c.meetings.find(x => x.id === mid);
  const at = m ? m.materi.reduce((a, b, i) => [b.title, b.heading, b.file].includes(sesudah) ? a.concat(i) : a, []) : [];
  if (at.length !== 1) throw new Error(`tebak_duel: "${sesudah}" ditemukan ${at.length} kali di ${di}`);
  m.materi = m.materi.slice(); m.materi.splice(at[0] + 1, 0, blok);
});
