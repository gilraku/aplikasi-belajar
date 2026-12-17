// Diagram interaktif untuk jalur mandiri Jaringan & Keamanan Web Dasar
const { box, arrow, path, svg, text, diagram } = require('./svg.js');

const dnsFlow = diagram({
  label: 'Diagram Interaktif • Resolusi DNS',
  title: 'Perjalanan Nama Domain Menjadi Alamat IP',
  desc: 'Klik setiap kotak untuk melihat peran masing-masing server dalam menerjemahkan siakad.kampus.ac.id menjadi alamat IP.',
  maxw: 760,
  minw: 520,
  svg: svg(760, 360,
    box(20, 115, 130, 80, '1. Browser|& Cache Lokal', 'indigo', 'browser', { size: 12 }) +
    box(195, 115, 150, 80, '2. DNS Resolver|ISP / 1.1.1.1 / 8.8.8.8', 'sky', 'resolver', { size: 12 }) +
    box(410, 20, 155, 68, '3. Root Server|(.)', 'amber', 'root', { size: 12 }) +
    box(410, 120, 155, 68, '4. TLD Server|(.id / .ac.id)', 'violet', 'tld', { size: 12 }) +
    box(410, 220, 155, 68, '5. Authoritative|kampus.ac.id', 'emerald', 'auth', { size: 12 }) +
    box(610, 115, 130, 80, '6. Server Web|103.20.11.5:443', 'rose', 'server', { size: 12 }) +
    arrow(150, 145, 193, 145) +
    text(171, 132, 'tanya', { size: 10, color: '#475569' }) +
    arrow(195, 170, 152, 170, { dash: '5 4', color: '#0ea5e9' }) +
    text(173, 185, 'IP + TTL', { size: 10, color: '#0369a1' }) +
    arrow(345, 130, 408, 60) +
    arrow(345, 154, 408, 154) +
    arrow(345, 178, 408, 250) +
    path('M 85 198 L 85 314 Q 85 326 100 326 L 660 326 Q 675 326 675 314 L 675 198', { color: '#e11d48', w: 2.5 }) +
    text(380, 345, 'koneksi HTTPS langsung ke IP hasil DNS', { size: 11, color: '#be123c' })
  ),
  parts: [
    { id: 'browser', label: 'Browser & Cache', title: '1. Browser & Cache Sistem Operasi', text: 'Sebelum bertanya ke jaringan, browser dan OS mengecek <em>cache</em> DNS lokal. Jika alamat IP masih tersimpan dan TTL-nya belum habis, tahap jaringan dilewati sehingga halaman terbuka lebih cepat.' },
    { id: 'resolver', label: 'DNS Resolver', title: '2. Recursive DNS Resolver', text: 'Server milik ISP atau publik (misalnya <code>1.1.1.1</code> atau <code>8.8.8.8</code>) yang bertugas menanyakan alamat IP secara berantai atas nama browser, lalu menyimpan hasilnya sementara sesuai TTL.' },
    { id: 'root', label: 'Root Server', title: '3. Root Nameserver', text: 'Puncak hierarki DNS. Root server tidak menyimpan IP tiap situs, tetapi memberi rujukan ke TLD server yang menangani akhiran domain (misalnya <code>.id</code> atau <code>.com</code>).' },
    { id: 'tld', label: 'TLD Server', title: '4. Top-Level Domain (TLD) Server', text: 'Mengelola daftar domain di bawah ekstensi tertentu (<code>.com</code>, <code>.org</code>, <code>.ac.id</code>) dan menunjuk ke <em>authoritative nameserver</em> milik pemilik domain.' },
    { id: 'auth', label: 'Authoritative', title: '5. Authoritative Nameserver', text: 'Sumber kebenaran resmi milik pengelola domain <code>kampus.ac.id</code>. Server ini mengembalikan record DNS asli (seperti record <code>A</code> berisi IPv4 <code>103.20.11.5</code>).' },
    { id: 'server', label: 'Server Web', title: '6. Koneksi ke IP & Port Tujuan', text: 'Setelah browser memegang alamat IP, barulah browser membuka koneksi TCP/TLS ke port <code>443</code> (HTTPS) dan mengirim permintaan HTTP.' }
  ]
});

