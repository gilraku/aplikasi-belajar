// Isi blok "tebak" dan "duel" Basis Data P9–P14. Dipasang di tebak_duel.js; format blok ada di web/src/scripts/duel.js.
const { BUKU5, BUKU10, PINJAM } = require("./bd_uas_util.js");
const TEBAK = "Tebak Dulu", DUEL = "Duel";

const tebakOr = (() => {
  const lolos = BUKU5.map(b => [b[3] >= 2020, b[4] >= 3]);
  return {
    type: "tebak", label: TEBAK, title: "AND Diganti OR",
    desc: "Kueri pertama di atas memakai AND dan hasilnya 2 baris. Sekarang penggabungnya diganti OR.",
    q: "Berapa baris yang tampil?",
    opts: ["2 baris", "4 baris", "5 baris"], ans: 1,
    kode: ["SELECT judul, tahun, stok FROM buku", "WHERE tahun >= 2020 OR stok >= 3;"],
    tabel: { kolom: ["judul", "tahun", "stok"], baris: BUKU5.map(b => [b[1], b[3], b[4]]) }, keluaran: "Hasil",
    langkah: [
      { say: "FROM dikerjakan lebih dulu: kelima baris tabel buku diambil.", baris: [0], on: [0, 1, 2, 3, 4] },
      ...BUKU5.map((b, i) => {
        const [t, s] = lolos[i], ket = `tahun ${b[3]} ${t ? "memenuhi" : "tidak memenuhi"}, stok ${b[4]} ${s ? "memenuhi" : "tidak memenuhi"}`;
        return { say: `<strong>${b[1]}</strong>: ${ket}. ${t && s ? "Dua-duanya benar, lolos." : t || s ? "Satu syarat benar sudah cukup, lolos." : "Tidak ada yang benar, disisihkan."}`, baris: [1], on: [i], [t || s ? "ok" : "off"]: [i] };
      }),
      { say: "Baris yang lolos ditampilkan dengan tiga kolom yang diminta SELECT.", baris: [0], out: `${lolos.filter(x => x[0] || x[1]).length} rows in set` }
    ],
    why: "OR meloloskan baris yang memenuhi <strong>salah satu</strong> syarat. Hanya Jaringan Komputer Dasar (2018, stok 2) yang gagal di keduanya. Dengan AND, Dasar Pemrograman dan Statistika ikut gugur karena masing-masing hanya memenuhi satu syarat."
  };
})();
const duelJoin = (() => {
  const pasangan = id => PINJAM.filter(p => p[1] === id).map(p => [id, p[0]]);
  const ada = BUKU10.filter(b => pasangan(b[0]).length).length;
  // Buku berurutan yang sama-sama belum pernah dipinjam digabung menjadi satu langkah
  const grup = BUKU10.reduce((g, b) => { const kosong = !pasangan(b[0]).length, akhir = g[g.length - 1]; if (kosong && akhir && akhir.kosong) akhir.id.push(b[0]); else g.push({ kosong, id: [b[0]] }); return g; }, []);
  return {
    type: "duel", label: DUEL, title: "➕ INNER JOIN vs LEFT JOIN",
    desc: `<code>SELECT b.id_buku, p.id_pinjam FROM buku b … JOIN peminjaman p ON p.id_buku = b.id_buku;</code> Tabel <code>buku</code> berisi ${BUKU10.length} baris, <code>peminjaman</code> ${PINJAM.length} baris, dan ${BUKU10.length - ada} buku belum pernah dipinjam. LEFT JOIN di luar modul P14.`,
    q: "Berapa baris hasil LEFT JOIN?",
    opts: ["6 baris", "10 baris", "12 baris"], ans: 2,
    nama: ["INNER JOIN", "LEFT JOIN"], kolom: ["id_buku", "id_pinjam"], satuan: "baris",
    langkah: grup.map(({ kosong, id }) => {
      if (kosong) return { say: `${id.join(", ")} belum pernah dipinjam. INNER JOIN membuangnya, LEFT JOIN tetap menampilkannya dengan <code>NULL</code>.`, kiri: [], kanan: id.map(x => [x, "NULL"]) };
      const p = pasangan(id[0]);
      return { say: p.length > 1 ? `${id[0]} dipinjam ${p.length} kali, jadi bukunya muncul ${p.length} baris di kedua hasil.` : `${id[0]} dipinjam sekali. Kedua JOIN menghasilkan satu baris.`, kiri: p, kanan: p };
    }),
    why: `LEFT JOIN menampilkan semua pasangan yang cocok (${PINJAM.length} baris) <strong>ditambah</strong> ${BUKU10.length - ada} buku tanpa pasangan, jadi ${PINJAM.length + BUKU10.length - ada} baris. Bukan ${BUKU10.length}, karena BK002 dan BK009 masing-masing muncul dua kali. Pakai INNER JOIN untuk melihat transaksi yang terjadi, dan LEFT JOIN kalau baris tanpa pasangan juga perlu terlihat, misalnya buku yang belum pernah dipinjam.`
  };
})();

