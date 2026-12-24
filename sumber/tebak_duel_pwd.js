// Isi blok "tebak" dan "duel" Pemrograman Web Dinamis P9–P13. Dipasang di tebak_duel.js; format blok ada di web/src/scripts/duel.js.
const TEBAK = "Tebak Dulu", DUEL = "Duel";

const tebakKutip = {
  type: "tebak", label: TEBAK, title: "Apa yang Ditampilkan echo?",
  desc: "Baris echo ini memakai kutip tunggal dan titik sekaligus.",
  q: "Apa yang tampil di browser?",
  opts: ["Nama: Ahmad, umur: 19", "Nama: Ahmad, umur: $umur", "Nama: $nama, umur: $umur"], ans: 1,
  kode: ["$nama = \"Ahmad\";", "$umur = 19;", "echo 'Nama: ' . $nama . ', umur: $umur';"], keluaran: "Tampil di browser",
  langkah: [
    { say: "Variabel <code>$nama</code> berisi teks Ahmad.", baris: [0] },
    { say: "Variabel <code>$umur</code> berisi angka 19.", baris: [1] },
    { say: "Potongan pertama ada di dalam kutip tunggal, jadi disalin apa adanya.", baris: [2], kartu: ["'Nama: '", "Nama: "] },
    { say: "Setelah titik, <code>$nama</code> berada <strong>di luar</strong> kutip. PHP membaca isi variabelnya.", baris: [2], kartu: ["$nama", "Ahmad"] },
    { say: "<code>$umur</code> berada <strong>di dalam</strong> kutip tunggal. PHP menganggapnya tulisan biasa, bukan variabel.", baris: [2], kartu: ["', umur: $umur'", ", umur: $umur"] },
    { say: "Titik menyambung ketiga potongan menjadi satu teks.", baris: [2], out: "Nama: Ahmad, umur: $umur" }
  ],
  why: "Yang menentukan adalah letak variabelnya. Di luar kutip selalu dibaca, di dalam kutip tunggal tidak pernah. Supaya 19 ikut tampil, tulis <code>\"Nama: $nama, umur: $umur\"</code> dengan kutip ganda, atau keluarkan <code>$umur</code> dari kutip lalu sambung dengan titik."
};
const duelValidasi = {
  type: "duel", label: DUEL, title: "Validasi di Browser vs Validasi di Server",
  desc: "Pengguna mematikan JavaScript, lalu mengirim form dengan email <code>ahmad@kampus</code>. Tiap sisi hanya punya satu jenis validasi.",
  q: "Validasi mana yang tetap menolak email itu?",
  opts: ["Di browser (JavaScript)", "Di server (PHP)", "Dua-duanya"], ans: 1, menang: 1,
  nama: ["Hanya di browser", "Hanya di server"],
  langkah: [
    { a: "Tombol Kirim diklik", kiri: "Kode validasi tidak berjalan karena JavaScript mati.", kanan: "Belum ada pemeriksaan.", nada: ["bad", ""], say: "Validasi P9 menunggu event <code>submit</code>. Tanpa JavaScript, tidak ada yang menahan pengiriman." },
    { a: "Data tiba di server", kiri: "PHP langsung menerima isinya.", kanan: "<code>filter_var()</code> menghasilkan <code>false</code>.", nada: ["bad", "ok"], say: "PHP berjalan di server, jadi pengguna tidak bisa mematikannya dari browser." },
    { a: "Hasil akhir", kiri: "<code>ahmad@kampus</code> tersimpan.", kanan: "Format email tidak valid!", nada: ["bad", "ok"], say: "Data yang salah hanya tertahan di sisi yang memeriksa di server." },
    { a: "Kalau JavaScript menyala", kiri: "Pesan muncul seketika, tanpa memuat ulang halaman.", kanan: "Pesan baru muncul setelah form dikirim.", nada: ["ok", ""], say: "Validasi browser tetap berguna: pengguna langsung tahu kesalahannya." }
  ],
  why: "Semua yang berjalan di browser bisa dimatikan atau diubah pengguna, jadi validasi di server <strong>wajib</strong>. Validasi JavaScript dipakai sebagai tambahan supaya pengguna cepat mendapat pesan. Aplikasi yang baik memakai keduanya."
};

// P9: aksi bawaan submit
const duelPreventDefault = {
  type: "duel", label: DUEL, title: "Tanpa vs Dengan preventDefault()",
  desc: "Form diisi NIM <code>12345</code> yang salah, lalu tombol Simpan diklik. Kode validasinya sama persis, hanya satu yang memanggil <code>event.preventDefault()</code>.",
  q: "Di versi mana pesan \"NIM harus 10 digit\" tetap terlihat?",
  opts: ["Tanpa preventDefault()", "Dengan preventDefault()", "Dua-duanya"], ans: 1, menang: 1,
  nama: ["Tanpa preventDefault()", "Dengan preventDefault()"],
  langkah: [
    { a: "Tombol Simpan diklik", kiri: "Event <code>submit</code> terjadi, fungsi validasi dijalankan.", kanan: "Event <code>submit</code> terjadi, pengiriman form dibatalkan, validasi dijalankan.", say: "Kedua versi sama-sama menjalankan fungsi validasi." },
    { a: "NIM diperiksa", kiri: "Pesan error ditulis di bawah kolom.", kanan: "Pesan error ditulis di bawah kolom.", nada: ["ok", "ok"], say: "Validasinya bekerja di kedua versi, jadi kesalahannya bukan di pengecekan NIM." },
    { a: "Fungsi selesai", kiri: "Browser melanjutkan aksi bawaan: form dikirim dan halaman dimuat ulang.", kanan: "Tidak ada yang dikirim.", nada: ["bad", "ok"], say: "Aksi bawaan <code>submit</code> baru dikerjakan setelah fungsi listener selesai." },
    { a: "Yang dilihat pengguna", kiri: "Form kosong tanpa pesan.", kanan: "Pesan error dan isian yang tadi diketik.", nada: ["bad", "ok"], say: "Pesannya sempat ditulis, tetapi hilang bersama halaman lama." }
  ],
  why: "Aksi bawaan <code>submit</code> adalah mengirim form lalu memuat halaman. <code>event.preventDefault()</code> membatalkannya, sehingga halaman tetap di tempat dan pesan error sempat dibaca. Kalau pesan hanya berkedip lalu hilang, periksa dulu apakah baris ini sudah ada."
};

