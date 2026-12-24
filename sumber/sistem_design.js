// Section "System Design": enam pelajaran tentang merancang sistem yang dipakai banyak orang.
// Simulasinya blok { type: "balapan", jenis } dari web/src/scripts/sistem.js. Angka di teks dicek oleh web/tests/sistem.mjs.
// Materi tambahan di luar modul kuliah. Angka kapasitasnya contoh yang disederhanakan, bukan ukuran mesin sungguhan.
const ke = (id, teks) => `<a href="#/c/system-design/m/${id}">${teks}</a>`;
const luar = (alamat, teks) => `<a href="#/c/${alamat}">${teks}</a>`;
const artikel = (title, html) => ({ type: 'article', title, html });
const simulasi = (jenis, title, desc) => ({ type: 'balapan', jenis, label: 'Simulasi', title, desc });
const coba = items => ({ type: 'reveal', label: 'Percobaan', title: 'Coba di Simulasi, Lalu Cocokkan', desc: 'Atur simulasinya seperti di bawah, tebak dulu, baru buka jawabannya.', items });
const tabel = (title, headers, rows) => ({ type: 'table', label: 'Ringkasan', title, headers, rows });
const salah = html => ({ type: 'callout', tone: 'rose', heading: 'Kesalahan yang sering terjadi', html });
const L = (id, bab, judul, ket, materi, quiz) => ({ id, nomor: 0, bab, judul, ket, ujian: 'Latihan', materi, cheatsheet: [], simulator: [], flashcards: [], quiz });

// ---------- Gambar arsitektur yang tumbuh (pelajaran 1) ----------
const arsitektur = (() => {
  const part = (s, isi) => `<g class="bt-part" data-s="${s}">${isi}</g>`;
  const kotak = (x, y, w, t, s) => part(s, `<rect class="bt-hl" x="${x}" y="${y}" width="${w}" height="40"/><rect class="bt-box" x="${x}" y="${y}" width="${w}" height="40"/><text class="bt-t-head" x="${x + w / 2}" y="${y + 25}" text-anchor="middle">${t}</text>`);
  const garis = (d, s) => part(s, `<path class="bt-hl-line" d="${d}"/><path class="bt-wire" d="${d}"/>`);
  return {
    type: 'bertahap', label: 'Gambaran besar', title: 'Sistem yang Tumbuh Bersama Penggunanya', maxw: 360,
    desc: 'Klik satu langkah untuk melihat bagian yang ditambahkan. Tidak semua aplikasi perlu sampai langkah terakhir.',
    alt: 'Pengguna terhubung ke load balancer. Load balancer terhubung ke tiga server web. Server web terhubung ke cache dan basis data.',
    svg: `<svg viewBox="0 0 340 330" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">` +
      garis('M170 50 V80', '1 3') + garis('M150 120 L60 155', '3') + garis('M170 120 V155', '1 3') + garis('M190 120 L280 155', '3') +
      garis('M150 195 L95 265', '4') + garis('M185 195 L240 265', '2') +
      kotak(115, 10, 110, 'Pengguna', '1') + kotak(100, 80, 140, 'Load balancer', '3') +
      kotak(10, 155, 96, 'Server 2', '3') + kotak(122, 155, 96, 'Server 1', '1') + kotak(234, 155, 96, 'Server 3', '3') +
      kotak(35, 265, 110, 'Cache', '4') + kotak(185, 265, 120, 'Basis data', '2') + '</svg>',
    steps: [
      { t: 'Satu server untuk semuanya', html: 'Kode web dan basis data ada di satu mesin, seperti XAMPP di laptop. Mudah dibuat dan cukup untuk pengguna yang sedikit.' },
      { t: 'Basis data dipindah ke mesin sendiri', html: 'Kode web dan basis data tidak lagi berebut memori dan prosesor. Masing-masing bisa diperbesar sesuai kebutuhannya.' },
      { t: 'Server web ditambah', html: `Beberapa server menjalankan kode yang sama. Di depannya ada ${ke('load-balancer', 'load balancer')} yang membagi permintaan.` },
      { t: 'Cache dipasang', html: `Hasil yang sering diminta disimpan di ${ke('cache', 'cache')}, supaya basis data tidak menghitung hal yang sama berulang kali.` }
    ]
  };
})();

