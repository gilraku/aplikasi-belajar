// Isi UAS (P16) Pemrograman Web Dinamis. Keluaran PHP dicek dengan PHP 8.3 CLI (fungsi validasinya sama dengan TAMBAH di bawah).
const { A, tip, tbl, brs, rv, ex, det, K, Q } = require("./uas_util.js");
const { diagram, svg, box, arrow, text } = require("./svg.js");
const SEED = require("./data_pwd_p13.js").simulator.find(b => b.type === "sql-lab").seed;

const inti = {
  9: { label: "Validasi JavaScript", inti: "Event <code>submit</code> ditahan dengan <code>preventDefault()</code>, setiap kolom dicek, pesan error ditulis di bawah kolomnya.", awas: "Dipasang pada form (<code>submit</code>), bukan pada tombol (<code>click</code>)." },
  10: { label: "Dasar PHP dan XAMPP", inti: "PHP dijalankan Apache di server, browser hanya menerima HTML. File disimpan di <code>htdocs</code> dan dibuka lewat <code>http://localhost</code>.", awas: "Kutip ganda membaca variabel, kutip tunggal tidak. Penyambung teks memakai titik, bukan plus." },
  11: { label: "Form GET dan POST", inti: "Data form dibaca dari <code>$_GET</code> atau <code>$_POST</code>, dibersihkan, divalidasi lagi, baru diproses.", awas: "<code>isset</code> = kolomnya terkirim, <code>empty</code> = isinya kosong." },
  12: { label: "MySQL dan koneksi", inti: "<code>mysqli_connect(host, user, password, database)</code> disimpan di <code>config.php</code>, lalu dipanggil dengan <code>include</code>.", awas: "Kata sandi root: XAMPP kosong, MAMP <code>root</code>." },
  13: { label: "CRUD", inti: "INSERT, SELECT, UPDATE, DELETE dijalankan dengan <code>mysqli_query()</code>, hasil SELECT dibaca per baris dengan <code>mysqli_fetch_assoc()</code>.", awas: "<code>htmlspecialchars()</code> mencegah XSS, prepared statement mencegah SQL Injection." }
};

// ---------- Diagram perjalanan data ----------
const TAHAP = [
  ["form", "Form HTML", "amber", "Browser", "Setiap kolom wajib punya atribut <code>name</code>. Nama itulah yang menjadi kunci <code>$_POST[\"nim\"]</code>. Kolom tanpa <code>name</code> tidak ikut terkirim."],
  ["js", "Cek JavaScript", "amber", "Browser", "Umpan balik cepat tanpa memuat ulang halaman. Bisa dilewati, misalnya dengan mematikan JavaScript, jadi tidak boleh menjadi satu-satunya pemeriksaan."],
  ["post", "Request POST", "slate", "Jaringan", "Data dikirim di body, bukan di URL. Dengan GET, data yang sama menempel di alamat sebagai <code>?nim=…&amp;nama=…</code>."],
  ["php", "Validasi PHP", "indigo", "Server", "Pemeriksa terakhir: <code>isset</code>, <code>empty</code>, pola NIM, <code>filter_var</code> untuk email. Kalau gagal, tulis pesan dan jangan lanjut ke database."],
  ["stmt", "Prepared statement", "indigo", "Server", "Perintah SQL dan nilainya dikirim terpisah, jadi isian pengguna tidak pernah dibaca sebagai perintah."],
  ["db", "MySQL", "emerald", "Server", "Menyimpan baris dan memberi <code>id</code> otomatis. Salah kata sandi atau nama database ketahuan di tahap ini."],
  ["tabel", "Tabel HTML", "rose", "Server → browser", "SELECT, lalu <code>while</code> + <code>mysqli_fetch_assoc()</code>. Setiap nilai dilewatkan <code>htmlspecialchars()</code> sebelum dicetak."]
];
const jalur = diagram({
  label: "Diagram Interaktif", title: "Perjalanan Satu Data: dari Form sampai Tampil di Tabel", desc: "Lima pertemuan sebenarnya membahas satu alur. Klik setiap tahap untuk melihat tugasnya.", minw: 620,
  svg: svg(720, 250,
    TAHAP.map(([id, n, t, di], i) => { const b = i < 4 ? [6 + i * 180, 34] : [546 - (i - 4) * 180, 158]; return box(b[0], b[1], 160, 58, `${i + 1}. ${n}`, t, id, { size: 13 }) + text(b[0] + 80, b[1] - 14, di, { size: 11.5, color: "#475569" }); }).join("") +
    [0, 1, 2].map(i => arrow(168 + i * 180, 63, 183 + i * 180, 63)).join("") + arrow(626, 94, 626, 132) + [0, 1].map(i => arrow(544 - i * 180, 187, 529 - i * 180, 187)).join("") +
    text(92, 187, "Browser menerima|HTML jadi", { size: 12, color: "#881337" }) + arrow(184, 187, 156, 187)),
  parts: TAHAP.map(([id, n, , di, t], i) => ({ id, label: `${i + 1}. ${n}`, title: `${n} (${di})`, text: t }))
});