// P12: AUTO_INCREMENT setelah baris dihapus
const ISI_AUTO = [["2401010001", "Ahmad"], ["2401010002", "Siti"], ["2401010003", "Budi"], ["2401010004", "Dewi"]];
const tambahMhs = ([nim, nama]) => `INSERT INTO mahasiswa (nim, nama, jurusan, email) VALUES ('${nim}', '${nama}', 'SI', '${nama.toLowerCase()}@kampus.ac.id');`;
const PERINTAH_AUTO = [...ISI_AUTO.slice(0, 3).map(tambahMhs), "DELETE FROM mahasiswa WHERE id = 3;", tambahMhs(ISI_AUTO[3])];
const tebakAuto = {
  type: "tebak", label: TEBAK, title: "Nomor id Setelah Dihapus",
  desc: "Tabel <code>mahasiswa</code> masih kosong. Tiga data ditambahkan, data terakhir dihapus, lalu Dewi ditambahkan.",
  q: "Berapa <code>id</code> Dewi?",
  opts: ["3", "4", "Error, id harus diisi sendiri"], ans: 1,
  kode: ["INSERT … Ahmad", "INSERT … Siti", "INSERT … Budi", "DELETE FROM mahasiswa WHERE id = 3;", "INSERT … Dewi"], keluaran: "id Dewi",
  langkah: [
    { say: "Kolom <code>id</code> tidak disebut di INSERT, jadi MySQL yang mengisinya.", baris: [0], kartu: ["Ahmad", "id = 1"] },
    { say: "Nomor berikutnya 2.", baris: [1], kartu: ["Siti", "id = 2"] },
    { say: "Nomor berikutnya 3. MySQL mencatat bahwa nomor sesudahnya adalah 4.", baris: [2], kartu: ["Budi", "id = 3"] },
    { say: "Baris Budi hilang, tetapi catatan nomor berikutnya tidak mundur.", baris: [3], kartu: ["Nomor berikutnya", "Tetap 4"] },
    { say: "Dewi mendapat nomor yang sudah disiapkan.", baris: [4], out: "4" }
  ],
  why: "<code>AUTO_INCREMENT</code> <strong>tidak memakai ulang</strong> nomor yang pernah terpakai, jadi urutannya 1, 2, 4. Celah seperti ini normal. Gunanya, id lama tidak pernah menunjuk ke orang lain. Untuk mengetahui banyaknya data pakai <code>COUNT(*)</code>, bukan id terbesar."
};

// P13: SQL injection lewat ?delete=
const MHS3 = [[1, "Ahmad"], [2, "Siti"], [3, "Budi"]];
const duelInjection = {
  type: "duel", label: DUEL, title: "SQL Disambung vs Prepared Statement",
  desc: "Tabel berisi Ahmad (id 1), Siti (id 2), dan Budi (id 3). Seseorang membuka <code>?delete=1 OR 1=1</code>. Kode kiri dan kanan sama dengan dua cara di <code>prepared.php</code> di atas.",
  q: "Berapa baris yang terhapus di versi prepared statement?",
  opts: ["Tidak ada", "1 baris", "3 baris"], ans: 1, menang: 1,
  nama: ["SQL disambung", "Prepared statement"],
  langkah: [
    { a: "Isi alamat dibaca", kiri: "Teks <code>1 OR 1=1</code> dipakai apa adanya.", kanan: "<code>(int)</code> mengubahnya menjadi angka <code>1</code>.", say: "<code>(int)</code> mengambil angka di awal teks dan membuang sisanya." },
    { a: "Perintah yang diterima MySQL", kiri: "<code>DELETE FROM mahasiswa WHERE id = 1 OR 1=1</code>", kanan: "<code>DELETE FROM mahasiswa WHERE id = ?</code> dengan nilai 1", nada: ["bad", "ok"], say: "Di kiri, isian pengguna ikut menjadi bagian perintah. Di kanan, perintah dan nilainya dikirim terpisah." },
    { a: "Baris yang memenuhi syarat", kiri: "Semua, karena <code>1=1</code> selalu benar.", kanan: "Hanya id 1.", nada: ["bad", "ok"], say: "<code>OR</code> cukup satu sisi yang benar, jadi setiap baris lolos di versi kiri." },
    { a: "Isi tabel sesudahnya", kiri: "Kosong. Tiga baris terhapus.", kanan: "Siti dan Budi masih ada.", nada: ["bad", "ok"], say: "Kerusakannya terbatas pada data yang memang dipilih." }
  ],
  why: "Prepared statement membuat isian selalu diperlakukan sebagai <strong>nilai</strong>, tidak pernah sebagai perintah, jadi yang terhapus hanya id 1. Pengguna tetap bisa menghapus satu data dengan membuka alamat itu. Karena itu, aplikasi nyata juga memeriksa apakah pengguna sudah login dan berhak menghapus."
};

module.exports = { tebakKutip, duelValidasi, duelPreventDefault, tebakAuto, duelInjection, PERINTAH_AUTO, MHS3 };