const server = L('satu-ke-banyak-server', 'Menambah kapasitas', 'Dari Satu Server ke Banyak Server', 'Memperbesar satu server atau menambah jumlahnya', [
  artikel('Apa itu system design?', `<p><b>System design</b> di sini berarti merancang susunan sebuah sistem supaya tetap cepat dan tetap menyala saat dipakai banyak orang. Yang dirancang adalah bagian-bagiannya (server, basis data, cache, antrean) dan cara bagian itu saling terhubung.</p>
<p>Istilah yang sama dipakai di ${luar('dasar-sistem-informasi/m/p13', 'DSI P13')} untuk salah satu tahap pengembangan sistem informasi. Pembahasan di sini lebih sempit: apa yang terjadi saat jumlah penggunanya bertambah.</p>
<p>Materi ini <b>tambahan di luar modul kuliah</b>. Angka kapasitas di simulasinya adalah contoh yang dibuat sederhana supaya bisa dihitung sendiri. Kemampuan mesin sungguhan harus diukur.</p>`),
  artikel('Dua cara menambah kapasitas', `<p>Satu server hanya sanggup mengerjakan sejumlah permintaan tiap detik. Jumlah itu disebut <b>kapasitas</b>. Kalau yang datang lebih banyak, sisanya menunggu. Antreannya terus bertambah selama yang datang masih lebih banyak daripada yang selesai.</p>
<ul><li><b>Memperbesar satu server</b> (<i>vertical scaling</i>): prosesor dan memorinya ditambah. Kodenya tidak perlu diubah, tetapi ada batas terbesar yang bisa dibeli.</li>
<li><b>Menambah jumlah server</b> (<i>horizontal scaling</i>): beberapa server menjalankan kode yang sama. Jumlahnya bisa terus ditambah, tetapi perlu pembagi permintaan dan data yang bisa dibaca semua server.</li></ul>
<p>Kalau seluruh sistem berhenti hanya karena satu bagian mati, bagian itu disebut <b>single point of failure</b>, atau titik tunggal kegagalan.</p>`),
  simulasi('server', 'Susunan mana yang tetap sanggup?', 'Server kecil sanggup 100 permintaan tiap detik dan server besar 400. Pengguna menyerah kalau menunggu lebih dari 5 detik. Atur jumlah permintaannya, tebak, lalu jalankan 60 detik.'),
  coba([
    { prompt: '<b>150</b> permintaan tiap detik, semua sehat', answer: 'Server kecil gagal melayani 2.200 permintaan', reason: 'Setiap detik ada 50 permintaan yang tidak sempat dikerjakan. Mula-mula hanya menunggu, tetapi antreannya tidak pernah habis. Setelah menunggu lebih dari 5 detik, pengguna mulai menyerah.' },
    { prompt: '<b>300</b> permintaan, satu server mati', answer: 'Hanya 4 server kecil yang selamat', reason: 'Tiga server yang tersisa sanggup 3 × 100 = 300 permintaan tiap detik, pas dengan yang datang. Server besar yang mati tidak punya pengganti.' },
    { prompt: '<b>400</b> permintaan, satu server mati', answer: 'Tidak ada yang sanggup', reason: 'Empat server kecil juga kewalahan, karena yang tersisa hanya sanggup 300. Supaya tahan saat satu server mati, kapasitasnya harus dilebihkan sebanyak satu server.' }
  ]),
  arsitektur,
  tabel('Memperbesar atau menambah', ['Hal', 'Memperbesar satu server', 'Menambah jumlah server'], [
    ['Perubahan kode', 'hampir tidak ada', 'data login dan file unggahan harus bisa dibaca semua server'],
    ['Batas', 'mesin terbesar yang bisa dibeli', 'jauh lebih longgar'],
    ['Kalau satu mesin mati', 'semuanya berhenti', 'server lain melanjutkan'],
    ['Yang ditambahkan', 'tidak ada', 'load balancer dan cara memasang kode ke semua server'],
    ['Cocok untuk', 'langkah pertama, pengguna masih sedikit', 'pengguna banyak, atau sistem tidak boleh berhenti']
  ]),
  salah(`<ul><li><b>Langsung membuat susunan rumit untuk aplikasi kecil.</b> Tugas kuliah atau aplikasi dengan puluhan pengguna cukup memakai satu server. Setiap bagian tambahan juga harus dirawat.</li>
<li><b>Menyimpan session dan file unggahan di satu server.</b> Saat server ditambah, pengguna yang dilayani server lain tiba-tiba dianggap belum login. Simpan di tempat yang bisa dibaca semua server, misalnya basis data. Cara kerja session dibahas di ${luar('jaringan-keamanan-web', 'Jaringan & Keamanan Web')}.</li>
<li><b>Menyediakan kapasitas yang pas-pasan.</b> Empat server yang semuanya sudah penuh tidak akan kuat kalau satu mati.</li></ul>`)
], [
  { q: 'Sebuah server sanggup 100 permintaan tiap detik, tetapi yang datang 150. Apa yang terjadi kalau keadaannya terus begitu?', opts: ['Semua tetap terlayani, hanya sedikit lebih lambat', 'Antreannya terus bertambah sampai pengguna menyerah', 'Server menolak semua permintaan sejak awal', 'Antreannya habis sendiri setelah beberapa detik'], ans: 1, exp: 'Setiap detik tersisa 50 permintaan yang belum dikerjakan, jadi antreannya tidak pernah berkurang selama permintaan tetap 150.' },
  { q: 'Apa keuntungan 4 server kecil dibanding 1 server besar yang kapasitas totalnya sama?', opts: ['Kodenya tidak perlu disesuaikan', 'Tidak perlu load balancer', 'Sebagian layanan tetap berjalan saat satu server mati', 'Setiap permintaan pasti lebih cepat selesai'], ans: 2, exp: 'Kapasitas totalnya sama, tetapi matinya satu server kecil hanya mengurangi seperempat kemampuan.' },
  { q: 'Butuh 300 permintaan tiap detik dan harus tahan saat satu server mati. Berapa server berkapasitas 100 yang paling sedikit?', opts: ['3', '4', '6', '2'], ans: 1, exp: 'Setelah satu mati harus tersisa 300, jadi perlu 3 + 1 = 4 server.' },
  { q: 'Setelah server ditambah, pengguna sering tiba-tiba diminta login lagi. Penyebab yang paling mungkin?', opts: ['Basis datanya kurang index', 'Session disimpan di masing-masing server', 'Server terlalu cepat', 'Alamat situsnya berubah'], ans: 1, exp: 'Permintaan berikutnya bisa dilayani server lain yang tidak mengenal session tadi. Session perlu disimpan di tempat bersama.' }
]);

