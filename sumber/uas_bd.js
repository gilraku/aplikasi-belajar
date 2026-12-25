// Isi UAS (P16) Basis Data. Tabel hasil dan pesan galat dihitung lab SQL Sinau saat build (bd_uas_util.js), tidak diketik.
const { A, tip, tbl, brs, kol, rv, code, ex, K, Q } = require("./uas_util.js");
const { diagram, svg, box, arrow, text } = require("./svg.js");
const { jalan, galat, kueri, SEED, lab } = require("./bd_uas_util.js");
const L = "lengkap";
const satu = sql => String(jalan(L, sql).rows[0][0]);
const banyak = sql => String(jalan(L, sql).rows.length);
const nomor = t => (/ERROR (\d+)/.exec(t) || [])[1];
const angka = (sql, ...lain) => { const a = satu(sql); return [[...new Set([a, ...lain.map(String)])].sort((x, y) => x - y), a]; };

const inti = {
  9: { label: "DML", inti: "INSERT, UPDATE, DELETE mengurus <strong>isi</strong> tabel. WHERE menentukan baris yang dikenai, <em>rows affected</em> dipakai untuk memeriksa hasilnya.", awas: "DELETE (baris hilang, tabel tetap ada) dengan DROP TABLE (tabelnya ikut hilang)." },
  10: { label: "SELECT dan WHERE", inti: "SELECT memilih <strong>kolom</strong>, WHERE menyaring <strong>baris</strong>. Enam operator perbandingan digabung dengan AND, OR, NOT.", awas: "AND mempersempit hasil, OR memperluas. AND dikerjakan lebih dulu." },
  11: { label: "Urutkan dan cari", inti: "ORDER BY, LIMIT, DISTINCT, LIKE, BETWEEN, IN, dan AS mengatur baris mana yang keluar dan bagaimana ditampilkan.", awas: "<code>%</code> = berapa pun huruf, <code>_</code> = tepat satu huruf." },
  12: { label: "Agregasi, GROUP BY", inti: "COUNT, SUM, AVG, MIN, MAX meringkas banyak baris menjadi satu nilai, per kelompok kalau ada GROUP BY.", awas: "WHERE menyaring baris sebelum dikelompokkan, HAVING menyaring kelompok sesudahnya." },
  13: { label: "Kunci tamu", inti: "FOREIGN KEY memastikan nilai di tabel anak sudah ada di kunci primer tabel induk.", awas: "1452 ditolak di tabel <strong>anak</strong>, 1451 ditolak di tabel <strong>induk</strong>." },
  14: { label: "INNER JOIN", inti: "Menyatukan baris dari beberapa tabel lewat syarat ON: kunci tamu = kunci primer yang ditunjuknya.", awas: "<code>= NULL</code> selalu kosong, yang benar <code>IS NULL</code>." }
};

// ---------- Diagram: urutan pengerjaan + galat yang muncul di tiap langkah ----------
const LANGKAH = [
  ["FROM + JOIN", "indigo", "Ambil dan gabungkan tabel", "Tabel sesudah FROM dan JOIN digabungkan memakai syarat ON. Hasil JOIN inilah yang dipakai semua langkah berikutnya. Salah nama tabel: <strong>1146</strong>. Lupa ON: tidak ada galat, barisnya membengkak menjadi perkalian silang."],
  ["WHERE", "sky", "Saring baris", "Baris yang tidak memenuhi syarat dibuang. Kelompok belum terbentuk, jadi COUNT dan kawan-kawan belum bisa dipakai: <strong>1111</strong>. Alias dari SELECT juga belum ada: <strong>1054</strong>."],
  ["GROUP BY", "emerald", "Kumpulkan per kelompok", "Baris dengan nilai yang sama dikumpulkan. Sesudah langkah ini satu kelompok menjadi satu baris hasil."],
  ["HAVING", "amber", "Saring kelompok", "Kelompok yang tidak memenuhi syarat dibuang. Di sinilah syarat seperti <code>COUNT(*) &gt; 1</code> ditulis. HAVING ditulis sebelum GROUP BY: <strong>1064</strong>."],
  ["SELECT", "rose", "Pilih kolom, hitung, beri alias", "Ditulis paling depan, dikerjakan kelima. Kolom yang boleh tampil bersama GROUP BY hanya kolom pengelompok atau fungsi agregat."],
  ["ORDER BY", "violet", "Urutkan, lalu LIMIT", "Karena dikerjakan sesudah SELECT, ORDER BY boleh memakai alias. LIMIT memotong hasil yang sudah urut."]
];
const urutan = diagram({
  label: "Diagram Interaktif", title: "Enam Langkah Mengerjakan Kueri", desc: "Klik satu langkah untuk melihat tugasnya dan galat yang biasa muncul di situ.", minw: 620,
  svg: svg(720, 190, LANGKAH.map(([n, t, d], i) => box(6 + i * 119, 40, 104, 66, `${i + 1}|${n}`, t, "l" + i, { size: 13 })).join("") +
    LANGKAH.slice(1).map((_, i) => arrow(111 + i * 119, 73, 122 + i * 119, 73)).join("") +
    text(360, 18, "Urutan dikerjakan DBMS", { size: 13, color: "#475569" }) +
    text(360, 138, "Urutan ditulis: SELECT, FROM, JOIN … ON, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT", { size: 12.5, color: "#475569" }) +
    text(360, 166, "SELECT ditulis pertama, tetapi dikerjakan kelima", { size: 12.5, color: "#881337" })),
  parts: LANGKAH.map(([n, , d, t], i) => ({ id: "l" + i, label: `${i + 1}. ${n}`, title: `${n}: ${d}`, text: t }))
});

