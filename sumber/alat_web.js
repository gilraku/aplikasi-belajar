// Section "Alat Kerja Web": pelajaran mandiri di luar jadwal kuliah tentang alat yang dipakai setiap kali membuat web.
// Tidak ada di modul PWD semester ini, tetapi terpakai terus saat mengerjakan tugas HTML/CSS/JS/PHP.
// Lab-nya tiruan yang berjalan di halaman (blok http-lab, devtools-lab, git-lab di web/src/scripts/web-lab.js).
const A = (title, html, label) => ({ type: 'article', label, title, html });
const tbl = (title, headers, rows, label) => ({ type: 'table', label: label || 'Ringkasan', title, headers, rows });
const salah = html => ({ type: 'callout', tone: 'rose', heading: 'Kekeliruan yang sering terjadi', html });
const L = (id, bab, judul, ket, materi, quiz) => ({ id, nomor: 0, bab, judul, ket, ujian: 'Latihan', materi, cheatsheet: [], simulator: [], flashcards: [], quiz });
const code = (title, file, src, note) => ({ type: 'code', lang: 'text', label: 'Contoh', title, file, code: src, note });
const pick = (...s) => s;

const AW = {
  id: 'alat-kerja-web', nama: 'Alat Kerja Web', jalur: true,
  ket: 'Pelajaran mandiri di luar jadwal kuliah: cara browser dan server berbicara (HTTP), DevTools untuk mencari kesalahan, dan Git untuk menyimpan riwayat kode. Semua lab berjalan di halaman ini, jadi aman dicoba.',
  meetings: [
    // ======================= WEB =======================
    L('cara-kerja-web', 'Web', 'Cara Kerja Web: HTTP', 'URL, DNS, request dan response, status code', [
      A('Apa yang terjadi saat alamat diketik', `<p>Setiap kali kamu membuka sebuah halaman, browser dan server bercakap-cakap dengan aturan yang sama, yaitu <b>HTTP</b> (HyperText Transfer Protocol). Urutannya:</p>
<ol><li><b>Membaca URL.</b> Contoh <code>https://siakad.kampus.ac.id/jadwal.php?smt=1</code> terdiri dari <b>protokol</b> (<code>https</code>), <b>domain</b> (<code>siakad.kampus.ac.id</code>), <b>path</b> (<code>/jadwal.php</code>), dan <b>query</b> (<code>?smt=1</code>, data tambahan berpasangan nama=nilai).</li>
<li><b>DNS.</b> Komputer hanya mengenal alamat IP, jadi browser bertanya ke DNS: "IP siakad.kampus.ac.id berapa?" Jawabannya misalnya <code>103.20.11.5</code>.</li>
<li><b>Request.</b> Browser mengirim permintaan ke server itu, berisi <b>method</b> (GET, POST), path, dan header.</li>
<li><b>Server memproses.</b> Untuk berkas biasa (HTML, CSS, gambar), server tinggal mengirim isinya. Untuk PHP, server menjalankan kodenya dulu, misalnya mengambil data dari MySQL, lalu mengirim HTML hasilnya.</li>
<li><b>Response.</b> Server membalas dengan <b>status code</b>, header, dan isi. Browser lalu menampilkan HTML, dan untuk setiap CSS, JS, dan gambar yang disebut di HTML itu, browser mengirim request baru.</li></ol>
<p>Jadi satu halaman biasanya terdiri dari belasan request. Semuanya bisa dilihat di panel Network pada pelajaran <a href="#/c/alat-kerja-web/m/devtools">DevTools</a>.</p>`, 'Alurnya'),
      A('GET dan POST', `<p><b>Method</b> memberi tahu server apa yang diminta:</p>
<ul><li><b>GET</b>: meminta data. Datanya ikut di URL sebagai query, jadi terlihat, tersimpan di riwayat, dan bisa di-bookmark. Dipakai untuk membuka halaman, mencari, dan menyaring.</li>
<li><b>POST</b>: mengirim data untuk diproses atau disimpan. Datanya ada di <b>badan</b> (body) request, tidak di URL. Dipakai untuk login, mendaftar, dan mengunggah.</li></ul>
<p>Ini yang dibahas di form PHP pada <a href="#/c/pemrograman-web-dinamis/m/p11">PWD P11</a>: <code>$_GET</code> membaca data dari query, <code>$_POST</code> membaca data dari badan request. POST tidak membuat data menjadi rahasia. Yang mengenkripsinya adalah <b>HTTPS</b>.</p>
<p><b>HTTPS</b> adalah HTTP yang dibungkus enkripsi (TLS). Orang yang menyadap jaringan Wi-Fi yang sama hanya melihat data acak. Tanpa HTTPS, kata sandi yang dikirim dengan POST tetap bisa dibaca.</p>`, 'Method'),
      { type: 'http-lab', label: 'Lab HTTP', title: 'Tebak jawaban server', desc: 'Pilih satu permintaan. Baca request-nya, tebak status code yang dibalas server, lalu lihat response lengkap beserta alasannya.',
        cases: [
          { label: 'Buka halaman jadwal', req: { method: 'GET', url: '/jadwal.html', host: 'siakad.kampus.ac.id', headers: [['Accept', 'text/html']] },
            status: '200 OK', opts: pick('200 OK', '302 Found', '404 Not Found', '500 Internal Server Error'),
            res: { headers: [['Content-Type', 'text/html; charset=utf-8'], ['Content-Length', '4130']], body: '<!DOCTYPE html>\n<html lang="id">\n<head><title>Jadwal Kuliah</title>…' },
            why: 'Berkasnya ada dan boleh dibuka siapa saja, jadi server membalas <b>200 OK</b> beserta isi HTML-nya. Header <code>Content-Type</code> memberi tahu browser bahwa isinya HTML.' },
          { label: 'Gambar logo tidak muncul', req: { method: 'GET', url: '/img/Logo.png', host: 'siakad.kampus.ac.id', headers: [['Accept', 'image/png']] },
            status: '404 Not Found', opts: pick('200 OK', '403 Forbidden', '404 Not Found', '500 Internal Server Error'),
            res: { headers: [['Content-Type', 'text/html']], body: '<h1>Not Found</h1>\nThe requested URL was not found on this server.' },
            why: 'Di server namanya <code>logo.png</code> (huruf kecil). Server hosting umumnya Linux, yang membedakan huruf besar dan kecil, jadi <code>Logo.png</code> dianggap berkas lain. Di laptop Windows berkas yang sama tetap tampil, karena Windows tidak membedakannya. Ini penyebab klasik "di laptop jalan, setelah diunggah gambarnya hilang".' },
          { label: 'Kirim form login', req: { method: 'POST', url: '/login.php', host: 'siakad.kampus.ac.id', headers: [['Content-Type', 'application/x-www-form-urlencoded']], body: 'nim=2601011&sandi=rahasia123' },
            status: '302 Found', opts: pick('200 OK', '302 Found', '403 Forbidden', '404 Not Found'),
            res: { headers: [['Location', '/dasbor.php'], ['Set-Cookie', 'PHPSESSID=8f2c…; HttpOnly']] },
            why: 'Setelah login berhasil, PHP biasanya memanggil <code>header("Location: dasbor.php")</code>. Server membalas <b>302</b> beserta alamat tujuan, lalu browser otomatis membuka alamat itu dengan GET. Pola ini mencegah form terkirim ulang ketika halaman di-refresh. <code>Set-Cookie</code> menyimpan tanda sesi supaya server ingat kamu sudah login.' },
          { label: 'Buka halaman admin', req: { method: 'GET', url: '/admin/nilai.php', host: 'siakad.kampus.ac.id', headers: [['Cookie', 'PHPSESSID=8f2c…']] },
            status: '403 Forbidden', opts: pick('200 OK', '403 Forbidden', '404 Not Found', '500 Internal Server Error'),
            res: { headers: [['Content-Type', 'text/html']], body: 'Akses ditolak: halaman ini hanya untuk admin.' },
            why: 'Server mengenali sesimu, tetapi akunmu mahasiswa, bukan admin. <b>403 Forbidden</b> berarti "aku tahu kamu siapa, dan kamu tidak boleh masuk". Bandingkan dengan <b>401 Unauthorized</b>, yang berarti server belum tahu kamu siapa dan kamu perlu login dulu.' },
          { label: 'Kode PHP salah', req: { method: 'GET', url: '/krs.php', host: 'siakad.kampus.ac.id' },
            status: '500 Internal Server Error', opts: pick('200 OK', '404 Not Found', '403 Forbidden', '500 Internal Server Error'),
            res: { headers: [['Content-Type', 'text/html']], body: 'Fatal error: Uncaught mysqli_sql_exception:\nAccess denied for user \'root\'@\'localhost\'' },
            why: 'Berkasnya ada, tetapi kodenya gagal saat dijalankan. Di sini kata sandi MySQL di <code>koneksi.php</code> tidak cocok dengan server. Kode 5xx berarti kesalahan ada di sisi server, bukan di permintaanmu. Mengulang request tidak akan menolong, kodenya yang harus diperbaiki.' },
          { label: 'Alamat lama tanpa https', req: { method: 'GET', url: '/', host: 'kampus.ac.id' },
            status: '301 Moved Permanently', opts: pick('200 OK', '301 Moved Permanently', '404 Not Found', '500 Internal Server Error'),
            res: { headers: [['Location', 'https://kampus.ac.id/']] },
            why: 'Server menyuruh pindah selamanya ke alamat <code>https://</code>. Bedanya dengan 302: <b>301</b> berarti permanen, sehingga browser dan mesin pencari mengingat alamat barunya. 302 hanya sementara, seperti sesudah login.' }
        ] },
      tbl('Status code yang paling sering ditemui', ['Kode', 'Arti', 'Biasanya karena'], [
        ['<b>200</b> OK', 'Berhasil', 'Halaman atau berkas ditemukan dan dikirim'],
        ['<b>201</b> Created', 'Data baru berhasil dibuat', 'Respons API setelah POST menyimpan data'],
        ['<b>301</b> Moved Permanently', 'Pindah alamat selamanya', 'http dialihkan ke https, domain lama ke domain baru'],
        ['<b>302</b> Found', 'Pindah sementara', 'Setelah login atau setelah form disimpan (<code>header("Location: …")</code>)'],
        ['<b>304</b> Not Modified', 'Pakai salinan yang ada', 'Browser masih menyimpan berkas yang sama di cache'],
        ['<b>400</b> Bad Request', 'Permintaan tidak bisa dipahami', 'Format data yang dikirim salah'],
        ['<b>401</b> Unauthorized', 'Belum login', 'Halaman butuh login, tetapi belum ada sesi'],
        ['<b>403</b> Forbidden', 'Tidak punya izin', 'Sudah dikenali, tetapi hak aksesnya tidak cukup'],
        ['<b>404</b> Not Found', 'Tidak ditemukan', 'Salah ketik path, huruf besar/kecil, berkas belum diunggah'],
        ['<b>500</b> Internal Server Error', 'Kode server gagal', 'Fatal error PHP, koneksi database gagal'],
        ['<b>503</b> Service Unavailable', 'Server sedang tidak bisa melayani', 'Pemeliharaan atau terlalu banyak pengunjung']
      ], 'Status code'),
      salah(`<ul><li><b>Menganggap POST lebih aman dari GET.</b> POST hanya memindahkan data dari URL ke badan request. Yang membuatnya tidak bisa dibaca orang lain adalah HTTPS.</li>
<li><b>Menyalahkan browser untuk 500.</b> Kode 5xx berarti kode di server yang gagal. Lihat log error PHP atau aktifkan <code>display_errors</code> di komputer sendiri.</li>
<li><b>Mengira 404 berarti server mati.</b> Server hidup dan menjawab, hanya berkas yang diminta tidak ada. Kalau server benar-benar mati, browser tidak mendapat status code sama sekali.</li>
<li><b>Nama berkas beda huruf besar/kecil.</b> Aman di Windows, tetapi 404 di hosting Linux. Biasakan semua nama berkas memakai huruf kecil.</li>
<li><b>Mengirim kata sandi lewat GET.</b> Kata sandinya ikut tercatat di URL, riwayat browser, dan log server.</li></ul>`)
    ], [
      { q: 'Server membalas 404. Artinya…', opts: ['Berkas yang diminta tidak ditemukan', 'Server mati', 'Kode PHP gagal', 'Belum login'], ans: 0, exp: '404 Not Found: server menjawab, tetapi path yang diminta tidak ada.' },
      { q: 'Data form yang dikirim dengan method GET terletak di…', opts: ['URL (query string)', 'Badan request', 'Cookie', 'Header Location'], ans: 0, exp: 'GET menaruh data di URL, misalnya ?nim=123. POST menaruhnya di badan request.' },
      { q: 'Yang membuat data login tidak bisa dibaca orang yang menyadap jaringan adalah…', opts: ['HTTPS', 'Method POST', 'Status code 200', 'DNS'], ans: 0, exp: 'HTTPS mengenkripsi seluruh percakapan. POST tanpa HTTPS tetap bisa dibaca.' },
      { q: 'Tugas DNS adalah…', opts: ['Menerjemahkan nama domain menjadi alamat IP', 'Menjalankan kode PHP', 'Menyimpan cookie', 'Mengenkripsi data'], ans: 0, exp: 'DNS menjawab pertanyaan "IP domain ini berapa?".' },
      { q: 'Kode 5xx menunjukkan kesalahan di…', opts: ['Sisi server', 'Sisi browser', 'Jaringan Wi-Fi', 'Nama domain'], ans: 0, exp: '4xx = permintaan yang bermasalah, 5xx = server gagal memprosesnya.' }
    ]),
    L('devtools', 'Web', 'DevTools Browser', 'Elements, Console, Network untuk mencari kesalahan', [
      A('Alat bawaan setiap browser', `<p><b>DevTools</b> (Developer Tools) adalah alat bawaan Chrome, Edge, dan Firefox untuk melihat isi halaman yang sedang dibuka: HTML-nya, CSS yang berlaku, pesan error JavaScript, dan semua request ke server. Ini alat pertama yang dibuka saat halamanmu tidak tampil seperti yang diharapkan.</p>
<p><b>Cara membuka</b> di laptop: tekan <kbd>F12</kbd> atau <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> (di Mac <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>I</kbd>). Bisa juga dengan klik kanan pada bagian halaman lalu pilih <b>Inspect</b> (Periksa). Cara ini langsung menyorot elemen yang diklik. Browser HP tidak punya DevTools, jadi pakai laptop.</p>
<p>Tiga panel yang paling sering dipakai:</p>
<ul><li><b>Elements</b>: pohon HTML halaman dan CSS yang berlaku untuk elemen yang dipilih. Aturan CSS bisa dimatikan atau nilainya diubah langsung untuk mencoba. Perubahannya hilang saat halaman dimuat ulang, jadi salin yang berhasil ke berkas CSS-mu.</li>
<li><b>Console</b>: pesan error JavaScript (merah) dan tempat menjalankan perintah JavaScript pada halaman itu. Hasil <code>console.log()</code> di kodemu muncul di sini.</li>
<li><b>Network</b>: daftar semua berkas yang diminta halaman, lengkap dengan status code-nya. Berkas yang gagal (404, 500) ditandai merah.</li></ul>`, 'Pengertian'),
      { type: 'devtools-lab', label: 'Lab DevTools', title: 'Periksa halaman yang bermasalah', desc: 'Halaman jadwal di kiri punya tiga masalah: tulisan pengumuman terlalu pucat, script mencari variabel yang tidak ada, dan logo kampus tidak muncul. Temukan penyebabnya dengan ketiga panel.',
        url: 'https://siakad.kampus.ac.id/jadwal.html',
        nodes: [
          { id: 'body', tag: 'body', depth: 0, css: [['font-family', 'system-ui, sans-serif']] },
          { id: 'header', tag: 'header', depth: 1, attrs: [['class', 'atas']], css: [['display', 'flex'], ['align-items', 'center'], ['gap', '10px'], ['border-bottom', '2px solid #1f5c52'], ['padding-bottom', '6px']] },
          { id: 'logo', tag: 'img', depth: 2, attrs: [['src', 'img/logo-kampus.png'], ['alt', 'Logo']], text: 'Logo (gagal dimuat)', css: [['width', '76px'], ['flex', 'none']], why: 'Gambar ini tidak tampil. Elements hanya menunjukkan <code>src</code>-nya. Untuk tahu kenapa gagal, buka panel <b>Network</b>.' },
          { id: 'h1', tag: 'h1', depth: 2, text: 'Jadwal Kuliah Semester 1', css: [['color', '#1f5c52'], ['margin', '0']] },
          { id: 'main', tag: 'main', depth: 1, css: [['padding', '8px 0']] },
          { id: 'info', tag: 'p', depth: 2, attrs: [['class', 'info']], text: 'Kuliah daring dimulai pukul 19.00 WITA.', css: [['color', '#c8c8c8'], ['font-size', '13px']], why: 'Matikan <code>color: #c8c8c8</code>. Tulisannya langsung jelas, jadi warna inilah penyebabnya. Di berkas CSS, ganti dengan warna yang lebih gelap, misalnya <code>#334155</code>.' },
          { id: 'ul', tag: 'ul', depth: 2, css: [] },
          { id: 'li1', tag: 'li', depth: 3, text: 'Senin: Basis Data', css: [] },
          { id: 'li2', tag: 'li', depth: 3, text: 'Rabu: Algoritma dan Pemrograman', css: [] },
          { id: 'li3', tag: 'li', depth: 3, text: 'Jumat: Pemrograman Web Dinamis', css: [] },
          { id: 'btn', tag: 'button', depth: 2, attrs: [['class', 'btn']], text: 'Unduh jadwal', css: [['background', '#ffe14d'], ['border', '1px solid #17202a'], ['font-weight', '700']], why: 'Coba matikan <code>background</code>. Tombol kembali ke tampilan bawaan browser. Begitulah cara memeriksa aturan mana yang membuat tampilan tertentu.' }
        ],
        console: [
          { cmd: 'document.title', out: '"Jadwal Kuliah"', why: 'Isi tag &lt;title&gt;, teks yang tampil di tab browser.' },
          { cmd: "document.querySelector('h1').textContent", out: '"Jadwal Kuliah Semester 1"', why: 'querySelector mengambil elemen pertama yang cocok dengan selector CSS, sama seperti di PWD P6–P7.' },
          { cmd: "document.querySelectorAll('li').length", out: '3', why: 'querySelectorAll mengambil semua yang cocok. Ada tiga jadwal.' },
          { cmd: 'jadwal.length', out: 'Uncaught ReferenceError: jadwal is not defined', err: true, why: 'Pesan merah seperti ini juga muncul sendiri saat script halaman gagal. Artinya variabel <code>jadwal</code> belum dibuat atau namanya salah ketik, misalnya di kodenya tertulis <code>dataJadwal</code>. Baca nama berkas dan nomor barisnya di sisi kanan pesan error.' },
          { cmd: "console.log('Halo dari Console')", out: 'Halo dari Console', why: 'console.log di kodemu muncul di sini. Ini cara cepat mengecek isi variabel saat program berjalan.' }
        ],
        network: [
          { name: 'jadwal.html', status: '200', type: 'document', size: '4,1 kB', why: 'Halaman utamanya. Selalu request pertama.' },
          { name: 'style.css', status: '200', type: 'stylesheet', size: '2,3 kB', why: 'CSS ditemukan. Kalau berkas ini 404, seluruh halaman tampil polos tanpa gaya.' },
          { name: 'app.js', status: '200', type: 'script', size: '1,8 kB', why: 'Script ditemukan. Error <code>jadwal is not defined</code> bukan karena berkasnya hilang, tetapi karena isinya salah. Periksa di Console.' },
          { name: 'logo-kampus.png', status: '404', type: 'png', size: '0,5 kB', why: 'Ini penyebab logo tidak muncul. HTML meminta <code>img/logo-kampus.png</code>, tetapi berkas itu tidak ada di server. Cek nama dan foldernya, termasuk huruf besar/kecil (mungkin yang diunggah <code>Logo-Kampus.png</code>). Lihat juga kasus 404 di pelajaran <a href="#/c/alat-kerja-web/m/cara-kerja-web">Cara Kerja Web</a>.' },
          { name: 'jadwal.json', status: '200', type: 'fetch', size: '0,9 kB', why: 'Data jadwal yang diambil JavaScript dengan fetch(). Klik kanan → Open in new tab di DevTools sungguhan untuk melihat isinya.' }
        ] },
      tbl('Gejala dan panel yang dibuka', ['Gejala', 'Panel', 'Yang dicari'], [
        ['Warna, ukuran, atau posisi tidak sesuai', 'Elements', 'Aturan CSS yang dicoret (kalah oleh aturan lain) atau nilai yang salah'],
        ['Tombol diklik tidak terjadi apa-apa', 'Console', 'Pesan error merah, nama berkas dan nomor barisnya'],
        ['Gambar, CSS, atau JS tidak termuat', 'Network', 'Baris merah 404: path atau nama berkas salah'],
        ['Form PHP menampilkan halaman kosong', 'Network', 'Status 500 pada request POST: kode PHP gagal'],
        ['Tampilan HP berantakan', 'Toggle device toolbar (ikon HP)', 'Mencoba lebar layar HP di laptop'],
        ['Data yang tersimpan di browser', 'Application → Local Storage', 'Isi localStorage, misalnya progres belajar di Sinau']
      ], 'Panduan'),
      salah(`<ul><li><b>Mengubah CSS di Elements lalu mengira sudah tersimpan.</b> Semua perubahan di DevTools hilang saat halaman dimuat ulang. Salin nilai yang berhasil ke berkas CSS-mu.</li>
<li><b>Membuka Network setelah halaman selesai dimuat.</b> Network hanya mencatat request setelah panelnya terbuka. Buka panelnya dulu, lalu muat ulang halaman.</li>
<li><b>Mengabaikan pesan error merah di Console.</b> Satu error JavaScript bisa menghentikan seluruh script di berkas itu, sehingga tombol lain ikut tidak berfungsi.</li>
<li><b>Menempelkan kode dari orang asing ke Console.</b> Kode yang dijalankan di Console punya akses ke akunmu di situs itu. Jalankan hanya kode yang kamu pahami.</li></ul>`)
    ], [
      { q: 'Tombol pintas untuk membuka DevTools di Chrome (Windows) adalah…', opts: ['F12', 'F5', 'Ctrl+S', 'Ctrl+P'], ans: 0, exp: 'F12 atau Ctrl+Shift+I. F5 memuat ulang halaman.' },
      { q: 'Gambar tidak muncul di halaman. Panel yang paling tepat untuk mencari penyebabnya…', opts: ['Network', 'Console', 'Application', 'Sources'], ans: 0, exp: 'Network menunjukkan status setiap berkas. Gambar yang gagal biasanya 404.' },
      { q: 'Perubahan CSS yang dibuat di panel Elements…', opts: ['Hilang saat halaman dimuat ulang', 'Otomatis tersimpan ke berkas CSS', 'Dikirim ke server', 'Tersimpan di localStorage'], ans: 0, exp: 'DevTools hanya mengubah salinan halaman di browser. Salin hasilnya ke berkasmu sendiri.' },
      { q: '"Uncaught ReferenceError: total is not defined" di Console berarti…', opts: ['Variabel total belum dibuat atau salah nama', 'Berkas total.js tidak ditemukan', 'Server gagal', 'CSS salah'], ans: 0, exp: 'ReferenceError terjadi saat kode memakai nama yang belum dideklarasikan.' },
      { q: 'Hasil console.log() di kode JavaScript muncul di…', opts: ['Panel Console', 'Halaman web', 'Panel Network', 'Address bar'], ans: 0, exp: 'console.log menulis ke Console, tidak ke halaman.' }
    ]),

    // ======================= GIT =======================
    L('git-dasar', 'Git', 'Git Dasar: Menyimpan Riwayat Kode', 'Folder kerja, staging, commit, status, log', [
      A('Kenapa perlu Git', `<p><b>Git</b> mencatat riwayat isi folder proyekmu. Setiap kali kamu menyimpan titik penting, Git membuat <b>commit</b>, yaitu potret seluruh berkas pada saat itu beserta pesan singkat tentang apa yang berubah. Kamu bisa melihat apa saja yang berubah, kembali ke versi lama, dan bekerja bersama orang lain tanpa saling menimpa.</p>
<p>Tanpa Git, biasanya muncul folder seperti <code>tugas_final</code>, <code>tugas_final2</code>, <code>tugas_final_revisi_beneran</code>. Dengan Git cukup satu folder, dan riwayatnya tersimpan rapi.</p>
<p>Perubahan melewati tiga tempat:</p>
<ol><li><b>Folder kerja</b> (working directory): berkas yang kamu edit di VS Code.</li>
<li><b>Staging</b> (index): perubahan yang sudah kamu pilih untuk ikut commit berikutnya. Diisi dengan <code>git add</code>.</li>
<li><b>Repositori</b>: riwayat commit, tersimpan di folder tersembunyi <code>.git</code>. Diisi dengan <code>git commit</code>.</li></ol>
<p>Staging memungkinkan kamu memilih. Misalnya kamu mengubah tiga berkas, tetapi hanya dua yang sudah selesai: <code>git add</code> dua berkas itu saja, lalu commit.</p>`, 'Pengertian'),
      { type: 'git-lab', label: 'Lab Git', title: 'Terminal Git tiruan', desc: 'Ketik perintah atau ketuk tombolnya. Folder kerja, staging, dan grafik commit ikut berubah. Tidak ada berkas sungguhan yang diubah.',
        start: 'awal', files: ['index.html', 'style.css'],
        missions: [
          { t: 'Edit <code>index.html</code>: ketuk <b>Ubah index.html</b>.', cmd: 'edit', chips: ['ubah index.html'] },
          { t: 'Lihat apa yang berubah: <code>git status</code>.', cmd: 'status', chips: ['git status'] },
          { t: 'Pilih berkas itu untuk commit: <code>git add index.html</code>.', cmd: 'add', chips: ['git add index.html', 'git status'] },
          { t: 'Simpan potretnya: <code>git commit -m "Tambah tombol daftar"</code>.', cmd: 'commit', chips: ['git commit -m "Tambah tombol daftar"'] },
          { t: 'Ubah <code>style.css</code>, masukkan semua perubahan dengan <code>git add .</code>, lalu commit lagi.', cmd: 'commit', chips: ['ubah style.css', 'git add .', 'git commit -m "Warna tombol daftar"'] },
          { t: 'Lihat riwayatnya: <code>git log --oneline</code>.', cmd: 'log', chips: ['git log --oneline'] }
        ] },
      tbl('Perintah dasar', ['Perintah', 'Gunanya'], [
        ['<code>git init</code>', 'Menjadikan folder sebagai repositori Git (sekali di awal)'],
        ['<code>git status</code>', 'Melihat berkas yang berubah, yang sudah di staging, dan cabang yang aktif'],
        ['<code>git add nama-berkas</code>', 'Memasukkan perubahan berkas itu ke staging'],
        ['<code>git add .</code>', 'Memasukkan semua perubahan di folder ini ke staging'],
        ['<code>git commit -m "pesan"</code>', 'Membuat commit dari isi staging'],
        ['<code>git log --oneline</code>', 'Melihat riwayat commit, satu baris per commit'],
        ['<code>git diff</code>', 'Melihat baris yang berubah dan belum di-staging'],
        ['<code>git restore nama-berkas</code>', 'Membatalkan perubahan yang belum di-commit (hati-hati, perubahannya hilang)']
      ], 'Perintah'),
      A('Pesan commit dan .gitignore', `<p><b>Pesan commit</b> yang baik menjawab "commit ini melakukan apa", singkat, dan dimulai kata kerja: <code>Tambah validasi NIM di form daftar</code>. Hindari <code>update</code>, <code>fix</code>, atau <code>asdf</code>, karena sebulan kemudian kamu tidak tahu isinya.</p>
<p><b>Satu commit untuk satu perubahan yang utuh.</b> Lebih baik tiga commit kecil yang jelas daripada satu commit besar berisi semuanya.</p>
<p><b>.gitignore</b> adalah berkas berisi daftar berkas yang tidak boleh ikut dicatat Git, misalnya berkas berisi kata sandi database, folder <code>node_modules</code>, atau berkas sementara editor:</p>`, 'Kebiasaan baik'),
      code('Contoh .gitignore untuk proyek PHP', '.gitignore', 'koneksi.php\n.env\nnode_modules/\n.vscode/\n*.log', 'Berkas yang sudah terlanjur di-commit tetap tercatat di riwayat walau ditambahkan ke .gitignore. Kalau kata sandi sudah terlanjur terkirim ke GitHub, ganti kata sandinya.'),
      salah(`<ul><li><b>Commit tanpa git add.</b> Git menjawab "nothing added to commit". Perubahan harus masuk staging dulu.</li>
<li><b>git add . tanpa melihat git status.</b> Berkas yang tidak diinginkan, misalnya berisi kata sandi, ikut tercatat. Jalankan <code>git status</code> dulu.</li>
<li><b>Pesan commit tidak jelas.</b> "update" tidak membantu saat mencari kapan sebuah bug muncul.</li>
<li><b>Lupa tanda kutip pada pesan.</b> <code>git commit -m Tambah tombol</code> membuat Git menganggap "tombol" sebagai nama berkas.</li>
<li><b>Menganggap commit sama dengan backup online.</b> Commit hanya tersimpan di laptopmu sampai dikirim ke GitHub dengan <code>git push</code>. Lihat pelajaran berikutnya.</li></ul>`)
    ], [
      { q: 'Perintah untuk memasukkan perubahan ke staging adalah…', opts: ['git add', 'git commit', 'git push', 'git log'], ans: 0, exp: 'git add memindahkan perubahan dari folder kerja ke staging.' },
      { q: 'git commit -m "Tambah header" membuat commit dari…', opts: ['Isi staging', 'Semua berkas yang berubah di folder kerja', 'Berkas di GitHub', 'Berkas yang terakhir dibuka'], ans: 0, exp: 'Hanya yang sudah di-staging yang ikut commit.' },
      { q: 'Riwayat commit tersimpan di folder…', opts: ['.git', 'node_modules', '.vscode', 'staging'], ans: 0, exp: 'Folder tersembunyi .git berisi seluruh riwayat repositori.' },
      { q: 'Berkas koneksi.php berisi kata sandi database. Supaya tidak ikut dicatat Git, tulis namanya di…', opts: ['.gitignore', 'README.md', 'index.html', 'git log'], ans: 0, exp: '.gitignore berisi daftar berkas yang diabaikan Git.' },
      { q: 'Pesan commit yang paling baik adalah…', opts: ['Tambah validasi email di form daftar', 'update', 'perubahan', 'fix fix fix'], ans: 0, exp: 'Pesan yang jelas menyebut apa yang dilakukan commit itu.' }
    ]),
    L('git-github', 'Git', 'Git Lanjut: Cabang dan GitHub', 'Branch, merge, konflik, push, pull', [
      A('Cabang (branch)', `<p><b>Cabang</b> adalah jalur kerja terpisah. Cabang utama biasanya bernama <code>main</code>. Saat mengerjakan fitur baru, buat cabang sendiri, misalnya <code>fitur-login</code>. Commit di cabang itu tidak mengganggu <code>main</code>, jadi versi utama tetap bisa dijalankan.</p>
<p>Secara teknis cabang hanyalah <b>label yang menunjuk ke satu commit</b>. Setiap commit baru memajukan label cabang yang sedang aktif. <b>HEAD</b> menandai cabang yang sedang kamu pakai.</p>
<p>Setelah fitur selesai, cabang <b>digabung</b> (merge) ke <code>main</code>. Ada dua kemungkinan:</p>
<ul><li><b>Fast-forward</b>: sejak kamu bercabang, <code>main</code> tidak punya commit baru. Git cukup memajukan label <code>main</code>.</li>
<li><b>Merge commit</b>: <code>main</code> juga punya commit baru, misalnya dari temanmu. Git membuat commit gabungan dengan dua induk.</li></ul>`, 'Cabang'),
      A('Konflik', `<p><b>Konflik</b> terjadi kalau dua cabang mengubah <b>baris yang sama</b> di berkas yang sama. Git tidak bisa memilih, jadi kamu yang memutuskan. Git menandai bagian yang bentrok di dalam berkasnya:</p>`, 'Konflik'),
      code('Tanda konflik di dalam berkas', 'index.html', '<<<<<<< HEAD\n<h1>Jadwal Kuliah</h1>\n=======\n<h1>Jadwal Perkuliahan Semester 1</h1>\n>>>>>>> fitur-judul', 'Bagian atas (HEAD) adalah versi cabangmu sekarang, bagian bawah dari cabang yang digabung. Hapus tanda <<<<<<<, =======, dan >>>>>>>, sisakan isi yang benar, lalu git add dan git commit. Kalau dua cabang mengubah baris yang berbeda, Git menggabungkannya sendiri tanpa konflik.'),
      A('GitHub: repositori di internet', `<p><b>GitHub</b> menyimpan salinan repositorimu di internet, yang disebut <b>remote</b> dan biasanya bernama <code>origin</code>. Gunanya sebagai cadangan, untuk bekerja bersama, dan untuk menerbitkan situs (misalnya lewat Vercel atau GitHub Pages).</p>
<ul><li><code>git clone alamat</code>: mengunduh repositori dari GitHub ke laptop, lengkap dengan riwayatnya (sekali di awal).</li>
<li><code>git push</code>: mengirim commit di laptop ke GitHub.</li>
<li><code>git pull</code>: mengambil commit baru dari GitHub (misalnya dari temanmu) lalu menggabungkannya ke cabangmu.</li>
<li><b>Pull request</b>: di situs GitHub, permintaan agar cabangmu digabung ke <code>main</code>. Teman bisa membaca perubahannya dan memberi komentar sebelum digabung.</li></ul>
<p>Kalau di GitHub ada commit yang belum kamu punya, <code>git push</code> ditolak (<i>rejected</i>). Jalankan <code>git pull</code> dulu, selesaikan konflik kalau ada, lalu push lagi.</p>`, 'GitHub'),
      { type: 'git-lab', label: 'Lab Git', title: 'Bekerja di cabang lalu kirim ke GitHub', desc: 'Repositori ini hasil clone dari GitHub. Kerjakan fitur di cabang sendiri, ambil perubahan teman, gabungkan, lalu kirim. Ketik perintah atau ketuk tombolnya.',
        start: 'remote', files: ['index.html', 'login.html'], incoming: { m: 'Perbaiki footer (teman)', file: 'index.html' },
        missions: [
          { t: 'Buat cabang untuk fitur login dan langsung pindah ke sana: <code>git switch -c fitur-login</code>.', cmd: 'switchc', chips: ['git switch -c fitur-login'] },
          { t: 'Edit <code>login.html</code>, lalu add dan commit di cabang itu.', cmd: 'commit', head: 'fitur-login', chips: ['ubah login.html', 'git add login.html', 'git commit -m "Halaman login"'] },
          { t: 'Kirim cabangmu ke GitHub sebagai cadangan: <code>git push -u origin fitur-login</code>.', cmd: 'push', chips: ['git push', 'git push -u origin fitur-login'] },
          { t: 'Kembali ke cabang utama: <code>git switch main</code>.', cmd: 'switch', head: 'main', chips: ['git switch main'] },
          { t: 'Temanmu sudah mengirim perbaikan ke GitHub. Ambil dulu: <code>git pull</code>.', cmd: 'pull', chips: ['git status', 'git pull'] },
          { t: 'Gabungkan fitur login ke main: <code>git merge fitur-login</code>.', cmd: 'merge', chips: ['git merge fitur-login'] },
          { t: 'Kirim main yang sudah digabung ke GitHub: <code>git push</code>.', cmd: 'push', chips: ['git push', 'git status'] }
        ] },
      tbl('Perintah cabang dan remote', ['Perintah', 'Gunanya'], [
        ['<code>git branch</code>', 'Melihat daftar cabang (yang aktif bertanda *)'],
        ['<code>git switch -c nama</code>', 'Membuat cabang baru dan pindah ke sana (versi lama: <code>git checkout -b nama</code>)'],
        ['<code>git switch nama</code>', 'Pindah ke cabang lain (commit dulu perubahanmu)'],
        ['<code>git merge nama</code>', 'Menggabungkan cabang nama ke cabang yang sedang aktif'],
        ['<code>git clone alamat</code>', 'Mengunduh repositori dari GitHub'],
        ['<code>git push -u origin nama</code>', 'Mengirim cabang baru ke GitHub pertama kali'],
        ['<code>git push</code>', 'Mengirim commit berikutnya'],
        ['<code>git pull</code>', 'Mengambil dan menggabungkan commit baru dari GitHub']
      ], 'Perintah'),
      salah(`<ul><li><b>Bekerja langsung di main untuk fitur yang belum selesai.</b> Kalau fiturnya rusak, versi utama ikut rusak. Pakai cabang.</li>
<li><b>Merge ke arah yang terbalik.</b> <code>git merge fitur-login</code> menggabungkan fitur-login <b>ke cabang yang sedang aktif</b>. Pindah ke main dulu, baru merge.</li>
<li><b>Push tanpa pull.</b> Kalau temanmu sudah push lebih dulu, push-mu ditolak. Pull dulu.</li>
<li><b>Panik saat konflik.</b> Konflik bukan error yang merusak. Buka berkasnya, pilih isi yang benar, hapus tandanya, lalu add dan commit.</li>
<li><b>Mengunggah kata sandi ke GitHub publik.</b> Repositori publik bisa dibaca siapa saja. Masukkan berkas rahasia ke .gitignore sebelum commit pertama.</li></ul>`)
    ], [
      { q: 'Perintah untuk membuat cabang baru sekaligus pindah ke sana adalah…', opts: ['git switch -c nama', 'git branch', 'git merge nama', 'git pull nama'], ans: 0, exp: 'git switch -c (atau git checkout -b) membuat dan langsung memakai cabang baru.' },
      { q: 'git push ditolak dengan pesan "fetch first". Yang harus dilakukan…', opts: ['git pull dulu, lalu push lagi', 'Hapus repositori', 'git commit ulang', 'git init'], ans: 0, exp: 'Di GitHub ada commit yang belum kamu punya. Ambil dulu dengan pull.' },
      { q: 'Konflik merge terjadi kalau…', opts: ['Dua cabang mengubah baris yang sama di berkas yang sama', 'Dua cabang mengubah berkas yang berbeda', 'Cabang belum di-push', 'Pesan commit sama'], ans: 0, exp: 'Perubahan di baris berbeda digabung otomatis. Konflik hanya pada baris yang sama.' },
      { q: 'Merge disebut fast-forward kalau…', opts: ['Cabang tujuan tidak punya commit baru sejak bercabang', 'Terjadi konflik', 'Ada dua remote', 'Cabang dihapus'], ans: 0, exp: 'Git cukup memajukan label cabang tujuan, tanpa commit gabungan.' },
      { q: 'Di GitHub, permintaan agar cabangmu ditinjau lalu digabung ke main disebut…', opts: ['Pull request', 'Push request', 'Clone', 'Fork'], ans: 0, exp: 'Pull request membuka diskusi dan tinjauan sebelum digabung.' }
    ])
  ]
};
AW.meetings.forEach((m, i) => { m.nomor = i + 1; });
module.exports = AW;