const lb = L('load-balancer', 'Menambah kapasitas', 'Load Balancer', 'Membagi permintaan ke beberapa server', [
  artikel('Tugas load balancer', `<p><b>Load balancer</b> adalah program atau mesin yang berdiri di depan beberapa server. Semua permintaan masuk lewat dia, lalu diteruskan ke salah satu server. Pengguna hanya melihat satu alamat. Nginx, misalnya, bisa dipakai sebagai load balancer.</p>
<p>Dua cara membagi yang paling umum:</p>
<ul><li><b>Round robin</b>: bergiliran. Server 1, 2, 3, lalu kembali ke 1.</li>
<li><b>Least connection</b>: dikirim ke server yang saat itu sedang menangani paling sedikit permintaan.</li></ul>
<p><b>Health check</b> adalah pemeriksaan berkala apakah sebuah server masih menjawab. Server yang tidak menjawab dilewati sampai pulih.</p>`),
  simulasi('lb', 'Bergiliran atau pilih yang paling sepi?', 'Ada 36 permintaan, satu tiap detik. Yang ringan selesai dalam 2 detik dan yang berat 8 detik. Kedua cara menerima permintaan yang sama.'),
  coba([
    { prompt: '<b>Semua ringan</b>, semua sehat', answer: 'Hasilnya sama', reason: 'Setiap permintaan selesai dalam 2 detik dan server yang sama baru dapat giliran lagi 3 detik kemudian. Tidak ada yang perlu menunggu.' },
    { prompt: '<b>Ada yang berat</b>, semua sehat. Ganti soal beberapa kali', answer: 'Least connection biasanya menang', reason: 'Round robin tetap mengirim ke server yang sedang mengerjakan permintaan berat, padahal server lain sudah kosong.' },
    { prompt: '<b>Server 2 mati</b>, tanpa health check', answer: 'Least connection lebih banyak gagal', reason: 'Server yang mati tidak punya antrean, jadi terlihat paling sepi dan terus dipilih. Round robin hanya kehilangan sekitar sepertiganya.' },
    { prompt: '<b>Server 2 mati, ada health check</b>', answer: 'Yang gagal tinggal beberapa', reason: 'Setelah 3 detik, load balancer tahu server 2 mati dan berhenti mengirim ke sana.' }
  ]),
  { type: 'code', label: 'Contoh', title: 'Load Balancer dengan Nginx', desc: 'Potongan pengaturan. Hapus baris least_conn untuk memakai round robin, karena itu cara bawaannya.', lang: 'text', code: `upstream aplikasi {
    least_conn;
    server 10.0.0.1:8080 max_fails=3 fail_timeout=10s;
    server 10.0.0.2:8080 max_fails=3 fail_timeout=10s;
    server 10.0.0.3:8080 max_fails=3 fail_timeout=10s;
}
server {
    listen 80;
    location / { proxy_pass http://aplikasi; }
}` },
  artikel('Membaca pengaturannya', `<p><code>max_fails=3 fail_timeout=10s</code> artinya: kalau 3 percobaan ke sebuah server gagal dalam 10 detik, server itu dilewati selama 10 detik. Nginx mengetahuinya dari permintaan pengguna yang gagal, jadi ini disebut pemeriksaan <b>pasif</b>. Di simulasi, pemeriksaannya terpisah dari permintaan pengguna (pemeriksaan <b>aktif</b>).</p>`),
  tabel('Memilih cara membagi', ['Cara', 'Cocok saat', 'Perlu diingat'], [
    ['Round robin', 'semua permintaan kira-kira sama berat dan servernya sama kuat', 'tidak melihat server mana yang sedang sibuk'],
    ['Least connection', 'berat permintaannya berbeda-beda', 'menghitung banyaknya permintaan, bukan beratnya'],
    ['Health check', 'selalu dipasang, apa pun cara membaginya', 'butuh waktu untuk menyadari server mati']
  ]),
  salah(`<ul><li><b>Tidak memasang health check.</b> Server yang mati tetap dikirimi permintaan.</li>
<li><b>Hanya punya satu load balancer.</b> Load balancer itu sendiri menjadi titik tunggal kegagalan. Sistem besar menyiapkan cadangannya.</li>
<li><b>Mengira load balancer mempercepat server.</b> Ia hanya membagi pekerjaan. Kalau semua server penuh, yang dibutuhkan adalah kapasitas tambahan atau pekerjaan yang dikurangi.</li></ul>`)
], [
  { q: 'Pada round robin dengan 3 server yang sehat, permintaan ke-5 dikirim ke server berapa?', opts: ['Server 1', 'Server 2', 'Server 3', 'Tergantung server yang kosong'], ans: 1, exp: 'Urutannya 1, 2, 3, 1, 2. Round robin tidak melihat keadaan servernya.' },
  { q: 'Mengapa least connection tanpa health check berbahaya saat sebuah server mati?', opts: ['Server mati terlihat paling sepi sehingga terus dipilih', 'Load balancer ikut mati', 'Permintaan dikirim ke semua server sekaligus', 'Urutan gilirannya menjadi terbalik'], ans: 0, exp: 'Permintaan ke server mati langsung gagal, jadi jumlah permintaan yang sedang ditanganinya selalu nol.' },
  { q: 'Kapan round robin dan least connection cenderung sama hasilnya?', opts: ['Saat ada server yang mati', 'Saat permintaannya sangat berbeda beratnya', 'Saat semua permintaan ringan dan sama berat', 'Saat hanya satu server yang kuat'], ans: 2, exp: 'Kalau semua permintaan sama ringan dan servernya sama kuat, bergiliran sudah menghasilkan pembagian yang adil.' },
  { q: 'Semua server sudah 100% sibuk. Apakah mengganti round robin menjadi least connection menyelesaikan masalah?', opts: ['Ya, karena lebih pintar', 'Tidak, kapasitasnya yang kurang', 'Ya, asal health check dimatikan', 'Ya, karena antreannya hilang'], ans: 1, exp: 'Cara membagi tidak menambah kemampuan server. Tambah server, atau kurangi pekerjaannya, misalnya dengan cache.' }
]);