const tlsHandshake = diagram({
  label: 'Diagram Interaktif • HTTPS / TLS',
  title: 'Cara Kerja TLS Handshake Sebelum Data Dikirim',
  desc: 'Klik setiap bagian untuk memahami bagaimana browser memverifikasi server dan menyepakati kunci enkripsi rahasia.',
  maxw: 760,
  minw: 500,
  svg: svg(760, 320,
    box(30, 20, 160, 56, 'Browser (Klien)|https://siakad...', 'indigo', 'client', { size: 12 }) +
    box(570, 20, 160, 56, 'Server Web|siakad.kampus.ac.id', 'emerald', 'srv', { size: 12 }) +
    path('M 110 76 L 110 302', { dash: '6 5', color: '#94a3b8', noArrow: true }) +
    path('M 650 76 L 650 302', { dash: '6 5', color: '#94a3b8', noArrow: true }) +
    arrow(115, 112, 645, 112, { color: '#4f46e5' }) +
    box(225, 92, 310, 38, '1. ClientHello (versi TLS & cipher didukung)', 'indigo', 'hello', { size: 11, r: 8 }) +
    arrow(645, 165, 115, 165, { color: '#059669' }) +
    box(210, 145, 340, 40, '2. ServerHello + Sertifikat Digital (Kunci Publik)', 'amber', 'cert', { size: 11, r: 8 }) +
    arrow(115, 222, 645, 222, { color: '#0284c7' }) +
    box(215, 202, 330, 40, '3. Verifikasi CA + Pertukaran Kunci Sesi (Asimetris)', 'sky', 'keyx', { size: 11, r: 8 }) +
    box(165, 260, 430, 44, '4. Terowongan Terenkripsi (Kunci Simetris AES): GET / POST aman', 'emerald', 'tunnel', { size: 11, r: 10 })
  ),
  parts: [
    { id: 'client', label: 'Browser', title: 'Browser (Klien)', text: 'Memulai koneksi ke port <code>443</code> dan menyimpan daftar <em>Certificate Authority (CA)</em> tepercaya bawaan sistem operasi/browser.' },
    { id: 'srv', label: 'Server', title: 'Server Web', text: 'Memiliki pasangan kunci kriptografi (kunci publik di sertifikat + kunci privat rahasia yang tidak pernah dikirim keluar server).' },
    { id: 'hello', label: '1. ClientHello', title: 'Tahap 1: ClientHello', text: 'Browser mengirim daftar versi TLS (misalnya TLS 1.3), algoritma enkripsi yang didukung, dan nama domain tujuan (<em>SNI</em>).' },
    { id: 'cert', label: '2. Sertifikat', title: 'Tahap 2: ServerHello & Sertifikat Digital', text: 'Server membalas dengan pilihan algoritma dan sertifikat digital yang ditandatangani CA (seperti Let\'s Encrypt atau DigiCert) berisi identitas domain serta kunci publiknya.' },
    { id: 'keyx', label: '3. Kunci Sesi', title: 'Tahap 3: Verifikasi CA & Pertukaran Kunci', text: 'Browser memastikan sertifikat sah, belum kedaluwarsa, dan cocok dengan domain di address bar. Setelah cocok, keduanya menyepakati <strong>kunci sesi rahasia</strong> memakai kriptografi asimetris (misalnya ECDHE).' },
    { id: 'tunnel', label: '4. Enkripsi Data', title: 'Tahap 4: Komunikasi Terenkripsi Simetris', text: 'Seluruh permintaan HTTP (header, cookie, form login, dan respons HTML/JSON) dienkripsi memakai kunci sesi simetris (seperti AES-GCM) yang jauh lebih cepat daripada asimetris.' }
  ]
});