// ---------- Satu file yang memuat P11, P12, dan P13 ----------
const TAMBAH = {
  type: "kode-jelas", label: "Kode Berpenjelas", title: "tambah.php: Form, Validasi, dan Database dalam Satu File",
  desc: "Klik satu baris untuk melihat tugasnya dan apa yang terjadi kalau baris itu hilang. Kolom jurusan disederhanakan menjadi nilai tetap.",
  file: "tambah.php", lang: "php",
  kode: [
    "include 'config.php';",
    "if ($_SERVER[\"REQUEST_METHOD\"] == \"POST\") {",
    "  $nim = isset($_POST[\"nim\"]) ? trim($_POST[\"nim\"]) : \"\";",
    "  $nama = isset($_POST[\"nama\"]) ? trim($_POST[\"nama\"]) : \"\";",
    "  $email = isset($_POST[\"email\"]) ? trim($_POST[\"email\"]) : \"\";",
    "  if (empty($nim) || empty($nama) || empty($email)) {\n    $pesan = \"Harap isi semua field!\";",
    "  } elseif (!preg_match('/^\\d{10}$/', $nim)) {\n    $pesan = \"NIM harus 10 digit angka!\";",
    "  } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {\n    $pesan = \"Format email tidak valid!\";",
    "  } else {\n    $stmt = mysqli_prepare($conn, \"INSERT INTO mahasiswa\n      (nim, nama, jurusan, email)\n      VALUES (?, ?, 'Sistem Informasi', ?)\");",
    "    mysqli_stmt_bind_param($stmt, \"sss\", $nim, $nama, $email);",
    "    mysqli_stmt_execute($stmt);\n    $pesan = \"Data berhasil ditambahkan!\";",
    "  }\n}",
    "echo htmlspecialchars($pesan);"
  ],
  inti: { judul: "Urutannya selalu sama", html: "Sambungkan, ambil, validasi, simpan, tampilkan pesan. Kalau validasi gagal, bagian database tidak pernah disentuh." },
  catatan: [
    { at: [0], judul: "Sambungan dari P12", arti: "Menjalankan <code>config.php</code> yang membuat <code>$conn</code>.", efek: { note: "Tanpa baris ini <code>$conn</code> tidak dikenal, dan <code>mysqli_prepare</code> gagal." } },
    { at: [1], judul: "Form sudah dikirim?", arti: "Halaman yang dibuka biasa adalah request GET, jadi seluruh blok ini dilewati.", efek: { note: "Tanpa pemeriksaan ini, pesan “Harap isi semua field!” muncul begitu halaman dibuka." } },
    { at: [2, 3, 4], judul: "Ambil dengan aman", arti: "<code>isset</code> memastikan kolomnya ada, <code>trim</code> membuang spasi di awal dan akhir.", efek: { note: "Isian berupa tiga spasi menjadi teks kosong, sehingga ikut ditolak oleh <code>empty</code>." } },
    { at: [5], judul: "Validasi 1: wajib diisi", arti: "Diperiksa paling awal supaya pesannya jelas.", efek: { note: "Tanda <code>||</code> berarti cukup satu kolom kosong untuk ditolak." } },
    { at: [6], judul: "Validasi 2: pola NIM", arti: "➕ <code>preg_match</code> memakai regex seperti <code>test()</code> di JavaScript. Modul memakai <code>is_numeric</code> dan <code>strlen</code>.", efek: { note: "<code>1e12345678</code> panjangnya 10 dan lolos <code>is_numeric</code>, tetapi ditolak pola ini." } },
    { at: [7], judul: "Validasi 3: format email", arti: "Hasil <code>filter_var</code> adalah emailnya, atau <code>false</code> kalau formatnya salah.", efek: { note: "<code>eka@kampus</code> ditolak karena domainnya tidak bertitik." } },
    { at: [8], judul: "SQL dengan tanda tanya", arti: "Tanda <code>?</code> adalah tempat nilai. Perintahnya dikirim lebih dulu tanpa isian pengguna.", efek: { note: "Tanda <code>?</code> tidak diberi kutip, meskipun kolomnya teks." } },
    { at: [9], judul: "Pasangkan nilainya", arti: "<code>\"sss\"</code> berarti tiga nilai bertipe string, urutannya mengikuti tanda <code>?</code>. Untuk bilangan bulat pakai <code>i</code>.", efek: { note: "Jumlah huruf harus sama dengan jumlah tanda <code>?</code>." } },
    { at: [10], judul: "Jalankan", arti: "Baru di sini baris tersimpan. <code>id</code> terisi sendiri karena AUTO_INCREMENT.", efek: { note: "Lupa <code>execute</code>: tidak ada galat, tetapi datanya tidak masuk." } },
    { at: [11], judul: "Penutup blok", arti: "Menutup <code>else</code>, lalu <code>if</code> paling luar." },
    { at: [12], judul: "Tampilkan pesan", arti: "Apa pun yang dicetak ke halaman dilewatkan <code>htmlspecialchars</code>.", efek: { note: "Kebiasaan ini penting saat yang dicetak berasal dari pengguna, misalnya nama di tabel." } }
  ]
};