// ---------- Satu pertanyaan dikerjakan bertahap ----------
const T1 = "SELECT p.id_pinjam, p.id_anggota, p.tgl_pinjam\nFROM peminjaman AS p;";
const T2 = "SELECT p.id_pinjam, a.nama, p.tgl_pinjam\nFROM peminjaman AS p\nINNER JOIN anggota AS a ON p.id_anggota = a.id_anggota;";
const T3 = "SELECT p.id_pinjam, a.nama, p.tgl_pinjam\nFROM peminjaman AS p\nINNER JOIN anggota AS a ON p.id_anggota = a.id_anggota\nWHERE p.tgl_pinjam >= '2026-10-02';";
const T4 = "SELECT a.nama, COUNT(*) AS jumlah\nFROM peminjaman AS p\nINNER JOIN anggota AS a ON p.id_anggota = a.id_anggota\nWHERE p.tgl_pinjam >= '2026-10-02'\nGROUP BY a.nama;";
const T5 = "SELECT a.nama, COUNT(*) AS jumlah\nFROM peminjaman AS p\nINNER JOIN anggota AS a ON p.id_anggota = a.id_anggota\nWHERE p.tgl_pinjam >= '2026-10-02'\nGROUP BY a.nama\nHAVING COUNT(*) >= 2\nORDER BY jumlah DESC, a.nama;";

// ---------- Tebak: di langkah mana kueri gagal ----------
const SALAH = "SELECT b.judul, COUNT(*) AS jumlah\nFROM peminjaman AS p\nINNER JOIN buku AS b ON p.id_buku = b.id_buku\nWHERE p.tgl_pinjam >= '2026-10-02' AND COUNT(*) > 1\nGROUP BY b.judul;";
const BENAR = "SELECT b.judul, COUNT(*) AS jumlah\nFROM peminjaman AS p\nINNER JOIN buku AS b ON p.id_buku = b.id_buku\nWHERE p.tgl_pinjam >= '2026-10-02'\nGROUP BY b.judul\nHAVING COUNT(*) > 1;";
const hasilBenar = jalan(L, BENAR).rows;
if (nomor(galat(L, SALAH)) !== "1111" || hasilBenar.length !== 1) throw new Error("uas_bd: tebak langkah berubah");
const tebakLangkah = {
  type: "tebak", label: "Tebak Dulu", title: "Di Langkah Mana Kueri Ini Berhenti?",
  desc: "Petugas ingin judul yang dipinjam lebih dari sekali sejak 2 Oktober 2026. Kuerinya ditolak.",
  q: "Langkah mana yang bermasalah?",
  opts: ["FROM + JOIN", "WHERE", "GROUP BY"], ans: 1,
  kode: SALAH.split("\n"), keluaran: "Pesan",
  langkah: [
    { say: "FROM dan JOIN dikerjakan lebih dulu. Syarat ON-nya sudah benar: kunci tamu <code>p.id_buku</code> dengan kunci primer <code>b.id_buku</code>.", baris: [1, 2] },
    { say: "Berikutnya WHERE. Syarat tanggal bisa diperiksa per baris, jadi tidak masalah.", baris: [3] },
    { say: "Masih di WHERE: <code>COUNT(*) &gt; 1</code>. Kelompok per judul belum dibentuk, jadi belum ada yang bisa dihitung.", baris: [3], out: "ERROR 1111: Invalid use of group function" },
    { say: "GROUP BY tidak pernah sampai dikerjakan karena kueri sudah berhenti di langkah sebelumnya.", baris: [4] }
  ],
  why: `Syarat yang memakai fungsi agregat pindah ke <strong>HAVING</strong>, sesudah GROUP BY. Syarat tanggal tetap di WHERE. Hasil kueri yang sudah dibetulkan: <strong>${hasilBenar[0][0]}</strong>, ${hasilBenar[0][1]} kali.`
};

