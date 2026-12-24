// Tiga pelajaran balapan di section Struktur Data & Algoritma: pencarian, jalur di graf, dan koin kembalian.
// Bloknya { type: "balapan", jenis } digambar oleh web/src/scripts/balapan.js. Angka di sini dicek oleh web/tests/balapan.mjs.
const ke = (id, teks) => `<a href="#/c/struktur-data-algoritma/m/${id}">${teks}</a>`;
const aturan = html => ({ type: 'article', title: 'Aturan balapan', html });
const balapan = (jenis, title, desc) => ({ type: 'balapan', jenis, label: 'Balapan', title, desc });
const coba = items => ({ type: 'reveal', label: 'Percobaan', title: 'Coba di Balapan, Lalu Cocokkan', desc: 'Atur balapannya seperti di bawah, tebak dulu, baru buka jawabannya.', items });
const tabel = (title, headers, rows) => ({ type: 'table', label: 'Ringkasan', title, headers, rows });
const salah = html => ({ type: 'callout', tone: 'rose', heading: 'Kesalahan yang sering terjadi', html });
const L = (id, bab, judul, ket, materi, quiz) => ({ id, nomor: 0, bab, judul, ket, ujian: 'Latihan', materi, cheatsheet: [], simulator: [], flashcards: [], quiz });

const cari = L('balapan-pencarian', 'Pencarian', 'Balapan Pencarian', 'Linear, biner, dan hash table mencari angka yang sama', [
  aturan(`<p>Tiga cara pencarian menerima kumpulan angka yang <b>sama</b> dan mencari angka yang sama. <b>Satu langkah</b> adalah satu tempat yang diperiksa isinya.</p>
<p>Susunan datanya memang berbeda, karena setiap cara punya syarat sendiri:</p>
<ul><li><b>${ke('pencarian-linear', 'Pencarian linear')}</b> memakai data apa adanya.</li>
<li><b>${ke('pencarian-biner', 'Pencarian biner')}</b> butuh data yang sudah <b>urut</b>.</li>
<li><b>${ke('hash-table', 'Hash table')}</b> butuh setiap angka disimpan dulu di tempat <code>angka % M</code>. Kalau tempat itu terisi, angkanya digeser ke sebelahnya (<i>linear probing</i>).</li></ul>
<p>Balapan hanya menghitung langkah saat <b>mencari</b>. Biaya menyiapkan datanya ditulis terpisah di hasil, karena biaya itu yang menentukan kapan sebuah cara layak dipakai.</p>`),
  balapan('cari', 'Siapa yang menemukan angkanya lebih dulu?', 'Pilih letak angka yang dicari dan banyak data, tebak pemenangnya, lalu lihat jalannya. Setelah selesai, geser penggesernya untuk melihat langkah mana pun.'),
  coba([
    { prompt: 'Angka <b>paling depan</b>, n = 32', answer: 'Linear cukup 1 langkah', reason: 'Data pertama yang diperiksa langsung cocok. Tidak ada yang bisa lebih cepat, hash table paling baik hanya seri.' },
    { prompt: 'Angka <b>tidak ada</b>, n = 32', answer: 'Linear 32 langkah, biner 5 atau 6', reason: 'Linear harus memeriksa semua data untuk yakin angkanya tidak ada. Biner berhenti begitu rentangnya habis. Hash table berhenti begitu bertemu tempat kosong.' },
    { prompt: 'Biner dengan n = 8, lalu n = 32. Berapa langkah paling banyak?', answer: '4 lalu 6', reason: 'Data menjadi 4 kali lipat, tetapi langkah terbanyaknya hanya bertambah 2. Setiap kali data menjadi 2 kali lipat, biner hanya butuh 1 langkah tambahan.' }
  ]),
  tabel('Kapan memakai yang mana', ['Cara', 'Persiapan', 'Mencari', 'Cocok untuk'], [
    ['Linear', 'tidak ada', 'O(n)', 'data sedikit, atau hanya dicari sekali'],
    ['Biner', 'mengurutkan, O(n log n)', 'O(log n)', 'data urut yang sering dicari dan jarang berubah'],
    ['Hash table', 'memasukkan semua data ke tabel, rata-rata O(n)', 'rata-rata O(1), terburuk O(n)', 'mencari tepat satu nilai, berkali-kali']
  ]),
  salah(`<ul><li><b>Mengurutkan data hanya untuk satu kali pencarian biner.</b> Mengurutkan jauh lebih mahal daripada satu pencarian linear.</li>
<li><b>Mengira hash table selalu 1 langkah.</b> Kalau dua angka berebut tempat yang sama, pencariannya ikut melewati tempat sebelahnya.</li>
<li><b>Memakai hash table untuk mencari rentang</b>, misalnya semua nilai antara 50 dan 70. Letak angka di hash table tidak urut. Data urut dengan pencarian biner lebih cocok.</li></ul>`)
], [
  { q: 'Daftar berisi 32 angka acak dan hanya dicari sekali. Cara mana yang paling masuk akal?', opts: ['Urutkan dulu, lalu biner', 'Langsung pencarian linear', 'Buat hash table dulu', 'Urutkan dua kali supaya aman'], ans: 1, exp: 'Mengurutkan atau membuat hash table harus menyentuh semua data lebih dulu. Untuk satu pencarian, linear paling banyak 32 langkah tanpa persiapan.' },
  { q: 'Mengapa pencarian linear paling boros saat angkanya tidak ada?', opts: ['Karena harus mengulang dari awal', 'Karena semua data harus diperiksa untuk memastikan', 'Karena datanya harus diurutkan', 'Karena angkanya disimpan di tempat lain'], ans: 1, exp: 'Selama masih ada data yang belum diperiksa, angkanya mungkin ada di sana.' },
  { q: 'Hash table berisi 23 tempat dengan aturan angka % 23. Tempat pertama yang diperiksa saat mencari 50 adalah…', opts: ['Tempat 0', 'Tempat 2', 'Tempat 4', 'Tempat 27'], ans: 2, exp: '50 = 2 × 23 + 4, jadi 50 % 23 = 4.' },
  { q: 'Data urut bertambah dari 16 menjadi 32. Langkah terbanyak pencarian biner bertambah…', opts: ['1', '2', '16', '32'], ans: 0, exp: 'Satu pemeriksaan membuang separuh data, jadi data dua kali lipat hanya butuh satu pemeriksaan tambahan: dari 5 menjadi 6.' }
]);

