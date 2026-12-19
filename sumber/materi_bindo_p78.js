// Materi Lengkap Bahasa Indonesia P7 (Tugas 1 argumentasi) dan P8 (UTS)
const { C, box, arrow, path, svg, text, diagram } = require("./svg.js");
const A = (title, html, label) => ({ type: "article", label, title, html });
const tip = (heading, html, tone) => ({ type: "callout", tone: tone || "tip", heading, html });

const struktur = diagram({
  label: "Diagram Interaktif", title: "➕ Kerangka Teks Argumentasi", desc: "Kerangka umum (bukan contoh isi). Klik setiap bagian.", minw: 620,
  svg: svg(800, 330,
    box(250, 10, 300, 56, "Judul|singkat, menggambarkan sikap", "slate", "judul", { size: 12 }) + arrow(400, 66, 400, 84) +
    box(150, 88, 500, 56, "Tesis|1 paragraf: latar singkat + pendapat utama", "sky", "tesis", { size: 13 }) +
    path("M400,144 L400,160 L170,160 L170,176") + path("M400,160 L400,176") + path("M400,160 L630,160 L630,176") +
    [[90, "Argumen 1|alasan + bukti"], [320, "Argumen 2|alasan + bukti"], [550, "Argumen 3 / bantahan|(opsional)"]].map(([x, t], i) => box(x, 180, 160, 60, t, i === 2 ? "violet" : "amber", i === 2 ? "bantah" : "arg", { size: 12 })).join("") +
    path("M170,240 L170,256 L400,256 L400,268") + path("M630,240 L630,256 L400,256", { noArrow: true }) + path("M400,240 L400,268") +
    box(150, 272, 500, 50, "Penegasan ulang|simpulan + saran/harapan", "emerald", "tegas", { size: 13 })
  ),
  parts: [
    { id: "judul", label: "Judul", title: "Judul", text: "Wajib ada, singkat, dan jelas. Kapital di awal setiap kata (kata tugas seperti di, ke, dan, yang, bagi tetap kecil), atau kapital semua termasuk kata tugasnya. Satu jenis huruf, tanpa titik di akhir (catatan no. 9–11)." },
    { id: "tesis", label: "Tesis", title: "Pernyataan pendapat", text: "Perkenalkan persoalan dalam 1–2 kalimat, lalu nyatakan sikapmu dengan tegas. Tesis yang baik bisa diperdebatkan dan bisa dibuktikan." },
    { id: "arg", label: "Argumen", title: "Satu alasan per paragraf", text: "Minimal 3 kalimat: kalimat utama berisi alasan, kalimat penjelas berisi bukti (pengamatan, pengalaman, contoh nyata) dan penjelasannya, kalimat penegas menegaskan gagasan paragraf (catatan no. 5)." },
    { id: "bantah", label: "Bantahan", title: "Menanggapi pandangan lain", text: "Akui pendapat yang berlawanan, lalu tunjukkan kelemahannya dengan bukti. Membuat tulisan lebih meyakinkan." },
    { id: "tegas", label: "Penegasan ulang", title: "Penutup", text: "Simpulkan dari argumen (dengan demikian, oleh karena itu), tegaskan kembali tesis dengan kalimat berbeda, dan beri saran yang realistis." }
  ]
});