const lupaOn = banyak("SELECT * FROM peminjaman, buku;"), adaOn = banyak("SELECT p.id_pinjam FROM peminjaman p INNER JOIN buku b ON p.id_buku = b.id_buku;"),
  onSalah = banyak("SELECT p.id_pinjam FROM peminjaman p INNER JOIN buku b ON p.id_anggota = b.id_buku;");
const TIPE_KALIMAT = [
  ["“tampilkan judul dan pengarang”", "<code>SELECT judul, pengarang</code>", "Kolom yang disebut"],
  ["“yang stoknya di bawah 3”", "<code>WHERE stok &lt; 3</code>", "Syarat per baris"],
  ["“terbit antara 2019 dan 2021”", "<code>WHERE tahun BETWEEN 2019 AND 2021</code>", "Kedua batas ikut"],
  ["“judulnya memuat kata Sistem”", "<code>WHERE judul LIKE '%Sistem%'</code>", "Pencarian teks"],
  ["“belum dikembalikan”", "<code>WHERE tgl_kembali IS NULL</code>", "Kolom belum diisi"],
  ["“tiga buku dengan stok terbanyak”", "<code>ORDER BY stok DESC LIMIT 3</code>", "Peringkat"],
  ["“prodi apa saja”", "<code>SELECT DISTINCT prodi</code>", "Buang nilai kembar"],
  ["“berapa buku tiap pengarang”", "<code>SELECT pengarang, COUNT(*) … GROUP BY pengarang</code>", "Kata <em>tiap / per / masing-masing</em>"],
  ["“pengarang yang punya lebih dari satu buku”", "<code>GROUP BY pengarang HAVING COUNT(*) &gt; 1</code>", "Syarat per kelompok"],
  ["“nama peminjam dan judul bukunya”", "<code>JOIN</code> peminjaman, anggota, buku", "Kolomnya ada di tabel berbeda"]
];

