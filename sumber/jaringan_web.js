// Jalur mandiri "Jaringan & Keamanan Web Dasar":
// Menyambungkan materi jaringan komputer (DSI P9) dengan pengembangan web dinamis (PWD P11–P13)
// dan alat kerja web (HTTP/DevTools): DNS & IP, HTTPS/TLS, Cookie & Session, SOP & CORS, dan OWASP dasar.
const DG = require('./dg_jaringan_web.js');

const A = (title, html, label) => ({ type: 'article', label, title, html });
const tbl = (title, headers, rows, label) => ({ type: 'table', label: label || 'Ringkasan', title, headers, rows });
const callout = (tone, heading, html) => ({ type: 'callout', tone, heading, html });
const salah = html => callout('rose', 'Kekeliruan yang sering terjadi', html);
const code = (title, file, lang, src, note) => ({ type: 'code', lang, label: 'Contoh Kode', title, file, code: src, note });
const L = (id, bab, judul, ket, materi, cheatsheet, simulator, flashcards, quiz) => ({
  id, nomor: 0, bab, judul, ket, ujian: 'Latihan',
  materi, cheatsheet, simulator, flashcards, quiz
});

const JKW = {
  id: 'jaringan-keamanan-web',
  nama: 'Jaringan & Keamanan Web Dasar',
  jalur: true,
  ket: 'Pelajaran mandiri untuk menyambungkan materi jaringan komputer (DSI P9) dengan praktik web dinamis (PWD): DNS dan alamat IP, HTTPS/TLS, Cookie & Session, aturan CORS browser, hingga pencegahan serangan web dasar (OWASP).',
  meetings: [
    // ======================= 1. DNS, IP & PORT =======================
    L(
      'dns-ip',
      'Jaringan Web',
      'DNS, Alamat IP & Port',
      'Resolusi DNS bertahap, record A/CNAME/MX, IPv4/IPv6, dan nomor port',
      [
        A(
          'Mengapa Domain Harus Diterjemahkan',
          `<p>Di materi <a href="#/c/dasar-sistem-informasi/m/p9">DSI P9 (Jaringan &amp; Internet)</a> kamu mengenal bahwa komputer di internet saling menemukan lewat <b>alamat IP</b>, seperti <code>103.20.11.5</code> (IPv4) atau <code>2001:db8::1</code> (IPv6). Manusia sulit menghafal deretan angka, jadi kita memakai <b>nama domain</b> seperti <code>siakad.kampus.ac.id</code>.</p>
<p><b>DNS</b> (<em>Domain Name System</em>) bekerja seperti buku telepon terdistribusi di internet. Setiap kali kamu mengetik alamat web di browser (seperti yang disinggung di <a href="#/c/alat-kerja-web/m/cara-kerja-web">Cara Kerja Web</a>), browser perlu menerjemahkan domain itu menjadi alamat IP terlebih dahulu sebelum mengirim permintaan HTTP.</p>
<p>DNS tidak disimpan di satu komputer raksasa, melainkan bertingkat (hierarkis) dan memakai <b>cache</b> dengan batas waktu hidup bernama <b>TTL</b> (<em>Time To Live</em>). Itulah sebabnya saat seseorang baru mengganti IP hosting, perubahannya kadang butuh beberapa menit hingga jam untuk tersebar merata.</p>`,
          'Konsep Dasar'
        ),
        DG.dnsFlow,
        tbl(
          'Jenis Record DNS yang Paling Sering Dipakai',
          ['Record', 'Fungsi', 'Contoh Nilai'],
          [
            ['<code>A</code>', 'Memetakan nama domain ke alamat <b>IPv4</b> (32-bit)', '<code>kampus.ac.id -> 103.20.11.5</code>'],
            ['<code>AAAA</code>', 'Memetakan nama domain ke alamat <b>IPv6</b> (128-bit)', '<code>kampus.ac.id -> 2001:db8::5</code>'],
            ['<code>CNAME</code>', 'Membuat alias dari satu domain ke domain lain (canonical name)', '<code>www.kampus.ac.id -> kampus.ac.id</code>'],
            ['<code>MX</code>', 'Menentukan server penerima email untuk domain tersebut', '<code>kampus.ac.id -> mail.kampus.ac.id</code>'],
            ['<code>TXT</code>', 'Menyimpan teks verifikasi domain dan kebijakan keamanan email (SPF/DKIM)', '<code>v=spf1 include:_spf.google.com ~all</code>'],
            ['<code>NS</code>', 'Menunjuk authoritative nameserver yang berwenang atas domain', '<code>ns1.hosting.id</code>']
          ],
          'Record DNS'
        ),
        A(
          'Alamat IP dan Nomor Port',
          `<p>Bayangkan <b>alamat IP</b> sebagai alamat gedung, sedangkan <b>nomor port</b> (0 sampai 65535) adalah nomor pintu atau kamar di dalam gedung itu. Satu server fisik bisa menjalankan web server, database MySQL, dan layanan SSH secara bersamaan karena masing-masing mendengarkan port berbeda.</p>
<ul><li><b>Port 80</b>: HTTP biasa (tanpa enkripsi).</li>
<li><b>Port 443</b>: HTTPS (HTTP di atas TLS, dipakai secara otomatis saat URL diawali <code>https://</code>).</li>
<li><b>Port 3306</b>: MySQL / MariaDB (yang kamu pakai di XAMPP/MAMP pada <a href="#/c/sif002-basis-data/m/p6">Basis Data P6</a>).</li>
<li><b>Port 22</b>: SSH (akses terminal jarak jauh ke server Linux secara terenkripsi).</li>
<li><b><code>127.0.0.1</code> (<code>localhost</code>)</b>: alamat <em>loopback</em> yang selalu menunjuk ke komputermu sendiri. Orang di laptop lain tidak bisa membuka tautan <code>http://localhost:8080</code> milikmu.</li></ul>`,
          'IP & Port'
        ),
        {
          type: 'terminal',
          label: 'Simulasi Terminal',
          title: 'Mendiagnosis DNS dan Koneksi Port',
          shell: '$',
          header: 'Terminal Jaringan',
          scenarios: [
            {
              label: 'Cek IP domain aktif (nslookup)',
              code: 'OK',
              ok: true,
              pill: 'TERJAWAB',
              cmd: 'nslookup siakad.kampus.ac.id',
              res: 'Server:  1.1.1.1\nAddress: 1.1.1.1#53\n\nNon-authoritative answer:\nName:    siakad.kampus.ac.id\nAddress: 103.20.11.5',
              exp: 'Resolver publik <code>1.1.1.1</code> (port 53) mengembalikan record <code>A</code> berisi IP <code>103.20.11.5</code>. Label <em>Non-authoritative</em> berarti jawaban diambil dari cache resolver.'
            },
            {
              label: 'Salah ketik domain (NXDOMAIN)',
              code: 'ERR',
              ok: false,
              pill: 'NXDOMAIN',
              cmd: 'nslookup siakadd.kampus.ac.id',
              res: "** server can't find siakadd.kampus.ac.id: NXDOMAIN",
              exp: '<b>NXDOMAIN</b> (Non-Existent Domain) berarti nama domain memang tidak terdaftar di DNS. Browser biasanya menampilkan <code>DNS_PROBE_FINISHED_NXDOMAIN</code>.'
            },
            {
              label: 'Server hidup tapi port salah',
              code: 'REFUSED',
              ok: false,
              pill: 'DITOLAK',
              cmd: 'curl -I http://127.0.0.1:8080',
              res: 'curl: (7) Failed to connect to 127.0.0.1 port 8080: Connection refused',
              exp: 'Komputer tujuan (<code>127.0.0.1</code>) aktif, tetapi tidak ada aplikasi yang sedang berjalan di port <code>8080</code>. Periksa apakah Apache/Node sudah dijalankan dan port-nya sesuai.'
            },
            {
              label: 'Cek port HTTPS aktif (443)',
              code: '200',
              ok: true,
              pill: 'TERHUBUNG',
              cmd: 'curl -I https://siakad.kampus.ac.id',
              res: 'HTTP/2 200\ncontent-type: text/html; charset=utf-8\nstrict-transport-security: max-age=31536000',
              exp: 'Browser/curl otomatis memilih port <code>443</code> untuk <code>https://</code> dan menerima status <code>200</code> bersama header keamanan HSTS.'
            }
          ]
        },
        salah(`<ul><li><b>Mengirim link <code>http://localhost/...</code> ke teman atau dosen.</b> <code>localhost</code> selalu menunjuk komputer si pembuka tautan, bukan laptopmu. Untuk dibagikan, kode harus di-hosting di server publik atau GitHub/Vercel.</li>
<li><b>Mengira DNS hanya dipakai oleh web browser.</b> Aplikasi email, SSH, game daring, dan pembaruan sistem juga memakai DNS (dan record seperti <code>MX</code> atau <code>TXT</code>).</li>
<li><b>Panik saat pindah hosting lalu domain masih mengarah ke IP lama.</b> Itu wajar karena resolver masih menyimpan cache lama hingga TTL habis.</li></ul>`)
      ],
      [
        tbl(
          'Ringkasan Cepat: DNS & Port Wajib Tahu',
          ['Komponen / Port', 'Peran Utama'],
          [
            ['Cache -> Resolver -> Root -> TLD -> Authoritative', 'Urutan pencarian IP saat domain belum ada di cache'],
            ['Record <code>A</code> / <code>AAAA</code> / <code>CNAME</code> / <code>MX</code>', 'IPv4 / IPv6 / Alias domain / Server email'],
            ['Port <code>80</code> &amp; <code>443</code>', 'HTTP (polos) dan HTTPS (terenkripsi TLS)'],
            ['Port <code>3306</code> &amp; <code>22</code>', 'Database MySQL/MariaDB dan SSH server'],
            ['<code>127.0.0.1</code> / <code>localhost</code>', 'Alamat lokal komputer sendiri (loopback)']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Latihan Interaktif',
          title: 'Pilih Record DNS atau Port yang Tepat',
          headers: ['Kebutuhan / Kasus', 'Pilihan Tepat'],
          rows: [
            {
              cells: ['Mengarahkan <code>kampus.ac.id</code> ke alamat IPv4 <code>103.20.11.5</code>'],
              fields: [{ options: ['Record A', 'Record CNAME', 'Record MX', 'Record TXT'], answer: 'Record A' }]
            },
            {
              cells: ['Membuat <code>www.kampus.ac.id</code> menjadi alias dari <code>kampus.ac.id</code>'],
              fields: [{ options: ['Record A', 'Record CNAME', 'Record MX', 'Record NS'], answer: 'Record CNAME' }]
            },
            {
              cells: ['Menentukan server penerima email untuk <code>@kampus.ac.id</code>'],
              fields: [{ options: ['Record AAAA', 'Record CNAME', 'Record MX', 'Port 443'], answer: 'Record MX' }]
            },
            {
              cells: ['Port bawaan untuk mengakses situs <code>https://siakad.kampus.ac.id</code>'],
              fields: [{ options: ['Port 22', 'Port 80', 'Port 443', 'Port 3306'], answer: 'Port 443' }]
            },
            {
              cells: ['Port bawaan database MySQL/MariaDB pada XAMPP atau server lokal'],
              fields: [{ options: ['Port 53', 'Port 80', 'Port 443', 'Port 3306'], answer: 'Port 3306' }]
            }
          ]
        }
      ],
      [
        { q: 'Apa fungsi utama DNS dalam jaringan web?', a: 'Menerjemahkan nama domain yang mudah dibaca manusia (seperti kampus.ac.id) menjadi alamat IP komputer server.' },
        { q: 'Apa bedanya record DNS A, AAAA, dan CNAME?', a: 'A memetakan domain ke IPv4, AAAA memetakan domain ke IPv6, sedangkan CNAME membuat alias domain ke nama domain lain.' },
        { q: 'Apa arti TTL (Time To Live) pada DNS?', a: 'Batas waktu (dalam detik) berapa lama hasil jawaban DNS boleh disimpan di cache sebelum resolver harus bertanya ulang ke authoritative server.' },
        { q: 'Mengapa satu server dengan satu alamat IP bisa menjalankan web dan database sekaligus?', a: 'Karena setiap layanan mendengarkan nomor port berbeda (misalnya web HTTPS di port 443 dan MySQL di port 3306).' },
        { q: 'Mengapa tautan http://localhost/tugas.php tidak bisa dibuka dari laptop teman?', a: 'Karena localhost (127.0.0.1) adalah alamat loopback yang selalu merujuk ke perangkat orang yang membukanya sendiri.' },
        { q: 'Apa arti error NXDOMAIN saat mengecek domain?', a: 'Non-Existent Domain: nama domain tidak terdaftar atau tidak ditemukan di DNS (sering karena salah ketik).' }
      ],
      [
        { q: 'Record DNS yang memetakan nama domain ke alamat IPv4 adalah…', opts: ['A', 'CNAME', 'MX', 'TXT'], ans: 0, exp: 'Record A (Address) menyimpan alamat IPv4. AAAA untuk IPv6, CNAME untuk alias, MX untuk email.' },
        { q: 'Urutan pencarian DNS saat alamat belum tersimpan di cache lokal adalah…', opts: ['Resolver -> Root -> TLD -> Authoritative', 'Authoritative -> TLD -> Root -> Resolver', 'TLD -> Browser -> Root -> MySQL', 'Root -> Authoritative -> Browser'], ans: 0, exp: 'Recursive resolver menanyakan ke Root, dirujuk ke TLD, lalu ke Authoritative nameserver pemilik domain.' },
        { q: 'Port bawaan untuk koneksi HTTPS dan MySQL secara berurutan adalah…', opts: ['443 dan 3306', '80 dan 22', '53 dan 443', '8080 dan 80'], ans: 0, exp: 'HTTPS menggunakan port 443, sedangkan MySQL/MariaDB menggunakan port 3306.' },
        { q: 'Kamu mengganti IP server hosting, tetapi di laptopmu masih mengarah ke server lama selama 20 menit. Penyebab paling mungkin adalah…', opts: ['Cache DNS lama belum melewati batas TTL', 'Port 443 tidak mendukung IP baru', 'Browser tidak bisa memakai IPv4', 'Record MX bentrok dengan HTML'], ans: 0, exp: 'Resolver dan OS menyimpan cache DNS sesuai nilai TTL sebelum mengambil record terbaru.' },
        { q: 'Kamu mengirim alamat http://127.0.0.1/toko/ ke teman lewat WhatsApp, lalu di HP teman gagal dibuka. Alasannya…', opts: ['127.0.0.1 selalu menunjuk perangkat sendiri (loopback)', '127.0.0.1 hanya bekerja di jaringan Wi-Fi kampus', 'Browser HP memblokir alamat angka', 'Port 80 wajib memakai IPv6'], ans: 0, exp: '127.0.0.1 (localhost) hanya dapat diakses dari perangkat lokal tempat server itu berjalan.' },
        { q: 'Pesan "Connection refused" pada port 8080 di localhost menunjukkan…', opts: ['Perangkat aktif tetapi tidak ada layanan yang berjalan di port 8080', 'Nama domain tidak terdaftar di DNS', 'Sertifikat TLS sudah kedaluwarsa', 'Koneksi internet sedang putus'], ans: 0, exp: 'Connection refused berarti host merespons penolakan karena port tujuan sedang tidak didengarkan aplikasi apa pun.' }
      ]
    ),

    // ======================= 2. HTTPS, TLS & SERTIFIKAT =======================
    L(
      'https-tls',
      'Jaringan Web',
      'HTTPS, TLS & Sertifikat Digital',
      'Enkripsi simetris vs asimetris, TLS handshake, CA, dan batas perlindungan HTTPS',
      [
        A(
          'Mengapa HTTP Biasa Rentan Disadap',
          `<p>Permintaan <b>HTTP</b> biasa dikirim dalam bentuk teks polos (<em>plaintext</em>). Saat kamu mengakses web lewat Wi-Fi kafe, jaringan kos, atau router perantara, siapa saja yang berada di jalur jaringan (serangan <em>Man-in-the-Middle / MITM</em>) bisa membaca isi permintaan, mencuri cookie sesi, bahkan menyisipkan iklan atau skrip berbahaya ke halaman yang kamu buka.</p>
<p>Ingat catatan penting dari <a href="#/c/pemrograman-web-dinamis/m/p11">PWD P11</a> dan <a href="#/c/alat-kerja-web/m/cara-kerja-web">Cara Kerja Web</a>: memakai method <code>POST</code> saja <b>tidak mengenkripsi</b> kata sandi. Yang melindungi data di perjalanan adalah <b>HTTPS</b>, yaitu HTTP yang berjalan di dalam lapisan enkripsi <b>TLS</b> (<em>Transport Layer Security</em>, penerus SSL).</p>
<p>HTTPS memberikan tiga jaminan utama sekaligus:</p>
<ol><li><b>Kerahasiaan (Confidentiality)</b>: isi request, path URL, cookie, dan respons dienkripsi sehingga penyadap hanya melihat data acak.</li>
<li><b>Integritas (Integrity)</b>: jika ada pihak tengah yang mengubah satu byte pun di perjalanan, TLS langsung mendeteksi dan membatalkan koneksi.</li>
<li><b>Autentikasi (Authentication)</b>: lewat sertifikat digital, browser memastikan kamu benar-benar terhubung ke server asli milik domain tujuan, bukan server tiruan.</li></ol>`,
          'Mengapa HTTPS'
        ),
        DG.tlsHandshake,
        tbl(
          'Mengapa TLS Memakai Enkripsi Asimetris dan Simetris Sekaligus?',
          ['Aspek', 'Enkripsi Asimetris (Kunci Publik & Privat)', 'Enkripsi Simetris (Satu Kunci Bersama)'],
          [
            ['Jumlah kunci', 'Sepasang kunci berbeda: publik (dibagikan) dan privat (rahasia server)', 'Satu kunci rahasia yang sama untuk enkripsi dan dekripsi'],
            ['Kecepatan', 'Relatif lambat dan berat untuk data besar', 'Sangat cepat dan ringan untuk aliran data besar'],
            ['Peran di TLS', 'Dipakai di awal (<em>handshake</em>) untuk autentikasi &amp; menyepakati kunci sesi secara aman', 'Dipakai setelah handshake untuk mengenkripsi seluruh lalu lintas HTTP (HTML, JSON, gambar)'],
            ['Contoh algoritma', 'RSA, ECDSA, ECDHE', 'AES-GCM, ChaCha20-Poly1305']
          ],
          'Kriptografi TLS'
        ),
        A(
          'Sertifikat Digital, CA, dan HSTS',
          `<p>Bagaimana browser percaya bahwa kunci publik yang dikirim server benar-benar milik <code>siakad.kampus.ac.id</code>? Jawabannya adalah <b>Sertifikat Digital</b> yang ditandatangani oleh <b>Certificate Authority (CA)</b>, yaitu lembaga tepercaya (seperti Let's Encrypt, DigiCert, atau Sectigo) yang daftar sertifikat akarnya sudah tertanam di browser dan sistem operasi.</p>
<p>Jika sertifikat sudah kedaluwarsa, nama domainnya tidak cocok, atau ditandatangani sendiri (<em>self-signed</em>) di situs publik, browser akan menampilkan layar peringatan besar. Jangan pernah mengabaikan peringatan itu di situs login atau perbankan.</p>
<p>Untuk mencegah pengguna tanpa sengaja masuk lewat <code>http://</code> sebelum dialihkan ke <code>https://</code>, server modern mengirim header <b>HSTS</b> (<code>Strict-Transport-Security</code>) yang memerintahkan browser agar selalu memakai HTTPS untuk domain tersebut.</p>`,
          'Sertifikat & HSTS'
        ),
        {
          type: 'choices',
          label: 'Uji Pemahaman',
          title: 'Apa yang Dilindungi HTTPS dan Apa yang Tidak?',
          desc: 'Pilih salah satu pernyataan di bawah untuk memeriksa apakah itu benar-benar dijamin oleh HTTPS:',
          options: [
            {
              label: 'Kata sandi di POST (Wi-Fi publik)',
              badge: 'Dilindungi',
              title: 'Kata sandi yang dikirim lewat form POST di Wi-Fi publik',
              tone: 'emerald',
              text: '<b>Benar, dilindungi.</b> Seluruh badan request POST, header, dan cookie terenkripsi oleh TLS sehingga penyadap di Wi-Fi yang sama tidak bisa membacanya.'
            },
            {
              label: 'Situs phishing ber-HTTPS',
              badge: 'Tidak Dijamin',
              title: 'Situs penipuan (phishing) tidak mungkin punya ikon HTTPS',
              tone: 'rose',
              text: '<b>Keliru!</b> Penipu juga bisa mendapatkan sertifikat gratis (misalnya Let\'s Encrypt) untuk domain palsu seperti <code>bank-asli-login.xyz</code>. HTTPS hanya menjamin jalur ke domain itu terenkripsi, bukan bahwa pemilik domain itu jujur. Selalu cek ejaan domain!'
            },
            {
              label: 'Nama domain tujuan di ISP',
              badge: 'Sebagian Terlihat',
              title: 'Nama domain tujuan (hostname) tersembunyi total dari ISP',
              tone: 'amber',
              text: '<b>Perlu tahu batasnya.</b> Path lengkap (misalnya <code>/nilai/rahasia</code>) dan isi halaman memang terenkripsi, tetapi nama domain tujuan (<code>siakad.kampus.ac.id</code>) umumnya tetap terlihat oleh ISP lewat query DNS dan SNI (kecuali memakai DNS-over-HTTPS + ECH).'
            },
            {
              label: 'Sisipan skrip di tengah jalan',
              badge: 'Dilindungi',
              title: 'Mencegah pihak tengah menyisipkan skrip iklan ke halaman HTML',
              tone: 'emerald',
              text: '<b>Benar, dilindungi.</b> Berkat jaminan integritas TLS, modifikasi paket di tengah jalan langsung terdeteksi dan koneksi ditolak.'
            }
          ]
        },
        salah(`<ul><li><b>Menganggap ikon gembok/HTTPS berarti situs pasti jujur dan bebas malware.</b> HTTPS menjamin koneksi terenkripsi ke domain yang tertulis di address bar, bukan menjamin niat baik pemilik domain.</li>
<li><b>Mengira HTTPS melindungi dari SQL Injection atau XSS.</b> HTTPS hanya mengamankan data <em>saat di perjalanan</em>. Begitu data tiba di server, kode aplikasi tetap bisa jebol jika ada bug SQLi atau XSS.</li>
<li><b>Menonaktifkan verifikasi sertifikat TLS di kode produksi</b> hanya karena malas memperbarui sertifikat yang kedaluwarsa.</li></ul>`)
      ],
      [
        tbl(
          'Ringkasan Cepat: HTTPS & TLS',
          ['Konsep', 'Inti'],
          [
            ['3 Jaminan TLS', 'Kerahasiaan (enkripsi), Integritas (anti-ubah), Autentikasi (identitas domain)'],
            ['Handshake TLS', 'Pakai kriptografi <b>asimetris</b> + verifikasi CA untuk menyepakati kunci sesi'],
            ['Pengiriman data HTTP', 'Pakai kriptografi <b>simetris</b> (AES/ChaCha20) karena jauh lebih cepat'],
            ['HSTS', 'Header server agar browser otomatis memaksa HTTPS tanpa lewat HTTP dulu'],
            ['Batas HTTPS', 'Tidak menggantikan cek domain phishing, tidak mencegah SQLi/XSS di server']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Latihan Interaktif',
          title: 'Analisis Skenario Keamanan HTTPS/TLS',
          headers: ['Situasi', 'Kesimpulan yang Benar'],
          rows: [
            {
              cells: ['Mengirim form login memakai <code>POST</code> di <code>http://</code> (tanpa S) pada Wi-Fi kafe'],
              fields: [{ options: ['Aman karena POST', 'Tidak aman, sandi bisa disadap', 'Diblokir otomatis oleh DNS'], answer: 'Tidak aman, sandi bisa disadap' }]
            },
            {
              cells: ['Situs <code>https://hadiah-bank-resmi.xyz</code> memiliki sertifikat HTTPS aktif'],
              fields: [{ options: ['Pasti situs resmi bank', 'Koneksi terenkripsi, tetapi domain tetap mencurigakan (phishing)', 'Tidak memakai TLS'], answer: 'Koneksi terenkripsi, tetapi domain tetap mencurigakan (phishing)' }]
            },
            {
              cells: ['Alasan TLS beralih ke enkripsi simetris setelah handshake selesai'],
              fields: [{ options: ['Enkripsi simetris jauh lebih cepat untuk data besar', 'Enkripsi asimetris tidak bisa dipakai di port 443', 'Sertifikat CA tidak mendukung HTML'], answer: 'Enkripsi simetris jauh lebih cepat untuk data besar' }]
            },
            {
              cells: ['Header respons yang memaksa browser selalu memakai HTTPS pada kunjungan berikutnya'],
              fields: [{ options: ['Content-Type', 'Strict-Transport-Security (HSTS)', 'Access-Control-Allow-Origin'], answer: 'Strict-Transport-Security (HSTS)' }]
            }
          ]
        }
      ],
      [
        { q: 'Apa tiga jaminan utama yang diberikan HTTPS/TLS?', a: 'Kerahasiaan (confidentiality), integritas data (integrity), dan autentikasi identitas server (authentication).' },
        { q: 'Mengapa TLS menggabungkan kriptografi asimetris dan simetris?', a: 'Asimetris dipakai saat handshake untuk autentikasi dan pertukaran kunci sesi secara aman; simetris dipakai setelahnya untuk mengenkripsi data HTTP dengan cepat.' },
        { q: 'Apa peran Certificate Authority (CA) dalam HTTPS?', a: 'Lembaga tepercaya yang memverifikasi kepemilikan domain dan menandatangani sertifikat digital server agar diakui browser.' },
        { q: 'Apakah situs phishing bisa memiliki alamat https://?', a: 'Bisa. HTTPS hanya menjamin jalur terenkripsi ke domain yang dikunjungi, bukan menjamin pemilik situs tersebut jujur.' },
        { q: 'Apa fungsi header Strict-Transport-Security (HSTS)?', a: 'Memberi tahu browser agar selalu mengakses domain tersebut lewat HTTPS secara otomatis dan menolak koneksi HTTP biasa.' },
        { q: 'Apakah HTTPS sudah cukup melindungi aplikasi dari SQL Injection dan XSS?', a: 'Tidak. HTTPS hanya melindungi data selama transit di jaringan, bukan celah logika di kode server atau browser.' }
      ],
      [
        { q: 'Tiga jaminan keamanan yang diberikan protokol TLS pada HTTPS adalah…', opts: ['Kerahasiaan, integritas, dan autentikasi', 'Kompresi, caching, dan routing', 'DNS, IP, dan port', 'SQL, HTML, dan CSS'], ans: 0, exp: 'TLS mengenkripsi data (kerahasiaan), mendeteksi perubahan di perjalanan (integritas), dan memverifikasi identitas server lewat sertifikat (autentikasi).' },
        { q: 'Pada TLS handshake, kriptografi asimetris digunakan terutama untuk…', opts: ['Memverifikasi server dan menyepakati kunci sesi secara aman', 'Mengenkripsi seluruh berkas video dan gambar karena paling cepat', 'Menggantikan DNS resolver', 'Menyimpan password pengguna di browser'], ans: 0, exp: 'Asimetris dipakai di tahap handshake; setelah kunci sesi disepakati, lalu lintas HTTP dienkripsi dengan algoritma simetris yang jauh lebih cepat.' },
        { q: 'Pernyataan yang BENAR tentang situs phishing yang memakai https:// adalah…', opts: ['Situs phishing tetap bisa memakai HTTPS, sehingga ejaan domain tetap harus diperiksa', 'Certificate Authority hanya menerbitkan sertifikat untuk lembaga pemerintah', 'HTTPS otomatis memblokir semua situs penipuan', 'Browser melarang form login di domain .xyz'], ans: 0, exp: 'Siapa pun bisa menerbitkan sertifikat untuk domain yang ia miliki, termasuk domain palsu yang menyerupai merek asli.' },
        { q: 'Jika penyerang Wi-Fi mengubah satu karakter pada respons HTML yang dikirim lewat HTTPS, apa yang terjadi?', opts: ['TLS mendeteksi kerusakan integritas dan membatalkan koneksi', 'Browser tetap menampilkan halaman seperti biasa', 'Server otomatis beralih ke HTTP port 80', 'DNS menghapus cache domain'], ans: 0, exp: 'TLS melindungi integritas setiap paket dengan autentikasi pesan (AEAD/MAC), sehingga perubahan di tengah jalan langsung gagal verifikasi.' },
        { q: 'Fungsi header Strict-Transport-Security (HSTS) adalah…', opts: ['Memaksa browser selalu menggunakan HTTPS untuk domain tersebut', 'Menyembunyikan cookie dari JavaScript', 'Mengizinkan permintaan lintas origin', 'Mempercepat resolusi DNS'], ans: 0, exp: 'HSTS mencegah serangan downgrade ke HTTP dengan memerintahkan browser langsung memakai HTTPS.' },
        { q: 'Ketika membuka situs https://siakad.kampus.ac.id/krs?id=5 di Wi-Fi publik, bagian mana yang TIDAK bisa dibaca penyadap Wi-Fi?', opts: ['Path /krs?id=5, cookie sesi, dan isi halaman HTML', 'Alamat IP tujuan server', 'Bahwa perangkatmu sedang memakai port 443', 'Ukuran perkiraan paket yang lewat'], ans: 0, exp: 'Seluruh isi HTTP (path, query, header, cookie, body) terenkripsi oleh TLS. Alamat IP dan nomor port tetap berada di header TCP/IP agar paket bisa dirutekan.' }
      ]
    ),

    // ======================= 3. COOKIE, SESSION & AUTENTIKASI =======================
    L(
      'cookie-session',
      'Keamanan Web',
      'Cookie, Session & Autentikasi Web',
      'HTTP stateless, Set-Cookie, HttpOnly/Secure/SameSite, Session vs JWT, hash sandi',
      [
        A(
          'HTTP Bersifat Stateless: Mengapa Perlu Cookie dan Session',
          `<p>Protokol <b>HTTP bersifat stateless</b> (tidak menyimpan ingatan). Setelah server membalas halaman <code>login.php</code>, server langsung melupakan permintaan tersebut. Ketika dua detik kemudian kamu membuka <code>krs.php</code>, bagi HTTP itu adalah permintaan baru yang sama sekali terpisah.</p>
<p>Agar pengguna tidak perlu mengetik ulang NIM dan kata sandi di setiap klik halaman (seperti praktik login PHP di <a href="#/c/pemrograman-web-dinamis/m/p12">PWD P12</a>), aplikasi web menggabungkan <b>Session</b> (data status login yang disimpan di server) dan <b>Cookie</b> (potongan data kecil di browser yang otomatis dikirim ulang setiap kali browser meminta halaman ke domain yang sama).</p>
<p>Kunci keamanannya: cookie hanya membawa <b>Session ID acak</b> (misalnya <code>PHPSESSID=9a7f...</code>), bukan data sensitif seperti <code>role=admin</code> atau kata sandi. Semua data peran dan identitas tetap tersimpan aman di sisi server.</p>`,
          'Stateless & Sesi'
        ),
        DG.cookieSessionFlow,
        tbl(
          'Atribut Keamanan Cookie yang Wajib Dikenal',
          ['Atribut', 'Fungsi Keamanan', 'Dampak Jika Dilupakan'],
          [
            ['<code>HttpOnly</code>', 'Melarang JavaScript (<code>document.cookie</code>) membaca isi cookie', 'Jika situs punya celah XSS, skrip jahat bisa langsung mencuri ID sesi pengguna'],
            ['<code>Secure</code>', 'Browser hanya boleh mengirim cookie lewat koneksi <code>https://</code>', 'Cookie bisa terbaca penyadap jika pengguna tidak sengaja membuka versi <code>http://</code>'],
            ['<code>SameSite=Lax</code> / <code>Strict</code>', 'Membatasi pengiriman cookie saat permintaan datang dari situs lain', 'Situs lebih rentan terhadap serangan CSRF lintas situs'],
            ['<code>Max-Age</code> / <code>Expires</code>', 'Mengatur umur cookie (tanpa ini, cookie menjadi <em>session cookie</em> sementara)', 'Sesi bisa bertahan terlalu lama di komputer umum jika tidak dibatasi'],
            ['<code>Path</code> &amp; <code>Domain</code>', 'Membatasi jalur URL dan domain mana saja yang menerima cookie', 'Cookie bisa ikut terkirim ke sub-aplikasi lain yang tidak memerlukannya']
          ],
          'Atribut Cookie'
        ),
        A(
          'Session Server-Side, JWT, dan Menyimpan Kata Sandi',
          `<p>Selain session tradisional di server, API modern juga sering memakai <b>JWT</b> (<em>JSON Web Token</em>) yang ditandatangani secara kriptografis. Bedanya:</p>
<ul><li><b>Session di server</b>: mudah dibatalkan seketika (tinggal hapus dari server saat logout atau akun dibekukan), ukuran cookie sangat kecil.</li>
<li><b>JWT (stateless token)</b>: server tidak perlu menyimpan daftar sesi di memori, cocok untuk layanan mikro, tetapi lebih rumit dibatalkan sebelum masa berlakunya habis. Ingat: isi <em>payload</em> JWT hanya di-encode Base64 (bukan dienkripsi), jadi <b>jangan pernah menaruh rahasia atau kata sandi di dalam JWT</b>.</li></ul>
<p>Untuk penyimpanan kata sandi di database, <b>jangan pernah</b> menyimpan teks polos atau hash cepat seperti <code>MD5</code> dan <code>SHA-1</code> (mudah ditembus dengan tabel pelangi dan GPU modern). Gunakan algoritma hash lambat dengan <em>salt</em> unik otomatis seperti <b>bcrypt</b> atau <b>Argon2</b> lewat fungsi bawaan PHP <code>password_hash()</code> dan <code>password_verify()</code>.</p>`,
          'Session, JWT & Sandi'
        ),
        code(
          'Pengaturan Sesi & Hash Kata Sandi yang Aman di PHP',
          'auth_aman.php',
          'php',
          `// 1. Saat mendaftar: simpan hash bcrypt/Argon2, BUKAN teks polos atau MD5
$hash = password_hash($sandiInput, PASSWORD_DEFAULT);

// 2. Saat login: verifikasi hash, lalu perbarui ID sesi (cegah session fixation)
if (password_verify($sandiInput, $user['password_hash'])) {
  session_set_cookie_params([
    'httponly' => true,
    'secure'   => true,
    'samesite' => 'Lax',
  ]);
  session_start();
  session_regenerate_id(true);
  $_SESSION['uid']  = $user['id'];
  $_SESSION['role'] = $user['role'];
}`,
          'Memanggil session_regenerate_id(true) setelah login mencegah serangan session fixation, sedangkan HttpOnly + Secure + SameSite melindungi cookie sesi di browser.'
        ),
        salah(`<ul><li><b>Menyimpan status <code>isAdmin=true</code> langsung di cookie biasa.</b> Pengguna bisa mengubah nilai cookie sendiri lewat DevTools -> Application dalam dua detik.</li>
<li><b>Menyimpan token autentikasi sensitif di <code>localStorage</code> tanpa alasan kuat.</b> Berbeda dari cookie <code>HttpOnly</code>, isi <code>localStorage</code> bisa dibaca bebas oleh skrip JavaScript mana pun jika terjadi XSS.</li>
<li><b>Memakai <code>md5($password)</code> di PHP.</b> MD5 dirancang untuk kecepatan checksum, bukan kata sandi, sehingga jutaan kombinasi bisa ditebak per detik.</li></ul>`)
      ],
      [
        tbl(
          'Ringkasan Cepat: Cookie, Session & Password',
          ['Topik', 'Praktik Terbaik'],
          [
            ['Isi Cookie Sesi', 'Hanya ID sesi acak; data peran/identitas disimpan di server'],
            ['3 Flag Wajib Cookie Sesi', '<code>HttpOnly</code> + <code>Secure</code> + <code>SameSite=Lax/Strict</code>'],
            ['Setelah Login Berhasil', 'Panggil <code>session_regenerate_id(true)</code>'],
            ['Hash Kata Sandi', 'Pakai <code>password_hash()</code> (bcrypt/Argon2), bukan MD5/SHA-1'],
            ['JWT Payload', 'Hanya Base64 + tanda tangan (bukan enkripsi); jangan taruh rahasia']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Latihan Interaktif',
          title: 'Tentukan Pengamanan Cookie & Autentikasi',
          headers: ['Masalah / Kebutuhan', 'Solusi yang Tepat'],
          rows: [
            {
              cells: ['Mencegah skrip JavaScript (XSS) membaca cookie sesi lewat <code>document.cookie</code>'],
              fields: [{ options: ['HttpOnly', 'Secure', 'Max-Age', 'localStorage'], answer: 'HttpOnly' }]
            },
            {
              cells: ['Memastikan cookie sesi hanya dikirim melalui koneksi terenkripsi HTTPS'],
              fields: [{ options: ['HttpOnly', 'Secure', 'SameSite=None', 'Path=/'], answer: 'Secure' }]
            },
            {
              cells: ['Mengurangi risiko cookie ikut terkirim saat form dari situs jahat menembak server kita'],
              fields: [{ options: ['SameSite=Lax / Strict', 'Max-Age=999999', 'MD5', 'localStorage'], answer: 'SameSite=Lax / Strict' }]
            },
            {
              cells: ['Fungsi PHP yang tepat untuk menyimpan kata sandi pengguna ke database'],
              fields: [{ options: ['password_hash() dengan bcrypt/Argon2', 'md5()', 'base64_encode()', 'Simpan teks polos'], answer: 'password_hash() dengan bcrypt/Argon2' }]
            }
          ]
        }
      ],
      [
        { q: 'Apa artinya HTTP bersifat stateless?', a: 'Server tidak menyimpan ingatan tentang permintaan sebelumnya secara bawaan; setiap pasangan request dan response berdiri sendiri.' },
        { q: 'Apa fungsi atribut HttpOnly pada cookie?', a: 'Melarang kode JavaScript di browser (document.cookie) membaca atau mengubah cookie tersebut, sehingga membantu melindungi ID sesi saat terjadi XSS.' },
        { q: 'Apa fungsi atribut Secure dan SameSite pada cookie?', a: 'Secure memastikan cookie hanya dikirim lewat HTTPS; SameSite membatasi pengiriman cookie pada permintaan lintas situs untuk menahan CSRF.' },
        { q: 'Mengapa peran pengguna (role=admin) tidak boleh disimpan langsung di cookie polos?', a: 'Karena pengguna dapat dengan mudah mengubah nilai cookie di browser lewat DevTools; data otorisasi harus disimpan dan diverifikasi di server.' },
        { q: 'Mengapa MD5 tidak layak dipakai untuk menyimpan kata sandi?', a: 'MD5 terlalu cepat dihitung dan tidak memakai salt otomatis, sehingga rentan ditebak dengan brute-force GPU dan rainbow table. Gunakan bcrypt/Argon2 (password_hash).' },
        { q: 'Apakah isi payload JWT terenkripsi secara bawaan?', a: 'Tidak. Payload JWT hanya di-encode dengan Base64URL agar terbaca dan dilindungi tanda tangan (integritas), sehingga tidak boleh berisi data rahasia.' }
      ],
      [
        { q: 'Atribut cookie yang mencegah JavaScript membaca cookie sesi melalui document.cookie adalah…', opts: ['HttpOnly', 'Secure', 'SameSite', 'Expires'], ans: 0, exp: 'HttpOnly membuat cookie hanya dikirim lewat header HTTP dan tidak bisa diakses JavaScript.' },
        { q: 'Mengapa aplikasi web membutuhkan kombinasi Cookie dan Session?', opts: ['Karena HTTP bersifat stateless sehingga perlu pengenal sesi antar permintaan', 'Karena browser tidak bisa mengirim method POST', 'Karena HTML tidak mendukung form login', 'Karena DNS tidak menyimpan kata sandi'], ans: 0, exp: 'Cookie menyimpan ID sesi di browser dan dikirim otomatis pada tiap request agar server bisa mengambil data sesi pengguna.' },
        { q: 'Cara paling aman untuk menyimpan kata sandi pengguna di database PHP adalah…', opts: ['password_hash() memakai bcrypt atau Argon2', 'md5() tanpa salt', 'base64_encode()', 'Disimpan sebagai teks polos di kolom VARCHAR'], ans: 0, exp: 'password_hash() memakai algoritma lambat (bcrypt/Argon2) dengan salt acak unik per pengguna.' },
        { q: 'Seorang mahasiswa membuat fitur login dengan menyetel cookie role=mahasiswa. Mengapa cara ini berbahaya?', opts: ['Pengguna bisa mengubah sendiri cookie menjadi role=admin di DevTools', 'Cookie hanya bisa menyimpan angka', 'Browser menolak cookie bernama role', 'HTTPS tidak mengenkripsi cookie'], ans: 0, exp: 'Nilai cookie di sisi klien bisa dimodifikasi bebas oleh pengguna; peran harus disimpan di session server atau token bertanda tangan.' },
        { q: 'Apa tujuan memanggil session_regenerate_id(true) tepat setelah login berhasil?', opts: ['Mengganti ID sesi lama dengan yang baru untuk mencegah session fixation', 'Menghapus semua tabel di MySQL', 'Mengubah koneksi HTTP menjadi HTTPS', 'Menyimpan kata sandi ke browser'], ans: 0, exp: 'Jika penyerang sempat menanamkan ID sesi sebelum login, regenerasi ID sesi membuat ID lama tidak berlaku lagi.' },
        { q: 'Pernyataan yang TEPAT mengenai JWT (JSON Web Token) standar adalah…', opts: ['Payload-nya hanya di-encode Base64URL (bisa dibaca) dan dilindungi tanda tangan agar tidak dipalsukan', 'Payload-nya otomatis terenkripsi sehingga aman menyimpan PIN ATM', 'JWT hanya bisa dipakai tanpa HTTPS', 'JWT otomatis hangus begitu tab ditutup'], ans: 0, exp: 'JWT standar (JWS) menjamin integritas lewat signature, bukan kerahasiaan isi payload.' }
      ]
    ),

    // ======================= 4. SAME-ORIGIN POLICY & CORS =======================
    L(
      'sop-cors',
      'Keamanan Web',
      'Same-Origin Policy & CORS',
      'Definisi Origin (skema+host+port), alasan browser memblokir lintas origin, preflight OPTIONS',
      [
        A(
          'Apa Itu Origin dan Same-Origin Policy (SOP)?',
          `<p>Saat kamu membuka tab Gmail atau SIAKAD yang sudah login, lalu di tab sebelah kamu membuka situs asing, apa yang mencegah JavaScript di situs asing itu diam-diam memanggil <code>fetch("https://siakad.kampus.ac.id/api/nilai")</code> memakai cookie login-mu dan mencuri datanya?</p>
<p>Jawabannya adalah <b>Same-Origin Policy (SOP)</b>, salah satu aturan keamanan terpenting di dalam setiap browser. SOP membatasi skrip dari satu <b>Origin</b> agar tidak sembarangan membaca respons dari Origin lain.</p>
<p>Sebuah <b>Origin</b> ditentukan oleh <b>tiga komponen tepat sekaligus</b>:</p>
<p><code>Origin = Skema (http/https) + Host (domain/IP) + Port</code></p>
<p>Jika salah satu saja berbeda (misalnya <code>http</code> vs <code>https</code>, subdomain berbeda, atau port <code>3000</code> vs <code>8000</code>), maka kedua alamat itu dianggap <b>Cross-Origin</b> (lintas origin).</p>`,
          'Same-Origin Policy'
        ),
        tbl(
          'Uji Origin: Bandingkan dengan https://siakad.kampus.ac.id/nilai',
          ['Alamat Tujuan', 'Sama Origin?', 'Alasannya'],
          [
            ['<code>https://siakad.kampus.ac.id/krs</code>', '<b>Same-Origin</b>', 'Skema (<code>https</code>), host (<code>siakad.kampus.ac.id</code>), dan port (<code>443</code>) sama; beda path tidak masalah'],
            ['<code>http://siakad.kampus.ac.id/nilai</code>', '<b>Cross-Origin</b>', 'Skema berbeda (<code>http</code> vs <code>https</code>) dan port bawaan berbeda (80 vs 443)'],
            ['<code>https://api.kampus.ac.id/nilai</code>', '<b>Cross-Origin</b>', 'Host/subdomain berbeda (<code>api.kampus.ac.id</code> vs <code>siakad.kampus.ac.id</code>)'],
            ['<code>https://siakad.kampus.ac.id:8443/nilai</code>', '<b>Cross-Origin</b>', 'Port berbeda (<code>8443</code> vs <code>443</code>)'],
            ['<code>http://localhost:3000</code> vs <code>http://localhost:8000</code>', '<b>Cross-Origin</b>', 'Port berbeda (kasus paling sering dialami saat frontend &amp; backend lokal jalan di port terpisah!)']
          ],
          'Contoh Origin'
        ),
        DG.corsFlow,
        A(
          'CORS: Cara Resmi Mengizinkan Lintas Origin',
          `<p>Dalam aplikasi modern, frontend (misalnya <code>https://app.kampus.ac.id</code>) sering memang perlu mengambil data dari API di subdomain lain (<code>https://api.kampus.ac.id</code>). Di sinilah <b>CORS</b> (<em>Cross-Origin Resource Sharing</em>) bekerja: server API secara eksplisit memberi izin lewat header respons HTTP.</p>
<ul><li><b><code>Access-Control-Allow-Origin</code></b>: daftar origin yang boleh membaca respons (misalnya <code>https://app.kampus.ac.id</code>, atau <code>*</code> khusus untuk API publik tanpa kredensial).</li>
<li><b><code>Access-Control-Allow-Methods</code></b>: method yang diizinkan (misalnya <code>GET, POST, PUT, DELETE</code>).</li>
<li><b><code>Access-Control-Allow-Headers</code></b>: header khusus yang diizinkan (misalnya <code>Content-Type, Authorization</code>).</li>
<li><b><code>Access-Control-Allow-Credentials: true</code></b>: wajib ada jika frontend mengirim cookie/kredensial lintas origin. Catatan penting: jika ini <code>true</code>, server <b>dilarang</b> memakai <code>Access-Control-Allow-Origin: *</code> dan wajib menyebut origin spesifik!</li></ul>
<p>Untuk permintaan tertentu yang memakai <code>Content-Type: application/json</code>, header <code>Authorization</code>, atau method seperti <code>PUT</code>/<code>DELETE</code>, browser otomatis mengirim permintaan pendahuluan bernama <b>Preflight</b> dengan method <code>OPTIONS</code> terlebih dahulu sebelum mengirim permintaan utamanya.</p>`,
          'Mekanisme CORS'
        ),
        {
          type: 'terminal',
          label: 'Diagnosa Error CORS',
          title: 'Membaca Pesan Error CORS di DevTools Console',
          shell: '>',
          header: 'Simulasi Console & Perbaikan Server',
          scenarios: [
            {
              label: 'Header Allow-Origin tidak ada',
              code: 'CORS',
              ok: false,
              pill: 'DIBLOKIR',
              cmd: "fetch('https://api.kampus.ac.id/jadwal')",
              res: "Access to fetch at 'https://api.kampus.ac.id/jadwal' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present.",
              exp: 'Perbaikan ada di <b>server API</b>, bukan di kode frontend: tambahkan header <code>Access-Control-Allow-Origin: http://localhost:5173</code> (atau domain frontend produksi) pada respons server.'
            },
            {
              label: 'Preflight OPTIONS ditolak (405)',
              code: '405',
              ok: false,
              pill: 'PREFLIGHT GAGAL',
              cmd: "fetch('https://api.kampus.ac.id/krs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })",
              res: 'Response to preflight request doesn\'t pass access control check: It does not have HTTP ok status (405 Method Not Allowed).',
              exp: 'Karena memakai <code>application/json</code>, browser mengirim <code>OPTIONS /krs</code> dulu. Pastikan server menangani method <code>OPTIONS</code> dengan status <code>204</code>/<code>200</code> beserta header <code>Access-Control-Allow-Headers: Content-Type</code>.'
            },
            {
              label: 'Wildcard * dipakai bersama credentials',
              code: 'ERR',
              ok: false,
              pill: 'TIDAK SAH',
              cmd: "fetch('https://api.kampus.ac.id/me', { credentials: 'include' })",
              res: "The value of the 'Access-Control-Allow-Origin' header must not be the wildcard '*' when the request's credentials mode is 'include'.",
              exp: 'Jika mengirim cookie lintas origin, ganti <code>*</code> menjadi origin spesifik (misalnya <code>https://app.kampus.ac.id</code>) dan kirim <code>Access-Control-Allow-Credentials: true</code>.'
            },
            {
              label: 'Konfigurasi CORS server tepat',
              code: '200',
              ok: true,
              pill: 'DIIZINKAN',
              cmd: "fetch('https://api.kampus.ac.id/jadwal') // server kirim Allow-Origin cocok",
              res: 'HTTP/2 200 OK\nAccess-Control-Allow-Origin: https://app.kampus.ac.id\nContent-Type: application/json\n\n[{"mk":"Basis Data","hari":"Senin"}]',
              exp: 'Origin frontend cocok dengan <code>Access-Control-Allow-Origin</code> dari server, sehingga browser menyerahkan data JSON ke JavaScript.'
            }
          ]
        },
        salah(`<ul><li><b>Mengira error CORS berarti API rusak karena "di Postman jalan, di browser gagal".</b> Postman dan <code>curl</code> tidak menerapkan Same-Origin Policy; hanya browser yang menegakkan CORS.</li>
<li><b>Memasang <code>Access-Control-Allow-Origin: *</code> di semua tempat lalu menganggap API sudah aman.</b> CORS bukan autentikasi! Penyerang tetap bisa menembak API lewat server sendiri atau <code>curl</code> jika tidak ada cek sesi/token.</li>
<li><b>Mematikan keamanan browser dengan ekstensi "Disable CORS" saat produksi.</b> Ekstensi itu hanya berjalan di browsermu sendiri, bukan di browser pengguna lain. Perbaiki header di server (atau pakai proxy).</li></ul>`)
      ],
      [
        tbl(
          'Ringkasan Cepat: SOP & CORS',
          ['Istilah', 'Aturan Singkat'],
          [
            ['Origin', 'Skema + Host + Port (ketiganya harus persis sama agar Same-Origin)'],
            ['Same-Origin Policy (SOP)', 'Aturan bawaan browser yang membatasi JS membaca data dari origin lain'],
            ['CORS', 'Izin resmi dari <b>server tujuan</b> lewat header <code>Access-Control-Allow-*</code>'],
            ['Preflight', 'Permintaan otomatis <code>OPTIONS</code> sebelum request JSON/Authorization/PUT/DELETE'],
            ['Credentials + Wildcard', '<code>Allow-Credentials: true</code> TIDAK boleh digabung dengan <code>Allow-Origin: *</code>']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Latihan Interaktif',
          title: 'Tentukan Same-Origin atau Cross-Origin (terhadap https://siakad.ac.id/home)',
          headers: ['URL Tujuan', 'Status Origin'],
          rows: [
            {
              cells: ['<code>https://siakad.ac.id/api/jadwal</code>'],
              fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Same-Origin' }]
            },
            {
              cells: ['<code>http://siakad.ac.id/home</code>'],
              fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Cross-Origin (beda skema)' }]
            },
            {
              cells: ['<code>https://api.siakad.ac.id/home</code>'],
              fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Cross-Origin (beda host)' }]
            },
            {
              cells: ['<code>https://siakad.ac.id:8080/home</code>'],
              fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Cross-Origin (beda port)' }]
            }
          ]
        }
      ],
      [
        { q: 'Tiga komponen apa saja yang menentukan sebuah Origin di web?', a: 'Skema (http/https), Host (nama domain/IP), dan Port. Jika satu saja berbeda, maka keduanya Cross-Origin.' },
        { q: 'Mengapa browser menerapkan Same-Origin Policy (SOP)?', a: 'Untuk mencegah skrip JavaScript dari situs jahat di satu tab membaca data pribadi pengguna dari situs lain (seperti email atau bank) yang sedang login.' },
        { q: 'Di sisi mana konfigurasi CORS harus diperbaiki saat fetch() diblokir browser?', a: 'Di sisi server tujuan (API) dengan mengirim header respons Access-Control-Allow-Origin (dan header CORS terkait), bukan di kode frontend.' },
        { q: 'Apa itu Preflight Request pada CORS?', a: 'Permintaan pendahuluan otomatis dengan method OPTIONS yang dikirim browser untuk menanyakan izin method dan header sebelum mengirim request utama.' },
        { q: 'Mengapa endpoint yang gagal CORS di browser tetap bisa diakses lewat Postman atau curl?', a: 'Karena Same-Origin Policy dan CORS adalah aturan keamanan yang ditegakkan oleh browser, bukan oleh Postman atau curl.' },
        { q: 'Mengapa Access-Control-Allow-Origin: * tidak boleh dipakai bersama Access-Control-Allow-Credentials: true?', a: 'Browser melarangnya karena kombinasi itu akan membuka data terautentikasi (ber-cookie) kepada situs mana pun di internet.' }
      ],
      [
        { q: 'Dibandingkan dengan https://kampus.ac.id/jadwal, alamat mana yang masih Same-Origin?', opts: ['https://kampus.ac.id/nilai?smt=2', 'http://kampus.ac.id/jadwal', 'https://api.kampus.ac.id/jadwal', 'https://kampus.ac.id:8443/jadwal'], ans: 0, exp: 'Perbedaan path (/nilai) dan query (?smt=2) tetap Same-Origin selama skema, host, dan port sama.' },
        { q: 'Method HTTP yang dikirim browser secara otomatis saat melakukan CORS preflight adalah…', opts: ['OPTIONS', 'HEAD', 'PATCH', 'CONNECT'], ans: 0, exp: 'Preflight selalu memakai method OPTIONS untuk memeriksa izin server sebelum mengirim request utama.' },
        { q: 'Frontend di http://localhost:5173 memanggil API di http://localhost:8000 lalu muncul error CORS. Penyebab utamanya adalah…', opts: ['Port berbeda (5173 vs 8000) sehingga dianggap Cross-Origin dan API belum mengirim header CORS', 'localhost tidak mendukung fetch()', 'JSON hanya boleh dikirim lewat port 443', 'Browser melarang dua tab memakai localhost'], ans: 0, exp: 'Beda port berarti Cross-Origin; server API di port 8000 perlu mengirim header Access-Control-Allow-Origin yang mengizinkan http://localhost:5173.' },
        { q: 'Pernyataan yang BENAR tentang hubungan CORS dan keamanan API adalah…', opts: ['CORS hanya ditegakkan browser, sehingga API sensitif tetap wajib punya autentikasi di server', 'CORS sudah cukup mencegah penyerang memakai curl ke API', 'Error CORS berarti server API sedang mati', 'Header Access-Control-Allow-Origin dipasang di kode HTML frontend'], ans: 0, exp: 'CORS melindungi pengguna di browser, bukan pengganti autentikasi/otorisasi server.' },
        { q: 'Jika frontend mengirim fetch() lintas origin dengan opsi credentials: "include", maka server wajib…', opts: ['Menyebut origin spesifik di Access-Control-Allow-Origin dan menyertakan Access-Control-Allow-Credentials: true', 'Memakai Access-Control-Allow-Origin: * saja', 'Menonaktifkan HTTPS', 'Mengirim semua cookie lewat URL query'], ans: 0, exp: 'Browser menolak wildcard * apabila mode credentials adalah include.' },
        { q: 'Tujuan utama Same-Origin Policy (SOP) di browser adalah…', opts: ['Mencegah skrip dari satu situs membaca data sensitif dari situs lain tanpa izin', 'Mempercepat pemuatan gambar dari CDN', 'Menggantikan enkripsi TLS', 'Menyimpan riwayat Git'], ans: 0, exp: 'SOP mengisolasi antar origin supaya situs asing tidak bisa mencuri data dari situs lain tempat pengguna sedang login.' }
      ]
    ),

    // ======================= 5. KEAMANAN WEB DASAR (OWASP) =======================
    L(
      'owasp-dasar',
      'Keamanan Web',
      'Keamanan Web Dasar (OWASP)',
      'SQL Injection, XSS, CSRF, Broken Access Control (IDOR), dan pencegahan di kode',
      [
        A(
          'Prinsip Utama: Jangan Pernah Percaya Input Pengguna',
          `<p><b>OWASP</b> (<em>Open Worldwide Application Security Project</em>) secara rutin menerbitkan <b>OWASP Top 10</b>, daftar risiko keamanan aplikasi web yang paling sering menyebabkan kebocoran data di dunia nyata. Sebagian besar celah itu berakar dari satu kebiasaan yang sama: <b>memercayai input dari browser secara mentah</b>.</p>
<p>Ingat pelajaran <a href="#/c/alat-kerja-web/m/devtools">DevTools</a>: atribut HTML seperti <code>required</code>, <code>maxlength</code>, atau tombol yang disembunyikan dengan CSS bisa dihapus pengguna dalam dua detik. Validasi di browser hanya untuk kenyamanan pengguna; <b>pengamanan sebenarnya wajib ditegakkan di sisi server</b>.</p>`,
          'Prinsip OWASP'
        ),
        DG.owaspMap,
        A(
          'SQL Injection (SQLi) dan Prepared Statements',
          `<p>Di <a href="#/c/sif002-basis-data/m/p4">Basis Data</a> dan <a href="#/c/pemrograman-web-dinamis/m/p12">PWD</a>, server PHP mengirim perintah SQL ke MySQL. Jika input pengguna disambungkan langsung ke string SQL:</p>
<p><code>SELECT * FROM users WHERE nim = '$nim' AND sandi = '$sandi'</code></p>
<p>Lalu penyerang mengetikkan <code>' OR '1'='1' -- </code> pada kolom NIM, maka kueri berubah makna menjadi selalu benar (<code>TRUE</code>) sehingga ia bisa masuk tanpa tahu kata sandi!</p>
<p><b>Cara mencegahnya:</b> selalu gunakan <b>Prepared Statement</b> (parameter terikat dengan tanda <code>?</code>). Database mengompilasi kerangka perintah SQL terlebih dahulu, lalu memasukkan input pengguna murni sebagai <b>data</b>, sehingga karakter tanda kutip tidak pernah bisa mengubah struktur SQL.</p>`,
          'SQL Injection'
        ),
        code(
          'Perbandingan Kode PHP: Rentan vs Aman (SQLi & XSS)',
          'cari_mhs.php',
          'php',
          `// RENTAN SQL Injection + XSS (JANGAN DITIRU!)
// $q = $_GET['q'];
// $res = $conn->query("SELECT nama FROM mhs WHERE nim = '$q'");
// echo "<p>Hasil untuk: " . $q . "</p>";

// AMAN: Prepared Statement (cegah SQLi) + htmlspecialchars (cegah XSS)
$q = trim($_GET['q'] ?? '');
$stmt = $conn->prepare('SELECT nama FROM mhs WHERE nim = ?');
$stmt->bind_param('s', $q);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();

$aman = htmlspecialchars($q, ENT_QUOTES, 'UTF-8');
echo '<p>Hasil untuk: ' . $aman . '</p>';`,
          'Prepared statement memisahkan perintah SQL dari nilai input; htmlspecialchars() mengubah <, >, dan tanda kutip menjadi entitas teks biasa sehingga tidak dijalankan sebagai skrip.'
        ),
        A(
          'XSS, CSRF, dan Broken Access Control (IDOR)',
          `<p>Selain SQL Injection, tiga celah klasik lain yang wajib kamu kenali saat membangun aplikasi web:</p>
<ul><li><b>XSS (Cross-Site Scripting)</b>: terjadi saat input seperti <code>&lt;script&gt;alert(1)&lt;/script&gt;</code> atau <code>&lt;img src=x onerror=...&gt;</code> dicetak mentah ke HTML. Skrip penyerang berjalan di browser korban (bisa <em>Reflected</em> dari URL atau <em>Stored</em> tersimpan di database komentar). Pencegahannya: selalu lakukan <b>output escaping</b> (<code>htmlspecialchars()</code> di PHP, <code>textContent</code> alih-alih <code>innerHTML</code> di JS) dan pasang header <b>Content-Security-Policy (CSP)</b>.</li>
<li><b>CSRF (Cross-Site Request Forgery)</b>: korban sedang login di <code>siakad.kampus.ac.id</code>, lalu membuka situs jebakan yang diam-diam mengirim form POST ke <code>siakad.kampus.ac.id/hapus-krs</code>. Karena browser otomatis mengirim cookie sesi, server mengira permintaan itu asli dari korban. Pencegahannya: pasang <b>CSRF Token</b> acak per sesi di form + atribut cookie <b><code>SameSite=Lax/Strict</code></b>.</li>
<li><b>Broken Access Control / IDOR</b> (peringkat 1 di OWASP Top 10): aplikasi mengecek "apakah sudah login?", tetapi lupa mengecek "apakah data ini milikmu?". Contoh klasik: mahasiswa A membuka <code>krs.php?id=102</code>, lalu mengganti URL menjadi <code>krs.php?id=103</code> dan langsung melihat data mahasiswa B. Pencegahannya: selalu ambil <code>$uid</code> dari <code>$_SESSION</code> dan verifikasi kepemilikan atau hak akses (<em>role</em>) di server pada setiap permintaan.</li></ul>`,
          'XSS, CSRF & IDOR'
        ),
        tbl(
          'Peta Cepat 4 Celah OWASP dan Pertahanannya',
          ['Celah', 'Ciri Kode Rentan', 'Pertahanan Utama'],
          [
            ['<b>SQL Injection</b>', 'Menyambung input langsung ke string query SQL (<code>"WHERE id=" . $_GET["id"]</code>)', '<b>Prepared Statement</b> (<code>prepare</code> + <code>bind_param</code> / PDO)'],
            ['<b>XSS</b>', 'Mencetak input mentah ke HTML (<code>echo $_GET["q"]</code> atau <code>el.innerHTML = input</code>)', '<b>Output escaping</b> (<code>htmlspecialchars</code>, <code>textContent</code>) + CSP'],
            ['<b>CSRF</b>', 'Aksi penting (ubah sandi/hapus data) hanya mengandalkan cookie tanpa verifikasi asal form', '<b>Token anti-CSRF</b> + cookie <code>SameSite=Lax/Strict</code>'],
            ['<b>Broken Access / IDOR</b>', 'Query hanya memakai <code>WHERE id = ?</code> tanpa mengecek <code>user_id</code> sesi atau role', '<b>Cek otorisasi di server</b> (<code>WHERE id = ? AND user_id = ?</code>)']
          ],
          'Peta OWASP'
        ),
        salah(`<ul><li><b>Mengandalkan atribut HTML <code>required</code> atau validasi JavaScript saja.</b> Penyerang bisa mengirim permintaan langsung lewat <code>curl</code> tanpa menyentuh formulir HTML.</li>
<li><b>Menyembunyikan tombol "Hapus" di UI untuk mahasiswa lalu mengira aman.</b> Jika endpoint <code>POST /hapus.php</code> tidak mengecek <code>$_SESSION['role'] === 'admin'</code>, mahasiswa tetap bisa menembak URL itu langsung.</li>
<li><b>Mengira <code>htmlspecialchars()</code> mencegah SQL Injection.</b> Salah sasaran! <code>htmlspecialchars()</code> mencegah XSS pada output HTML, sedangkan SQL Injection dicegah dengan Prepared Statement.</li></ul>`)
      ],
      [
        tbl(
          'Checklist Keamanan Sebelum Deploy Aplikasi Web',
          ['Cek', 'Tindakan Wajib'],
          [
            ['Query Database', '100% memakai Prepared Statement, nol penggabungan string input ke SQL'],
            ['Output HTML/JS', 'Escape semua teks pengguna (<code>htmlspecialchars</code> / <code>textContent</code>)'],
            ['Aksi Ubah/Hapus', 'Memakai method <code>POST</code> + CSRF token + cookie <code>SameSite</code>'],
            ['Hak Akses (Otorisasi)', 'Setiap endpoint memeriksa sesi &amp; kepemilikan data di server'],
            ['Koneksi &amp; Sandi', 'HTTPS aktif, cookie <code>HttpOnly; Secure</code>, sandi di-hash <code>password_hash()</code>']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Latihan Interaktif',
          title: 'Identifikasi Celah Keamanan dan Pilih Perbaikannya',
          headers: ['Kasus pada Kode Aplikasi', 'Jenis Celah', 'Perbaikan Utama'],
          rows: [
            {
              cells: ['<code>$conn->query("SELECT * FROM mhs WHERE nim=\'" . $_POST["nim"] . "\'");</code>'],
              fields: [
                { options: ['SQL Injection', 'XSS', 'CSRF', 'IDOR'], answer: 'SQL Injection' },
                { options: ['Prepared Statement', 'htmlspecialchars()', 'CSRF Token', 'Cek user_id sesi'], answer: 'Prepared Statement' }
              ]
            },
            {
              cells: ['Kolom komentar mencetak <code>echo $komentar;</code> sehingga tag <code>&lt;script&gt;</code> ikut berjalan'],
              fields: [
                { options: ['SQL Injection', 'XSS', 'CSRF', 'IDOR'], answer: 'XSS' },
                { options: ['Prepared Statement', 'htmlspecialchars()', 'CSRF Token', 'Cek user_id sesi'], answer: 'htmlspecialchars()' }
              ]
            },
            {
              cells: ['Pengguna mengganti <code>nilai.php?id=15</code> menjadi <code>id=16</code> lalu bisa melihat nilai mahasiswa lain'],
              fields: [
                { options: ['SQL Injection', 'XSS', 'CSRF', 'IDOR'], answer: 'IDOR' },
                { options: ['Prepared Statement', 'htmlspecialchars()', 'CSRF Token', 'Cek user_id sesi'], answer: 'Cek user_id sesi' }
              ]
            },
            {
              cells: ['Situs jebakan mengirim form tersembunyi ke <code>/ubah-email.php</code> memanfaatkan cookie login korban'],
              fields: [
                { options: ['SQL Injection', 'XSS', 'CSRF', 'IDOR'], answer: 'CSRF' },
                { options: ['Prepared Statement', 'htmlspecialchars()', 'CSRF Token', 'Cek user_id sesi'], answer: 'CSRF Token' }
              ]
            }
          ]
        }
      ],
      [
        { q: 'Mengapa validasi form di HTML/JavaScript saja tidak cukup untuk keamanan?', a: 'Karena validasi di browser bisa dilewati lewat DevTools atau permintaan langsung dengan curl; validasi keamanan wajib dilakukan di server.' },
        { q: 'Apa itu SQL Injection dan bagaimana cara utama mencegahnya?', a: 'Serangan yang memanipulasi perintah SQL lewat input pengguna yang disambungkan sebagai string. Pencegahannya adalah Prepared Statement (parameter terikat).' },
        { q: 'Apa itu XSS (Cross-Site Scripting) dan bagaimana cara mencegahnya?', a: 'Penyisipan skrip berbahaya ke halaman web yang dijalankan di browser korban. Dicegah dengan output escaping (htmlspecialchars/textContent) dan CSP.' },
        { q: 'Apa perbedaan utama antara XSS dan CSRF?', a: 'XSS menyuntikkan dan menjalankan skrip jahat di dalam situs korban, sedangkan CSRF memaksa browser korban mengirim permintaan tidak sah ke situs lain memakai cookie sesi yang sudah aktif.' },
        { q: 'Apa itu IDOR (Insecure Direct Object Reference) dalam Broken Access Control?', a: 'Celah saat pengguna cukup mengganti parameter ID (misalnya ?id=103) untuk mengakses data milik orang lain karena server tidak mengecek kepemilikan data.' },
        { q: 'Apakah menyembunyikan tombol Admin di halaman HTML sudah cukup mengamankan fitur Admin?', a: 'Tidak. Penyerang tetap bisa menembak URL endpoint admin secara langsung jika server tidak memeriksa role pada sesi.' },
        { q: 'Apa beda peran htmlspecialchars() dan Prepared Statement?', a: 'htmlspecialchars() mengamankan output HTML dari XSS, sedangkan Prepared Statement mengamankan kueri database dari SQL Injection.' }
      ],
      [
        { q: 'Cara paling efektif mencegah SQL Injection saat mengakses MySQL dari PHP adalah…', opts: ['Memakai Prepared Statement (prepare + bind_param / PDO)', 'Menyembunyikan form memakai CSS', 'Memakai method GET sebagai pengganti POST', 'Menghapus atribut HttpOnly pada cookie'], ans: 0, exp: 'Prepared statement memisahkan kerangka perintah SQL dari data input sehingga input tidak pernah dieksekusi sebagai kode SQL.' },
        { q: 'Komentar pengguna mengandung <script>...</script> lalu ikut dieksekusi saat halaman dibuka pengguna lain. Ini disebut…', opts: ['Stored XSS', 'SQL Injection', 'DNS Spoofing', 'CORS Preflight'], ans: 0, exp: 'Skrip berbahaya yang tersimpan di database dan berjalan di browser pengunjung lain adalah Stored Cross-Site Scripting (XSS).' },
        { q: 'Saat mencetak teks input pengguna ke HTML di PHP, fungsi bawaan untuk mencegah XSS adalah…', opts: ['htmlspecialchars($teks, ENT_QUOTES, "UTF-8")', 'md5($teks)', 'json_decode($teks)', 'session_start()'], ans: 0, exp: 'htmlspecialchars() mengubah karakter khusus seperti <, >, ", dan \' menjadi entitas HTML aman.' },
        { q: 'Mahasiswa A login, membuka /krs.php?id=102, lalu mengganti URL menjadi /krs.php?id=103 dan berhasil melihat KRS mahasiswa B. Celah ini termasuk…', opts: ['Broken Access Control (IDOR)', 'CSRF', 'TLS Downgrade', 'NXDOMAIN'], ans: 0, exp: 'Server lupa memverifikasi apakah data id=103 benar-benar milik pengguna yang sedang login (Broken Access Control / IDOR).' },
        { q: 'Kombinasi pertahanan standar untuk mencegah serangan CSRF pada form web adalah…', opts: ['Token anti-CSRF unik per sesi dan atribut cookie SameSite', 'Enkripsi MD5 dan port 80', 'Access-Control-Allow-Origin: * dan localStorage', 'Atribut HTML required dan placeholder'], ans: 0, exp: 'Token anti-CSRF memastikan permintaan berasal dari form asli situs, diperkuat dengan SameSite=Lax/Strict pada cookie sesi.' },
        { q: 'Mengapa tombol "Hapus Akun" yang disembunyikan lewat CSS untuk pengguna biasa tetap tidak aman tanpa cek di server?', opts: ['Pengguna tetap dapat mengirim request langsung ke URL endpoint penghapusan lewat DevTools atau curl', 'CSS tidak bekerja pada koneksi HTTPS', 'Browser otomatis menampilkan semua tombol tersembunyi', 'Prepared statement hanya bekerja jika tombol terlihat'], ans: 0, exp: 'Keamanan di sisi tampilan (UI) mudah dilewati; setiap endpoint wajib memeriksa otorisasi peran dan kepemilikan di server.' },
        { q: 'Di JavaScript, cara paling aman menyisipkan teks dari pengguna ke elemen DOM tanpa memicu XSS adalah memakai…', opts: ['element.textContent', 'element.innerHTML', 'document.write()', 'eval()'], ans: 0, exp: 'textContent memperlakukan seluruh string murni sebagai teks biasa tanpa mem-parsing tag HTML atau skrip.' }
      ]
    )
  ]
};

JKW.meetings.forEach((m, i) => { m.nomor = i + 1; });

module.exports = JKW;