// ---------- Tebak: empat lapisan pengaman ----------
const tebakLapisan = {
  type: "tebak", label: "Tebak Dulu", title: "Lapisan Mana yang Menahan Skrip Ini?",
  desc: "Seseorang mendaftar dengan nama <code>&lt;script&gt;alert(1)&lt;/script&gt;</code>. NIM dan emailnya benar.",
  q: "Lapisan mana yang membuat skripnya tidak berjalan di browser orang lain?",
  opts: ["Cek panjang nama di JavaScript", "Prepared statement", "htmlspecialchars() saat menampilkan"], ans: 2,
  kandidat: ["Validasi JavaScript", "Validasi PHP (tidak kosong)", "Prepared statement", "htmlspecialchars() saat menampilkan"],
  langkah: [
    { say: "Nama itu lebih dari tiga karakter, jadi validasi JavaScript meloloskannya.", on: [0], off: [0] },
    { say: "Di server, kolom nama tidak kosong. Validasi PHP juga meloloskannya.", on: [1], off: [1] },
    { say: "Prepared statement menyimpan teks itu dengan aman, persis seperti yang diketik. Perintah SQL-nya tidak rusak, tetapi skripnya sekarang ada di database.", on: [2], off: [2], kartu: ["Tersimpan di kolom nama", "<script>alert(1)</script>"] },
    { say: "Saat daftar mahasiswa ditampilkan, <code>htmlspecialchars()</code> mengubah tanda kurung sudutnya. Browser menampilkannya sebagai teks biasa.", ok: [3], kartu: ["Yang dikirim ke browser", "&lt;script&gt;alert(1)&lt;/script&gt;"] }
  ],
  why: "Dua ancaman, dua penangkal. <strong>SQL Injection</strong> menyerang perintah database, ditahan prepared statement. <strong>XSS</strong> menyerang halaman yang dibaca orang lain, ditahan <code>htmlspecialchars()</code>. Yang satu tidak menggantikan yang lain."
};