const materi = [
  urutan,
  A("Menerjemahkan Kalimat Soal Menjadi Kueri", `<p>Soal kueri hampir selalu ditulis sebagai permintaan sehari-hari. Kerjakan dengan empat pertanyaan ini, berurutan:</p>
<ol>
<li><strong>Kolomnya ada di tabel mana?</strong> Kalau lebih dari satu tabel, tulis JOIN lebih dulu. Banyaknya ON = banyaknya tabel dikurangi satu.</li>
<li><strong>Baris mana yang dibuang?</strong> Syarat yang bisa diperiksa pada satu baris masuk ke WHERE.</li>
<li><strong>Ada kata “tiap”, “per”, atau “masing-masing”?</strong> Berarti GROUP BY. Syarat atas hasil hitungan masuk ke HAVING.</li>
<li><strong>Ada permintaan urutan atau jumlah tertentu?</strong> ORDER BY, lalu LIMIT.</li>
</ol>`, "Cara Mengerjakan"),
  tbl("Kamus Kalimat Soal", "Kata di Soal dan Klausanya", ["Kata di soal", "Klausa", "Alasannya"], TIPE_KALIMAT, [
    brs("Belum kembali", 4, "NULL tidak bisa dibandingkan dengan =", "<code>tgl_kembali = NULL</code> tidak menimbulkan galat, tetapi hasilnya selalu kosong. Pakai <code>IS NULL</code>, dan <code>IS NOT NULL</code> untuk yang sudah kembali."),
    brs("Tiap / per", 7, "Petunjuk GROUP BY", "Kolom sesudah kata “tiap” menjadi kolom pengelompok, dan kolom itu juga ditulis di SELECT."),
    brs("Lebih dari satu buku", 8, "Syarat pada hasil hitungan", "Jumlah buku baru diketahui sesudah dikelompokkan, jadi syaratnya di HAVING, bukan WHERE.")
  ]),
  A("Contoh Lengkap: Satu Soal, Lima Tahap", `<p>Soalnya: <em>“Tampilkan nama anggota yang meminjam minimal dua kali sejak 2 Oktober 2026, urut dari yang paling sering.”</em></p>
<p>Kueri panjang lebih mudah ditulis bertahap: jalankan yang pendek, periksa hasilnya, lalu tambah satu klausa. Kalau hasilnya tiba-tiba aneh, klausa terakhir yang salah.</p>`, "Contoh Dikerjakan"),
  code("Tahap 1 dan 2", "Mulai dari Tabel yang Memuat Kunci Tamu", kueri(L, T1) + "\n\n" + kueri(L, T2), "Tahap 1 hanya memuat nomor anggota. Tahap 2 menambah JOIN supaya nomor itu menjadi nama. Jumlah barisnya harus tetap 6; kalau berubah, syarat ON-nya keliru."),
  code("Tahap 3 dan 4", "Saring Baris, Lalu Kelompokkan", kueri(L, T3) + "\n\n" + kueri(L, T4), "Peminjaman tanggal 1 Oktober hilang di tahap 3, jadi tidak ikut dihitung di tahap 4."),
  code("Tahap 5", "Saring Kelompok dan Urutkan", kueri(L, T5), "HAVING membuang anggota yang hanya meminjam sekali. a.nama di ORDER BY memutus urutan kalau jumlahnya sama."),
  tebakLangkah,
  A("Kunci Tamu dan DML Bekerja Bersama", `<p>Sesudah kunci tamu dipasang, INSERT, UPDATE, dan DELETE tidak lagi berdiri sendiri. DBMS memeriksa tabel pasangannya sebelum perintah dijalankan.</p>
<ul>
<li><strong>Menambah:</strong> isi induk dulu (<code>buku</code>, <code>anggota</code>), baru anak (<code>peminjaman</code>).</li>
<li><strong>Menghapus:</strong> kebalikannya, hapus baris anak dulu, baru induknya.</li>
<li><strong>Membuat tabel:</strong> induk lebih dulu. <strong>Menghapus tabel:</strong> anak lebih dulu.</li>
</ul>
<p>Cara membaca pesannya: 1452 menyebut <em>child row</em>, jadi yang ditolak adalah baris di tabel anak. 1451 menyebut <em>parent row</em>, jadi yang ditolak adalah penghapusan baris induk.</p>`, "Menggabungkan P9 dan P13"),
  code("Bukti", "Dua Penolakan pada Data yang Sama", ["INSERT INTO peminjaman VALUES ('PJ0007','BK099','AG001','2026-10-12',NULL);", "DELETE FROM buku WHERE id_buku = 'BK002';"].map(s => s + "\n" + galat(L, s)).join("\n\n"), "BK099 belum ada di tabel buku. BK002 masih ditunjuk dua baris peminjaman."),
  tip("Tiga kesalahan yang tidak memunculkan pesan galat", `<ul><li><strong>UPDATE atau DELETE tanpa WHERE.</strong> Semua baris terkena. Baca rows affected sebelum perintah berikutnya.</li><li><strong>JOIN tanpa ON.</strong> 6 peminjaman × 10 buku = ${lupaOn} baris.</li><li><strong>ON pada pasangan kolom yang keliru</strong>, atau <strong>= NULL</strong>. Hasilnya Empty set, seolah datanya tidak ada.</li></ul>`, "warn"),
  rv("Cek Pemahaman", "Jawab Dulu, Baru Buka", [
    ["Kenapa alias dari SELECT boleh dipakai di ORDER BY tetapi tidak di WHERE?", "Urutan pengerjaan", "WHERE dikerjakan sebelum SELECT, saat aliasnya belum ada. ORDER BY dikerjakan sesudahnya."],
    ["JOIN tiga tabel butuh berapa ON?", "Dua", "Selalu satu lebih sedikit daripada banyaknya tabel."],
    ["COUNT(*) dan COUNT(tgl_kembali) pada peminjaman hasilnya berbeda. Kenapa?", `${satu("SELECT COUNT(*) FROM peminjaman;")} dan ${satu("SELECT COUNT(tgl_kembali) FROM peminjaman;")}`, "COUNT(kolom) melewati baris yang kolomnya NULL, yaitu buku yang belum kembali."],
    ["BK004 bisa dihapus, BK002 tidak. Apa bedanya?", "Ada tidaknya baris anak", "BK004 belum pernah dipinjam, jadi tidak ada baris peminjaman yang menunjuknya."],
    ["Hasil JOIN lebih banyak daripada baris tabel anaknya. Apa yang diperiksa?", "Syarat ON", "Pada kunci tamu ke kunci primer, tiap baris anak hanya punya satu pasangan."],
    ["Syarat “tahun terbit di atas 2020” dan “jumlah buku di atas 2” ada di satu soal. Ditulis di mana?", "WHERE dan HAVING", "Tahun ada di setiap baris, jumlah buku baru ada per kelompok."]
  ])
];

