// Blok "tebak" dan "duel" untuk matkul jurusan (Algoritma, Basis Data, PWD, DSI), P9 ke atas.
// Format blok: lihat komentar di web/src/scripts/duel.js.
// Menambah satu: tulis entri { di: "matkul/pertemuan", sesudah: "judul blok materi", blok } di PASANG.
const { BUKU5, BUKU10, PINJAM } = require("./bd_uas_util.js");
const TEBAK = "Tebak Dulu", DUEL = "Duel";

// ---------- Algoritma dan Pemrograman ----------
const SLIDE = [90, 50, 70, 95, 30, 35, 15]; // data slide P13
const duelSorting = {
  type: "duel", label: DUEL, title: "Selection Sort vs Bubble Sort pada Data Slide",
  desc: "Data: <code>90 50 70 95 30 35 15</code>. Satu langkah = satu perbandingan atau satu kali menyalin angka. Menukar dua angka lewat <code>tmp</code> = tiga salinan.",
  q: "Mana yang selesai dengan langkah lebih sedikit?",
  opts: ["Selection sort", "Bubble sort", "Sama banyak"], ans: 0, menang: 0,
  nama: ["Selection sort", "Bubble sort"], sort: { algo: ["selection", "bubble"], data: SLIDE },
  why: "Perbandingannya sama, 21 kali. Yang berbeda pertukarannya: selection sort menukar paling banyak sekali per putaran (6 pertukaran = 18 salinan), bubble sort 16 pertukaran = 48 salinan. Totalnya 21 + 18 = <strong>39</strong> langkah melawan 21 + 48 = <strong>69</strong>. Coba data lain di <a href=\"#/c/struktur-data-algoritma/m/balapan-sorting\">Balapan Sorting</a>."
};
const tebakSequential = (() => {
  const K = 95, at = SLIDE.indexOf(K);
  return {
    type: "tebak", label: TEBAK, title: "Berapa Kali Membandingkan?",
    desc: `Fungsi di atas dipanggil dengan data slide P13 dan <code>K = ${K}</code>.`,
    q: `Berapa kali <code>A[i] != K</code> diperiksa sampai fungsi selesai?`,
    opts: ["3 kali", "4 kali", "7 kali"], ans: 1,
    kode: ["int i = 0;", "while (i < n && A[i] != K)", "    i = i + 1;", "if (i < n) return i;", "else return -1;"],
    array: SLIDE, keluaran: "Nilai yang dikembalikan",
    langkah: [
      { say: "<code>i</code> diisi 0, jadi pencarian mulai dari elemen paling kiri.", baris: [0] },
      ...SLIDE.slice(0, at).map((v, i) => ({ say: `Perbandingan ke-${i + 1}: <code>A[${i}]</code> berisi ${v}, bukan ${K}. Lanjut ke <code>i = ${i + 1}</code>.`, baris: [1, 2], on: [i], off: i ? [i - 1] : [] })),
      { say: `Perbandingan ke-${at + 1}: <code>A[${at}]</code> berisi ${K}, sama dengan K. Syarat while salah, loop berhenti.`, baris: [1], on: [at], off: [at - 1] },
      { say: `<code>i</code> masih kurang dari n, jadi yang dikembalikan adalah indeksnya. Elemen sesudahnya tidak pernah dibaca.`, baris: [3], ok: [at], out: String(at) }
    ],
    why: `Indeks dimulai dari 0. Data yang ketemu di indeks ${at} berarti sudah ada ${at + 1} perbandingan: indeks 0, 1, 2, dan 3. Jawaban 3 adalah <strong>nilai yang dikembalikan</strong>, bukan banyak perbandingannya.`
  };
})();

// ---------- Basis Data ----------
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

