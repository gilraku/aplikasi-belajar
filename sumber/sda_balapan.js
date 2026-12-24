// Empat pelajaran balapan di section Struktur Data & Algoritma: pencarian, jalur di graf, rute terdekat, dan koin kembalian.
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
<li><b>Memakai BFS untuk jalur terpendek di graf berbobot.</b> BFS menghitung banyak sisi, bukan jumlah bobotnya. Untuk itu pakai ${ke('dijkstra', 'Dijkstra')}. Bedanya terlihat di ${ke('balapan-rute', 'Balapan Rute')}.</li>
<li><b>Lupa bahwa urutan tetangga memengaruhi DFS.</b> Kalau urutannya diubah, kotak yang dikunjungi dan jalurnya bisa berbeda.</li></ul>`)
], [
  { q: 'Di balapan ini, apa yang selalu benar?', opts: ['BFS selalu mengunjungi lebih sedikit kotak', 'DFS selalu mengunjungi lebih sedikit kotak', 'Jalur BFS tidak pernah lebih panjang daripada jalur DFS', 'Jalur DFS selalu lebih panjang'], ans: 2, exp: 'BFS menjamin jalur terpendek. Jalur DFS bisa sama pendeknya atau lebih panjang. Banyak kotak yang dikunjungi bergantung pada letak tujuan.' },
  { q: 'Mengapa BFS menemukan jalur terpendek di peta tanpa bobot?', opts: ['Karena memakai rekursi', 'Karena kotak dikunjungi berurutan dari jarak yang paling dekat', 'Karena tidak pernah mengunjungi semua kotak', 'Karena tetangga kanan dicek lebih dulu'], ans: 1, exp: 'Semua kotak berjarak 1 dikunjungi sebelum yang berjarak 2, dan seterusnya. Saat T pertama kali ditemukan, tidak ada jalur yang lebih pendek.' },
  { q: 'Mengapa jalur BFS dan DFS selalu sama di labirin ini?', opts: ['Karena petanya kecil', 'Karena hanya ada satu jalur antara dua kotak', 'Karena keduanya memakai antrean', 'Karena tujuannya selalu dekat'], ans: 1, exp: 'Tidak ada jalur lain yang bisa dipilih. Yang berbeda hanya kotak mana saja yang sempat dikunjungi sebelum sampai.' }
]);

// Kode A* di pelajaran ini dikompilasi dan diadu dengan balapannya di web/tests/balapan.mjs
const KODE_BINTANG = [
  'const int N = 20;  // banyak simpul',
  'const int INF = 9999;',
  'int w[N][N];       // km, 0 = tidak ada jalan',
  'int h[N];          // perkiraan km ke tujuan',
  'int jarak[N], asal[N];',
  'bool selesai[N];',
  '',
  'int aStar(int awal, int tujuan) {',
  '    for (int i = 0; i < N; i++) {',
  '        jarak[i] = INF; asal[i] = -1; selesai[i] = false;',
  '    }',
  '    jarak[awal] = 0;',
  '    while (true) {',
  '        int u = -1;',
  '        for (int i = 0; i < N; i++)',
  '            if (!selesai[i] && jarak[i] < INF)',
  '                if (u == -1 || jarak[i] + h[i] < jarak[u] + h[u])',
  '                    u = i;',
  '        if (u == -1) return -1;',
  '        if (u == tujuan) return jarak[u];',
  '        selesai[u] = true;',
  '        for (int v = 0; v < N; v++)',
  '            if (w[u][v] > 0 && jarak[u] + w[u][v] < jarak[v]) {',
  '                jarak[v] = jarak[u] + w[u][v];',
  '                asal[v] = u;',
  '            }',
  '    }',
  '}'
];
const rute = L('balapan-rute', 'Bercabang', 'Balapan Rute: BFS, Dijkstra, A*', 'Gambar rute terdekatmu sendiri, lalu adu dengan tiga algoritma', [
  aturan(`<p>Peta jalan adalah <b>graf berbobot</b>: setiap persimpangan adalah <b>simpul</b>, setiap jalan adalah <b>sisi</b>, dan <b>bobotnya</b> panjang jalan dalam km. Rute terdekat adalah rute yang <b>jumlah km-nya</b> paling kecil, bukan yang jalannya paling sedikit.</p>