const cookieSessionFlow = diagram({
  label: 'Diagram Interaktif • Cookie & Session',
  title: 'Cara Server Mengingat Login pada HTTP yang Stateless',
  desc: 'Klik setiap bagian untuk melihat pembagian tugas antara Cookie di browser dan data Session di server.',
  maxw: 760,
  minw: 500,
  svg: svg(760, 336,
    box(25, 20, 170, 56, 'Browser|Penyimpanan Cookie', 'indigo', 'browser', { size: 12 }) +
    box(565, 20, 170, 56, 'Server PHP / Web|Memori / DB Session', 'emerald', 'server', { size: 12 }) +
    path('M 110 76 L 110 318', { dash: '6 5', color: '#94a3b8', noArrow: true }) +
    path('M 650 76 L 650 242', { dash: '6 5', color: '#94a3b8', noArrow: true }) +
    arrow(115, 114, 645, 114, { color: '#4f46e5' }) +
    box(235, 94, 290, 40, '1. POST /login (nim & sandi)', 'indigo', 'login', { size: 11, r: 8 }) +
    arrow(645, 174, 115, 174, { color: '#d97706' }) +
    box(210, 152, 340, 44, '2. Set-Cookie: PHPSESSID=9a7f...;|HttpOnly; Secure; SameSite=Lax', 'amber', 'setcookie', { size: 11, r: 8 }) +
    arrow(115, 280, 550, 280, { color: '#0284c7' }) +
    box(170, 258, 320, 44, '3. GET /krs + Cookie: PHPSESSID=9a7f...|Browser kirim otomatis tiap request', 'sky', 'sendcookie', { size: 11, r: 8 }) +
    box(555, 242, 185, 76, 'Session Store|9a7f... =>|{ nim: 2601011,|  role: mhs }', 'emerald', 'store', { size: 11 })
  ),
  parts: [
    { id: 'browser', label: 'Browser', title: 'Browser Menyimpan Cookie', text: 'Browser hanya menyimpan <strong>ID sesi acak</strong> (bukan kata sandi dan bukan seluruh data sensitif pengguna), lalu otomatis menyertakannya pada permintaan ke domain yang sama.' },
    { id: 'server', label: 'Server', title: 'Server Memverifikasi Identitas', text: 'Server mencocokkan kata sandi terhadap hash di database (<code>password_verify</code>). Jika cocok, server membuat ID sesi acak baru yang sulit ditebak.' },
    { id: 'login', label: '1. Login POST', title: 'Tahap 1: Kirim Kredensial via HTTPS POST', text: 'Pengguna mengirim NIM dan sandi melalui <code>POST</code> di atas <code>HTTPS</code>. Server tidak menyimpan sandi asli di cookie.' },
    { id: 'setcookie', label: '2. Set-Cookie', title: 'Tahap 2: Header Set-Cookie Aman', text: 'Server mengirim ID sesi dengan tiga pelindung utama: <code>HttpOnly</code> (tidak bisa dibaca JavaScript), <code>Secure</code> (hanya lewat HTTPS), dan <code>SameSite=Lax</code> (menahan CSRF lintas situs).' },
    { id: 'sendcookie', label: '3. Request Berikutnya', title: 'Tahap 3: Browser Mengirim Cookie Otomatis', text: 'Saat pengguna membuka <code>/krs</code> atau <code>/nilai</code>, browser otomatis menempelkan header <code>Cookie: PHPSESSID=9a7f...</code> sehingga server tahu siapa yang meminta.' },
    { id: 'store', label: 'Session Store', title: 'Penyimpanan Data Sesi di Server', text: 'Data sebenarnya (<code>nim</code>, <code>role</code>, waktu kedaluwarsa) disimpan di server. Karena pengguna hanya memegang ID acak, ia tidak bisa memalsukan <code>role: admin</code> dari browser.' }
  ]
});