const cheatsheet = [
  tbl("Lembar Utama", "Kerangka Kueri Lengkap", ["Ditulis ke-", "Klausa", "Tugas", "Dikerjakan ke-"], [
    ["1", "<code>SELECT</code> kolom, agregat <code>AS</code> alias", "Pilih kolom", "5"],
    ["2", "<code>FROM</code> tabel <code>JOIN</code> tabel <code>ON</code> syarat", "Ambil dan gabungkan", "1"],
    ["3", "<code>WHERE</code> syarat baris", "Saring baris, tanpa agregat", "2"],
    ["4", "<code>GROUP BY</code> kolom", "Kelompokkan", "3"],
    ["5", "<code>HAVING</code> syarat kelompok", "Saring kelompok, boleh agregat", "4"],
    ["6", "<code>ORDER BY</code> kolom <code>ASC|DESC</code>", "Urutkan", "6"],
    ["7", "<code>LIMIT</code> n", "Ambil n baris teratas", "7"]
  ], [kol("Urutan kerja", 3, "Kenapa urutan ini penting", "Urutan kerja menjelaskan hampir semua larangan: agregat belum ada di WHERE, alias belum ada di WHERE, tetapi keduanya sudah ada di ORDER BY.")]),
  tbl("Nomor Galat", "Pesan, Penyebab, Perbaikan", ["Galat", "Arti singkat", "Perbaikan"], [
    ["1054", "Unknown column: kolom salah ketik, teks tanpa kutip, atau nama tabel dipakai padahal sudah diberi alias", "Cek DESCRIBE, beri kutip, pakai aliasnya"],
    ["1064", "Salah tulis: <code>==</code>, urutan klausa terbalik, LIMIT negatif", "Lihat kata sesudah <em>near</em>"],
    ["1146", "Tabel tidak ada", "SHOW TABLES"],
    ["1062", "Kunci primer kembar", "Pakai nomor lain"],
    ["1136", "Jumlah nilai ≠ jumlah kolom", "Sebut nama kolomnya"],
    ["1364", "Kolom wajib dilewati, tanpa DEFAULT", "Isi kolomnya"],
    ["1111", "Agregat dipakai di WHERE", "Pindahkan ke HAVING"],
    ["1052", "Kolom ada di dua tabel (ambiguous)", "Tulis alias.kolom"],
    ["1452", "Nilai anak tidak ada di induk", "Isi induk dulu"],
    ["1451", "Induk masih ditunjuk anak", "Hapus anak dulu"],
    ["1005 (errno 150)", "Kunci tamu gagal dibuat", "Samakan tipe, tunjuk kunci primer, buat induk dulu"]
  ], [brs("Anak dan induk", 8, "1452 anak, 1451 induk", "1452 muncul saat mengisi tabel anak. 1451 muncul saat menghapus dari tabel induk."), { label: "➕ MySQL 8", target: "none", title: "Nomornya bisa berbeda", text: "Modul memakai MariaDB (MAMP). Di MySQL 8, kegagalan membuat kunci tamu bisa muncul sebagai 3780, 1822, atau 1824." }]),
  tbl("Pasangan yang Mirip", "Bedanya dalam Satu Baris", ["Ini", "Itu", "Pembeda"], [
    ["DELETE FROM buku;", "DROP TABLE buku;", "Isi hilang, atau tabelnya ikut hilang"],
    ["WHERE", "HAVING", "Per baris, atau per kelompok"],
    ["WHERE", "ON", "Menyaring baris, atau memasangkan baris"],
    ["COUNT(*)", "COUNT(kolom)", "Semua baris, atau hanya yang tidak NULL"],
    ["AND", "OR", "Semua syarat, atau cukup salah satu"],
    ["LIKE 'Sistem%'", "LIKE '%Sistem%'", "Diawali, atau memuat di mana pun"],
    ["Kunci primer", "Kunci tamu", "Unik di tabelnya, atau menunjuk tabel lain dan boleh berulang"],
    ["DISTINCT", "GROUP BY", "Membuang yang kembar, atau meringkas per kelompok"]
  ]),
  tbl("Angka Data Modul", "Hasil yang Sering Dipakai di Soal", ["Pertanyaan", "Jawaban"], [
    ["Jumlah buku dan total stok", `${satu("SELECT COUNT(*) FROM buku;")} buku, ${satu("SELECT SUM(stok) FROM buku;")} eksemplar`],
    ["Rata-rata stok", satu("SELECT AVG(stok) FROM buku;")],
    ["Buku per pengarang", jalan(L, "SELECT pengarang, COUNT(*) FROM buku GROUP BY pengarang ORDER BY pengarang;").rows.map(r => r.join(" ")).join(", ")],
    ["Peminjaman belum kembali", satu("SELECT COUNT(*) FROM peminjaman WHERE tgl_kembali IS NULL;")],
    ["Pinjaman per anggota", jalan(L, "SELECT a.nama, COUNT(*) FROM peminjaman p INNER JOIN anggota a ON p.id_anggota = a.id_anggota GROUP BY a.nama ORDER BY a.nama;").rows.map(r => r.join(" ")).join(", ")],
    ["peminjaman JOIN buku, dengan ON dan tanpa ON", `${adaOn} baris dan ${lupaOn} baris`]
  ]),
  tip("Kalau waktunya mepet", "<p>Hafalkan tiga hal ini: urutan pengerjaan kueri, pasangan WHERE–HAVING, dan pasangan 1452–1451. Ketiganya muncul di hampir semua topik P9–P14.</p>")
];