const cache = L('cache', 'Mengurangi beban basis data', 'Cache', 'Menyimpan hasil yang sering diminta', [
  artikel('Apa itu cache?', `<p><b>Cache</b> adalah tempat simpan sementara yang cepat dibaca. Hasil yang sudah pernah dihitung disimpan di sana, supaya permintaan berikutnya tidak perlu menghitung ulang. Di sisi server, cache biasanya disimpan di memori, misalnya dengan Redis.</p>
<ul><li><b>Cache hit</b>: datanya ada di cache, langsung dijawab.</li>
<li><b>Cache miss</b>: datanya tidak ada. Ambil dari basis data, simpan ke cache, lalu jawab.</li>
<li><b>TTL</b> (<i>time to live</i>): lama sebuah isi boleh disimpan. Setelah itu dibuang.</li>
<li><b>LRU</b> (<i>least recently used</i>): aturan saat cache penuh. Yang dibuang adalah isi yang paling lama tidak dipakai.</li></ul>
<p>Risikonya adalah <b>data lama</b>: data di basis data sudah berubah, tetapi cache masih menyimpan salinan sebelumnya.</p>`),
  simulasi('cache', 'Berapa yang masih sampai ke basis data?', 'Satu orang membuka satu halaman tiap detik selama 60 detik. Jawaban dari cache butuh 5 ms, dari basis data 100 ms. Data halaman A berubah di detik 16 dan 46, halaman B di detik 31.'),
  coba([
    { prompt: 'Beberapa paling ramai, muatan <b>8</b>, TTL <b>60</b>', answer: 'Paling banyak 8 permintaan ke basis data', reason: 'Semua halaman muat dan tidak ada yang kedaluwarsa, jadi setiap halaman hanya diambil sekali. Akibatnya, halaman yang berubah terus ditampilkan dengan data lama.' },
    { prompt: 'Ganti TTL menjadi <b>5</b>', answer: 'Data lama jauh berkurang, basis data lebih sibuk', reason: 'Isi yang sudah lewat 5 detik dibuang dan diambil ulang. Kamu menukar beban basis data dengan data yang lebih baru.' },
    { prompt: '<b>Merata</b>, muatan 2, TTL 60', answer: 'Hampir semuanya tetap ke basis data', reason: 'Delapan halaman berebut dua tempat. Sebuah halaman biasanya sudah tergeser sebelum diminta lagi. Cache paling berguna kalau ada data yang sering diminta ulang.' }
  ]),
  { type: 'code', label: 'Contoh', title: 'Pola Cache-Aside', desc: 'Kode PHP dengan Redis. Fungsi ambilDariDatabase dan simpanKeDatabase dianggap sudah dibuat.', lang: 'php', code: `function ambilJadwal($redis, $prodi) {
    $kunci = "jadwal:" . $prodi;
    $isi = $redis->get($kunci);
    if ($isi !== false) {
        return json_decode($isi, true);          // cache hit
    }
    $data = ambilDariDatabase($prodi);           // cache miss
    $redis->setex($kunci, 60, json_encode($data)); // simpan 60 detik
    return $data;
}

function ubahJadwal($redis, $prodi, $baru) {
    simpanKeDatabase($prodi, $baru);
    $redis->del("jadwal:" . $prodi);             // buang salinan lama
}` },
  artikel('Mengapa salinannya dihapus saat data berubah', `<p>Fungsi <code>ubahJadwal</code> menghapus isi cache setelah menyimpan ke basis data. Permintaan berikutnya menjadi cache miss dan mengambil data terbaru. Cara ini hampir menghilangkan data lama, tetapi TTL tetap dipasang sebagai pengaman, misalnya kalau penghapusannya gagal.</p>`),
  tabel('Data mana yang cocok disimpan di cache', ['Data', 'Cocok?', 'Alasan'], [
    ['Jadwal kuliah, daftar produk', 'ya', 'sering dibaca, jarang berubah'],
    ['Halaman depan situs berita', 'ya, TTL pendek', 'sangat sering dibaca, terlambat beberapa detik tidak masalah'],
    ['Saldo saat membayar, sisa kursi saat memesan', 'tidak untuk mengambil keputusan', 'angkanya harus yang terbaru'],
    ['Hasil yang berbeda untuk setiap orang', 'jarang berguna', 'hampir tidak pernah diminta ulang']
  ]),
  salah(`<ul><li><b>Memakai satu kunci untuk data milik banyak orang.</b> Kalau kuncinya hanya <code>profil</code>, pengguna bisa melihat profil orang lain. Masukkan id pengguna ke kuncinya.</li>
<li><b>Menganggap cache sebagai penyimpanan utama.</b> Isi cache bisa hilang kapan saja. Sumber yang benar tetap basis data.</li>
<li><b>Tidak menghapus salinan saat data berubah.</b> Pengguna mengubah data, menekan simpan, lalu melihat isi yang lama.</li></ul>`)
], [
  { q: 'Apa yang terjadi saat cache miss pada pola cache-aside?', opts: ['Pengguna mendapat pesan gagal', 'Data diambil dari basis data lalu disimpan ke cache', 'Seluruh isi cache dihapus', 'Permintaan menunggu sampai TTL habis'], ans: 1, exp: 'Permintaan itu sedikit lebih lambat, tetapi permintaan berikutnya untuk data yang sama bisa dijawab cache.' },
  { q: 'Cache memuat 2 halaman dan berisi A lalu B. Halaman A dibuka lagi, kemudian halaman C. Dengan LRU, halaman apa yang dibuang?', opts: ['A', 'B', 'C', 'A dan B'], ans: 1, exp: 'Setelah A dibuka lagi, yang paling lama tidak dipakai adalah B.' },
  { q: 'TTL diperpanjang dari 5 detik menjadi 60 detik. Akibatnya?', opts: ['Beban basis data turun, kemungkinan data lama naik', 'Beban basis data naik, data selalu baru', 'Cache menjadi lebih besar', 'Tidak ada yang berubah'], ans: 0, exp: 'Isi yang disimpan lebih lama lebih sering bisa dipakai ulang, tetapi juga lebih mungkin sudah tidak sesuai dengan basis data.' },
  { q: 'Data mana yang paling berisiko kalau keputusan diambil dari cache?', opts: ['Daftar program studi', 'Jadwal kuliah semester ini', 'Sisa kursi saat mengambil kelas', 'Logo kampus'], ans: 2, exp: 'Sisa kursi berubah setiap ada yang mengambil. Menampilkannya dari cache boleh, tetapi keputusan akhirnya harus diperiksa di basis data.' }
]);