const corsFlow = diagram({
  label: 'Diagram Interaktif • SOP & CORS',
  title: 'Alur Pemeriksaan Cross-Origin (Preflight OPTIONS)',
  desc: 'Klik setiap bagian untuk melihat mengapa browser mengirim preflight OPTIONS sebelum mengizinkan fetch() lintas origin.',
  maxw: 760,
  minw: 500,
  svg: svg(760, 336,
    box(20, 20, 185, 56, 'Frontend (Origin A)|https://app.kampus.ac.id', 'indigo', 'originA', { size: 11 }) +
    box(555, 20, 185, 56, 'API Server (Origin B)|https://api.kampus.ac.id', 'emerald', 'originB', { size: 11 }) +
    path('M 112 76 L 112 268', { dash: '6 5', color: '#94a3b8', noArrow: true }) +
    path('M 648 76 L 648 268', { dash: '6 5', color: '#94a3b8', noArrow: true }) +
    arrow(118, 114, 642, 114, { color: '#d97706' }) +
    box(225, 92, 310, 44, '1. Preflight: OPTIONS /krs|Origin: https://app.kampus.ac.id', 'amber', 'preflight', { size: 11, r: 8 }) +
    arrow(642, 174, 118, 174, { color: '#059669' }) +
    box(205, 152, 350, 44, '2. Access-Control-Allow-Origin:|https://app.kampus.ac.id + Allow-Methods', 'emerald', 'allow', { size: 11, r: 8 }) +
    arrow(118, 234, 642, 234, { color: '#0284c7' }) +
    box(225, 212, 310, 44, '3. Request Utama: POST /krs (JSON)|Lolos jika header izin cocok', 'sky', 'actual', { size: 11, r: 8 }) +
    box(130, 286, 500, 34, 'Jika header izin tidak ada/tidak cocok: Browser memblokir respons di Console', 'rose', 'block', { size: 11, r: 8 })
  ),
  parts: [
    { id: 'originA', label: 'Origin A', title: 'Origin A (Situs yang Dibuka Pengguna)', text: 'Origin ditentukan oleh tiga unsur sekaligus: <strong>skema</strong> (<code>https</code>) + <strong>host</strong> (<code>app.kampus.ac.id</code>) + <strong>port</strong> (<code>443</code>). Beda satu saja berarti lintas origin.' },
    { id: 'originB', label: 'Origin B', title: 'Origin B (Server API Tujuan)', text: 'Subdomain <code>api.kampus.ac.id</code> berbeda host dari <code>app.kampus.ac.id</code>, sehingga secara default dibatasi oleh <em>Same-Origin Policy</em> sampai server menyatakan izin lewat header CORS.' },
    { id: 'preflight', label: '1. Preflight', title: 'Tahap 1: Preflight OPTIONS', text: 'Untuk permintaan non-sederhana (misalnya <code>Content-Type: application/json</code>, header <code>Authorization</code>, atau method <code>PUT</code>/<code>DELETE</code>), browser otomatis bertanya dulu dengan <code>OPTIONS</code>.' },
    { id: 'allow', label: '2. Header Izin', title: 'Tahap 2: Respons Izin dari Server API', text: 'Server menentukan siapa yang boleh mengakses lewat <code>Access-Control-Allow-Origin</code>, method apa yang boleh (<code>Allow-Methods</code>), dan header apa yang boleh dikirim (<code>Allow-Headers</code>).' },
    { id: 'actual', label: '3. Request Utama', title: 'Tahap 3: Permintaan Utama Dikirim', text: 'Hanya setelah preflight disetujui, browser mengirim permintaan utama (<code>POST /krs</code>) dan menyerahkan isi responsnya ke kode JavaScript <code>fetch()</code>.' },
    { id: 'block', label: 'Blokir Browser', title: 'Yang Memblokir Adalah Browser', text: 'Error CORS adalah perlindungan browser terhadap pengguna. Alat seperti <code>curl</code> atau Postman tidak menerapkan SOP/CORS, sehingga endpoint API yang sensitif tetap wajib punya autentikasi di server.' }
  ]
});

