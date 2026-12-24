// Isi blok "tebak" dan "duel" Algoritma dan Pemrograman P9–P15. Dipasang di tebak_duel.js; format blok ada di web/src/scripts/duel.js.
const TEBAK = "Tebak Dulu", DUEL = "Duel";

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
    why: `Indeks dimulai dari 0. Data yang ketemu di indeks ${at} berarti sudah ada ${at + 1} perbandingan: indeks 0, 1, 2, dan 3. Jawaban 3 adalah <strong>nilai yang dikembalikan</strong>, bukan banyak perbandingannya. Bandingkan dengan pencarian biner dan hash table di <a href="#/c/struktur-data-algoritma/m/balapan-pencarian">Balapan Pencarian</a>.`
  };
})();

// P9: isi array yang kurang diisi 0, dan loop memakai elemen yang baru saja diubah
const tebakArray = {
  type: "tebak", label: TEBAK, title: "Isi Elemen Terakhir",
  desc: "Array berukuran 5, tetapi hanya tiga nilai yang ditulis. Setelah itu setiap elemen ditambah elemen di kirinya.",
  q: "Angka berapa yang dicetak?",
  opts: ["0", "30", "60"], ans: 2,
  kode: ["int a[5] = {10, 20, 30};", "for (int i = 1; i < 5; i++)", "    a[i] = a[i] + a[i - 1];", "cout << a[4];"], keluaran: "Output",
  langkah: [
    { say: "Nilai yang tidak ditulis diisi 0, jadi isi awalnya <code>{10, 20, 30, 0, 0}</code>.", baris: [0], kartu: ["Isi awal", "10, 20, 30, 0, 0"] },
    { say: "Loop mulai dari <code>i = 1</code>: 20 ditambah elemen di kirinya, 10.", baris: [1, 2], kartu: ["i = 1", "a[1] = 20 + 10 = 30"] },
    { say: "<code>a[1]</code> sudah berubah menjadi 30, dan nilai baru itulah yang dipakai.", baris: [1, 2], kartu: ["i = 2", "a[2] = 30 + 30 = 60"] },
    { say: "Elemen ini tadinya 0, lalu ditambah 60.", baris: [1, 2], kartu: ["i = 3", "a[3] = 0 + 60 = 60"] },
    { say: "Putaran terakhir. Isi array sekarang <code>{10, 30, 60, 60, 60}</code>.", baris: [1, 2], kartu: ["i = 4", "a[4] = 0 + 60 = 60"] },
    { say: "Yang dicetak hanya elemen terakhir, indeks 4.", baris: [3], out: "60" }
  ],
  why: "Dua hal yang menentukan: nilai yang tidak ditulis saat inisialisasi menjadi <strong>0</strong>, dan loop memakai <code>a[i - 1]</code> yang <strong>sudah diperbarui</strong> di putaran sebelumnya. Jawaban 0 berarti <code>a[4]</code> dianggap tidak berubah, padahal loop berjalan sampai <code>i = 4</code>."
};

// P10: menyalin object struct
const tebakStruct = {
  type: "tebak", label: TEBAK, title: "Nilai Siapa yang Berubah?",
  desc: "Object <code>tono</code> dibuat dari <code>budi</code>, lalu nilainya diganti.",
  q: "Angka berapa yang dicetak?",
  opts: ["75.5", "89.9", "Error, struct tidak bisa disalin"], ans: 0,
  kode: ["siswa budi = {1, \"Budi Januar\", 75.5};", "siswa tono = budi;", "tono.nama = \"Tono Laksono\";", "tono.nilai = 89.9;", "cout << budi.nilai;"], keluaran: "Output",
  langkah: [
    { say: "Object <code>budi</code> punya tempat sendiri di memori.", baris: [0], kartu: ["budi", "1, Budi Januar, 75.5"] },
    { say: "Semua member <code>budi</code> disalin ke <code>tono</code>. Sekarang ada dua object dengan isi yang sama.", baris: [1], kartu: ["tono setelah disalin", "1, Budi Januar, 75.5"] },
    { say: "Yang diubah hanya member milik <code>tono</code>.", baris: [2, 3], kartu: ["tono setelah diubah", "1, Tono Laksono, 89.9"] },
    { say: "<code>budi.nilai</code> tidak pernah disentuh sejak baris pertama.", baris: [4], out: "75.5" }
  ],
  why: "Tanda <code>=</code> pada struct menyalin <strong>seluruh member</strong>, lalu kedua object berdiri sendiri. Ini berbeda dengan array biasa di P9: <code>a = b;</code> pada array ditolak compiler. Perhatikan <code>no_induk</code> milik <code>tono</code> masih 1, karena ikut tersalin dan belum diganti."
};