// ---- Catatan koreksi dosen untuk Tugas 1 (23 poin), dikelompokkan per jenis ----
const T = (title, headers, rows, note) => ({ type: "table", title, headers, rows, defaultNote: note });
const SB = ["Perlu diperbaiki", "Sudah benar", "Mengapa"];
const koreksi = {
  type: "tabs", label: "Catatan Koreksi Dosen • 23 Poin", title: "Catatan Koreksi Tugas 1, Dikelompokkan",
  tabs: [
    { label: "Sudut pandang (3–4)", blocks: [
      tip("No. 3–4 • Tanpa kata ganti orang", "Teks argumentasi akademik ditulis dari sudut pandang <strong>objektif</strong>. Kata ganti orang seperti <strong>saya, aku, kami, kita, mereka</strong> (juga kamu, Anda, dia) membuat tulisan terasa subjektif, jadi diganti dengan <strong>seseorang</strong>, <strong>masyarakat</strong>, atau subjek yang jelas (pengguna, mahasiswa, pemilik usaha). Gabungan kata ganti + kata kerja seperti <strong>kita buat</strong> diubah menjadi bentuk <strong>di-</strong>: <strong>dibuat</strong>."),
      T("Contoh perbaikan", SB, [
        ["Menurut saya, aplikasi kasir digital membantu pedagang kecil.", "Aplikasi kasir digital membantu pedagang kecil mencatat penjualan.", "Pendapat dinyatakan langsung sebagai pernyataan; “menurut saya” dihapus."],
        ["Kita harus menjaga kerahasiaan kata sandi.", "Setiap pengguna perlu menjaga kerahasiaan kata sandi.", "“Kita” diganti subjek yang jelas."],
        ["Data yang kita buat harus dicadangkan.", "Data yang dibuat harus dicadangkan.", "No. 4: “kita buat” → “dibuat”."],
        ["Mereka sering lupa memperbarui aplikasi.", "Banyak pengguna lupa memperbarui aplikasi.", "“Mereka” tidak jelas merujuk siapa."],
        ["Hal ini kami amati di lingkungan kampus.", "Hal ini terlihat di lingkungan kampus.", "Bentuk pasif/keadaan menggantikan “kami amati”."]
      ], "Pernyataan keaslian adalah pengecualian: bagian itu lazim memakai “Saya yang bertanda tangan di bawah ini …”. Aturan tanpa kata ganti berlaku untuk isi teks argumentasinya."),
      tip("Kesalahan yang sering terjadi", "<ul><li>Membuka tesis dengan <strong>menurut saya</strong> atau <strong>saya berpendapat</strong>.</li><li>Menyapa pembaca: <strong>kita semua tahu</strong>, <strong>kalian pasti pernah</strong>.</li><li>Mengganti “kita” dengan “kami”: keduanya tetap kata ganti orang.</li></ul>", "warn")
    ] },
    { label: "Kata hubung (8, 13, 17–19)", blocks: [
      tip("No. 8 • Tidak di awal kalimat", "<strong>sehingga, sedangkan, dan, yang, maka, tetapi/tapi, bahwa</strong> adalah kata hubung <strong>di dalam kalimat</strong>: menghubungkan dua bagian dalam satu kalimat. Kalau diletakkan di awal kalimat, kalimatnya menggantung. Gabungkan dengan kalimat sebelumnya, atau ganti dengan kata hubung antarkalimat (<strong>Oleh karena itu, Akan tetapi, Selain itu, Sementara itu</strong>) yang diikuti koma."),
      T("Contoh perbaikan no. 8", SB, [
        ["Sistem sering mengalami gangguan. Sehingga pengguna kecewa.", "Sistem sering mengalami gangguan sehingga pengguna kecewa.", "Dua kalimat digabung."],
        ["Biayanya murah. Tetapi pelatihannya kurang.", "Biayanya murah. Akan tetapi, pelatihannya kurang.", "Diganti kata hubung antarkalimat + koma."],
        ["Dan hal ini juga berlaku bagi dosen.", "Selain itu, hal ini juga berlaku bagi dosen.", "“Dan” tidak membuka kalimat."],
        ["Bahwa teknologi berkembang pesat tidak bisa dimungkiri.", "Perkembangan teknologi yang pesat tidak bisa dimungkiri.", "Kalimat diawali subjek."],
        ["Yang menjadi masalah adalah biaya.", "Masalah utamanya adalah biaya.", "Kalimat diawali subjek, bukan “yang”."]
      ]),
      tip("No. 13 • Tidak di awal paragraf", "<strong>namun, oleh karena itu, dengan demikian, jadi, selain itu</strong> menghubungkan sebuah kalimat dengan kalimat <strong>sebelumnya di paragraf yang sama</strong>. Di awal paragraf belum ada kalimat sebelumnya, jadi kata ini tidak dipakai di sana. Paragraf dibuka dengan <strong>kalimat utama</strong>. Di awal kalimat di tengah paragraf, kata-kata ini boleh dipakai dan diikuti koma."),
      T("Contoh perbaikan no. 13", ["Awal paragraf yang perlu diperbaiki", "Awal paragraf yang benar", "Mengapa"], [
        ["Selain itu, aplikasi ini menghemat waktu.", "Keuntungan lain aplikasi ini adalah penghematan waktu.", "Paragraf dibuka kalimat utama yang berdiri sendiri."],
        ["Dengan demikian, penggunaan aplikasi perlu didukung.", "Penggunaan aplikasi kasir digital perlu didukung karena tiga alasan tadi.", "Paragraf penutup tetap dibuka kalimat utama."]
      ]),
      tip("No. 17–18 • Kata hubung berpasangan", "Beberapa kata hubung selalu datang berpasangan: <strong>baik … maupun …</strong> dan <strong>tidak hanya … tetapi (juga) …</strong>. Pasangan lain yang sejenis: <strong>bukan … melainkan …</strong>, <strong>tidak … tetapi …</strong>, <strong>entah … entah …</strong>."),
      T("Contoh perbaikan no. 17–18", SB, [
        ["Baik dosen atau mahasiswa perlu memahami risiko ini.", "Baik dosen maupun mahasiswa perlu memahami risiko ini.", "No. 17: baik … maupun."],
        ["Aplikasi itu tidak hanya murah, juga mudah dipakai.", "Aplikasi itu tidak hanya murah, tetapi juga mudah dipakai.", "No. 18: tidak hanya … tetapi (juga)."]
      ]),
      tip("No. 19 • Tanpa koma sebelum kata hubung di tengah kalimat", "Di tengah kalimat, <strong>karena, dengan, meskipun, jika, agar, untuk, sehingga, maka</strong> tidak didahului koma. Koma tetap dipakai jika <strong>anak kalimat ada di depan</strong> (“Karena …, …”), dan sebelum <strong>tetapi, melainkan, sedangkan</strong> dalam kalimat majemuk setara (EYD V)."),
      T("Contoh perbaikan no. 19", SB, [
        ["Pengguna kecewa, karena aplikasi lambat.", "Pengguna kecewa karena aplikasi lambat.", "Anak kalimat di belakang: tanpa koma."],
        ["Data dicadangkan setiap hari, agar tidak hilang.", "Data dicadangkan setiap hari agar tidak hilang.", "Sama, “agar” di tengah kalimat."],
        ["Jika server mati, maka transaksi gagal.", "Jika server mati, transaksi gagal.", "Anak kalimat di depan tetap diberi koma; “maka” dihapus."],
        ["Karena aplikasi lambat pengguna kecewa.", "Karena aplikasi lambat, pengguna kecewa.", "Anak kalimat di depan: koma setelah anak kalimat."]
      ]),
      tip("Kesalahan yang sering terjadi", "<ul><li>Menulis <strong>Tapi</strong> di awal kalimat: dua kesalahan sekaligus (no. 8 dan tidak baku).</li><li>Memecah satu kalimat panjang menjadi dua, lalu kalimat kedua diawali “Sehingga”.</li><li>Menaruh koma setiap kali kalimat terasa panjang, termasuk sebelum “karena” dan “untuk”.</li></ul>", "warn")
    ] },
    { label: "Paragraf (5, 15)", blocks: [
      tip("No. 5 • Minimal 3 kalimat per paragraf", "Satu paragraf tidak bisa hanya satu kalimat. Minimal ada tiga: <strong>kalimat utama</strong> (gagasan pokok paragraf), <strong>kalimat penjelas</strong> (alasan, contoh, atau rincian), dan <strong>kalimat penegas</strong> (menegaskan kembali atau menyimpulkan gagasan paragraf)."),
      T("Fungsi tiap kalimat", ["Kalimat", "Fungsi", "Pertanyaan penuntun"], [
        ["Kalimat utama", "Menyatakan satu gagasan pokok paragraf", "Apa satu hal yang ingin dibuktikan paragraf ini?"],
        ["Kalimat penjelas (boleh lebih dari satu)", "Memberi alasan, contoh nyata, atau rincian", "Mengapa begitu? Contohnya apa?"],
        ["Kalimat penegas", "Menegaskan atau menyimpulkan gagasan paragraf", "Jadi, apa artinya bagi tesis?"]
      ], "Satu paragraf = satu gagasan. Jika satu paragraf berisi dua gagasan, pecah menjadi dua paragraf yang masing-masing punya tiga bagian ini."),
      tip("No. 15 • Paragraf, bukan poin", "Teks argumentasi ditulis dalam bentuk <strong>paragraf</strong>, bukan daftar bernomor atau berbutir. Jika ada beberapa alasan, jadikan setiap alasan satu paragraf, atau rangkai dalam kalimat dengan penanda urutan (“Alasan pertama adalah …”) di dalam paragraf."),
      tip("Kesalahan yang sering terjadi", "<ul><li>Paragraf pembuka hanya satu kalimat tesis.</li><li>Alasan ditulis sebagai 1., 2., 3. tanpa penjelasan.</li><li>Kalimat penegas hanya mengulang kalimat utama dengan kata yang sama persis.</li></ul>", "warn")
    ] },
    { label: "Judul (9–11)", blocks: [
      tip("No. 9–11 • Judul singkat, satu bentuk huruf", "Judul <strong>wajib ada</strong>, <strong>singkat dan jelas</strong>. Seluruh judul memakai <strong>jenis dan bentuk huruf yang sama</strong> (jangan mencampur ukuran, tebal-tipis, atau huruf kapital sebagian). Ada dua pola yang benar: (1) huruf kapital di awal setiap kata, dengan <strong>kata tugas</strong> (di, ke, dari, dan, yang, untuk, bagi, pada) ditulis huruf kecil jika tidak di awal judul; atau (2) <strong>seluruhnya kapital</strong>, termasuk kata tugasnya. Judul tidak diakhiri tanda titik."),
      T("Contoh judul", ["Perlu diperbaiki", "Sudah benar", "Mengapa"], [
        ["Peran Aplikasi Kasir Digital Bagi Usaha Kecil", "Peran Aplikasi Kasir Digital bagi Usaha Kecil", "No. 11: kata tugas “bagi” huruf kecil."],
        ["PERAN APLIKASI KASIR DIGITAL bagi USAHA KECIL", "PERAN APLIKASI KASIR DIGITAL BAGI USAHA KECIL", "No. 11: kalau kapital semua, kata tugas ikut kapital."],
        ["Peran aplikasi kasir digital bagi usaha kecil.", "Peran Aplikasi Kasir Digital bagi Usaha Kecil", "Kapital di awal kata; tanpa titik."],
        ["Mengapa Aplikasi Kasir Digital Sangat Penting dan Perlu Segera Digunakan oleh Semua Usaha Kecil di Desa", "Pentingnya Aplikasi Kasir Digital bagi Usaha Desa", "No. 9: singkat dan jelas."]
      ], "Contoh di atas hanya untuk melatih aturan huruf; topik tulisanmu tetap pilihanmu sendiri.")
    ] },
    { label: "Ejaan & kata baku (6, 7, 14, 16, 20)", blocks: [
      tip("No. 6 dan 14 • Kata baku", "Gunakan kata baku yang ada di <strong>KBBI</strong>. Kata yang tidak ada di kamus (umumnya kata asing) ditulis <strong>miring</strong>, atau lebih baik diganti padanannya. Kalimat juga harus efektif (lihat P5: subjek-predikat jelas, tidak mubazir, logis)."),
      T("Tidak baku → baku", ["Tidak baku", "Baku", "Catatan"], [
        ["gak, nggak, bikin, udah, aja, kayak, banget, tapi", "tidak, membuat, sudah, saja, seperti, sangat, tetapi", "Bahasa lisan/obrolan."],
        ["merubah, analisa, sistim, praktek, resiko, jaman", "mengubah, analisis, sistem, praktik, risiko, zaman", "Bentuk yang sering salah."],
        ["aktifitas, efektifitas, kreatifitas", "aktivitas, efektivitas, kreativitas", "-if menjadi -iv- sebelum -itas."],
        ["apapun, siapapun, dimana, disini", "apa pun, siapa pun, di mana, di sini", "“pun” dan “di” ditulis terpisah di sini."],
        ["online, offline, upload, download, email, smartphone", "daring, luring, unggah, unduh, surel, ponsel pintar", "Ada padanannya. Jika tetap memakai kata asing: <em>online</em> (miring)."]
      ]),
      tip("No. 16 • “di” kata depan vs “di-” imbuhan", "<strong>di</strong> sebagai <strong>kata depan</strong> (menunjuk tempat/arah) ditulis <strong>terpisah</strong>: <em>di jalan, di kampus, di dalam, di antara</em>. <strong>di-</strong> sebagai <strong>imbuhan</strong> pada kata kerja ditulis <strong>serangkai</strong>: <em>dijalankan, diambil, dibuat</em>. Cara cepat: jika bisa diganti “ke”/“dari” (ke kampus, dari kampus), berarti kata depan → dipisah."),
      T("Contoh perbaikan no. 16", SB, [
        ["Data disimpan diponsel.", "Data disimpan di ponsel.", "“ponsel” tempat → dipisah."],
        ["Aplikasi itu di gunakan setiap hari.", "Aplikasi itu digunakan setiap hari.", "“gunakan” kata kerja → digabung."],
        ["Diantara pilihan itu, sistem daring paling murah.", "Di antara pilihan itu, sistem daring paling murah.", "“antara” → dipisah."]
      ]),
      tip("No. 7 dan 20 • Ejaan: kapital, miring, singkatan, bilangan", "<ul><li><strong>Singkatan</strong>: saat pertama muncul, tulis kepanjangannya dulu lalu singkatan dalam kurung, misalnya <em>Usaha Mikro, Kecil, dan Menengah (UMKM)</em>; sesudahnya cukup UMKM. Singkatan obrolan (yg, dgn, krn, tdk, utk) tidak dipakai.</li><li><strong>Bilangan</strong>: bilangan di awal kalimat ditulis dengan huruf (<em>Tiga mahasiswa …</em>, bukan <em>3 mahasiswa …</em>). Bilangan yang bisa ditulis dengan satu atau dua kata ditulis dengan huruf (<em>dua aplikasi</em>, <em>lima belas pengguna</em>), kecuali dalam perincian atau data.</li><li><strong>Huruf kapital</strong>: nama diri, nama hari/bulan, nama lembaga. Kata umum di tengah kalimat tidak dikapitalkan (<em>mahasiswa</em>, <em>internet</em>).</li><li><strong>Huruf miring</strong>: kata asing yang belum diserap dan judul buku.</li></ul>"),
      tip("Kesalahan yang sering terjadi", "<ul><li>Menulis singkatan tanpa kepanjangan karena dianggap semua orang tahu.</li><li>“di” ditulis serangkai dengan kata tempat karena terbiasa mengetik cepat.</li><li>Kata asing dibiarkan tegak padahal tidak ada di KBBI.</li></ul>", "warn")
    ] },
    { label: "Format & kirim (1, 2, 12, 21–23)", blocks: [
      T("Syarat format dari catatan koreksi", ["No.", "Aturan", "Cara memenuhinya"], [
        ["1", "Dikirim dalam bentuk PDF", "Word/Google Docs → Simpan/Unduh sebagai PDF. Tulisan tangan: pindai menjadi satu berkas PDF."],
        ["2", "Ada pernyataan keaslian/orisinalitas", "Di akhir tulisan: nama, NIM, judul, pernyataan bahwa tulisan asli hasil pemikiran sendiri dan tidak dibuat dengan AI, tempat-tanggal, tanda tangan."],
        ["12", "Ditulis dari pemikiran sendiri", "Tidak mengambil penjelasan dari sumber referensi (pustaka). Bukti diambil dari pengamatan, pengalaman, contoh nyata di sekitar, dan penalaran sendiri."],
        ["21", "Tidak diketik dari HP", "Ketik di komputer/laptop. Jika tidak ada, tulis tangan di kertas bergaris, foto/pindai, lalu kirim sebagai PDF."],
        ["22", "Rapi: rata kanan-kiri, awal paragraf menjorok", "Word: Ctrl+J (rata kanan-kiri); Paragraph → Special: First line 1 cm. Google Docs: Format → Align & indent → Indentation options → Special: First line 1 cm. Atau tekan Tab sekali di awal paragraf."],
        ["23", "Minimal 1 halaman", "Kembangkan argumen: tambah alasan, contoh nyata, dan penjelasan mengapa contoh itu mendukung tesis. Jangan mengulang kalimat untuk menambah panjang."]
      ], "Rata kanan-kiri dan menjorok tidak terlihat di pemeriksa teks, jadi cek langsung di dokumennya.")
    ] }
  ]
};