const owaspMap = diagram({
  label: 'Diagram Interaktif • OWASP Dasar',
  title: 'Empat Celah Keamanan Web Paling Umum dan Pertahanannya',
  desc: 'Klik setiap celah untuk melihat mekanisme serangan dan pertahanan utamanya di sisi kode.',
  maxw: 760,
  minw: 540,
  svg: svg(760, 330,
    box(250, 14, 260, 52, 'Input / Permintaan Pengguna|(Form, URL, Cookie, Header)', 'slate', 'input', { size: 12 }) +
    arrow(310, 66, 105, 118) +
    arrow(355, 66, 285, 118) +
    arrow(405, 66, 470, 118) +
    arrow(450, 66, 655, 118) +
    box(20, 120, 170, 74, 'SQL Injection|Manipulasi query|database via string', 'rose', 'sqli', { size: 11 }) +
    box(203, 120, 170, 74, 'XSS|Sisipan skrip JS|di halaman korban', 'amber', 'xss', { size: 11 }) +
    box(386, 120, 170, 74, 'CSRF|Paksa aksi lewat|cookie sesi aktif', 'violet', 'csrf', { size: 11 }) +
    box(569, 120, 170, 74, 'Broken Access|Ubah ID (?id=103)|intip data lain', 'sky', 'idor', { size: 11 }) +
    arrow(105, 194, 105, 232, { color: '#059669' }) +
    arrow(288, 194, 288, 232, { color: '#059669' }) +
    arrow(471, 194, 471, 232, { color: '#059669' }) +
    arrow(654, 194, 654, 232, { color: '#059669' }) +
    box(20, 234, 170, 76, 'Pertahanan:|Prepared Statement|(Placeholder ?)', 'emerald', 'def_sqli', { size: 11 }) +
    box(203, 234, 170, 76, 'Pertahanan:|Output Escaping|htmlspecialchars()', 'emerald', 'def_xss', { size: 11 }) +
    box(386, 234, 170, 76, 'Pertahanan:|CSRF Token +|SameSite Cookie', 'emerald', 'def_csrf', { size: 11 }) +
    box(569, 234, 170, 76, 'Pertahanan:|Cek Otorisasi|& Pemilik di Server', 'emerald', 'def_idor', { size: 11 })
  ),
  parts: [
    { id: 'input', label: 'Input Pengguna', title: 'Prinsip Dasar: Jangan Percaya Input Klien', text: 'Semua data dari browser (form, query URL, cookie, header, JSON) bisa diubah penyerang lewat DevTools atau <code>curl</code>. Validasi dan pengamanan wajib ditegakkan di sisi server.' },
    { id: 'sqli', label: 'SQL Injection', title: 'SQL Injection (SQLi)', text: 'Terjadi saat input pengguna langsung digabungkan ke string SQL, misalnya <code>WHERE nim = \'$nim\'</code>. Penyerang memasukkan <code>\' OR \'1\'=\'1</code> sehingga logika query berubah.' },
    { id: 'xss', label: 'XSS', title: 'Cross-Site Scripting (XSS)', text: 'Terjadi saat input berisi HTML/JavaScript (misalnya <code>&lt;script&gt;...&lt;/script&gt;</code>) dicetak mentah ke halaman. Skrip itu berjalan di browser korban dan bisa mencuri data atau mengubah tampilan.' },
    { id: 'csrf', label: 'CSRF', title: 'Cross-Site Request Forgery (CSRF)', text: 'Situs jahat memicu browser korban mengirim permintaan (seperti ubah sandi atau transfer) ke situs tempat korban sedang login, memanfaatkan cookie sesi yang ikut terkirim otomatis.' },
    { id: 'idor', label: 'Broken Access', title: 'Broken Access Control (IDOR)', text: 'Aplikasi mengecek apakah pengguna sudah login, tetapi lupa mengecek apakah data yang diminta (misalnya <code>krs.php?id=103</code>) benar-benar milik pengguna tersebut atau bukan.' },
    { id: 'def_sqli', label: 'Prepared Statement', title: 'Pencegahan SQLi: Prepared Statement', text: 'Pisahkan kerangka SQL dari datanya dengan parameter terikat (<code>prepare</code> + <code>bind_param</code> di PHP/MySQLi atau PDO). Input selalu diperlakukan sebagai nilai data, bukan perintah SQL.' },
    { id: 'def_xss', label: 'Output Escaping', title: 'Pencegahan XSS: Output Escaping & CSP', text: 'Encode karakter khusus HTML dengan <code>htmlspecialchars($teks, ENT_QUOTES, \'UTF-8\')</code> saat mencetak ke HTML, gunakan <code>textContent</code> di JS, dan tambahkan header <code>Content-Security-Policy</code>.' },
    { id: 'def_csrf', label: 'CSRF Token', title: 'Pencegahan CSRF: Token Anti-CSRF & SameSite', text: 'Sertakan token acak unik per sesi di form tersembunyi yang diverifikasi server saat <code>POST</code>, ditambah atribut <code>SameSite=Lax</code> atau <code>Strict</code> pada cookie sesi.' },
    { id: 'def_idor', label: 'Cek Otorisasi', title: 'Pencegahan Broken Access: Cek Hak Akses di Server', text: 'Di setiap endpoint, ambil ID pengguna dari sesi server (bukan dari input form), lalu pastikan kueri memfilter <code>WHERE id = ? AND user_id = ?</code> atau mengecek peran (role) secara tegas.' }
  ]
});

module.exports = { dnsFlow, tlsHandshake, cookieSessionFlow, corsFlow, owaspMap };