const CONTOH = [
  { label: "1 • Lihat ketiga tabel", sql: "SELECT * FROM buku;\nSELECT * FROM anggota;\nSELECT * FROM peminjaman;" },
  { label: "2 • Sedang dipinjam", sql: "SELECT a.nama, b.judul, p.tgl_pinjam\nFROM peminjaman AS p\nINNER JOIN anggota AS a ON p.id_anggota = a.id_anggota\nINNER JOIN buku AS b ON p.id_buku = b.id_buku\nWHERE p.tgl_kembali IS NULL\nORDER BY p.tgl_pinjam;" },
  { label: "3 • Pinjaman per prodi", sql: "SELECT a.prodi, COUNT(*) AS jumlah\nFROM peminjaman AS p\nINNER JOIN anggota AS a ON p.id_anggota = a.id_anggota\nGROUP BY a.prodi\nORDER BY jumlah DESC;" },
  { label: "4 • Soal lima tahap", sql: T5 },
  { label: "5 • Agregat di WHERE (1111)", sql: SALAH },
  { label: "6 • Kembalikan buku", sql: "UPDATE peminjaman SET tgl_kembali = '2026-10-15'\nWHERE id_pinjam = 'PJ0002';\nSELECT id_pinjam, tgl_kembali FROM peminjaman;" },
  { label: "7 • Anak tanpa induk (1452)", sql: "INSERT INTO peminjaman VALUES ('PJ0007','BK099','AG001','2026-10-12',NULL);" },
  { label: "8 • Hapus induk (1451)", sql: "DELETE FROM anggota WHERE id_anggota = 'AG001';" },
  { label: "9 • Lupa ON", sql: "SELECT p.id_pinjam, b.judul FROM peminjaman AS p, buku AS b;" }
];
const G = (sql) => nomor(galat(L, sql));
const PIL_GALAT = ["1052", "1054", "1064", "1111", "1451", "1452"];
const simulator = [
  lab({ profile: "bd-p16", label: "Lab SQL • Semua Materi", title: "Perpustakaan Lengkap: Tulis Kuerinya Sendiri", seed: SEED.lengkap,
    desc: "Ketiga tabel sudah berisi data modul. Coba tulis sendiri dulu untuk soal di latihan bawah, tombol contoh dipakai kalau buntu.", examples: CONTOH }),
  ex("Latihan 1 • Pakai Lab di Atas", "Jalankan Kuerinya, Isi Hasilnya", ["Permintaan", "Petunjuk", "Jawaban"], [
    ["Berapa buku yang terbit 2021 atau sesudahnya <strong>dan</strong> stoknya minimal 3?", "WHERE … AND …", [null, Number(satu("SELECT COUNT(*) FROM buku WHERE tahun >= 2021 AND stok >= 3;"))], "Pakai AND, karena kedua syarat harus dipenuhi."],
    ["Berapa judul yang memuat kata “Komputer”?", "LIKE", [null, Number(satu("SELECT COUNT(*) FROM buku WHERE judul LIKE '%Komputer%';"))], "Persen di kedua sisi: kata itu boleh di mana saja."],
    ["Total stok buku karya Andi Wibowo?", "SUM + WHERE", [null, Number(satu("SELECT SUM(stok) FROM buku WHERE pengarang = 'Andi Wibowo';"))], "Baris disaring dulu, baru dijumlahkan."],
    ["Ada berapa tahun terbit yang memiliki minimal dua judul?", "GROUP BY + HAVING", [null, Number(banyak("SELECT tahun FROM buku GROUP BY tahun HAVING COUNT(*) >= 2;"))], "Hitung baris hasilnya: satu baris per tahun yang lolos."],
    ["Berapa peminjaman oleh mahasiswa Sistem Informasi yang belum kembali?", "JOIN + IS NULL", [null, Number(satu("SELECT COUNT(*) FROM peminjaman p INNER JOIN anggota a ON p.id_anggota = a.id_anggota WHERE a.prodi = 'Sistem Informasi' AND p.tgl_kembali IS NULL;"))], "Prodi ada di tabel anggota, jadi perlu JOIN."],
    ["Berapa judul berbeda yang pernah dipinjam?", "DISTINCT", [null, Number(banyak("SELECT DISTINCT id_buku FROM peminjaman;"))], "Enam peminjaman, tetapi beberapa buku dipinjam lebih dari sekali."]
  ], { footer: "Kalau hasilmu berbeda, tekan <strong>Kembalikan data awal</strong> di lab. Mungkin ada baris yang sudah kamu ubah." }),
  ex("Latihan 2 • Klausa yang Tepat", "Syarat Ini Ditulis di Mana?", ["Syarat", "Klausa"], [
    ["Stok di bawah 3", [["WHERE", "HAVING", "ON"], "WHERE"], "Bisa diperiksa pada satu baris buku."],
    ["Rata-rata stok per pengarang di atas 3", [["WHERE", "HAVING", "ON"], "HAVING"], "Rata-rata baru ada sesudah dikelompokkan."],
    ["Nomor buku di peminjaman sama dengan nomor buku di tabel buku", [["WHERE", "HAVING", "ON"], "ON"], "Syarat pasangan dua tabel."],
    ["Belum dikembalikan", [["WHERE", "HAVING", "ON"], "WHERE"], "<code>tgl_kembali IS NULL</code>, per baris."],
    ["Anggota yang meminjam lebih dari dua kali", [["WHERE", "HAVING", "ON"], "HAVING"], "<code>COUNT(*) &gt; 2</code> dihitung per anggota."],
    ["Hanya anggota dengan status aktif Y", [["WHERE", "HAVING", "ON"], "WHERE"], "Kolom status ada di setiap baris anggota."]
  ]),
  ex("Latihan 3 • Tebak Galat", "Nomor Galat Mana yang Muncul?", ["Perintah", "Nomor galat"], [
    ["SELECT judl FROM buku;", "Kolom judl tidak ada."],
    ["SELECT id_buku, tgl_pinjam FROM peminjaman INNER JOIN buku ON peminjaman.id_buku = buku.id_buku;", "id_buku ada di kedua tabel (ambiguous)."],
    ["SELECT pengarang FROM buku WHERE COUNT(*) > 1 GROUP BY pengarang;", "Agregat di WHERE."],
    ["SELECT judul FROM buku ORDER BY judul WHERE stok > 2;", "ORDER BY ditulis sebelum WHERE."],
    ["DELETE FROM anggota WHERE id_anggota = 'AG002';", "AG002 masih ditunjuk peminjaman."],
    ["UPDATE peminjaman SET id_anggota = 'AG009' WHERE id_pinjam = 'PJ0001';", "AG009 tidak ada di tabel anggota. UPDATE pada tabel anak juga diperiksa."],
    ["SELECT peminjaman.id_pinjam FROM peminjaman AS p;", "Alias sudah dipasang, jadi nama aslinya tidak dikenal lagi."]
  ].map(([sql, why]) => [`<code>${sql.replace(/>/g, "&gt;")}</code>`, [PIL_GALAT, G(sql)], why]))
];