const graf = L('balapan-graf', 'Bercabang', 'Balapan Jalur: BFS vs DFS', 'Peta yang sama: siapa yang sampai lebih dulu, dan jalur siapa yang terpendek?', [
  aturan(`<p>Peta di bawah adalah sebuah <b>graf</b>. Setiap kotak yang bisa dilewati adalah satu <b>simpul</b>, dan dua kotak yang bersebelahan (atas, kiri, kanan, bawah) dihubungkan satu <b>sisi</b>. Kotak gelap adalah tembok.</p>
<p>${ke('bfs', 'BFS')} dan ${ke('dfs', 'DFS')} berangkat dari <b>A</b> dan berhenti saat mengunjungi <b>T</b>. <b>Satu langkah</b> adalah satu kotak yang dikunjungi. Tetangga dicek dengan urutan atas, kiri, kanan, bawah.</p>
<p>Ada dua hal yang dibandingkan, dan keduanya tidak selalu sejalan:</p>
<ul><li><b>Banyak kotak yang dikunjungi</b> sampai T ditemukan.</li><li><b>Panjang jalur</b> dari A ke T yang akhirnya didapat.</li></ul>`),
  balapan('graf', 'Siapa yang sampai lebih dulu?', 'Pilih peta dan letak tujuan, tebak pemenangnya, lalu lihat jalannya. Perhatikan juga jalur akhirnya, bukan hanya siapa yang lebih dulu.'),
  coba([
    { prompt: '<b>Tanpa halangan</b>, tujuan jauh. Jalur siapa yang lebih pendek?', answer: 'BFS, atau sama pendek', reason: 'BFS selalu menemukan jalur terpendek. DFS bergerak ke kanan sampai mentok, lalu turun dan berbalik, jadi jalurnya sering berkelok-kelok memenuhi peta.' },
    { prompt: '<b>Labirin</b>, tujuan mana pun. Bandingkan panjang jalurnya', answer: 'Selalu sama', reason: 'Di labirin ini hanya ada satu jalur antara dua kotak. Siapa pun yang menemukannya akan mendapat jalur yang sama.' },
    { prompt: '<b>Banyak halangan</b>, ganti soal beberapa kali. Apakah BFS selalu sampai lebih dulu?', answer: 'Tidak', reason: 'Kalau T kebetulan ada di arah yang dipilih DFS lebih dulu, DFS sampai lebih cepat. Lihat tabel di bawah hasil: pemenangnya bergantung pada letak T.' }
  ]),
  tabel('Memilih BFS atau DFS', ['Kebutuhan', 'Pilih', 'Alasannya'], [
    ['Jalur terpendek tanpa bobot', 'BFS', 'yang jaraknya dekat selalu dikunjungi lebih dulu'],
    ['Tujuan diduga dekat dari awal', 'BFS', 'tidak sempat masuk jauh ke arah yang salah'],
    ['Hanya perlu tahu bisa dicapai atau tidak', 'keduanya', 'paling buruk sama-sama mengunjungi semua simpul'],
    ['Mencoba semua kemungkinan lalu mundur', 'DFS', 'call stack mengingat tempat kembali']
  ]),
  salah(`<ul><li><b>Menganggap yang sampai lebih dulu pasti menemukan jalur terpendek.</b> DFS bisa mengunjungi lebih sedikit kotak, tetapi jalurnya lebih panjang.</li>
<li><b>Memakai BFS untuk jalur terpendek di graf berbobot.</b> BFS menghitung banyak sisi, bukan jumlah bobotnya. Untuk itu pakai ${ke('dijkstra', 'Dijkstra')}.</li>
<li><b>Lupa bahwa urutan tetangga memengaruhi DFS.</b> Kalau urutannya diubah, kotak yang dikunjungi dan jalurnya bisa berbeda.</li></ul>`)
], [
  { q: 'Di balapan ini, apa yang selalu benar?', opts: ['BFS selalu mengunjungi lebih sedikit kotak', 'DFS selalu mengunjungi lebih sedikit kotak', 'Jalur BFS tidak pernah lebih panjang daripada jalur DFS', 'Jalur DFS selalu lebih panjang'], ans: 2, exp: 'BFS menjamin jalur terpendek. Jalur DFS bisa sama pendeknya atau lebih panjang. Banyak kotak yang dikunjungi bergantung pada letak tujuan.' },
  { q: 'Mengapa BFS menemukan jalur terpendek di peta tanpa bobot?', opts: ['Karena memakai rekursi', 'Karena kotak dikunjungi berurutan dari jarak yang paling dekat', 'Karena tidak pernah mengunjungi semua kotak', 'Karena tetangga kanan dicek lebih dulu'], ans: 1, exp: 'Semua kotak berjarak 1 dikunjungi sebelum yang berjarak 2, dan seterusnya. Saat T pertama kali ditemukan, tidak ada jalur yang lebih pendek.' },
  { q: 'Mengapa jalur BFS dan DFS selalu sama di labirin ini?', opts: ['Karena petanya kecil', 'Karena hanya ada satu jalur antara dua kotak', 'Karena keduanya memakai antrean', 'Karena tujuannya selalu dekat'], ans: 1, exp: 'Tidak ada jalur lain yang bisa dipilih. Yang berbeda hanya kotak mana saja yang sempat dikunjungi sebelum sampai.' }
]);