// P9: baris yang cocok dan baris yang benar-benar berubah
const tebakAffected = (() => {
  const cocok = BUKU5.map((b, i) => b[4] <= 3 ? i : -1).filter(i => i >= 0), ubah = cocok.filter(i => BUKU5[i][4] !== 3);
  return {
    type: "tebak", label: TEBAK, title: "Berapa Rows Affected?",
    desc: "Stok yang tersisa sedikit disamakan menjadi 3 dengan satu perintah UPDATE.",
    q: "Berapa baris yang dilaporkan sebagai <code>rows affected</code>?",
    opts: ["2 baris", "3 baris", "5 baris"], ans: 0,
    kode: ["UPDATE buku SET stok = 3", "WHERE stok <= 3;"],
    tabel: { kolom: ["id_buku", "judul", "stok"], baris: BUKU5.map(b => [b[0], b[1], b[4]]) }, keluaran: "Pesan hasil",
    langkah: [
      { say: "WHERE dikerjakan lebih dulu untuk memilih barisnya.", baris: [1] },
      ...BUKU5.map((b, i) => ({ say: b[4] > 3 ? `<strong>${b[0]}</strong>: stok ${b[4]} lebih dari 3, jadi tidak terkena.` : b[4] === 3 ? `<strong>${b[0]}</strong>: stok 3 memenuhi syarat, tetapi diisi 3 lagi. Cocok, tidak berubah.` : `<strong>${b[0]}</strong>: stok ${b[4]} memenuhi syarat dan berubah menjadi 3.`, baris: b[4] > 3 ? [1] : [0], on: [i], [ubah.includes(i) ? "ok" : "off"]: [i] })),
      { say: "Pesan memisahkan baris yang cocok dan baris yang berubah.", baris: [0], out: `${ubah.length} rows affected · Rows matched: ${cocok.length} Changed: ${ubah.length}` }
    ],
    why: "Untuk UPDATE, <code>rows affected</code> menghitung baris yang <strong>isinya benar-benar berubah</strong>, bukan yang cocok dengan WHERE. BK002 cocok, tetapi stoknya sudah 3. Jumlah baris yang disaring WHERE ada di <code>Rows matched</code>."
  };
})();

// P11: letak % pada LIKE
const duelLike = (() => {
  const awal = j => /^s/i.test(j), mana = j => /s/i.test(j);
  const ket = {
    BK001: "Huruf s ada di tengah kata Dasar. Pola kiri menuntut s di awal judul.",
    BK002: "Diawali S, jadi cocok dengan kedua pola. <code>%</code> juga boleh mewakili nol huruf.",
    BK003: "Judulnya diawali J. Huruf s baru muncul di kata Dasar.",
    BK004: "Diawali A, tetapi ada s di Analisis dan Sistem.",
    BK005: "Diawali S, jadi cocok dengan kedua pola."
  };
  return {
    type: "duel", label: DUEL, title: "LIKE 'S%' vs LIKE '%s%'",
    desc: "<code>SELECT judul FROM buku WHERE judul LIKE …;</code> dijalankan pada lima buku. ➕ Dengan pengaturan bawaan MariaDB, LIKE tidak membedakan huruf besar dan kecil.",
    q: "Berapa judul yang cocok dengan <code>'%s%'</code>?",
    opts: ["2 judul", "3 judul", "5 judul"], ans: 2,
    nama: ["LIKE 'S%'", "LIKE '%s%'"], kolom: ["judul"], satuan: "judul",
    langkah: BUKU5.map(b => ({ say: `<strong>${b[1]}</strong>: ${ket[b[0]]}`, kiri: awal(b[1]) ? [[b[1]]] : [], kanan: mana(b[1]) ? [[b[1]]] : [] })),
    why: "<code>'S%'</code> berarti <strong>diawali</strong> S, hanya 2 judul. <code>'%s%'</code> berarti s boleh ada <strong>di mana saja</strong>, dan kelima judul punya huruf itu. Untuk kotak pencarian pakai <code>'%kata%'</code>, untuk daftar menurut huruf awal pakai <code>'S%'</code>."
  };
})();