const db = L('basis-data-ramai', 'Mengurangi beban basis data', 'Basis Data yang Ramai', 'Index, replikasi, dan sharding', [
  artikel('Urutan yang masuk akal', `<p>Server web mudah ditambah karena kodenya sama. Basis data lebih sulit, karena semua server harus melihat <b>data yang sama</b>. Tiga cara ini biasanya dipertimbangkan berurutan:</p>
<ol><li><b>Index</b>: daftar terurut yang menunjuk ke baris tabel. Tanpa index, basis data membaca seluruh tabel. Dengan index, ia langsung menuju barisnya, mirip ${luar('struktur-data-algoritma/m/pencarian-biner', 'pencarian biner')} dibanding pencarian linear.</li>
<li><b>Replikasi</b>: salinan lengkap basis data di mesin lain. Perubahan ditulis di mesin <b>utama</b>, lalu disalin ke <b>replika</b>. Pekerjaan membaca bisa dibagi ke semuanya.</li>
<li><b>Sharding</b>: datanya <b>dipecah</b>. Misalnya mahasiswa dengan NIM tertentu disimpan di mesin 1 dan lainnya di mesin 2. Setiap mesin hanya memegang sebagian data.</li></ol>
<p>Bedanya: di replikasi semua mesin menyimpan data yang <b>sama</b>, di sharding setiap mesin menyimpan data yang <b>berbeda</b>.</p>`),
  simulasi('db', 'Mesin ditambah, apakah cukup?', 'Satu mesin punya 1.000 satuan kerja tiap detik. Membaca butuh 1 satuan dengan index dan 20 tanpa index. Menulis butuh 3 dengan index dan 2 tanpa index.'),
  coba([
    { prompt: '<b>200</b> permintaan, 90% membaca, <b>tanpa index</b>', answer: 'Tidak ada yang sanggup', reason: 'Satu mesin hanya sanggup 54 permintaan tiap detik, dan tiga shard pun hanya sekitar 164. Pasang index: satu mesin langsung sanggup 833.' },
    { prompt: '<b>1.200</b> permintaan, 90% membaca, dengan index', answer: 'Replika dan shard sanggup', reason: 'Hampir semuanya membaca, dan membaca bisa dibagi ke tiga mesin.' },
    { prompt: '<b>1.000</b> permintaan, <b>90% menulis</b>, dengan index', answer: 'Hanya shard', reason: 'Setiap perubahan harus ditulis di semua replika. Tiga mesin dengan replika hanya sanggup 365 permintaan, padahal satu mesin saja sudah 357. Shard membagi pekerjaan menulis.' },
    { prompt: '<b>300</b> permintaan, <b>90% menulis</b>. Bandingkan dengan dan tanpa index', answer: 'Dengan index satu mesin cukup, tanpa index tidak', reason: 'Index membuat setiap penulisan sedikit lebih berat (3 satuan, bukan 2). Tetapi pencarian yang hanya 10% itu turun dari 20 satuan menjadi 1, jadi totalnya tetap lebih ringan.' }
  ]),
  { type: 'code', label: 'Contoh', title: 'Memasang Index dan Memeriksanya', desc: 'EXPLAIN menunjukkan rencana basis data sebelum kueri dijalankan.', lang: 'sql', code: `-- Sebelum: basis data membaca seluruh tabel
EXPLAIN SELECT * FROM jadwal WHERE id_prodi = 'TI';

CREATE INDEX idx_jadwal_prodi ON jadwal (id_prodi);

-- Sesudah: kolom key pada hasil EXPLAIN berisi idx_jadwal_prodi kalau index-nya dipakai
EXPLAIN SELECT * FROM jadwal WHERE id_prodi = 'TI';` },
  artikel('Harga yang dibayar', `<ul><li><b>Index</b> memakan tempat dan membuat INSERT, UPDATE, dan DELETE sedikit lebih lambat. Pasang di kolom yang sering dipakai di WHERE, JOIN, atau ORDER BY, bukan di semua kolom.</li>
<li><b>Replika</b> bisa terlambat. Di MySQL, penyalinannya bawaannya <b>asinkron</b>: mesin utama tidak menunggu replika selesai menyalin. Pengguna yang baru menyimpan data bisa sesaat melihat data lama kalau pembacaannya diarahkan ke replika.</li>
<li><b>Shard</b> menyulitkan kueri yang tidak menyebut kunci pembaginya. Kalau datanya dibagi menurut NIM, mencari menurut nama harus bertanya ke semua mesin. JOIN antar mesin juga lebih rumit.</li></ul>`),
  tabel('Index, replika, atau shard', ['Cara', 'Menolong saat', 'Tidak menolong saat', 'Kerumitan'], [
    ['Index', 'pencarian membaca seluruh tabel', 'kolomnya tidak pernah dipakai untuk mencari', 'rendah'],
    ['Replika', 'jauh lebih banyak membaca daripada menulis', 'yang banyak adalah menulis', 'sedang'],
    ['Shard', 'menulis terlalu banyak, atau data tidak muat di satu mesin', 'kuerinya sering menyentuh semua data', 'tinggi']
  ]),
  salah(`<ul><li><b>Menambah mesin sebelum memeriksa index.</b> Di simulasi, satu index lebih menolong daripada dua mesin tambahan.</li>
<li><b>Menganggap replika sebagai cadangan data.</b> <code>DELETE</code> yang salah ikut disalin ke replika. Cadangan (<i>backup</i>) harus dibuat terpisah.</li>
<li><b>Memecah data terlalu cepat.</b> Sharding sulit dibatalkan. Coba index, cache, dan replika lebih dulu.</li></ul>`)
], [
  { q: 'Sebuah kueri pencarian lambat karena membaca seluruh tabel. Apa yang diperiksa lebih dulu?', opts: ['Menambah replika', 'Memecah data menjadi shard', 'Index di kolom yang dicari', 'Mengganti bahasa pemrograman'], ans: 2, exp: 'Index mengurangi pekerjaan setiap pencarian. Menambah mesin hanya membagi pekerjaan yang tetap boros.' },
  { q: 'Apa perbedaan replikasi dan sharding?', opts: ['Replikasi menyalin data yang sama, sharding memecah data', 'Replikasi memecah data, sharding menyalinnya', 'Keduanya sama, hanya beda nama', 'Replikasi hanya untuk server web'], ans: 0, exp: 'Setiap replika punya data lengkap. Setiap shard hanya memegang sebagian.' },
  { q: 'Aplikasi pencatat sensor hampir selalu menulis data baru. Mengapa replika kurang menolong?', opts: ['Replika tidak bisa menyimpan angka', 'Setiap data baru tetap ditulis di semua mesin', 'Replika menghapus data lama', 'Sensor tidak mengenal replika'], ans: 1, exp: 'Yang terbagi hanya pekerjaan membaca. Pekerjaan menulis diulang di mesin utama dan semua replika.' },
  { q: 'Pengguna mengubah nama, lalu halamannya masih menampilkan nama lama selama sesaat. Dengan replikasi asinkron, penyebabnya?', opts: ['Index-nya rusak', 'Data ditulis ke shard yang salah', 'Pembacaan diarahkan ke replika yang belum selesai menyalin', 'Browser menolak data baru'], ans: 2, exp: 'Replika bisa tertinggal dari mesin utama. Untuk data yang baru saja diubah pengguna, pembacaan bisa diarahkan ke mesin utama.' }
]);