const P7 = [
  A("Tentang Tugas Ini", `<p>Pertemuan 7 tidak memiliki materi; isinya Tugas 1 menulis teks opini/argumentasi minimal satu halaman tentang bidang yang kamu kuasai atau bidang jurusan. Tugas ini <strong>dinilai</strong> dan <strong>melarang teks buatan AI</strong>, jadi halaman ini sengaja tidak memuat contoh teks jadi. Yang ada di sini: pengertian, kerangka, catatan koreksi dosen, dan alat periksa.</p>
<p>➕ <strong>Teks argumentasi</strong> adalah teks yang mengemukakan pendapat dan berusaha meyakinkan pembaca dengan alasan dan bukti. Sering juga disebut teks <em>opini</em> (dalam surat kabar disebut artikel opini) atau <em>teks eksposisi argumentatif</em> di buku pelajaran SMA.</p>`, "Bagian 1"),
  A("Catatan Koreksi dari Dosen", `<p>Setelah Tugas 1 dikoreksi, dosen membagikan <strong>23 catatan koreksi</strong> yang berlaku untuk semua tulisan. Catatan itu dikelompokkan di bawah menurut jenisnya. Setiap kelompok berisi aturannya, contoh kalimat yang perlu diperbaiki beserta versi yang benar, dan kesalahan yang sering terjadi. Nomor di setiap aturan mengikuti nomor catatan dosen.</p>
<p>Untuk memeriksa tulisan sendiri, buka tab <strong>Simulator</strong>: ada <strong>Pemeriksa Tugas 1</strong> yang menandai pelanggaran yang bisa dikenali otomatis (kata ganti orang, kata hubung di awal kalimat, koma, “di”, kata tidak baku, paragraf kurang dari tiga kalimat, dan lain-lain).</p>`, "Bagian 2"),
  koreksi,
  struktur,
  { type: "table", label: "Tabel Interaktif", title: "➕ Mengembangkan Satu Paragraf Argumen", headers: ["Unsur paragraf", "Fungsi", "Pertanyaan penuntun"],
    rows: [["Kalimat utama", "Menyatakan satu alasan", "Mengapa tesisku benar?"], ["Bukti", "Menguatkan alasan", "Apa pengamatan, pengalaman, atau contoh nyata yang mendukung?"], ["Penjelasan", "Menghubungkan bukti dengan alasan", "Mengapa bukti ini penting?"], ["Kalimat penegas", "Menegaskan gagasan paragraf", "Jadi, apa artinya bagi tesis?"]],
    defaultNote: "Satu paragraf = satu gagasan utama, minimal 3 kalimat (catatan no. 5). Hubungan ke paragraf berikutnya dibuat di awal paragraf berikutnya lewat kalimat utamanya, bukan dengan “Selain itu,” di awal paragraf (catatan no. 13)." },
  A("Orisinalitas dan Bukti", `<p>Tugas meminta tulisan <strong>asli</strong>: tidak menyalin teks lain dan tidak dibuat dengan AI. Catatan koreksi no. 12 menegaskan bahwa Tugas 1 ditulis dari <strong>pemikiran sendiri</strong>, jadi <strong>tidak mengambil penjelasan dari sumber referensi (pustaka)</strong>.</p>
<p>Akibatnya, bukti yang paling cocok untuk tugas ini adalah <strong>pengamatan dan pengalaman sendiri</strong>, <strong>contoh nyata di sekitar</strong> (kampus, tempat kerja, lingkungan), dan <strong>penalaran</strong> (sebab-akibat, perbandingan). Jenis bukti lain di Cheat Sheet (data, pendapat ahli) berlaku untuk teks argumentasi pada umumnya, tetapi bukan andalan Tugas 1. Pengalaman tetap ditulis tanpa kata ganti orang (catatan no. 3), misalnya “Di banyak warung sekitar kampus, …”.</p>
<p>➕ <strong>Pernyataan orisinalitas</strong> (catatan no. 2) sebaiknya memuat: nama lengkap, NIM, judul tulisan, pernyataan bahwa tulisan asli hasil pemikiran sendiri dan tidak dibuat dengan AI, tempat dan tanggal, serta tanda tangan. Tulis dengan kalimatmu sendiri.</p>`, "Bagian 3"),
  tip("➕ Sebelum mengirim", "Tempel tulisan ke <strong>Pemeriksa Tugas 1</strong> di tab Simulator, lalu baca tulisanmu keras-keras: kalimat yang membuatmu tersandung biasanya kalimat tidak efektif. Cek format di dokumennya (rata kanan-kiri, awal paragraf menjorok 1 cm, minimal 1 halaman). Simpan sebagai <strong>PDF</strong>, lalu unggah ke folder <strong>TUGAS 1</strong> di Pertemuan 7.")
];

