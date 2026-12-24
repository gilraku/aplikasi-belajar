// Section "Struktur Data & Algoritma": pelajaran mandiri di luar jadwal pertemuan kuliah.
// Tiap pelajaran = penjelasan singkat + lab langkah demi langkah (blok algo-lab) + tabel kapan dipakai + kesalahan umum.
// Kodenya C++ seperti di mata kuliah Algoritma dan Pemrograman.
const A = (title, html, label) => ({ type: 'article', label, title, html });
const lab = (algo, data, target, desc) => ({ type: 'algo-lab', algo, data, target, label: 'Lab algoritma', title: 'Jalankan langkah demi langkah', desc });
const tbl = (title, headers, rows, label) => ({ type: 'table', label: label || 'Ringkasan', title, headers, rows });
const salah = html => ({ type: 'callout', tone: 'rose', heading: 'Kesalahan yang sering terjadi', html });
const DESC = 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Baris kode yang sedang dijalankan menyala, dan isi variabel ikut berubah. Pilih "Tebak dulu" untuk menjawab sebelum langkahnya dibuka, atau isi angkamu sendiri di bawah.';
const DESC_OPS = 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Baris kode yang sedang jalan menyala, dan isi variabel ikut berubah. Pilih "Tebak dulu" untuk menebak sebelum langkahnya dibuka, atau tulis urutan perintahmu sendiri di bawah.';
const L = (nomor, id, bab, judul, ket, materi, quiz) => ({ id, nomor, bab, judul, ket, ujian: 'Latihan', materi, cheatsheet: [], simulator: [], flashcards: [], quiz });

const OH = tbl('Cara membaca O(…)', ['Notasi', 'Artinya', '1.000 data', '1.000.000 data'], [
  ['O(log n)', 'Langkah bertambah 1 setiap data menjadi 2 kali lipat', '± 10 langkah', '± 20 langkah'],
  ['O(n)', 'Langkah sebanding dengan banyak data', '1.000 langkah', '1.000.000 langkah'],
  ['O(n log n)', 'Sedikit di atas n', '± 10.000 langkah', '± 20.000.000 langkah'],
  ['O(n²)', 'Data 2 kali lipat, langkah 4 kali lipat', '± 1.000.000 langkah', '± 1.000.000.000.000 langkah']
], 'Notasi Big-O');