const flashcards = [
  K("Urutan", "Urutan pengerjaan kueri lengkap?", "FROM (+ JOIN) → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT."),
  K("Urutan", "Kenapa alias tidak bisa dipakai di WHERE?", "WHERE dikerjakan sebelum SELECT, jadi aliasnya belum ada."),
  K("Pilih klausa", "Kata “tiap”, “per”, “masing-masing” di soal menandakan apa?", "GROUP BY pada kolom sesudah kata itu."),
  K("Pilih klausa", "Syarat atas hasil COUNT ditulis di mana?", "HAVING, sesudah GROUP BY."),
  K("NULL", "Tiga aturan NULL yang sering diuji?", "Ditulis tanpa kutip, dicari dengan IS NULL, dan tidak dihitung oleh COUNT(kolom)."),
  K("JOIN", "Bagaimana tahu syarat ON sudah benar?", "Kunci tamu = kunci primer yang ditunjuknya. Hasilnya sebanyak baris tabel anak, kalau semua baris punya pasangan."),
  K("JOIN", "JOIN tanpa ON pada 6 dan 10 baris menghasilkan?", `${lupaOn} baris (perkalian silang), tanpa pesan galat.`),
  K("Kunci tamu", "Urutan mengisi dan menghapus data?", "Mengisi: induk dulu, lalu anak. Menghapus: anak dulu, lalu induk."),
  K("Galat", "1452 dan 1451?", "1452: baris anak menunjuk induk yang tidak ada. 1451: baris induk masih ditunjuk anak."),
  K("Galat", "Tiga kesalahan yang tidak memunculkan galat?", "UPDATE/DELETE tanpa WHERE, JOIN tanpa ON, dan pembandingan = NULL."),
  K("DML", "Cara memeriksa UPDATE yang baru dijalankan?", "Bandingkan rows affected dengan jumlah baris yang dimaksud."),
  K("Pasangan", "DISTINCT atau GROUP BY?", "DISTINCT hanya membuang nilai kembar. GROUP BY dipakai kalau tiap kelompok perlu dihitung.")
];