<p>Ketiganya berangkat dari <b>A</b> dan berhenti saat <b>T</b> mendapat giliran diperiksa. <b>Satu langkah</b> adalah satu simpul yang diperiksa. Yang berbeda hanya cara memilih simpul berikutnya:</p>
<ul><li><b>${ke('bfs', 'BFS')}</b>: yang dicapai dengan jalan paling sedikit. Km-nya tidak dilihat.</li>
<li><b>${ke('dijkstra', 'Dijkstra')}</b>: yang jaraknya dari A paling kecil.</li>
<li><b>A*</b> (dibaca A star): yang <b>jarak dari A + perkiraan ke T</b> paling kecil. Perkiraannya adalah jarak garis lurus.</li></ul>
<p>Pemenangnya adalah yang menemukan rute terdekat dengan simpul paling sedikit. Rute yang lebih jauh tidak bisa menang, walaupun selesai lebih dulu.</p>`),
  balapan('rute', 'Bisakah kamu menemukan rute terdekat?', 'Ketuk persimpangan satu per satu dari A sampai T. Setelah itu lihat ketiga algoritma mencari rute di peta yang sama.'),
  { type: 'article', title: 'Bagaimana A* memilih simpul', html: `<p>Dijkstra tidak tahu letak tujuan, jadi pencariannya melebar ke segala arah. A* memakai satu keterangan tambahan: <b>perkiraan sisa jarak ke tujuan</b>, biasa ditulis <code>h</code> (<i>heuristic</i>). Jarak dari awal ditulis <code>g</code>, dan yang dibandingkan adalah <code>g + h</code>.</p>` },
  tabel('Dua simpul yang menunggu giliran', ['Simpul', 'g: km dari A', 'h: garis lurus ke T', 'g + h'], [['B', '7', '5', '<b>12</b>'], ['C', '<b>4</b>', '10', '14']]),
  { type: 'article', title: 'Mengapa pilihannya berbeda', html: `<p>Dijkstra memeriksa C lebih dulu karena 4 lebih kecil dari 7. A* memeriksa B lebih dulu karena 12 lebih kecil dari 14: B memang lebih jauh dari A, tetapi lebih searah dengan tujuan.</p>
<p><b>Syaratnya:</b> perkiraan tidak boleh lebih besar dari jarak sebenarnya. Garis lurus memenuhi syarat ini, karena tidak ada jalan yang lebih pendek dari garis lurus. Dengan syarat itu, rute A* sama pendeknya dengan rute Dijkstra.</p>` },
  { type: 'kode-jelas', label: 'Kode Berpenjelas', title: 'A* dalam C++', desc: 'Hampir sama dengan kode Dijkstra di lab. Bedanya ada di cara memilih u dan kapan berhenti.', file: 'a-star.cpp', lang: 'cpp', kode: KODE_BINTANG,
    inti: { judul: 'Dijkstra ditambah perkiraan', html: '<p>Kalau semua <code>h</code> diisi 0, kode ini menjadi Dijkstra biasa yang berhenti di tujuan.</p>' },
    catatan: [
      { at: [2], judul: 'Panjang tiap jalan', arti: '<code>w[u][v]</code> adalah panjang jalan dari u ke v. Jalan dua arah diisi dua kali: <code>w[u][v]</code> dan <code>w[v][u]</code>.' },
      { at: [3], judul: 'Perkiraan ke tujuan', arti: 'Diisi sebelum mencari, misalnya dengan jarak garis lurus dari letak simpul ke letak tujuan. Nilainya berbeda untuk setiap tujuan.', keliru: 'Mengisi perkiraan yang terlalu besar. Rutenya bisa bukan lagi yang terdekat.' },
      { at: [14, 15, 16, 17], judul: 'Memilih simpul berikutnya', arti: 'Dari simpul yang sudah terlihat dan belum selesai, ambil yang <code>jarak + h</code> paling kecil. Dijkstra hanya membandingkan <code>jarak</code>.' },
      { at: [18], judul: 'Tidak ada rute', arti: 'Tidak ada lagi simpul yang bisa diperiksa, dan tujuan belum tercapai. Fungsi mengembalikan -1.' },
      { at: [19], judul: 'Berhenti di tujuan', arti: 'Saat tujuan yang terpilih, jaraknya sudah pasti yang terpendek.', keliru: 'Berhenti saat tujuan <b>pertama kali terlihat</b>. Saat itu jaraknya masih bisa diperbaiki lewat jalan lain.' },
      { at: [21, 22, 23, 24, 25], judul: 'Memperbaiki jarak tetangga', arti: 'Sama dengan relaksasi di Dijkstra. <code>asal[v]</code> mencatat dari mana v dicapai, supaya rutenya bisa ditelusuri mundur dari tujuan ke awal.' }
    ] },
  coba([
    { prompt: '<b>Banyak yang memutar</b>, tujuan <b>jauh</b>. Ganti peta beberapa kali. Apakah BFS selalu menemukan rute terdekat?', answer: 'Tidak, kira-kira hanya separuhnya', reason: 'BFS memilih jalan yang paling sedikit. Kalau salah satu jalannya memutar, rute dengan lebih banyak jalan bisa lebih pendek km-nya.' },
    { prompt: 'Bandingkan rute Dijkstra dan A* di peta mana pun', answer: 'Panjangnya selalu sama', reason: 'Perkiraan garis lurus tidak pernah lebih besar dari jarak sebenarnya, jadi A* tidak melewatkan rute terdekat. Jalannya bisa berbeda kalau ada dua rute yang sama pendek.' },
    { prompt: 'Tujuan <b>jauh</b>. Berapa simpul yang diperiksa Dijkstra dan A*?', answer: 'A* rata-rata sekitar dua pertiganya', reason: 'Di peta 20 simpul ini Dijkstra rata-rata memeriksa sekitar 15 simpul dan A* sekitar 10. Selisihnya tergantung bentuk peta dan letak T.' }
  ]),
  tabel('Memilih algoritma untuk mencari rute', ['Algoritma', 'Yang dibutuhkan', 'Rute terdekat?', 'Cocok untuk'], [
    ['BFS', 'graf saja', 'hanya kalau semua jalan sama panjang', 'peta kotak, jumlah perpindahan paling sedikit'],
    ['Dijkstra', 'bobot yang tidak negatif', 'selalu', 'jarak ke banyak tujuan sekaligus'],
    ['A*', 'bobot dan perkiraan yang tidak terlalu besar', 'selalu, kalau syaratnya dipenuhi', 'satu tujuan yang letaknya diketahui']
  ]),
  { type: 'article', title: 'Dari sini ke aplikasi peta', html: `<p>Peta di atas hanya punya 20 simpul. Untuk peta sungguhan, algoritmanya perlu dibantu cara lain supaya cepat.</p>