// ---------- Pemrograman Web Dinamis ----------
const tebakKutip = {
  type: "tebak", label: TEBAK, title: "Apa yang Ditampilkan echo?",
  desc: "Baris echo ini memakai kutip tunggal dan titik sekaligus.",
  q: "Apa yang tampil di browser?",
  opts: ["Nama: Ahmad, umur: 19", "Nama: Ahmad, umur: $umur", "Nama: $nama, umur: $umur"], ans: 1,
  kode: ["$nama = \"Ahmad\";", "$umur = 19;", "echo 'Nama: ' . $nama . ', umur: $umur';"], keluaran: "Tampil di browser",
  langkah: [
    { say: "Variabel <code>$nama</code> berisi teks Ahmad.", baris: [0] },
    { say: "Variabel <code>$umur</code> berisi angka 19.", baris: [1] },
    { say: "Potongan pertama ada di dalam kutip tunggal, jadi disalin apa adanya.", baris: [2], kartu: ["'Nama: '", "Nama: "] },
    { say: "Setelah titik, <code>$nama</code> berada <strong>di luar</strong> kutip. PHP membaca isi variabelnya.", baris: [2], kartu: ["$nama", "Ahmad"] },
    { say: "<code>$umur</code> berada <strong>di dalam</strong> kutip tunggal. PHP menganggapnya tulisan biasa, bukan variabel.", baris: [2], kartu: ["', umur: $umur'", ", umur: $umur"] },
    { say: "Titik menyambung ketiga potongan menjadi satu teks.", baris: [2], out: "Nama: Ahmad, umur: $umur" }
  ],
  why: "Yang menentukan adalah letak variabelnya. Di luar kutip selalu dibaca, di dalam kutip tunggal tidak pernah. Supaya 19 ikut tampil, tulis <code>\"Nama: $nama, umur: $umur\"</code> dengan kutip ganda, atau keluarkan <code>$umur</code> dari kutip lalu sambung dengan titik."
};
const duelValidasi = {
  type: "duel", label: DUEL, title: "Validasi di Browser vs Validasi di Server",
  desc: "Pengguna mematikan JavaScript, lalu mengirim form dengan email <code>ahmad@kampus</code>. Tiap sisi hanya punya satu jenis validasi.",
  q: "Validasi mana yang tetap menolak email itu?",
  opts: ["Di browser (JavaScript)", "Di server (PHP)", "Dua-duanya"], ans: 1, menang: 1,
  nama: ["Hanya di browser", "Hanya di server"],
  langkah: [
    { a: "Tombol Kirim diklik", kiri: "Kode validasi tidak berjalan karena JavaScript mati.", kanan: "Belum ada pemeriksaan.", nada: ["bad", ""], say: "Validasi P9 menunggu event <code>submit</code>. Tanpa JavaScript, tidak ada yang menahan pengiriman." },
    { a: "Data tiba di server", kiri: "PHP langsung menerima isinya.", kanan: "<code>filter_var()</code> menghasilkan <code>false</code>.", nada: ["bad", "ok"], say: "PHP berjalan di server, jadi pengguna tidak bisa mematikannya dari browser." },
    { a: "Hasil akhir", kiri: "<code>ahmad@kampus</code> tersimpan.", kanan: "Format email tidak valid!", nada: ["bad", "ok"], say: "Data yang salah hanya tertahan di sisi yang memeriksa di server." },
    { a: "Kalau JavaScript menyala", kiri: "Pesan muncul seketika, tanpa memuat ulang halaman.", kanan: "Pesan baru muncul setelah form dikirim.", nada: ["ok", ""], say: "Validasi browser tetap berguna: pengguna langsung tahu kesalahannya." }
  ],
  why: "Semua yang berjalan di browser bisa dimatikan atau diubah pengguna, jadi validasi di server <strong>wajib</strong>. Validasi JavaScript dipakai sebagai tambahan supaya pengguna cepat mendapat pesan. Aplikasi yang baik memakai keduanya."
};