const materi = [
  jalur,
  A("Satu Aplikasi, Dua Tempat Kode Berjalan", `<p>Pertanyaan yang paling sering menyelesaikan soal PWD adalah: <strong>kode ini berjalan di mana?</strong></p>
<ul>
<li><strong>Di browser:</strong> HTML, CSS, JavaScript. Bisa dilihat dan diubah pengguna.</li>
<li><strong>Di server:</strong> PHP dan MySQL. Pengguna hanya menerima hasilnya.</li>
</ul>
<p>Akibatnya, <code>confirm()</code> dan <code>preventDefault()</code> hanya bisa ditulis di JavaScript, sedangkan <code>$_POST</code>, <code>include</code>, dan kata sandi database hanya ada di PHP. Validasi ditulis di dua tempat dengan alasan berbeda: di browser supaya cepat, di server supaya aman.</p>`, "Dasar Semua Soal"),
  tbl("Browser atau Server", "Padanan Pekerjaan yang Sama", ["Pekerjaan", "JavaScript (browser)", "PHP (server)"], [
    ["Membaca isian", "`document.getElementById(\"nim\").value`", "`$_POST[\"nim\"]`"],
    ["Cek kosong", "`if (!nim.value.trim())`", "`if (empty($nim))`"],
    ["Cek 10 digit", "`/^\\d{10}$/.test(nim)`", "`preg_match('/^\\d{10}$/', $nim)` ➕"],
    ["Cek email", "`emailPattern.test(email)`", "`filter_var($email, FILTER_VALIDATE_EMAIL)`"],
    ["Menampilkan pesan", "`span.textContent = \"…\"`", "`echo \"…\";`"],
    ["Menyambung teks", "`\"Halo \" + nama`", "`\"Halo \" . $nama`"],
    ["Menampilkan isian dengan aman", "`textContent`", "`htmlspecialchars()`"]
  ], [brs("Pembaca isian", 0, "id dan name tidak sama", "JavaScript mengambil elemen lewat <code>id</code>, PHP mengambil data lewat <code>name</code>. Kolom yang hanya punya <code>id</code> bisa dibaca JavaScript, tetapi tidak terkirim ke PHP."), brs("Sambung teks", 5, "Plus dan titik", "Di PHP, <code>+</code> hanya untuk angka. <code>\"Nama: \" + $nama</code> menimbulkan TypeError.")]),
  TAMBAH,
  A("Alur Edit: Satu id Dibawa Tiga Kali", `<p>Update adalah operasi CRUD yang paling panjang karena butuh dua request:</p>
<ol>
<li>Link <strong>Edit</strong> membuka <code>?edit=3</code>. PHP membaca <code>$_GET["edit"]</code>, menjalankan SELECT, dan mengisi form dengan data lama.</li>
<li>Form menyimpan id di <code>type="hidden"</code>, karena pengguna tidak boleh mengetiknya sendiri.</li>
<li>Tombol <strong>Perbarui</strong> mengirim POST. PHP membaca <code>$_POST["id"]</code> dan menjalankan UPDATE … WHERE id = 3.</li>
</ol>
<p>Kalau kolom hidden lupa dipasang, WHERE tidak punya nilai, dan tidak ada baris yang diperbarui. Alurnya bisa dijalankan langkah demi langkah di tab Simulator.</p>`, "Yang Sering Ditanya"),
  tebakLapisan,
  tbl("Gejala dan Penyebab", "Kalau Hasilnya Tidak Sesuai", ["Yang terlihat", "Penyebab yang paling mungkin", "Perbaikan"], [
    ["Kode PHP tampil mentah", "File dibuka lewat file:/// atau Apache belum jalan", "Buka http://localhost/…"],
    ["404 Not Found", "Kata htdocs ikut ditulis di alamat, atau nama folder salah", "localhost/nama_folder/file.php"],
    ["Undefined array key \"nim\"", "Atribut name tidak ada, atau halaman dibuka tanpa mengirim form", "Beri name, cek dengan isset"],
    ["Access denied for user 'root'", "Kata sandi tidak cocok", "XAMPP kosong, MAMP root"],
    ["Unknown database", "Nama database salah atau belum dibuat", "Cek di phpMyAdmin"],
    ["Pesan error muncul sekejap lalu hilang", "preventDefault() lupa ditulis", "Panggil di baris pertama handler submit"],
    ["Semua data ikut berubah", "UPDATE tanpa WHERE", "Tambahkan WHERE id = …"],
    ["Hanya data terakhir yang ada di data.txt", "FILE_APPEND lupa ditulis", "file_put_contents(…, FILE_APPEND)"]
  ]),
  tip("Koreksi yang perlu diingat untuk ujian", "<p>Praktik terbaik di modul P13 menyebut <code>htmlspecialchars()</code> untuk mencegah SQL Injection. Fungsi itu sebenarnya mencegah <strong>XSS</strong>. Untuk SQL Injection, jawabannya <strong>prepared statement</strong>, yang juga disebut di modul yang sama.</p>", "warn"),
  rv("Cek Pemahaman", "Jawab Dulu, Baru Buka", [
    ["Validasi JavaScript sudah lengkap. Kenapa PHP harus memeriksa lagi?", "Validasi browser bisa dilewati", "JavaScript bisa dimatikan, atau data dikirim langsung ke alamat PHP."],
    ["`isset($_POST[\"nama\"])` true, `empty($_POST[\"nama\"])` juga true. Mungkin?", "Mungkin", "Kolomnya terkirim, tetapi isinya kosong."],
    ["Link Hapus memakai `$_GET` atau `$_POST`?", "$_GET", "Mengklik link selalu mengirim request GET, dan id-nya ada di query string."],
    ["Kenapa `mysqli_fetch_assoc()` ditaruh di dalam while?", "Satu panggilan mengambil satu baris", "Saat baris habis hasilnya null, sehingga perulangan berhenti."],
    ["Kenapa id tidak ditulis di INSERT?", "AUTO_INCREMENT", "MySQL mengisi nomor berikutnya sendiri."],
    ["Dua cara mengamankan `?delete=3`?", "(int) dan prepared statement", "<code>(int) \"3 OR 1=1\"</code> menjadi 3."]
  ])
];

