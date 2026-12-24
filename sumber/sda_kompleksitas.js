// Kompleksitas tiap algoritma di section Struktur Data & Algoritma, dan pelajaran "Memilih Algoritma".
// Blok "kompleksitas" (web/src/scripts/algo-kompleks.js) menampilkan kasus terbaik / rata-rata / terburuk + memori.
// Angka pengukurannya tidak ditulis di sini: yang ditulis hanya MASUKANNYA (ukur), lalu browser menjalankan kode lab
// yang sama dan membaca penghitungnya. tests/kompleksitas.mjs memeriksa bahwa notasi yang ditulis cocok dengan hasil ukur.

// ---------- Pembuat masukan ----------
const KN = [4, 8, 16, 32];
const kUrut = n => Array.from({ length: n }, (_, i) => (i + 1) * 3);
const kTerbalik = n => kUrut(n).reverse();
// Acak tetapi selalu sama (seed tetap), supaya angka di halaman tidak berubah tiap dibuka. Seed 21 dipilih karena
// hasilnya dekat dengan rata-rata 60 susunan acak untuk bubble, insertion, merge, dan quick sort.
const kAcak = (n, seed = 21) => { let s = seed; const a = kUrut(n); for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Quick sort pivot terakhir (partisi Lomuto): susunan yang membuat pivot selalu nilai tengah. Partisi Lomuto menjaga urutan
// kelompok kiri, dan kelompok kanan berubah dari [x1, x2, …, xk] menjadi [x2, …, xk, x1]; susunan dibalik dari sana.
const kQuickBaik = n => { const f = v => { if (v.length <= 1) return v.slice(); const m = Math.floor((v.length - 1) / 2), piv = v[m], L = f(v.slice(0, m)), R = f(v.slice(m + 1)); return R.length ? [...L, R[R.length - 1], ...R.slice(0, -1), piv] : [...L, piv]; }; return f(kUrut(n)); };
// Merge sort: susunan yang membuat setiap penggabungan berselang-seling (perbandingan terbanyak, n log₂ n − n + 1).
const kMergeBuruk = n => { const f = v => { if (v.length <= 1) return v; const L = [], R = []; v.forEach((x, i) => (i % 2 ? R : L).push(x)); return [...f(L), ...f(R)]; }; return f(kUrut(n)); };
// BST: urutan sisip yang menghasilkan pohon seimbang (tengah dulu)
const kSeimbang = n => { const a = kUrut(n), out = []; const f = (l, r) => { if (l > r) return; const m = Math.floor((l + r) / 2); out.push(a[m]); f(l, m - 1); f(m + 1, r); }; f(0, n - 1); return out; };
const uk = (f, ns = KN) => ns.map(n => f(n));

const KX = (algo, hitung, title, kasus, memori, extra = {}) => ({ type: 'kompleksitas', label: 'Kompleksitas', title, desc: 'Klik kartu kasus untuk melihat alasannya. Angka di tabel diukur langsung dengan menjalankan kode lab di atas.', algo, hitung, kasus, memori, ...extra });
const KXS = (algo, title, kasus, memori, extra = {}) => ({ type: 'kompleksitas', label: 'Kompleksitas', title, desc: 'Klik kartu kasus untuk melihat alasannya.', algo, kasus, memori, ...extra });
const KS = (nama, o, kapan, alasan, ukur) => (ukur ? { nama, o, kapan, alasan, ukur } : { nama, o, kapan, alasan });
const tbl = (title, headers, rows, label) => ({ type: 'table', label: label || 'Kompleksitas', title, headers, rows });

const STABIL = 'Stabil = data yang nilainya sama tetap dalam urutan aslinya. Penting saat mengurutkan rekord, misalnya data mahasiswa yang sudah urut nama lalu diurutkan lagi berdasarkan nilai.';

// ---------- Blok per pelajaran (disisipkan sebelum kotak "Kesalahan yang sering terjadi") ----------
const BLOK = {
  'array-1d': [tbl('Kompleksitas operasi array', ['Operasi', 'Terbaik', 'Terburuk', 'Alasan'], [
    ['Ambil atau ubah <code>a[i]</code>', 'O(1)', 'O(1)', 'alamat a[i] dihitung langsung dari alamat a[0] dan i'],
    ['Cari nilai x (data tidak urut)', 'O(1)', 'O(n)', 'terbaik x di indeks 0, terburuk x di akhir atau tidak ada'],
    ['Sisip atau hapus di akhir', 'O(1)', 'O(1)', 'tidak ada yang digeser (selama masih ada tempat)'],
    ['Sisip atau hapus di depan / tengah', 'O(1)', 'O(n)', 'data di kanannya digeser satu per satu; terbaik kalau posisinya ternyata di akhir'],
    ['Jumlah, rata-rata, maksimum', 'O(n)', 'O(n)', 'semua data harus dibaca sekali']
  ])],
  'array-2d': [tbl('Kompleksitas operasi matriks', ['Operasi', 'Waktu', 'Alasan'], [
    ['Ambil atau ubah <code>m[i][j]</code>', 'O(1)', 'alamatnya dihitung langsung dari i dan j'],
    ['Menelusuri semua isi (baris × kolom)', 'O(b × k)', 'perulangan baris berisi perulangan kolom; untuk matriks n × n berarti O(n²)'],
    ['Menjumlah dua matriks n × n', 'O(n²)', 'setiap sel dihitung sekali'],
    ['Mengalikan dua matriks n × n (cara biasa)', 'O(n³)', 'setiap sel hasil butuh n perkalian, dan ada n² sel']
  ])],
  'fungsi-rekursi': [KXS('rekursi', 'Kompleksitas faktorial rekursif', [
    KS('Terbaik', 'O(n)', 'n berapa pun', 'faktorial(n) selalu memanggil dirinya n kali sampai kasus dasar. Tidak ada jalan pintas, jadi terbaik, rata-rata, dan terburuknya sama.'),
    KS('Rata-rata', 'O(n)', 'n berapa pun', 'Sama dengan kasus lain: n pemanggilan, masing-masing satu perkalian.'),
    KS('Terburuk', 'O(n)', 'n berapa pun', 'Sama. Bedanya dengan versi perulangan ada di memori, bukan di waktu.')
  ], { o: 'O(n)', kapan: 'n kotak pemanggilan menumpuk di call stack sebelum kasus dasar tercapai. Versi perulangan cukup O(1).' }, {
    catatan: 'Fibonacci rekursif tanpa catatan (<code>fib(n - 1) + fib(n - 2)</code>) jauh lebih lambat: setiap panggilan bercabang dua, jadi O(2<sup>n</sup>) waktu, walau memorinya hanya O(n) (kedalaman call stack). Dengan pemrograman dinamis turun menjadi O(n).'
  })],

  'pencarian-linear': [KX('linear', 'Perbandingan', 'Kompleksitas pencarian linear', [
    KS('Terbaik', 'O(1)', 'x ada di indeks 0', 'Perbandingan pertama langsung cocok dan fungsi berhenti. Hanya 1 perbandingan, berapa pun banyak datanya.', uk(n => ({ data: kUrut(n), target: 3 }))),
    KS('Rata-rata', 'O(n)', 'x ada, posisinya acak', 'Kalau x pasti ada dan setiap posisi sama mungkinnya, rata-rata diperiksa sekitar (n + 1) / 2 data. Setengah dari n tetap sebanding dengan n, jadi O(n). Pengukuran memakai x di tengah data.', uk(n => ({ data: kUrut(n), target: kUrut(n)[Math.floor(n / 2)] }))),
    KS('Terburuk', 'O(n)', 'x di indeks terakhir, atau tidak ada', 'Semua n data diperiksa. Kasus "tidak ada" selalu terburuk, karena fungsi baru boleh menyerah setelah data habis.', uk(n => ({ data: kUrut(n), target: 100 })))
  ], { o: 'O(1)', kapan: 'hanya variabel i, berapa pun n' })],

  'pencarian-biner': [KX('biner', 'Pemeriksaan', 'Kompleksitas pencarian biner', [
    KS('Terbaik', 'O(1)', 'x tepat di tengah pada pemeriksaan pertama', 'a[mid] pertama langsung cocok. Hanya 1 pemeriksaan.', uk(n => ({ data: kUrut(n), target: kUrut(n)[Math.floor((n - 1) / 2)] }))),
    KS('Rata-rata', 'O(log n)', 'x ada, posisinya acak', 'Kebanyakan posisi baru ketemu di pemeriksaan terakhir atau sebelum terakhir, karena separuh data ada di tingkat paling bawah. Rata-ratanya sekitar log₂ n − 1, jadi tetap O(log n).'),
    KS('Terburuk', 'O(log n)', 'x tidak ada, atau di ujung', 'Rentang dibagi dua terus sampai kosong: ⌊log₂ n⌋ + 1 pemeriksaan. Untuk 1.000.000 data hanya sekitar 20.', uk(n => ({ data: kUrut(n), target: 100 })))
  ], { o: 'O(1)', kapan: 'versi perulangan hanya butuh low, high, mid' }, {
    catatan: 'Versi <b>rekursif</b> (fungsi memanggil dirinya dengan separuh rentang) memakai O(log n) memori untuk call stack. Ingat juga: syaratnya data urut. Kalau data harus diurutkan dulu, biayanya O(n log n), jadi untuk sekali cari pencarian linear O(n) lebih murah.'
  })],

  'bubble-sort': [KX('bubble', 'Perbandingan', 'Kompleksitas bubble sort', [
    KS('Terbaik', 'O(n²)', 'data sudah urut', 'Versi di lab tidak punya tanda berhenti, jadi tetap membandingkan semua pasangan: n(n − 1) / 2 perbandingan, hanya saja 0 pertukaran. Versi dengan tanda <code>tukar</code> (lihat catatan di bawah) berhenti setelah satu putaran tanpa pertukaran, sehingga terbaiknya O(n).', uk(n => ({ data: kUrut(n) }))),
    KS('Rata-rata', 'O(n²)', 'data acak', 'Perbandingan tetap n(n − 1) / 2, dan pertukarannya rata-rata separuhnya, sekitar n(n − 1) / 4.', uk(n => ({ data: kAcak(n) }))),
    KS('Terburuk', 'O(n²)', 'data urut terbalik', 'Setiap perbandingan diikuti pertukaran: n(n − 1) / 2 perbandingan dan n(n − 1) / 2 pertukaran.', uk(n => ({ data: kTerbalik(n) })))
  ], { o: 'O(1)', kapan: 'hanya tmp, i, dan j (in-place)' }, {
    sifat: [['Stabil:', 'ya, angka yang sama tidak pernah ditukar'], ['In-place:', 'ya']],
    catatan: 'Banyak buku dan dosen memakai bubble sort dengan tanda berhenti: <code>bool tukar = false;</code> di awal putaran, <code>tukar = true;</code> setiap kali menukar, lalu <code>if (!tukar) break;</code> setelah putaran. Dengan versi itu, data yang sudah urut selesai dalam satu putaran (n − 1 perbandingan), jadi terbaiknya O(n). Lihat dulu versi kode di soal sebelum menjawab kasus terbaik.'
  })],

  'selection-sort': [KX('selection', 'Perbandingan', 'Kompleksitas selection sort', [
    KS('Terbaik', 'O(n²)', 'data sudah urut', 'Untuk tahu mana yang terkecil, sisa data tetap harus dibandingkan semua. Perbandingan selalu n(n − 1) / 2, hanya pertukarannya 0.', uk(n => ({ data: kUrut(n) }))),
    KS('Rata-rata', 'O(n²)', 'data acak', 'Perbandingan sama, n(n − 1) / 2. Pertukaran paling banyak n − 1.', uk(n => ({ data: kAcak(n) }))),
    KS('Terburuk', 'O(n²)', 'data apa pun', 'Perbandingannya tidak bergantung pada isi data, jadi terbaik dan terburuk sama-sama O(n²). Yang berubah hanya banyak pertukaran, paling banyak n − 1.', uk(n => ({ data: kTerbalik(n) })))
  ], { o: 'O(1)', kapan: 'hanya min, i, dan j (in-place)' }, {
    sifat: [['Stabil:', 'tidak. Contoh 5, 5, 2: angka 2 ditukar dengan 5 pertama, sehingga 5 pertama pindah ke belakang 5 kedua'], ['Pertukaran:', 'paling sedikit di antara pengurutan O(n²), maksimal n − 1']]
  })],

  'insertion-sort': [KX('insertion', 'Perbandingan', 'Kompleksitas insertion sort', [
    KS('Terbaik', 'O(n)', 'data sudah urut', 'Setiap key hanya dibandingkan sekali dengan tetangga kirinya dan tidak ada yang digeser: n − 1 perbandingan.', uk(n => ({ data: kUrut(n) }))),
    KS('Rata-rata', 'O(n²)', 'data acak', 'Rata-rata setiap key bergeser melewati separuh bagian kiri, kira-kira n² / 4 perbandingan.', uk(n => ({ data: kAcak(n) }))),
    KS('Terburuk', 'O(n²)', 'data urut terbalik', 'Setiap key harus bergeser sampai ke paling depan: n(n − 1) / 2 perbandingan dan pergeseran.', uk(n => ({ data: kTerbalik(n) })))
  ], { o: 'O(1)', kapan: 'hanya key dan j (in-place)' }, {
    sifat: [['Stabil:', 'ya, pergeseran berhenti di angka yang sama'], ['Hampir urut:', 'sangat cepat, mendekati O(n)']]
  })],

  'merge-sort': [KX('merge', 'Perbandingan', 'Kompleksitas merge sort', [
    KS('Terbaik', 'O(n log n)', 'data sudah urut (atau urut terbalik)', 'Pembagiannya selalu di tengah, apa pun isinya, jadi selalu ada sekitar log₂ n tingkat. Saat salah satu bagian habis duluan, sisa bagian lain disalin tanpa dibandingkan, sehingga perbandingannya paling sedikit: sekitar (n / 2) log₂ n.', uk(n => ({ data: kUrut(n) }))),
    KS('Rata-rata', 'O(n log n)', 'data acak', 'Setiap tingkat penggabungan memproses n data, dan ada sekitar log₂ n tingkat.', uk(n => ({ data: kAcak(n) }))),
    KS('Terburuk', 'O(n log n)', 'kedua bagian selalu berselang-seling', 'Contohnya 3, 15, 9, 21, 6, 18, 12, 24: di setiap penggabungan kedua bagian habis hampir bersamaan, jadi hampir semua data dibandingkan dulu: n log₂ n − n + 1 perbandingan. Tetap O(n log n), dan inilah kelebihan merge sort: tidak pernah jatuh ke O(n²).', uk(n => ({ data: kMergeBuruk(n) })))
  ], { o: 'O(n)', kapan: 'array bantu tmp sebesar data, ditambah call stack O(log n)' }, {
    sifat: [['Stabil:', 'ya, karena memakai <code>a[i] &lt;= a[j]</code> (bagian kiri didahulukan saat sama)'], ['In-place:', 'tidak']]
  })],

  'quick-sort': [KX('quick', 'Perbandingan', 'Kompleksitas quick sort', [
    KS('Terbaik', 'O(n log n)', 'pivot selalu jatuh di tengah', 'Setiap partisi membagi data menjadi dua bagian sama besar, seperti merge sort, jadi ada sekitar log₂ n tingkat. Contoh masukan untuk 8 data: 3, 9, 6, 18, 15, 21, 24, 12.', uk(n => ({ data: kQuickBaik(n) }))),
    KS('Rata-rata', 'O(n log n)', 'data acak', 'Pivot acak jarang sekali yang terkecil atau terbesar terus-menerus. Rata-ratanya sekitar 1,39 n log₂ n perbandingan, hanya sedikit di atas kasus terbaik.', uk(n => ({ data: kAcak(n) }))),
    KS('Terburuk', 'O(n²)', 'data sudah urut, urut terbalik, atau semua angkanya sama', 'Dengan pivot = data terakhir, pivot selalu yang terbesar (atau terkecil), jadi setiap partisi hanya memisahkan satu data: (n − 1) + (n − 2) + … + 1 = n(n − 1) / 2 perbandingan. Untuk data yang semuanya sama, kondisi <code>a[j] &lt; pivot</code> tidak pernah benar, sehingga hasilnya sama buruknya.', uk(n => ({ data: kUrut(n) })))
  ], { o: 'O(log n)', kapan: 'call stack rata-rata; terburuk O(n) saat partisi selalu timpang' }, {
    sifat: [['Stabil:', 'tidak, swap partisi bisa melompati angka yang sama'], ['In-place:', 'ya, tanpa array bantu']],
    catatan: 'Cara menghindari kasus terburuk: pilih pivot nilai tengah dari tiga (data pertama, tengah, dan terakhir), atau pivot acak. Fungsi <code>sort()</code> di C++ memakai introsort, yaitu quick sort yang berpindah ke heap sort kalau rekursinya terlalu dalam, sehingga terburuknya tetap O(n log n).'
  })],

  'urut-struct': [tbl('Kompleksitas mengurutkan array of struct', ['', 'Bubble sort pada struct', 'Keterangan'], [
    ['Perbandingan', 'n(n − 1) / 2, O(n²)', 'sama dengan array angka, karena hanya satu field yang dibandingkan'],
    ['Pertukaran', '0 sampai n(n − 1) / 2', 'tiap pertukaran menyalin seluruh struct, jadi lebih berat bila struct-nya besar'],
    ['Memori tambahan', 'O(1)', 'satu variabel tmp bertipe struct'],
    ['Stabil', 'ya', 'mahasiswa dengan nilai sama tetap dalam urutan aslinya']
  ])],

  'queue': [tbl('Kompleksitas operasi queue', ['Operasi', 'Antrian melingkar', 'Antrian biasa yang menggeser data'], [
    ['enqueue(x)', 'O(1)', 'O(1)'],
    ['dequeue()', 'O(1): front maju satu', 'O(n): semua data digeser ke depan'],
    ['lihat depan', 'O(1)', 'O(1)'],
    ['cari nilai x', 'O(n)', 'O(n)'],
    ['Memori', 'O(MAX), ukuran array tetap', 'O(MAX)']
  ])],

  'aplikasi-stack': [KXS('kurung', 'Kompleksitas mengecek kurung', [
    KS('Terbaik', 'O(1)', 'karakter pertama sudah kurung tutup', 'Stack masih kosong saat bertemu kurung tutup, jadi langsung ketahuan tidak seimbang tanpa membaca sisanya.'),
    KS('Rata-rata', 'O(n)', 'teks biasa', 'Setiap karakter dibaca sekali, dan push atau pop masing-masing O(1).'),
    KS('Terburuk', 'O(n)', 'teks seimbang, atau salahnya di akhir', 'Teks harus dibaca sampai habis sebelum bisa dinyatakan seimbang.')
  ], { o: 'O(n)', kapan: 'terburuk saat semua karakternya kurung buka; semuanya menumpuk di stack' }, {
    catatan: 'Menghitung postfix juga O(n) waktu: setiap token dibaca sekali. Memorinya O(n) untuk stack angka.'
  })],

  'linked-list': [KX('linked', 'Pindah p', 'Kompleksitas menghapus nilai x dari linked list', [
    KS('Terbaik', 'O(1)', 'x ada di head', 'Cukup memindahkan head ke node kedua. p tidak perlu berjalan.', uk(n => ({ data: kUrut(n), target: 3 }))),
    KS('Rata-rata', 'O(n)', 'x di tengah list', 'p harus berjalan dari head sampai node sebelum x, rata-rata separuh list.', uk(n => ({ data: kUrut(n), target: kUrut(n)[Math.floor(n / 2)] }))),
    KS('Terburuk', 'O(n)', 'x di node terakhir, atau tidak ada', 'p berjalan sampai ujung list.', uk(n => ({ data: kUrut(n), target: 100 })))
  ], { o: 'O(1)', kapan: 'hanya pointer p dan h; tiap node memang sudah menyimpan satu pointer next' }, {
    mulai: '^hapus',
    catatan: 'Yang diukur hanya bagian hapus, tanpa bagian membangun list. Mencari nilai x punya kompleksitas yang sama: terbaik O(1), rata-rata dan terburuk O(n).'
  })],

  'binary-search-tree': [KX('bst', 'Perbandingan', 'Kompleksitas mencari di BST', [
    KS('Terbaik', 'O(1)', 'x ada di akar', 'Perbandingan pertama sudah cocok.', uk(n => ({ data: kSeimbang(n), target: kSeimbang(n)[0] }))),
    KS('Rata-rata', 'O(log n)', 'pohon seimbang atau data disisipkan acak', 'Pada pohon seimbang tingginya sekitar log₂ n, jadi pencarian paling jauh turun log₂ n tingkat. Data acak rata-rata menghasilkan pohon yang tingginya masih sebanding dengan log n. Pengukuran memakai pohon seimbang dan mencari daun paling kiri.', uk(n => ({ data: kSeimbang(n), target: 3 }))),
    KS('Terburuk', 'O(n)', 'data disisipkan sudah urut', 'Setiap angka baru selalu masuk ke kanan, sehingga pohon miring seperti linked list dengan tinggi n. Pencarian nilai terbesar (atau yang tidak ada) turun sampai bawah.', uk(n => ({ data: kUrut(n), target: 100 })))
  ], { o: 'O(n)', kapan: 'satu node per data; cari versi rekursif menambah call stack setinggi pohon' }, {
    mulai: '^cari',
    catatan: 'Yang diukur hanya pencarian, setelah semua data disisipkan. Sisip dan hapus mengikuti jalur yang sama, jadi kompleksitasnya juga O(tinggi pohon): O(log n) bila seimbang, O(n) bila miring. Pohon yang menyeimbangkan diri (AVL, red-black) menjamin O(log n).'
  })],

  'traversal-pohon': [KXS('traversal', 'Kompleksitas traversal', [
    KS('Terbaik', 'O(n)', 'pohon apa pun', 'Setiap node dikunjungi tepat sekali, dan tiap kunjungan O(1). Tidak bisa lebih cepat karena semua node memang harus dicetak.'),
    KS('Rata-rata', 'O(n)', 'pohon apa pun', 'Sama: bentuk pohon tidak mengubah banyak kunjungan.'),
    KS('Terburuk', 'O(n)', 'pohon apa pun', 'Sama. Yang dipengaruhi bentuk pohon hanya memorinya.')
  ], { o: 'O(h)', kapan: 'call stack setinggi pohon: O(log n) bila seimbang, O(n) bila miring' })],

  'hapus-bst': [KXS('bsthapus', 'Kompleksitas menghapus di BST', [
    KS('Terbaik', 'O(1)', 'yang dihapus adalah akar yang punya paling banyak satu anak', 'Ketemu pada perbandingan pertama, lalu cukup menyambungkan anaknya.'),
    KS('Rata-rata', 'O(log n)', 'pohon seimbang', 'Turun mencari node (paling jauh setinggi pohon), lalu untuk kasus dua anak turun lagi mencari successor. Totalnya tetap sebanding dengan tinggi pohon.'),
    KS('Terburuk', 'O(n)', 'pohon miring (data disisipkan urut)', 'Tinggi pohon sama dengan n, jadi pencarian node dan successor bisa menyusuri hampir semua node.')
  ], { o: 'O(h)', kapan: 'call stack fungsi hapus rekursif, setinggi pohon' })],

  'heap-priority-queue': [KX('heap', 'Perbandingan', 'Kompleksitas sisip ke heap', [
    KS('Terbaik', 'O(1)', 'angka baru tidak lebih besar dari induknya', 'Satu perbandingan dengan induk, lalu berhenti. Pengukuran: data datang dari besar ke kecil.', uk(n => ({ data: kTerbalik(n) }))),
    KS('Rata-rata', 'O(1)', 'data datang acak', 'Separuh node heap adalah daun, jadi angka acak biasanya hanya naik satu atau dua tingkat. Rata-ratanya sekitar 2 perbandingan per sisip. Buku sering cukup menulis O(log n), yaitu batas terburuknya.', uk(n => ({ data: kAcak(n) }))),
    KS('Terburuk', 'O(log n)', 'angka baru selalu yang terbesar', 'Angka baru naik sampai ke akar, melewati semua tingkat. Heap selalu lengkap, jadi tingginya ⌊log₂ n⌋. Pengukuran: data datang dari kecil ke besar.', uk(n => ({ data: kUrut(n) })))
  ], { o: 'O(1)', kapan: 'heap tinggal di array; sisip dan ambil hanya butuh satu variabel tukar' }, {
    per: 'sisip',
    sifat: [['Ambil terbesar:', 'O(log n) terburuk dan rata-rata (angka dari ujung biasanya turun sampai dekat daun)'], ['Lihat terbesar:', 'O(1), cukup h[0]'], ['Heap sort:', 'O(n log n) di semua kasus, memori O(1), tidak stabil']],
    catatan: 'Yang diukur: n angka disisipkan satu per satu ke heap kosong, lalu total perbandingan dibagi n.'
  })],

  'bfs': [KXS('bfs', 'Kompleksitas BFS (matriks ketetanggaan)', [
    KS('Terbaik', 'O(V)', 'simpul awal tidak punya tetangga', 'Hanya satu baris matriks (V kolom) yang diperiksa, lalu antrian kosong.'),
    KS('Rata-rata', 'O(V²)', 'graf terhubung', 'Setiap simpul yang terjangkau diambil dari antrian sekali, dan setiap kali seluruh barisnya di matriks (V kolom) diperiksa: V × V.'),
    KS('Terburuk', 'O(V²)', 'semua simpul terjangkau', 'Sama dengan rata-rata. Banyak sisi tidak berpengaruh, karena matriks selalu memeriksa V kolom per simpul.')
  ], { o: 'O(V)', kapan: 'antrian dan tanda dikunjungi; matriksnya sendiri O(V²)' }, {
    catatan: 'V = banyak simpul, E = banyak sisi. Kalau graf disimpan sebagai <b>daftar ketetanggaan</b> (setiap simpul menyimpan daftar tetangganya saja), BFS menjadi <b>O(V + E)</b>, jauh lebih cepat untuk graf yang sisinya sedikit. Kebanyakan buku menulis O(V + E).'
  })],

  'dfs': [KXS('dfs', 'Kompleksitas DFS (matriks ketetanggaan)', [
    KS('Terbaik', 'O(V)', 'simpul awal tidak punya tetangga', 'dfs(awal) memeriksa satu baris matriks lalu selesai.'),
    KS('Rata-rata', 'O(V²)', 'graf terhubung', 'dfs(u) dipanggil sekali untuk setiap simpul, dan setiap panggilan memeriksa V kolom.'),
    KS('Terburuk', 'O(V²)', 'semua simpul terjangkau', 'Sama dengan rata-rata.')
  ], { o: 'O(V)', kapan: 'tanda dikunjungi, ditambah call stack yang bisa sedalam V (graf berbentuk rantai)' }, {
    catatan: 'Dengan daftar ketetanggaan: <b>O(V + E)</b>, sama seperti BFS.'
  })],

  'dijkstra': [KXS('dijkstra', 'Kompleksitas Dijkstra (versi array, seperti di lab)', [
    KS('Terbaik', 'O(V)', 'simpul awal tidak punya tetangga', 'Setelah simpul awal selesai, semua simpul lain masih ∞, jadi perulangan berhenti di <code>break</code>.'),
    KS('Rata-rata', 'O(V²)', 'graf terhubung', 'Ada V putaran. Setiap putaran mencari simpul terkecil (V pemeriksaan) dan merelaksasi tetangganya (V pemeriksaan).'),
    KS('Terburuk', 'O(V²)', 'semua simpul terjangkau', 'Sama dengan rata-rata.')
  ], { o: 'O(V)', kapan: 'array jarak dan selesai; matriks bobot O(V²)' }, {
    catatan: 'Versi dengan <b>priority queue (heap)</b> dan daftar ketetanggaan: <b>O((V + E) log V)</b>. Lebih cepat untuk graf besar yang sisinya sedikit (misalnya peta jalan); untuk graf padat, versi array O(V²) sudah cukup baik.'
  })],

  'hash-table': [KX('hash', 'Probe cari', 'Kompleksitas mencari di hash table (linear probing)', [
    KS('Terbaik', 'O(1)', 'tempat hasil hash langsung berisi x', 'Satu kali hitung k % M, satu kali cek. Pengukuran: semua kunci punya sisa bagi berbeda.', [2, 4, 8].map(n => ({ data: Array.from({ length: n }, (_, i) => 11 * (i + 1)), target: 11 }))),
    KS('Rata-rata', 'O(1)', 'tabel tidak terlalu penuh, hash menyebar rata', 'Selama terisi kurang dari sekitar 70%, rata-rata hanya perlu 1 sampai 2 probe, berapa pun banyak datanya. Karena itu ukuran tabel dibuat lebih besar dari banyak data.'),
    KS('Terburuk', 'O(n)', 'semua kunci bertabrakan', 'Kunci 5, 15, 25, … semuanya punya sisa bagi 5, jadi tersusun berderet. Mencari yang tidak ada harus melewati seluruh deretan.', [2, 4, 8].map(n => ({ data: Array.from({ length: n }, (_, i) => 5 + 10 * i), target: 95 })))
  ], { o: 'O(M)', kapan: 'array tabel berukuran M, dibuat lebih besar dari banyak data' }, {
    catatan: 'Tabel di lab berukuran M = 10, jadi pengukurannya hanya sampai 8 data. Chaining (linked list di setiap tempat) punya kompleksitas yang sama: rata-rata O(1), terburuk O(n) kalau semua masuk satu tempat.'
  })],

  'greedy': [KXS('greedy', 'Kompleksitas greedy uang kembalian', [
    KS('Terbaik', 'O(k)', 'jumlah = 0, atau koin terbesar langsung pas', 'Perulangan luar tetap melewati k jenis koin, tapi hampir tidak ada koin yang diambil.'),
    KS('Rata-rata', 'O(k + c)', 'umumnya', 'k jenis koin diperiksa, ditambah c = banyak koin yang diambil. Setiap pengambilan O(1).'),
    KS('Terburuk', 'O(k + c)', 'jumlah besar dibentuk dari koin kecil', 'c bisa sebesar jumlah / koin terkecil, misalnya jumlah 99 hanya dengan koin 1.')
  ], { o: 'O(1)', kapan: 'hanya i, jumlah, dan banyak' }, {
    catatan: 'k = banyak jenis koin. Kalau koin belum urut dari besar, tambahkan O(k log k) untuk mengurutkannya.'
  })],

  'pemrograman-dinamis': [KXS('koindp', 'Kompleksitas koin minimum dengan DP', [
    KS('Terbaik', 'O(X × k)', 'jumlah X dan k jenis koin berapa pun', 'Setiap sel dp[1] sampai dp[X] selalu mencoba semua k koin. Tidak ada yang dilewati, jadi semua kasus sama.'),
    KS('Rata-rata', 'O(X × k)', 'sama', 'X sel × k percobaan.'),
    KS('Terburuk', 'O(X × k)', 'sama', 'X sel × k percobaan. Bandingkan dengan mencoba semua kombinasi koin yang bisa eksponensial.')
  ], { o: 'O(X)', kapan: 'tabel dp[0..X]' }, {
    catatan: 'Hati-hati: O(X × k) bergantung pada <b>nilai</b> X, bukan banyak data. Untuk X = 1.000.000 tabelnya juga sejuta sel.'
  })],

  'knapsack': [KXS('ransel', 'Kompleksitas knapsack 0/1 dengan DP', [
    KS('Terbaik', 'O(n × W)', 'n barang dan kapasitas W berapa pun', 'Tabel dp punya (n + 1) × (W + 1) sel dan setiap sel diisi sekali dengan O(1). Semua kasus sama.'),
    KS('Rata-rata', 'O(n × W)', 'sama', '(n + 1) × (W + 1) sel.'),
    KS('Terburuk', 'O(n × W)', 'sama', 'Bandingkan dengan mencoba semua kombinasi: 2<sup>n</sup>. Untuk 30 barang, 2<sup>30</sup> lebih dari satu miliar.')
  ], { o: 'O(n × W)', kapan: 'seluruh tabel disimpan supaya barang yang dipilih bisa dilacak mundur' }, {
    catatan: 'Kalau hanya butuh nilai terbaik tanpa daftar barang, cukup satu baris tabel yang diisi dari kanan ke kiri: memori O(W).'
  })],

  'pencocokan-string': [KX('cocok', 'Perbandingan', 'Kompleksitas brute force (naif)', [
    KS('Terbaik', 'O(n)', 'huruf pertama pola hampir tidak pernah cocok', 'Setiap geseran gagal di huruf pertama: n − m + 1 perbandingan. Pengukuran: teks AAAA…, pola BAAA.', [8, 16, 32].map(n => ({ data: 'A'.repeat(n).split(''), target: 'BAAA' }))),
    KS('Rata-rata', 'O(n)', 'teks biasa (kalimat, kata)', 'Kebanyakan geseran gagal di huruf pertama atau kedua, jadi totalnya hanya sedikit di atas n.'),
    KS('Terburuk', 'O(n × m)', 'hampir cocok di setiap posisi', 'Teks AAAA… dengan pola AAAB: setiap geseran mencocokkan m − 1 huruf dulu sebelum gagal, jadi (n − m + 1) × m perbandingan. Di pengukuran m tetap 4, sehingga angkanya naik dua kali lipat seperti n, tetapi sekitar 4 kali (= m) kasus terbaik.', [8, 16, 32].map(n => ({ data: 'A'.repeat(n).split(''), target: 'AAAB' })))
  ], { o: 'O(1)', kapan: 'hanya s dan j' }, {
    catatan: 'n = panjang teks, m = panjang pola. KMP menjamin O(n + m) di semua kasus dengan memori O(m) untuk tabel awalan.'
  })]
};

// ---------- Pelajaran "Memilih Algoritma" ----------
const A = (title, html, label) => ({ type: 'article', label, title, html });
const salah = html => ({ type: 'callout', tone: 'rose', heading: 'Kesalahan yang sering terjadi', html });
const lnk = (id, t) => `<a href="#/c/struktur-data-algoritma/m/${id}">${t}</a>`;
const SITUASI = (label, title, options) => ({ type: 'choices', label, title, style: 'pills', options });
const OP = (label, badge, title, text, note) => ({ label, badge, title, text, note });

const PERTUMBUHAN = {
  type: 'kompleksitas', label: 'Ukur bersama', title: 'Lima pengurutan, data yang sama',
  desc: 'Pilih keadaan datanya. Setiap angka adalah banyak perbandingan saat kode lab dijalankan untuk n data.',
  banding: [
    { algo: 'bubble', hitung: 'Perbandingan', nama: 'Bubble sort' },
    { algo: 'selection', hitung: 'Perbandingan', nama: 'Selection sort' },
    { algo: 'insertion', hitung: 'Perbandingan', nama: 'Insertion sort' },
    { algo: 'merge', hitung: 'Perbandingan', nama: 'Merge sort' },
    { algo: 'quick', hitung: 'Perbandingan', nama: 'Quick sort' }
  ],
  set: [
    { nama: 'Acak', ukur: [8, 16, 32].map(n => ({ data: kAcak(n) })), ket: 'Data acak: merge dan quick sort jauh di bawah tiga pengurutan O(n²), dan selisihnya makin lebar saat n bertambah.' },
    { nama: 'Sudah urut', ukur: [8, 16, 32].map(n => ({ data: kUrut(n) })), ket: 'Data yang sudah urut: insertion sort menjadi yang tercepat, sedangkan quick sort (pivot terakhir) jatuh ke kasus terburuknya.' },
    { nama: 'Urut terbalik', ukur: [8, 16, 32].map(n => ({ data: kTerbalik(n) })), ket: 'Urut terbalik: kasus terburuk insertion sort dan quick sort. Merge sort tetap O(n log n).' }
  ]
};

const URUT_TABEL = {
  type: 'table', label: 'Pengurutan', title: 'Semua pengurutan dalam satu tabel',
  headers: ['Algoritma', 'Terbaik', 'Rata-rata', 'Terburuk', 'Memori', 'Stabil', 'Paling cocok untuk'],
  rows: [
    ['Bubble sort', 'O(n²)<br><small>O(n) versi tanda tukar</small>', 'O(n²)', 'O(n²)', 'O(1)', 'ya', 'belajar, data sangat sedikit'],
    ['Selection sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'tidak', 'data sedikit dan menulis ke memori mahal (pertukaran ≤ n − 1)'],
    ['Insertion sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'ya', 'data sedikit atau hampir urut, data yang datang satu per satu'],
    ['Merge sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'ya', 'data besar, harus stabil, terburuk harus tetap cepat, linked list'],
    ['Quick sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', 'tidak', 'data besar acak, memori terbatas (pengurutan umum tercepat dalam praktik)'],
    ['Heap sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'tidak', 'terburuk harus O(n log n) tanpa memori tambahan']
  ],
  modes: [
    { label: 'Data besar dan acak', target: 'row', row: 4, marks: [3], title: 'Quick sort, atau merge sort', text: 'Keduanya O(n log n) untuk data acak. Quick sort biasanya paling cepat dan tidak butuh array bantu. Untuk 10.000 data, pengurutan O(n²) butuh sekitar 50 juta perbandingan, sedangkan O(n log n) sekitar 130 ribu.' },
    { label: 'Data hampir urut', target: 'row', row: 2, title: 'Insertion sort', text: 'Pada data yang hampir urut, setiap key hanya bergeser sedikit, jadi mendekati O(n). Hindari quick sort dengan pivot di ujung: data urut adalah kasus terburuknya.' },
    { label: 'Harus stabil', target: 'row', row: 3, marks: [0, 2], title: 'Merge sort (data besar) atau insertion sort (data sedikit)', text: 'Contoh: daftar mahasiswa yang sudah urut nama diurutkan lagi berdasarkan nilai. Dengan pengurutan stabil, mahasiswa yang nilainya sama tetap urut nama. Selection, quick, dan heap sort tidak stabil.' },
    { label: 'Memori terbatas', target: 'row', row: 5, marks: [4, 2], title: 'Heap sort, atau quick sort', text: 'Heap sort O(n log n) di semua kasus dengan memori O(1). Quick sort hanya butuh call stack O(log n) rata-rata. Merge sort butuh array bantu sebesar data, O(n).' },
    { label: 'Terburuk harus tetap cepat', target: 'row', row: 3, marks: [5], title: 'Merge sort atau heap sort', text: 'Keduanya dijamin O(n log n) untuk masukan apa pun. Quick sort bisa jatuh ke O(n²) pada masukan tertentu.' },
    { label: 'Data sangat sedikit', target: 'row', row: 2, marks: [0, 1], title: 'Pengurutan sederhana sudah cukup', text: 'Untuk belasan data, selisih O(n²) dan O(n log n) tidak terasa, dan kode yang pendek lebih mudah benar. Insertion sort biasanya yang tercepat di antara ketiganya.' }
  ]
};

const STRUKTUR_TABEL = {
  type: 'table', label: 'Struktur data', title: 'Mencari, menyisip, dan menghapus',
  headers: ['Struktur', 'Akses ke-i', 'Cari x', 'Sisip', 'Hapus', 'Kelebihan utama'],
  rows: [
    ['Array (tidak urut)', 'O(1)', 'O(n)', 'O(1) di akhir, O(n) di tengah', 'O(n) (menggeser)', 'akses langsung lewat indeks'],
    ['Array urut', 'O(1)', 'O(log n), pencarian biner', 'O(n) (menggeser)', 'O(n) (menggeser)', 'pencarian cepat dan data terurut'],
    ['Linked list', 'O(n)', 'O(n)', 'O(1) di depan', 'O(1) di depan, O(n) cari dulu', 'sisip/hapus tanpa menggeser'],
    ['Stack / queue', '–', 'O(n)', 'O(1) push / enqueue', 'O(1) pop / dequeue', 'urutan LIFO / FIFO'],
    ['BST seimbang', '–', 'O(log n)', 'O(log n)', 'O(log n)', 'cari + sisip + tetap urut (inorder)'],
    ['BST miring', '–', 'O(n)', 'O(n)', 'O(n)', 'terjadi bila data disisipkan sudah urut'],
    ['Heap', '–', 'O(n)', 'O(log n)', 'O(log n) ambil terbesar', 'yang terbesar selalu di h[0], O(1)'],
    ['Hash table', '–', 'O(1) rata-rata, O(n) terburuk', 'O(1) rata-rata', 'O(1) rata-rata', 'cari berdasarkan kunci paling cepat']
  ],
  modes: [
    { label: 'Sering dicari, jarang berubah', target: 'row', row: 1, marks: [7], title: 'Array urut + pencarian biner, atau hash table', text: 'Urutkan sekali O(n log n), lalu setiap pencarian O(log n). Kalau tidak perlu urutan sama sekali, hash table memberi O(1) rata-rata.' },
    { label: 'Cari berdasarkan kunci (NIM, username)', target: 'row', row: 7, title: 'Hash table', text: 'Rata-rata O(1) untuk cari, sisip, dan hapus. Kekurangannya: data tidak tersimpan urut, dan butuh tabel yang lebih besar dari banyak data.' },
    { label: 'Sering sisip dan cari, perlu tetap urut', target: 'row', row: 4, title: 'BST (yang dijaga seimbang)', text: 'Semua operasi O(log n), dan inorder memberi data urut kapan saja. Hati-hati: tanpa penyeimbang, data yang masuk sudah urut membuat BST miring menjadi O(n).' },
    { label: 'Selalu ambil prioritas tertinggi', target: 'row', row: 6, title: 'Heap (priority queue)', text: 'Lihat yang terbesar O(1), sisip dan ambil O(log n). Array biasa butuh O(n) untuk mencari yang terbesar setiap kali.' },
    { label: 'Sering sisip / hapus di depan', target: 'row', row: 2, title: 'Linked list', text: 'Cukup mengubah pointer, O(1). Array harus menggeser semua data, O(n). Gantinya, linked list tidak bisa mengambil data ke-i secara langsung.' },
    { label: 'Dilayani sesuai urutan datang / terbalik', target: 'row', row: 3, title: 'Queue (FIFO) atau stack (LIFO)', text: 'Semua operasi intinya O(1). Queue untuk antrean, stack untuk undo, kurung, dan rekursi.' }
  ]
};

const LAIN_TABEL = {
  type: 'table', label: 'Graf dan teknik', title: 'Graf, string, dan teknik penyelesaian',
  headers: ['Soal', 'Algoritma', 'Waktu', 'Memori', 'Catatan'],
  rows: [
    ['Jalur dengan sisi paling sedikit', 'BFS', 'O(V + E) daftar, O(V²) matriks', 'O(V)', 'graf tanpa bobot'],
    ['Keterhubungan, labirin, backtracking', 'DFS', 'O(V + E) daftar, O(V²) matriks', 'O(V)', 'tidak menjamin jalur terpendek'],
    ['Jalur dengan total bobot terkecil', 'Dijkstra', 'O(V²) array, O((V + E) log V) heap', 'O(V)', 'bobot tidak boleh negatif'],
    ['Mencari kata di teks', 'Brute force / KMP', 'O(n × m) / O(n + m)', 'O(1) / O(m)', 'brute force cukup untuk teks pendek'],
    ['Optimasi, pilihan lokal terbukti benar', 'Greedy', 'biasanya O(n log n) karena mengurutkan', 'O(1)', 'cepat, tapi tidak selalu optimal'],
    ['Optimasi dengan submasalah berulang', 'Pemrograman dinamis', 'banyak sel tabel × kerja per sel', 'ukuran tabel', 'selalu optimal, butuh memori tabel']
  ],
  modes: [
    { label: 'Rute tercepat di peta', target: 'row', row: 2, title: 'Dijkstra', text: 'Jarak atau waktu tempuh adalah bobot, dan tidak ada yang negatif. BFS hanya menghitung banyak sisi, jadi bisa memilih jalan yang lebih jauh.' },
    { label: 'Teman dari teman (tingkat terdekat)', target: 'row', row: 0, title: 'BFS', text: 'Setiap sisi bernilai sama, jadi BFS yang menelusuri lapis demi lapis langsung memberi jarak terdekat.' },
    { label: 'Uang kembalian pecahan rupiah', target: 'row', row: 4, title: 'Greedy', text: 'Untuk pecahan uang sungguhan, mengambil yang terbesar dulu terbukti optimal. Untuk pecahan sembarang (misalnya 4, 3, 1) pakai DP.' },
    { label: 'Knapsack / koin pecahan sembarang', target: 'row', row: 5, title: 'Pemrograman dinamis', text: 'Greedy bisa salah. DP mencoba semua pilihan tanpa menghitung ulang: O(n × W) untuk knapsack, O(X × k) untuk koin.' }
  ]
};

const MEMILIH = {
  id: 'memilih-algoritma', bab: 'Ringkasan', judul: 'Memilih Algoritma: Tabel Kompleksitas', ket: 'Bandingkan terbaik, rata-rata, terburuk, dan memori, lalu pilih yang cocok',
  materi: [
    A('Tiga pertanyaan sebelum memilih', `<p>Setiap pelajaran di section ini sekarang punya kotak <b>Kompleksitas</b>. Halaman ini mengumpulkan semuanya supaya bisa dibandingkan. Sebelum melihat tabelnya, jawab tiga pertanyaan tentang soalmu:</p>
<ol><li><b>Seberapa banyak datanya, dan seperti apa?</b> Sedikit atau besar? Acak, sudah hampir urut, atau urut terbalik? Kasus terbaik dan terburuk sebuah algoritma muncul dari <b>bentuk data</b> ini, jadi algoritma yang cepat untuk data acak bisa lambat untuk data urut (contohnya quick sort dengan pivot di ujung).</li>
<li><b>Operasi apa yang paling sering?</b> Mencari, menambah, menghapus, mengambil yang terbesar, atau mengurutkan sekali saja? Struktur data dipilih dari operasi yang paling sering, bukan dari semua operasi.</li>
<li><b>Apa batasannya?</b> Memori terbatas? Data yang nilainya sama harus tetap urut aslinya (<b>stabil</b>)? Waktu terburuk harus dijamin, misalnya untuk sistem yang tidak boleh tiba-tiba lambat?</li></ol>
<p>Arti kolom di tabel:</p>
<ul><li><b>Terbaik / rata-rata / terburuk</b>: banyak langkah untuk masukan yang paling menguntungkan, masukan acak, dan masukan yang paling merugikan, dengan n yang sama. Penjelasannya ada di ${lnk('big-o', 'Big-O')}.</li>
<li><b>Memori</b>: memori <b>tambahan</b> selain data itu sendiri (array bantu, call stack rekursi). O(1) berarti hanya beberapa variabel, disebut juga <i>in-place</i>.</li>
<li><b>Stabil</b>: ${STABIL.replace('Stabil = ', '')}</li></ul>
<p>Ingin melihat bedanya secara langsung? Adu dua algoritma pengurutan pada data yang sama di ${lnk('balapan-sorting', 'Balapan Sorting')}. Ada juga ${lnk('balapan-pencarian', 'Balapan Pencarian')}, ${lnk('balapan-graf', 'BFS vs DFS')}, ${lnk('balapan-rute', 'Balapan Rute')} untuk mencari rute terdekat, dan ${lnk('balapan-koin', 'Greedy vs DP')}.</p>`, 'Cara memakai'),
    PERTUMBUHAN,
    URUT_TABEL,
    STRUKTUR_TABEL,
    LAIN_TABEL,
    {
      type: 'tabs', label: 'Pemandu', title: 'Pilih situasinya, lihat sarannya',
      tabs: [
        { label: 'Mencari', blocks: [SITUASI('Mencari', 'Saya ingin mencari data…', [
          OP('Sekali saja, data tidak urut', 'O(n)', 'Pencarian linear', `Mengurutkan dulu butuh O(n log n), lebih mahal dari sekali pencarian linear O(n). Lihat ${lnk('pencarian-linear', 'Pencarian Linear')}.`),
          OP('Berkali-kali, data bisa diurutkan', 'O(log n)', 'Urutkan sekali, lalu pencarian biner', `Biaya mengurutkan O(n log n) dibayar sekali, setelah itu setiap pencarian hanya sekitar log₂ n langkah. Lihat ${lnk('pencarian-biner', 'Pencarian Biner')}.`),
          OP('Berdasarkan kunci unik, sangat sering', 'O(1)', 'Hash table', `Rata-rata O(1). Pilih ukuran tabel lebih besar dari banyak data supaya tabrakan jarang. Lihat ${lnk('hash-table', 'Hash Table')}.`),
          OP('Sambil terus menambah data, tetap urut', 'O(log n)', 'BST', `Cari dan sisip O(log n) selama pohon tidak miring. Kalau data masuknya cenderung urut, pakai pohon yang menyeimbangkan diri (di C++: <code>std::set</code> / <code>std::map</code>). Lihat ${lnk('binary-search-tree', 'Binary Search Tree')}.`),
          OP('Sebuah kata di dalam teks', 'O(n × m)', 'Brute force, atau KMP untuk teks besar', `Brute force cukup untuk teks pendek dan rata-rata hampir O(n). KMP menjamin O(n + m). Lihat ${lnk('pencocokan-string', 'Pencocokan String')}.`)
        ])] },
        { label: 'Mengurutkan', blocks: [SITUASI('Mengurutkan', 'Data yang mau saya urutkan…', [
          OP('Sedikit (puluhan data)', 'O(n²)', 'Insertion sort', 'Kodenya pendek dan untuk data sedikit O(n²) tidak terasa. Di antara tiga pengurutan sederhana, insertion sort biasanya paling cepat.'),
          OP('Hampir urut', 'O(n)', 'Insertion sort', 'Mendekati O(n) karena setiap data hanya bergeser sedikit. Jangan quick sort dengan pivot di ujung: itu kasus terburuknya.'),
          OP('Besar dan acak', 'O(n log n)', 'Quick sort (atau sort() bawaan C++)', `Rata-rata paling cepat dan memorinya kecil. Di program sungguhan cukup <code>sort(a, a + n)</code> dari &lt;algorithm&gt;. Lihat ${lnk('quick-sort', 'Quick Sort')}.`),
          OP('Besar dan harus stabil', 'O(n log n)', 'Merge sort (atau stable_sort() di C++)', `Selalu O(n log n) dan stabil. Gantinya butuh array bantu O(n). Lihat ${lnk('merge-sort', 'Merge Sort')}.`),
          OP('Besar, memori sangat terbatas', 'O(n log n)', 'Heap sort', `O(n log n) di semua kasus dengan memori O(1). Lihat ${lnk('heap-priority-queue', 'Heap')}.`)
        ])] },
        { label: 'Menyimpan', blocks: [SITUASI('Menyimpan', 'Data saya paling sering…', [
          OP('Diakses lewat nomor urut', 'O(1)', 'Array', `a[i] langsung O(1). Lihat ${lnk('array-1d', 'Array Satu Dimensi')}.`),
          OP('Disisip dan dihapus di depan atau tengah', 'O(1)', 'Linked list', `Cukup mengubah pointer, tidak menggeser data. Tapi mengambil data ke-i O(n). Lihat ${lnk('linked-list', 'Linked List')}.`),
          OP('Dilayani sesuai urutan datang', 'O(1)', 'Queue', `Antrean printer, antrean pesan. Lihat ${lnk('queue', 'Queue')}.`),
          OP('Diambil yang terakhir masuk', 'O(1)', 'Stack', `Undo, Back, cek kurung, rekursi. Lihat ${lnk('stack', 'Stack')}.`),
          OP('Diambil yang prioritasnya tertinggi', 'O(log n)', 'Heap / priority queue', `Antrean IGD, penjadwalan, Dijkstra. Lihat ${lnk('heap-priority-queue', 'Heap')}.`)
        ])] },
        { label: 'Graf & optimasi', blocks: [SITUASI('Graf dan optimasi', 'Soal saya tentang…', [
          OP('Jarak terdekat, semua sisi sama', 'O(V + E)', 'BFS', `Lapis demi lapis, jadi yang pertama ditemukan pasti jaraknya terdekat. Lihat ${lnk('bfs', 'BFS')}.`),
          OP('Jarak terdekat, sisi berbobot', 'O(V²)', 'Dijkstra', `Bobot harus tidak negatif. Versi heap O((V + E) log V). Lihat ${lnk('dijkstra', 'Dijkstra')}.`),
          OP('Apakah terhubung / jalan keluar labirin', 'O(V + E)', 'DFS', `Masuk sedalam mungkin lalu mundur. Lihat ${lnk('dfs', 'DFS')}.`),
          OP('Pilihan terbaik, terbukti aman diambil langsung', 'cepat', 'Greedy', `Uang kembalian rupiah, penjadwalan kegiatan. Selalu cek dengan contoh kecil apakah greedy bisa salah. Lihat ${lnk('greedy', 'Greedy')}.`),
          OP('Pilihan terbaik, greedy bisa salah', 'tabel', 'Pemrograman dinamis', `Koin pecahan sembarang, knapsack 0/1. Lihat ${lnk('pemrograman-dinamis', 'Pemrograman Dinamis')} dan ${lnk('knapsack', 'Knapsack')}.`)
        ])] }
      ]
    },
    {
      type: 'callout', tone: 'amber', heading: 'Perbedaan gaya antar buku dan dosen',
      html: `<ul><li><b>Notasi.</b> Banyak dosen hanya memakai O untuk semua kasus ("terbaik O(n), terburuk O(n²)"), seperti di Sinau. Sebagian buku memakai <b>Ω</b> (omega, batas bawah) untuk kasus terbaik dan <b>Θ</b> (theta, tepat) untuk rata-rata. Contoh: insertion sort Ω(n) dan O(n²). Ikuti notasi yang dipakai di soal.</li>
<li><b>Yang dihitung.</b> Ada yang menghitung perbandingan, ada yang menghitung pertukaran, ada yang menghitung semua baris (T(n) = 3n + 2). Hasil hitungannya beda, tetapi Big-O-nya tetap sama karena konstanta dibuang.</li>
<li><b>Versi kode.</b> Bubble sort dengan tanda <code>tukar</code> terbaiknya O(n), versi dasarnya O(n²). Quick sort dengan pivot tengah atau acak terburuknya tetap O(n²), tetapi sangat jarang terjadi. Pencarian biner rekursif memakai memori O(log n), versi perulangan O(1). Baca dulu kode di soal.</li>
<li><b>Basis log.</b> log₂ n, log₁₀ n, dan ln n hanya beda konstanta, jadi semuanya ditulis O(log n).</li></ul>`
    },
    salah(`<ul><li><b>Menganggap rata-rata = (terbaik + terburuk) / 2.</b> Rata-rata dihitung dari semua masukan yang mungkin. Insertion sort terbaik O(n) dan terburuk O(n²), tetapi rata-ratanya O(n²), bukan "di tengah-tengah".</li>
<li><b>Menyebut kasus terbaik "saat n = 1".</b> Kasus terbaik dan terburuk dibandingkan untuk n yang <b>sama</b>. Yang berbeda adalah susunan datanya, misalnya sudah urut atau urut terbalik.</li>
<li><b>Melupakan biaya persiapan.</b> Pencarian biner O(log n) butuh data urut. Kalau data harus diurutkan dulu hanya untuk sekali cari, totalnya O(n log n), lebih lambat dari pencarian linear O(n).</li>
<li><b>Hanya melihat waktu.</b> Merge sort selalu O(n log n), tetapi butuh array bantu O(n). Untuk memori yang sangat terbatas, heap sort atau quick sort lebih cocok.</li>
<li><b>Mengira hash table selalu O(1).</b> O(1) adalah rata-rata. Kalau tabel hampir penuh atau fungsi hash buruk, pencarian bisa O(n).</li></ul>`)
  ],
  quiz: [
    { q: 'Data 1.000 angka hampir urut (hanya beberapa yang tertukar). Pengurutan yang paling cepat adalah…', opts: ['Selection sort', 'Insertion sort', 'Quick sort dengan pivot data terakhir', 'Bubble sort versi dasar'], ans: 1, exp: 'Insertion sort mendekati O(n) untuk data hampir urut. Selection dan bubble versi dasar selalu O(n²), dan quick sort pivot terakhir mendekati kasus terburuknya.' },
    { q: 'Kasus terburuk quick sort (pivot = data terakhir) terjadi saat data…', opts: ['acak', 'sudah urut', 'berisi angka berbeda semua', 'jumlahnya genap'], ans: 1, exp: 'Pivot selalu yang terbesar, jadi setiap partisi hanya memisahkan satu data: O(n²).' },
    { q: 'Pengurutan yang selalu O(n log n) dan stabil adalah…', opts: ['Quick sort', 'Heap sort', 'Merge sort', 'Selection sort'], ans: 2, exp: 'Merge sort selalu membagi di tengah dan memakai a[i] <= a[j] saat menggabungkan. Quick dan heap sort tidak stabil, selection sort O(n²).' },
    { q: 'Pencarian berdasarkan NIM dilakukan ribuan kali per detik dan urutan data tidak penting. Struktur yang paling cocok adalah…', opts: ['Linked list', 'Stack', 'Hash table', 'Array tidak urut'], ans: 2, exp: 'Hash table rata-rata O(1) untuk cari berdasarkan kunci.' },
    { q: 'Insertion sort terbaik O(n) dan terburuk O(n²). Rata-ratanya adalah…', opts: ['O(n)', 'O(n log n)', 'O(n²)', 'O(n^1,5)'], ans: 2, exp: 'Untuk data acak, setiap key rata-rata bergeser melewati separuh bagian kiri: sekitar n²/4 perbandingan, tetap O(n²).' },
    { q: 'Memori tambahan merge sort adalah…', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ans: 2, exp: 'Penggabungan butuh array bantu tmp sebesar data yang digabung.' },
    { q: 'BST dibangun dengan menyisipkan 10, 20, 30, 40, 50 berurutan. Mencari 50 termasuk kasus…', opts: ['Terbaik, O(1)', 'Rata-rata, O(log n)', 'Terburuk, O(n)', 'Tidak bisa ditemukan'], ans: 2, exp: 'Data urut membuat pohon miring ke kanan setinggi n, jadi 50 baru ketemu setelah menyusuri semua node.' }
  ]
};

// Sisipkan blok kompleksitas ke tiap pelajaran (sebelum kotak "Kesalahan yang sering terjadi"),
// dan tambahkan pelajaran "Memilih Algoritma" di akhir.
module.exports = SDA => {
  const ids = new Set(SDA.meetings.map(m => m.id));
  Object.entries(BLOK).forEach(([id, blocks]) => {
    const m = SDA.meetings.find(x => x.id === id);
    if (!m) throw new Error(`sda_kompleksitas: pelajaran "${id}" tidak ada`);
    const i = m.materi.findIndex(b => b.type === 'callout' && /Kesalahan/.test(b.heading || ''));
    m.materi.splice(i >= 0 ? i : m.materi.length, 0, ...blocks);
  });
  if (!ids.has(MEMILIH.id)) SDA.meetings.push({ nomor: 0, ujian: 'Latihan', cheatsheet: [], simulator: [], flashcards: [], ...MEMILIH });
  return SDA;
};
module.exports.BLOK = BLOK;
module.exports.helpers = { kUrut, kTerbalik, kAcak, kQuickBaik, kMergeBuruk, kSeimbang };