const antrean = L('antrean-pesan', 'Menunda pekerjaan berat', 'Antrean Pesan', 'Pekerjaan berat dikerjakan belakangan', [
  artikel('Mengapa perlu antrean', `<p>Setelah menekan tombol pesan, pengguna sebenarnya hanya perlu tahu pesanannya tercatat. Mengirim email, membuat PDF, atau mengecilkan foto bisa dikerjakan sesudahnya.</p>
<p><b>Antrean pesan</b> (<i>message queue</i>) menampung pekerjaan seperti itu:</p>
<ul><li><b>Producer</b>: bagian yang memasukkan pesan, misalnya server web yang menulis "kirim email untuk pesanan 1024".</li>
<li><b>Queue</b>: tempat pesan menunggu, urut dari yang pertama masuk. Idenya sama dengan ${luar('struktur-data-algoritma/m/queue', 'queue')} di Struktur Data.</li>
<li><b>Worker</b> atau <i>consumer</i>: program terpisah yang mengambil pesan dan mengerjakannya.</li></ul>
<p>RabbitMQ adalah salah satu program antrean yang banyak dipakai.</p>`),
  simulasi('antrean', 'Pesanan membludak di 5 detik pertama', 'Setiap pengirim sanggup 10 email tiap detik. Tanpa antrean, pengguna menunggu sampai emailnya terkirim, dan menyerah setelah lebih dari 5 detik.'),
  coba([
    { prompt: '<b>40</b> pesanan, <b>1</b> pengirim, lancar', answer: '100 pesanan gagal tanpa antrean, 0 dengan antrean', reason: 'Dalam 5 detik datang 200 pesanan, tetapi hanya 10 email terkirim tiap detik. Dengan antrean, email terakhir terlambat 15 detik, tetapi tidak ada pesanan yang hilang.' },
    { prompt: '40 pesanan, 1 pengirim, <b>layanan email mati 10 detik</b>', answer: 'Dengan antrean tetap 0 yang gagal', reason: 'Pesannya menunggu sampai layanan email hidup lagi. Yang paling terlambat datang 25 detik sesudah pesanannya.' },
    { prompt: 'Ubah pengirim dari 1 menjadi <b>3</b>, lancar', answer: 'Email paling terlambat hanya 2 detik', reason: 'Antrean tidak mempercepat pekerjaan. Yang mempercepat adalah jumlah pengirimnya, dan jumlah itu bisa ditambah tanpa mengubah server web.' }
  ]),
  { type: 'duel', label: 'Duel', title: 'Langsung Dikerjakan vs Lewat Antrean', desc: 'Satu orang memesan. Menyimpan pesanan butuh 50 ms, mencatat pesan ke antrean 5 ms, dan mengirim email 2.000 ms.',
    q: 'Berapa lama pengguna menunggu jawaban kalau memakai antrean?', opts: ['55 ms', '2.050 ms', '2.055 ms'], ans: 0, nama: ['Langsung', 'Lewat antrean'], menang: 1,
    langkah: [
      { say: 'Pesanan disimpan ke basis data. Keduanya sama.', a: 'Simpan pesanan', kiri: '50 ms', kanan: '50 ms' },
      { say: 'Cara langsung mengirim email sekarang juga. Cara antrean hanya mencatat pesan.', a: 'Urusan email', kiri: 'kirim, 2.000 ms', kanan: 'catat pesan, 5 ms' },
      { say: 'Pengguna baru mendapat jawaban setelah semua langkah sebelumnya selesai.', a: 'Pengguna menerima jawaban', kiri: 'setelah 2.050 ms', kanan: 'setelah 55 ms' },
      { say: 'Worker mengambil pesan dan mengirim emailnya. Pengguna sudah melanjutkan kegiatannya.', a: 'Email terkirim', kiri: 'sudah terkirim', kanan: 'dikerjakan worker, 2.000 ms' }
    ],
    why: 'Pengguna hanya menunggu 50 + 5 = 55 ms. Emailnya sendiri tidak lebih cepat: tetap butuh 2.000 ms, hanya dikerjakan di belakang.' },
  tabel('Mana yang masuk antrean', ['Pekerjaan', 'Antrean?', 'Alasan'], [
    ['Mengirim email atau notifikasi', 'ya', 'pengguna tidak perlu menunggunya'],
    ['Membuat laporan PDF besar', 'ya', 'butuh waktu lama, hasilnya bisa diberitahukan nanti'],
    ['Memeriksa kata sandi saat login', 'tidak', 'hasilnya dibutuhkan saat itu juga'],
    ['Memastikan kursi masih ada', 'biasanya tidak', 'pengguna perlu jawaban pasti sebelum lanjut']
  ]),
  salah(`<ul><li><b>Mengira satu pesan hanya diproses sekali.</b> Kalau worker mati sebelum melapor selesai, pesan yang sama bisa dikirim ulang. Buat pekerjaannya aman diulang, misalnya dengan mencatat bahwa email pesanan 1024 sudah dikirim.</li>
<li><b>Tidak memantau panjang antrean.</b> Kalau pesan yang masuk selalu lebih banyak daripada yang selesai, antreannya bertambah terus. Tambah worker.</li>
<li><b>Menulis "email sudah dikirim" kepada pengguna.</b> Yang benar: email <b>akan</b> dikirim.</li></ul>`)
], [
  { q: 'Apa manfaat utama antrean pesan bagi pengguna?', opts: ['Email terkirim lebih cepat', 'Pengguna tidak menunggu pekerjaan berat selesai', 'Basis data tidak diperlukan lagi', 'Semua pekerjaan selesai bersamaan'], ans: 1, exp: 'Pekerjaannya tetap butuh waktu yang sama. Yang berubah, pengguna tidak ikut menunggu.' },
  { q: 'Pesan yang masuk 30 tiap detik, dan satu worker sanggup 10 tiap detik. Paling sedikit berapa worker supaya antreannya tidak terus bertambah?', opts: ['1', '2', '3', '10'], ans: 2, exp: 'Tiga worker sanggup 3 × 10 = 30 pesan tiap detik, sama dengan yang masuk.' },
  { q: 'Pekerjaan mana yang tidak cocok dimasukkan ke antrean?', opts: ['Mengirim notifikasi', 'Mengecilkan foto profil', 'Memeriksa kata sandi saat login', 'Membuat laporan bulanan'], ans: 2, exp: 'Login tidak bisa dilanjutkan sebelum hasil pemeriksaannya diketahui.' },
  { q: 'Mengapa pekerjaan di worker sebaiknya aman kalau diulang?', opts: ['Karena pesan yang sama bisa diproses lebih dari sekali', 'Karena worker selalu mengerjakan dua kali', 'Karena antrean menghapus semua pesan', 'Supaya pengguna bisa menekan tombol berkali-kali'], ans: 0, exp: 'Kalau worker mati di tengah jalan, antrean mengirim ulang pesannya supaya tidak hilang.' }
]);