const cheatsheet = [
  tbl("Lembar Utama", "Kerangka Lima Langkah di PHP", ["Langkah", "Kode", "Pertemuan"], [
    ["1. Sambungkan", "`include 'config.php';`", "P12"],
    ["2. Pastikan form dikirim", "`if ($_SERVER[\"REQUEST_METHOD\"] == \"POST\")`", "P11"],
    ["3. Ambil dan validasi", "`isset` → `trim` → `empty` → `filter_var`", "P11"],
    ["4. Jalankan query", "`mysqli_prepare` → `bind_param` → `execute`", "P13"],
    ["5. Tampilkan", "`while ($row = mysqli_fetch_assoc($result))` + `htmlspecialchars`", "P13"]
  ]),
  tbl("Fungsi Wajib Hafal", "Nama Fungsi dan Gunanya", ["Fungsi", "Guna", "Nilai baliknya"], [
    ["`event.preventDefault()`", "Menahan pengiriman form", "-"],
    ["`isset($x)`", "Ada dan bukan null?", "true / false"],
    ["`empty($x)`", "Kosong? (\"\" dan \"0\" dianggap kosong)", "true / false"],
    ["`htmlspecialchars($x)`", "Karakter HTML menjadi teks", "Teks yang aman ditampilkan"],
    ["`filter_var($x, FILTER_VALIDATE_EMAIL)`", "Cek format email", "Emailnya, atau false"],
    ["`mysqli_connect(…)`", "Menyambung ke MySQL", "Koneksi, atau gagal"],
    ["`mysqli_query($conn, $sql)`", "Menjalankan SQL", "Hasil untuk SELECT, true untuk yang lain, false kalau gagal"],
    ["`mysqli_fetch_assoc($result)`", "Mengambil satu baris", "Array, lalu null kalau habis"],
    ["`mysqli_num_rows($result)`", "Menghitung baris hasil SELECT", "Bilangan"]
  ]),
  tbl("Pasangan yang Mirip", "Bedanya dalam Satu Baris", ["Ini", "Itu", "Pembeda"], [
    ["onclick", "addEventListener", "Satu fungsi saja, atau bisa beberapa"],
    ["GET", "POST", "Data di URL, atau di body"],
    ["isset", "empty", "Ada, atau kosong"],
    ["\"$nama\"", "'$nama'", "Variabel dibaca, atau ditulis apa adanya"],
    ["`==`", "`===`", "Nilai sama, atau nilai dan tipe sama"],
    ["XSS", "SQL Injection", "Menyerang halaman, atau menyerang query"],
    ["id di HTML", "name di HTML", "Untuk JavaScript/CSS, atau untuk $_POST"],
    ["include 'config.php'", "mysqli_connect", "Memanggil file, atau membuat sambungan"]
  ]),
  tbl("CRUD Cepat", "Operasi, SQL, dan Pemicunya", ["Operasi", "SQL", "Pemicu di halaman"], [
    ["Create", "INSERT INTO … VALUES …", "Form POST"],
    ["Read", "SELECT … FROM …", "Halaman dibuka"],
    ["Update", "UPDATE … SET … WHERE id", "Link ?edit= lalu form POST"],
    ["Delete", "DELETE FROM … WHERE id", "Link ?delete= + confirm()"]
  ]),
  tip("Angka dan alamat bawaan", "<p>Apache 80, MySQL 3306. Folder proyek <code>htdocs</code>. phpMyAdmin di <code>http://localhost/phpmyadmin</code>. XAMPP: user root, kata sandi kosong.</p>")
];