// P12: syarat stok >= 3 di WHERE dan di HAVING
const duelHaving = (() => {
  const nama = [...new Set(BUKU10.map(b => b[2]))];
  const total = (n, syarat) => { const x = BUKU10.filter(b => b[2] === n && syarat(b)); return x.length ? x.reduce((a, b) => a + b[4], 0) : null; };
  const stok = n => BUKU10.filter(b => b[2] === n).map(b => b[4]);
  return {
    type: "duel", label: DUEL, title: "Syarat di WHERE vs di HAVING",
    desc: "Kiri: <code>WHERE stok &gt;= 3 GROUP BY pengarang</code>. Kanan: <code>GROUP BY pengarang HAVING SUM(stok) &gt;= 3</code>. Keduanya menampilkan <code>pengarang, SUM(stok)</code> dari sepuluh buku.",
    q: "Pengarang mana yang hanya muncul di hasil HAVING?",
    opts: ["Budi Santoso", "Dewi Anggraini", "Maya Sari"], ans: 2,
    nama: ["WHERE stok >= 3", "HAVING SUM(stok) >= 3"], kolom: ["pengarang", "SUM(stok)"], satuan: "kelompok",
    langkah: nama.map(n => {
      const s = stok(n), semua = total(n, () => true), w = total(n, b => b[4] >= 3), h = semua >= 3 ? semua : null, isi = `<strong>${n}</strong>: stok bukunya ${s.join(" dan ")}`;
      const say = s.length > 1 ? (w == null ? `${isi}. Tiap buku di bawah 3, jadi WHERE membuang semuanya. Jumlahnya ${semua}, jadi lolos HAVING.` : `<strong>${n}</strong>: stok bukunya ${s.join(", ")}. Semua lolos WHERE, dan jumlahnya ${semua} lolos HAVING.`)
        : w == null ? `${isi}. Hanya satu buku, jadi tidak lolos keduanya.` : `${isi}. Hanya satu buku, lolos keduanya.`;
      return { say, kiri: w == null ? [] : [[n, w]], kanan: h == null ? [] : [[n, h]] };
    }),
    why: "WHERE memeriksa <strong>satu buku</strong> sebelum dikelompokkan, HAVING memeriksa <strong>hasil hitungan satu kelompok</strong>. Dua buku Maya Sari berstok 2 dan 1. Satu per satu gagal, tetapi jumlahnya 3. Kalau pertanyaannya tentang satu baris, pakai WHERE. Kalau tentang jumlah atau rata-rata kelompok, pakai HAVING."
  };
})();

// P13: penjagaan kunci tamu
const PERINTAH_FK = ["INSERT INTO buku VALUES ('BK011','Etika Profesi','Siti Nurhaliza',2023,2);", "INSERT INTO peminjaman VALUES ('PJ0007','BK011','AG002','2026-10-12',NULL);", "DELETE FROM peminjaman WHERE id_buku = 'BK005';", "DELETE FROM buku WHERE id_buku = 'BK005';", "DELETE FROM buku WHERE id_buku = 'BK011';"];
const tebakFk = {
  type: "tebak", label: TEBAK, title: "Perintah Mana yang Ditolak?",
  desc: "Lima perintah dijalankan berurutan pada data lengkap P13. BK005 sedang tercatat di satu peminjaman (PJ0005).",
  q: "Perintah mana yang ditolak DBMS?",
  opts: ["Perintah 2, meminjam BK011", "Perintah 4, menghapus BK005", "Perintah 5, menghapus BK011"], ans: 2,
  kode: PERINTAH_FK.map((x, i) => `${i + 1}. ${x}`), keluaran: "Pesan hasil",
  langkah: [
    { say: "Tabel induk boleh ditambah kapan saja. BK011 sekarang ada.", baris: [0], out: "1. Query OK, 1 row affected" },
    { say: "BK011 sudah ada di tabel buku dan AG002 ada di tabel anggota, jadi peminjaman ini diterima.", baris: [1], out: "2. Query OK, 1 row affected" },
    { say: "Menghapus baris anak tidak pernah melanggar kunci tamu.", baris: [2], out: "3. Query OK, 1 row affected" },
    { say: "Peminjaman yang menunjuk BK005 sudah hilang di perintah 3, jadi bukunya boleh dihapus.", baris: [3], out: "4. Query OK, 1 row affected" },
    { say: "BK011 masih ditunjuk PJ0007 dari perintah 2.", baris: [4], out: "5. ERROR 1451: Cannot delete or update a parent row" }
  ],
  why: "Yang dijaga adalah baris induk yang <strong>masih ditunjuk saat itu</strong>, jadi urutan perintah menentukan. BK005 bisa dihapus karena peminjamannya dihapus lebih dulu. BK011 tidak bisa, karena peminjamannya masih ada. Nomor 1451 berarti masalahnya di baris induk, 1452 di baris anak."
};

module.exports = { tebakOr, duelJoin, tebakAffected, duelLike, duelHaving, tebakFk, PERINTAH_FK };
