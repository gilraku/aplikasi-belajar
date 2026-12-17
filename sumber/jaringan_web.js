// Jalur mandiri "Jaringan & Keamanan Web Dasar":
// Menyambungkan materi jaringan komputer (DSI P9) dengan praktik web dinamis (PWD P11–P13),
// Basis Data (SQL), dan Alat Kerja Web (HTTP/DevTools):
// 1) DNS, Alamat IP & Port  2) HTTPS, TLS & Sertifikat  3) Cookie, Session & Autentikasi
// 4) Same-Origin Policy & CORS  5) Keamanan Web Dasar (OWASP)
const DG = require('./dg_jaringan_web.js');

const A = (title, html, label) => ({ type: 'article', label, title, html });
const tbl = (title, headers, rows, label, extra) => Object.assign({ type: 'table', label: label || 'Ringkasan', title, headers, rows }, extra || {});
const callout = (tone, heading, html) => ({ type: 'callout', tone, heading, html });
const salah = html => callout('rose', 'Kekeliruan yang sering terjadi', html);
const pick = (...s) => s;
const L = (id, bab, judul, ket, materi, cheatsheet, simulator, flashcards, quiz) => ({
  id, nomor: 0, bab, judul, ket, ujian: 'Latihan',
  materi, cheatsheet, simulator, flashcards, quiz
});