const LAPIS = ["JavaScript", "PHP", "Lolos, tersimpan"];
const simulator = [
  {
    type: "penelusur", label: "Penelusur • Update", title: "Klik Edit sampai Data Berubah",
    desc: "Operasi yang paling panjang di CRUD. Perhatikan ke mana id 3 dibawa di setiap langkah.",
    nodes: [{ t: "Browser", s: "crud-mahasiswa.php" }, { t: "PHP + MySQL", s: "db_mahasiswa" }],
    steps: [
      { on: 0, label: "Link Edit", msg: "<a href='?edit=3'>Edit</a>", hl: [0], say: "Setiap baris tabel punya link dengan id-nya sendiri." },
      { dot: "req", label: "Request 1: GET", msg: "GET /crud-mahasiswa/crud-mahasiswa.php?edit=3", hl: [0], say: "Mengklik link mengirim GET, jadi id-nya ada di alamat." },
      { on: 1, label: "PHP mengambil data lama", msg: "$_GET[\"edit\"]  →  \"3\"\nSELECT * FROM mahasiswa WHERE id = 3\n→ Citra | citra@example.com", hl: [0, 1], say: "Ini operasi <strong>Read</strong>, belum Update." },
      { dot: "res", label: "Response: form terisi", msg: "<input type=\"hidden\" name=\"id\" value=\"3\">\n<input name=\"nama\" value=\"Citra\">\n<input name=\"email\" value=\"citra@example.com\">", hl: [0], say: "id disimpan di kolom hidden supaya ikut terkirim lagi." },
      { on: 0, label: "Pengguna mengubah email", msg: "email: citra@kampus.ac.id\n[Perbarui]  ← name=\"update\"", hl: [0], say: "Data di database belum berubah sampai tombol ditekan." },
      { dot: "req", label: "Request 2: POST", msg: "POST /crud-mahasiswa/crud-mahasiswa.php\n\nid=3&nama=Citra&email=citra%40kampus.ac.id&update=", hl: [2], say: "Sekarang id dibaca dari <code>$_POST[\"id\"]</code>, bukan dari alamat." },
      { on: 1, label: "PHP memvalidasi, lalu UPDATE", msg: "empty(...)       ✔ terisi semua\nfilter_var(...)  ✔ email valid\nUPDATE mahasiswa SET … WHERE id = 3", hl: [2], say: "Tanpa WHERE, email keempat mahasiswa ikut berubah." },
      { dot: "res", label: "Response", msg: "Data berhasil diperbarui!\n\n3 | Citra | citra@kampus.ac.id", hl: [0, 2], say: "Halaman menjalankan SELECT lagi, jadi tabel menampilkan data terbaru." }
    ]
  },
  {
    type: "terminal", label: "Permainan 1 • Uji Validasi Server", title: "Kirim Isian Ini ke tambah.php",
    desc: "Datanya dikirim langsung ke PHP tanpa melewati JavaScript. Tebak pesannya dulu sebelum menekan. Keluaran dicek dengan PHP 8.3.",
    shell: "POST", header: "tambah.php",
    scenarios: [
      { label: "1. Semua benar", pill: "Tersimpan", ok: true, cmd: "nim=2401010005  nama=Eka  email=eka@example.com", res: "Data berhasil ditambahkan!", exp: "Ketiga pemeriksaan dilewati, lalu INSERT dijalankan." },
      { label: "2. NIM 5 digit", pill: "Ditolak", ok: false, cmd: "nim=24010  nama=Eka  email=eka@example.com", res: "NIM harus 10 digit angka!", exp: "Tidak kosong, tetapi tidak cocok dengan pola <code>^\\d{10}$</code>." },
      { label: "3. Nama tiga spasi", pill: "Ditolak", ok: false, cmd: "nim=2401010005  nama=\"   \"  email=eka@example.com", res: "Harap isi semua field!", exp: "<code>trim()</code> membuang spasinya, sehingga <code>empty()</code> bernilai true." },
      { label: "4. Email tanpa titik", pill: "Ditolak", ok: false, cmd: "nim=2401010005  nama=Eka  email=eka@kampus", res: "Format email tidak valid!", exp: "<code>filter_var</code> menghasilkan false." },
      { label: "5. Kolom email tidak dikirim", pill: "Ditolak", ok: false, cmd: "nim=2401010005  nama=Eka", res: "Harap isi semua field!", exp: "<code>isset</code> bernilai false, jadi <code>$email</code> diisi teks kosong. Tanpa isset muncul peringatan Undefined array key." },
      { label: "6. Nama berisi tag HTML", pill: "Tersimpan", ok: true, cmd: "nim=2401010005  nama=<b>Eka</b>  email=eka@example.com", res: "Data berhasil ditambahkan!", exp: "Validasi tidak menolaknya. Karena itu nama harus dilewatkan <code>htmlspecialchars()</code> saat ditampilkan." }
    ]
  },
  {
    type: "sql-lab", profile: "pwd-p16", label: "Lab phpMyAdmin • CRUD Lengkap", title: "Query yang Disusun PHP, Jalankan Sendiri",
    desc: "Tabel <code>mahasiswa</code> berisi 4 baris. Kerjakan latihan di bawah lab ini, tekan <strong>Kembalikan data awal</strong> kalau datanya sudah berubah.",
    tip: "Simulasi di browser. Query yang sama bisa ditempel di tab SQL phpMyAdmin.", seed: SEED,
    examples: [
      { label: "Read: tabel daftar", sql: "SELECT nim, nama, jurusan, email FROM mahasiswa ORDER BY nama;" },
      { label: "Create", sql: "INSERT INTO mahasiswa (nim, nama, jurusan, email)\nVALUES ('2401010005', 'Eka', 'Manajemen', 'eka@example.com');\nSELECT * FROM mahasiswa;" },
      { label: "Update id 3", sql: "UPDATE mahasiswa SET email = 'citra@kampus.ac.id' WHERE id = 3;\nSELECT id, nama, email FROM mahasiswa;" },
      { label: "Delete id 4", sql: "DELETE FROM mahasiswa WHERE id = 4;\nSELECT id, nama FROM mahasiswa;" },
      { label: "Hapus lalu tambah: id berapa?", sql: "DELETE FROM mahasiswa WHERE id = 4;\nINSERT INTO mahasiswa (nim, nama, jurusan, email)\nVALUES ('2401010006', 'Fajar', 'Manajemen', 'fajar@example.com');\nSELECT id, nama FROM mahasiswa;" },
      { label: "⚠ WHERE lupa", sql: "UPDATE mahasiswa SET jurusan = 'Manajemen';\nSELECT nama, jurusan FROM mahasiswa;" }
    ]
  },
  det("Bug Hunt • Halaman CRUD", "Lima Baris yang Salah", "Setiap baris diambil dari bagian berbeda aplikasi. Baca kodenya, tentukan salahnya, baru klik.", ["Bagian", "Kode", "Seharusnya"], [
    ["Validasi browser", "`form.addEventListener(\"onsubmit\", cek);`", "Fungsi cek jalan saat form dikirim"],
    ["Ambil data", "`$nama = $_POST[\"nama-lengkap\"];` untuk `<input name=\"nama\">`", "Isi kolom nama terbaca"],
    ["Pesan sapaan", "`echo 'Halo, $nama';`", "Halo, Eka"],
    ["Daftar mahasiswa", "`$row = mysqli_fetch_assoc($result);` sekali, tanpa while", "Semua baris tampil"],
    ["Hapus", "`\"DELETE FROM mahasiswa WHERE id = \" . $_GET[\"delete\"]`", "Hanya id yang dipilih terhapus"]
  ], [
    [0, 1, "`form.addEventListener(\"submit\", cek);`", "Nama event ditulis tanpa <code>on</code>. Yang salah tidak menimbulkan galat, fungsinya hanya tidak pernah dipanggil."],
    [1, 1, "`$nama = $_POST[\"nama\"];`", "Kunci <code>$_POST</code> harus sama persis dengan atribut <code>name</code>."],
    [2, 1, "`echo \"Halo, $nama\";`", "Kutip tunggal menampilkan <code>$nama</code> apa adanya."],
    [3, 1, "`while ($row = mysqli_fetch_assoc($result)) { … }`", "Satu panggilan hanya mengambil satu baris."],
    [4, 1, "`… WHERE id = ?` dengan prepared statement", "Isi <code>$_GET</code> tidak boleh disambung langsung ke SQL. <code>?delete=3 OR 1=1</code> akan menghapus semua baris."]
  ]),
  ex("Permainan 2 • Ditahan di Mana?", "Form Lengkap dengan JavaScript dan PHP", ["Kejadian", "Pemeriksa pertama yang menolaknya"], [
    ["Pengguna biasa mengosongkan nama lalu menekan Tambah", [LAPIS, "JavaScript"], "Form ditahan sebelum terkirim."],
    ["JavaScript dimatikan, email diisi <code>eka@kampus</code>", [LAPIS, "PHP"], "Pemeriksaan browser tidak berjalan, server yang menolak."],
    ["Data dikirim langsung ke alamat PHP dengan NIM 5 digit", [LAPIS, "PHP"], "Permintaannya tidak pernah melewati form."],
    ["Semua kolom benar, nama berisi <code>&lt;b&gt;Eka&lt;/b&gt;</code>", [LAPIS, "Lolos, tersimpan"], "Dijinakkan saat ditampilkan, dengan htmlspecialchars."],
    ["Pengguna biasa mengisi NIM 9 digit", [LAPIS, "JavaScript"], "Pola 10 digit diperiksa di browser lebih dulu."]
  ])
];