const STEP = [["p1", "P1|Sejarah & ragam", "sky"], ["p2", "P2|Ejaan", "amber"], ["p3", "P3|Kata & diksi", "emerald"], ["p4", "P4|Kata lanjutan", "emerald"], ["p5", "P5|Kalimat efektif", "violet"], ["p6", "P6|Kalimat majemuk", "rose"], ["p7", "P7|Argumentasi", "slate"]];
const peta = diagram({
  label: "Diagram Interaktif", title: "Dari Huruf ke Teks: Urutan Materi UTS", desc: "Satuan bahasa makin besar dari kiri ke kanan. Klik setiap pertemuan.", minw: 660,
  svg: svg(820, 170,
    STEP.map(([p, t, tone], i) => box(10 + i * 115, 40, 102, 70, t, tone, p, { size: 11 }) + (i < STEP.length - 1 ? arrow(112 + i * 115, 75, 123 + i * 115, 75) : "")).join("") +
    text(410, 140, "bahasa → huruf & tanda baca → kata → kalimat → kalimat majemuk → teks", { size: 12, color: "#475569" })
  ),
  parts: [
    { id: "p1", label: "P1", title: "Bahasa sebagai identitas", text: "Asal-usul Melayu, Sumpah Pemuda, UUD 1945 Pasal 36, fungsi dan ragam bahasa." },
    { id: "p2", label: "P2", title: "Huruf & tanda baca", text: "EYD V: kapital, miring/tebal, tanda baca, singkatan, angka." },
    { id: "p3", label: "P3", title: "Kata", text: "Serapan, imbuhan, peluluhan, dan diksi." },
    { id: "p4", label: "P4", title: "Kata (lanjutan)", text: "Kata ulang, gabungan kata, pemendekan, ragam baku, relasi makna, kata berpasangan. Disusun mandiri, bukan dari modul LMS." },
    { id: "p5", label: "P5", title: "Kalimat", text: "Fungsi S-P-O-Pel-K, jenis kalimat, 7 syarat kalimat efektif." },
    { id: "p6", label: "P6", title: "Kalimat majemuk", text: "Transitif/intransitif, KMS/KMB, perluasan subjek, objek, keterangan." },
    { id: "p7", label: "P7", title: "Teks", text: "Semua materi dipakai sekaligus saat menulis teks argumentasi." }
  ]
});

const P8 = [
  A("Cara Memakai Halaman Ini", `<p>UTS Bahasa Indonesia mencakup P1 sampai P7. P4 disusun mandiri karena LMS tidak menyediakan modulnya. Urutan belajar yang disarankan: lihat peta di bawah, baca Cheat Sheet (jebakan baku dan pasangan istilah), kerjakan Simulator, lalu ulangi Kuis sampai skor penuh. Soal yang masih salah: buka lagi Materi Lengkap pertemuannya (label [P..] di setiap soal).</p>`, "Panduan"),
  peta,
  tip("Hari H", "Baca kata kunci soal: <strong>benar, baku, efektif, KECUALI, BUKAN</strong>. Untuk soal kalimat efektif, cek berurutan: ada subjek? kata mubazir? kata baku? logis? sejajar?", "warn")
];

module.exports = { p7: P7, p8: P8 };