// P11: banyak pekerjaan fibonacci iteratif dan rekursif
const fibPanggil = n => n <= 1 ? 1 : 1 + fibPanggil(n - 1) + fibPanggil(n - 2);
const duelFibonacci = {
  type: "duel", label: DUEL, title: "Fibonacci dengan Loop vs Rekursi",
  desc: "Keduanya menghasilkan angka yang sama. Versi loop menjumlahkan dua angka terakhir, versi rekursi memakai <code>fibonacci(n - 1) + fibonacci(n - 2)</code> seperti kode di atas.",
  q: "Berapa kali fungsi <code>fibonacci</code> dipanggil untuk menghitung <code>fibonacci(5)</code>?",
  opts: ["5 kali", "9 kali", `${fibPanggil(5)} kali`], ans: 2, menang: 0,
  nama: ["Loop", "Rekursi"],
  langkah: [
    [2, "Panggilan awal, ditambah <code>fibonacci(1)</code> dan <code>fibonacci(0)</code>."],
    [3, "<code>fibonacci(3)</code> memanggil <code>fibonacci(2)</code> dan <code>fibonacci(1)</code>: 1 + 3 + 1 = 5."],
    [4, "1 + 5 + 3 = 9. <code>fibonacci(2)</code> dihitung dua kali, karena hasil sebelumnya tidak disimpan."],
    [5, "1 + 9 + 5 = 15. <code>fibonacci(2)</code> sekarang dihitung tiga kali."],
    [10, "Di sini bedanya sudah terasa. Loop hanya bertambah satu penjumlahan setiap n naik satu."]
  ].map(([n, say]) => ({ a: `fibonacci(${n})`, kiri: `${n - 1} penjumlahan`, kanan: `${fibPanggil(n)} panggilan`, say })),
  why: `Banyak panggilan = 1 + panggilan untuk n − 1 + panggilan untuk n − 2, jadi untuk n = 5: 1 + 9 + 5 = <strong>${fibPanggil(5)}</strong>. Loop mengingat dua angka terakhir, sehingga tidak ada yang dihitung ulang. Rekursi tetap berguna untuk masalah yang bentuknya memang bercabang, misalnya tree.`
};

// P12: variabel lokal dan static
const duelStatic = {
  type: "duel", label: DUEL, title: "Variabel Lokal vs Static",
  desc: "Fungsi <code>int hitung() { int n = 0; n++; return n; }</code> dipanggil tiga kali. Versi kedua hanya berbeda satu kata: <code>static int n = 0;</code>",
  q: "Berapa hasil panggilan ketiga di versi <code>static</code>?",
  opts: ["0", "1", "3"], ans: 2,
  nama: ["int n = 0;", "static int n = 0;"],
  langkah: [
    { a: "Panggilan pertama", kiri: "n dibuat, diisi 0, lalu menjadi 1.", kanan: "n dibuat, diisi 0, lalu menjadi 1.", say: "Belum ada bedanya. Keduanya mengembalikan 1." },
    { a: "Setelah fungsi selesai", kiri: "n hilang.", kanan: "n tetap ada dan berisi 1.", say: "Umur nilainya yang membedakan. Variabel lokal hilang bersama selesainya fungsi." },
    { a: "Panggilan kedua", kiri: "n dibuat lagi dari 0. Hasilnya 1.", kanan: "n lanjut dari 1. Hasilnya 2.", say: "Baris <code>static int n = 0;</code> hanya mengisi 0 satu kali, di panggilan pertama." },
    { a: "Panggilan ketiga", kiri: "Hasilnya 1.", kanan: "Hasilnya 3.", say: "Versi lokal selalu 1, berapa kali pun dipanggil." }
  ],
  why: "Inisialisasi variabel <code>static</code> dikerjakan <strong>sekali</strong>, dan nilainya bertahan di antara panggilan, jadi hasilnya 1, 2, 3. Pakai <code>static</code> kalau fungsi perlu mengingat sesuatu, misalnya sudah berapa kali dipanggil. Untuk hitungan biasa pakai variabel lokal, supaya hasilnya tidak bergantung pada panggilan sebelumnya."
};

// P15: banyak perbandingan versi biasa dan sentinel (cara menghitung sama dengan tabel Latihan 3)
const bandingCari = K => {
  const at = SLIDE.indexOf(K), n = SLIDE.length;
  return at < 0 ? [2 * n + 1 + 1, n + 1 + 1] : [2 * (at + 1) + 1, at + 1 + 1];
};
const duelSentinel = {
  type: "duel", label: DUEL, title: "Tanpa Sentinel vs Dengan Sentinel",
  desc: `Data slide P13: <code>${SLIDE.join(" ")}</code> (n = ${SLIDE.length}). Yang dihitung semua perbandingan, termasuk <code>i &lt; n</code> dan satu pemeriksaan sesudah loop.`,
  q: "K = 40 tidak ada di data. Berapa perbandingan versi sentinel?",
  opts: ["8", "9", "16"], ans: 1, menang: 1,
  nama: ["Tanpa sentinel", "Dengan sentinel"],
  langkah: [
    [90, "K = 90, di indeks 0", "Langsung ketemu, jadi selisihnya kecil."],
    [95, "K = 95, di indeks 3", "Empat elemen diperiksa. Tanpa sentinel, setiap elemen butuh dua perbandingan: <code>i &lt; n</code> dan <code>A[i] != K</code>."],
    [15, "K = 15, di indeks 6", "Elemen terakhir. Versi sentinel hampir setengahnya."],
    [40, "K = 40, tidak ada", "Versi sentinel berhenti di <code>A[7]</code>, tempat 40 dititipkan. Pemeriksaan sesudah loop memastikan itu bukan data asli."]
  ].map(([K, a, say]) => { const [x, y] = bandingCari(K); return { a, kiri: `${x} perbandingan`, kanan: `${y} perbandingan`, say }; }),
  why: "Tujuh elemen dan satu sentinel berarti 8 perbandingan di loop, ditambah satu pemeriksaan <code>i &lt; n</code> sesudahnya: <strong>9</strong>. Tanpa sentinel, 7 putaran × 2, satu <code>i &lt; n</code> yang gagal, dan satu pemeriksaan sesudah loop: 16. Harganya satu tempat cadangan di ujung array."
};

module.exports = { duelSorting, tebakSequential, tebakArray, tebakStruct, duelFibonacci, duelStatic, duelSentinel };