const flashcards = [
  K("Alur", "Urutan data dari form sampai database?", "Form HTML → cek JavaScript → request POST → validasi PHP → prepared statement → MySQL."),
  K("Browser/server", "Kode mana yang berjalan di server?", "PHP dan MySQL. HTML, CSS, dan JavaScript berjalan di browser."),
  K("Validasi", "Validasi browser dan server: apa bedanya?", "Browser: umpan balik cepat, bisa dilewati. Server: pemeriksa terakhir yang tidak bisa dilewati pengguna."),
  K("Form", "Atribut mana yang menjadi kunci $_POST?", "<code>name</code>, bukan <code>id</code>."),
  K("Keamanan", "Penangkal XSS dan SQL Injection?", "XSS: htmlspecialchars saat menampilkan. SQL Injection: prepared statement."),
  K("Koneksi", "Kenapa memakai config.php?", "Koneksi cukup ditulis sekali, lalu di-include di semua halaman."),
  K("CRUD", "Dua request pada operasi Update?", "GET ?edit=id untuk memuat data lama, lalu POST dengan id di kolom hidden untuk menyimpan."),
  K("CRUD", "mysqli_fetch_assoc() dan mysqli_num_rows()?", "Yang pertama mengambil satu baris, yang kedua menghitung jumlah baris."),
  K("PHP", "Tiga beda PHP dan JavaScript yang sering keliru?", "Variabel PHP memakai $, penyambung teks titik, dan kodenya berjalan di server."),
  K("Galat", "Undefined array key muncul karena?", "Kolomnya tidak terkirim. Cek atribut name dan pakai isset."),
  K("Galat", "Access denied dan Unknown database?", "Access denied: user atau kata sandi salah. Unknown database: nama database salah atau belum dibuat."),
  K("JavaScript", "Kenapa preventDefault() dipanggil paling awal?", "Supaya form tidak terkirim sebelum semua kolom selesai diperiksa.")
];