<ul><li>Jaringan jalan sungguhan bisa berisi puluhan juta simpul, sehingga Dijkstra saja terlalu lambat. Salah satu cara yang dipakai mesin rute adalah <b>contraction hierarchies</b>: jarak antara persimpangan penting dihitung <b>sebelum</b> ada yang mencari rute, lalu disimpan sebagai jalan pintas.</li>
<li>Untuk rute <b>tercepat</b>, bobotnya diganti dari km menjadi waktu tempuh, dan nilainya berubah mengikuti lalu lintas. Google Maps memakai machine learning untuk memperkirakan waktu tempuh itu.</li></ul>` },
  salah(`<ul><li><b>Menyamakan jalan paling sedikit dengan rute terdekat.</b> Satu jalan 12 km lebih jauh daripada dua jalan 4 km dan 5 km.</li>
<li><b>Selalu mengambil jalan terpendek dari tempat sekarang.</b> Cara ini ${ke('greedy', 'greedy')} dan bisa berakhir di jalan buntu atau rute yang lebih jauh.</li>
<li><b>Memakai A* dengan perkiraan yang terlalu besar.</b> A* memang lebih cepat berhenti, tetapi rutenya tidak lagi dijamin terdekat.</li></ul>`)
], [
  { q: 'Ada jalan langsung A–T sepanjang 12 km. Ada juga A–B 4 km dan B–T 5 km. Rute mana yang dipilih BFS dan Dijkstra?', opts: ['Keduanya A–T', 'BFS A–T, Dijkstra A–B–T', 'BFS A–B–T, Dijkstra A–T', 'Keduanya A–B–T'], ans: 1, exp: 'BFS memilih jalan paling sedikit, yaitu 1 jalan. Dijkstra memilih km paling kecil: 4 + 5 = 9, lebih pendek dari 12.' },
  { q: 'Simpul P berjarak 6 km dari A dengan perkiraan 9 km ke T. Simpul Q berjarak 8 km dari A dengan perkiraan 4 km ke T. Simpul mana yang diperiksa A* lebih dulu?', opts: ['P, karena lebih dekat dari A', 'Q, karena 8 + 4 lebih kecil dari 6 + 9', 'P, karena perkiraannya lebih besar', 'Keduanya bersamaan'], ans: 1, exp: 'A* membandingkan jumlahnya: P = 15 dan Q = 12. Dijkstra akan memilih P karena hanya melihat 6 dan 8.' },
  { q: 'Apa yang terjadi kalau semua perkiraan di A* diisi 0?', opts: ['Menjadi BFS', 'Menjadi Dijkstra', 'Tidak menemukan rute', 'Rutenya menjadi yang terjauh'], ans: 1, exp: 'Jarak + 0 sama dengan jarak saja, jadi pilihannya sama dengan Dijkstra.' },
  { q: 'Mengapa jarak garis lurus aman dipakai sebagai perkiraan?', opts: ['Karena selalu sama dengan panjang jalan', 'Karena tidak pernah lebih besar dari jarak lewat jalan', 'Karena mudah digambar', 'Karena selalu bernilai 0'], ans: 1, exp: 'Jalan bisa memutar, tetapi tidak bisa lebih pendek dari garis lurus. Jadi A* tidak pernah mengira sebuah rute lebih jauh dari sebenarnya.' }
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
module.exports = SDA => [[cari, 'pencarian-biner'], [graf, 'dfs'], [rute, 'dijkstra'], [koin, 'pemrograman-dinamis']].forEach(([p, sesudah]) => {
  const i = SDA.meetings.findIndex(m => m.id === sesudah); if (i < 0) throw new Error(`sda_balapan: pelajaran "${sesudah}" tidak ada`);
  SDA.meetings.splice(i + 1, 0, p);
});