const lintas = [
  Q("Soal meminta “jumlah peminjaman tiap anggota yang prodinya Sistem Informasi, hanya yang lebih dari satu kali”. Klausa yang dibutuhkan adalah…", ["JOIN, WHERE, GROUP BY, HAVING", "WHERE dan ORDER BY saja", "JOIN dan LIMIT", "GROUP BY dan DISTINCT"], 0, "Prodi ada di tabel lain (JOIN), disaring per baris (WHERE), dihitung per anggota (GROUP BY), lalu disaring per kelompok (HAVING)."),
  Q("Kueri <code>SELECT b.judul, COUNT(*) AS jml FROM peminjaman p INNER JOIN buku b ON p.id_buku = b.id_buku WHERE jml &gt; 1 GROUP BY b.judul;</code> ditolak karena…", ["Alias jml belum ada saat WHERE dikerjakan", "INNER JOIN tidak boleh bersama GROUP BY", "COUNT(*) tidak boleh diberi alias", "Kurang satu klausa ON"], 0, "SELECT dikerjakan sesudah WHERE. Syaratnya pindah ke HAVING COUNT(*) > 1."),
  Q("Urutan yang benar untuk menghapus buku BK002 beserta riwayat peminjamannya adalah…", ["DELETE baris peminjaman BK002, lalu DELETE baris buku BK002", "DELETE baris buku BK002, lalu baris peminjamannya", "DROP TABLE buku, lalu DROP TABLE peminjaman", "UPDATE buku menjadi NULL, lalu DELETE"], 0, "Baris anak dihapus lebih dulu, kalau tidak muncul ERROR 1451."),
  Q("Perintah mana yang berjalan tanpa galat, tetapi hasilnya hampir pasti salah?", ["DELETE FROM peminjaman;", "INSERT INTO peminjaman dengan id_buku BK099", "SELECT judl FROM buku;", "SELECT judul FROM buku WHERE COUNT(*) > 1;"], 0, "Tanpa WHERE, semua baris terhapus dan yang muncul justru pesan berhasil."),
  Q("<code>SELECT COUNT(*), COUNT(tgl_kembali) FROM peminjaman;</code> menghasilkan 6 dan 2. Kesimpulannya…", ["Empat buku belum dikembalikan", "Dua buku belum dikembalikan", "Ada empat baris yang rusak", "Kueri salah karena dua angka itu harus sama"], 0, "COUNT(kolom) melewati NULL. 6 − 2 = 4 baris tgl_kembali masih NULL."),
  Q("Hasil JOIN peminjaman dan buku kosong, padahal kedua tabel berisi. Penyebab paling mungkin…", ["ON memasangkan p.id_anggota dengan b.id_buku", "Tabel buku tidak punya kunci primer", "SELECT memakai tanda bintang", "Lupa menulis ON"], 0, "Nilai AG… tidak pernah sama dengan BK…. Kalau ON lupa ditulis, hasilnya justru membengkak."),
  Q("Untuk menampilkan tiga anggota yang paling sering meminjam, bagian akhir kuerinya adalah…", ["GROUP BY a.nama ORDER BY COUNT(*) DESC LIMIT 3", "ORDER BY COUNT(*) DESC GROUP BY a.nama LIMIT 3", "LIMIT 3 GROUP BY a.nama", "HAVING COUNT(*) = 3"], 0, "Kelompokkan, urutkan menurun, lalu ambil tiga teratas."),
  Q("Kolom <code>id_anggota</code> di peminjaman bertanda MUL pada DESCRIBE. Artinya…", ["Nilainya boleh berulang; ini kolom kunci tamu", "Nilainya harus unik", "Kolomnya boleh berisi beberapa nilai sekaligus", "Kolomnya wajib NULL"], 0, "Satu anggota boleh meminjam berkali-kali, jadi nomornya muncul di beberapa baris."),
  Q("Syarat <code>WHERE prodi = 'Sistem Informasi' OR prodi = 'Teknik Informatika' AND status_aktif = 'Y'</code> meloloskan anggota SI yang tidak aktif karena…", ["AND dikerjakan lebih dulu daripada OR", "OR dikerjakan lebih dulu daripada AND", "Teks harus memakai kutip ganda", "status_aktif bukan kunci primer"], 0, "Yang dibaca: SI, atau (TI dan aktif). Beri kurung pada bagian OR-nya."),
  Q("Pernyataan yang benar tentang ORDER BY adalah…", ["Boleh memakai alias karena dikerjakan sesudah SELECT", "Harus ditulis sebelum WHERE", "Hanya boleh memakai kolom bilangan", "Mengubah urutan baris di dalam tabel"], 0, "Urutannya hanya berlaku pada tampilan hasil.")
];

module.exports = {
  inti,
  hero: { title: "Satu Kueri Lengkap, dari JOIN sampai ORDER BY", text: "Rangkaian perintah dari <strong>mengisi tabel</strong>, <strong>menyaring dan mengelompokkan</strong>, sampai <strong>menggabungkan tiga tabel</strong>." },
  materi, cheatsheet, simulator, flashcards, lintas,
  ringkasan: `🧭 URUTAN KERJA: FROM+JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
🔎 Per baris = WHERE • per kelompok = HAVING • pasangan tabel = ON
🕳️ NULL: tanpa kutip, IS NULL, tidak dihitung COUNT(kolom)
🔗 Isi: induk dulu. Hapus: anak dulu. 1452 = anak, 1451 = induk
⚠️ Tanpa galat tapi salah: UPDATE/DELETE tanpa WHERE, JOIN tanpa ON (6×10=60), = NULL`
};
if (onSalah !== "0" || adaOn !== "6" || lupaOn !== "60") throw new Error("uas_bd: angka JOIN berubah");