const JKW = {
  id: 'jaringan-keamanan-web',
  nama: 'Jaringan & Keamanan Web Dasar',
  jalur: true,
  ket: 'Pelajaran mandiri mendalam untuk menyambungkan jaringan komputer (DSI P9) dengan praktik web dinamis (PWD): DNS & port, HTTPS/TLS, Cookie & Session, aturan CORS browser, hingga audit keamanan web dasar (OWASP). Lengkap dengan lab HTTP, bedah kode interaktif, detektif bug, dan simulator.',
  meetings: [
    // ======================= 1. DNS, ALAMAT IP & PORT =======================
    L(
      'dns-ip',
      'Jaringan Web',
      'DNS, Alamat IP & Port',
      'Resolusi DNS bertahap, IPv4/IPv6 & NAT, record DNS, TCP/UDP, nomor port, dan diagnosa jaringan',
      [
        A(
          'Mengapa Domain Harus Diterjemahkan',
          `<p>Di materi <a href="#/c/dasar-sistem-informasi/m/p9">DSI P9 (Jaringan &amp; Internet)</a> kamu mengenal bahwa perangkat di internet saling berkomunikasi memakai <b>alamat IP</b> (Internet Protocol), misalnya <code>103.20.11.5</code> (IPv4) atau <code>2001:db8:85a3::8a2e:370:7334</code> (IPv6). Karena manusia sulit menghafal deretan angka, kita memakai <b>nama domain</b> seperti <code>siakad.kampus.ac.id</code>.</p>
<p><b>DNS</b> (<em>Domain Name System</em>) bekerja seperti buku telepon terdistribusi berskala global. Setiap kali kamu membuka alamat web (seperti di <a href="#/c/alat-kerja-web/m/cara-kerja-web">Cara Kerja Web</a>), sistem menerjemahkan domain itu dari kanan ke kiri mengikuti struktur pohon:</p>
<ul><li><b>Root (<code>.</code>)</b>: puncak hierarki DNS yang tidak terlihat di address bar.</li>
<li><b>TLD (Top-Level Domain)</b>: akhiran seperti <code>.com</code>, <code>.org</code>, atau kode negara <code>.id</code> (beserta turunannya <code>.ac.id</code> untuk perguruan tinggi).</li>
<li><b>Domain utama (SLD)</b>: nama milik organisasi, misalnya <code>kampus.ac.id</code>.</li>
<li><b>Subdomain</b>: layanan terpisah di bawah domain utama, misalnya <code>siakad.kampus.ac.id</code>, <code>api.kampus.ac.id</code>, atau <code>mail.kampus.ac.id</code>.</li></ul>
<p>Agar internet tidak melambat karena jutaan permintaan berulang ke server puncak, setiap jawaban DNS dilengkapi <b>TTL</b> (<em>Time To Live</em>), yaitu durasi (dalam detik) berapa lama hasil pencarian boleh disimpan di <b>cache</b> browser, OS, dan resolver ISP. Saat admin memindahkan server ke IP baru, sebagian pengguna masih melihat server lama sampai TTL cache mereka habis.</p>`,
          'Konsep Dasar'
        ),
        {
          type: 'flow',
          label: 'Alur Cepat',
          title: 'Dari Mengetik URL Hingga Koneksi Terbuka',
          items: ['Ketik URL', 'Cek Cache OS/Browser', 'Tanya Resolver DNS', 'Terima IP + TTL', 'Buka Koneksi IP:Port'],
          highlight: 2,
          note: 'Jika alamat masih ada di cache lokal dan TTL belum habis, browser langsung melompat ke tahap terakhir tanpa bertanya ke jaringan.'
        },
        DG.dnsFlow,
        {
          type: 'tabs',
          label: 'Bedah Alamat IP',
          title: 'IPv4 Publik, IP Privat & NAT, serta IPv6',
          tabs: [
            {
              label: 'IPv4 Publik vs Privat',
              blocks: [
                A(
                  'Mengapa Alamat IP Laptopmu Berbeda dengan IP di Internet?',
                  `<p><b>IPv4</b> memakai 32-bit (4 angka 0 sampai 255), sehingga total alamat uniknya hanya sekitar <b>4,3 miliar</b>. Jumlah itu jauh lebih kecil dari total ponsel, laptop, router, dan perangkat IoT di dunia.</p>
<p>Solusinya, sebagian rentang IP ditetapkan sebagai <b>IP Privat (RFC 1918)</b> yang boleh dipakai berulang di setiap rumah, kos, atau kampus tanpa bentrok di internet publik:</p>
<ul><li><code>10.0.0.0/8</code> (10.x.x.x, sering dipakai jaringan korporat &amp; cloud)</li>
<li><code>172.16.0.0/12</code> (172.16.x.x sampai 172.31.x.x, sering dipakai Docker)</li>
<li><code>192.168.0.0/16</code> (192.168.x.x, standar router Wi-Fi rumah/kos)</li></ul>
<p>Saat laptopmu (<code>192.168.1.12</code>) membuka situs kampus, router Wi-Fi menjalankan <b>NAT</b> (<em>Network Address Translation</em>): mengganti alamat pengirim menjadi satu <b>IP Publik</b> milik ISP sambil mencatat nomor port agar balasan server kembali ke laptopmu, bukan ke HP teman sekos.</p>`
                )
              ]
            },
            {
              label: 'Loopback (localhost)',
              blocks: [
                A(
                  '127.0.0.1 dan Alamat 0.0.0.0 Saat Ngoding Lokal',
                  `<p>Saat menjalankan XAMPP, Apache, atau <code>npm run dev</code>, kamu sering melihat alamat <code>http://localhost:8000</code> atau <code>http://127.0.0.1:8000</code>. Keduanya adalah <b>alamat loopback</b>: paket jaringan tidak pernah keluar dari kartu jaringan komputermu.</p>
<p>Bandingkan tiga alamat saat menjalankan server lokal:</p>
<ul><li><code>127.0.0.1</code> (<code>localhost</code>): hanya bisa diakses dari komputermu sendiri.</li>
<li><code>192.168.1.12</code> (IP LAN): bisa diakses HP/laptop lain yang terhubung di <b>Wi-Fi yang sama</b> (asalkan firewall mengizinkan port tersebut).</li>
<li><code>0.0.0.0</code> (pada konfigurasi bind server): perintah agar server mendengarkan <em>semua</em> antarmuka jaringan (lokal maupun LAN).</li></ul>`
                )
              ]
            },
            {
              label: 'IPv6 (128-bit)',
              blocks: [
                A(
                  'Mengapa Internet Beralih ke IPv6?',
                  `<p><b>IPv6</b> memakai 128-bit yang ditulis dalam heksadesimal terpisah titik dua, misalnya <code>2001:0db8:0000:0000::1</code> (disingkat <code>2001:db8::1</code>). Jumlah alamatnya mencapai sekitar <b>3,4 x 10<sup>38</sup></b>, cukup untuk memberi alamat unik bagi triliunan perangkat tanpa bergantung penuh pada NAT.</p>
<p>Di DNS, domain modern umumnya memasang <b>dual-stack</b>: memiliki record <code>A</code> (untuk klien IPv4) sekaligus record <code>AAAA</code> (untuk klien IPv6) secara bersamaan.</p>`
                )
              ]
            }
          ]
        },
        tbl(
          'Jenis Record DNS yang Paling Sering Dipakai',
          [
            { label: 'Record', note: 'Nama tipe record yang dikonfigurasi di panel DNS (Cloudflare, cPanel, Route53, dll.).' },
            { label: 'Fungsi Utama', note: 'Peran record tersebut saat resolver menanyakan domain.' },
            { label: 'Contoh Nilai', note: 'Bentuk isian nyata di zona DNS kampus.' }
          ],
          [
            ['<code>A</code>', 'Memetakan nama domain ke alamat <b>IPv4</b> (32-bit)', '<code>kampus.ac.id -> 103.20.11.5</code>'],
            ['<code>AAAA</code>', 'Memetakan nama domain ke alamat <b>IPv6</b> (128-bit)', '<code>kampus.ac.id -> 2001:db8::5</code>'],
            ['<code>CNAME</code>', 'Membuat alias domain ke nama domain lain (tidak langsung ke IP)', '<code>www.kampus.ac.id -> kampus.ac.id</code>'],
            ['<code>MX</code>', 'Menentukan server penerima email beserta prioritasnya', '<code>10 mail.kampus.ac.id</code>'],
            ['<code>TXT</code>', 'Menyimpan teks verifikasi domain dan kebijakan anti-spam email (SPF, DKIM, DMARC)', '<code>v=spf1 include:_spf.google.com ~all</code>'],
            ['<code>NS</code>', 'Menunjuk authoritative nameserver yang mengelola seluruh record domain', '<code>ns1.hosting.id</code>']
          ],
          'Record DNS',
          { defaultNote: 'Klik judul kolom untuk melihat penjelasan tambahan tiap kolom.' }
        ),
        A(
          'Nomor Port dan Beda TCP vs UDP',
          `<p>Bayangkan <b>alamat IP</b> sebagai alamat sebuah gedung kampus, sedangkan <b>nomor port</b> (0 sampai 65535) adalah nomor ruang kelas di dalam gedung itu. Satu server fisik bisa menjalankan web, database, dan SSH sekaligus karena setiap layanan membuka nomor port berbeda:</p>
<ul><li><b>Well-Known Ports (0 sampai 1023)</b>: dipesan untuk protokol standar seperti <code>22</code> (SSH), <code>53</code> (DNS), <code>80</code> (HTTP), <code>443</code> (HTTPS).</li>
<li><b>Registered Ports (1024 sampai 49151)</b>: dipakai aplikasi umum seperti <code>3306</code> (MySQL/MariaDB di <a href="#/c/sif002-basis-data/m/p6">Basis Data P6</a>), <code>5432</code> (PostgreSQL), <code>8000</code>/<code>8080</code> (server pengembangan).</li>
<li><b>Ephemeral Ports (49152 sampai 65535)</b>: port sementara yang otomatis dipakai browser sebagai port pengirim saat membuka koneksi keluar.</li></ul>
<p>Untuk mengangkut data antar port, internet memakai dua protokol transport utama:</p>
<ul><li><b>TCP</b> (<em>Transmission Control Protocol</em>): memulai dengan <em>3-way handshake</em> (SYN, SYN-ACK, ACK), menjamin urutan paket rapi dan kirim ulang jika ada paket hilang. Dipakai oleh HTTP/HTTPS, MySQL, dan SSH.</li>
<li><b>UDP</b> (<em>User Datagram Protocol</em>): langsung kirim tanpa handshake, sangat cepat dan ringan tetapi tidak menjamin pengiriman ulang. Dipakai oleh query <b>DNS standar</b> (port 53), video call, game daring, serta HTTP/3 (QUIC).</li></ul>`,
          'Port & Transport'
        ),
        {
          type: 'terminal',
          label: 'Simulasi Terminal',
          title: 'Mendiagnosis DNS dan Koneksi Port',
          shell: '$',
          header: 'Terminal Jaringan (nslookup, dig, curl)',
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
              label: 'Lihat TTL & record lengkap (dig)',
              code: 'DIG',
              ok: true,
              pill: 'TTL 300s',
              cmd: 'dig +noall +answer siakad.kampus.ac.id A',
              res: 'siakad.kampus.ac.id.   300   IN   A   103.20.11.5',
              exp: 'Angka <code>300</code> berarti TTL tersisa 300 detik (5 menit). Sebelum migrasi server, admin biasanya menurunkan TTL menjadi 60 atau 300 detik sehari sebelumnya supaya perpindahan IP cepat merata.'
            },
            {
              label: 'Salah ketik domain (NXDOMAIN)',
              code: 'ERR',
              ok: false,
              pill: 'NXDOMAIN',
              cmd: 'nslookup siakadd.kampus.ac.id',
              res: "** server can't find siakadd.kampus.ac.id: NXDOMAIN",
              exp: '<b>NXDOMAIN</b> (Non-Existent Domain) berarti nama domain memang tidak terdaftar di DNS. Di Chrome error ini muncul sebagai <code>DNS_PROBE_FINISHED_NXDOMAIN</code>.'
            },
            {
              label: 'Server hidup tapi port salah',
              code: 'REFUSED',
              ok: false,
              pill: 'DITOLAK',
              cmd: 'curl -I http://127.0.0.1:8080',
              res: 'curl: (7) Failed to connect to 127.0.0.1 port 8080: Connection refused',
              exp: 'Komputer tujuan (<code>127.0.0.1</code>) aktif, tetapi tidak ada aplikasi yang sedang berjalan di port <code>8080</code>. Periksa apakah Apache/Node sudah menyala dan cek port aslinya.'
            },
            {
              label: 'Cek koneksi HTTPS di port 443',
              code: '200',
              ok: true,
              pill: 'TERHUBUNG',
              cmd: 'curl -I https://siakad.kampus.ac.id',
              res: 'HTTP/2 200\ncontent-type: text/html; charset=utf-8\nstrict-transport-security: max-age=31536000',
              exp: 'Browser dan curl otomatis memilih port <code>443</code> untuk <code>https://</code> dan menerima status <code>200</code> bersama header keamanan HSTS.'
            },
            {
              label: 'Cek record email (MX)',
              code: 'MX',
              ok: true,
              pill: 'EMAIL OK',
              cmd: 'dig +short kampus.ac.id MX',
              res: '10 aspmx.l.google.com.\n20 alt1.aspmx.l.google.com.',
              exp: 'Angka <code>10</code> dan <code>20</code> adalah prioritas: angka lebih kecil dicoba lebih dulu oleh server pengirim email; <code>20</code> dipakai sebagai cadangan jika server utama sibuk.'
            }
          ]
        },
        {
          type: 'detective',
          label: 'Detektif Jaringan',
          title: 'Audit 4 Kesalahan Konfigurasi DNS & Port',
          rules: [
            'Record A berisi IPv4; CNAME berisi nama domain lain (bukan angka IP).',
            'Port standar HTTPS adalah 443, HTTP adalah 80, MySQL adalah 3306.',
            'localhost / 127.0.0.1 hanya bisa diakses di perangkat sendiri.',
            'Turunkan TTL sebelum migrasi server agar cache cepat diperbarui.'
          ],
          headers: ['Komponen', 'Konfigurasi Bermasalah', 'Catatan'],
          rows: [
            ['Subdomain <code>www</code>', '<code>CNAME -> 103.20.11.5</code>', 'Seharusnya menunjuk nama domain atau memakai record A'],
            ['Web Produksi HTTPS', '<code>https://siakad.ac.id:3306</code>', 'Port layanan tertukar dengan database'],
            ['Tautan Tugas Dosen', '<code>http://localhost:8000/tugas</code>', 'Dikirim ke WhatsApp grup kelas'],
            ['Persiapan Pindah Server', '<code>TTL = 604800 (7 hari)</code>', 'Akan pindah hosting 2 jam lagi']
          ],
          bugs: [
            { row: 0, col: 1, fixed: '<code>CNAME -> kampus.ac.id</code> (atau <code>A -> 103.20.11.5</code>)', explain: '<b>Record CNAME</b> hanya boleh menunjuk ke nama domain lain, bukan langsung ke alamat IP. Jika ingin menunjuk langsung ke IPv4 <code>103.20.11.5</code>, gunakan record <code>A</code>.' },
            { row: 1, col: 1, fixed: '<code>https://siakad.ac.id</code> (port standar <code>443</code>)', explain: '<b>Port 3306</b> adalah port bawaan MySQL/MariaDB (dan tidak boleh dibuka ke internet publik). Web HTTPS berjalan di port <code>443</code>.' },
            { row: 2, col: 1, fixed: 'Deploy ke hosting publik (mis. <code>https://tugas.vercel.app</code>)', explain: '<b>localhost</b> selalu menunjuk komputer si pembuka tautan. Dosen yang mengklik link localhost di laptopnya tidak akan melihat server yang ada di laptopmu.' },
            { row: 3, col: 1, fixed: 'Turunkan <code>TTL = 300</code> (5 menit) jauh sebelum migrasi', explain: 'Dengan TTL 7 hari, resolver ISP akan menahan alamat IP server lama sampai seminggu penuh meskipun kamu sudah mengganti record DNS.' }
          ]
        },
        {
          type: 'reveal',
          label: 'Tebak Cepat',
          title: 'Klik untuk Menguji Pemahaman DNS, IP & Port',
          items: [
            { prompt: 'Apa bedanya 127.0.0.1 dengan 192.168.1.10?', answer: 'Loopback vs IP LAN Privat', reason: '127.0.0.1 hanya bisa dibuka di komputermu sendiri, sedangkan 192.168.1.10 bisa diakses perangkat lain di jaringan Wi-Fi lokal yang sama.' },
            { prompt: 'Mengapa query DNS standar memakai UDP port 53, bukan TCP?', answer: 'Lebih cepat tanpa handshake', reason: 'Satu pertanyaan & jawaban DNS sangat kecil (biasanya < 512 byte), sehingga UDP menghindari jeda 3-way handshake TCP.' },
            { prompt: 'Jika record A dihapus tetapi record MX tetap ada, apa yang terjadi?', answer: 'Web tidak bisa dibuka, email tetap jalan', reason: 'Record A mengatur IP server web, sedangkan pengiriman email membaca record MX yang terpisah.' },
            { prompt: 'Kapan browser perlu menuliskan nomor port di URL seperti :3000?', answer: 'Saat layanan memakai port non-standar', reason: 'Untuk port 80 (HTTP) dan 443 (HTTPS), browser otomatis mengisinya tanpa perlu ditulis di URL.' },
            { prompt: 'Mengapa error "Connection refused" berbeda dari "NXDOMAIN"?', answer: 'Port mati vs Domain tidak ada', reason: 'NXDOMAIN gagal di tahap DNS (nama tidak ditemukan); Connection refused berarti IP sudah ketemu tetapi tidak ada aplikasi yang mendengar di port tujuan.' },
            { prompt: 'Mengapa 5 HP di satu Wi-Fi rumah terlihat punya IP publik yang sama di internet?', answer: 'Karena NAT di router Wi-Fi', reason: 'Router menerjemahkan seluruh IP privat 192.168.x.x keluar memakai satu IP publik bersama.' }
          ]
        },
        salah(`<ul><li><b>Mengirim link <code>http://localhost/...</code> ke teman atau dosen.</b> <code>localhost</code> selalu menunjuk komputer si pembuka tautan, bukan laptopmu.</li>
<li><b>Membuka port MySQL (<code>3306</code>) langsung ke internet publik.</b> Database seharusnya hanya bisa diakses oleh server aplikasi di jaringan privat atau <code>127.0.0.1</code>.</li>
<li><b>Mengira DNS hanya dipakai oleh web browser.</b> Email (<code>MX</code>/<code>TXT</code>), SSH, pembaruan sistem, dan aplikasi mobile juga bergantung pada DNS.</li>
<li><b>Lupa menurunkan TTL sebelum pindah hosting.</b> Akibatnya sebagian pengunjung tetap diarahkan ke server lama selama berjam-jam.</li></ul>`)
      ],
      [
        {
          type: 'flow',
          label: 'Alur DNS',
          title: 'Urutan Resolusi Nama Domain',
          items: ['Cache Lokal', 'Resolver (1.1.1.1)', 'Root (.)', 'TLD (.ac.id)', 'Authoritative', 'IP:Port'],
          highlight: 4
        },
        tbl(
          'Ringkasan Cepat: Record DNS, IP & Port Wajib Hafal',
          ['Komponen / Port', 'Peran Utama'],
          [
            ['<code>A</code> / <code>AAAA</code> / <code>CNAME</code>', 'Domain -> IPv4 / Domain -> IPv6 / Alias ke domain lain'],
            ['<code>MX</code> / <code>TXT</code> / <code>NS</code>', 'Server email / Verifikasi & SPF-DKIM / Nameserver resmi'],
            ['IP Privat (RFC 1918)', '<code>10.x.x.x</code>, <code>172.16-31.x.x</code>, <code>192.168.x.x</code> (butuh NAT ke internet)'],
            ['<code>127.0.0.1</code> (<code>localhost</code>)', 'Loopback lokal komputer sendiri; tidak bisa dibuka orang lain'],
            ['Port <code>80</code> / <code>443</code> / <code>22</code> / <code>53</code> / <code>3306</code>', 'HTTP / HTTPS / SSH / DNS / MySQL-MariaDB'],
            ['TCP vs UDP', 'TCP andal + berurutan (HTTP, SQL); UDP cepat tanpa handshake (DNS, video call)']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Simulator 1 • DNS & Port',
          title: 'Pilih Record DNS atau Port yang Tepat',
          headers: ['Kebutuhan / Kasus', 'Pilihan Tepat'],
          rows: [
            { cells: ['Mengarahkan <code>kampus.ac.id</code> ke alamat IPv4 <code>103.20.11.5</code>'], fields: [{ options: ['Record A', 'Record AAAA', 'Record CNAME', 'Record MX'], answer: 'Record A' }] },
            { cells: ['Mengarahkan <code>kampus.ac.id</code> ke alamat IPv6 <code>2001:db8::5</code>'], fields: [{ options: ['Record A', 'Record AAAA', 'Record CNAME', 'Record TXT'], answer: 'Record AAAA' }] },
            { cells: ['Membuat <code>www.kampus.ac.id</code> menjadi alias dari <code>kampus.ac.id</code>'], fields: [{ options: ['Record A', 'Record CNAME', 'Record MX', 'Record NS'], answer: 'Record CNAME' }] },
            { cells: ['Menentukan server penerima email untuk <code>@kampus.ac.id</code>'], fields: [{ options: ['Record AAAA', 'Record CNAME', 'Record MX', 'Port 443'], answer: 'Record MX' }] },
            { cells: ['Port bawaan untuk mengakses situs <code>https://siakad.kampus.ac.id</code>'], fields: [{ options: ['Port 22', 'Port 80', 'Port 443', 'Port 3306'], answer: 'Port 443' }] },
            { cells: ['Port bawaan database MySQL/MariaDB pada XAMPP atau server lokal'], fields: [{ options: ['Port 53', 'Port 80', 'Port 443', 'Port 3306'], answer: 'Port 3306' }] }
          ]
        },
        {
          type: 'exercise',
          label: 'Simulator 2 • Diagnosa Gangguan',
          title: 'Cocokkan Gejala Jaringan dengan Penyebab Paling Tepat',
          headers: ['Gejala yang Muncul', 'Penyebab Utama'],
          rows: [
            { cells: ['Browser menampilkan <code>DNS_PROBE_FINISHED_NXDOMAIN</code>'], fields: [{ options: ['Domain salah ketik / tidak terdaftar', 'Port 8080 belum dijalankan', 'TTL terlalu kecil', 'Kabel LAN IPv6 putus'], answer: 'Domain salah ketik / tidak terdaftar' }] },
            { cells: ['<code>curl http://127.0.0.1:8080</code> menjawab <code>Connection refused</code>'], fields: [{ options: ['Domain salah ketik / tidak terdaftar', 'Tidak ada aplikasi mendengar di port 8080', 'Record MX hilang', 'NAT router penuh'], answer: 'Tidak ada aplikasi mendengar di port 8080' }] },
            { cells: ['Teman tidak bisa membuka tautan <code>http://localhost/toko</code> yang kamu kirim'], fields: [{ options: ['localhost menunjuk komputer teman sendiri', 'Port 80 butuh sertifikat TLS', 'DNS menolak kata toko', 'MySQL belum di-start'], answer: 'localhost menunjuk komputer teman sendiri' }] },
            { cells: ['Baru ganti IP hosting 10 menit lalu, di sebagian HP masih membuka server lama'], fields: [{ options: ['Cache DNS lama belum melewati TTL', 'Browser tidak mendukung IPv4', 'Port 443 otomatis berubah jadi 80', 'TCP memblokir IP baru'], answer: 'Cache DNS lama belum melewati TTL' }] },
            { cells: ['Dua laptop di Wi-Fi kos punya IP <code>192.168.1.4</code> &amp; <code>192.168.1.5</code>, tetapi situs cek-IP menampilkan IP publik yang sama'], fields: [{ options: ['Router memakai NAT untuk berbagi 1 IP publik', 'DNS salah memberi alamat IP', 'Kedua laptop memakai alamat loopback', 'Protokol UDP menggabungkan IP'], answer: 'Router memakai NAT untuk berbagi 1 IP publik' }] }
          ]
        }
      ],
      [
        { q: 'Apa fungsi utama DNS dalam jaringan web?', a: 'Menerjemahkan nama domain yang mudah dibaca manusia (seperti kampus.ac.id) menjadi alamat IP komputer server.' },
        { q: 'Apa urutan pencarian DNS saat alamat belum ada di cache lokal?', a: 'Browser/OS -> Recursive Resolver (ISP/1.1.1.1) -> Root Server (.) -> TLD Server (.id/.com) -> Authoritative Nameserver -> IP.' },
        { q: 'Apa bedanya record DNS A, AAAA, CNAME, dan MX?', a: 'A untuk IPv4, AAAA untuk IPv6, CNAME untuk alias domain ke domain lain, dan MX untuk menentukan server penerima email.' },
        { q: 'Apa arti TTL (Time To Live) pada DNS?', a: 'Batas waktu (dalam detik) berapa lama hasil jawaban DNS boleh disimpan di cache sebelum resolver bertanya ulang.' },
        { q: 'Apa fungsi NAT (Network Address Translation) pada router Wi-Fi?', a: 'Menerjemahkan banyak alamat IP privat (seperti 192.168.1.x) di jaringan lokal agar bisa mengakses internet memakai satu IP publik bersama.' },
        { q: 'Sebutkan tiga rentang alamat IP Privat (RFC 1918)!', a: '10.0.0.0/8, 172.16.0.0/12 (172.16 sampai 172.31), dan 192.168.0.0/16.' },
        { q: 'Mengapa satu server dengan satu IP bisa menjalankan web dan MySQL sekaligus?', a: 'Karena tiap layanan menggunakan nomor port berbeda (misalnya HTTPS di port 443 dan MySQL di port 3306).' },
        { q: 'Mengapa tautan http://localhost/tugas.php tidak bisa dibuka dari laptop teman?', a: 'Karena localhost (127.0.0.1) adalah alamat loopback yang selalu merujuk ke perangkat orang yang membukanya sendiri.' },
        { q: 'Apa perbedaan utama antara TCP dan UDP?', a: 'TCP membuat koneksi dulu (3-way handshake) dan menjamin data urut tanpa hilang; UDP langsung kirim lebih cepat tanpa handshake (misalnya DNS standar, video call).' },
        { q: 'Apa perbedaan error NXDOMAIN dan Connection refused?', a: 'NXDOMAIN berarti nama domain tidak ditemukan di DNS; Connection refused berarti host ditemukan tetapi tidak ada aplikasi yang aktif di port tujuan.' }
      ],
      [
        { q: 'Record DNS yang memetakan nama domain ke alamat IPv4 adalah…', opts: ['A', 'CNAME', 'MX', 'TXT'], ans: 0, exp: 'Record A menyimpan IPv4; AAAA untuk IPv6, CNAME untuk alias domain, MX untuk email, TXT untuk verifikasi teks.' },
        { q: 'Urutan pencarian DNS saat alamat belum tersimpan di cache lokal adalah…', opts: ['Resolver -> Root -> TLD -> Authoritative', 'Authoritative -> TLD -> Root -> Resolver', 'TLD -> Browser -> Root -> MySQL', 'Root -> Authoritative -> Browser'], ans: 0, exp: 'Recursive resolver bertanya ke Root, dirujuk ke TLD, lalu ke Authoritative nameserver pemilik domain.' },
        { q: 'Port bawaan untuk koneksi HTTPS dan MySQL secara berurutan adalah…', opts: ['443 dan 3306', '80 dan 22', '53 dan 443', '8080 dan 80'], ans: 0, exp: 'HTTPS memakai port 443, sedangkan MySQL/MariaDB memakai port 3306.' },
        { q: 'Kamu mengganti IP server hosting, tetapi di laptopmu masih mengarah ke server lama selama 20 menit. Penyebab paling mungkin adalah…', opts: ['Cache DNS lama belum melewati batas TTL', 'Port 443 tidak mendukung IP baru', 'Browser tidak bisa memakai IPv4', 'Record MX bentrok dengan HTML'], ans: 0, exp: 'Resolver dan OS menyimpan cache DNS sesuai nilai TTL sebelum mengambil record terbaru.' },
        { q: 'Kamu mengirim alamat http://127.0.0.1/toko/ ke teman lewat WhatsApp, lalu di HP teman gagal dibuka. Alasannya…', opts: ['127.0.0.1 selalu menunjuk perangkat sendiri (loopback)', '127.0.0.1 hanya bekerja di jaringan Wi-Fi kampus', 'Browser HP memblokir alamat angka', 'Port 80 wajib memakai IPv6'], ans: 0, exp: '127.0.0.1 (localhost) hanya dapat diakses dari perangkat lokal tempat server itu berjalan.' },
        { q: 'Pesan "Connection refused" pada port 8080 di localhost menunjukkan…', opts: ['Perangkat aktif tetapi tidak ada layanan yang berjalan di port 8080', 'Nama domain tidak terdaftar di DNS', 'Sertifikat TLS sudah kedaluwarsa', 'Koneksi internet sedang putus'], ans: 0, exp: 'Connection refused berarti host menolak koneksi karena tidak ada aplikasi yang mendengarkan port tersebut.' },
        { q: 'Alamat IP mana yang termasuk rentang IP Privat (RFC 1918) dan tidak dirutekan langsung di internet publik?', opts: ['192.168.10.25', '8.8.8.8', '1.1.1.1', '103.20.11.5'], ans: 0, exp: '192.168.0.0/16 adalah rentang IP privat; 8.8.8.8, 1.1.1.1, dan 103.20.11.5 adalah IP publik.' },
        { q: 'Mekanisme pada router rumah yang membuat banyak perangkat ber-IP 192.168.x.x bisa berinternet memakai satu IP publik disebut…', opts: ['NAT (Network Address Translation)', 'DNS Authoritative', 'CNAME Alias', 'HSTS'], ans: 0, exp: 'NAT menerjemahkan IP privat lokal menjadi IP publik router saat keluar ke internet.' },
        { q: 'Mengapa protokol TCP lebih cocok untuk transaksi perbankan dan web dibanding UDP standar?', opts: ['TCP menjamin urutan paket dan mengirim ulang paket yang hilang', 'TCP tidak memakai alamat IP', 'TCP hanya berjalan di port 53', 'UDP tidak bisa dipakai di Wi-Fi'], ans: 0, exp: 'TCP bersifat reliable (berurutan dan retransmit bila hilang), sedangkan UDP mengutamakan kecepatan tanpa jaminan pengiriman ulang.' },
        { q: 'Sebelum memindahkan server web ke IP baru besok pagi, langkah DNS terbaik yang biasa dilakukan admin hari ini adalah…', opts: ['Menurunkan nilai TTL (misalnya ke 300 detik) agar pergantian IP cepat menyebar', 'Menghapus semua record NS terlebih dahulu', 'Mengubah record A menjadi record MX', 'Menaikkan TTL menjadi 30 hari'], ans: 0, exp: 'TTL rendah membuat resolver tidak menahan cache IP lama terlalu lama saat jam migrasi tiba.' }
      ]
    ),

    // ======================= 2. HTTPS, TLS & SERTIFIKAT =======================
    L(
      'https-tls',
      'Jaringan Web',
      'HTTPS, TLS & Sertifikat Digital',
      'Ancaman MITM, TLS handshake, enkripsi asimetris vs simetris, rantai CA, HSTS, dan uji sertifikat',
      [
        A(
          'Mengapa HTTP Biasa Rentan Disadap (MITM)',
          `<p>Permintaan <b>HTTP</b> biasa dikirim dalam bentuk teks polos (<em>plaintext</em>). Saat kamu mengakses web lewat Wi-Fi kafe, hotspot kos, atau router perantara, siapa saja yang berada di jalur jaringan (serangan <b>Man-in-the-Middle / MITM</b>) dapat membaca kata sandi, mencuri cookie sesi, bahkan menyuntikkan iklan atau skrip jahat ke halaman HTML sebelum sampai di layarmu.</p>
<p>Ingat catatan penting dari <a href="#/c/pemrograman-web-dinamis/m/p11">PWD P11</a> dan <a href="#/c/alat-kerja-web/m/cara-kerja-web">Cara Kerja Web</a>: mengirim form dengan method <code>POST</code> saja <b>tidak mengenkripsi data</b>. POST hanya memindahkan data dari URL ke badan request. Yang benar-benar mengenkripsi jalur komunikasi adalah <b>HTTPS</b>, yaitu HTTP yang dibungkus protokol <b>TLS</b> (<em>Transport Layer Security</em>, penerus SSL).</p>
<p>HTTPS memberikan <b>tiga jaminan keamanan</b> sekaligus:</p>
<ol><li><b>Kerahasiaan (Confidentiality)</b>: seluruh isi HTTP (path URL, query string, header, cookie, form login, dan respons) dienkripsi menjadi deretan byte acak.</li>
<li><b>Integritas (Integrity)</b>: setiap paket dilengkapi kode autentikasi pesan (AEAD). Jika pihak tengah mengubah satu huruf saja di perjalanan, TLS langsung mendeteksi dan memutus koneksi.</li>
<li><b>Autentikasi (Authentication)</b>: lewat sertifikat digital yang ditandatangani CA, browser memastikan kamu benar-benar terhubung ke server asli pemilik domain tersebut, bukan server tiruan.</li></ol>`,
          'Mengapa HTTPS'
        ),
        DG.tlsHandshake,
        {
          type: 'tabs',
          label: 'Bedah Kriptografi TLS',
          title: 'Mengapa TLS Memakai Asimetris, Simetris, dan Rantai CA Sekaligus?',
          tabs: [
            {
              label: '1. Kunci Asimetris (Handshake)',
              blocks: [
                A(
                  'Pertukaran Rahasia di Depan Umum',
                  `<p>Masalah klasik enkripsi adalah: bagaimana browser dan server menyepakati kunci rahasia padahal belum pernah bertemu sebelumnya dan jaringannya sedang disadap?</p>
<p>TLS menyelesaikannya dengan <b>kriptografi asimetris</b> (seperti ECDHE untuk pertukaran kunci dan RSA/ECDSA untuk tanda tangan). Server punya <b>kunci publik</b> (dibagikan ke semua orang di dalam sertifikat) dan <b>kunci privat</b> (disimpan rapat di server). Berkat matematika pertukaran kunci Diffie-Hellman (ECDHE), browser dan server dapat menghitung <b>kunci sesi rahasia yang identik</b> tanpa pernah mengirim kunci itu dalam bentuk polos, sekaligus menyediakan <em>Forward Secrecy</em> (rekaman lalu lintas lama tetap aman meski kunci privat server bocor di masa depan).</p>`
                )
              ]
            },
            {
              label: '2. Kunci Simetris (Data HTTP)',
              blocks: [
                A(
                  'Kecepatan Tinggi untuk Halaman, JSON, dan Video',
                  `<p>Enkripsi asimetris secara matematis sangat berat (ratusan kali lebih lambat). Jika dipakai untuk mengenkripsi halaman web atau file beberapa megabyte, server akan cepat kewalahan.</p>
<p>Maka tepat setelah handshake selesai dan kunci sesi disepakati, TLS beralih ke <b>enkripsi simetris</b> (seperti <code>AES-256-GCM</code> atau <code>ChaCha20-Poly1305</code>). Keduanya memakai kunci sesi yang sama untuk mengenkripsi dan mendekripsi seluruh lalu lintas HTTP dengan kecepatan tinggi.</p>`
                )
              ]
            },
            {
              label: '3. Rantai Sertifikat (Chain of Trust)',
              blocks: [
                A(
                  'Bagaimana Browser Percaya pada Sertifikat Server?',
                  `<p>Siapa saja bisa membuat sertifikat sendiri (<em>self-signed</em>) yang mengaku sebagai <code>bank-asli.co.id</code>. Browser tidak akan percaya begitu saja. Browser memeriksa <b>rantai kepercayaan</b> (<em>Chain of Trust</em>):</p>
<ol><li><b>Root CA</b>: lembaga tepercaya (misalnya ISRG/Let's Encrypt, DigiCert) yang sertifikat akarnya sudah tertanam resmi di sistem operasi/browser.</li>
<li><b>Intermediate CA</b>: sertifikat perantara yang ditandatangani oleh Root CA.</li>
<li><b>Leaf Certificate (Sertifikat Domain)</b>: sertifikat milik <code>siakad.kampus.ac.id</code> yang ditandatangani Intermediate CA, memuat daftar nama domain sah (<b>SAN</b>) dan tanggal kedaluwarsa.</li></ol>
<p>Jika satu mata rantai putus, nama domain tidak cocok, atau tanggalnya lewat, browser langsung menampilkan layar merah peringatan keamanan.</p>`
                )
              ]
            }
          ]
        },
        tbl(
          'Perbandingan Enkripsi Simetris, Asimetris, dan Hashing',
          ['Aspek', 'Enkripsi Simetris', 'Enkripsi Asimetris', 'Hashing (Satu Arah)'],
          [
            ['Kunci', '1 kunci rahasia bersama', '2 kunci: Publik + Privat', 'Tanpa kunci dekripsi (tidak bisa dibalik)'],
            ['Kecepatan', 'Sangat cepat', 'Relatif lambat', 'Cepat (SHA-256) / sengaja lambat (bcrypt)'],
            ['Peran di Web', 'Enkripsi isi lalu lintas HTTPS setelah handshake', 'Verifikasi sertifikat &amp; kesepakatan kunci saat TLS handshake', 'Tanda tangan sertifikat (SHA-256) &amp; simpan password (bcrypt/Argon2)'],
            ['Contoh', 'AES-GCM, ChaCha20', 'RSA, ECDSA, ECDHE', 'SHA-256, bcrypt, Argon2']
          ],
          'Kriptografi'
        ),
        A(
          'Sertifikat Digital, CA, HSTS, dan Mixed Content',
          `<p>Di era modern, memasang HTTPS tidak lagi mahal: <b>Let's Encrypt</b> menyediakan sertifikat TLS gratis dan otomatis diperpanjang setiap 90 hari lewat protokol ACME (dipakai otomatis oleh Vercel, Cloudflare, dan banyak server Linux).</p>
<p>Dua konsep lanjutan yang sering ditemui pengembang web saat memasang HTTPS:</p>
<ul><li><b>HSTS (<code>Strict-Transport-Security</code>)</b>: tanpa HSTS, ketika pengguna mengetik <code>kampus.ac.id</code> tanpa <code>https://</code>, browser mungkin sempat mengirim 1 request <code>http://</code> polos sebelum dialihkan <code>301</code>. Penyerang MITM bisa mencegat celah pertama itu (<em>SSL Stripping</em>). Dengan header <code>Strict-Transport-Security: max-age=31536000</code>, browser mengingat agar selalu langsung memakai <code>https://</code>.</li>
<li><b>Mixed Content</b>: terjadi jika halaman utama dibuka lewat <code>https://</code> tetapi memuat skrip atau gambar lewat <code>http://</code> polos. Browser modern otomatis memblokir <em>active mixed content</em> (JS/CSS via HTTP) karena penyadap bisa mengubah skrip itu untuk membajak halaman HTTPS-mu.</li></ul>`,
          'Sertifikat & HSTS'
        ),
        {
          type: 'http-lab',
          label: 'Lab HTTP -> HTTPS',
          title: 'Tebak Respons Server pada Pengamanan HTTPS',
          desc: 'Pilih kasus di kiri, baca request-nya, tebak status code yang tepat, lalu periksa header keamanan TLS/HSTS pada balasannya.',
          cases: [
            {
              label: 'Akses awal lewat http:// polos',
              req: { method: 'GET', url: '/jadwal', host: 'siakad.kampus.ac.id', headers: [['Accept', 'text/html']] },
              status: '301 Moved Permanently',
              opts: pick('200 OK', '301 Moved Permanently', '403 Forbidden', '500 Internal Server Error'),
              res: { headers: [['Location', 'https://siakad.kampus.ac.id/jadwal']] },
              why: 'Server yang aman selalu mengalihkan koneksi <code>http://</code> secara permanen (<b>301</b>) ke versi <code>https://</code> sebelum mengirim halaman sensitif.'
            },
            {
              label: 'Halaman HTTPS dengan HSTS aktif',
              req: { method: 'GET', url: '/jadwal', host: 'siakad.kampus.ac.id', headers: [['Accept', 'text/html']] },
              status: '200 OK',
              opts: pick('200 OK', '301 Moved Permanently', '401 Unauthorized', '404 Not Found'),
              res: { headers: [['Content-Type', 'text/html; charset=utf-8'], ['Strict-Transport-Security', 'max-age=31536000; includeSubDomains']], body: '<!DOCTYPE html><h1>Jadwal Kuliah</h1>...' },
              why: 'Halaman dikirim lewat terowongan TLS (<b>200 OK</b>) disertai header <b>HSTS</b> agar browser otomatis memaksa HTTPS selama 1 tahun ke depan untuk domain beserta subdomainnya.'
            },
            {
              label: 'Sertifikat baru belum dipasang di server baru',
              req: { method: 'GET', url: '/api/ping', host: 'staging.kampus.ac.id' },
              status: '526 Invalid SSL Certificate',
              opts: pick('200 OK', '302 Found', '404 Not Found', '526 Invalid SSL Certificate'),
              res: { headers: [['Content-Type', 'text/plain']], body: 'Origin server certificate is expired or self-signed (failed CA verification).' },
              why: 'Reverse proxy/CDN (seperti Cloudflare mode Full Strict) menolak terhubung ke server asal jika sertifikat TLS server asal kedaluwarsa atau tidak ditandatangani CA sah.'
            }
          ]
        },
        {
          type: 'choices',
          label: 'Uji Pemahaman',
          title: 'Apa yang Dilindungi HTTPS dan Apa yang Tidak?',
          desc: 'Klik setiap kasus untuk mengecek batas perlindungan HTTPS yang sering disalahpahami:',
          options: [
            {
              label: 'Kata sandi POST di Wi-Fi kafe',
              badge: 'Dilindungi',
              title: 'Kata sandi yang dikirim lewat form POST di Wi-Fi publik',
              tone: 'emerald',
              text: '<b>Benar, dilindungi.</b> Seluruh badan request POST, header, dan cookie terenkripsi oleh TLS sehingga penyadap di Wi-Fi yang sama hanya melihat data acak.'
            },
            {
              label: 'Situs phishing ber-HTTPS',
              badge: 'Tidak Dijamin',
              title: 'Situs penipuan (phishing) tidak mungkin punya alamat https://',
              tone: 'rose',
              text: '<b>Keliru!</b> Penipu juga bisa mendapatkan sertifikat gratis (misalnya Let\'s Encrypt) untuk domain palsu seperti <code>bank-resmi-hadiah.xyz</code>. HTTPS hanya menjamin jalur ke domain itu terenkripsi, bukan bahwa pemilik domain itu jujur.'
            },
            {
              label: 'Nama domain di ISP',
              badge: 'Sebagian Terlihat',
              title: 'Nama domain tujuan tersembunyi total dari ISP',
              tone: 'amber',
              text: '<b>Perlu tahu batasnya.</b> Path lengkap (<code>/nilai/rahasia</code>), cookie, dan isi halaman terenkripsi, tetapi nama domain (<code>siakad.kampus.ac.id</code>) umumnya tetap terlihat oleh ISP lewat query DNS dan SNI (kecuali memakai DNS-over-HTTPS + ECH).'
            },
            {
              label: 'Sisipan iklan/skrip di jalan',
              badge: 'Dilindungi',
              title: 'Mencegah router/pihak tengah menyisipkan skrip iklan ke HTML',
              tone: 'emerald',
              text: '<b>Benar, dilindungi.</b> Berkat jaminan integritas TLS, modifikasi paket di perjalanan langsung gagal verifikasi dan koneksi dibatalkan.'
            },
            {
              label: 'Celah SQLi / XSS di server',
              badge: 'Tidak Dijamin',
              title: 'Aplikasi HTTPS otomatis kebal dari SQL Injection & XSS',
              tone: 'rose',
              text: '<b>Keliru!</b> HTTPS hanya mengenkripsi data <em>selama transit di jaringan</em>. Begitu input penyerang didekripsi di server, kode PHP/JS yang rentan SQLi atau XSS tetap bisa dieksploitasi.'
            }
          ]
        },
        {
          type: 'steps',
          label: 'Praktik Langsung',
          title: '4 Langkah Memeriksa Keamanan Sertifikat Situs di Browser',
          items: [
            { title: 'Cek ejaan domain utama di address bar', tag: 'Cegah phishing', how: 'Baca domain dari kanan sebelum garis miring pertama. Waspadai domain tiruan seperti <code>kampus-ac-id.login.xyz</code> (domain aslinya adalah <code>login.xyz</code>, bukan <code>kampus.ac.id</code>!).' },
            { title: 'Buka detail koneksi HTTPS di sisi kiri URL', tag: 'Info situs', how: 'Klik ikon pengaturan/gembok di sebelah kiri address bar Chrome/Firefox lalu pilih <b>Connection is secure -> Certificate is valid</b>.' },
            { title: 'Periksa penerbit (Issued By) dan masa berlaku', tag: 'CA & tanggal', how: 'Pastikan sertifikat diterbitkan CA yang dikenal (misalnya <em>Let\'s Encrypt</em>, <em>Google Trust Services</em>, <em>DigiCert</em>) dan tanggalnya masih aktif.' },
            { title: 'Jangan pernah klik "Lanjutkan (tidak aman)" di situs login', tag: 'Waspada MITM', how: 'Jika browser memunculkan layar merah <code>NET::ERR_CERT_AUTHORITY_INVALID</code> di Wi-Fi publik, tutup tab itu karena bisa jadi ada penyadapan MITM atau captive portal.' }
          ]
        },
        {
          type: 'terminal',
          label: 'Simulasi Terminal TLS',
          title: 'Membaca Peringatan Sertifikat dari Terminal',
          shell: '$',
          header: 'Diagnosa Sertifikat TLS (curl)',
          scenarios: [
            {
              label: 'Sertifikat valid (CA cocok)',
              code: 'OK',
              ok: true,
              pill: 'VALID',
              cmd: 'curl -vI https://siakad.kampus.ac.id 2>&1 | grep -E "subject:|issuer:|expire"',
              res: '*  subject: CN=siakad.kampus.ac.id\n*  issuer: C=US; O=Let\'s Encrypt; CN=R10\n*  expire date: Jun 15 23:59:59 2027 GMT',
              exp: 'Nama domain cocok, penerbit adalah CA tepercaya (Let\'s Encrypt), dan masa berlaku masih aktif.'
            },
            {
              label: 'Sertifikat kedaluwarsa',
              code: 'EXPIRED',
              ok: false,
              pill: 'KEDALUWARSA',
              cmd: 'curl -I https://lama.kampus.ac.id',
              res: 'curl: (60) SSL certificate problem: certificate has expired',
              exp: 'Admin lupa memperpanjang sertifikat (atau cron Certbot gagal). Di browser muncul <code>NET::ERR_CERT_DATE_INVALID</code>.'
            },
            {
              label: 'Domain tidak cocok dengan sertifikat',
              code: 'MISMATCH',
              ok: false,
              pill: 'TIDAK COCOK',
              cmd: 'curl -I https://api.kampus.ac.id',
              res: "curl: (60) SSL: no alternative certificate subject name matches target host name 'api.kampus.ac.id'",
              exp: 'Sertifikat hanya diterbitkan untuk <code>siakad.kampus.ac.id</code>, bukan <code>api.kampus.ac.id</code>. Perlu menambahkan subdomain itu di SAN atau memakai sertifikat wildcard <code>*.kampus.ac.id</code>.'
            },
            {
              label: 'Sertifikat self-signed di server uji',
              code: 'UNTRUSTED',
              ok: false,
              pill: 'BUKAN CA',
              cmd: 'curl -I https://uji-lokal.internal',
              res: 'curl: (60) SSL certificate problem: self-signed certificate',
              exp: 'Sertifikat ditandatangani sendiri tanpa CA tepercaya. Hanya wajar untuk lab internal; dilarang keras untuk situs produksi publik.'
            }
          ]
        },
        salah(`<ul><li><b>Menganggap ikon gembok/HTTPS berarti situs pasti jujur.</b> HTTPS hanya mengenkripsi jalur ke domain yang kamu buka, bukan memeriksa kejujuran pemiliknya.</li>
<li><b>Menonaktifkan pengecekan sertifikat (<code>curl -k</code> atau <code>verify=False</code>) di kode produksi.</b> Tindakan itu mematikan autentikasi TLS dan membuka pintu lebar bagi MITM.</li>
<li><b>Memuat skrip JS dari <code>http://</code> di dalam halaman <code>https://</code> (Mixed Content).</b> Browser akan memblokirnya demi keamanan.</li></ul>`)
      ],
      [
        tbl(
          'Ringkasan Cepat: HTTPS & TLS',
          ['Konsep', 'Inti'],
          [
            ['3 Jaminan TLS', 'Kerahasiaan (enkripsi), Integritas (anti-ubah), Autentikasi (identitas domain)'],
            ['Handshake TLS', 'Kriptografi <b>asimetris</b> (ECDHE/RSA) + verifikasi rantai CA untuk menyepakati kunci sesi'],
            ['Pengiriman Data HTTP', 'Kriptografi <b>simetris</b> (AES-GCM/ChaCha20) karena jauh lebih cepat'],
            ['HSTS', '<code>Strict-Transport-Security</code> memaksa browser selalu memakai HTTPS tanpa melewati HTTP dulu'],
            ['Mixed Content', 'Aset <code>http://</code> di dalam halaman <code>https://</code> (skrip/CSS diblokir browser)'],
            ['Batas HTTPS', 'Tidak menjamin situs bebas phishing; tidak mencegah SQLi/XSS di sisi server']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Simulator 1 • Skenario HTTPS/TLS',
          title: 'Analisis Skenario Keamanan Koneksi Web',
          headers: ['Situasi', 'Kesimpulan yang Benar'],
          rows: [
            { cells: ['Mengirim form login memakai <code>POST</code> di <code>http://</code> (tanpa S) pada Wi-Fi kafe'], fields: [{ options: ['Aman karena memakai POST', 'Tidak aman, kata sandi bisa disadap MITM', 'Diblokir otomatis oleh DNS'], answer: 'Tidak aman, kata sandi bisa disadap MITM' }] },
            { cells: ['Situs <code>https://hadiah-bank-resmi.xyz</code> memiliki sertifikat HTTPS aktif'], fields: [{ options: ['Pasti situs resmi bank', 'Koneksi terenkripsi, tetapi domain tetap patut dicurigai phishing', 'Tidak memakai enkripsi TLS'], answer: 'Koneksi terenkripsi, tetapi domain tetap patut dicurigai phishing' }] },
            { cells: ['Alasan TLS beralih ke enkripsi simetris setelah handshake selesai'], fields: [{ options: ['Enkripsi simetris jauh lebih cepat untuk aliran data besar', 'Enkripsi asimetris dilarang di port 443', 'Sertifikat CA tidak mendukung HTML'], answer: 'Enkripsi simetris jauh lebih cepat untuk aliran data besar' }] },
            { cells: ['Header respons yang mencegah serangan downgrade HTTP dengan memaksa HTTPS'], fields: [{ options: ['Content-Type', 'Strict-Transport-Security (HSTS)', 'Access-Control-Allow-Origin'], answer: 'Strict-Transport-Security (HSTS)' }] },
            { cells: ['Halaman <code>https://kampus.ac.id</code> memuat <code>&lt;script src="http://cdn.lain/app.js"&gt;</code>'], fields: [{ options: ['Active Mixed Content, diblokir browser modern', 'Otomatis dilindungi HSTS', 'Dianggap Same-Origin'], answer: 'Active Mixed Content, diblokir browser modern' }] }
          ]
        },
        {
          type: 'exercise',
          label: 'Simulator 2 • Error Sertifikat',
          title: 'Cocokkan Pesan Error Sertifikat dengan Penyebabnya',
          headers: ['Pesan Error TLS', 'Penyebab Utama'],
          rows: [
            { cells: ['<code>NET::ERR_CERT_DATE_INVALID</code>'], fields: [{ options: ['Sertifikat kedaluwarsa atau jam perangkat salah', 'Subdomain tidak masuk daftar SAN', 'Server memakai port 80', 'DNS tidak ditemukan'], answer: 'Sertifikat kedaluwarsa atau jam perangkat salah' }] },
            { cells: ['<code>ERR_TLS_CERT_ALTNAME_INVALID</code>'], fields: [{ options: ['Sertifikat kedaluwarsa', 'Nama domain yang dibuka tidak cocok dengan SAN sertifikat', 'Koneksi terlalu lambat', 'Cookie tidak punya HttpOnly'], answer: 'Nama domain yang dibuka tidak cocok dengan SAN sertifikat' }] },
            { cells: ['<code>self-signed certificate</code>'], fields: [{ options: ['Sertifikat dibuat sendiri tanpa tanda tangan CA tepercaya', 'Sertifikat diterbitkan Let\'s Encrypt', 'Browser mematikan JavaScript', 'Header HSTS terlalu panjang'], answer: 'Sertifikat dibuat sendiri tanpa tanda tangan CA tepercaya' }] },
            { cells: ['Penyerang mengubah 1 byte respons HTML di tengah jalan'], fields: [{ options: ['TLS mendeteksi gagal integritas dan memutus koneksi', 'Browser tetap merender halaman seperti biasa', 'Server otomatis beralih ke HTTP', 'DNS menghapus record A'], answer: 'TLS mendeteksi gagal integritas dan memutus koneksi' }] }
          ]
        }
      ],
      [
        { q: 'Apa tiga jaminan utama yang diberikan protokol HTTPS/TLS?', a: 'Kerahasiaan (confidentiality), integritas data (integrity), dan autentikasi identitas server (authentication).' },
        { q: 'Mengapa TLS menggabungkan kriptografi asimetris dan simetris?', a: 'Asimetris dipakai di awal (handshake) untuk autentikasi dan menyepakati kunci sesi; simetris dipakai setelahnya untuk mengenkripsi data HTTP dengan cepat.' },
        { q: 'Apa peran Certificate Authority (CA) dalam HTTPS?', a: 'Lembaga tepercaya yang memverifikasi kepemilikan domain dan menandatangani sertifikat digital server agar diakui browser.' },
        { q: 'Apa itu Forward Secrecy (ECDHE) pada TLS modern?', a: 'Sifat pertukaran kunci sesi unik per koneksi sehingga rekaman lalu lintas lama tetap tidak bisa didekripsi meski kunci privat server bocor di kemudian hari.' },
        { q: 'Apakah situs phishing bisa memiliki alamat https://?', a: 'Bisa. Penipu dapat memperoleh sertifikat gratis untuk domain palsu; HTTPS hanya menjamin enkripsi jalur, bukan kejujuran pemilik situs.' },
        { q: 'Apa fungsi header Strict-Transport-Security (HSTS)?', a: 'Memerintahkan browser agar selalu langsung mengakses domain tersebut melalui HTTPS dan menolak koneksi HTTP biasa (mencegah SSL stripping).' },
        { q: 'Apa yang dimaksud dengan Mixed Content?', a: 'Kondisi ketika halaman HTTPS memuat sub-sumber daya (skrip, CSS, gambar) melalui HTTP polos; browser memblokir skrip/CSS HTTP karena rentan disusupi MITM.' },
        { q: 'Apa yang masih bisa terlihat oleh ISP saat kita membuka situs HTTPS?', a: 'Alamat IP tujuan, port 443, dan umumnya nama domain (lewat DNS/SNI), sedangkan path URL, query, cookie, dan isi halaman terenkripsi.' },
        { q: 'Mengapa menonaktifkan verifikasi sertifikat (curl -k / verify=False) di produksi berbahaya?', a: 'Karena aplikasi tidak lagi mengecek identitas server sehingga rentan terhadap serangan Man-in-the-Middle.' },
        { q: 'Apakah HTTPS sudah cukup mencegah serangan SQL Injection dan XSS?', a: 'Tidak. HTTPS hanya mengamankan data selama perjalanan di jaringan, bukan celah kode di server atau browser.' }
      ],
      [
        { q: 'Tiga jaminan keamanan yang diberikan protokol TLS pada HTTPS adalah…', opts: ['Kerahasiaan, integritas, dan autentikasi', 'Kompresi, caching, dan routing', 'DNS, IP, dan port', 'SQL, HTML, dan CSS'], ans: 0, exp: 'TLS mengenkripsi data (kerahasiaan), mendeteksi perubahan di perjalanan (integritas), dan memverifikasi identitas server (autentikasi).' },
        { q: 'Pada TLS handshake, kriptografi asimetris digunakan terutama untuk…', opts: ['Memverifikasi server dan menyepakati kunci sesi secara aman', 'Mengenkripsi seluruh video dan gambar karena paling cepat', 'Menggantikan DNS resolver', 'Menyimpan kata sandi di browser'], ans: 0, exp: 'Asimetris dipakai saat handshake; lalu lintas HTTP setelahnya memakai kunci simetris (AES/ChaCha20) yang jauh lebih cepat.' },
        { q: 'Pernyataan yang BENAR tentang situs phishing yang memakai https:// adalah…', opts: ['Situs phishing tetap bisa memakai HTTPS, sehingga ejaan domain tetap wajib diperiksa', 'CA hanya menerbitkan sertifikat untuk lembaga pemerintah', 'HTTPS otomatis memblokir semua situs penipuan', 'Browser melarang form login di domain .xyz'], ans: 0, exp: 'Siapa pun dapat menerbitkan sertifikat TLS untuk domain yang dikuasainya, termasuk domain tiruan.' },
        { q: 'Jika penyerang Wi-Fi mengubah satu karakter pada respons HTML yang dikirim lewat HTTPS, apa yang terjadi?', opts: ['TLS mendeteksi kerusakan integritas dan membatalkan koneksi', 'Browser tetap menampilkan halaman seperti biasa', 'Server otomatis beralih ke HTTP port 80', 'DNS menghapus cache domain'], ans: 0, exp: 'TLS menyertakan autentikasi pesan (AEAD) sehingga modifikasi apa pun di tengah jalan langsung terdeteksi.' },
        { q: 'Fungsi header Strict-Transport-Security (HSTS) adalah…', opts: ['Memaksa browser selalu menggunakan HTTPS untuk domain tersebut', 'Menyembunyikan cookie dari JavaScript', 'Mengizinkan permintaan lintas origin', 'Mempercepat resolusi DNS'], ans: 0, exp: 'HSTS mencegah serangan downgrade ke HTTP polos pada kunjungan berikutnya.' },
        { q: 'Saat membuka https://siakad.kampus.ac.id/krs?id=5 di Wi-Fi publik, bagian mana yang TIDAK bisa dibaca penyadap Wi-Fi?', opts: ['Path /krs?id=5, cookie sesi, dan isi halaman HTML', 'Alamat IP tujuan server', 'Bahwa perangkat sedang memakai port 443', 'Perkiraan ukuran paket yang lewat'], ans: 0, exp: 'Seluruh isi HTTP terenkripsi oleh TLS, sementara alamat IP dan port ada di header TCP/IP untuk perutean.' },
        { q: 'Sertifikat domain hanya terdaftar untuk siakad.kampus.ac.id, lalu kamu membuka api.kampus.ac.id. Error yang muncul adalah…', opts: ['Nama domain tidak cocok dengan sertifikat (mismatch / SAN)', 'NXDOMAIN', '404 Not Found', 'Connection refused'], ans: 0, exp: 'Browser membandingkan hostname yang dikunjungi dengan daftar Subject Alternative Name (SAN) di sertifikat.' },
        { q: 'Halaman https://toko.id memuat berkas <script src="http://cdn.contoh.id/menu.js">. Browser modern akan…', opts: ['Memblokir skrip tersebut karena termasuk active mixed content', 'Menjalankan skrip seperti biasa tanpa peringatan', 'Mengubah domain toko.id menjadi HTTP', 'Menghapus semua cookie'], ans: 0, exp: 'Skrip HTTP di dalam halaman HTTPS dapat dimodifikasi oleh MITM dan mengambil alih seluruh halaman, sehingga diblokir browser.' },
        { q: 'Sifat TLS modern yang membuat rekaman trafik lama tetap aman walau kunci privat server bocor di masa depan disebut…', opts: ['Forward Secrecy', 'Same-Origin Policy', 'Session Fixation', 'DNS Caching'], ans: 0, exp: 'Pertukaran kunci sementara (ECDHE) menghasilkan kunci sesi berbeda tiap koneksi sehingga tidak bisa didekripsi mundur.' },
        { q: 'Sertifikat digital yang ditandatangani sendiri tanpa Certificate Authority tepercaya disebut…', opts: ['Self-signed certificate', 'Root CA certificate', 'HSTS header', 'Wildcard DNS'], ans: 0, exp: 'Self-signed certificate memicu peringatan browser karena tidak memiliki rantai kepercayaan ke Root CA bawaan browser.' }
      ]
    ),

    // ======================= 3. COOKIE, SESSION & AUTENTIKASI =======================
    L(
      'cookie-session',
      'Keamanan Web',
      'Cookie, Session & Autentikasi Web',
      'HTTP stateless, Set-Cookie, HttpOnly/Secure/SameSite, Session vs JWT, bedah PHP login, hash sandi',
      [
        A(
          'HTTP Bersifat Stateless: Mengapa Perlu Cookie dan Session',
          `<p>Protokol <b>HTTP bersifat stateless</b> (tidak menyimpan ingatan antar permintaan). Setelah server selesai membalas <code>login.php</code>, server langsung melupakan siapa yang baru saja mengirim permintaan itu. Saat dua detik kemudian kamu membuka <code>krs.php</code>, bagi HTTP itu adalah permintaan baru yang terpisah total.</p>
<p>Agar pengguna tidak perlu mengetik ulang NIM dan kata sandi pada setiap klik halaman (seperti materi sesi login PHP di <a href="#/c/pemrograman-web-dinamis/m/p12">PWD P12</a>), aplikasi web menggabungkan dua hal:</p>
<ul><li><b>Session (di server)</b>: penyimpanan data status login (<code>uid</code>, <code>role</code>, waktu login) di memori/berkas/database server yang diindeks dengan sebuah <b>Session ID</b> acak panjang.</li>
<li><b>Cookie (di browser)</b>: sepotong teks kecil yang dikirim server lewat header <code>Set-Cookie</code>, disimpan browser, lalu <b>otomatis dikirim ulang</b> lewat header <code>Cookie</code> pada setiap request berikutnya ke domain yang sama.</li></ul>
<p>Aturan emasnya: cookie sesi hanya boleh menyimpan <b>ID sesi acak</b> (seperti <code>PHPSESSID=9a7f...</code>), bukan data sensitif seperti kata sandi atau status <code>role=admin</code>. Data hak akses wajib tetap berada di server.</p>`,
          'Stateless & Sesi'
        ),
        DG.cookieSessionFlow,
        tbl(
          'Atribut Keamanan Cookie yang Wajib Dikenal',
          [
            { label: 'Atribut', note: 'Ditulis pada header respons Set-Cookie dari server.' },
            { label: 'Fungsi Keamanan', note: 'Bagaimana browser menegakkan aturan atribut ini.' },
            { label: 'Dampak Jika Dilupakan', note: 'Risiko nyata yang sering terjadi pada aplikasi web.' }
          ],
          [
            ['<code>HttpOnly</code>', 'Melarang JavaScript (<code>document.cookie</code>) membaca isi cookie', 'Jika situs punya celah XSS, skrip penyerang langsung mencuri ID sesi (<em>session hijacking</em>)'],
            ['<code>Secure</code>', 'Browser hanya boleh mengirim cookie lewat koneksi <code>https://</code>', 'Cookie ikut bocor jika pengguna tanpa sengaja membuka versi <code>http://</code> di Wi-Fi publik'],
            ['<code>SameSite=Lax</code>', 'Cookie tidak ikut terkirim pada POST lintas situs, tetapi tetap ikut saat klik tautan GET normal', 'Standar aman yang menyeimbangkan kenyamanan login dan pertahanan CSRF'],
            ['<code>SameSite=Strict</code>', 'Cookie tidak pernah dikirim pada permintaan apa pun yang datang dari situs lain', 'Paling ketat melawan CSRF (cocok untuk perbankan), meski klik link dari email perlu login ulang'],
            ['<code>Max-Age</code> / <code>Expires</code>', 'Mengatur umur hidup cookie secara tegas (tanpa ini menjadi <em>session cookie</em>)', 'Sesi bisa bertahan terlalu lama di komputer umum bila disetel bertahun-tahun'],
            ['<code>Path</code> &amp; <code>Domain</code>', 'Membatasi jalur URL dan subdomain mana yang menerima cookie', 'Cookie bisa terbawa ke sub-aplikasi lain yang keamanannya lebih lemah']
          ],
          'Atribut Cookie'
        ),
        {
          type: 'tabs',
          label: 'Perbandingan Arsitektur',
          title: 'Bandingkan Cookie HttpOnly, localStorage, Session, dan JWT',
          tabs: [
            {
              label: 'Cookie HttpOnly vs localStorage',
              blocks: [
                A(
                  'Di Mana Sebaiknya Menyimpan Token Login?',
                  `<p>Pemula sering menyimpan token autentikasi di <code>localStorage</code> karena mudah diakses dengan <code>localStorage.getItem('token')</code>. Padahal keduanya punya profil risiko berbeda:</p>
<ul><li><b><code>localStorage</code></b>: bisa dibaca bebas oleh <b>semua skrip JavaScript</b> di halaman (termasuk library pihak ketiga atau skrip XSS jika terjadi kebocoran). Namun tidak dikirim otomatis oleh browser, jadi tidak rentan CSRF tradisional.</li>
<li><b>Cookie <code>HttpOnly; Secure; SameSite=Lax</code></b>: <b>tidak bisa dibaca JavaScript sama sekali</b> sehingga jauh lebih tahan terhadap pencurian token lewat XSS, dan dengan <code>SameSite</code> + CSRF token risikonya terhadap CSRF juga tertutup.</li></ul>
<p>Untuk aplikasi web browser pada umumnya, <b>Cookie <code>HttpOnly + Secure + SameSite</code></b> adalah standar yang paling direkomendasikan.</p>`
                )
              ]
            },
            {
              label: 'Session Server vs JWT',
              blocks: [
                A(
                  'Kapan Pakai Session, Kapan Pakai JWT?',
                  `<ul><li><b>Session di Server (Stateful)</b>: server menyimpan data sesi (di Redis/database/file) dan browser hanya memegang ID acak. Keunggulannya: <b>mudah dicabut seketika</b> saat pengguna klik "Logout dari semua perangkat" atau akun diblokir admin.</li>
<li><b>JWT / JSON Web Token (Stateless)</b>: terdiri dari 3 bagian terpisah titik: <code>Header.Payload.Signature</code>. Server memverifikasi tanda tangan tanpa perlu kueri database sesi. Cocok untuk komunikasi antar layanan mikro atau API terdistribusi, tetapi sulit dibatalkan sebelum waktu <code>exp</code> habis tanpa daftar cabut (<em>denylist</em>) atau <em>refresh token</em> berumur pendek.</li></ul>
<p><b>Peringatan JWT:</b> <em>Payload</em> JWT hanya di-encode Base64URL (siapa pun bisa mendecode isinya!), bukan dienkripsi. Jangan pernah menaruh kata sandi, NIK, atau rahasia di dalam JWT.</p>`
                )
              ]
            },
            {
              label: 'Encoding vs Encryption vs Hashing',
              blocks: [
                A(
                  'Jangan Tertukar Tiga Konsep Ini Saat Menyimpan Password!',
                  `<ul><li><b>Encoding (Base64, URL-encode)</b>: hanya mengubah format agar aman dikirim. <b>Bukan keamanan</b> karena siapa pun bisa langsung membalikkannya tanpa kunci.</li>
<li><b>Encryption (AES, RSA)</b>: dua arah dengan kunci rahasia (bisa didekripsi kembali). Tidak ideal untuk kata sandi karena jika kunci bocor, seluruh kata sandi pengguna terbongkar.</li>
<li><b>Password Hashing (bcrypt, Argon2)</b>: <b>satu arah</b> dengan <b>salt acak unik per pengguna</b> dan sengaja dibuat lambat secara komputasi agar serangan brute-force GPU tidak efektif. Hindari <code>MD5</code> dan <code>SHA-1</code> yang terlalu cepat dan mudah dijebol!</li></ul>`
                )
              ]
            }
          ]
        },
        {
          type: 'kode-jelas',
          label: 'Bedah Kode Interaktif',
          title: 'Login Aman di PHP: Hash Sandi & Pengaturan Sesi',
          lang: 'php',
          file: 'login_aman.php',
          kode: [
            '$hash = password_hash($sandiBaru, PASSWORD_DEFAULT);',
            'if (password_verify($sandiInput, $user["password_hash"])) {',
            '  session_set_cookie_params([',
            '    "httponly" => true, "secure" => true, "samesite" => "Lax"',
            '  ]);',
            '  session_start();',
            '  session_regenerate_id(true);',
            '  $_SESSION["uid"] = $user["id"];',
            '  $_SESSION["role"] = $user["role"];',
            '}'
          ],
          inti: {
            judul: 'Alur login yang melindungi kata sandi sekaligus cookie sesi',
            html: 'Kata sandi tidak pernah disimpan polos (maupun MD5). Setelah terverifikasi, server memasang 3 pelindung cookie dan mengganti ID sesi sebelum menyimpan peran pengguna di <code>$_SESSION</code>.'
          },
          catatan: [
            {
              at: [0],
              judul: 'Hash kata sandi saat registrasi',
              arti: '<code>password_hash()</code> otomatis membuat <b>salt acak unik</b> dan memakai algoritma lambat (bcrypt/Argon2). Dua pengguna dengan kata sandi sama akan menghasilkan hash yang berbeda.',
              keliru: 'Memakai <code>md5($sandi)</code> atau <code>sha1($sandi)</code>. Keduanya terlalu cepat sehingga miliaran tebakan bisa dicoba per detik dengan GPU.'
            },
            {
              at: [1],
              judul: 'Verifikasi sandi tahan timing attack',
              arti: '<code>password_verify()</code> mengekstrak salt dari hash di database lalu membandingkannya dalam waktu konstan (<em>constant-time</em>) agar penyerang tidak bisa menebak karakter dari lamanya respons.',
              keliru: 'Membandingkan hash dengan operator <code>==</code> biasa di PHP (rentan <em>type juggling</em> untuk hash berawalan <code>0e...</code>).'
            },
            {
              at: [2, 3, 4],
              judul: 'Pasang 3 flag pelindung cookie sesi',
              arti: '<code>httponly</code> memblokir pencurian cookie via JS/XSS, <code>secure</code> memaksa pengiriman lewat HTTPS saja, dan <code>samesite: Lax</code> menahan permintaan POST lintas situs (CSRF).',
              keliru: 'Memanggil <code>session_set_cookie_params()</code> SETELAH <code>session_start()</code> sehingga pengaturan tidak berpengaruh.'
            },
            {
              at: [5, 6],
              judul: 'Mulai sesi lalu ganti ID sesi baru',
              arti: '<code>session_regenerate_id(true)</code> membuat ID sesi acak baru tepat setelah autentikasi dan menghapus file sesi lama di server.',
              keliru: 'Tidak meregenerasi ID sesi setelah login sehingga rentan <b>Session Fixation</b> (penyerang menanam ID sesi lebih dulu sebelum korban login).'
            },
            {
              at: [7, 8],
              judul: 'Simpan identitas & peran di sisi server',
              arti: '<code>uid</code> dan <code>role</code> disimpan di server (<code>$_SESSION</code>), bukan di cookie browser. Pengguna tidak bisa memalsukan <code>role = admin</code> lewat DevTools.',
              keliru: 'Menaruh <code>setcookie("role", "mahasiswa")</code> lalu mempercayai <code>$_COOKIE["role"]</code> pada halaman admin.'
            }
          ]
        },
        {
          type: 'http-lab',
          label: 'Lab HTTP Autentikasi',
          title: 'Tebak Status & Baca Header Sesi Login',
          desc: 'Pilih skenario autentikasi di kiri, tebak status code yang tepat, lalu amati bagaimana header Set-Cookie dan Cookie bekerja.',
          cases: [
            {
              label: 'Login berhasil (nim & sandi cocok)',
              req: { method: 'POST', url: '/login.php', host: 'siakad.kampus.ac.id', headers: [['Content-Type', 'application/x-www-form-urlencoded']], body: 'nim=2601011&sandi=••••••' },
              status: '302 Found',
              opts: pick('200 OK', '302 Found', '401 Unauthorized', '403 Forbidden'),
              res: { headers: [['Location', '/dasbor.php'], ['Set-Cookie', 'PHPSESSID=9a7f3e...; HttpOnly; Secure; SameSite=Lax; Path=/']] },
              why: 'Setelah autentikasi sukses, server memberi ID sesi baru lewat <code>Set-Cookie</code> lengkap dengan 3 flag keamanan, lalu mengalihkan (<b>302</b>) ke dasbor agar form login tidak terkirim ulang saat refresh.'
            },
            {
              label: 'Buka /krs tanpa cookie sesi',
              req: { method: 'GET', url: '/api/krs', host: 'siakad.kampus.ac.id' },
              status: '401 Unauthorized',
              opts: pick('200 OK', '302 Found', '401 Unauthorized', '403 Forbidden'),
              res: { headers: [['Content-Type', 'application/json']], body: '{"error":"Silakan login terlebih dahulu"}' },
              why: '<b>401 Unauthorized</b> berarti "server belum tahu siapa kamu" (belum login atau sesi sudah kedaluwarsa).'
            },
            {
              label: 'Mahasiswa membuka panel admin',
              req: { method: 'GET', url: '/api/admin/users', host: 'siakad.kampus.ac.id', headers: [['Cookie', 'PHPSESSID=9a7f3e...']] },
              status: '403 Forbidden',
              opts: pick('200 OK', '401 Unauthorized', '403 Forbidden', '404 Not Found'),
              res: { headers: [['Content-Type', 'application/json']], body: '{"error":"Akses ditolak: khusus role admin"}' },
              why: '<b>403 Forbidden</b> berarti "server tahu kamu login sebagai mahasiswa, tetapi hak aksesmu (otorisasi) tidak cukup untuk endpoint ini".'
            },
            {
              label: 'Logout dan hapus cookie sesi',
              req: { method: 'POST', url: '/logout.php', host: 'siakad.kampus.ac.id', headers: [['Cookie', 'PHPSESSID=9a7f3e...']] },
              status: '302 Found',
              opts: pick('200 OK', '302 Found', '401 Unauthorized', '500 Internal Server Error'),
              res: { headers: [['Location', '/login.php'], ['Set-Cookie', 'PHPSESSID=; Max-Age=0; HttpOnly; Secure; SameSite=Lax']] },
              why: 'Server menghancurkan data sesi di sisi server (<code>session_destroy()</code>) dan memerintahkan browser menghapus cookie dengan <code>Max-Age=0</code>.'
            }
          ]
        },
        {
          type: 'detective',
          label: 'Detektif Autentikasi',
          title: 'Temukan & Perbaiki 4 Celah Sesi dan Kata Sandi',
          rules: [
            'Jangan simpan peran (role) di cookie browser yang bisa diedit pengguna.',
            'Hash kata sandi dengan bcrypt/Argon2, bukan MD5 atau teks polos.',
            'Cookie sesi wajib memakai HttpOnly, Secure, dan SameSite.',
            'Hindari menaruh token rahasia di localStorage jika bisa memakai cookie HttpOnly.'
          ],
          headers: ['Bagian Fitur', 'Implementasi Rentan', 'Risiko'],
          rows: [
            ['Penyimpanan Peran', '<code>setcookie("role", "mahasiswa")</code>', 'Bisa diubah lewat DevTools'],
            ['Registrasi Akun', '<code>$h = md5($_POST["sandi"]);</code>', 'Mudah di-brute-force GPU'],
            ['Header Cookie Sesi', '<code>Set-Cookie: SID=abc123; Path=/</code>', 'Bisa dicuri via XSS / HTTP'],
            ['Penyimpanan Token SPA', '<code>localStorage.setItem("jwt", tok)</code>', 'Terbaca skrip pihak ketiga/XSS']
          ],
          bugs: [
            { row: 0, col: 1, fixed: 'Simpan peran di <code>$_SESSION["role"]</code> di server', explain: 'Cookie di browser sepenuhnya dikendalikan pengguna. Data peran wajib disimpan di session server atau diverifikasi lewat signature.' },
            { row: 1, col: 1, fixed: '<code>$h = password_hash($_POST["sandi"], PASSWORD_DEFAULT);</code>', explain: '<code>password_hash()</code> otomatis memakai salt acak dan algoritma lambat (bcrypt/Argon2) yang tahan brute-force modern.' },
            { row: 2, col: 1, fixed: '<code>Set-Cookie: SID=abc123; HttpOnly; Secure; SameSite=Lax; Path=/</code>', explain: 'Tambahkan tiga flag pelindung wajib: <code>HttpOnly</code>, <code>Secure</code>, dan <code>SameSite</code>.' },
            { row: 3, col: 1, fixed: 'Kirim token lewat cookie <code>HttpOnly; Secure; SameSite=Lax</code>', explain: 'Cookie <code>HttpOnly</code> tidak bisa diakses <code>document.cookie</code> sehingga tidak bisa langsung dicuri bila ada XSS.' }
          ]
        },
        {
          type: 'reveal',
          label: 'Tebak Cepat',
          title: 'Bedakan Istilah Penting Autentikasi Web',
          items: [
            { prompt: 'Apa beda Autentikasi (AuthN) dan Otorisasi (AuthZ)?', answer: 'Siapa kamu (401) vs Boleh apa (403)', reason: 'Autentikasi memverifikasi identitas (login); otorisasi mengecek hak akses atas suatu fitur atau data.' },
            { prompt: 'Mengapa Base64 pada JWT tidak membuat isi payload rahasia?', answer: 'Base64 adalah encoding, bukan enkripsi', reason: 'Siapa pun bisa menjalankan atob() di Console browser untuk membaca payload JSON di dalam JWT.' },
            { prompt: 'Apa itu Salt pada password hashing?', answer: 'String acak unik per pengguna sebelum di-hash', reason: 'Salt membuat dua pengguna dengan kata sandi sama menghasilkan hash berbeda, sehingga rainbow table tidak berguna.' },
            { prompt: 'Apa yang dimaksud Session Hijacking?', answer: 'Pencurian ID sesi korban untuk mengambil alih akun', reason: 'Jika penyerang mendapatkan nilai PHPSESSID korban, server akan menganggap penyerang sebagai korban tanpa perlu kata sandi.' }
          ]
        },
        salah(`<ul><li><b>Menyimpan status <code>isAdmin=true</code> langsung di cookie biasa.</b> Pengguna bisa mengubah nilai cookie sendiri lewat DevTools -> Application dalam dua detik.</li>
<li><b>Memakai <code>md5($password)</code> di PHP.</b> MD5 dirancang untuk checksum cepat, bukan keamanan sandi.</li>
<li><b>Lupa memanggil <code>session_destroy()</code> saat logout</b> dan hanya menghapus cookie di browser (ID sesi lama masih aktif di server jika sempat dicuri).</li>
<li><b>Menaruh kata sandi atau data rahasia di payload JWT.</b> Payload JWT bisa dibaca siapa saja dengan dekoder Base64.</li></ul>`)
      ],
      [
        tbl(
          'Ringkasan Cepat: Cookie, Session, JWT & Sandi',
          ['Topik', 'Praktik Terbaik'],
          [
            ['Isi Cookie Sesi', 'Hanya ID sesi acak; data peran/identitas disimpan di server'],
            ['3 Flag Wajib Cookie Sesi', '<code>HttpOnly</code> + <code>Secure</code> + <code>SameSite=Lax/Strict</code>'],
            ['AuthN vs AuthZ', '<code>401 Unauthorized</code> (belum login) vs <code>403 Forbidden</code> (kurang izin)'],
            ['Setelah Login Berhasil', 'Panggil <code>session_regenerate_id(true)</code> (cegah Session Fixation)'],
            ['Hash Kata Sandi', 'Pakai <code>password_hash()</code> (bcrypt/Argon2 + salt unik), bukan MD5/SHA-1'],
            ['JWT Payload', 'Hanya Base64URL + tanda tangan (bukan enkripsi); jangan taruh rahasia']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Simulator 1 • Flag Cookie & Sesi',
          title: 'Tentukan Pengamanan Cookie & Autentikasi yang Tepat',
          headers: ['Masalah / Kebutuhan', 'Solusi yang Tepat'],
          rows: [
            { cells: ['Mencegah skrip JavaScript (XSS) membaca cookie sesi lewat <code>document.cookie</code>'], fields: [{ options: ['HttpOnly', 'Secure', 'Max-Age', 'localStorage'], answer: 'HttpOnly' }] },
            { cells: ['Memastikan cookie sesi hanya dikirim melalui koneksi terenkripsi HTTPS'], fields: [{ options: ['HttpOnly', 'Secure', 'SameSite=None', 'Path=/'], answer: 'Secure' }] },
            { cells: ['Mengurangi risiko cookie ikut terkirim saat form dari situs jahat menembak server kita'], fields: [{ options: ['SameSite=Lax / Strict', 'Max-Age=999999', 'MD5', 'localStorage'], answer: 'SameSite=Lax / Strict' }] },
            { cells: ['Fungsi PHP yang tepat untuk menyimpan kata sandi pengguna ke database'], fields: [{ options: ['password_hash() dengan bcrypt/Argon2', 'md5()', 'base64_encode()', 'Simpan teks polos'], answer: 'password_hash() dengan bcrypt/Argon2' }] },
            { cells: ['Mencegah serangan Session Fixation tepat setelah verifikasi login berhasil'], fields: [{ options: ['session_regenerate_id(true)', 'setcookie("admin", "0")', 'localStorage.clear()', 'Menghapus HTTPS'], answer: 'session_regenerate_id(true)' }] },
            { cells: ['Status HTTP yang tepat saat mahasiswa yang sudah login mencoba membuka endpoint khusus admin'], fields: [{ options: ['200 OK', '302 Found', '401 Unauthorized', '403 Forbidden'], answer: '403 Forbidden' }] }
          ]
        },
        {
          type: 'exercise',
          label: 'Simulator 2 • Encoding, Encryption, Hashing',
          title: 'Klasifikasikan Teknik Transformasi Data',
          headers: ['Teknik / Contoh', 'Kategori yang Benar'],
          rows: [
            { cells: ['<code>Base64</code> pada payload JWT'], fields: [{ options: ['Encoding (tanpa kunci, bukan rahasia)', 'Encryption (2 arah dengan kunci)', 'Password Hashing (1 arah + salt)'], answer: 'Encoding (tanpa kunci, bukan rahasia)' }] },
            { cells: ['<code>AES-256-GCM</code> pada lalu lintas TLS'], fields: [{ options: ['Encoding (tanpa kunci, bukan rahasia)', 'Encryption (2 arah dengan kunci)', 'Password Hashing (1 arah + salt)'], answer: 'Encryption (2 arah dengan kunci)' }] },
            { cells: ['<code>bcrypt / Argon2</code> lewat <code>password_hash()</code>'], fields: [{ options: ['Encoding (tanpa kunci, bukan rahasia)', 'Encryption (2 arah dengan kunci)', 'Password Hashing (1 arah + salt)'], answer: 'Password Hashing (1 arah + salt)' }] },
            { cells: ['<code>urlencode()</code> pada query string URL'], fields: [{ options: ['Encoding (tanpa kunci, bukan rahasia)', 'Encryption (2 arah dengan kunci)', 'Password Hashing (1 arah + salt)'], answer: 'Encoding (tanpa kunci, bukan rahasia)' }] }
          ]
        }
      ],
      [
        { q: 'Apa artinya HTTP bersifat stateless?', a: 'Server tidak menyimpan ingatan tentang permintaan sebelumnya secara bawaan; setiap pasangan request dan response berdiri sendiri.' },
        { q: 'Apa fungsi atribut HttpOnly pada cookie?', a: 'Melarang kode JavaScript di browser (document.cookie) membaca cookie tersebut, sehingga membantu melindungi ID sesi saat terjadi XSS.' },
        { q: 'Apa fungsi atribut Secure dan SameSite pada cookie?', a: 'Secure memastikan cookie hanya dikirim lewat HTTPS; SameSite membatasi pengiriman cookie pada permintaan lintas situs untuk menahan CSRF.' },
        { q: 'Apa perbedaan SameSite=Lax dan SameSite=Strict?', a: 'Strict tidak pernah mengirim cookie dari situs lain; Lax tetap mengirim cookie saat navigasi GET tingkat atas (seperti klik link normal) tetapi menahannya pada POST lintas situs.' },
        { q: 'Mengapa peran pengguna (role=admin) tidak boleh disimpan langsung di cookie polos?', a: 'Karena pengguna dapat dengan mudah mengubah nilai cookie di browser lewat DevTools; data otorisasi harus disimpan di server.' },
        { q: 'Apa perbedaan HTTP 401 Unauthorized dan 403 Forbidden?', a: '401 berarti belum terautentikasi (belum login/sesi habis); 403 berarti identitas sudah dikenal tetapi tidak memiliki izin (otorisasi) ke sumber daya itu.' },
        { q: 'Mengapa MD5 tidak layak dipakai untuk menyimpan kata sandi?', a: 'MD5 terlalu cepat dihitung dan tidak memakai salt otomatis, sehingga rentan ditebak dengan GPU dan rainbow table. Gunakan bcrypt/Argon2 (password_hash).' },
        { q: 'Apa fungsi Salt dalam password hashing?', a: 'Data acak unik yang digabungkan ke setiap kata sandi sebelum di-hash agar kata sandi yang sama menghasilkan hash berbeda.' },
        { q: 'Apa tujuan memanggil session_regenerate_id(true) setelah login berhasil?', a: 'Mengganti ID sesi lama dengan ID baru yang acak agar serangan Session Fixation gagal.' },
        { q: 'Apakah isi payload JWT terenkripsi secara bawaan?', a: 'Tidak. Payload JWT hanya di-encode Base64URL (bisa dibaca siapa saja) dan dilindungi tanda tangan (integritas), sehingga tidak boleh berisi data rahasia.' }
      ],
      [
        { q: 'Atribut cookie yang mencegah JavaScript membaca cookie sesi melalui document.cookie adalah…', opts: ['HttpOnly', 'Secure', 'SameSite', 'Expires'], ans: 0, exp: 'HttpOnly membatasi cookie agar hanya dikirim lewat HTTP dan tidak dapat diakses JavaScript.' },
        { q: 'Mengapa aplikasi web membutuhkan kombinasi Cookie dan Session?', opts: ['Karena HTTP bersifat stateless sehingga perlu pengenal sesi antar permintaan', 'Karena browser tidak bisa mengirim method POST', 'Karena HTML tidak mendukung form login', 'Karena DNS tidak menyimpan kata sandi'], ans: 0, exp: 'Cookie menyimpan ID sesi di browser dan dikirim otomatis pada tiap request agar server bisa mengambil data sesi.' },
        { q: 'Cara paling aman untuk menyimpan kata sandi pengguna di database PHP adalah…', opts: ['password_hash() memakai bcrypt atau Argon2', 'md5() tanpa salt', 'base64_encode()', 'Disimpan sebagai teks polos di kolom VARCHAR'], ans: 0, exp: 'password_hash() memakai algoritma lambat (bcrypt/Argon2) dengan salt acak unik per pengguna.' },
        { q: 'Seorang mahasiswa membuat fitur login dengan menyetel cookie role=mahasiswa. Mengapa cara ini berbahaya?', opts: ['Pengguna bisa mengubah sendiri cookie menjadi role=admin di DevTools', 'Cookie hanya bisa menyimpan angka', 'Browser menolak cookie bernama role', 'HTTPS tidak mengenkripsi cookie'], ans: 0, exp: 'Nilai cookie di klien bisa dimodifikasi bebas oleh pengguna; peran harus disimpan di session server.' },
        { q: 'Apa tujuan memanggil session_regenerate_id(true) tepat setelah login berhasil?', opts: ['Mengganti ID sesi lama dengan yang baru untuk mencegah session fixation', 'Menghapus semua tabel di MySQL', 'Mengubah koneksi HTTP menjadi HTTPS', 'Menyimpan kata sandi ke browser'], ans: 0, exp: 'Regenerasi ID sesi membatalkan ID sesi pra-login yang mungkin telah ditanam penyerang.' },
        { q: 'Pernyataan yang TEPAT mengenai JWT (JSON Web Token) standar adalah…', opts: ['Payload-nya hanya di-encode Base64URL (bisa dibaca) dan dilindungi tanda tangan agar tidak dipalsukan', 'Payload-nya otomatis terenkripsi sehingga aman menyimpan PIN ATM', 'JWT hanya bisa dipakai tanpa HTTPS', 'JWT otomatis hangus begitu tab ditutup'], ans: 0, exp: 'JWT standar (JWS) menjamin integritas lewat signature, bukan kerahasiaan isi payload.' },
        { q: 'Pengguna sudah login sebagai mahasiswa, lalu mengakses /api/admin/hapus-user. Status HTTP yang paling tepat dari server adalah…', opts: ['403 Forbidden', '401 Unauthorized', '200 OK', '301 Moved Permanently'], ans: 0, exp: 'Identitas pengguna sudah diketahui, tetapi izinnya tidak cukup -> 403 Forbidden.' },
        { q: 'Keunggulan utama Session di server dibanding JWT murni saat akun pengguna dibajak adalah…', opts: ['Admin bisa langsung membatalkan sesi di server secara instan', 'Session tidak membutuhkan database atau memori', 'Session otomatis mengenkripsi jaringan Wi-Fi', 'Session tidak memakai cookie'], ans: 0, exp: 'Dengan menghapus entri sesi di server, ID sesi yang dicuri langsung tidak berlaku pada permintaan berikutnya.' },
        { q: 'Mengapa menyimpan token autentikasi sensitif di localStorage berisiko lebih tinggi terhadap XSS dibanding cookie HttpOnly?', opts: ['JavaScript apa pun di halaman bisa langsung membaca localStorage.getItem()', 'localStorage dikirim otomatis tanpa HTTPS', 'localStorage hanya bertahan 5 detik', 'Browser membagikan localStorage ke semua domain'], ans: 0, exp: 'Jika ada celah XSS, skrip penyerang dapat langsung menyedot token di localStorage, sementara cookie HttpOnly tersembunyi dari JS.' },
        { q: 'Saat pengguna mengklik Logout, langkah server yang lengkap adalah…', opts: ['Menghapus data sesi di server (session_destroy) DAN menghapus cookie di browser (Max-Age=0)', 'Cukup mengarahkan halaman ke login.php tanpa mengubah sesi', 'Hanya mengubah CSS tombol login', 'Menghapus akun pengguna dari database'], ans: 0, exp: 'Jika hanya cookie yang dihapus tanpa menghancurkan sesi di server, salinan ID sesi yang sempat dicuri masih bisa dipakai.' }
      ]
    ),

    // ======================= 4. SAME-ORIGIN POLICY & CORS =======================
    L(
      'sop-cors',
      'Keamanan Web',
      'Same-Origin Policy & CORS',
      'Definisi Origin, alasan SOP, Simple vs Preflight OPTIONS, header CORS, reverse proxy, dan debug Console',
      [
        A(
          'Apa Itu Origin dan Same-Origin Policy (SOP)?',
          `<p>Bayangkan kamu sedang membuka tab SIAKAD (sudah login dengan cookie sesi), lalu di tab lain kamu membuka situs kuis gratis yang mencurigakan. Apa yang mencegah JavaScript di situs asing itu diam-diam menjalankan <code>fetch("https://siakad.ac.id/api/nilai")</code> memakai cookie login-mu lalu mengirim datanya ke server penyerang?</p>
<p>Pelindungnya adalah <b>Same-Origin Policy (SOP)</b>, fondasi keamanan di setiap browser modern. SOP melarang kode JavaScript dari satu <b>Origin</b> membaca respons data dari Origin lain tanpa izin eksplisit.</p>
<p>Sebuah <b>Origin</b> ditentukan oleh <b>tiga komponen persis sekaligus</b>:</p>
<p><code>Origin = Skema (http/https) + Host (domain/IP) + Port</code></p>
<p>Perbedaan pada <em>path</em> (<code>/nilai</code> vs <code>/krs</code>) atau <em>query</em> (<code>?smt=2</code>) <b>tidak mengubah Origin</b>. Sebaliknya, jika skema, host (termasuk subdomain), atau port berbeda satu saja, maka keduanya dianggap <b>Cross-Origin</b> (lintas origin).</p>`,
          'Same-Origin Policy'
        ),
        tbl(
          'Uji Origin: Bandingkan dengan https://siakad.kampus.ac.id/nilai',
          ['Alamat Tujuan', 'Sama Origin?', 'Alasannya'],
          [
            ['<code>https://siakad.kampus.ac.id/krs?smt=2</code>', '<b>Same-Origin</b>', 'Skema (<code>https</code>), host (<code>siakad.kampus.ac.id</code>), dan port (<code>443</code>) identik; beda path &amp; query tidak berpengaruh'],
            ['<code>https://siakad.kampus.ac.id:443/nilai</code>', '<b>Same-Origin</b>', 'Port <code>443</code> adalah port bawaan <code>https</code>, jadi nilainya sama persis'],
            ['<code>http://siakad.kampus.ac.id/nilai</code>', '<b>Cross-Origin</b>', 'Skema berbeda (<code>http</code> vs <code>https</code>) dan port bawaan berbeda (80 vs 443)'],
            ['<code>https://api.kampus.ac.id/nilai</code>', '<b>Cross-Origin</b>', 'Host/subdomain berbeda (<code>api.kampus.ac.id</code> vs <code>siakad.kampus.ac.id</code>)'],
            ['<code>https://siakad.kampus.ac.id:8443/nilai</code>', '<b>Cross-Origin</b>', 'Port berbeda (<code>8443</code> vs <code>443</code>)'],
            ['<code>http://localhost:5173</code> vs <code>http://localhost:8000</code>', '<b>Cross-Origin</b>', 'Port berbeda (kasus paling sering dialami saat frontend Vite/React memanggil backend lokal!)']
          ],
          'Contoh Origin'
        ),
        DG.corsFlow,
        {
          type: 'tabs',
          label: 'Mekanisme CORS Mendalam',
          title: 'Simple Request, Preflight OPTIONS, dan Credentials',
          tabs: [
            {
              label: '1. Simple Request',
              blocks: [
                A(
                  'Kapan Browser Langsung Mengirim Tanpa Preflight?',
                  `<p>Untuk menjaga kompatibilitas web lama, permintaan lintas origin tertentu dikirim langsung tanpa preflight <code>OPTIONS</code> jika memenuhi semua syarat berikut:</p>
<ul><li>Method hanya <code>GET</code>, <code>HEAD</code>, atau <code>POST</code>.</li>
<li>Tidak ada header khusus seperti <code>Authorization</code> atau <code>X-API-Key</code>.</li>
<li><code>Content-Type</code> hanya salah satu dari <code>text/plain</code>, <code>application/x-www-form-urlencoded</code>, atau <code>multipart/form-data</code> (<b>bukan</b> <code>application/json</code>!).</li></ul>
<p>Meski dikirim langsung, browser <b>tetap menyembunyikan isi respons dari JavaScript</b> jika server tidak membalas dengan header <code>Access-Control-Allow-Origin</code> yang cocok.</p>`
                )
              ]
            },
            {
              label: '2. Preflight OPTIONS',
              blocks: [
                A(
                  'Mengapa Browser Mengirim OPTIONS Lebih Dulu?',
                  `<p>Begitu kode frontend mengirim <code>Content-Type: application/json</code>, header <code>Authorization: Bearer ...</code>, atau method <code>PUT</code>/<code>PATCH</code>/<code>DELETE</code> lintas origin, browser terlebih dahulu mengirim permintaan pendahuluan <b>Preflight</b> memakai method <code>OPTIONS</code> dengan header:</p>
<ul><li><code>Origin: https://app.kampus.ac.id</code></li>
<li><code>Access-Control-Request-Method: POST</code></li>
<li><code>Access-Control-Request-Headers: content-type, authorization</code></li></ul>
<p>Server API harus membalas status <code>204 No Content</code> (atau <code>200</code>) lengkap dengan header <code>Access-Control-Allow-Origin</code>, <code>Allow-Methods</code>, dan <code>Allow-Headers</code>. Kamu juga bisa menambahkan <code>Access-Control-Max-Age: 600</code> agar browser meng-cache hasil preflight selama 10 menit.</p>`
                )
              ]
            },
            {
              label: '3. Cookie Lintas Origin & Proxy',
              blocks: [
                A(
                  'Mengirim Cookie Lintas Origin & Trik Reverse Proxy',
                  `<p>Secara bawaan, <code>fetch()</code> lintas origin <b>tidak</b> menyertakan cookie. Untuk menyertakannya, frontend wajib menulis <code>credentials: 'include'</code>, dan server wajib membalas dua hal sekaligus:</p>
<ul><li><code>Access-Control-Allow-Origin: https://app.kampus.ac.id</code> (<b>dilarang keras</b> memakai wildcard <code>*</code>!)</li>
<li><code>Access-Control-Allow-Credentials: true</code></li></ul>
<p><b>Trik arsitektur modern:</b> jika frontend dan API diletakkan di balik satu domain/reverse proxy yang sama (misalnya <code>https://kampus.ac.id/</code> untuk web dan <code>https://kampus.ac.id/api/</code> untuk backend lewat Nginx/Vercel/Vite proxy), keduanya menjadi <b>Same-Origin</b> sehingga tidak perlu preflight CORS sama sekali!</p>`
                )
              ]
            }
          ]
        },
        A(
          'CORS: Cara Resmi Mengizinkan Lintas Origin',
          `<p>Ingat satu aturan praktis saat berhadapan dengan error CORS: <b>yang berhak memberi izin adalah server tujuan (API), bukan kode frontend</b>. Kalau situs frontend bisa "mematikan CORS" dari sisi JS, maka situs penyerang pun bisa melakukannya dan Same-Origin Policy menjadi tidak berguna.</p>
<p>Jika server API melayani lebih dari satu domain frontend resmi (misalnya <code>https://app.kampus.ac.id</code> dan <code>https://admin.kampus.ac.id</code>), server perlu memeriksa header <code>Origin</code> terhadap <em>allowlist</em>, lalu mengembalikan origin yang cocok disertai header <b><code>Vary: Origin</code></b> agar CDN/cache tidak salah membagikan respons CORS ke origin lain.</p>`,
          'Aturan Server CORS'
        ),
        {
          type: 'http-lab',
          label: 'Lab HTTP CORS',
          title: 'Tebak Respons Server pada Permintaan Lintas Origin',
          desc: 'Pelajari percakapan nyata antara browser (app.kampus.ac.id) dan server API (api.kampus.ac.id) pada tahap preflight dan request utama.',
          cases: [
            {
              label: 'Preflight OPTIONS disetujui server API',
              req: { method: 'OPTIONS', url: '/api/krs', host: 'api.kampus.ac.id', headers: [['Origin', 'https://app.kampus.ac.id'], ['Access-Control-Request-Method', 'POST'], ['Access-Control-Request-Headers', 'content-type']] },
              status: '204 No Content',
              opts: pick('204 No Content', '302 Found', '404 Not Found', '405 Method Not Allowed'),
              res: { headers: [['Access-Control-Allow-Origin', 'https://app.kampus.ac.id'], ['Access-Control-Allow-Methods', 'GET, POST, OPTIONS'], ['Access-Control-Allow-Headers', 'Content-Type'], ['Access-Control-Max-Age', '600']] },
              why: 'Preflight tidak perlu badan respons, jadi server membalas <b>204 No Content</b> beserta header izin CORS. Browser lalu melanjutkan mengirim request utama <code>POST /api/krs</code>.'
            },
            {
              label: 'Server lupa menangani method OPTIONS',
              req: { method: 'OPTIONS', url: '/api/krs', host: 'api.kampus.ac.id', headers: [['Origin', 'https://app.kampus.ac.id'], ['Access-Control-Request-Method', 'POST']] },
              status: '405 Method Not Allowed',
              opts: pick('200 OK', '204 No Content', '405 Method Not Allowed', '500 Internal Server Error'),
              res: { headers: [['Allow', 'GET, POST']], body: 'Method OPTIONS is not allowed.' },
              why: 'Karena preflight gagal (<b>405</b>), browser membatalkan request <code>POST</code> utamanya dan memunculkan error CORS di Console.'
            },
            {
              label: 'Request GET utama lolos CORS',
              req: { method: 'GET', url: '/api/jadwal', host: 'api.kampus.ac.id', headers: [['Origin', 'https://app.kampus.ac.id']] },
              status: '200 OK',
              opts: pick('200 OK', '401 Unauthorized', '403 Forbidden', '404 Not Found'),
              res: { headers: [['Access-Control-Allow-Origin', 'https://app.kampus.ac.id'], ['Vary', 'Origin'], ['Content-Type', 'application/json']], body: '[{"mk":"Basis Data","hari":"Senin"}]' },
              why: 'Header <code>Access-Control-Allow-Origin</code> cocok dengan origin pengirim, sehingga browser menyerahkan JSON ke <code>fetch()</code>.'
            },
            {
              label: 'CORS lolos, tetapi token login kosong',
              req: { method: 'GET', url: '/api/nilai-pribadi', host: 'api.kampus.ac.id', headers: [['Origin', 'https://app.kampus.ac.id']] },
              status: '401 Unauthorized',
              opts: pick('200 OK', '204 No Content', '401 Unauthorized', '405 Method Not Allowed'),
              res: { headers: [['Access-Control-Allow-Origin', 'https://app.kampus.ac.id'], ['Content-Type', 'application/json']], body: '{"error":"Token autentikasi diperlukan"}' },
              why: 'CORS bukan pengganti autentikasi! Meski origin diizinkan CORS, server tetap menolak akses data pribadi dengan <b>401</b> sampai pengguna login.'
            }
          ]
        },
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
              exp: 'Perbaikan ada di <b>server API</b>: kirim header <code>Access-Control-Allow-Origin: http://localhost:5173</code> (saat dev) atau domain frontend produksi.'
            },
            {
              label: 'Preflight OPTIONS ditolak (405)',
              code: '405',
              ok: false,
              pill: 'PREFLIGHT GAGAL',
              cmd: "fetch('https://api.kampus.ac.id/krs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })",
              res: "Response to preflight request doesn't pass access control check: It does not have HTTP ok status (405).",
              exp: 'Karena memakai <code>application/json</code>, browser mengirim <code>OPTIONS /krs</code> dulu. Tangani method <code>OPTIONS</code> di server dengan status <code>204</code> beserta <code>Access-Control-Allow-Headers: Content-Type</code>.'
            },
            {
              label: 'Wildcard * dipakai bersama credentials',
              code: 'ERR',
              ok: false,
              pill: 'TIDAK SAH',
              cmd: "fetch('https://api.kampus.ac.id/me', { credentials: 'include' })",
              res: "The value of the 'Access-Control-Allow-Origin' header must not be the wildcard '*' when credentials mode is 'include'.",
              exp: 'Ganti <code>*</code> menjadi origin spesifik (<code>https://app.kampus.ac.id</code>) dan kirim <code>Access-Control-Allow-Credentials: true</code>.'
            },
            {
              label: 'Header Authorization belum diizinkan',
              code: 'HDR',
              ok: false,
              pill: 'HEADER DITOLAK',
              cmd: "fetch('https://api.kampus.ac.id/me', { headers: { Authorization: 'Bearer xyz' } })",
              res: "Request header field authorization is not allowed by Access-Control-Allow-Headers in preflight response.",
              exp: 'Tambahkan <code>Authorization</code> ke daftar header pada <code>Access-Control-Allow-Headers: Content-Type, Authorization</code> di respons preflight server.'
            },
            {
              label: 'Konfigurasi CORS server tepat',
              code: '200',
              ok: true,
              pill: 'DIIZINKAN',
              cmd: "fetch('https://api.kampus.ac.id/jadwal') // server kirim Allow-Origin cocok",
              res: 'HTTP/2 200 OK\nAccess-Control-Allow-Origin: https://app.kampus.ac.id\nVary: Origin\n\n[{"mk":"Basis Data","hari":"Senin"}]',
              exp: 'Origin frontend cocok dengan <code>Access-Control-Allow-Origin</code>, sehingga browser menyerahkan data JSON ke JavaScript.'
            }
          ]
        },
        {
          type: 'detective',
          label: 'Detektif CORS',
          title: 'Audit 4 Konfigurasi CORS Server yang Keliru',
          rules: [
            'Allow-Credentials: true tidak boleh digabung dengan Allow-Origin: *.',
            'Jangan memantulkan sembarang Origin mentah tanpa cek allowlist.',
            'Sertakan Vary: Origin jika Allow-Origin berubah dinamis per pengirim.',
            'Header CORS dipasang di respons server, bukan di fetch() frontend.'
          ],
          headers: ['Kasus', 'Konfigurasi Keliru', 'Masalah'],
          rows: [
            ['API dengan Cookie Login', '<code>Allow-Origin: *</code> + <code>Allow-Credentials: true</code>', 'Ditolak langsung oleh browser'],
            ['Server Multi-Origin', '<code>Allow-Origin: $_SERVER["HTTP_ORIGIN"]</code> (tanpa cek)', 'Semua situs jahat otomatis diizinkan!'],
            ['API di Balik CDN Cache', 'Allowlist dinamis tanpa header <code>Vary</code>', 'Cache CDN salah kirim origin'],
            ['Perbaikan Frontend', 'Menambah <code>Access-Control-Allow-Origin</code> di header <code>fetch()</code>', 'Header respons tidak berlaku di request']
          ],
          bugs: [
            { row: 0, col: 1, fixed: '<code>Allow-Origin: https://app.kampus.ac.id</code> + <code>Allow-Credentials: true</code>', explain: 'Browser melarang wildcard <code>*</code> saat mode <code>credentials: include</code> aktif. Sebutkan origin spesifik yang dipercaya.' },
            { row: 1, col: 1, fixed: 'Cocokkan <code>HTTP_ORIGIN</code> terhadap daftar allowlist resmi sebelum dikirim balik', explain: 'Memantulkan header <code>Origin</code> secara buta sama bahayanya dengan membuka seluruh data terautentikasi ke situs mana pun.' },
            { row: 2, col: 1, fixed: 'Tambahkan header respons <code>Vary: Origin</code>', explain: '<code>Vary: Origin</code> memberi tahu CDN/proxy agar menyimpan cache terpisah untuk tiap origin pengirim.' },
            { row: 3, col: 1, fixed: 'Pasang header <code>Access-Control-Allow-Origin</code> pada respons server API', explain: '<code>Access-Control-Allow-Origin</code> adalah header <b>respons server</b>. Menaruhnya di request <code>fetch()</code> justru memicu preflight gagal.' }
          ]
        },
        {
          type: 'choices',
          label: 'Mitos vs Fakta',
          title: 'Cek 4 Mitos Umum Tentang CORS',
          desc: 'Klik setiap mitos untuk melihat fakta sebenarnya:',
          options: [
            {
              label: 'Di Postman jalan, berarti tidak ada bug',
              badge: 'Mitos',
              title: 'Postman/curl tidak menerapkan SOP/CORS',
              tone: 'amber',
              text: 'Postman dan <code>curl</code> bukan browser, jadi keduanya tidak mengecek header CORS. Error CORS hanya muncul di browser dan tetap wajib diperbaiki di respons server API.'
            },
            {
              label: 'CORS mencegah serangan curl/bot',
              badge: 'Mitos',
              title: 'CORS bukan pengganti autentikasi API',
              tone: 'rose',
              text: '<b>Salah!</b> Penyerang bisa memanggil API langsung dari servernya sendiri atau <code>curl</code> tanpa peduli header CORS. API sensitif wajib memeriksa sesi/token dan otorisasi di server.'
            },
            {
              label: 'Ekstensi Disable CORS adalah solusi',
              badge: 'Mitos',
              title: 'Hanya bekerja di laptopmu sendiri',
              tone: 'rose',
              text: 'Pengguna lain tidak memasang ekstensi itu (dan ekstensi tersebut berbahaya karena mematikan SOP seluruh situs!). Selalu perbaiki header CORS di server atau pakai reverse proxy.'
            },
            {
              label: 'Reverse proxy menghilangkan CORS',
              badge: 'Fakta',
              title: 'Frontend & /api di origin sama = Same-Origin',
              tone: 'emerald',
              text: '<b>Benar!</b> Jika web ada di <code>https://kampus.ac.id</code> dan API di-proxy ke <code>https://kampus.ac.id/api</code>, browser melihat keduanya Same-Origin tanpa preflight CORS.'
            }
          ]
        },
        salah(`<ul><li><b>Mengira error CORS berarti API rusak karena "di Postman jalan, di browser gagal".</b> Hanya browser yang menegakkan Same-Origin Policy dan CORS.</li>
<li><b>Memantulkan sembarang header <code>Origin</code> + <code>Allow-Credentials: true</code> tanpa allowlist.</b> Ini membuka data login pengguna kepada situs jahat mana pun!</li>
<li><b>Memasang <code>Access-Control-Allow-Origin</code> di kode <code>fetch()</code> frontend.</b> Itu header <em>respons server</em>, bukan header request.</li></ul>`)
      ],
      [
        tbl(
          'Ringkasan Cepat: SOP & CORS',
          ['Istilah', 'Aturan Singkat'],
          [
            ['Origin', 'Skema + Host + Port (ketiganya harus persis sama agar Same-Origin)'],
            ['Same-Origin Policy (SOP)', 'Aturan bawaan browser yang melarang JS membaca data dari origin lain'],
            ['CORS', 'Izin resmi dari <b>server tujuan</b> lewat header <code>Access-Control-Allow-*</code>'],
            ['Preflight', 'Permintaan otomatis <code>OPTIONS</code> sebelum request JSON, <code>Authorization</code>, <code>PUT</code>/<code>DELETE</code>'],
            ['Credentials + Wildcard', '<code>Allow-Credentials: true</code> DILARANG digabung dengan <code>Allow-Origin: *</code>'],
            ['Multi-Origin Cache', 'Gunakan allowlist ketat di server + header respons <code>Vary: Origin</code>']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Simulator 1 • Uji Origin',
          title: 'Tentukan Same-Origin atau Cross-Origin (terhadap https://siakad.ac.id/home)',
          headers: ['URL Tujuan', 'Status Origin'],
          rows: [
            { cells: ['<code>https://siakad.ac.id/api/jadwal?smt=2</code>'], fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Same-Origin' }] },
            { cells: ['<code>https://siakad.ac.id:443/nilai</code>'], fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Same-Origin' }] },
            { cells: ['<code>http://siakad.ac.id/home</code>'], fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Cross-Origin (beda skema)' }] },
            { cells: ['<code>https://api.siakad.ac.id/home</code>'], fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Cross-Origin (beda host)' }] },
            { cells: ['<code>https://siakad.ac.id:8080/home</code>'], fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Cross-Origin (beda port)' }] },
            { cells: ['<code>https://kampus-lain.ac.id/home</code>'], fields: [{ options: ['Same-Origin', 'Cross-Origin (beda skema)', 'Cross-Origin (beda host)', 'Cross-Origin (beda port)'], answer: 'Cross-Origin (beda host)' }] }
          ]
        },
        {
          type: 'exercise',
          label: 'Simulator 2 • Debug Error CORS',
          title: 'Pilih Perbaikan Server yang Tepat untuk Tiap Error CORS',
          headers: ['Gejala / Error di Console', 'Perbaikan di Server API'],
          rows: [
            { cells: ['<code>No Access-Control-Allow-Origin header is present</code>'], fields: [{ options: ['Kirim header Access-Control-Allow-Origin sesuai origin frontend', 'Ubah method menjadi GET', 'Hapus HTTPS dari frontend', 'Tambahkan header di HTML'], answer: 'Kirim header Access-Control-Allow-Origin sesuai origin frontend' }] },
            { cells: ['Preflight <code>OPTIONS</code> membalas <code>405 Method Not Allowed</code>'], fields: [{ options: ['Tangani route OPTIONS dengan status 204 + header Allow-Methods/Headers', 'Ganti JSON menjadi base64', 'Pasang ekstensi Disable CORS', 'Ganti port ke 3306'], answer: 'Tangani route OPTIONS dengan status 204 + header Allow-Methods/Headers' }] },
            { cells: ['Wildcard <code>*</code> ditolak saat <code>credentials: "include"</code>'], fields: [{ options: ['Sebut origin spesifik di Allow-Origin + kirim Allow-Credentials: true', 'Hapus cookie sesi', 'Tambahkan Access-Control-Max-Age: 0', 'Matikan Same-Origin Policy'], answer: 'Sebut origin spesifik di Allow-Origin + kirim Allow-Credentials: true' }] },
            { cells: ['Header <code>Authorization</code> ditolak pada preflight'], fields: [{ options: ['Tambahkan Authorization di Access-Control-Allow-Headers', 'Pindahkan token ke URL query', 'Hapus method OPTIONS', 'Gunakan HTTP biasa'], answer: 'Tambahkan Authorization di Access-Control-Allow-Headers' }] }
          ]
        }
      ],
      [
        { q: 'Tiga komponen apa saja yang menentukan sebuah Origin di web?', a: 'Skema (http/https), Host (domain/IP), dan Port. Jika satu saja berbeda, maka keduanya Cross-Origin.' },
        { q: 'Apakah perbedaan path (/home vs /nilai) membuat dua URL menjadi Cross-Origin?', a: 'Tidak. Selama skema, host, dan port sama, perbedaan path dan query string tetap Same-Origin.' },
        { q: 'Mengapa browser menerapkan Same-Origin Policy (SOP)?', a: 'Untuk mencegah skrip dari situs jahat di satu tab membaca data pribadi pengguna dari situs lain (seperti email atau bank) yang sedang login.' },
        { q: 'Di sisi mana konfigurasi CORS harus diperbaiki saat fetch() diblokir browser?', a: 'Di sisi server tujuan (API) dengan mengirim header respons Access-Control-Allow-Origin dan header CORS terkait, bukan di frontend.' },
        { q: 'Apa itu Preflight Request pada CORS dan kapan itu dipicu?', a: 'Permintaan otomatis dengan method OPTIONS sebelum request utama; dipicu saat memakai Content-Type: application/json, header Authorization, atau method seperti PUT/DELETE.' },
        { q: 'Mengapa endpoint yang gagal CORS di browser tetap bisa diakses lewat Postman atau curl?', a: 'Karena Same-Origin Policy dan CORS ditegakkan oleh browser, bukan oleh Postman atau curl.' },
        { q: 'Mengapa Access-Control-Allow-Origin: * tidak boleh dipakai bersama Access-Control-Allow-Credentials: true?', a: 'Browser melarangnya karena kombinasi itu akan membuka data terautentikasi (ber-cookie) kepada situs mana pun di internet.' },
        { q: 'Mengapa header Vary: Origin penting saat server mendukung beberapa origin secara dinamis?', a: 'Agar CDN dan proxy cache menyimpan salinan respons terpisah untuk setiap origin dan tidak salah membagikan header Allow-Origin.' },
        { q: 'Apakah CORS bisa menggantikan autentikasi di API backend?', a: 'Tidak. Penyerang bisa menembak API langsung lewat curl/server sendiri tanpa melalui browser, jadi cek sesi/token tetap wajib di server.' },
        { q: 'Bagaimana cara reverse proxy membuat frontend dan API terhindar dari masalah CORS?', a: 'Dengan menyajikan frontend dan endpoint /api di bawah satu domain, skema, dan port yang sama sehingga browser melihatnya Same-Origin.' }
      ],
      [
        { q: 'Dibandingkan dengan https://kampus.ac.id/jadwal, alamat mana yang masih Same-Origin?', opts: ['https://kampus.ac.id/nilai?smt=2', 'http://kampus.ac.id/jadwal', 'https://api.kampus.ac.id/jadwal', 'https://kampus.ac.id:8443/jadwal'], ans: 0, exp: 'Perbedaan path dan query tetap Same-Origin selama skema, host, dan port sama.' },
        { q: 'Method HTTP yang dikirim browser secara otomatis saat melakukan CORS preflight adalah…', opts: ['OPTIONS', 'HEAD', 'PATCH', 'CONNECT'], ans: 0, exp: 'Preflight selalu memakai method OPTIONS untuk memeriksa izin server.' },
        { q: 'Frontend di http://localhost:5173 memanggil API di http://localhost:8000 lalu muncul error CORS. Penyebab utamanya adalah…', opts: ['Port berbeda (5173 vs 8000) sehingga Cross-Origin dan API belum mengirim header CORS', 'localhost tidak mendukung fetch()', 'JSON hanya boleh lewat port 443', 'Browser melarang dua tab memakai localhost'], ans: 0, exp: 'Beda port berarti Cross-Origin; server API di port 8000 perlu mengirim header Access-Control-Allow-Origin yang mengizinkan origin frontend.' },
        { q: 'Pernyataan yang BENAR tentang hubungan CORS dan keamanan API adalah…', opts: ['CORS hanya ditegakkan browser, sehingga API sensitif tetap wajib punya autentikasi di server', 'CORS sudah cukup mencegah penyerang memakai curl ke API', 'Error CORS berarti server API sedang mati', 'Header Access-Control-Allow-Origin dipasang di kode HTML frontend'], ans: 0, exp: 'CORS melindungi pengguna di browser, bukan pengganti autentikasi/otorisasi server.' },
        { q: 'Jika frontend mengirim fetch() lintas origin dengan opsi credentials: "include", maka server wajib…', opts: ['Menyebut origin spesifik di Access-Control-Allow-Origin dan menyertakan Access-Control-Allow-Credentials: true', 'Memakai Access-Control-Allow-Origin: * saja', 'Menonaktifkan HTTPS', 'Mengirim semua cookie lewat URL query'], ans: 0, exp: 'Browser menolak wildcard * apabila mode credentials adalah include.' },
        { q: 'Tujuan utama Same-Origin Policy (SOP) di browser adalah…', opts: ['Mencegah skrip dari satu situs membaca data sensitif dari situs lain tanpa izin', 'Mempercepat pemuatan gambar dari CDN', 'Menggantikan enkripsi TLS', 'Menyimpan riwayat Git'], ans: 0, exp: 'SOP mengisolasi antar origin agar situs asing tidak bisa mencuri data dari situs lain tempat pengguna login.' },
        { q: 'Mengapa permintaan POST dengan Content-Type: application/json lintas origin memicu preflight OPTIONS?', opts: ['Karena application/json tidak termasuk tipe konten Simple Request', 'Karena JSON dilarang di HTTP/2', 'Karena browser tidak mendukung method POST', 'Karena DNS perlu memeriksa JSON'], ans: 0, exp: 'Hanya text/plain, application/x-www-form-urlencoded, dan multipart/form-data yang termasuk Simple Request.' },
        { q: 'Mengapa memantulkan header Origin pengirim secara langsung (tanpa cek allowlist) bersamaan dengan Allow-Credentials: true sangat berbahaya?', opts: ['Semua situs jahat di internet akan diizinkan membaca data terautentikasi pengguna', 'Browser akan menghapus semua CSS halaman', 'Port 443 otomatis berubah ke 80', 'Cache DNS menjadi rusak'], ans: 0, exp: 'Memantulkan sembarang Origin meniadakan seluruh perlindungan Same-Origin Policy untuk akun yang sedang login.' },
        { q: 'Header tambahan apa yang perlu dikirim server API jika nilai Access-Control-Allow-Origin berubah dinamis berdasarkan allowlist?', opts: ['Vary: Origin', 'Cache-Control: public', 'Content-Length: 0', 'X-Frame-Options: ALLOW'], ans: 0, exp: 'Vary: Origin memastikan cache/CDN memisahkan salinan respons untuk tiap origin.' },
        { q: 'Pola arsitektur mana yang membuat frontend dan API tidak membutuhkan preflight CORS sama sekali?', opts: ['Menyajikan frontend di https://app.id dan me-proxy API di https://app.id/api', 'Memisahkan API ke port 9000', 'Menaruh API di subdomain api.app.id', 'Menggunakan ekstensi browser pada laptop developer'], ans: 0, exp: 'Satu skema, host, dan port berarti Same-Origin sehingga tidak ada batasan Cross-Origin.' }
      ]
    ),

    // ======================= 5. KEAMANAN WEB DASAR (OWASP) =======================
    L(
      'owasp-dasar',
      'Keamanan Web',
      'Keamanan Web Dasar (OWASP)',
      'Defense in Depth, SQL Injection, XSS, CSRF, Broken Access Control (IDOR), bedah PHP aman & audit kode',
      [
        A(
          'Prinsip Utama: Jangan Pernah Percaya Input Pengguna',
          `<p><b>OWASP</b> (<em>Open Worldwide Application Security Project</em>) secara berkala merilis <b>OWASP Top 10</b>, daftar risiko keamanan aplikasi web yang paling sering mengakibatkan kebocoran data di dunia nyata. Hampir seluruh celah klasik tersebut lahir dari satu akar masalah: <b>kode server memercayai data dari browser tanpa verifikasi atau pemisahan konteks</b>.</p>
<p>Ingat pelajaran <a href="#/c/alat-kerja-web/m/devtools">DevTools</a>: atribut HTML seperti <code>required</code>, <code>readonly</code>, <code>maxlength</code>, input <code>type="hidden"</code>, maupun tombol yang disembunyikan CSS bisa diubah atau dihapus pengguna dalam hitungan detik. Lebih dari itu, penyerang bahkan tidak perlu memakai browser sama sekali; mereka bisa mengirim permintaan HTTP mentah lewat <code>curl</code> atau skrip Python.</p>
<p>Oleh karena itu, keamanan web menerapkan prinsip <b>Defense in Depth</b> (pertahanan berlapis): validasi di frontend untuk kenyamanan pengguna, lalu <b>validasi, otorisasi, prepared statement, dan output escaping wajib ditegakkan di sisi server</b>.</p>`,
          'Prinsip OWASP'
        ),
        DG.owaspMap,
        {
          type: 'tabs',
          label: 'Bedah 4 Celah OWASP',
          title: 'Cara Kerja Serangan dan Pertahanan Tiap Celah',
          tabs: [
            {
              label: '1. SQL Injection',
              blocks: [
                A(
                  'SQL Injection (SQLi) dan Prepared Statements',
                  `<p>Di <a href="#/c/sif002-basis-data/m/p4">Basis Data</a> dan <a href="#/c/pemrograman-web-dinamis/m/p12">PWD</a>, PHP mengirim kueri SQL ke MySQL. Jika input pengguna disambungkan langsung ke string SQL:</p>
<p><code>SELECT * FROM users WHERE nim = '$nim' AND sandi = '$sandi'</code></p>
<p>Penyerang cukup memasukkan <code>' OR '1'='1' -- </code> pada kolom NIM. Kueri yang diterima MySQL berubah menjadi:</p>
<p><code>SELECT * FROM users WHERE nim = '' OR '1'='1' -- ' AND sandi = '...'</code></p>
<p>Tanda <code>-- </code> mengomentari pengecekan kata sandi, dan <code>'1'='1'</code> selalu benar sehingga penyerang langsung masuk ke akun pertama (sering kali admin)!</p>
<p><b>Pertahanan utama:</b> selalu pakai <b>Prepared Statement</b> (<code>prepare</code> + <code>bind_param</code> di MySQLi atau PDO). Database mengompilasi kerangka SQL terlebih dahulu, lalu menaruh input murni sebagai <b>nilai data</b> sehingga karakter tanda kutip tidak pernah bisa mengubah perintah SQL.</p>`
                )
              ]
            },
            {
              label: '2. XSS (3 Jenis)',
              blocks: [
                A(
                  'Cross-Site Scripting (Reflected, Stored, DOM XSS)',
                  `<p><b>XSS</b> terjadi saat input pengguna yang berisi HTML/JS (seperti <code>&lt;script&gt;...&lt;/script&gt;</code> atau <code>&lt;img src=x onerror=alert(1)&gt;</code>) dirender mentah di halaman browser korban. Ada tiga jenis utamanya:</p>
<ul><li><b>Stored XSS</b>: payload tersimpan permanen di database (misalnya kolom komentar/forum) dan mengeksekusi skrip di browser setiap pengunjung yang membuka halaman itu.</li>
<li><b>Reflected XSS</b>: payload datang dari parameter URL (misalnya <code>cari.php?q=&lt;script&gt;...</code>) yang langsung dicetak ulang server tanpa di-escape.</li>
<li><b>DOM-based XSS</b>: kode JavaScript di sisi klien memasukkan data URL/input langsung ke <code>element.innerHTML</code>.</li></ul>
<p><b>Pertahanan utama:</b> lakukan <b>output escaping</b> sesuai konteks (<code>htmlspecialchars($teks, ENT_QUOTES, 'UTF-8')</code> di PHP, <code>textContent</code> di JS), pasang cookie <code>HttpOnly</code>, dan tambahkan header <b>Content-Security-Policy (CSP)</b>.</p>`
                )
              ]
            },
            {
              label: '3. CSRF',
              blocks: [
                A(
                  'Cross-Site Request Forgery (Membonceng Cookie Sesi)',
                  `<p>Misalnya kamu sedang login di <code>siakad.kampus.ac.id</code>. Di tab lain kamu mengklik tautan promo yang diam-diam berisi form HTML tersembunyi yang langsung men-submit <code>POST</code> ke <code>https://siakad.kampus.ac.id/ubah-email.php</code>.</p>
<p>Karena browser otomatis melampirkan cookie sesi jika tidak dibatasi, server SIAKAD mengira kamu sendiri yang meminta pergantian email!</p>
<p><b>Pertahanan utama:</b></p>
<ol><li><b>Anti-CSRF Token (Synchronizer Token)</b>: server membuat token acak rahasia di <code>$_SESSION['csrf']</code>, menaruhnya di input tersembunyi form, lalu memverifikasinya dengan <code>hash_equals()</code> saat <code>POST</code> tiba. Situs penyerang tidak bisa membaca token itu karena Same-Origin Policy.</li>
<li><b>Cookie <code>SameSite=Lax</code> atau <code>Strict</code></b> sebagai lapisan kedua.</li>
<li>Jangan pernah memakai method <code>GET</code> untuk aksi yang mengubah atau menghapus data.</li></ol>`
                )
              ]
            },
            {
              label: '4. Broken Access / IDOR',
              blocks: [
                A(
                  'Broken Access Control (Peringkat #1 OWASP Top 10)',
                  `<p>Celah ini terjadi ketika server memeriksa <em>autentikasi</em> (sudah login), tetapi lalai memeriksa <em>otorisasi</em> (bolehkah akun ini mengakses data/aksi tersebut?).</p>
<ul><li><b>Horizontal Privilege Escalation (IDOR)</b>: mahasiswa A membuka <code>krs.php?id=102</code>, lalu mengganti angka di URL menjadi <code>krs.php?id=103</code> dan langsung bisa melihat atau menghapus KRS milik mahasiswa B.</li>
<li><b>Vertical Privilege Escalation</b>: mahasiswa biasa menembak langsung URL <code>/admin/edit-nilai.php</code> karena pengembang hanya menyembunyikan menu Admin di HTML tanpa mengecek <code>$_SESSION['role'] === 'admin'</code> di server.</li></ul>
<p><b>Pertahanan utama:</b> di setiap endpoint, selalu ambil <code>$uid</code> dan <code>$role</code> dari <code>$_SESSION</code> (bukan dari form/URL) dan sertakan syarat kepemilikan di query: <code>WHERE id = ? AND user_id = ?</code>.</p>`
                )
              ]
            }
          ]
        },
        {
          type: 'kode-jelas',
          label: 'Bedah Kode Interaktif',
          title: 'Endpoint PHP Aman dari CSRF, IDOR, SQLi, dan XSS Sekaligus',
          lang: 'php',
          file: 'lihat_catatan.php',
          kode: [
            'session_start();',
            'if (empty($_SESSION["uid"])) { http_response_code(401); exit; }',
            '$tok = $_POST["csrf"] ?? "";',
            'if (!hash_equals($_SESSION["csrf"], $tok)) { exit(403); }',
            '$id = (int) ($_POST["id"] ?? 0);',
            '$sql = "SELECT judul FROM catatan WHERE id=? AND user_id=?";',
            '$stmt = $conn->prepare($sql);',
            '$stmt->bind_param("ii", $id, $_SESSION["uid"]);',
            '$stmt->execute();',
            '$row = $stmt->get_result()->fetch_assoc();',
            '$aman = htmlspecialchars($row["judul"] ?? "", ENT_QUOTES);',
            'echo "<h2>" . $aman . "</h2>";'
          ],
          inti: {
            judul: 'Satu endpoint PHP yang menutup 4 celah OWASP secara berlapis',
            html: 'Klik tiap baris untuk melihat bagaimana autentikasi, token CSRF, filter <code>user_id</code> (anti-IDOR), Prepared Statement (anti-SQLi), dan <code>htmlspecialchars</code> (anti-XSS) bekerja sama.'
          },
          catatan: [
            {
              at: [0],
              judul: 'Muat data sesi pengguna dari server',
              arti: '<code>session_start()</code> membaca cookie <code>PHPSESSID</code> yang dikirim browser lalu mengisi array <code>$_SESSION</code> dari penyimpanan server.',
              keliru: 'Memakai <code>$_SESSION["uid"]</code> tanpa memanggil <code>session_start()</code> lebih dulu sehingga sesi selalu terbaca kosong.'
            },
            {
              at: [1],
              judul: 'Tolak pengguna belum login (401)',
              arti: 'Memastikan permintaan benar-benar berasal dari pengguna yang sudah terautentikasi sebelum menyentuh database.',
              keliru: 'Hanya mengecek sesi di halaman menu HTML, tetapi lupa mengeceknya di berkas endpoint proses/API.'
            },
            {
              at: [2, 3],
              judul: 'Verifikasi token anti-CSRF dengan hash_equals',
              arti: 'Memastikan form benar-benar dikirim dari halaman situs kita sendiri, bukan form jebakan dari situs lain. <code>hash_equals()</code> membandingkan token dalam waktu konstan.',
              keliru: 'Mengandalkan pengecekan cookie saja tanpa token CSRF pada aksi POST sensitif.'
            },
            {
              at: [4],
              judul: 'Casting tipe data input secara eksplisit',
              arti: 'Memastikan <code>$id</code> adalah bilangan bulat (validasi tipe) sebelum dipakai lebih lanjut.',
              keliru: 'Mengira casting <code>(int)</code> cukup untuk teks/string seperti nama atau email. Untuk semua data tetap wajib Prepared Statement.'
            },
            {
              at: [5, 6, 7, 8, 9],
              judul: 'Prepared Statement + filter kepemilikan user_id (anti-SQLi & anti-IDOR)',
              arti: 'Placeholder <code>?</code> mencegah SQL Injection, sementara klausa <code>AND user_id = ?</code> memakai <code>$_SESSION["uid"]</code> mencegah IDOR (mengintip catatan milik orang lain).',
              keliru: 'Menulis <code>WHERE id = ?</code> saja tanpa <code>AND user_id = ?</code>, atau mengambil <code>user_id</code> dari <code>$_POST["user_id"]</code> yang bisa dipalsukan.'
            },
            {
              at: [10, 11],
              judul: 'Output escaping sebelum mencetak ke HTML (anti-XSS)',
              arti: '<code>htmlspecialchars(..., ENT_QUOTES)</code> mengubah <code>&lt;</code>, <code>&gt;</code>, <code>"</code>, dan <code>\'</code> menjadi teks biasa sehingga tag <code>&lt;script&gt;</code> tidak dijalankan browser.',
              keliru: 'Mencetak langsung <code>echo $row["judul"]</code> dengan asumsi "data dari database sendiri pasti aman" (padahal bisa berisi Stored XSS!).'
            }
          ]
        },
        {
          type: 'detective',
          label: 'Detektif Audit Kode',
          title: 'Temukan & Perbaiki 4 Kerentanan OWASP pada Proyek Web',
          rules: [
            'Gunakan Prepared Statement untuk seluruh query database.',
            'Escape semua output pengguna ke HTML / pakai textContent di JS.',
            'Periksa role & kepemilikan data di server pada tiap endpoint.',
            'Lindungi form aksi sensitif dengan POST + CSRF token.'
          ],
          headers: ['Berkas', 'Potongan Kode Bermasalah', 'Dampak'],
          rows: [
            ['<code>login.php</code>', '<code>$conn->query("SELECT * FROM u WHERE nim=\'$nim\'");</code>', 'Bypass login / bocor seluruh tabel'],
            ['<code>komentar.js</code>', '<code>box.innerHTML = "&lt;p&gt;" + komentar + "&lt;/p&gt;";</code>', 'Skrip penyerang jalan di browser'],
            ['<code>hapus_user.php</code>', '<code>if (!$_SESSION["uid"]) exit; hapus($_POST["id"]);</code>', 'Mahasiswa bisa hapus akun orang lain'],
            ['<code>ubah_email.php</code>', '<code>&lt;a href="/ubah_email.php?email=baru@x.com"&gt;</code>', 'Aksi sensitif via GET tanpa CSRF token']
          ],
          bugs: [
            { row: 0, col: 1, fixed: '<code>$stmt = $conn->prepare("SELECT * FROM u WHERE nim = ?"); $stmt->bind_param("s", $nim);</code>', explain: '<b>SQL Injection:</b> menggabungkan <code>$nim</code> langsung ke string SQL memungkinkan input <code>\' OR \'1\'=\'1</code> membajak query.' },
            { row: 1, col: 1, fixed: '<code>const p = document.createElement("p"); p.textContent = komentar; box.append(p);</code>', explain: '<b>DOM/Stored XSS:</b> <code>innerHTML</code> mem-parsing tag HTML/skrip. Memakai <code>textContent</code> menjamin teks tampil apa adanya tanpa eksekusi skrip.' },
            { row: 2, col: 1, fixed: '<code>if (($_SESSION["role"] ?? "") !== "admin") { http_response_code(403); exit; }</code>', explain: '<b>Broken Access Control:</b> mengecek sudah login (<code>uid</code>) saja tidak cukup! Endpoint hapus user wajib memeriksa <code>role === "admin"</code>.' },
            { row: 3, col: 1, fixed: 'Gunakan <code>&lt;form method="POST"&gt;</code> + verifikasi <code>$_POST["csrf"]</code> di server', explain: '<b>CSRF:</b> aksi pengubah data tidak boleh memakai <code>GET</code> dan harus diverifikasi memakai token anti-CSRF + cookie <code>SameSite</code>.' }
          ]
        },
        {
          type: 'choices',
          label: 'Uji Keputusan Keamanan',
          title: 'Apakah Cara Pengamanan Ini Benar-benar Cukup?',
          desc: 'Pilih salah satu solusi yang sering dipakai pemula untuk menguji apakah itu benar-benar aman:',
          options: [
            {
              label: 'Pakai htmlspecialchars() untuk SQLi',
              badge: 'Salah Sasaran',
              title: 'htmlspecialchars() bukan obat SQL Injection',
              tone: 'rose',
              text: '<b>Tidak aman untuk SQLi!</b> <code>htmlspecialchars()</code> ditujukan untuk output HTML (mencegah XSS). Untuk kueri database, pertahanan yang benar adalah <b>Prepared Statement</b>.'
            },
            {
              label: 'Sembunyikan tombol Admin di CSS',
              badge: 'Rentan IDOR/BAC',
              title: 'UI tersembunyi tetap bisa ditembak lewat URL',
              tone: 'rose',
              text: '<b>Tidak aman!</b> Penyerang dapat melihat alamat endpoint dari kode JS atau menebak <code>/admin/hapus.php</code> lalu mengirim POST via <code>curl</code>. Cek <code>$_SESSION["role"]</code> wajib di server.'
            },
            {
              label: 'Validasi HTML required + regex JS',
              badge: 'Belum Cukup',
              title: 'Validasi klien hanya untuk UX, bukan keamanan',
              tone: 'amber',
              text: '<b>Perlu dilengkapi di server.</b> Validasi di browser bagus agar pengguna cepat tahu kalau salah ketik, tetapi penyerang bisa mematikan JS atau mengirim request mentah langsung ke server.'
            },
            {
              label: 'Prepared Statement + Escape + Cek Sesi + CSRF',
              badge: 'Standar Aman',
              title: 'Pertahanan berlapis (Defense in Depth)',
              tone: 'emerald',
              text: '<b>Tepat!</b> Setiap lapisan menutup celah berbeda: Prepared Statement (SQLi), Output Escaping + CSP (XSS), Token + SameSite (CSRF), dan Cek Sesi/Role/Pemilik (Broken Access Control).'
            }
          ]
        },
        {
          type: 'steps',
          label: 'Checklist Deploy',
          title: '5 Langkah Audit Keamanan Sebelum Proyek Web Online',
          items: [
            { title: 'Pastikan 100% query SQL memakai Prepared Statement', tag: 'Anti-SQLi', how: 'Cari seluruh <code>$conn->query(</code> atau penggabungan variabel <code>"$..."</code> di dalam string SQL, lalu ubah menjadi <code>prepare()</code> + <code>bind_param()</code> atau PDO.' },
            { title: 'Pastikan semua output data pengguna di-escape', tag: 'Anti-XSS', how: 'Gunakan <code>htmlspecialchars($v, ENT_QUOTES, "UTF-8")</code> di PHP dan <code>textContent</code> di JS (hindari <code>innerHTML</code> dengan data tidak terpercaya).' },
            { title: 'Lindungi semua aksi ubah/hapus dengan POST + CSRF token', tag: 'Anti-CSRF', how: 'Ubah link hapus berbasis <code>GET</code> menjadi form <code>POST</code> dengan token CSRF terverifikasi di server dan cookie <code>SameSite=Lax</code>.' },
            { title: 'Periksa autentikasi & kepemilikan data di setiap endpoint', tag: 'Anti-IDOR', how: 'Uji dengan dua akun berbeda: coba ganti <code>?id=</code> milik akun B saat login sebagai akun A. Server wajib menolak dengan <code>403</code> atau <code>404</code>.' },
            { title: 'Amankan rahasia & error produksi', tag: 'Konfigurasi', how: 'Matikan <code>display_errors</code> di produksi (catat ke log server saja), taruh kata sandi DB di <code>.env</code> yang masuk <code>.gitignore</code>, dan aktifkan HTTPS.' }
          ]
        },
        tbl(
          'Peta Cepat 4 Celah OWASP dan Pertahanannya',
          ['Celah', 'Ciri Kode Rentan', 'Pertahanan Utama'],
          [
            ['<b>SQL Injection</b>', 'Menyambung input langsung ke string SQL (<code>"WHERE id=" . $_GET["id"]</code>)', '<b>Prepared Statement</b> (<code>prepare</code> + <code>bind_param</code> / PDO)'],
            ['<b>XSS</b>', 'Mencetak input mentah ke HTML (<code>echo $_GET["q"]</code> atau <code>el.innerHTML = input</code>)', '<b>Output escaping</b> (<code>htmlspecialchars</code>, <code>textContent</code>) + CSP'],
            ['<b>CSRF</b>', 'Aksi penting hanya mengandalkan cookie tanpa token / memakai GET', '<b>Token anti-CSRF</b> + method <code>POST</code> + cookie <code>SameSite</code>'],
            ['<b>Broken Access / IDOR</b>', 'Query hanya <code>WHERE id = ?</code> tanpa cek <code>user_id</code> sesi / role', '<b>Cek otorisasi di server</b> (<code>WHERE id = ? AND user_id = ?</code>)']
          ],
          'Peta OWASP'
        ),
        salah(`<ul><li><b>Mengandalkan atribut HTML <code>required</code> atau validasi JavaScript saja.</b> Penyerang bisa menembak server langsung dengan <code>curl</code>.</li>
<li><b>Menampilkan pesan error SQL mentah (<code>display_errors=On</code>) di produksi.</b> Pesan error itu membocorkan nama tabel, kolom, dan struktur folder ke penyerang.</li>
<li><b>Mengira <code>htmlspecialchars()</code> mencegah SQL Injection.</b> Salah konteks! <code>htmlspecialchars()</code> untuk XSS pada HTML, sedangkan SQLi dicegah dengan Prepared Statement.</li></ul>`)
      ],
      [
        tbl(
          'Checklist Keamanan Cepat Sebelum Deploy Aplikasi Web',
          ['Cek', 'Tindakan Wajib'],
          [
            ['Query Database (Anti-SQLi)', '100% Prepared Statement (<code>?</code>), nol penggabungan string variabel ke SQL'],
            ['Output HTML/JS (Anti-XSS)', '<code>htmlspecialchars(..., ENT_QUOTES, "UTF-8")</code> / <code>textContent</code> + CSP'],
            ['Aksi Ubah/Hapus (Anti-CSRF)', 'Wajib method <code>POST</code> + CSRF token + cookie <code>SameSite=Lax/Strict</code>'],
            ['Otorisasi (Anti-IDOR/BAC)', 'Setiap endpoint cek <code>$_SESSION["uid"]</code>, kepemilikan data, dan <code>role</code>'],
            ['Koneksi, Sandi & Rahasia', 'HTTPS + HSTS, cookie <code>HttpOnly; Secure</code>, <code>password_hash()</code>, <code>.env</code> di <code>.gitignore</code>']
          ],
          'Cheatsheet'
        )
      ],
      [
        {
          type: 'exercise',
          label: 'Simulator 1 • Audit Kode OWASP',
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
              cells: ['Pengguna mengganti <code>nilai.php?id=15</code> menjadi <code>id=16</code> lalu melihat nilai mahasiswa lain'],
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
            },
            {
              cells: ['Kode JS menulis <code>judul.innerHTML = location.hash;</code> tanpa sanitasi'],
              fields: [
                { options: ['SQL Injection', 'XSS', 'CSRF', 'IDOR'], answer: 'XSS' },
                { options: ['Prepared Statement', 'Ganti ke textContent', 'CSRF Token', 'Cek user_id sesi'], answer: 'Ganti ke textContent' }
              ]
            }
          ]
        },
        {
          type: 'exercise',
          label: 'Simulator 2 • Jenis Serangan',
          title: 'Cocokkan Skenario Nyata dengan Istilah Keamanan yang Tepat',
          headers: ['Skenario Serangan', 'Istilah Tepat'],
          rows: [
            { cells: ['Skrip jahat disimpan di kolom komentar database lalu berjalan di setiap pengunjung forum'], fields: [{ options: ['Stored XSS', 'Reflected XSS', 'Vertical Privilege Escalation', 'SQL Injection'], answer: 'Stored XSS' }] },
            { cells: ['Skrip jahat datang dari tautan <code>?q=&lt;script&gt;...</code> dan langsung dicetak balik oleh halaman pencarian'], fields: [{ options: ['Stored XSS', 'Reflected XSS', 'CSRF', 'IDOR'], answer: 'Reflected XSS' }] },
            { cells: ['Akun mahasiswa biasa berhasil menjalankan endpoint <code>/admin/hapus.php</code> karena server lupa cek role'], fields: [{ options: ['Stored XSS', 'Vertical Privilege Escalation', 'DNS Spoofing', 'CORS Preflight'], answer: 'Vertical Privilege Escalation' }] },
            { cells: ['Memasukkan <code>\' OR \'1\'=\'1\' -- </code> di kotak login sehingga kondisi WHERE selalu TRUE'], fields: [{ options: ['SQL Injection', 'CSRF', 'DOM XSS', 'IDOR'], answer: 'SQL Injection' }] },
            { cells: ['Menerapkan HTTPS + Prepared Statement + Escape + CSRF Token + Cek Role sekaligus'], fields: [{ options: ['Defense in Depth', 'Session Fixation', 'Mixed Content', 'Open Redirect'], answer: 'Defense in Depth' }] }
          ]
        }
      ],
      [
        { q: 'Mengapa validasi form di HTML/JavaScript saja tidak cukup untuk keamanan?', a: 'Karena validasi di browser mudah dilewati lewat DevTools atau permintaan langsung dengan curl; pengamanan wajib ditegakkan di server.' },
        { q: 'Apa yang dimaksud dengan Defense in Depth?', a: 'Prinsip pertahanan berlapis sehingga jika satu lapisan gagal, masih ada lapisan lain yang melindungi (misalnya HTTPS + Prepared Statement + Output Escaping + CSP + Cek Sesi).' },
        { q: 'Apa itu SQL Injection dan bagaimana cara utama mencegahnya?', a: 'Serangan yang memanipulasi perintah SQL lewat input pengguna yang disambungkan sebagai string. Pencegahannya adalah Prepared Statement (parameter terikat).' },
        { q: 'Sebutkan tiga jenis XSS (Cross-Site Scripting)!', a: 'Stored XSS (tersimpan di database), Reflected XSS (langsung dipantulkan dari URL/request), dan DOM-based XSS (dipicu manipulasi DOM seperti innerHTML di JS).' },
        { q: 'Bagaimana cara utama mencegah XSS di PHP dan JavaScript?', a: 'Gunakan htmlspecialchars($teks, ENT_QUOTES, "UTF-8") di PHP, textContent (bukan innerHTML) di JS, serta pasang header Content-Security-Policy (CSP).' },
        { q: 'Apa perbedaan utama antara XSS dan CSRF?', a: 'XSS menyuntikkan dan menjalankan skrip jahat di dalam situs korban, sedangkan CSRF memaksa browser korban mengirim permintaan tidak sah ke situs lain memakai cookie sesi aktif.' },
        { q: 'Apa itu IDOR (Insecure Direct Object Reference)?', a: 'Celah Broken Access Control ketika pengguna cukup mengganti parameter ID (misalnya ?id=103) untuk mengakses data milik orang lain karena server tidak mengecek kepemilikan.' },
        { q: 'Apa beda Horizontal dan Vertical Privilege Escalation?', a: 'Horizontal berarti mengakses data milik pengguna lain dengan peran setara (mahasiswa A mengintip mahasiswa B); Vertical berarti pengguna biasa memperoleh hak akses peran lebih tinggi (admin).' },
        { q: 'Apakah menyembunyikan tombol Admin di HTML sudah cukup mengamankan fitur Admin?', a: 'Tidak. Penyerang tetap bisa mengirim request langsung ke URL endpoint admin jika server tidak memeriksa $_SESSION["role"].' },
        { q: 'Apa beda peran htmlspecialchars() dan Prepared Statement?', a: 'htmlspecialchars() mengamankan output HTML dari XSS, sedangkan Prepared Statement mengamankan kueri database dari SQL Injection.' }
      ],
      [
        { q: 'Cara paling efektif mencegah SQL Injection saat mengakses MySQL dari PHP adalah…', opts: ['Memakai Prepared Statement (prepare + bind_param / PDO)', 'Menyembunyikan form memakai CSS', 'Memakai method GET sebagai pengganti POST', 'Menghapus atribut HttpOnly pada cookie'], ans: 0, exp: 'Prepared statement memisahkan kerangka perintah SQL dari data input sehingga input tidak pernah dieksekusi sebagai kode SQL.' },
        { q: 'Komentar pengguna mengandung <script>...</script> lalu tersimpan di database dan ikut berjalan saat dibuka pengguna lain. Ini disebut…', opts: ['Stored XSS', 'Reflected XSS', 'SQL Injection', 'CSRF'], ans: 0, exp: 'Skrip berbahaya yang tersimpan di database dan mengeksekusi di browser pengunjung lain adalah Stored XSS.' },
        { q: 'Saat mencetak teks input pengguna ke HTML di PHP, fungsi bawaan untuk mencegah XSS adalah…', opts: ['htmlspecialchars($teks, ENT_QUOTES, "UTF-8")', 'md5($teks)', 'json_decode($teks)', 'session_start()'], ans: 0, exp: 'htmlspecialchars() mengubah karakter khusus seperti <, >, ", dan \' menjadi entitas HTML aman.' },
        { q: 'Mahasiswa A login, membuka /krs.php?id=102, lalu mengganti URL menjadi /krs.php?id=103 dan berhasil melihat KRS mahasiswa B. Celah ini termasuk…', opts: ['Broken Access Control (IDOR)', 'CSRF', 'TLS Downgrade', 'NXDOMAIN'], ans: 0, exp: 'Server lupa memverifikasi apakah data id=103 benar-benar milik pengguna yang sedang login (IDOR).' },
        { q: 'Kombinasi pertahanan standar untuk mencegah serangan CSRF pada form web adalah…', opts: ['Token anti-CSRF unik per sesi dan atribut cookie SameSite', 'Enkripsi MD5 dan port 80', 'Access-Control-Allow-Origin: * dan localStorage', 'Atribut HTML required dan placeholder'], ans: 0, exp: 'Token anti-CSRF memastikan permintaan berasal dari form asli situs, diperkuat cookie SameSite=Lax/Strict.' },
        { q: 'Mengapa tombol "Hapus Akun" yang disembunyikan lewat CSS untuk pengguna biasa tetap tidak aman tanpa cek di server?', opts: ['Pengguna tetap dapat mengirim request langsung ke URL endpoint penghapusan lewat DevTools atau curl', 'CSS tidak bekerja pada koneksi HTTPS', 'Browser otomatis menampilkan semua tombol tersembunyi', 'Prepared statement hanya bekerja jika tombol terlihat'], ans: 0, exp: 'Keamanan di UI mudah dilewati; setiap endpoint wajib memeriksa otorisasi peran dan kepemilikan di server.' },
        { q: 'Di JavaScript, cara paling aman menyisipkan teks dari pengguna ke elemen DOM tanpa memicu XSS adalah memakai…', opts: ['element.textContent', 'element.innerHTML', 'document.write()', 'eval()'], ans: 0, exp: 'textContent memperlakukan string murni sebagai teks biasa tanpa mem-parsing HTML atau skrip.' },
        { q: 'Mengapa fungsi PHP hash_equals() disarankan saat membandingkan token CSRF di server?', opts: ['Membandingkan string dalam waktu konstan sehingga tahan terhadap timing attack', 'Otomatis mengenkripsi database MySQL', 'Menghapus tag <script> dari HTML', 'Mengganti port 80 menjadi 443'], ans: 0, exp: 'Perbandingan biasa berhenti di karakter pertama yang beda; hash_equals() selalu memeriksa seluruh panjang string.' },
        { q: 'Mengapa aksi menghapus data (seperti hapus komentar) tidak boleh dibuat memakai tautan GET biasa (/hapus.php?id=5)?', opts: ['Rentan dipicu tanpa sengaja (CSRF, prefetch browser, atau tag img) dan tercatat di riwayat URL', 'Method GET tidak bisa menerima angka', 'MySQL menolak DELETE saat dipanggil dari GET', 'HTTPS tidak mendukung method GET'], ans: 0, exp: 'Sesuai standar HTTP, GET harus aman (read-only); aksi yang mengubah state harus memakai POST/DELETE dengan proteksi CSRF.' },
        { q: 'Seorang pengembang mematikan display_errors di server PHP produksi dan mencatat error ke berkas log internal saja. Manfaat keamanan utamanya adalah…', opts: ['Mencegah kebocoran struktur folder, nama tabel SQL, dan versi framework kepada penyerang', 'Mempercepat resolusi DNS', 'Menghilangkan kebutuhan Prepared Statement', 'Menjadikan cookie otomatis HttpOnly'], ans: 0, exp: 'Pesan error mentah sangat membantu penyerang memetakan celah sistem; di produksi tampilkan pesan ramah dan simpan detail di log internal.' }
      ]
    )
  ]
};

JKW.meetings.forEach((m, i) => { m.nomor = i + 1; });

module.exports = JKW;