const krs = L('studi-kasus-krs', 'Studi kasus', 'Studi Kasus: KRS Online', 'Merancang sistem yang diserbu di hari pertama', [
  artikel('Masalahnya', `<p>KRS dibuka pukul 08.00. Ribuan mahasiswa membuka jadwal pada saat yang sama, lalu berebut kelas. Sesudahnya, sistem hampir tidak dipakai sampai semester berikutnya.</p>
<p>Sebelum memilih alat, jawab tiga pertanyaan:</p>
<ol><li><b>Berapa yang datang?</b> Di simulasi ini 1.000 permintaan tiap detik selama 20 detik, lalu 500, lalu 200.</li>
<li><b>Apa yang diminta?</b> 80% hanya <b>melihat</b> jadwal, 20% <b>mengambil</b> kelas. Setiap pengambilan juga mengirim email bukti.</li>
<li><b>Bagian mana yang paling dulu sesak?</b> Bagian itu disebut <b>bottleneck</b>. Memperbaiki bagian lain tidak ada gunanya sebelum yang ini beres.</li></ol>`),
  simulasi('krs', 'Rancang dengan 10 koin', 'Satu server web sanggup 150 permintaan tiap detik, dan pengiriman email 50 tiap detik. Basis datanya sama dengan simulasi sebelumnya. Cache menjawab 90% permintaan melihat jadwal. Pilih bagiannya, lalu lihat siapa yang sesak.'),
  coba([
    { prompt: 'Jalankan <b>pengaturan awal</b>: 4 server web, tanpa yang lain', answer: 'Basis data yang paling sesak', reason: 'Setiap kali jadwal dibuka, seluruh tabel dibaca. Memasang index gratis dan langsung menghilangkan masalah ini.' },
    { prompt: 'Index terpasang, server web dijadikan <b>7</b>', answer: 'Masih gagal di basis data dan email', reason: 'Server web tidak lagi menahan permintaan, jadi semuanya sampai ke bagian berikutnya. Yang sesak berpindah.' },
    { prompt: 'Cari rancangan <b>termurah</b> yang melayani semuanya', answer: '9 koin', reason: 'Ada dua: 6 server web + index + antrean, ditambah cache <b>atau</b> 1 replika. Enam server hanya sanggup 900 tiap detik, jadi ada yang menunggu sampai 3 detik, tetapi tidak ada yang menyerah.' }
  ]),
  { type: 'duel', label: 'Duel', title: 'Rebutan Kursi Terakhir', desc: 'Kelas Basis Data tinggal 1 kursi. Ani dan Budi menekan tombol ambil pada saat yang hampir sama.',
    q: 'Berapa orang yang mendapat kursi terakhir dengan cara "baca dulu, baru kurangi"?', opts: ['Tidak ada', '1 orang', '2 orang'], ans: 2, nama: ['Baca dulu, baru kurangi', 'Periksa sambil mengurangi'], menang: 1,
    langkah: [
      { say: 'Permintaan Ani sampai lebih dulu.', a: 'Ani', kiri: 'membaca sisa = 1', kanan: 'UPDATE … WHERE sisa > 0, 1 baris berubah' },
      { say: 'Permintaan Budi sampai sebelum urusan Ani selesai.', a: 'Budi', kiri: 'membaca sisa = 1 juga', kanan: 'menunggu, lalu UPDATE, 0 baris berubah' },
      { say: 'Setiap permintaan memutuskan berdasarkan yang dilihatnya.', a: 'Keputusan', kiri: 'Ani boleh, Budi boleh', kanan: 'Ani dapat, Budi diberi tahu penuh' },
      { say: 'Jumlah kursi yang tersimpan setelah keduanya selesai.', a: 'Sisa kursi', kiri: '-1', kanan: '0' }
    ],
    why: 'Di cara pertama ada jeda antara membaca dan mengurangi. Dalam jeda itu, Budi masih melihat angka lama. Kesalahan seperti ini disebut <strong>race condition</strong>. Di cara kedua, memeriksa dan mengurangi terjadi dalam satu perintah. Basis data mengunci baris itu, jadi perintah Budi baru berjalan setelah perintah Ani selesai.' },
  { type: 'code', label: 'Contoh', title: 'Mengambil Kursi dengan Aman', desc: 'Kode PHP dengan PDO. Kedua perintah dibungkus transaksi supaya berhasil bersama atau batal bersama.', lang: 'php', code: `$db->beginTransaction();
try {
    $ambil = $db->prepare("UPDATE kelas SET sisa = sisa - 1 WHERE id_kelas = ? AND sisa > 0");
    $ambil->execute([$idKelas]);
    if ($ambil->rowCount() === 0) {
        $db->rollBack();
        return "Kelas sudah penuh";
    }
    $catat = $db->prepare("INSERT INTO krs (nim, id_kelas) VALUES (?, ?)");
    $catat->execute([$nim, $idKelas]);
    $db->commit();
    return "Kelas berhasil diambil";
} catch (Exception $e) {
    $db->rollBack();
    throw $e;
}` },
  artikel('Cache tidak boleh memutuskan', `<p>Halaman jadwal boleh menampilkan sisa kursi dari cache. Angkanya bisa terlambat beberapa detik, dan itu tidak masalah karena hanya untuk dilihat. Yang memutuskan siapa mendapat kursi tetap perintah UPDATE di basis data.</p>
<p>Supaya satu mahasiswa tidak tercatat dua kali di kelas yang sama, pasang juga kunci unik pada pasangan <code>(nim, id_kelas)</code> di tabel <code>krs</code>.</p>`),
  tabel('Dari gejala ke bagian yang dipasang', ['Gejala', 'Periksa', 'Pelajaran'], [
    ['Server web 100% sibuk', 'tambah server, bagi dengan load balancer', '1 dan 2'],
    ['Satu server mati, situs ikut mati', 'server cadangan dan health check', '1 dan 2'],
    ['Data yang sama dibaca berulang kali', 'cache', '3'],
    ['Pencarian lambat', 'index', '4'],
    ['Basis data sibuk karena banyak yang membaca', 'cache, lalu replika', '3 dan 4'],
    ['Basis data sibuk karena banyak yang menulis', 'shard, kalau cara lain sudah dicoba', '4'],
    ['Pengguna menunggu email atau PDF', 'antrean pesan', '5'],
    ['Stok atau kursi menjadi negatif', 'periksa dan ubah dalam satu perintah', '6']
  ]),
  salah(`<ul><li><b>Memasang semua alat sekaligus.</b> Cari bottleneck-nya dulu, perbaiki satu, lalu ukur lagi.</li>
<li><b>Hanya menguji dengan satu pengguna.</b> Race condition dan antrean baru muncul saat banyak permintaan datang bersamaan.</li>
<li><b>Lupa menanyakan pola pemakaiannya.</b> KRS ramai beberapa jam saja. Menyewa server tambahan khusus untuk hari itu bisa lebih hemat daripada membelinya.</li></ul>`)
], [
  { q: 'Apa yang dimaksud bottleneck?', opts: ['Bagian yang paling mahal', 'Bagian yang paling dulu sesak dan menahan seluruh sistem', 'Bagian yang paling jarang dipakai', 'Bagian yang dipasang terakhir'], ans: 1, exp: 'Kecepatan seluruh sistem dibatasi bagian itu. Menambah kemampuan di tempat lain tidak terasa sebelum bagian itu diperbaiki.' },
  { q: 'Setelah server web ditambah, basis data yang tadinya aman menjadi sesak. Mengapa?', opts: ['Server web baru merusak basis data', 'Index terhapus sendiri', 'Permintaan yang tadinya tertahan di server web sekarang sampai ke basis data', 'Pengguna bertambah karena servernya bertambah'], ans: 2, exp: 'Bottleneck berpindah ke bagian berikutnya. Karena itu, pengukuran perlu diulang setelah setiap perbaikan.' },
  { q: 'Perintah mana yang mencegah kursi menjadi negatif saat dua orang berebut?', opts: ['SELECT sisa, lalu UPDATE sisa = sisa - 1', 'UPDATE kelas SET sisa = sisa - 1 WHERE id_kelas = ? AND sisa > 0', 'UPDATE kelas SET sisa = 0', 'DELETE FROM kelas WHERE sisa = 1'], ans: 1, exp: 'Syarat sisa > 0 diperiksa dalam perintah yang sama dengan pengurangannya, jadi tidak ada jeda untuk disela.' },
  { q: 'Sisa kursi di halaman jadwal diambil dari cache. Bagaimana cara yang aman?', opts: ['Tidak boleh sama sekali', 'Boleh ditampilkan, tetapi keputusan akhirnya diperiksa di basis data', 'Boleh, dan keputusan juga diambil dari cache', 'Boleh kalau TTL-nya satu hari'], ans: 1, exp: 'Angka yang ditampilkan boleh sedikit terlambat. Yang menentukan siapa mendapat kursi harus data terbaru.' }
]);

module.exports = {
  id: 'system-design', nama: 'System Design', jalur: true,
  ket: 'Merancang sistem yang dipakai banyak orang: server, load balancer, cache, basis data, antrean pesan, dan studi kasus KRS online. Tambahan di luar modul kuliah.',
  meetings: [server, lb, cache, db, antrean, krs].map((m, i) => ({ ...m, nomor: i + 1 }))
};