const SDA = {
  id: 'struktur-data-algoritma', nama: 'Struktur Data & Algoritma', jalur: true,
  ket: 'Pelajaran mandiri di luar jadwal kuliah. Tiap algoritma bisa dijalankan langkah demi langkah: batang bergerak, baris kode C++ yang sedang jalan menyala, dan isi variabel terlihat.',
  meetings: [
    // ======================= DASAR =======================
    L(0, 'perulangan', 'Dasar', 'Perulangan (for, while, do-while)', 'Hitung putaran, dari satu loop sampai bersarang', [
      A('Tiga bentuk perulangan', `<p><b>Perulangan</b> (loop, disebut juga pengulangan) menjalankan sekelompok perintah berkali-kali selama sebuah <b>kondisi</b> bernilai true. Hampir semua algoritma di section ini dibangun dari perulangan, jadi yang paling penting adalah bisa menghitung <b>berapa kali</b> badannya dijalankan.</p>
<ul><li><b>for</b>: nilai awal, kondisi, dan step ditulis dalam satu baris: <code>for (int i = 0; i &lt; n; i++)</code>. Dipakai saat banyak putaran sudah diketahui, misalnya mengunjungi semua isi array.</li>
<li><b>while</b>: kondisi dicek <b>sebelum</b> badan. Dipakai saat berhentinya bergantung pada keadaan, misalnya membaca input sampai pengguna mengetik 0, atau pencarian biner yang mengulang selama <code>low &lt;= high</code>.</li>
<li><b>do-while</b>: kondisi dicek <b>sesudah</b> badan, jadi badan pasti dijalankan minimal sekali. Dipakai untuk menu atau validasi input: tampilkan dulu, baru tanya apakah perlu diulang.</li></ul>
<p><b>Menghitung putaran:</b> pada <code>for (int i = 1; i &lt;= n; i++)</code> badan dijalankan n kali, sedangkan kondisinya dicek n + 1 kali. Cek terakhir yang bernilai false itulah yang menghentikan perulangan. <code>for (int i = 0; i &lt; n; i++)</code> juga n kali. Yang menentukan adalah pasangan nilai awal dan tanda pembandingnya.</p>
<p>Sintaks dasar, break, continue, dan latihan menelusuri ada di <a href="#/c/algoritma-pemrograman/m/p6">Algoritma P6 (for)</a> dan <a href="#/c/algoritma-pemrograman/m/p7">Algoritma P7 (while dan do-while)</a>. Pelajaran ini melanjutkan ke cara menghitung putaran dan kaitannya dengan kecepatan algoritma.</p>`, 'Satu perulangan'),
      lab('perulangan', [4], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Ketiga perulangan menjumlah 1 sampai n. Bandingkan banyak putaran dan banyak cek kondisinya. Isi n = 0 di bawah untuk melihat kapan do-while memberi hasil yang berbeda.'),
      tbl('Berapa kali badan dijalankan?', ['Kode', 'Badan dijalankan', 'Kondisi dicek'], [
        ['<code>for (int i = 0; i &lt; n; i++)</code>', 'n', 'n + 1'],
        ['<code>for (int i = 1; i &lt;= n; i++)</code>', 'n', 'n + 1'],
        ['<code>for (int i = 0; i &lt;= n; i++)</code>', 'n + 1 (sering tidak disengaja)', 'n + 2'],
        ['<code>for (int i = n; i &gt; 0; i--)</code>', 'n', 'n + 1'],
        ['<code>for (int i = 1; i &lt; n; i *= 2)</code>', 'sekitar log₂ n', 'satu lebih banyak'],
        ['<code>do { … } while (i &lt;= n);</code> dengan n = 0', '1 (minimal sekali)', '1']
      ], 'Menghitung putaran'),
      A('Perulangan bersarang dan Big-O', `<p><b>Perulangan bersarang</b> adalah perulangan di dalam badan perulangan lain. Untuk <b>setiap</b> putaran luar, perulangan dalam berjalan dari awal sampai selesai. Karena itu banyak langkahnya <b>dikalikan</b>, bukan dijumlah.</p>
<ul><li>Luar n kali, dalam n kali: n × n = n² langkah, jadi <b>O(n²)</b>.</li>
<li>Dalam dimulai dari <code>j = i + 1</code>, seperti saat membandingkan setiap pasangan: (n - 1) + (n - 2) + … + 1 = n(n-1)/2 langkah. Tetap <b>O(n²)</b>, karena konstanta dan suku yang lebih kecil dibuang.</li>
<li>Dua perulangan <b>berurutan</b> (yang satu selesai, baru yang lain mulai): n + n = 2n, tetap <b>O(n)</b>. Berurutan dijumlah, bersarang dikali.</li>
<li>Luar n kali, dalam m kali, misalnya baris × kolom matriks: n × m langkah.</li></ul>
<p>Bubble sort, selection sort, dan insertion sort memakai dua perulangan bersarang, makanya ketiganya O(n²) untuk data acak. Perhatikan batas perulangan dalamnya: kalau perulangan dalam bisa berhenti lebih awal, langkahnya bisa jauh lebih sedikit. Insertion sort pada data yang sudah urut hanya butuh n - 1 perbandingan, jadi O(n), karena perulangan <code>while</code>-nya langsung berhenti. Cara membaca notasinya ada di pelajaran <a href="#/c/struktur-data-algoritma/m/big-o">Big-O</a>, dan contoh baris × kolom ada di <a href="#/c/struktur-data-algoritma/m/array-2d">Array Dua Dimensi</a>.</p>`, 'Bersarang'),
      lab('kembar', [4, 7, 2, 7, 9, 4], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Grid pasangan terisi satu per satu: setiap baris grid adalah satu putaran luar. Isi angkamu sendiri di bawah, tulis angka yang sama lebih dari sekali supaya ada yang kembar.'),
      tbl('Dari bentuk perulangan ke Big-O', ['Bentuk perulangan', 'Banyak langkah', 'Big-O'], [
        ['Satu perulangan sampai n', 'n', 'O(n)'],
        ['Dua perulangan berurutan, masing-masing sampai n', 'n + n = 2n', 'O(n)'],
        ['Perulangan di dalam perulangan, keduanya sampai n', 'n × n = n²', 'O(n²)'],
        ['Dalam dimulai dari i + 1 (setiap pasangan)', 'n(n-1)/2', 'O(n²)'],
        ['Nilai i dikali atau dibagi 2 setiap putaran', 'sekitar log₂ n', 'O(log n)'],
        ['Tiga perulangan bersarang, semuanya sampai n', 'n³', 'O(n³)']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Kelebihan atau kekurangan satu putaran (off-by-one).</b> Mulai dari 0 pasangannya <code>&lt; n</code>, mulai dari 1 pasangannya <code>&lt;= n</code>. <code>for (int i = 0; i &lt;= n; i++)</code> berjalan n + 1 kali, dan pada array a[n] sudah di luar batas.</li>
<li><b>Titik koma setelah kondisi.</b> <code>while (i &lt;= n);</code> membuat perulangan kosong: badan di bawahnya tidak ikut diulang, dan karena i tidak pernah berubah, programnya macet (infinite loop).</li>
<li><b>Lupa mengubah variabel kondisi di while.</b> Tanpa <code>i++</code>, kondisi selalu true dan perulangan tidak berhenti.</li>
<li><b>Memakai do-while untuk kasus yang bisa nol kali.</b> Badannya tetap jalan sekali, sehingga hasilnya salah. Coba lab pertama dengan n = 0.</li>
<li><b>Perulangan dalam mulai dari 0 saat membandingkan pasangan.</b> Setiap pasangan dihitung dua kali dan setiap angka dianggap kembar dengan dirinya sendiri. Mulai dari <code>j = i + 1</code>.</li></ul>`)
    ], [
      { q: 'Berapa kali badan for (int i = 0; i <= 5; i++) dijalankan?', opts: ['4', '5', '6', '7'], ans: 2, exp: 'i bernilai 0, 1, 2, 3, 4, 5: enam putaran. Untuk tepat 5 kali, tulis i < 5.' },
      { q: 'Perulangan yang badannya pasti dijalankan minimal sekali adalah…', opts: ['for', 'while', 'do-while', 'Semuanya'], ans: 2, exp: 'do-while mengecek kondisi setelah badan, jadi putaran pertama selalu berjalan.' },
      { q: 'for (i = 0; i < n; i++) { for (j = 0; j < n; j++) { … } } dengan n = 10. Badan perulangan dalam dijalankan berapa kali?', opts: ['10', '20', '55', '100'], ans: 3, exp: 'Untuk setiap i (10 kali), j berjalan 10 kali: 10 × 10 = 100.' },
      { q: 'Dua perulangan berurutan (bukan bersarang), masing-masing dari 0 sampai n-1. Big-O-nya adalah…', opts: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], ans: 1, exp: 'Berurutan dijumlah: n + n = 2n. Konstanta 2 dibuang, jadi O(n).' },
      { q: 'Membandingkan setiap pasangan dari 5 data dengan j mulai dari i + 1 membutuhkan berapa perbandingan?', opts: ['5', '10', '20', '25'], ans: 1, exp: '4 + 3 + 2 + 1 = 10, atau n(n-1)/2 = 5 × 4 / 2 = 10.' }
    ]),
    L(0, 'big-o', 'Dasar', 'Big-O: Mengukur Kecepatan Algoritma', 'Hitung langkah saat data bertambah', [
      A('Apa itu Big-O?', `<p><b>Big-O</b> adalah cara menyatakan <b>seberapa cepat banyak langkah bertambah</b> ketika banyak data (n) bertambah. Yang dibandingkan bukan detik, karena detik bergantung pada komputernya, melainkan pola pertumbuhannya.</p>
<ul><li><b>O(1)</b>: langkahnya tetap, berapa pun n. Contoh: mengambil <code>a[0]</code>.</li>
<li><b>O(log n)</b>: data dua kali lipat, langkah hanya bertambah satu. Contoh: pencarian biner.</li>
<li><b>O(n)</b>: langkah sebanding dengan n. Contoh: pencarian linear, menjumlah isi array.</li>
<li><b>O(n²)</b>: data dua kali lipat, langkah empat kali lipat. Biasanya muncul dari perulangan di dalam perulangan, seperti bubble sort.</li></ul>
<p><b>Cara membaca kode:</b> hitung perulangannya. Tidak ada perulangan berarti O(1). Satu perulangan sampai n berarti O(n). Dua perulangan bersarang yang masing-masing sampai n berarti O(n²). Perulangan yang nilainya dibagi dua setiap putaran berarti O(log n).</p>
<p><b>Kapan penting:</b> saat datanya besar. Untuk 10 data semua algoritma terasa cepat, tetapi untuk 1 juta data O(n²) bisa butuh berjam-jam sementara O(n log n) selesai dalam sekejap.</p>`),
      lab('bigo', [4, 8, 16, 32], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Tebak berapa langkah yang dijalankan tiap fungsi, lalu lihat grafiknya untuk beberapa nilai n. Isi nilai n sendiri di bawah.'),
      OH,
      A('Terbaik, rata-rata, dan terburuk', `<p>Untuk n yang <b>sama</b>, sebuah algoritma bisa butuh langkah yang berbeda, tergantung <b>susunan datanya</b>. Karena itu kompleksitas biasanya ditulis untuk tiga kasus:</p>
<ul><li><b>Kasus terbaik</b> (<i>best case</i>): masukan yang paling menguntungkan. Pencarian linear: x ada di indeks 0, cukup 1 perbandingan, O(1).</li>
<li><b>Kasus rata-rata</b> (<i>average case</i>): rata-rata dari semua kemungkinan masukan, biasanya data acak. Pencarian linear: rata-rata memeriksa sekitar n/2 data, O(n).</li>
<li><b>Kasus terburuk</b> (<i>worst case</i>): masukan yang paling merugikan. Pencarian linear: x di indeks terakhir atau tidak ada, n perbandingan, O(n).</li></ul>
<p><b>Yang paling sering dipakai adalah kasus terburuk</b>, karena memberi jaminan: algoritma tidak akan lebih lambat dari itu. Kasus rata-rata menggambarkan pemakaian sehari-hari. Kasus terbaik jarang dijadikan pegangan, tapi berguna untuk mengenali data yang membuat sebuah algoritma sangat cepat, misalnya insertion sort pada data yang sudah urut.</p>
<p>Selain waktu, ada <b>kompleksitas memori</b> (<i>space complexity</i>): berapa memori <b>tambahan</b> yang dibutuhkan selain data itu sendiri. Bubble sort hanya butuh variabel tmp, jadi O(1). Merge sort butuh array bantu sebesar data, jadi O(n). Rekursi juga memakai memori, satu kotak call stack per pemanggilan yang belum selesai.</p>
<p>Setiap pelajaran algoritma punya kotak <b>Kompleksitas</b> berisi ketiga kasus, memorinya, dan contoh masukan yang memicunya. Angkanya diukur langsung dari kode lab. Perbandingan semua algoritma ada di <a href="#/c/struktur-data-algoritma/m/memilih-algoritma">Memilih Algoritma</a>.</p>`, 'Tiga kasus'),
      salah(`<ul><li><b>Menganggap dua perulangan berurutan sebagai O(n²).</b> Perulangan yang berurutan (satu selesai, lalu yang lain) dijumlah: n + n = 2n, tetap O(n). O(n²) hanya kalau perulangannya <b>di dalam</b> perulangan lain.</li>
<li><b>Ikut menulis konstanta.</b> O(2n) dan O(n + 5) ditulis O(n), karena yang dilihat hanya bagian yang paling cepat tumbuh.</li>
<li><b>Mengira O(1) berarti satu baris kode.</b> O(1) berarti banyak langkahnya tidak bergantung pada n. Sepuluh baris tanpa perulangan tetap O(1).</li></ul>`)
    ], [
      { q: 'Kode berisi perulangan i dari 0 sampai n-1, dan di dalamnya perulangan j dari 0 sampai n-1. Big-O-nya adalah…', opts: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], ans: 2, exp: 'Untuk setiap i, j berjalan n kali, jadi total n × n langkah.' },
      { q: 'Algoritma O(n) butuh 1.000 langkah untuk 1.000 data. Untuk 4.000 data, kira-kira butuh…', opts: ['1.000 langkah', '2.000 langkah', '4.000 langkah', '16.000 langkah'], ans: 2, exp: 'O(n) sebanding dengan n. Data 4 kali lipat, langkah juga 4 kali lipat.' },
      { q: 'Contoh algoritma O(log n) adalah…', opts: ['Pencarian linear', 'Pencarian biner', 'Bubble sort', 'Menjumlah semua isi array'], ans: 1, exp: 'Pencarian biner membuang separuh data di setiap langkah.' }
    ]),
    L(0, 'array-1d', 'Dasar', 'Array Satu Dimensi', 'Deretan kotak dengan indeks', [
      A('Apa itu array?', `<p><b>Array</b> adalah kumpulan data <b>bertipe sama</b> yang disimpan berderet di memori dan dipanggil dengan satu nama. Setiap kotak punya <b>indeks</b> yang dimulai dari <b>0</b>.</p>
<ul><li><code>int a[5];</code> membuat 5 kotak: a[0], a[1], a[2], a[3], a[4]. Indeks terakhir selalu <b>n - 1</b>.</li>
<li><code>int a[] = {7, 3, 9};</code> membuat array sekaligus mengisinya. Ukurannya dihitung otomatis.</li>
<li>Banyak isi array bisa dihitung dengan <code>sizeof(a) / sizeof(a[0])</code>, yaitu ukuran seluruh array dibagi ukuran satu isi.</li>
<li>Saat dikirim ke fungsi, array ditulis <code>int a[]</code> dan banyak isinya dikirim terpisah sebagai <code>n</code>, karena fungsi tidak tahu ukurannya sendiri.</li></ul>
<p><b>Pola yang paling sering dipakai:</b> perulangan <code>for (int i = 0; i &lt; n; i++)</code> untuk mengunjungi setiap isi, misalnya menjumlah, mencari nilai terbesar, atau menghitung data yang memenuhi syarat.</p>
<p><b>Kapan dipakai:</b> saat banyak data sudah diketahui dan perlu diakses lewat nomor urut. Mengambil a[i] langsung, O(1), berapa pun ukurannya.</p>`),
      lab('array1d', [7, 3, 9, 2, 9, 5], undefined, DESC),
      tbl('Contoh isi array', ['Kode', 'Artinya'], [
        ['<code>int a[5] = {0};</code>', 'lima kotak, semuanya 0'],
        ['<code>a[2] = 10;</code>', 'mengisi kotak ketiga (indeks 2)'],
        ['<code>a[i] += 1;</code>', 'menambah 1 ke kotak ke-i'],
        ['<code>for (int i = 0; i &lt; n; i++)</code>', 'mengunjungi indeks 0 sampai n-1']
      ], 'Ringkasan'),
      salah(`<ul><li><b>Memakai indeks n.</b> Array 5 isi hanya punya indeks 0–4. <code>a[5]</code> sudah di luar array dan C++ tidak selalu memberi error, jadi hasilnya bisa ngawur.</li>
<li><b>Mengisi maks dengan 0.</b> Kalau semua isi negatif, jawabannya salah. Isi awal maks dengan a[0].</li>
<li><b>Lupa mengosongkan total.</b> <code>int total;</code> tanpa <code>= 0</code> berisi nilai sisa memori, sehingga hasil penjumlahan tidak bisa ditebak.</li></ul>`)
    ], [
      { q: 'int a[] = {4, 8, 15, 16, 23}; Berapa nilai a[3]?', opts: ['8', '15', '16', '23'], ans: 2, exp: 'Indeks dimulai dari 0: a[0]=4, a[1]=8, a[2]=15, a[3]=16.' },
      { q: 'Array berisi 10 data. Indeks terakhirnya adalah…', opts: ['10', '9', '11', '1'], ans: 1, exp: 'Indeks 0 sampai n-1, jadi 0 sampai 9.' },
      { q: 'Mengapa maks sebaiknya diisi a[0], bukan 0, sebelum mencari nilai terbesar?', opts: ['Supaya lebih cepat', 'Supaya tetap benar walaupun semua isi negatif', 'Karena 0 tidak boleh dipakai', 'Supaya array terurut'], ans: 1, exp: 'Kalau semua isi negatif, maks = 0 tidak pernah tergantikan dan jawabannya salah.' }
    ]),
    L(0, 'array-2d', 'Dasar', 'Array Dua Dimensi (Matriks)', 'Tabel baris dan kolom', [
      A('Apa itu array dua dimensi?', `<p><b>Array dua dimensi</b> menyimpan data dalam bentuk <b>tabel</b>: ada baris dan kolom. Satu isi ditulis <code>m[i][j]</code>, dengan <b>i</b> nomor baris dan <b>j</b> nomor kolom. Keduanya dimulai dari 0.</p>
<ul><li><code>int m[2][3];</code> membuat 2 baris × 3 kolom = 6 kotak.</li>
<li><code>int m[2][3] = {{3, 5, 1}, {2, 8, 4}};</code> mengisi per baris.</li>
<li>Untuk mengunjungi semua isi dipakai <b>perulangan bersarang</b>: perulangan luar memilih baris, perulangan dalam berjalan di kolom-kolomnya.</li>
<li>Saat dikirim ke fungsi, ukuran kolom wajib ditulis, misalnya <code>int m[][3]</code>, supaya C++ tahu di mana baris berikutnya dimulai.</li></ul>
<p><b>Kapan dipakai:</b> data yang memang berbentuk tabel, seperti nilai mahasiswa per mata kuliah, papan permainan, gambar (piksel), dan matriks di matematika.</p>`),
      lab('array2d', [[3, 5, 1], [2, 8, 4]], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat kotak yang sedang dijumlah dan arah geraknya: per baris dulu, lalu per kolom. Isi matriksmu sendiri di bawah.'),
      tbl('Urutan perulangan', ['Tujuan', 'Perulangan luar', 'Perulangan dalam'], [
        ['Jumlah per baris', 'i (baris)', 'j (kolom)'],
        ['Jumlah per kolom', 'j (kolom)', 'i (baris)'],
        ['Tampilkan seperti tabel', 'i (baris), lalu <code>endl</code> setelah perulangan dalam', 'j (kolom)']
      ], 'Ringkasan'),
      salah(`<ul><li><b>Indeks tertukar.</b> <code>m[j][i]</code> padahal maksudnya <code>m[i][j]</code>. Pada matriks yang tidak persegi, ini membaca di luar array.</li>
<li><b>total tidak dikosongkan di tiap baris.</b> Kalau <code>total = 0</code> ditaruh di luar perulangan luar, jumlah baris kedua ikut menambah jumlah baris pertama.</li>
<li><b>Lupa ukuran kolom di parameter.</b> <code>void f(int m[][])</code> tidak bisa dikompilasi. Tulis <code>int m[][3]</code> atau pakai konstanta.</li></ul>`)
    ], [
      { q: 'int m[2][3] = {{3, 5, 1}, {2, 8, 4}}; Berapa nilai m[1][2]?', opts: ['5', '1', '8', '4'], ans: 3, exp: 'Baris 1 adalah {2, 8, 4}, dan kolom 2 berisi 4.' },
      { q: 'Matriks 3 baris × 4 kolom berisi berapa kotak?', opts: ['7', '12', '3', '4'], ans: 1, exp: '3 × 4 = 12.' },
      { q: 'Untuk menjumlah per kolom, perulangan luar memakai…', opts: ['i (baris)', 'j (kolom)', 'total', 'n'], ans: 1, exp: 'Satu kolom dipilih dulu (j), lalu semua baris di kolom itu dijumlah (i berjalan di dalam).' }
    ]),
    L(0, 'fungsi-rekursi', 'Dasar', 'Fungsi dan Rekursi', 'Fungsi yang memanggil dirinya sendiri', [
      A('Fungsi', `<p><b>Fungsi</b> adalah kumpulan perintah yang diberi nama sehingga bisa dipanggil berulang kali. Bagian-bagiannya:</p>
<ul><li><b>Tipe kembalian</b>: <code>int</code>, <code>double</code>, dan seterusnya, atau <code>void</code> kalau fungsi tidak mengembalikan nilai.</li>
<li><b>Parameter</b>: data yang dikirim ke fungsi, misalnya <code>int n</code>. Nilai yang dikirim saat memanggil disebut argumen.</li>
<li><b>return</b>: mengakhiri fungsi dan mengirim hasil ke pemanggil.</li></ul>
<p>Parameter biasa (<code>int n</code>) menerima <b>salinan</b>, jadi mengubah n di dalam fungsi tidak mengubah variabel pemanggil. Kalau perubahan harus terbawa keluar, pakai <b>referensi</b>: <code>int &amp;n</code>. Array selalu dikirim sebagai alamat, jadi perubahan isi array di dalam fungsi ikut terbawa.</p>`, 'Dasar'),
      A('Rekursi', `<p><b>Fungsi rekursif</b> adalah fungsi yang <b>memanggil dirinya sendiri</b> untuk menyelesaikan versi masalah yang lebih kecil. Setiap fungsi rekursif harus punya dua bagian:</p>
<ul><li><b>Kasus dasar</b>: kondisi yang jawabannya langsung diketahui, sehingga pemanggilan berhenti. Pada faktorial: <code>n &lt;= 1</code> mengembalikan 1.</li>
<li><b>Langkah rekursif</b>: memanggil dirinya dengan masalah yang lebih kecil dan semakin dekat ke kasus dasar. Pada faktorial: <code>n * faktorial(n - 1)</code>.</li></ul>
<p>Setiap pemanggilan disimpan di <b>call stack</b>. Pemanggilan yang belum selesai menunggu di bawah, dan hasilnya diselesaikan dari yang paling atas (kasus dasar) ke bawah. Inilah stack yang sama dengan pelajaran Stack.</p>
<p><b>Kapan dipakai:</b> masalah yang secara alami terdiri dari bagian yang mirip dirinya, seperti merge sort, quick sort, penelusuran pohon, dan DFS. Untuk perhitungan sederhana seperti faktorial, perulangan biasa juga bisa dan lebih hemat memori.</p>`, 'Rekursi'),
      lab('rekursi', [4], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat kotak pemanggilan ditumpuk sampai kasus dasar, lalu dibongkar sambil membawa hasil. Isi n sendiri (1–7) di bawah.'),
      tbl('Perulangan dan rekursi', ['', 'Perulangan', 'Rekursi'], [
        ['Cara berhenti', 'kondisi perulangan bernilai salah', 'kasus dasar tercapai'],
        ['Memori', 'tetap', 'bertambah satu kotak per pemanggilan'],
        ['Cocok untuk', 'mengulang langkah yang sama', 'masalah yang bisa dipecah jadi bagian yang mirip']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Tidak ada kasus dasar</b>, atau kasus dasarnya tidak pernah tercapai (misalnya memanggil <code>faktorial(n + 1)</code>). Fungsi memanggil dirinya terus sampai call stack penuh dan program berhenti (stack overflow).</li>
<li><b>Lupa <code>return</code></b> di depan pemanggilan rekursif. <code>n * faktorial(n - 1);</code> tanpa return membuat hasilnya dibuang.</li>
<li><b>Mengira parameter biasa ikut berubah.</b> Fungsi <code>void tambah(int x) { x++; }</code> tidak mengubah variabel pemanggil. Pakai <code>int &amp;x</code> kalau memang ingin mengubahnya.</li></ul>`)
    ], [
      { q: 'Apa yang terjadi jika fungsi rekursif tidak punya kasus dasar?', opts: ['Fungsi langsung mengembalikan 0', 'Fungsi memanggil dirinya terus sampai call stack penuh', 'Program otomatis memakai perulangan', 'Tidak terjadi apa-apa'], ans: 1, exp: 'Tanpa kasus dasar, pemanggilan tidak pernah berhenti dan memori call stack habis (stack overflow).' },
      { q: 'Berapa hasil faktorial(4)?', opts: ['4', '10', '16', '24'], ans: 3, exp: '4 × 3 × 2 × 1 = 24.' },
      { q: 'void ubah(int x) { x = 10; } dipanggil dengan ubah(a) saat a = 3. Nilai a setelahnya adalah…', opts: ['3', '10', '0', 'Error'], ans: 0, exp: 'x hanya salinan dari a. Untuk mengubah a, parameternya harus referensi: int &x.' }
    ]),

    L(0, 'pointer-referensi', 'Dasar', 'Pointer dan Referensi', 'Alamat memori, *, &, dan tiga cara mengirim parameter', [
      A('Alamat dan pointer', `<p>Setiap variabel disimpan di memori, dan setiap tempat di memori punya <b>alamat</b>. Dua operator yang perlu dikenal:</p>
<ul><li><code>&amp;a</code> (operator alamat): menghasilkan alamat variabel a.</li>
<li><code>*p</code> (operator dereferensi): isi yang ada di alamat yang disimpan p.</li></ul>
<p><b>Pointer</b> adalah variabel yang isinya alamat. Deklarasinya memakai tanda bintang: <code>int *p = &amp;a;</code> artinya "p adalah pointer ke int, isinya alamat a". Setelah itu <code>*p</code> sama dengan a: membaca <code>*p</code> berarti membaca a, dan <code>*p = 9;</code> mengubah a menjadi 9.</p>
<p>Tanda <code>*</code> punya dua arti tergantung tempatnya. Saat <b>deklarasi</b> (<code>int *p</code>) artinya "p adalah pointer". Saat <b>dipakai</b> (<code>*p = 9</code>) artinya "isi di alamat p".</p>
<p><b>Kapan dipakai:</b> mengubah variabel pemanggil dari dalam fungsi, dan membangun struktur data yang saling menyambung seperti <a href="#/c/struktur-data-algoritma/m/linked-list">Linked List</a> dan <a href="#/c/struktur-data-algoritma/m/binary-search-tree">Binary Search Tree</a>, yang setiap node-nya menyimpan alamat node lain.</p>`, 'Pointer'),
      A('Tiga cara mengirim parameter', `<ul><li><b>Pass by value</b> (<code>int x</code>): fungsi menerima <b>salinan</b>. Mengubah x tidak mengubah variabel pemanggil. Ini yang dipakai di <a href="#/c/algoritma-pemrograman/m/p12">Algoritma P12</a> (parameter formal dan aktual).</li>
<li><b>Pass by reference</b> (<code>int &amp;x</code>): x adalah <b>nama lain</b> dari variabel pemanggil. Mengubah x langsung mengubah variabel aslinya. Cara memanggilnya biasa: <code>tukarRef(a, b)</code>.</li>
<li><b>Pass by pointer</b> (<code>int *x</code>): fungsi menerima <b>alamat</b>. Isinya diubah lewat <code>*x</code>. Saat memanggil, kirim alamatnya: <code>tukarPtr(&amp;a, &amp;b)</code>.</li></ul>
<p>Array sebagai parameter (<code>int a[]</code>) sebenarnya dikirim sebagai alamat elemen pertama. Karena itu fungsi pengurutan seperti <code>bubbleSort(a, n)</code> bisa mengubah isi array pemanggil tanpa tanda &amp;.</p>`, 'Parameter'),
      lab('pointer', [7, 3], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Bagian atas adalah variabel di main, bagian bawah adalah variabel milik fungsi yang sedang jalan. Panah menunjukkan alamat yang disimpan. Isi a dan b sendiri di bawah.'),
      tbl('Membandingkan ketiganya', ['', 'Pass by value', 'Pass by reference', 'Pass by pointer'], [
        ['Parameter', '<code>int x</code>', '<code>int &amp;x</code>', '<code>int *x</code>'],
        ['Cara memanggil', '<code>f(a)</code>', '<code>f(a)</code>', '<code>f(&amp;a)</code>'],
        ['Isi x', 'salinan nilai a', 'a itu sendiri (nama lain)', 'alamat a'],
        ['Mengubah a di dalam fungsi', 'tidak bisa', '<code>x = 5;</code>', '<code>*x = 5;</code>'],
        ['Cocok untuk', 'fungsi yang hanya membaca, misalnya menghitung rata-rata', 'fungsi tukar, mengembalikan lebih dari satu hasil, struct besar', 'struktur data dengan node (linked list, pohon)']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Lupa &amp; saat memanggil versi pointer.</b> <code>tukarPtr(a, b)</code> mengirim angka, bukan alamat, dan tidak bisa dikompilasi. Yang benar <code>tukarPtr(&amp;a, &amp;b)</code>.</li>
<li><b>Lupa * saat mengubah isi.</b> Di dalam <code>tukarPtr</code>, menulis <code>x = y;</code> hanya menukar alamat yang disimpan x, bukan isi a. Yang benar <code>*x = *y;</code>.</li>
<li><b>Memakai pointer yang belum diisi.</b> <code>int *p; *p = 5;</code> menulis ke alamat acak dan bisa membuat program berhenti. Isi dulu dengan alamat yang sah (<code>p = &amp;a;</code>) atau <code>NULL</code>, dan periksa <code>p != NULL</code> sebelum memakai <code>*p</code>.</li>
<li><b>Menukar dengan parameter biasa.</b> <code>void tukar(int x, int y)</code> hanya menukar salinan. Tambahkan &amp; di parameter.</li></ul>`)
    ], [
      { q: 'int a = 5; int *p = &a; *p = 8; Berapa nilai a sekarang?', opts: ['5', '8', 'alamat a', 'Error'], ans: 1, exp: '*p adalah isi di alamat a, yaitu a itu sendiri. Mengubah *p berarti mengubah a.' },
      { q: 'Fungsi void tambah(int &x) { x++; } dipanggil tambah(n) saat n = 4. Nilai n setelahnya adalah…', opts: ['4', '5', '0', 'Error'], ans: 1, exp: 'int &x adalah referensi, jadi x adalah n itu sendiri dan n ikut bertambah.' },
      { q: 'Cara memanggil void tukar(int *x, int *y) yang benar adalah…', opts: ['tukar(a, b)', 'tukar(*a, *b)', 'tukar(&a, &b)', 'tukar(&x, &y)'], ans: 2, exp: 'Parameternya pointer, jadi yang dikirim alamat a dan b: &a dan &b.' },
      { q: 'Apa arti tanda * pada int *p?', opts: ['p dikali sesuatu', 'p adalah pointer ke int', 'p bernilai negatif', 'p adalah array'], ans: 1, exp: 'Pada deklarasi, * menandai bahwa p adalah pointer. Saat dipakai (*p), artinya isi di alamat p.' }
    ]),

    // ======================= PENCARIAN =======================
    L(1, 'pencarian-linear', 'Pencarian', 'Pencarian Linear (Sequential Search)', 'Periksa satu per satu dari kiri', [
      A('Apa itu pencarian linear?', `<p><b>Pencarian linear</b> (disebut juga <i>sequential search</i>) mencari sebuah nilai dengan memeriksa data <b>satu per satu</b>, mulai dari indeks 0, sampai nilainya ketemu atau data habis.</p>
<ul><li><b>Masukan:</b> array <code>a</code>, banyak data <code>n</code>, dan nilai yang dicari <code>x</code>.</li>
<li><b>Keluaran:</b> indeks tempat <code>x</code> ditemukan, atau <code>-1</code> kalau tidak ada.</li></ul>
<p><b>Kapan dipakai:</b> data tidak urut, datanya sedikit, atau data hanya dicari sekali. Kelebihannya, data tidak perlu diurutkan dulu dan kodenya pendek.</p>`),
      lab('linear', [12, 7, 25, 3, 18, 9], 3, DESC),
      OH,
      salah(`<ul><li><b>Menulis <code>return -1</code> di dalam perulangan</b> (misalnya di bagian <code>else</code>). Akibatnya fungsi berhenti setelah memeriksa a[0] saja. <code>return -1</code> harus di luar <code>for</code>, setelah semua data diperiksa.</li>
<li><b>Batas perulangan <code>i &lt;= n</code></b>. Indeks terakhir adalah n-1, jadi a[n] sudah di luar array.</li>
<li><b>Memakai <code>=</code> alih-alih <code>==</code></b> di <code>if (a[i] == x)</code>. Satu tanda sama dengan berarti mengisi nilai, bukan membandingkan.</li></ul>`)
    ], [
      { q: 'Data: 4, 9, 2, 7, 5. Berapa perbandingan yang dilakukan pencarian linear untuk mencari 7?', opts: ['1', '2', '4', '5'], ans: 2, exp: 'Diperiksa a[0]=4, a[1]=9, a[2]=2, a[3]=7. Ketemu pada perbandingan ke-4.' },
      { q: 'Apa nilai kembali fungsi linearSearch jika nilai yang dicari tidak ada?', opts: ['0', '-1', 'n', 'n - 1'], ans: 1, exp: '-1 dipakai karena indeks array tidak pernah negatif, jadi tidak tertukar dengan posisi yang sah.' },
      { q: 'Syarat data untuk pencarian linear adalah…', opts: ['Data harus urut naik', 'Data harus urut turun', 'Data tidak perlu urut', 'Data tidak boleh ada yang kembar'], ans: 2, exp: 'Pencarian linear memeriksa semua data satu per satu, jadi urutannya tidak berpengaruh pada kebenaran hasil.' }
    ]),
    L(2, 'pencarian-biner', 'Pencarian', 'Pencarian Biner (Binary Search)', 'Lihat tengah, buang separuh', [
      A('Apa itu pencarian biner?', `<p><b>Pencarian biner</b> (<i>binary search</i>) mencari nilai di data yang <b>sudah urut</b>. Caranya: lihat data di <b>tengah</b> rentang. Kalau belum cocok, buang separuh rentang yang pasti tidak berisi nilai itu, lalu ulangi pada separuh yang tersisa.</p>
<p>Tiga variabel penting:</p>
<ul><li><code>low</code>: indeks awal rentang yang masih mungkin.</li><li><code>high</code>: indeks akhir rentang yang masih mungkin.</li><li><code>mid = (low + high) / 2</code>: indeks tengah. Karena keduanya <code>int</code>, hasil bagi dibulatkan ke bawah.</li></ul>
<p><b>Kapan dipakai:</b> data sudah urut dan sering dicari, misalnya mencari NIM di daftar yang urut. Untuk 1 juta data, cukup sekitar 20 pemeriksaan.</p>`),
      lab('biner', [3, 8, 12, 17, 21, 26, 30, 35], 26, DESC),
      tbl('Pencarian linear vs biner', ['', 'Linear', 'Biner'], [
        ['Syarat data', 'Bebas', 'Harus urut'],
        ['Langkah terburuk untuk 1.000 data', '1.000', 'sekitar 10'],
        ['Notasi', 'O(n)', 'O(log n)'],
        ['Cocok untuk', 'Data sedikit atau sekali cari', 'Data besar yang sering dicari']
      ]),
      salah(`<ul><li><b>Memakai pencarian biner pada data yang belum urut.</b> Programnya tetap jalan tetapi hasilnya bisa salah, karena separuh yang dibuang mungkin berisi nilai yang dicari.</li>
<li><b>Menulis <code>low = mid</code> atau <code>high = mid</code></b> (tanpa +1 / -1). a[mid] sudah diperiksa, jadi rentang harus melewatinya. Tanpa itu perulangan bisa tidak pernah berhenti.</li>
<li><b>Kondisi <code>while (low &lt; high)</code></b>. Saat low = high masih ada satu data yang belum diperiksa; kondisinya harus <code>low &lt;= high</code>.</li></ul>`)
    ], [
      { q: 'Data urut: 2, 5, 8, 11, 14, 17, 20. Saat mencari 17, berapa nilai mid pada putaran pertama?', opts: ['2', '3', '4', '5'], ans: 1, exp: 'low = 0, high = 6, mid = (0 + 6) / 2 = 3. a[3] = 11.' },
      { q: 'Jika a[mid] lebih kecil dari x, langkah yang benar adalah…', opts: ['high = mid - 1', 'low = mid + 1', 'low = mid', 'return mid'], ans: 1, exp: 'x lebih besar dari a[mid], jadi x ada di kanan mid. Rentang digeser mulai mid + 1.' },
      { q: 'Kapan perulangan pencarian biner berhenti karena data tidak ditemukan?', opts: ['Saat mid = 0', 'Saat low > high', 'Saat low = high', 'Saat a[mid] = 0'], ans: 1, exp: 'Saat low melewati high, rentang yang tersisa kosong, sehingga kondisi low <= high false.' }
    ]),
    // ======================= PENGURUTAN =======================
    L(3, 'bubble-sort', 'Pengurutan', 'Bubble Sort', 'Tukar pasangan bersebelahan', [
      A('Apa itu bubble sort?', `<p><b>Bubble sort</b> mengurutkan data dengan membandingkan <b>dua data yang bersebelahan</b>. Kalau urutannya salah (yang kiri lebih besar), keduanya ditukar. Dalam satu <b>putaran</b>, angka terbesar terdorong sampai ke ujung kanan, seperti gelembung yang naik ke permukaan.</p>
<ul><li>Perulangan luar <code>i</code> = nomor putaran. Ada n-1 putaran.</li>
<li>Perulangan dalam <code>j</code> = posisi pasangan yang dibandingkan (a[j] dan a[j+1]). Batasnya <code>n - 1 - i</code> karena i angka paling kanan sudah di tempatnya.</li>
<li><code>tmp</code> = tempat titip sementara saat menukar, supaya nilai lama tidak hilang.</li></ul>
<p><b>Kapan dipakai:</b> untuk belajar dan untuk data yang sangat sedikit. Untuk data besar terlalu lambat.</p>`),
      lab('bubble', [5, 1, 4, 2, 8], undefined, DESC),
      tbl('Cara menukar dua variabel', ['Baris', 'Isi a[j]', 'Isi a[j+1]', 'Isi tmp'], [
        ['Awal', '7', '3', '–'],
        ['<code>int tmp = a[j];</code>', '7', '3', '7'],
        ['<code>a[j] = a[j + 1];</code>', '3', '3', '7'],
        ['<code>a[j + 1] = tmp;</code>', '3', '7', '7']
      ], 'Tukar nilai'),
      salah(`<ul><li><b>Menukar tanpa <code>tmp</code></b>: <code>a[j] = a[j+1]; a[j+1] = a[j];</code>. Setelah baris pertama, nilai lama a[j] sudah hilang, jadi kedua posisi berisi angka yang sama.</li>
<li><b>Batas dalam <code>j &lt; n</code></b>. Saat j = n-1, a[j+1] = a[n] di luar array. Batas yang benar <code>j &lt; n - 1 - i</code>.</li>
<li><b>Tanda <code>&lt;</code> dan <code>&gt;</code> tertukar.</b> <code>a[j] &gt; a[j+1]</code> menghasilkan urutan naik; <code>&lt;</code> menghasilkan urutan turun.</li></ul>`)
    ], [
      { q: 'Data: 3, 1, 2. Bagaimana isi array setelah putaran pertama bubble sort (urut naik)?', opts: ['1, 2, 3', '1, 3, 2', '3, 2, 1', '2, 1, 3'], ans: 0, exp: 'Bandingkan 3 dan 1 → tukar: 1, 3, 2. Bandingkan 3 dan 2 → tukar: 1, 2, 3.' },
      { q: 'Untuk 6 data, berapa perbandingan yang dilakukan bubble sort versi dasar?', opts: ['6', '12', '15', '36'], ans: 2, exp: 'n(n-1)/2 = 6 × 5 / 2 = 15.' },
      { q: 'Apa fungsi variabel tmp saat menukar a[j] dan a[j+1]?', opts: ['Menghitung jumlah putaran', 'Menyimpan nilai a[j] sementara agar tidak hilang', 'Menyimpan indeks terbesar', 'Menandai data yang sudah urut'], ans: 1, exp: 'Tanpa tmp, nilai a[j] tertimpa sebelum sempat dipindahkan ke a[j+1].' }
    ]),
    L(4, 'selection-sort', 'Pengurutan', 'Selection Sort', 'Pilih yang terkecil, taruh di depan', [
      A('Apa itu selection sort?', `<p><b>Selection sort</b> membagi data menjadi dua bagian: kiri yang <b>sudah urut</b> dan kanan yang <b>belum</b>. Setiap putaran, cari angka <b>terkecil</b> di bagian kanan, lalu tukar ke posisi paling depan bagian itu.</p>
<ul><li><code>i</code> = posisi yang sedang diisi.</li><li><code>min</code> = <b>indeks</b> angka terkecil yang ditemukan sejauh ini (bukan nilainya).</li><li><code>j</code> = posisi yang sedang dibandingkan dengan a[min].</li></ul>
<p><b>Kapan dipakai:</b> data sedikit, dan menulis ke memori mahal, karena pertukarannya paling banyak n-1 kali.</p>`),
      lab('selection', [29, 10, 14, 37, 13], undefined, DESC),
      tbl('Bubble sort vs selection sort', ['', 'Bubble', 'Selection'], [
        ['Cara kerja', 'Tukar pasangan bersebelahan', 'Cari minimum, tukar sekali per putaran'],
        ['Perbandingan', 'n(n-1)/2', 'n(n-1)/2'],
        ['Pertukaran terbanyak', 'n(n-1)/2', 'n-1'],
        ['Notasi', 'O(n²)', 'O(n²)']
      ]),
      salah(`<ul><li><b>Menyimpan nilai minimum, bukan indeksnya</b> (<code>min = a[j]</code>). Saat menukar, kita butuh tahu <b>posisi</b> angka terkecil.</li>
<li><b>Menukar di dalam perulangan j</b>, setiap kali menemukan angka lebih kecil. Hasilnya tetap urut, tetapi pertukarannya jadi banyak seperti bubble sort. Tukar cukup sekali, setelah perulangan j selesai.</li>
<li><b>Lupa mengembalikan <code>min = i</code></b> di awal setiap putaran.</li></ul>`)
    ], [
      { q: 'Data: 8, 3, 6, 1, 5. Setelah putaran pertama selection sort, isi array menjadi…', opts: ['1, 3, 6, 8, 5', '1, 3, 5, 6, 8', '3, 8, 6, 1, 5', '1, 8, 6, 3, 5'], ans: 0, exp: 'Angka terkecil adalah 1 di indeks 3. Hanya a[0] dan a[3] yang ditukar: 8 pindah ke indeks 3, sisanya tetap.' },
      { q: 'Yang disimpan di variabel min pada selection sort adalah…', opts: ['Nilai terkecil', 'Indeks nilai terkecil', 'Jumlah pertukaran', 'Nilai terbesar'], ans: 1, exp: 'min menyimpan indeks, supaya setelah pencarian selesai kita tahu posisi mana yang ditukar dengan a[i].' },
      { q: 'Untuk 5 data, paling banyak berapa pertukaran yang dilakukan selection sort?', opts: ['4', '5', '10', '25'], ans: 0, exp: 'Maksimal satu pertukaran per putaran, dan ada n-1 = 4 putaran.' }
    ]),
    L(5, 'insertion-sort', 'Pengurutan', 'Insertion Sort', 'Sisipkan seperti menyusun kartu', [
      A('Apa itu insertion sort?', `<p><b>Insertion sort</b> bekerja seperti menyusun kartu di tangan. Kartu di kiri sudah urut. Ambil kartu berikutnya (<code>key</code>), geser kartu-kartu yang lebih besar satu langkah ke kanan, lalu selipkan key di celah yang terbuka.</p>
<ul><li><code>key</code> = angka yang sedang disisipkan. Disimpan dulu karena posisinya akan ditimpa saat menggeser.</li><li><code>j</code> = posisi yang dibandingkan dengan key, berjalan ke kiri.</li><li><b>Menggeser</b> (<code>a[j + 1] = a[j]</code>) berbeda dengan menukar: hanya menyalin satu arah.</li></ul>
<p><b>Kapan dipakai:</b> data sedikit atau <b>hampir urut</b>. Pada data yang sudah urut, insertion sort hanya butuh sekitar n perbandingan.</p>`),
      lab('insertion', [12, 11, 13, 5, 6], undefined, DESC),
      salah(`<ul><li><b>Urutan kondisi <code>a[j] &gt; key &amp;&amp; j &gt;= 0</code></b>. Saat j = -1, a[-1] dibaca dulu sebelum j dicek. Tulis <code>j &gt;= 0</code> lebih dulu, karena <code>&amp;&amp;</code> berhenti begitu bagian kiri false.</li>
<li><b>Menyisipkan di <code>a[j]</code></b>. Setelah perulangan, j menunjuk angka yang <b>tidak</b> lebih besar dari key, jadi key masuk ke <code>a[j + 1]</code>.</li>
<li><b>Tidak menyimpan key</b> dan memakai a[i] langsung. Setelah digeser, a[i] sudah tertimpa.</li></ul>`)
    ], [
      { q: 'Data: 2, 4, 6, 3. Saat i = 3 (key = 3), berapa angka yang digeser ke kanan?', opts: ['0', '1', '2', '3'], ans: 2, exp: '6 > 3 digeser, 4 > 3 digeser, 2 > 3 tidak. Jadi 2 angka digeser dan 3 masuk ke a[1].' },
      { q: 'Pada data yang sudah urut, insertion sort termasuk…', opts: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'], ans: 1, exp: 'Setiap key hanya dibandingkan sekali dengan tetangga kirinya, tidak ada yang digeser.' },
      { q: 'Setelah perulangan while selesai, key disimpan di…', opts: ['a[j]', 'a[j + 1]', 'a[i]', 'a[i - 1]'], ans: 1, exp: 'j berhenti di angka yang tidak lebih besar dari key (atau -1), jadi celahnya ada di j + 1.' }
    ]),
    L(6, 'merge-sort', 'Pengurutan', 'Merge Sort', 'Bagi dua, urutkan, gabungkan', [
      A('Apa itu merge sort?', `<p><b>Merge sort</b> memakai strategi <b>bagi dan taklukkan</b> (<i>divide and conquer</i>):</p>
<ol><li><b>Bagi</b> data menjadi dua bagian sama besar.</li><li><b>Urutkan</b> tiap bagian dengan merge sort juga (fungsi memanggil dirinya sendiri, disebut <b>rekursi</b>). Pembagian berhenti saat bagian tinggal 1 data, karena 1 data pasti urut.</li><li><b>Gabungkan</b> dua bagian yang sudah urut: bandingkan data paling depan kedua bagian, ambil yang lebih kecil ke array bantu <code>tmp</code>, ulangi.</li></ol>
<p><b>Kapan dipakai:</b> data besar, dan saat urutan asli data yang nilainya sama harus tetap terjaga (merge sort bersifat <b>stabil</b>). Kekurangannya, butuh memori tambahan untuk <code>tmp</code>.</p>`),
      lab('merge', [38, 27, 43, 3, 9, 82], undefined, DESC),
      tbl('Pengurutan cepat vs lambat', ['Algoritma', 'Langkah', '10.000 data'], [
        ['Bubble, selection, insertion', 'O(n²)', 'sekitar 50.000.000'],
        ['Merge sort', 'O(n log n)', 'sekitar 130.000']
      ]),
      salah(`<ul><li><b>Lupa kondisi berhenti <code>if (l &gt;= r) return;</code></b>. Tanpa itu fungsi memanggil dirinya terus-menerus sampai program berhenti dengan error (stack overflow).</li>
<li><b>Lupa menyalin sisa</b> (dua <code>while</code> setelah perulangan utama). Saat satu bagian habis, sisa bagian lain belum masuk tmp.</li>
<li><b>Membagi menjadi <code>[l..m-1]</code> dan <code>[m..r]</code></b> padahal m dihitung dengan <code>(l + r) / 2</code>. Untuk dua data (l = 0, r = 1), m = 0 sehingga bagian kiri kosong. Pakai <code>[l..m]</code> dan <code>[m+1..r]</code>.</li></ul>`)
    ], [
      { q: 'Menggabungkan [3, 8] dan [5, 6]. Angka yang masuk tmp kedua adalah…', opts: ['3', '5', '6', '8'], ans: 1, exp: 'Bandingkan 3 dan 5 → ambil 3. Bandingkan 8 dan 5 → ambil 5.' },
      { q: 'Kapan merge sort berhenti membagi data?', opts: ['Saat data sudah urut', 'Saat bagian tinggal 1 data', 'Setelah n putaran', 'Saat menemukan nilai terkecil'], ans: 1, exp: 'Kondisi l >= r berarti bagian berisi 0 atau 1 data, dan itu pasti sudah urut.' },
      { q: 'Notasi waktu merge sort adalah…', opts: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'], ans: 2, exp: 'Ada sekitar log₂ n tingkat pembagian, dan tiap tingkat penggabungan memproses n data.' }
    ]),
    L(7, 'quick-sort', 'Pengurutan', 'Quick Sort', 'Pilih pivot, pisahkan kecil dan besar', [
      A('Apa itu quick sort?', `<p><b>Quick sort</b> juga memakai <b>bagi dan taklukkan</b>, tetapi membaginya dengan cara <b>partisi</b>:</p>
<ol><li>Pilih satu data sebagai <b>pivot</b>. Di sini pivot = data paling kanan (<code>a[high]</code>).</li><li>Pindahkan semua data yang lebih kecil dari pivot ke kiri. <code>i</code> menandai ujung kelompok "lebih kecil", <code>j</code> memeriksa data satu per satu.</li><li>Taruh pivot tepat setelah kelompok kiri. Pivot sekarang sudah di <b>posisi akhirnya</b>.</li><li>Ulangi pada bagian kiri dan kanan pivot (rekursi).</li></ol>
<p><code>swap(a, b)</code> adalah fungsi bawaan C++ untuk menukar dua nilai (dari <code>&lt;algorithm&gt;</code> atau <code>&lt;utility&gt;</code>).</p>
<p><b>Kapan dipakai:</b> pengurutan umum yang cepat dan tidak butuh array tambahan. Banyak fungsi sort di bahasa pemrograman berbasis quick sort.</p>`),
      lab('quick', [10, 80, 30, 90, 40, 50, 70], undefined, DESC),
      tbl('Merge sort vs quick sort', ['', 'Merge sort', 'Quick sort'], [
        ['Cara membagi', 'Selalu di tengah', 'Di posisi pivot'],
        ['Kerja berat di', 'Saat menggabungkan', 'Saat partisi'],
        ['Rata-rata', 'O(n log n)', 'O(n log n)'],
        ['Terburuk', 'O(n log n)', 'O(n²), misalnya data sudah urut dan pivot = data terakhir'],
        ['Memori tambahan', 'Butuh array tmp', 'Tidak perlu array tambahan']
      ]),
      salah(`<ul><li><b>Perulangan j sampai <code>j &lt;= high</code></b>. a[high] adalah pivot itu sendiri; perulangan harus berhenti di <code>j &lt; high</code>.</li>
<li><b>Rekursi memakai <code>p</code> lagi</b>: <code>quickSort(a, low, p)</code>. Pivot di p sudah di tempatnya, jadi bagian berikutnya <code>[low..p-1]</code> dan <code>[p+1..high]</code>. Kalau p ikut, rekursi bisa tidak berhenti.</li>
<li><b>Mengira quick sort selalu cepat.</b> Pada data yang sudah urut dengan pivot di ujung, setiap partisi hanya memisahkan satu data dan waktunya menjadi O(n²).</li></ul>`)
    ], [
      { q: 'Partisi data 7, 2, 9, 4 dengan pivot = data terakhir (4). Di indeks berapa pivot berakhir?', opts: ['0', '1', '2', '3'], ans: 1, exp: 'Hanya 2 yang lebih kecil dari 4, jadi kelompok kiri berisi 1 data dan pivot masuk ke indeks 1.' },
      { q: 'Setelah partisi selesai, yang pasti benar tentang pivot adalah…', opts: ['Pivot berada di indeks 0', 'Pivot sudah di posisi akhirnya', 'Pivot adalah nilai terkecil', 'Pivot berada di tengah array'], ans: 1, exp: 'Semua di kiri lebih kecil dan semua di kanan tidak lebih kecil, jadi pivot tidak akan berpindah lagi.' },
      { q: 'Kapan quick sort (pivot = data terakhir) berjalan paling lambat?', opts: ['Data acak', 'Data sudah urut', 'Data berisi 2 angka', 'Data semuanya berbeda'], ans: 1, exp: 'Pivot selalu yang terbesar, jadi setiap partisi hanya memisahkan satu data dan totalnya O(n²).' }
    ]),

    L(0, 'urut-struct', 'Pengurutan', 'Mengurutkan Array of Struct', 'Urutkan data mahasiswa berdasarkan nilai', [
      A('Array of struct', `<p><b>Struct</b> menggabungkan beberapa data yang berbeda tipe menjadi satu, misalnya nama (string) dan nilai (int) milik satu mahasiswa. Dasarnya ada di <a href="#/c/algoritma-pemrograman/m/p10">Algoritma P10</a>.</p>
<p><b>Array of struct</b> adalah array yang setiap elemennya satu struct: <code>Mahasiswa m[5];</code> berisi lima mahasiswa, dan <code>m[2].nilai</code> adalah nilai mahasiswa ketiga. Bentuk ini seperti tabel: satu elemen = satu baris, satu field = satu kolom.</p>
<p><b>Mengurutkannya</b> memakai algoritma yang sama dengan array angka (bubble, selection, insertion). Ada dua perbedaan:</p>
<ul><li>Yang <b>dibandingkan</b> hanya satu field, disebut <b>kunci pengurutan</b>: <code>m[j].nilai &lt; m[j + 1].nilai</code>.</li>
<li>Yang <b>ditukar</b> seluruh struct, memakai variabel sementara bertipe struct: <code>Mahasiswa tmp = m[j];</code>. Dengan begitu nama tetap bersama nilainya.</li></ul>
<p>Bentuk soal seperti ini sering muncul di ujian praktik: "urutkan data mahasiswa dari nilai tertinggi lalu tampilkan peringkatnya".</p>`),
      lab('structsort', [72, 90, 65, 88, 79], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Setiap baris adalah satu struct Mahasiswa. Saat ditukar, nama dan nilai pindah bersama. Isi nilaimu sendiri di bawah (nama dipasang berurutan).'),
      tbl('Mengganti arah atau kunci pengurutan', ['Ingin urut…', 'Kondisi tukar'], [
        ['Nilai terbesar dulu (peringkat)', '<code>m[j].nilai &lt; m[j + 1].nilai</code>'],
        ['Nilai terkecil dulu', '<code>m[j].nilai &gt; m[j + 1].nilai</code>'],
        ['Nama urut abjad A–Z', '<code>m[j].nama &gt; m[j + 1].nama</code> (string bisa dibandingkan langsung)'],
        ['Nilai terbesar dulu, kalau sama urut nama', '<code>m[j].nilai &lt; m[j + 1].nilai || (m[j].nilai == m[j + 1].nilai &amp;&amp; m[j].nama &gt; m[j + 1].nama)</code>']
      ], 'Variasi'),
      salah(`<ul><li><b>Hanya menukar nilainya.</b> <code>int tmp = m[j].nilai; m[j].nilai = m[j + 1].nilai; …</code> membuat nilai pindah tetapi nama tertinggal. Tukar seluruh struct dengan <code>Mahasiswa tmp</code>.</li>
<li><b>Membandingkan struct secara langsung.</b> <code>if (m[j] &lt; m[j + 1])</code> tidak bisa dikompilasi, karena C++ tidak tahu field mana yang dibandingkan. Sebutkan field-nya: <code>m[j].nilai</code>.</li>
<li><b>Tanda pembanding terbalik.</b> <code>&lt;</code> menghasilkan urutan dari terbesar, <code>&gt;</code> dari terkecil. Cek dengan dua data dulu sebelum menjalankan semuanya.</li>
<li><b>Lupa titik koma setelah kurung tutup struct.</b> <code>struct Mahasiswa { … };</code> wajib diakhiri <code>;</code>.</li></ul>`)
    ], [
      { q: 'Kenapa variabel sementara saat menukar dibuat bertipe Mahasiswa, bukan int?', opts: ['Supaya lebih cepat', 'Supaya nama dan nilai pindah bersama', 'Karena int tidak bisa ditukar', 'Supaya hemat memori'], ans: 1, exp: 'Yang ditukar seluruh struct. Kalau hanya nilainya yang ditukar, nama tertinggal di tempat lama.' },
      { q: 'Untuk mengurutkan dari nilai terkecil dengan bubble sort, kondisi tukarnya adalah…', opts: ['m[j].nilai < m[j + 1].nilai', 'm[j].nilai > m[j + 1].nilai', 'm[j] > m[j + 1]', 'm[j].nama > m[j + 1].nama'], ans: 1, exp: 'Tukar kalau yang di depan lebih besar, sehingga yang besar bergeser ke belakang.' },
      { q: 'Mahasiswa m[3]; Bagaimana menulis nilai mahasiswa kedua?', opts: ['m.nilai[1]', 'm[2].nilai', 'm[1].nilai', 'nilai.m[1]'], ans: 2, exp: 'Indeks dimulai dari 0, jadi mahasiswa kedua adalah m[1], dan field-nya diakses dengan titik.' }
    ]),

    L(0, 'balapan-sorting', 'Pengurutan', 'Balapan Sorting', 'Dua algoritma, data yang sama: siapa yang langkahnya paling sedikit?', [
      A('Aturan balapan', `<p>Dua algoritma pengurutan menerima data yang <b>sama persis</b> dan maju satu langkah bersamaan. Yang selesai dengan langkah lebih sedikit menang.</p>
<p>Yang dihitung sebagai <b>satu langkah</b>:</p>
<ul><li><b>Satu perbandingan</b> antara dua angka, misalnya <code>a[j] &gt; a[j + 1]</code>.</li>
<li><b>Satu salinan</b> angka, misalnya <code>key = a[i]</code>. Menukar dua angka butuh <b>tiga salinan</b> karena lewat variabel <code>tmp</code>.</li></ul>
<p>Langkah bukan detik. Di komputer sungguhan, waktu juga dipengaruhi memori dan compiler. Menghitung langkah berguna untuk melihat <b>mengapa</b> sebuah algoritma lebih hemat pada data tertentu.</p>
<p>Belum mengenal salah satunya? Buka dulu <a href="#/c/struktur-data-algoritma/m/bubble-sort">Bubble Sort</a>, <a href="#/c/struktur-data-algoritma/m/selection-sort">Selection Sort</a>, <a href="#/c/struktur-data-algoritma/m/insertion-sort">Insertion Sort</a>, <a href="#/c/struktur-data-algoritma/m/merge-sort">Merge Sort</a>, atau <a href="#/c/struktur-data-algoritma/m/quick-sort">Quick Sort</a>. Kode di balapan ini sama dengan kode di pelajaran tersebut, jadi quick sort memakai angka paling kanan sebagai pivot.</p>`),
      { type: 'balapan', label: 'Balapan', title: 'Siapa yang selesai lebih dulu?', desc: 'Pilih keadaan data dan dua algoritma, tebak pemenangnya, lalu lihat jalannya. Setelah selesai, geser penggesernya untuk melihat langkah mana pun.', a: 'bubble', b: 'insertion' },
      { type: 'reveal', label: 'Percobaan', title: 'Coba di Balapan, Lalu Cocokkan', desc: 'Atur balapannya seperti di bawah, tebak dulu, baru buka jawabannya.', items: [
        { prompt: 'Bubble vs selection, data <b>sudah urut</b>', answer: 'Seri', reason: 'Keduanya tetap memeriksa n(n − 1) / 2 pasangan dan tidak menukar apa pun.' },
        { prompt: 'Insertion vs quick, data <b>hampir urut</b>, n = 32', answer: 'Insertion', reason: 'Insertion hanya menggeser sedikit angka. Quick sort dengan pivot di ujung kanan membelah data dengan sangat timpang.' },
        { prompt: 'Selection vs merge, data <b>terbalik</b>, n = 8 lalu n = 32', answer: 'n = 8: selection. n = 32: merge', reason: 'Pada data sedikit, salinan merge sort ke array bantu lebih mahal daripada perbandingan yang dihemat. Pada data yang lebih banyak, n(n − 1) / 2 tumbuh jauh lebih cepat daripada n log n.' },
        { prompt: 'Merge sort pada data <b>acak</b> lalu <b>sudah urut</b>, n = 32', answer: 'Salinannya sama, 320', reason: 'Merge sort selalu membelah di tengah dan menyalin semua angka di setiap tingkat, apa pun isi datanya. Hanya banyak perbandingannya yang berubah.' }
      ] },
      tbl('Yang menentukan pemenangnya', ['Algoritma', 'Hemat saat', 'Boros saat'], [
        ['Bubble sort', 'hampir tidak pernah; seri dengan selection sort kalau data sudah urut', 'data terbalik: setiap pasangan ditukar, 3 salinan per pertukaran'],
        ['Selection sort', 'menyalin itu mahal: paling banyak n − 1 pertukaran', 'data sudah urut: perbandingannya tetap n(n − 1) / 2'],
        ['Insertion sort', 'data sudah atau hampir urut', 'data terbalik dan banyak'],
        ['Merge sort', 'data banyak, apa pun keadaannya', 'data sedikit, atau sudah urut: tetap menyalin semuanya'],
        ['Quick sort (pivot kanan)', 'data banyak dan acak', 'data sudah urut atau hampir urut']
      ]),
      salah(`<ul><li><b>Menyimpulkan dari satu balapan.</b> Hasil pada data acak bisa terbalik pada data yang hampir urut. Coba kelima keadaan data sebelum memilih.</li>
<li><b>Hanya menghitung perbandingan.</b> Bubble dan selection sort sama-sama n(n − 1) / 2 perbandingan, tetapi salinannya jauh berbeda.</li>
<li><b>Menganggap O(n log n) selalu lebih cepat.</b> Big-O menjelaskan pertumbuhan saat n membesar. Untuk n = 8, algoritma O(n²) sering menang. Ringkasannya ada di <a href="#/c/struktur-data-algoritma/m/memilih-algoritma">Memilih Algoritma</a>.</li></ul>`)
    ], [
      { q: 'Data berisi 32 angka dan hampir urut. Algoritma mana yang langkahnya paling sedikit?', opts: ['Bubble sort', 'Insertion sort', 'Merge sort', 'Quick sort dengan pivot di ujung kanan'], ans: 1, exp: 'Hampir setiap angka di insertion sort berhenti di perbandingan pertama, jadi langkahnya hanya sebanding dengan n.' },
      { q: 'Mengapa satu pertukaran dihitung tiga langkah?', opts: ['Karena ada tiga angka yang dibandingkan', 'Karena ada tiga salinan: ke tmp, ke tempat pertama, lalu dari tmp ke tempat kedua', 'Karena loop-nya tiga tingkat', 'Karena array dibaca tiga kali'], ans: 1, exp: 'tmp = a; a = b; b = tmp; adalah tiga kali menyalin angka.' },
      { q: 'Bubble sort dan selection sort sama-sama melakukan n(n − 1) / 2 perbandingan. Mengapa selection sort biasanya menang?', opts: ['Loop-nya lebih pendek', 'Datanya dibelah dua', 'Pertukarannya paling banyak satu per putaran', 'Berhenti lebih awal kalau data sudah urut'], ans: 2, exp: 'Selection sort menukar paling banyak n − 1 kali. Bubble sort bisa menukar di hampir setiap perbandingan.' },
      { q: 'Quick sort dengan pivot di ujung kanan paling boros pada data yang…', opts: ['Acak', 'Sudah urut', 'Angkanya kecil-kecil', 'Jumlahnya ganjil'], ans: 1, exp: 'Pivotnya selalu angka terbesar, jadi setiap partisi hanya menyisihkan satu angka dan perbandingannya menjadi n(n − 1) / 2.' }
    ]),

    // ======================= STRUKTUR LINEAR =======================
    L(8, 'stack', 'Struktur linear', 'Stack (Tumpukan)', 'Masuk dan keluar lewat atas', [
      A('Apa itu stack?', `<p><b>Stack</b> (tumpukan) adalah kumpulan data yang hanya bisa ditambah dan diambil dari <b>satu ujung</b>, yaitu bagian atas. Data yang masuk paling akhir selalu keluar paling dulu. Sifat ini disebut <b>LIFO</b> (<i>Last In, First Out</i>), seperti tumpukan piring: piring yang terakhir ditaruh adalah yang pertama diambil.</p>
<ul><li><b>push(x)</b>: menaruh x di atas tumpukan.</li>
<li><b>pop()</b>: mengambil data paling atas dan mengembalikannya.</li>
<li><b>top</b>: indeks data paling atas. <code>top = -1</code> artinya stack kosong, <code>top = MAX - 1</code> artinya penuh.</li></ul>
<p>Di C++ yang paling sederhana, stack dibuat dari <b>array</b> ditambah satu variabel <code>top</code>. Sebelum push harus dicek penuh atau tidak (kalau penuh disebut <i>overflow</i>), dan sebelum pop harus dicek kosong atau tidak (<i>underflow</i>).</p>
<p><b>Kapan dipakai:</b> saat urutan yang dibutuhkan adalah kebalikan urutan masuk. Contohnya tombol Undo, tombol Back di browser, membalik kata, mengecek pasangan kurung <code>( )</code>, dan cara komputer menyimpan pemanggilan fungsi.</p>`),
      lab('stack', [5, 3, 'pop', 8, 1, 'pop', 'pop'], undefined, DESC_OPS),
      tbl('Operasi stack berbasis array', ['Operasi', 'Yang dilakukan', 'Cek dulu', 'Langkah'], [
        ['push(x)', 'top naik 1, lalu st[top] = x', 'top == MAX - 1 (penuh)', 'O(1)'],
        ['pop()', 'ambil st[top], lalu top turun 1', 'top == -1 (kosong)', 'O(1)'],
        ['lihat atas (peek)', 'baca st[top] tanpa mengubah top', 'top == -1 (kosong)', 'O(1)'],
        ['cek kosong', 'top == -1', '–', 'O(1)']
      ], 'Ringkasan'),
      salah(`<ul><li><b>Urutan <code>top++</code> dan <code>st[top] = x</code> terbalik.</b> Kalau ditulis <code>st[top] = x; top++;</code> dengan top awal -1, data pertama ditulis ke st[-1] yang di luar array. Untuk versi top = -1, naikkan top dulu baru isi.</li>
<li><b>Lupa mengecek penuh atau kosong.</b> push pada stack penuh menulis ke luar array, dan pop pada stack kosong membaca st[-1]. Keduanya tidak selalu langsung error, tapi hasilnya ngawur.</li>
<li><b>Mengira pop menghapus isi array.</b> pop cukup menurunkan top. Nilai lama masih tersimpan, tapi dianggap kosong dan akan ditimpa push berikutnya.</li></ul>`)
    ], [
      { q: 'Urutan operasi: push(4), push(7), push(2), pop(), push(9), pop(). Angka berapa yang keluar pada pop() kedua?', opts: ['4', '7', '2', '9'], ans: 3, exp: 'Setelah pop() pertama, 2 keluar dan isi stack 4, 7. push(9) menaruh 9 di atas, jadi pop() kedua mengeluarkan 9.' },
      { q: 'Stack dibuat dengan array berukuran MAX = 5 dan top awal -1. Kondisi stack penuh adalah…', opts: ['top == 5', 'top == 4', 'top == -1', 'top == 0'], ans: 1, exp: 'Indeks array 0 sampai 4. Stack penuh saat top sudah di indeks terakhir, yaitu MAX - 1 = 4.' },
      { q: 'Sifat stack yang benar adalah…', opts: ['FIFO: yang pertama masuk, pertama keluar', 'LIFO: yang terakhir masuk, pertama keluar', 'Data diambil dari tengah', 'Data selalu urut naik'], ans: 1, exp: 'Stack hanya punya satu ujung (atas) untuk masuk dan keluar, jadi yang terakhir masuk selalu keluar duluan.' }
    ]),
    L(0, 'aplikasi-stack', 'Struktur linear', 'Aplikasi Stack: Kurung dan Postfix', 'Dua soal klasik yang diselesaikan dengan stack', [
      A('Mengecek pasangan kurung', `<p>Sebuah teks disebut <b>seimbang</b> (balanced) kalau setiap kurung buka <code>( [ {</code> punya kurung tutup yang sejenis, dan kurung yang dibuka paling akhir ditutup paling dulu. <code>{[(a+b)*c]}</code> seimbang. <code>([)]</code> tidak, karena <code>[</code> ditutup sebelum <code>(</code> di dalamnya selesai.</p>
<p>Caranya dengan satu stack, membaca teks dari kiri:</p>
<ul><li>Kurung buka: <b>push</b> ke stack.</li>
<li>Kurung tutup: kalau stack <b>kosong</b>, berarti tidak seimbang (tutup kelebihan). Kalau tidak, <b>pop</b> dan cocokkan. Pasangan salah berarti tidak seimbang.</li>
<li>Karakter lain (huruf, angka, operator) dilewati.</li>
<li>Di akhir, stack harus <b>kosong</b>. Kalau masih ada isinya, ada kurung buka yang tidak pernah ditutup.</li></ul>
<p><b>Kapan dipakai:</b> compiler mengecek kurung di kode program, editor kode mewarnai pasangan kurung, dan validasi rumus di kalkulator atau spreadsheet.</p>`),
      lab('kurung', '{[(a+b)*c]}'.split(''), undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat kurung buka masuk stack dan kurung tutup mencari pasangannya di atas stack. Coba juga ([)], (() dan ()) di bawah untuk melihat tiga cara gagal.'),
      tbl('Tiga cara tidak seimbang', ['Contoh', 'Terdeteksi saat', 'Penyebab'], [
        ['<code>([)]</code>', 'membaca <code>)</code>', 'yang di-pop <code>[</code>, bukan <code>(</code>: kurung bersilang'],
        ['<code>())</code>', 'membaca <code>)</code> kedua', 'stack sudah kosong: kurung tutup kelebihan'],
        ['<code>(()</code>', 'teks habis', 'stack masih berisi <code>(</code>: kurung buka tidak ditutup'],
        ['<code>{[()]}</code>', '–', 'seimbang: stack kosong di akhir']
      ], 'Ringkasan'),
      A('Postfix: menghitung tanpa kurung', `<p>Cara biasa menulis rumus disebut <b>infix</b>: operator di antara angka, misalnya <code>(5 + 3) * 2</code>. Supaya benar, kita perlu kurung dan aturan "kali dan bagi dulu". Pada <b>postfix</b> (notasi polandia terbalik), operator ditulis <b>sesudah</b> kedua angkanya: <code>5 3 + 2 *</code>. Tidak perlu kurung sama sekali.</p>
<p>Menghitung postfix dengan stack:</p>
<ul><li>Angka: <b>push</b>.</li>
<li>Operator: <b>pop dua kali</b>. Yang keluar pertama adalah <code>b</code> (angka kanan), yang kedua <code>a</code> (angka kiri). Hitung <code>a operator b</code>, lalu push hasilnya.</li>
<li>Setelah token habis, isi stack tinggal satu angka: itulah hasilnya.</li></ul>
<p>Ada juga <b>prefix</b>: operator ditulis sebelum angkanya, misalnya <code>* + 5 3 2</code>.</p>`),
      lab('postfix', [5, 3, '+', 2, '*'], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Perhatikan urutan pop: yang keluar pertama menjadi b (kanan). Coba 9 4 - dan 8 2 / untuk melihat urutan yang berpengaruh, atau 2 3 4 * + untuk melihat stack menampung tiga angka.'),
      tbl('Mengubah infix ke postfix', ['Infix', 'Langkah berpikir', 'Postfix'], [
        ['<code>A + B</code>', 'operator dipindah ke belakang kedua operan', '<code>A B +</code>'],
        ['<code>A + B * C</code>', 'B * C dikerjakan dulu: <code>B C *</code>, lalu ditambah A', '<code>A B C * +</code>'],
        ['<code>(A + B) * C</code>', 'kurung dulu: <code>A B +</code>, lalu dikali C', '<code>A B + C *</code>'],
        ['<code>A - B - C</code>', 'kiri ke kanan: <code>A B -</code>, lalu dikurangi C', '<code>A B - C -</code>'],
        ['<code>A * (B + C) / D</code>', '<code>B C +</code>, dikali A, lalu dibagi D', '<code>A B C + * D /</code>']
      ], 'Infix ke postfix'),
      salah(`<ul><li><b>Membalik a dan b saat pop.</b> Untuk <code>9 4 -</code>, pop pertama adalah 4 (b) dan kedua 9 (a), jadi hasilnya 9 - 4 = 5. Kalau terbalik, hasilnya -5. Untuk + dan * tidak terasa, tapi untuk - dan / hasilnya salah.</li>
<li><b>Lupa mengecek stack kosong sebelum pop</b> saat mengecek kurung. Teks <code>)(</code> membuat pop dilakukan pada stack kosong.</li>
<li><b>Mengira seimbang cukup dengan menghitung jumlah buka dan tutup.</b> <code>([)]</code> punya jumlah yang sama tapi tetap tidak seimbang, karena urutannya bersilang. Yang menentukan adalah urutan, dan itu sebabnya butuh stack.</li>
<li><b>Mengubah infix ke postfix tanpa memperhatikan urutan operator.</b> <code>A + B * C</code> bukan <code>A B + C *</code>, karena perkalian dikerjakan lebih dulu.</li></ul>`)
    ], [
      { q: 'Teks mana yang seimbang?', opts: ['([)]', '{[()]}', '(()', '())'], ans: 1, exp: 'Setiap kurung tutup bertemu kurung buka sejenis yang paling akhir dibuka, dan stack kosong di akhir.' },
      { q: 'Saat memeriksa "(()", di mana kesalahannya terdeteksi?', opts: ['Di karakter pertama', 'Di karakter kedua', 'Di karakter ketiga', 'Setelah teks habis, stack masih berisi ('], ans: 3, exp: 'Semua kurung tutup menemukan pasangannya, tapi satu ( tidak pernah ditutup. Itu baru ketahuan karena stack tidak kosong di akhir.' },
      { q: 'Hasil postfix 6 2 / 3 + adalah…', opts: ['5', '6', '1', '9'], ans: 1, exp: '6 / 2 = 3, lalu 3 + 3 = 6.' },
      { q: 'Bentuk postfix dari A + B * C adalah…', opts: ['A B + C *', 'A B C * +', '+ A * B C', 'A B C + *'], ans: 1, exp: 'B * C dikerjakan dulu (B C *), lalu hasilnya ditambah A, jadi A B C * +. Pilihan + A * B C adalah bentuk prefix.' },
      { q: 'Postfix 8 5 - dihitung dengan stack. Nilai b (pop pertama) dan hasilnya adalah…', opts: ['b = 8, hasil -3', 'b = 5, hasil 3', 'b = 5, hasil -3', 'b = 8, hasil 3'], ans: 1, exp: 'Pop pertama mengambil angka paling atas, 5, sebagai b. Lalu a = 8, dan a - b = 3.' }
    ]),
    L(9, 'queue', 'Struktur linear', 'Queue (Antrian)', 'Masuk di belakang, keluar di depan', [
      A('Apa itu queue?', `<p><b>Queue</b> (antrian) adalah kumpulan data yang ditambah di <b>belakang</b> dan diambil dari <b>depan</b>. Data yang masuk paling dulu keluar paling dulu. Sifat ini disebut <b>FIFO</b> (<i>First In, First Out</i>), seperti antrean di kasir.</p>
<ul><li><b>enqueue(x)</b>: menaruh x di belakang antrian.</li>
<li><b>dequeue()</b>: mengambil data paling depan.</li>
<li><b>front</b> = indeks data paling depan, <b>rear</b> = indeks data paling belakang, <b>jumlah</b> = banyak data di antrian.</li></ul>
<p>Kalau front dan rear hanya bisa maju, tempat di depan yang sudah ditinggalkan tidak terpakai lagi, sehingga antrian bisa "penuh" padahal masih ada tempat kosong. Karena itu dipakai <b>antrian melingkar</b> (<i>circular queue</i>): setelah indeks terakhir, front dan rear kembali ke 0 dengan rumus <code>(indeks + 1) % MAX</code>.</p>
<p><b>Kapan dipakai:</b> saat data harus dilayani sesuai urutan datang. Contohnya antrean cetak printer, antrean pesan di server, dan buffer data keyboard.</p>`),
      lab('queue', [4, 9, 2, 'deq', 7, 'deq', 6, 5, 8], undefined, DESC_OPS),
      tbl('Stack dan queue', ['', 'Stack', 'Queue'], [
        ['Sifat', 'LIFO (terakhir masuk, pertama keluar)', 'FIFO (pertama masuk, pertama keluar)'],
        ['Masuk lewat', 'atas (top)', 'belakang (rear)'],
        ['Keluar lewat', 'atas (top)', 'depan (front)'],
        ['Nama operasi', 'push, pop', 'enqueue, dequeue'],
        ['Contoh', 'Undo, Back di browser', 'Antrean printer, antrean pelanggan']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Mengecek penuh dengan <code>rear == MAX - 1</code></b> pada antrian melingkar. rear bisa saja di indeks terakhir padahal depan masih kosong. Yang paling aman adalah mencatat <code>jumlah</code> lalu cek <code>jumlah == MAX</code>.</li>
<li><b>Lupa <code>% MAX</code></b> saat menaikkan front atau rear. Tanpa itu indeks terus bertambah sampai keluar dari array.</li>
<li><b>Mengambil dari belakang.</b> dequeue mengambil <code>q[front]</code>, bukan <code>q[rear]</code>. Kalau diambil dari belakang, yang terjadi adalah stack.</li></ul>`)
    ], [
      { q: 'Urutan operasi: enqueue(3), enqueue(8), enqueue(5), dequeue(), enqueue(1). Isi antrian dari depan sekarang adalah…', opts: ['3, 8, 5, 1', '8, 5, 1', '3, 8, 1', '1, 5, 8'], ans: 1, exp: 'dequeue() mengeluarkan 3 yang paling depan. Sisa 8, 5, lalu 1 masuk di belakang.' },
      { q: 'MAX = 5 dan rear = 4. Pada antrian melingkar, enqueue berikutnya menaruh data di indeks…', opts: ['5', '4', '0', '1'], ans: 2, exp: 'rear = (4 + 1) % 5 = 0. Indeks kembali ke awal array.' },
      { q: 'Contoh yang paling cocok memakai queue adalah…', opts: ['Tombol Undo', 'Antrean dokumen yang akan dicetak printer', 'Membalik urutan huruf', 'Riwayat tombol Back'], ans: 1, exp: 'Dokumen dicetak sesuai urutan dikirim (FIFO). Tiga pilihan lain membutuhkan urutan terbalik, jadi memakai stack.' }
    ]),
    L(10, 'linked-list', 'Struktur linear', 'Linked List', 'Node yang saling menunjuk', [
      A('Apa itu linked list?', `<p><b>Linked list</b> menyimpan data dalam <b>node</b> yang terpisah-pisah di memori. Tiap node berisi dua bagian:</p>
<ul><li><code>data</code>: nilai yang disimpan.</li>
<li><code>next</code>: <b>pointer</b> (alamat) ke node berikutnya. Node terakhir punya <code>next = NULL</code>, artinya tidak menunjuk ke mana pun.</li></ul>
<p>Variabel <code>head</code> menunjuk node pertama. Untuk sampai ke node ke-5, kita harus berjalan dari head mengikuti next satu per satu, karena linked list <b>tidak punya indeks</b> seperti array.</p>
<p>Di C++, node dibuat dengan <code>struct</code> dan <code>new</code>, lalu dibuang dengan <code>delete</code>. Tanda <code>-&gt;</code> dipakai untuk membaca isi node lewat pointer: <code>p-&gt;data</code> berarti "data milik node yang ditunjuk p".</p>
<p><b>Kapan dipakai:</b> saat data sering disisipkan atau dihapus, dan banyaknya data tidak bisa diperkirakan. Menghapus cukup mengubah satu next, tanpa menggeser data lain seperti di array.</p>`),
      lab('linked', [12, 7, 25, 3], 25, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat penunjuk p berjalan dari head, dan next yang berubah saat node disambung atau dilepas. Isi angkamu sendiri dan angka yang mau dihapus di bawah.'),
      tbl('Array dan linked list', ['', 'Array', 'Linked list'], [
        ['Ambil data ke-i', 'langsung a[i], O(1)', 'jalan dari head, O(n)'],
        ['Sisip / hapus di depan', 'geser semua data, O(n)', 'ubah head, O(1)'],
        ['Tambah di belakang', 'O(1) jika masih ada tempat', 'O(n) jika harus mencari ekor, O(1) jika menyimpan pointer ekor'],
        ['Ukuran', 'tetap sejak dibuat', 'bisa bertambah selama memori ada'],
        ['Memori tambahan', 'tidak ada', 'satu pointer next per node']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Memakai <code>p-&gt;next</code> saat p sudah NULL.</b> Program bisa berhenti mendadak (segmentation fault). Selalu cek <code>p != NULL</code> atau <code>p-&gt;next != NULL</code> sebelum membaca isi node.</li>
<li><b>Memindahkan head untuk menelusuri.</b> Kalau ditulis <code>head = head-&gt;next</code> di perulangan, node di depan hilang dari list. Pakai penunjuk bantu <code>p = head</code>.</li>
<li><b>Langsung <code>delete</code> sebelum menyambung.</b> Kalau node dibuang dulu, next-nya ikut hilang dan sisa list terputus. Sambungkan <code>p-&gt;next = h-&gt;next</code> dulu, baru <code>delete h</code>.</li></ul>`)
    ], [
      { q: 'Isi node terakhir pada linked list selalu punya next bernilai…', opts: ['0', 'head', 'NULL', 'alamat node pertama'], ans: 2, exp: 'NULL menandai tidak ada node berikutnya, sehingga perulangan penelusuran tahu kapan harus berhenti.' },
      { q: 'List: 4 → 9 → 6 → NULL, p menunjuk node 4. Untuk menghapus 9, perintah yang benar adalah…', opts: ['p->next = p->next->next', 'p = p->next', 'head = head->next', 'p->next = NULL'], ans: 0, exp: 'next milik 4 diarahkan melompati 9, langsung ke 6. Setelah itu node 9 bisa dibuang dengan delete.' },
      { q: 'Kelebihan linked list dibanding array adalah…', opts: ['Bisa mengambil data ke-i secara langsung', 'Menyisipkan dan menghapus tanpa menggeser data lain', 'Tidak butuh memori tambahan', 'Data otomatis urut'], ans: 1, exp: 'Cukup mengubah pointer next. Gantinya, mengambil data ke-i harus berjalan dari head.' }
    ]),

    // ======================= BERCABANG =======================
    L(0, 'binary-search-tree', 'Bercabang', 'Binary Search Tree', 'Kiri lebih kecil, kanan lebih besar', [
      A('Apa itu binary search tree?', `<p><b>Pohon</b> (tree) adalah struktur data bercabang: ada satu node paling atas bernama <b>akar</b> (root), dan setiap node bisa punya <b>anak</b>. Node tanpa anak disebut <b>daun</b> (leaf). Pada <b>binary tree</b>, setiap node punya paling banyak dua anak: kiri dan kanan.</p>
<p><b>Binary search tree (BST)</b> menambahkan satu aturan: semua isi di <b>subpohon kiri lebih kecil</b> dari node itu, dan semua isi di <b>subpohon kanan lebih besar atau sama</b>. Aturan ini membuat pencarian cepat: di setiap node cukup memilih kiri atau kanan, sehingga separuh pohon bisa diabaikan.</p>
<ul><li><b>Sisip:</b> mulai dari akar, bandingkan, turun ke kiri atau kanan sampai menemukan tempat kosong (NULL).</li>
<li><b>Cari:</b> jalur yang sama dengan sisip. Berhenti saat ketemu, atau saat sampai di NULL (tidak ada).</li>
<li><b>Inorder</b> (kiri, node, kanan) selalu menghasilkan data yang urut.</li></ul>
<p><b>Kapan dipakai:</b> data yang sering ditambah dan dicari sekaligus, misalnya kamus atau indeks. Kalau pohonnya seimbang, sisip dan cari O(log n).</p>`),
      lab('bst', [50, 30, 70, 20, 40, 60, 80], 60, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Tebak arah tiap angka di setiap node, lalu lihat pencarian yang hanya menyusuri satu jalur. Coba juga data yang sudah urut (misalnya 10, 20, 30, 40) untuk melihat pohon miring.'),
      tbl('Istilah pohon', ['Istilah', 'Artinya'], [
        ['Akar (root)', 'node paling atas, tidak punya induk'],
        ['Anak / induk', 'node di bawah / di atas sebuah node yang terhubung langsung'],
        ['Daun (leaf)', 'node tanpa anak'],
        ['Tinggi', 'banyak tingkat dari akar sampai daun terjauh'],
        ['Subpohon', 'sebuah node beserta seluruh keturunannya']
      ], 'Istilah'),
      salah(`<ul><li><b>Membandingkan hanya dengan induk langsung.</b> Aturan BST berlaku untuk seluruh subpohon: semua isi di kiri harus lebih kecil dari akar, bukan hanya dari induknya.</li>
<li><b>Lupa menyimpan hasil sisip rekursif.</b> Tulis <code>akar-&gt;kiri = sisip(akar-&gt;kiri, x)</code>. Kalau hanya <code>sisip(akar-&gt;kiri, x)</code>, node baru tidak pernah tersambung.</li>
<li><b>Mengira BST selalu O(log n).</b> Data yang disisipkan sudah urut membuat pohon miring seperti linked list, dan pencarian menjadi O(n).</li></ul>`)
    ], [
      { q: 'Angka 40, 20, 60, 10 disisipkan berurutan ke BST kosong. Di mana posisi 10?', opts: ['Anak kanan 40', 'Anak kiri 20', 'Anak kanan 20', 'Anak kiri 60'], ans: 1, exp: '10 < 40 ke kiri (20), 10 < 20 ke kiri. Anak kiri 20 masih kosong.' },
      { q: 'Penelusuran inorder pada BST menghasilkan data yang…', opts: ['Acak', 'Urut naik', 'Urut sesuai waktu disisipkan', 'Urut turun'], ans: 1, exp: 'Inorder mengunjungi kiri (lebih kecil), node, lalu kanan (lebih besar), jadi hasilnya urut naik.' },
      { q: 'Data 10, 20, 30, 40, 50 disisipkan berurutan. Bentuk pohonnya…', opts: ['Seimbang', 'Miring ke kanan seperti linked list', 'Miring ke kiri', 'Hanya akar'], ans: 1, exp: 'Setiap angka lebih besar dari sebelumnya, jadi selalu menjadi anak kanan. Pencarian menjadi O(n).' }
    ]),
    L(0, 'traversal-pohon', 'Bercabang', 'Traversal Pohon: Preorder, Inorder, Postorder', 'Tiga urutan mengunjungi semua node', [
      A('Apa itu traversal?', `<p><b>Traversal</b> berarti mengunjungi setiap node pohon tepat satu kali, misalnya untuk mencetak isinya. Pada binary tree ada tiga cara yang paling sering dipakai. Ketiganya ditulis rekursif dan sama-sama mengunjungi subpohon kiri sebelum kanan. Bedanya hanya <b>kapan node itu sendiri dicetak</b>:</p>
<ul><li><b>Preorder</b> (node, kiri, kanan): cetak dulu, baru turun ke anak-anaknya. Yang pertama dicetak selalu akar.</li>
<li><b>Inorder</b> (kiri, node, kanan): cetak setelah subpohon kiri selesai. Pada BST hasilnya <b>urut naik</b>.</li>
<li><b>Postorder</b> (kiri, kanan, node): cetak setelah kedua subpohon selesai. Akar selalu dicetak paling akhir.</li></ul>
<p>Cara cepat mengerjakan soal: tulis dulu urutannya untuk setiap subpohon kecil, lalu gabungkan. Untuk pohon dengan akar 50, kiri 30 (anak 20 dan 40), kanan 70 (anak 60 dan 80), preorder = 50, lalu preorder kiri (30 20 40), lalu preorder kanan (70 60 80).</p>
<p>Ada juga <b>level order</b>: dikunjungi per tingkat dari atas, kiri ke kanan. Caranya sama dengan BFS (memakai queue), lihat pelajaran <a href="#/c/struktur-data-algoritma/m/bfs">BFS</a>.</p>`),
      lab('traversal', [50, 30, 70, 20, 40, 60, 80], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Ketiga traversal dijalankan berurutan pada pohon yang sama. Pilih "Tebak dulu" untuk menebak angka yang dicetak berikutnya, atau isi angkamu sendiri di bawah.'),
      tbl('Bandingkan tiga traversal', ['Traversal', 'Urutan', 'Ciri hasilnya', 'Dipakai untuk'], [
        ['Preorder', 'node, kiri, kanan', 'akar paling depan', 'menyalin pohon, menyimpan bentuk pohon'],
        ['Inorder', 'kiri, node, kanan', 'pada BST selalu urut naik', 'mencetak isi BST secara urut'],
        ['Postorder', 'kiri, kanan, node', 'akar paling belakang', 'menghapus seluruh pohon, menghitung ukuran subpohon'],
        ['Level order', 'per tingkat, kiri ke kanan', 'akar paling depan, lalu anak-anaknya', 'mencetak per tingkat (memakai queue)']
      ], 'Ringkasan'),
      salah(`<ul><li><b>Menulis preorder sebagai "urutan disisipkan".</b> Kebetulan sering sama untuk pohon kecil, tapi tidak selalu. Telusuri pohonnya, jangan menyalin data masukan.</li>
<li><b>Mencetak satu subpohon setengah jalan.</b> Pada inorder, seluruh subpohon kiri harus selesai sebelum node dicetak, termasuk cucu-cucunya, bukan hanya anak langsung.</li>
<li><b>Lupa kasus dasar <code>if (p == NULL) return;</code>.</b> Tanpa itu, rekursi membaca <code>p-&gt;kiri</code> dari NULL dan program berhenti mendadak.</li></ul>`)
    ], [
      { q: 'Pohon: akar 8, anak kiri 3 (anak 1 dan 6), anak kanan 10 (anak kanan 14). Preorder-nya adalah…', opts: ['1 3 6 8 10 14', '8 3 1 6 10 14', '1 6 3 14 10 8', '8 3 10 1 6 14'], ans: 1, exp: 'Cetak akar 8, lalu preorder subpohon kiri (3 1 6), lalu subpohon kanan (10 14).' },
      { q: 'Pada pohon yang sama, postorder-nya adalah…', opts: ['1 6 3 14 10 8', '8 10 14 3 6 1', '1 3 6 8 10 14', '6 1 3 14 10 8'], ans: 0, exp: 'Kiri dulu (1 6 3), lalu kanan (14 10), akar paling akhir: 8.' },
      { q: 'Traversal yang menghasilkan isi BST urut naik adalah…', opts: ['Preorder', 'Inorder', 'Postorder', 'Level order'], ans: 1, exp: 'Inorder mencetak semua yang lebih kecil (kiri) sebelum node, lalu yang lebih besar (kanan).' },
      { q: 'Preorder sebuah BST adalah 40 20 10 30 60. Angka berapa yang menjadi akar?', opts: ['10', '20', '40', '60'], ans: 2, exp: 'Preorder selalu dimulai dari akar.' }
    ]),
    L(0, 'hapus-bst', 'Bercabang', 'Menghapus Node di BST', 'Daun, satu anak, atau dua anak', [
      A('Tiga kasus menghapus', `<p>Menghapus angka dari BST dimulai seperti mencari: turun ke kiri atau kanan sampai node berisi angka itu ketemu. Setelah itu caranya tergantung <b>banyak anak</b> node tersebut:</p>
<ul><li><b>Kasus 1, daun (tanpa anak):</b> node langsung dibuang, dan pointer induknya diisi NULL.</li>
<li><b>Kasus 2, satu anak:</b> anak itu (beserta seluruh subpohonnya) naik menggantikan posisi node yang dihapus.</li>
<li><b>Kasus 3, dua anak:</b> node tidak bisa langsung dibuang karena dua subpohonnya butuh induk. Cari <b>pengganti</b>, yaitu angka terkecil di subpohon kanan (disebut <b>successor</b>): dari anak kanan, terus turun ke kiri. Salin angka pengganti ke node ini, lalu hapus node pengganti yang lama. Node pengganti tidak punya anak kiri, jadi penghapusannya selalu kasus 1 atau 2.</li></ul>
<p>Pengganti boleh juga angka terbesar di subpohon kiri (<b>predecessor</b>). Keduanya menjaga aturan BST. Kode di lab memakai successor.</p>
<p>Di C++, fungsi <code>hapus</code> mengembalikan akar subpohon yang baru, dan hasilnya disimpan lagi: <code>akar-&gt;kiri = hapus(akar-&gt;kiri, x)</code>. Dengan cara ini induk otomatis tersambung ke pengganti tanpa perlu menyimpan pointer induk.</p>`),
      lab('bsthapus', [50, 30, 70, 20, 40, 60, 80], 50, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Contoh ini menghapus akar yang punya dua anak. Coba juga hapus 20 (daun) atau masukkan 50, 30, 70, 60 lalu hapus 70 (satu anak).'),
      tbl('Ringkasan tiga kasus', ['Kasus', 'Contoh (pohon contoh di lab)', 'Yang terjadi'], [
        ['Daun', 'hapus 20', 'node dibuang, anak kiri 30 menjadi NULL'],
        ['Satu anak', 'hapus 70 pada pohon 50, 30, 70, 60', '60 naik menjadi anak kanan 50'],
        ['Dua anak', 'hapus 50', 'pengganti 60 (terkecil di kanan) disalin ke akar, lalu 60 yang lama dibuang'],
        ['Tidak ada', 'hapus 45', 'penelusuran sampai NULL, pohon tidak berubah']
      ], 'Ringkasan'),
      salah(`<ul><li><b>Mengambil pengganti dari tempat yang salah.</b> Successor adalah angka terkecil di subpohon <b>kanan</b> (anak kanan lalu terus ke kiri), bukan anak kanan langsung dan bukan angka terkecil di seluruh pohon.</li>
<li><b>Lupa menghapus node pengganti yang lama.</b> Setelah angkanya disalin, angka itu ada dua di pohon. Node lama harus dibuang dengan <code>hapus(akar-&gt;kanan, s-&gt;data)</code>.</li>
<li><b>Membuang node satu anak beserta anaknya.</b> Pada kasus 2, subpohon anaknya tetap ada dan naik satu tingkat, tidak ikut terhapus.</li>
<li><b>Tidak menyimpan hasil rekursi.</b> Kalau hanya menulis <code>hapus(akar-&gt;kiri, x)</code>, pointer induk masih menunjuk node yang sudah di-delete.</li></ul>`)
    ], [
      { q: 'BST dibuat dari 50, 30, 70, 20, 40, 60, 80. Jika 30 dihapus memakai successor, angka berapa yang menggantikan posisinya?', opts: ['20', '40', '50', '60'], ans: 1, exp: 'Subpohon kanan 30 hanya berisi 40, jadi angka terkecilnya 40.' },
      { q: 'Node yang dihapus punya satu anak. Yang terjadi adalah…', opts: ['Anak ikut terhapus', 'Anak beserta subpohonnya naik menggantikan node itu', 'Pohon disusun ulang dari awal', 'Node tidak bisa dihapus'], ans: 1, exp: 'Induk langsung disambungkan ke satu-satunya anak itu.' },
      { q: 'Successor dari sebuah node yang punya dua anak dicari dengan cara…', opts: ['Ambil anak kiri', 'Ambil anak kanan, lalu terus turun ke kiri', 'Ambil anak kiri, lalu terus turun ke kanan', 'Ambil akar'], ans: 1, exp: 'Angka terkecil di subpohon kanan ada di ujung paling kiri subpohon itu. Pilihan ketiga adalah predecessor.' }
    ]),
    L(0, 'heap-priority-queue', 'Bercabang', 'Heap dan Priority Queue', 'Yang terbesar selalu di atas', [
      A('Apa itu heap?', `<p><b>Heap</b> adalah pohon biner yang punya dua sifat:</p>
<ul><li><b>Lengkap</b>: setiap tingkat terisi penuh dari kiri ke kanan, kecuali tingkat terakhir. Karena itu heap bisa disimpan rapat di array tanpa pointer: anak dari <code>h[i]</code> ada di <code>h[2i + 1]</code> dan <code>h[2i + 2]</code>, induknya di <code>h[(i - 1) / 2]</code>.</li>
<li><b>Sifat heap</b>: pada <b>max-heap</b>, setiap induk lebih besar atau sama dengan anak-anaknya, sehingga yang terbesar selalu di <code>h[0]</code>. Pada <b>min-heap</b> kebalikannya, yang terkecil di atas.</li></ul>
<p>Berbeda dengan BST, heap <b>tidak</b> mengatur kiri lebih kecil dari kanan. Yang dijamin hanya hubungan induk dan anak.</p>
<ul><li><b>Sisip</b>: taruh di akhir array, lalu <b>naikkan</b> (tukar dengan induk) selama lebih besar dari induknya.</li>
<li><b>Ambil</b>: ambil <code>h[0]</code>, pindahkan isi terakhir ke <code>h[0]</code>, lalu <b>turunkan</b> (tukar dengan anak yang paling besar) selama lebih kecil dari salah satu anaknya.</li></ul>
<p>Keduanya hanya menyusuri satu jalur dari akar ke daun, jadi <b>O(log n)</b>.</p>`),
      lab('heap', [40, 25, 60, 'ambil', 50, 10, 'ambil', 'ambil'], undefined, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat angka baru naik ke posisinya, dan akar baru turun setelah yang terbesar diambil. Pohon dan array di bawahnya adalah data yang sama.'),
      A('Priority queue dan heap sort', `<p><b>Priority queue</b> (antrian prioritas) adalah antrian yang selalu melayani <b>prioritas tertinggi</b> lebih dulu, bukan yang datang lebih dulu. Contohnya antrean IGD (pasien paling darurat lebih dulu), penjadwalan proses di sistem operasi, dan algoritma Dijkstra. Heap adalah cara paling umum membuatnya: masuk = sisip, keluar = ambil.</p>
<p><b>Heap sort</b> memakai heap untuk mengurutkan: susun semua data menjadi max-heap, lalu ambil yang terbesar berulang kali dan taruh di belakang array. Waktunya O(n log n) dalam kasus apa pun, tanpa array tambahan.</p>
<p>Di C++ sudah ada <code>priority_queue</code> di <code>&lt;queue&gt;</code>, yang secara bawaan adalah max-heap: <code>push(x)</code>, <code>top()</code> untuk melihat yang terbesar, dan <code>pop()</code> untuk membuangnya.</p>`),
      tbl('Queue, priority queue, dan stack', ['', 'Yang keluar duluan', 'Dibuat dengan', 'Masuk / keluar'], [
        ['Queue', 'yang datang paling awal', 'array melingkar atau linked list', 'O(1) / O(1)'],
        ['Stack', 'yang datang paling akhir', 'array atau linked list', 'O(1) / O(1)'],
        ['Priority queue', 'prioritas tertinggi', 'heap', 'O(log n) / O(log n)'],
        ['Array biasa (cari yang terbesar)', 'prioritas tertinggi', 'array tanpa aturan', 'O(1) / O(n)']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Mengira heap sudah urut.</b> Array heap seperti [60, 50, 40, 25, 10] kebetulan urut, tapi [60, 25, 50, 10] juga heap yang sah. Yang dijamin hanya isi <code>h[0]</code>.</li>
<li><b>Saat turun, menukar dengan anak yang pertama lebih besar.</b> Harus dengan anak yang <b>paling besar</b>. Kalau ditukar dengan anak yang lebih kecil, anak itu menjadi induk dari saudaranya yang lebih besar dan aturan heap rusak.</li>
<li><b>Salah rumus indeks.</b> Dengan indeks mulai dari 0, anak adalah 2i + 1 dan 2i + 2. Rumus 2i dan 2i + 1 hanya untuk array yang mulai dari indeks 1.</li></ul>`)
    ], [
      { q: 'Max-heap disimpan di array: [70, 40, 60, 10, 30]. Anak dari 40 (indeks 1) adalah…', opts: ['60 dan 10', '10 dan 30', '70 dan 60', 'tidak punya anak'], ans: 1, exp: 'Anak dari indeks 1 ada di indeks 2·1 + 1 = 3 dan 2·1 + 2 = 4, yaitu 10 dan 30.' },
      { q: 'Angka 80 disisipkan ke max-heap [70, 40, 60, 10, 30]. Posisi akhirnya…', opts: ['h[5]', 'h[2]', 'h[0]', 'h[1]'], ans: 2, exp: '80 ditaruh di h[5], induknya h[2] = 60, naik. Induk berikutnya h[0] = 70, naik lagi menjadi akar.' },
      { q: 'Priority queue paling cocok untuk…', opts: ['Antrean kasir biasa', 'Antrean IGD berdasarkan tingkat darurat', 'Tombol Undo', 'Mencari data di array urut'], ans: 1, exp: 'Pasien yang paling darurat dilayani lebih dulu walaupun datang belakangan.' },
      { q: 'Kompleksitas mengambil yang terbesar dari max-heap berisi n data adalah…', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ans: 1, exp: 'Melihatnya O(1), tapi mengambilnya perlu menurunkan akar baru sepanjang satu jalur, yaitu O(log n).' }
    ]),
    L(0, 'bfs', 'Bercabang', 'Graf dan BFS (Breadth-First Search)', 'Telusuri melebar memakai antrian', [
      A('Apa itu graf?', `<p><b>Graf</b> terdiri dari <b>simpul</b> (vertex/node) dan <b>sisi</b> (edge) yang menghubungkan dua simpul. Contohnya peta kota (kota dan jalan), jaringan pertemanan, atau jaringan komputer. Berbeda dengan pohon, graf boleh punya siklus dan tidak punya akar.</p>
<p>Cara paling sederhana menyimpan graf di C++ adalah <b>matriks ketetanggaan</b>: <code>adj[u][v] = true</code> jika simpul u dan v terhubung. Untuk graf tak berarah, isi juga <code>adj[v][u]</code>.</p>`, 'Graf'),
      A('BFS', `<p><b>BFS</b> (Breadth-First Search, penelusuran melebar) mengunjungi simpul <b>lapis demi lapis</b>: semua tetangga simpul awal dulu, lalu tetangga dari tetangga, dan seterusnya. Urutannya dijaga dengan <b>queue</b> (antrian): simpul yang ditemukan lebih dulu, dikunjungi lebih dulu.</p>
<ul><li>Masukkan simpul awal ke antrian dan tandai <b>dikunjungi</b>.</li>
<li>Selama antrian belum kosong: ambil simpul paling depan, lalu masukkan semua tetangganya yang belum ditandai.</li>
<li>Tanda dikunjungi wajib, supaya simpul pada siklus tidak masuk antrian berkali-kali.</li></ul>
<p><b>Kapan dipakai:</b> mencari <b>jalur terpendek</b> (jumlah sisi paling sedikit) pada graf tanpa bobot, misalnya rute dengan transit paling sedikit atau "teman dari teman".</p>`, 'BFS'),
      lab('bfs', ['A-B', 'A-C', 'B-D', 'C-D', 'C-E', 'D-F', 'E-F'], 'A', 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat antrian di bawah graf: simpul diambil dari depan, tetangga baru masuk di belakang. Tulis sisi grafmu sendiri (misalnya A-B, B-C) dan simpul awalnya.'),
      tbl('Istilah graf', ['Istilah', 'Artinya'], [
        ['Simpul (vertex)', 'titik pada graf, misalnya kota'],
        ['Sisi (edge)', 'garis yang menghubungkan dua simpul, misalnya jalan'],
        ['Tetangga', 'simpul yang terhubung langsung oleh satu sisi'],
        ['Siklus', 'jalur yang bisa kembali ke simpul awal'],
        ['Tak berarah', 'sisi A-B bisa dilewati dua arah']
      ], 'Istilah'),
      salah(`<ul><li><b>Menandai dikunjungi saat diambil, bukan saat dimasukkan.</b> Simpul yang sama bisa masuk antrian dua kali dari dua tetangga berbeda. Tandai tepat saat dimasukkan ke antrian.</li>
<li><b>Lupa mengisi dua arah</b> pada graf tak berarah. Kalau hanya <code>adj[a][b] = true</code>, penelusuran dari b tidak bisa kembali ke a.</li>
<li><b>Memakai stack untuk BFS.</b> Dengan stack, urutannya berubah menjadi mirip DFS dan jalur terpendek tidak terjamin.</li></ul>`)
    ], [
      { q: 'Struktur data yang dipakai BFS untuk menyimpan simpul yang menunggu dikunjungi adalah…', opts: ['Stack', 'Queue (antrian)', 'Array 2D', 'Hash table'], ans: 1, exp: 'Queue memastikan simpul yang ditemukan lebih dulu (lapis lebih dekat) dikunjungi lebih dulu.' },
      { q: 'Graf: A-B, A-C, B-D, C-E. BFS dari A (tetangga dicek urut abjad) mengunjungi…', opts: ['A B D C E', 'A B C D E', 'A C E B D', 'A D B E C'], ans: 1, exp: 'Lapis 1: B, C. Lapis 2: D (dari B), E (dari C).' },
      { q: 'Mengapa BFS perlu menandai simpul yang sudah dikunjungi?', opts: ['Supaya urut abjad', 'Supaya simpul pada siklus tidak diproses berulang-ulang', 'Supaya antrian lebih panjang', 'Agar bisa dipakai di pohon saja'], ans: 1, exp: 'Pada graf dengan siklus, tanpa tanda simpul akan terus masuk antrian dan penelusuran tidak pernah selesai.' }
    ]),
    L(0, 'dfs', 'Bercabang', 'DFS (Depth-First Search)', 'Telusuri sedalam mungkin, lalu mundur', [
      A('Apa itu DFS?', `<p><b>DFS</b> (Depth-First Search, penelusuran mendalam) dari sebuah simpul langsung masuk ke tetangga pertama yang belum dikunjungi, lalu ke tetangganya lagi, <b>sedalam mungkin</b>. Kalau sudah buntu (semua tetangga sudah dikunjungi), DFS <b>mundur</b> (backtrack) ke simpul sebelumnya dan mencoba tetangga berikutnya.</p>
<ul><li>Cara paling ringkas menulis DFS adalah <b>rekursif</b>: <code>dfs(u)</code> menandai u, lalu memanggil <code>dfs(v)</code> untuk setiap tetangga v yang belum dikunjungi.</li>
<li>Mundurnya terjadi otomatis: saat <code>dfs(v)</code> selesai, eksekusi kembali ke <code>dfs(u)</code> yang menunggu di call stack.</li>
<li>Versi tanpa rekursi memakai <b>stack</b> sendiri. Bandingkan dengan BFS yang memakai <b>queue</b>.</li></ul>
<p><b>Kapan dipakai:</b> mengecek apakah dua simpul terhubung, mencari jalan keluar labirin, mendeteksi siklus, dan mencoba semua kemungkinan (backtracking), misalnya sudoku.</p>`),
      lab('dfs', ['A-B', 'A-C', 'B-D', 'C-D', 'C-E', 'D-F', 'E-F'], 'A', 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat call stack di bawah graf: DFS masuk sedalam mungkin, lalu mundur. Graf contohnya sama dengan pelajaran BFS supaya urutannya bisa dibandingkan.'),
      tbl('BFS dan DFS', ['', 'BFS', 'DFS'], [
        ['Arah penelusuran', 'melebar, lapis demi lapis', 'mendalam dulu, lalu mundur'],
        ['Struktur bantu', 'queue (antrian)', 'stack / rekursi (call stack)'],
        ['Jalur terpendek (tanpa bobot)', 'ya', 'tidak dijamin'],
        ['Cocok untuk', 'jarak terdekat, lapisan pertemanan', 'keterhubungan, labirin, backtracking'],
        ['Kompleksitas (matriks ketetanggaan)', 'O(V²)', 'O(V²)']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Tidak menandai dikunjungi di awal fungsi.</b> Kalau tanda dipasang setelah perulangan, dua simpul yang saling terhubung akan saling memanggil tanpa henti (stack overflow).</li>
<li><b>Mengira DFS menghasilkan jalur terpendek.</b> DFS bisa menemukan tujuan lewat jalur yang memutar. Untuk jarak terdekat pakai BFS.</li>
<li><b>Lupa mengosongkan tanda</b> sebelum menjalankan DFS kedua dari simpul lain. Simpul yang masih bertanda dari penelusuran sebelumnya akan dilewati.</li></ul>`)
    ], [
      { q: 'Graf: A-B, A-C, B-D, C-E. DFS dari A (tetangga dicek urut abjad) mengunjungi…', opts: ['A B C D E', 'A B D C E', 'A C E B D', 'A D B C E'], ans: 1, exp: 'A → B → D (buntu, mundur ke B, lalu ke A) → C → E.' },
      { q: 'Pada DFS rekursif, apa yang mengingat simpul tempat kembali saat buntu?', opts: ['Queue', 'Call stack', 'Array dikunjungi', 'Hash table'], ans: 1, exp: 'Setiap dfs(u) yang belum selesai menunggu di call stack, sehingga eksekusi otomatis kembali ke sana.' },
      { q: 'Untuk mencari rute dengan jumlah transit paling sedikit, algoritma yang tepat adalah…', opts: ['DFS', 'BFS', 'Bubble sort', 'Pencarian linear'], ans: 1, exp: 'BFS mengunjungi lapis demi lapis, jadi simpul tujuan pertama kali ditemukan lewat jumlah sisi paling sedikit.' }
    ]),
    L(0, 'dijkstra', 'Bercabang', 'Jalur Terpendek: Dijkstra', 'Graf berbobot dan jarak terkecil', [
      A('Graf berbobot dan jalur terpendek', `<p>Pada <b>graf berbobot</b>, setiap sisi punya angka (<b>bobot</b>), misalnya jarak dalam km, waktu tempuh, atau biaya. <b>Jalur terpendek</b> dari A ke F adalah jalur yang <b>total bobotnya</b> paling kecil, bukan yang sisinya paling sedikit. BFS hanya menghitung banyak sisi, jadi tidak cukup untuk graf berbobot.</p>
<p><b>Algoritma Dijkstra</b> mencari jarak terpendek dari satu simpul awal ke semua simpul lain:</p>
<ul><li>Isi <code>jarak[awal] = 0</code> dan jarak lain ∞.</li>
<li>Pilih simpul <b>belum selesai</b> dengan jarak <b>terkecil</b>, sebut u. Jaraknya sudah pasti, jadi tandai selesai.</li>
<li>Untuk setiap tetangga v: kalau <code>jarak[u] + bobot(u, v) &lt; jarak[v]</code>, ganti jarak v. Langkah ini disebut <b>relaksasi</b>.</li>
<li>Ulangi sampai semua simpul selesai, atau sisanya ∞ (tidak terjangkau).</li></ul>
<p>Mengapa simpul terkecil sudah pasti? Semua jalur lain harus lewat simpul yang jaraknya sudah sama atau lebih besar, dan bobot tidak pernah negatif, jadi tidak mungkin menghasilkan jarak yang lebih kecil.</p>
<p><b>Kapan dipakai:</b> rute tercepat di peta, routing paket di jaringan internet, dan perencanaan biaya termurah. Setelah paham langkahnya, gambar rutemu sendiri dan adu dengan Dijkstra di <a href="#/c/struktur-data-algoritma/m/balapan-rute">Balapan Rute</a>.</p>`),
      lab('dijkstra', ['A-B:4', 'A-C:2', 'B-C:1', 'B-D:5', 'C-D:8', 'C-E:10', 'D-E:2', 'D-F:6', 'E-F:2'], 'A', 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Tabel jarak di bawah graf berubah setiap kali ada jalur yang lebih pendek. Perhatikan B: awalnya 4 lewat sisi langsung, lalu menjadi 3 lewat C. Isi graf dan simpul awalmu sendiri di bawah.'),
      tbl('Contoh tabel jarak (graf di lab, mulai dari A)', ['Dipilih', 'A', 'B', 'C', 'D', 'E', 'F'], [
        ['awal', '0', '∞', '∞', '∞', '∞', '∞'],
        ['A (0)', '<b>0</b>', '4', '2', '∞', '∞', '∞'],
        ['C (2)', '0', '3', '<b>2</b>', '10', '12', '∞'],
        ['B (3)', '0', '<b>3</b>', '2', '8', '12', '∞'],
        ['D (8)', '0', '3', '2', '<b>8</b>', '10', '14'],
        ['E (10)', '0', '3', '2', '8', '<b>10</b>', '12'],
        ['F (12)', '0', '3', '2', '8', '10', '<b>12</b>']
      ], 'Tabel jarak'),
      salah(`<ul><li><b>Memilih tetangga terdekat dari simpul terakhir</b>, bukan simpul dengan jarak total terkecil dari awal. Dijkstra membandingkan <code>jarak[]</code> semua simpul yang belum selesai.</li>
<li><b>Mengunci jarak saat pertama kali diisi.</b> Jarak simpul masih bisa diperbaiki sampai simpul itu sendiri dipilih. Di contoh, B awalnya 4 lalu menjadi 3.</li>
<li><b>Memakai Dijkstra pada bobot negatif.</b> Hasilnya bisa salah. Untuk bobot negatif dipakai Bellman-Ford.</li>
<li><b>Menjumlahkan INF dengan bobot.</b> Di kode, simpul yang masih INF tidak pernah dipilih sebagai u sebelum <code>break</code>, jadi <code>jarak[u] + w</code> tidak meluap.</li></ul>`)
    ], [
      { q: 'Graf: A-B:7, A-C:3, C-B:2. Jarak terpendek dari A ke B adalah…', opts: ['7', '5', '3', '2'], ans: 1, exp: 'Lewat C: 3 + 2 = 5, lebih kecil dari sisi langsung 7.' },
      { q: 'Pada setiap putaran, Dijkstra memilih simpul…', opts: ['Yang paling dekat dengan simpul terakhir', 'Yang belum selesai dengan jarak terkecil dari awal', 'Berdasarkan urutan abjad', 'Yang punya tetangga terbanyak'], ans: 1, exp: 'Jarak simpul itu sudah pasti, karena semua jalur lain lewat simpul yang jaraknya sama atau lebih besar.' },
      { q: 'jarak[u] = 6, bobot u–v = 3, jarak[v] = 10. Setelah relaksasi, jarak[v] menjadi…', opts: ['10', '9', '3', '13'], ans: 1, exp: '6 + 3 = 9 lebih kecil dari 10, jadi jarak[v] diganti 9.' },
      { q: 'Dijkstra tidak cocok dipakai jika…', opts: ['Graf tidak berarah', 'Ada sisi berbobot negatif', 'Ada simpul yang tidak terjangkau', 'Bobotnya semua sama'], ans: 1, exp: 'Bobot negatif membuat simpul yang sudah "selesai" masih bisa diperpendek.' }
    ]),
    L(0, 'hash-table', 'Bercabang', 'Hash Table', 'Tempat dihitung dari datanya', [
      A('Apa itu hash table?', `<p><b>Hash table</b> menyimpan data di array, tetapi posisinya <b>dihitung</b> dari datanya sendiri memakai <b>fungsi hash</b>. Contoh paling sederhana: <code>hash(k) = k % M</code>, sisa bagi k dengan ukuran tabel M. Untuk mencari, posisi dihitung lagi dengan rumus yang sama, sehingga tidak perlu memeriksa satu per satu.</p>
<ul><li><b>Tabrakan</b> (collision): dua data menghasilkan posisi yang sama, misalnya 25 dan 35 sama-sama 5 jika M = 10.</li>
<li><b>Linear probing</b>: kalau tempatnya terisi, coba tempat berikutnya <code>(i + 1) % M</code> sampai menemukan yang kosong.</li>
<li><b>Chaining</b>: cara lain, setiap tempat berisi linked list sehingga data yang bertabrakan disambung di tempat yang sama.</li></ul>
<p><b>Kapan dipakai:</b> saat data sering dicari berdasarkan kuncinya, misalnya NIM ke data mahasiswa, kata ke artinya, atau username ke akun. Rata-rata sisip dan cari O(1).</p>`),
      lab('hash', [25, 35, 41, 15, 9, 19], 15, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Tebak tempat awal tiap angka (angka satuannya), lalu lihat apa yang terjadi saat tempatnya sudah terisi. Isi angkamu sendiri dan angka yang dicari di bawah.'),
      tbl('Membandingkan cara mencari', ['Struktur', 'Cari rata-rata', 'Syarat'], [
        ['Array + pencarian linear', 'O(n)', 'tidak ada'],
        ['Array urut + pencarian biner', 'O(log n)', 'data harus urut'],
        ['BST seimbang', 'O(log n)', 'pohon tidak miring'],
        ['Hash table', 'O(1)', 'fungsi hash yang menyebar rata, tabel tidak terlalu penuh']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Berhenti mencari di tempat awal.</b> Kalau tempat hash berisi angka lain, data yang dicari mungkin bergeser karena tabrakan. Teruskan sampai ketemu atau sampai bertemu tempat kosong.</li>
<li><b>Lupa <code>% M</code> saat maju.</b> Tanpa itu, indeks setelah M - 1 keluar dari array, padahal seharusnya kembali ke 0.</li>
<li><b>Tabel terlalu penuh.</b> Semakin penuh, semakin panjang deretan tabrakan dan pencarian mendekati O(n). Pilih M lebih besar dari banyak data.</li></ul>`)
    ], [
      { q: 'Dengan hash(k) = k % 10, angka 47 disimpan di indeks…', opts: ['4', '7', '47', '0'], ans: 1, exp: '47 % 10 = 7.' },
      { q: 'Tabel M = 10 berisi 25 di indeks 5. Dengan linear probing, angka 35 disimpan di…', opts: ['Indeks 5, menimpa 25', 'Indeks 6', 'Indeks 3', 'Tidak bisa disimpan'], ans: 1, exp: '35 % 10 = 5 sudah terisi (tabrakan), jadi coba (5 + 1) % 10 = 6.' },
      { q: 'Keunggulan utama hash table adalah…', opts: ['Data selalu urut', 'Pencarian rata-rata O(1)', 'Tidak pernah terjadi tabrakan', 'Tidak butuh array'], ans: 1, exp: 'Posisi data dihitung langsung dari kuncinya, jadi rata-rata cukup satu pemeriksaan.' }
    ]),
    // ======================= TEKNIK LANJUT =======================
    L(0, 'greedy', 'Teknik lanjut', 'Greedy: Uang Kembalian', 'Ambil pilihan terbaik saat ini, tanpa menoleh ke belakang', [
      A('Apa itu greedy?', `<p><b>Greedy</b> (rakus) adalah strategi yang di setiap langkah mengambil pilihan yang <b>terlihat paling bagus saat itu</b>, lalu tidak pernah membatalkannya. Greedy tidak mencoba semua kemungkinan, jadi biasanya cepat dan kodenya pendek.</p>
<p>Contoh klasiknya <b>uang kembalian</b>: bentuk sejumlah uang dengan koin sesedikit mungkin. Caranya, ambil koin <b>terbesar</b> yang tidak melebihi sisa uang, kurangi sisanya, lalu ulangi. Untuk kembalian 40 dengan koin 25, 10, 5, 1: ambil 25 (sisa 15), 10 (sisa 5), 5 (sisa 0). Hasilnya 3 koin, dan itu memang yang terbaik.</p>
<ul><li><b>Syarat</b>: koin harus diurutkan dari yang terbesar, supaya yang dicoba lebih dulu adalah pilihan "paling rakus".</li>
<li><b>Kelemahan</b>: pilihan terbaik saat ini belum tentu membawa ke hasil terbaik secara keseluruhan. Greedy hanya benar untuk soal yang terbukti punya sifat ini.</li></ul>`),
      lab('greedy', [25, 10, 5, 1], 40, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Lihat sisa uang berkurang setiap kali koin diambil, dan hitungan di bawah tiap koin bertambah. Isi koin dan jumlahmu sendiri di bawah.'),
      A('Saat greedy salah', `<p>Dengan koin 4, 3, 1 dan jumlah 6, greedy mengambil 4 dulu (sisa 2), lalu 1 dan 1. Hasilnya <b>3 koin</b>, padahal 3 + 3 cukup <b>2 koin</b>. Mengambil 4 terlihat bagus di awal, tapi justru membuat sisanya sulit.</p>
<p>Lebih parah lagi, dengan koin 5 dan 2 untuk jumlah 6, greedy mengambil 5 lalu terjebak dengan sisa 1, padahal 2 + 2 + 2 pas. Untuk soal seperti ini dipakai <a href="#/c/struktur-data-algoritma/m/pemrograman-dinamis">pemrograman dinamis</a>, yang mencoba semua kemungkinan tanpa menghitung ulang.</p>`, 'Kelemahan'),
      lab('greedy', [4, 3, 1], 6, 'Pecahan koin yang tidak biasa. Ikuti pilihan greedy, lalu bandingkan dengan cara terbaik di langkah terakhir.'),
      tbl('Contoh soal greedy', ['Soal', 'Pilihan rakusnya', 'Selalu benar?'], [
        ['Uang kembalian pecahan rupiah', 'koin/uang kertas terbesar yang muat', 'ya, untuk pecahan uang sungguhan'],
        ['Uang kembalian pecahan sembarang', 'koin terbesar yang muat', 'tidak (contoh 4, 3, 1 untuk 6)'],
        ['Penjadwalan kegiatan (activity selection)', 'kegiatan yang selesai paling awal', 'ya'],
        ['Fractional knapsack (barang boleh dipotong)', 'nilai per berat tertinggi', 'ya'],
        ['Knapsack 0/1 (barang utuh)', 'nilai per berat tertinggi', 'tidak, pakai DP'],
        ['Jalur terpendek', 'simpul dengan jarak terkecil (Dijkstra)', 'ya, jika bobot tidak negatif']
      ], 'Contoh'),
      salah(`<ul><li><b>Lupa mengurutkan koin dari besar ke kecil.</b> Kalau koin 1 dicoba lebih dulu, semua uang habis dibentuk dari koin 1.</li>
<li><b>Menganggap greedy pasti optimal.</b> Greedy harus dibuktikan benar untuk soalnya. Untuk pecahan sembarang, cek dengan contoh seperti 4, 3, 1 untuk jumlah 6.</li>
<li><b>Lupa mengecek sisa di akhir.</b> Kalau tidak ada koin 1, sisa uang bisa tidak nol. Fungsi harus memberi tanda gagal, bukan mengembalikan banyak koin yang salah.</li></ul>`)
    ], [
      { q: 'Dengan koin 50, 20, 10, 5, greedy membentuk 85 dengan…', opts: ['50 + 20 + 10 + 5', '50 + 10 + 10 + 10 + 5', '20 + 20 + 20 + 20 + 5', '50 + 20 + 5 + 5 + 5'], ans: 0, exp: 'Ambil 50 (sisa 35), 20 (sisa 15), 10 (sisa 5), 5 (sisa 0): 4 koin.' },
      { q: 'Koin 4, 3, 1 dan jumlah 6. Berapa koin yang dipakai greedy, dan berapa yang terbaik?', opts: ['2 dan 2', '3 dan 2', '3 dan 3', '6 dan 2'], ans: 1, exp: 'Greedy: 4 + 1 + 1 = 3 koin. Terbaik: 3 + 3 = 2 koin.' },
      { q: 'Ciri utama algoritma greedy adalah…', opts: ['Mencoba semua kemungkinan', 'Mengambil pilihan terbaik saat ini dan tidak membatalkannya', 'Membagi masalah menjadi dua sama besar', 'Menyimpan semua jawaban di tabel'], ans: 1, exp: 'Greedy memutuskan berdasarkan keadaan saat itu saja. Menyimpan jawaban di tabel adalah ciri pemrograman dinamis.' },
      { q: 'Algoritma berikut yang termasuk greedy adalah…', opts: ['Bubble sort', 'Dijkstra', 'Pencarian biner', 'DFS'], ans: 1, exp: 'Di setiap putaran Dijkstra langsung mengunci simpul dengan jarak terkecil tanpa mempertimbangkan ulang.' }
    ]),
    L(0, 'pemrograman-dinamis', 'Teknik lanjut', 'Pemrograman Dinamis (DP): Koin Minimum', 'Simpan jawaban kecil, pakai lagi untuk jawaban besar', [
      A('Apa itu pemrograman dinamis?', `<p><b>Pemrograman dinamis</b> (dynamic programming, DP) memecah masalah menjadi <b>submasalah</b> yang lebih kecil, menyelesaikan setiap submasalah <b>sekali saja</b>, lalu menyimpan jawabannya di tabel supaya bisa dipakai lagi. DP cocok jika masalahnya punya dua sifat:</p>
<ul><li><b>Submasalah tumpang tindih</b>: submasalah yang sama muncul berkali-kali. Contohnya <code>fib(5)</code> memanggil <code>fib(3)</code> dua kali dan <code>fib(2)</code> tiga kali.</li>
<li><b>Struktur optimal</b>: jawaban terbaik untuk masalah besar tersusun dari jawaban terbaik submasalahnya.</li></ul>
<p>Ada dua cara menulisnya:</p>
<ul><li><b>Memoization</b> (atas ke bawah): fungsi rekursif biasa, tapi hasilnya dicatat di array. Sebelum menghitung, cek dulu apakah jawabannya sudah ada.</li>
<li><b>Tabulasi</b> (bawah ke atas): isi tabel dari kasus terkecil secara berurutan memakai perulangan. Lab di bawah memakai cara ini.</li></ul>
<p>Rekursi Fibonacci tanpa catatan butuh O(2<sup>n</sup>) langkah (lihat <a href="#/c/struktur-data-algoritma/m/fungsi-rekursi">Fungsi dan Rekursi</a>). Dengan DP cukup O(n), karena setiap <code>fib(k)</code> dihitung satu kali.</p>`, 'Konsep'),
      A('Koin minimum dengan DP', `<p>Soalnya sama dengan <a href="#/c/struktur-data-algoritma/m/greedy">greedy uang kembalian</a>, tapi sekarang jawabannya dijamin benar untuk pecahan apa pun. Tabel <code>dp[x]</code> menyimpan banyak koin paling sedikit untuk membentuk uang x.</p>
<ul><li><code>dp[0] = 0</code>, karena uang 0 tidak butuh koin.</li>
<li>Untuk x = 1, 2, 3, …: coba setiap koin c sebagai koin <b>terakhir</b>. Sisanya x − c sudah dihitung sebelumnya, jadi kandidatnya <code>dp[x − c] + 1</code>. Ambil yang paling kecil.</li>
<li>Kalau tidak ada koin yang bisa dipakai, dp[x] tetap ∞ (tidak bisa dibentuk).</li></ul>`, 'Koin minimum'),
      lab('koindp', [4, 3, 1], 6, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Tabel dp diisi dari kiri. Setiap sel baru memakai sel yang sudah terisi, ditandai hijau muda. Data ini sama dengan contoh saat greedy salah. Isi koin dan jumlahmu sendiri di bawah.'),
      tbl('Isi tabel untuk koin 4, 3, 1', ['x', '0', '1', '2', '3', '4', '5', '6'], [
        ['dp[x]', '0', '1', '2', '1', '1', '2', '<b>2</b>'],
        ['koin terakhir', '–', '1', '1', '3', '4', '4 (atau 1)', '3']
      ], 'Contoh tabel'),
      tbl('Greedy dan DP', ['', 'Greedy', 'Pemrograman dinamis'], [
        ['Cara memilih', 'pilihan terbaik saat ini, tidak dibatalkan', 'semua pilihan dicoba, jawaban kecil disimpan'],
        ['Hasil', 'cepat, tapi belum tentu optimal', 'selalu optimal'],
        ['Memori tambahan', 'hampir tidak ada', 'tabel jawaban'],
        ['Koin minimum', 'O(banyak koin + banyak koin diambil)', 'O(jumlah × banyak koin)']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Lupa mengisi kasus dasar</b> <code>dp[0] = 0</code>. Semua isi tabel dibangun dari sel ini.</li>
<li><b>Mengisi tabel tidak berurutan.</b> dp[x] memakai dp[x − c] yang lebih kecil, jadi x harus naik dari 1. Kalau urutannya terbalik, sel yang dipakai belum terisi.</li>
<li><b>Menganggap ∞ seperti angka biasa.</b> Di kode, INF dibuat cukup besar (9999) dan <code>dp[x - c] + 1 &lt; dp[x]</code> tetap aman. Jangan pakai nilai maksimum int, karena INF + 1 akan meluap menjadi negatif.</li></ul>`)
    ], [
      { q: 'Dua sifat masalah yang cocok diselesaikan dengan DP adalah…', opts: ['Data urut dan tidak ada duplikat', 'Submasalah tumpang tindih dan struktur optimal', 'Graf tanpa siklus dan berbobot', 'Rekursi dan perulangan'], ans: 1, exp: 'Submasalah yang sama muncul berulang (sehingga layak disimpan), dan jawaban terbaik tersusun dari jawaban terbaik submasalahnya.' },
      { q: 'Koin 5, 2 dan dp[0..6] = 0, ∞, 1, ∞, 2, 1, ?. Nilai dp[6] adalah…', opts: ['2', '3', '∞', '1'], ans: 1, exp: 'Koin 5: dp[1] + 1 = ∞. Koin 2: dp[4] + 1 = 3. Jadi dp[6] = 3 (2 + 2 + 2).' },
      { q: 'Memoization berbeda dari tabulasi karena…', opts: ['Memoization tidak menyimpan jawaban', 'Memoization memakai rekursi dan mencatat hasilnya, tabulasi mengisi tabel dari kasus terkecil dengan perulangan', 'Tabulasi selalu lebih lambat', 'Tabulasi hanya untuk Fibonacci'], ans: 1, exp: 'Keduanya menyimpan jawaban. Bedanya arah pengerjaan: atas ke bawah (rekursi) atau bawah ke atas (perulangan).' },
      { q: 'Fibonacci rekursif biasa butuh O(2ⁿ) langkah. Dengan DP menjadi…', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ans: 2, exp: 'Setiap fib(k) dari 0 sampai n dihitung tepat sekali.' }
    ]),
    L(0, 'knapsack', 'Teknik lanjut', 'Knapsack 0/1', 'Isi tas dengan nilai terbesar tanpa melebihi kapasitas', [
      A('Masalah knapsack 0/1', `<p>Ada sebuah tas (knapsack) dengan kapasitas berat W dan beberapa barang yang masing-masing punya <b>berat</b> dan <b>nilai</b>. Pilih barang supaya total nilainya paling besar tanpa melebihi W. Disebut <b>0/1</b> karena setiap barang diambil utuh (1) atau tidak sama sekali (0), tidak bisa dipotong.</p>
<p>Mencoba semua kombinasi butuh 2<sup>n</sup> percobaan. DP mengisi tabel <code>dp[i][w]</code> = nilai terbaik kalau hanya boleh memakai barang 1 sampai i dengan kapasitas w. Untuk setiap sel, barang ke-i punya dua kemungkinan:</p>
<ul><li><b>Tidak diambil</b>: nilainya sama dengan sel tepat di atasnya, <code>dp[i − 1][w]</code>.</li>
<li><b>Diambil</b> (jika beratnya b ≤ w): <code>dp[i − 1][w − b] + nilai</code>, yaitu nilai barang ini ditambah cara terbaik mengisi sisa kapasitas dengan barang sebelumnya.</li></ul>
<p>Isi sel dengan yang lebih besar. Jawabannya di sel kanan bawah, <code>dp[n][W]</code>. Barang yang diambil dilacak mundur: jika sebuah sel berbeda dari sel di atasnya, barang di baris itu diambil.</p>`),
      lab('ransel', ['1:1', '3:4', '4:5', '5:7'], 7, 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Sel yang sedang diisi berwarna kuning, dan dua sel yang dibandingkan (di atasnya dan di baris atas sejauh beratnya ke kiri) berwarna hijau muda. Di akhir, pilihan dilacak mundur dari kanan bawah. Tulis barangmu sendiri sebagai berat:nilai.'),
      tbl('Tiga cara memilih untuk contoh lab (kapasitas 7)', ['Cara', 'Barang dipilih', 'Berat', 'Nilai'], [
        ['Greedy: nilai per berat tertinggi dulu', 'barang 4 (7/5 = 1,4), lalu barang 1', '6', '8'],
        ['Greedy: nilai terbesar dulu', 'barang 4, lalu barang 1', '6', '8'],
        ['DP (pasti optimal)', 'barang 2 dan barang 3', '7', '<b>9</b>']
      ], 'Greedy vs DP'),
      salah(`<ul><li><b>Memakai baris yang sama</b> saat mengambil barang: <code>dp[i][w - b]</code> alih-alih <code>dp[i - 1][w - b]</code>. Itu berarti barang yang sama boleh diambil berkali-kali, dan menjadi soal lain (unbounded knapsack).</li>
<li><b>Lupa mengecek b ≤ w</b> sebelum membaca <code>dp[i - 1][w - b]</code>. Indeks w − b bisa negatif.</li>
<li><b>Mengira greedy nilai per berat pasti benar.</b> Itu hanya benar untuk fractional knapsack, saat barang boleh dipotong. Contoh di atas: greedy mendapat 8, DP mendapat 9.</li></ul>`)
    ], [
      { q: 'Pada knapsack 0/1, dp[i][w] berisi…', opts: ['Berat total barang 1 sampai i', 'Nilai terbaik dengan barang 1 sampai i dan kapasitas w', 'Banyak barang yang muat', 'Nilai barang ke-i'], ans: 1, exp: 'Setiap sel adalah jawaban untuk versi kecil soalnya: barang terbatas sampai i dan kapasitas w.' },
      { q: 'dp[i − 1][w] = 6, berat barang i = 2, nilainya 5, dan dp[i − 1][w − 2] = 3. Nilai dp[i][w] adalah…', opts: ['6', '8', '5', '11'], ans: 1, exp: 'Tidak diambil: 6. Diambil: 3 + 5 = 8. Ambil yang lebih besar, 8.' },
      { q: 'Saat melacak pilihan, barang i dinyatakan diambil jika…', opts: ['dp[i][w] sama dengan dp[i − 1][w]', 'dp[i][w] berbeda dari dp[i − 1][w]', 'beratnya paling kecil', 'nilainya paling besar'], ans: 1, exp: 'Kalau nilainya berubah dibanding baris atas, perubahan itu hanya mungkin karena barang i ikut dibawa.' },
      { q: 'Kompleksitas waktu knapsack 0/1 dengan DP untuk n barang dan kapasitas W adalah…', opts: ['O(2ⁿ)', 'O(n + W)', 'O(n × W)', 'O(n log n)'], ans: 2, exp: 'Tabelnya (n + 1) × (W + 1) sel, dan setiap sel dihitung dengan dua pembacaan.' }
    ]),
    L(0, 'pencocokan-string', 'Teknik lanjut', 'Pencocokan String (String Matching)', 'Cari letak sebuah kata di dalam teks', [
      A('Mencari pola di dalam teks', `<p><b>Pencocokan string</b> mencari di mana saja sebuah <b>pola</b> (misalnya kata) muncul di dalam <b>teks</b>. Contohnya fitur Ctrl+F di browser, mencari kata di dokumen, atau mencari urutan DNA.</p>
<p>Cara paling sederhana adalah <b>brute force</b> (naif):</p>
<ul><li>Taruh pola di bawah teks mulai indeks s = 0.</li>
<li>Cocokkan huruf demi huruf: <code>teks[s + j]</code> dengan <code>pola[j]</code> untuk j = 0, 1, 2, …</li>
<li>Kalau semua huruf pola cocok, pola <b>ketemu</b> di indeks s. Kalau ada yang beda, berhenti di situ.</li>
<li>Geser pola satu langkah (s + 1) dan ulangi, sampai s = n − m (n = panjang teks, m = panjang pola).</li></ul>
<p>Di C++ sudah ada <code>teks.find(pola)</code> yang mengembalikan indeks kemunculan pertama, atau <code>string::npos</code> jika tidak ada.</p>`),
      lab('cocok', 'ABABCABAB'.split(''), 'ABAB', 'Tekan Putar otomatis, atau Lanjut dan tombol panah untuk maju sendiri. Pola di bawah teks bergeser ke kanan setiap kali ada huruf yang tidak cocok. Perhatikan bahwa pola bisa ketemu lebih dari sekali. Isi teks dan pola sendiri di bawah.'),
      tbl('Algoritma pencocokan string', ['Algoritma', 'Idenya', 'Waktu'], [
        ['Brute force (naif)', 'coba setiap posisi, cocokkan dari kiri', 'O(n × m)'],
        ['KMP (Knuth-Morris-Pratt)', 'setelah gagal, pakai bagian pola yang sudah cocok supaya tidak mundur di teks', 'O(n + m)'],
        ['Boyer-Moore', 'cocokkan dari kanan, lompati beberapa posisi sekaligus', 'dalam praktik sering hanya membaca sebagian teks; terburuk O(n × m)'],
        ['Rabin-Karp', 'bandingkan nilai hash pola dan potongan teks dulu', 'rata-rata O(n + m)']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Batas perulangan s salah.</b> Posisi terakhir adalah <code>n - m</code>, jadi kondisinya <code>s &lt;= n - m</code>. Kalau sampai n − 1, <code>teks[s + j]</code> membaca di luar teks.</li>
<li><b>Lupa mengulang j dari 0</b> setiap kali pola digeser. Pencocokan harus dimulai lagi dari huruf pertama pola.</li>
<li><b>Lupa bahwa huruf besar dan kecil berbeda.</b> <code>'A' == 'a'</code> bernilai false di C++. Ubah keduanya ke huruf kecil dulu jika pencarian tidak membedakan huruf.</li>
<li><b>Berhenti di kemunculan pertama</b> padahal yang diminta semua posisi. Pada teks ABABCABAB, pola ABAB ada di indeks 0 dan 5.</li></ul>`)
    ], [
      { q: 'Teks berisi 10 huruf dan pola 4 huruf. Berapa posisi s yang dicoba oleh brute force?', opts: ['4', '6', '7', '10'], ans: 2, exp: 's = 0 sampai 10 − 4 = 6, jadi 7 posisi.' },
      { q: 'Pola "ABA" dicari di teks "ABABA". Pola ketemu di indeks…', opts: ['0 saja', '0 dan 2', '0, 2, dan 4', '2 saja'], ans: 1, exp: 'ABA ada di indeks 0 (ABA) dan indeks 2 (ABA). Kemunculannya boleh tumpang tindih.' },
      { q: 'Kompleksitas waktu terburuk pencocokan string brute force adalah…', opts: ['O(n)', 'O(n + m)', 'O(n × m)', 'O(log n)'], ans: 2, exp: 'Ada sekitar n posisi, dan di setiap posisi bisa dicek sampai m huruf.' },
      { q: 'Keunggulan KMP dibanding brute force adalah…', opts: ['Tidak perlu membaca teks', 'Setelah gagal, tidak mengulang dari huruf yang sudah dicocokkan, sehingga O(n + m)', 'Hanya bisa untuk huruf kapital', 'Memakai stack'], ans: 1, exp: 'KMP memanfaatkan informasi bagian pola yang sudah cocok untuk menentukan geseran berikutnya.' }
    ])

  ]
};
// Nomor pelajaran mengikuti urutan di atas (Dasar dulu), supaya menyisipkan pelajaran baru tidak perlu menomori ulang.
require('./sda_kompleksitas.js')(SDA);
require('./sda_balapan.js')(SDA);
SDA.meetings.forEach((m, i) => { m.nomor = i + 1; });
module.exports = SDA;