// ---------- Dasar-dasar Sistem Informasi ----------
const tebakMetode = {
  type: "tebak", label: TEBAK, title: "Metode Pengembangan Mana yang Cocok?",
  desc: "Sebuah klinik ingin sistem antrean. Pemiliknya belum yakin kebutuhannya, jadi ia minta <strong>contoh tampilan yang bisa dicoba setiap dua minggu, lalu diperbaiki</strong> sesuai masukan petugas.",
  q: "Metode mana yang paling sesuai?",
  opts: ["Structured methods", "Rapid Application Development (RAD)", "Object-oriented methods"], ans: 1,
  kandidat: ["Structured", "RAD", "Object-oriented"],
  langkah: [
    { say: "Mulai dari tiga metode di modul, lalu coret dengan petunjuk di cerita.", on: [0, 1, 2] },
    { say: "Petunjuk 1: dicoba lalu diperbaiki berulang kali, berarti butuh <em>iterative model</em>. Structured methods memakai <em>linear model</em>, jadi dicoret.", on: [1, 2], off: [0], kartu: ["Dicoba, lalu diperbaiki", "Iterative model"] },
    { say: "Petunjuk 2: contoh tampilan yang bisa dicoba adalah <em>prototype</em>. Prototyping adalah ciri RAD, sedangkan ciri object-oriented adalah <em>object modelling</em>, yang tidak disebut di cerita.", on: [1], off: [2], kartu: ["Contoh tampilan yang bisa dicoba", "Prototyping"] },
    { say: "Yang tersisa RAD. Contoh metodenya di modul: DSDM.", ok: [1] }
  ],
  why: "RAD = <em>iterative model</em> + <em>prototyping</em>. Object-oriented juga bisa iteratif, jadi kata \"berulang\" saja belum cukup. Yang memastikan adalah <strong>prototyping</strong>. Structured cocok kalau kebutuhannya sudah jelas sejak awal, karena setiap tahap punya input dan output yang pasti."
};
const duelImplementasi = {
  type: "duel", label: DUEL, title: "Direct Conversion vs Parallel Implementation",
  desc: "Kampus mengganti sistem KRS. Di hari kedua, sistem baru gagal menyimpan data.",
  q: "Dengan tipe mana mahasiswa tetap bisa mengisi KRS hari itu?",
  opts: ["Direct Conversion", "Parallel Implementation", "Dua-duanya"], ans: 1, menang: 1,
  nama: ["Direct Conversion", "Parallel Implementation"],
  langkah: [
    { a: "Hari 1", kiri: "Sistem lama dimatikan. Semua langsung memakai sistem baru.", kanan: "Sistem baru dipakai bersamaan dengan sistem lama.", say: "Direct Conversion tidak punya masa transisi. Parallel menjalankan dua sistem sekaligus." },
    { a: "Hari 2, sistem baru gagal", kiri: "Pengisian KRS berhenti.", kanan: "Pengisian KRS lanjut di sistem lama.", nada: ["bad", "ok"], say: "Kerusakannya sama. Yang berbeda adalah ada tidaknya sistem cadangan." },
    { a: "Selama perbaikan", kiri: "Semua menunggu sampai selesai.", kanan: "Perbaikan bisa dikerjakan tanpa menghentikan layanan.", nada: ["bad", "ok"], say: "Karena itu modul menyebut Parallel sebagai <em>The Cautious Approach</em>." },
    { a: "➕ Tenaga dan biaya", kiri: "Lebih ringan, hanya satu sistem yang dijalankan.", kanan: "Lebih berat, dua sistem dijalankan dan datanya harus dicocokkan.", nada: ["ok", "bad"], say: "Keamanan Parallel ada harganya: selama masa transisi pekerjaannya bertambah." }
  ],
  why: "Parallel Implementation masih punya sistem lama sebagai cadangan. Direct Conversion (<em>Big-Bang</em>) lebih cepat dan murah, tetapi kegagalan langsung menghentikan pekerjaan. Kata kunci di soal: \"tanpa masa transisi\" berarti Direct, \"bersamaan dengan sistem lama\" berarti Parallel, \"bertahap per bagian\" berarti Hybrid."
};

const ALP = "algoritma-pemrograman", BD = "sif002-basis-data", PWD = "pemrograman-web-dinamis", DSI = "dasar-sistem-informasi";
const PASANG = [
  { di: `${ALP}/p13`, sesudah: "Jejak Bubble Sort pada Data Slide (90 50 70 95 30 35 15)", blok: duelSorting },
  { di: `${ALP}/p14`, sesudah: "sequential-search.cpp", blok: tebakSequential },
  { di: `${BD}/p10`, sesudah: "AND, OR, dan NOT", blok: tebakOr },
  { di: `${BD}/p14`, sesudah: "Kalau ingin buku yang belum pernah dipinjam ikut tampil", blok: duelJoin },
  { di: `${PWD}/p10`, sesudah: "Hasil echo", blok: tebakKutip },
  { di: `${PWD}/p11`, sesudah: "2c. Validasi di Server: empty() dan filter_var()", blok: duelValidasi },
  { di: `${DSI}/p11`, sesudah: "Perbandingan 3 Development Methods", blok: tebakMetode },
  { di: `${DSI}/p14`, sesudah: "Direct Conversion vs Parallel vs Hybrid", blok: duelImplementasi }
];
// Sisipkan setiap blok sesudah blok materi yang judulnya (atau nama berkas kodenya) persis sama
module.exports = lib => PASANG.forEach(({ di, sesudah, blok }) => {
  const [cid, mid] = di.split("/"), c = lib.find(x => x.id === cid), m = c && c.meetings.find(x => x.id === mid);
  const at = m ? m.materi.reduce((a, b, i) => [b.title, b.heading, b.file].includes(sesudah) ? a.concat(i) : a, []) : [];
  if (at.length !== 1) throw new Error(`tebak_duel: "${sesudah}" ditemukan ${at.length} kali di ${di}`);
  m.materi = m.materi.slice(); m.materi.splice(at[0] + 1, 0, blok);
});