const lintas = [
  Q("Form dikirim, tetapi <code>$_POST[\"nim\"]</code> tidak ada padahal kolomnya terlihat di halaman. Yang paling mungkin…", ["Kolom hanya punya id, tidak punya name", "MySQL belum dijalankan", "Kolom memakai placeholder", "Tidak ada preventDefault()"], 0, "Hanya kolom yang punya atribut name yang dikirim."),
  Q("Urutan yang benar di file pemroses form adalah…", ["Ambil data, validasi, jalankan query, tampilkan pesan", "Jalankan query, validasi, ambil data, tampilkan pesan", "Tampilkan pesan, ambil data, query, validasi", "Validasi, query, ambil data, tampilkan pesan"], 0, "Data yang belum lolos validasi tidak boleh sampai ke database."),
  Q("Nama yang berisi tag <code>&lt;b&gt;</code> tersimpan di database lewat prepared statement. Supaya tampil sebagai teks di tabel, dipakai…", ["htmlspecialchars() saat mencetak", "filter_var() saat menyimpan", "mysqli_num_rows()", "event.preventDefault()"], 0, "Prepared statement melindungi query, bukan tampilan HTML."),
  Q("Tombol Hapus berupa link <code>?delete=5</code>. PHP membacanya dengan…", ["$_GET[\"delete\"]", "$_POST[\"delete\"]", "document.getElementById(\"delete\")", "mysqli_fetch_assoc(\"delete\")"], 0, "Query string di URL dibaca dengan $_GET."),
  Q("Pesan error dari JavaScript muncul sekejap, lalu halaman termuat ulang. Yang kurang adalah…", ["event.preventDefault()", "include 'config.php'", "FILE_APPEND", "mysqli_close($conn)"], 0, "Tanpa itu, browser langsung mengirim form dan memuat ulang halaman."),
  Q("Aplikasi yang sama dipindah dari XAMPP ke MAMP, lalu muncul Access denied. Yang diubah adalah…", ["Kata sandi di config.php", "Atribut name pada form", "Nama tabel di setiap query", "Ekstensi file menjadi .html"], 0, "Root di XAMPP tanpa kata sandi, di MAMP kata sandinya root. Karena koneksi ada di satu file, cukup diubah di satu tempat."),
  Q("Halaman daftar hanya menampilkan satu mahasiswa padahal tabelnya berisi empat. Penyebabnya…", ["mysqli_fetch_assoc() dipanggil sekali, tanpa while", "mysqli_query() dipanggil sekali", "SELECT * hanya mengambil satu baris", "Tabel belum punya PRIMARY KEY"], 0, "Query cukup sekali, tetapi barisnya diambil satu per satu."),
  Q("Kolom email diisi <code>eka@kampus</code> dengan JavaScript dimatikan. Yang menolaknya adalah…", ["filter_var() di PHP", "Regex di JavaScript", "NOT NULL di MySQL", "htmlspecialchars()"], 0, "Pemeriksaan browser tidak berjalan, jadi tinggal validasi server."),
  Q("Fungsi kolom <code>type=\"hidden\"</code> pada form edit adalah…", ["Membawa id baris yang sedang diedit ke request POST", "Menyembunyikan data dari MySQL", "Mencegah SQL Injection", "Mengosongkan form setelah dikirim"], 0, "id dipakai di WHERE pada UPDATE. Hidden tidak berarti rahasia, isinya tetap bisa dilihat di kode sumber."),
  Q("Pasangan yang tepat adalah…", ["XSS – htmlspecialchars, SQL Injection – prepared statement", "XSS – prepared statement, SQL Injection – htmlspecialchars", "XSS – isset, SQL Injection – empty", "XSS – POST, SQL Injection – GET"], 0, "XSS menyerang halaman, SQL Injection menyerang query.")
];

module.exports = {
  inti,
  hero: { title: "Dari Form HTML sampai Baris di MySQL", text: "Lima pertemuan yang membentuk <strong>satu alur</strong>: validasi di browser, PHP di server, form, koneksi database, dan CRUD." },
  materi, cheatsheet, simulator, flashcards, lintas,
  ringkasan: `🧭 ALUR: form → cek JS → POST → validasi PHP → prepared statement → MySQL → tabel HTML
🖥️ Browser: HTML, CSS, JS • Server: PHP, MySQL
🏷️ $_POST memakai name, bukan id • isset = ada, empty = kosong
🛡️ XSS → htmlspecialchars • SQL Injection → prepared statement
✏️ Update = GET ?edit=id (muat) + POST id hidden (simpan) • selalu pakai WHERE
🔌 XAMPP: root tanpa sandi, Apache 80, MySQL 3306, folder htdocs`
};