const koin = L('balapan-koin', 'Teknik lanjut', 'Balapan Koin: Greedy vs DP', 'Yang cepat belum tentu paling hemat koin', [
  aturan(`<p>${ke('greedy', 'Greedy')} dan ${ke('pemrograman-dinamis', 'pemrograman dinamis (DP)')} membentuk jumlah uang yang sama dengan koin <b>sesedikit mungkin</b>. Setiap jenis koin boleh dipakai berkali-kali.</p>
<p><b>Satu langkah</b> adalah satu kali mengecek apakah sebuah koin masih muat, yaitu <code>jumlah &gt;= koin[i]</code> di greedy dan <code>c &lt;= x</code> di DP.</p>
<p>Di sini greedy selalu selesai lebih dulu. Karena itu yang ditebak bukan siapa yang cepat, tetapi apakah <b>jawaban greedy benar</b>.</p>`),
  balapan('koin', 'Apakah yang cepat juga benar?', 'Pilih pecahan koin dan jumlah uang, tebak hasilnya, lalu lihat jalannya. Geser jumlah uangnya untuk mencari jumlah lain yang membuat greedy salah.'),
  coba([
    { prompt: 'Koin 4, 3, 1, jumlah <b>6</b>', answer: 'DP lebih sedikit: 2 koin, greedy 3', reason: 'Greedy mengambil 4, lalu 1 dan 1. DP menemukan 3 + 3.' },
    { prompt: 'Koin 10, 7, 1, jumlah <b>14</b>', answer: 'DP lebih sedikit: 2 koin, greedy 5', reason: 'Greedy mengambil 10, lalu empat koin 1. DP menemukan 7 + 7.' },
    { prompt: 'Koin 5, 2, jumlah <b>6</b>', answer: 'Greedy macet, DP bisa dengan 3 koin', reason: 'Greedy mengambil 5, lalu sisanya 1 dan tidak ada koin yang muat. DP menemukan 2 + 2 + 2.' },
    { prompt: 'Koin 20, 10, 5, 2, 1, jumlah <b>berapa pun</b>', answer: 'Selalu sama sedikitnya', reason: 'Untuk pecahan seperti uang sungguhan ini, mengambil yang terbesar lebih dulu selalu tepat. DP tidak salah, hanya bekerja lebih banyak.' }
  ]),
  tabel('Greedy atau DP?', ['', 'Greedy', 'DP'], [
    ['Langkah', 'banyak jenis koin + banyak koin yang diambil', 'jumlah uang × banyak jenis koin'],
    ['Jawaban', 'tepat hanya untuk pecahan tertentu', 'selalu paling sedikit'],
    ['Memori tambahan', 'hampir tidak ada', 'tabel dp[0..jumlah]'],
    ['Pakai saat', 'pecahannya sudah terbukti cocok', 'pecahannya bisa apa saja']
  ]),
  salah(`<ul><li><b>Mencoba beberapa jumlah lalu menyimpulkan greedy benar.</b> Koin 4, 3, 1 tepat untuk 4, 5, 7, 8, dan 9, tetapi salah untuk 6. Satu contoh yang salah sudah cukup untuk membuktikan greedy tidak selalu benar.</li>
<li><b>Mengembalikan jawaban greedy tanpa mengecek sisanya.</b> Tanpa koin 1, sisanya bisa tidak nol walaupun sebenarnya ada cara yang pas.</li></ul>`)
], [
  { q: 'Koin 4, 3, 1 dan jumlah 10. Berapa koin yang dipakai greedy dan DP?', opts: ['Greedy 3, DP 3', 'Greedy 4, DP 3', 'Greedy 4, DP 2', 'Greedy 5, DP 3'], ans: 1, exp: 'Greedy: 4 + 4 + 1 + 1 = 4 koin. DP: 4 + 3 + 3 = 3 koin.' },
  { q: 'Greedy selesai jauh lebih cepat daripada DP. Mengapa DP tetap dipakai?', opts: ['Karena DP memakai memori lebih sedikit', 'Karena jawaban DP dijamin paling sedikit untuk pecahan apa pun', 'Karena greedy hanya bisa untuk dua koin', 'Karena kode DP lebih pendek'], ans: 1, exp: 'DP mencoba semua koin untuk setiap jumlah, jadi tidak ada kemungkinan yang terlewat.' },
  { q: 'Jumlah uang 30 dengan 5 jenis koin. Berapa langkah DP di balapan ini?', opts: ['30', '35', '150', '900'], ans: 2, exp: 'Setiap jumlah dari 1 sampai 30 mencoba 5 koin: 30 × 5 = 150 langkah.' }
]);

// Setiap balapan ditaruh sesudah pelajaran terakhir yang dibandingkannya
module.exports = SDA => [[cari, 'pencarian-biner'], [graf, 'dfs'], [koin, 'pemrograman-dinamis']].forEach(([p, sesudah]) => {
  const i = SDA.meetings.findIndex(m => m.id === sesudah); if (i < 0) throw new Error(`sda_balapan: pelajaran "${sesudah}" tidak ada`);
  SDA.meetings.splice(i + 1, 0, p);
});
