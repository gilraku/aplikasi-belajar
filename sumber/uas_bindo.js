// Isi UAS (P16) Bahasa Indonesia. Contoh paragraf dan karya tulis mini di sini buatan sendiri (bukan dari modul).
const { A, tip, tbl, brs, rv, ex, det, K, Q } = require("./uas_util.js");
const { diagram, svg, box, arrow, text } = require("./svg.js");
const LAB = require("./lab_bindo_uas.js");

const inti = {
  9: { label: "Paragraf", inti: "Letak kalimat utama (deduktif, induktif, ineratif, campuran, deskriptif), lima jenis menurut isi, tiga syarat paragraf, dan dua belas teknik pengembangan.", awas: "Deskriptif itu menurut <strong>letak</strong> (tanpa kalimat utama), deskripsi itu menurut <strong>isi</strong> (menggambarkan)." },
  10: { label: "Karya tulis ilmiah", inti: "Topik, rumusan masalah, tujuan, sistematika makalah dan skripsi, serta penulisan judul.", awas: "Kualitatif tanpa statistik, kuantitatif dengan statistik. Simpulan menjawab rumusan masalah." },
  11: { label: "Kutipan, daftar pustaka", inti: "Kutipan langsung dan tidak langsung, bodynote, footnote, dan urutan daftar pustaka.", awas: "Nama dibalik di <strong>daftar pustaka</strong>, tidak dibalik di <strong>footnote</strong>." },
  12: { label: "Esai argumentasi", inti: "Menyusun tesis, kerangka, dan paragraf argumentasi yang berisi klaim, alasan, bukti, dan tafsiran.", awas: "Topik belum menjadi tesis. Tesis berisi pendirian penulis yang bisa didebat." },
  13: { label: "Merevisi paragraf", inti: "Merevisi dari yang besar ke yang kecil: isi, paragraf, kalimat, lalu ejaan.", awas: "Memperbaiki ejaan lebih dulu sia-sia kalau kalimatnya nanti dihapus." },
  14: { label: "Menilai argumen, sumber", inti: "Menilai hubungan data dan klaim, mengenali sesat pikir, serta mencocokkan sitasi dengan daftar pustaka.", awas: "Mengganti kata-kata sumber tanpa menyebut sumbernya tetap plagiat." },
  15: { label: "Evaluasi akhir esai", inti: "Membaca ulang esai beberapa kali, masing-masing dengan satu tujuan, lalu menilainya dengan rubrik.", awas: "Simpulan menjawab masalah di pendahuluan, bukan menambah pembahasan baru." }
};

const kti = diagram({
  label: "Diagram Interaktif", title: "Satu Karya Tulis, Bagian demi Bagian", desc: "Klik setiap bagian untuk melihat isinya dan keterampilan yang dipakai.", minw: 600,
  svg: svg(720, 250,
    [["jud", "Judul", "amber"], ["pen", "Pendahuluan", "sky"], ["pem", "Pembahasan", "indigo"], ["tut", "Penutup", "emerald"], ["pus", "Daftar pustaka", "rose"]].map(([id, n, t], i) => box(4 + i * 146, 20, 122, 56, n, t, id, { size: 13 })).join("") +
    [0, 1, 2, 3].map(i => arrow(127 + i * 146, 48, 147 + i * 146, 48)).join("") +
    box(151, 130, 128, 50, "Rumusan|masalah", "sky", "rum", { size: 13 }) + box(437, 130, 128, 50, "Simpulan", "emerald", "sim", { size: 13 }) +
    arrow(215, 78, 215, 126) + arrow(501, 78, 501, 126) + arrow(281, 155, 433, 155) + text(358, 142, "dijawab oleh", { size: 12, color: "#475569" }) +
    box(294, 196, 414, 44, "Setiap kutipan di teks harus ada di daftar pustaka", "white", "cek", { size: 12.5 })),
  parts: [
    { id: "jud", label: "Judul", title: "Judul (P10)", text: "Setiap kata diawali kapital kecuali kata tugas yang tidak di awal. Tanpa titik di akhir." },
    { id: "pen", label: "Pendahuluan", title: "Pendahuluan (P10)", text: "Latar belakang, rumusan masalah, tujuan, manfaat. Latar belakang biasanya memakai paragraf yang bergerak dari keadaan umum ke masalah khusus." },
    { id: "rum", label: "Rumusan masalah", title: "Rumusan masalah", text: "Ditulis sebagai pertanyaan: bagaimana, apa, mengapa. Tujuan mengikuti urutannya: “Untuk mengetahui …”." },
    { id: "pem", label: "Pembahasan", title: "Pembahasan (P9 dan P11)", text: "Di sinilah paragraf argumentasi dan eksposisi dipakai, lengkap dengan kutipan sebagai pendukung." },
    { id: "tut", label: "Penutup", title: "Penutup", text: "Simpulan dan saran. Saran sebaiknya aplikatif dan teknis." },
    { id: "sim", label: "Simpulan", title: "Simpulan menjawab rumusan masalah", text: "Dua rumusan masalah berarti dua jawaban di simpulan, dengan urutan yang sama." },
    { id: "pus", label: "Daftar pustaka", title: "Daftar pustaka (P11)", text: "Nama dibalik. Tahun. <em>Judul</em>. Kota: Penerbit. Diurutkan menurut abjad nama belakang." },
    { id: "cek", label: "Pemeriksaan akhir", title: "Cocokkan dua arah", text: "Setiap nama di bodynote harus muncul di daftar pustaka, dan setiap entri daftar pustaka harus pernah dikutip." }
  ]
});

const materi = [
  A("Dari Paragraf sampai Esai Jadi", `<p>P9 sampai P15 sebenarnya satu rangkaian. Karya tulis disusun dari paragraf (P9), ditata menurut sistematika (P10), dan didukung sumber yang dicantumkan dengan benar (P11). Ketiganya dipakai untuk menulis esai argumentasi (P12), yang kemudian direvisi (P13), dinilai argumennya (P14), dan diperiksa terakhir kali (P15).</p>
<p>Saat mengerjakan soal, kenali dulu yang sedang diuji: <strong>susunan kalimat</strong>, <strong>bagian tulisan</strong>, atau <strong>cara mencantumkan sumber</strong>.</p>`, "Gambaran Besar"),
  kti,
  A("Menemukan Kalimat Utama Tanpa Menebak", `<ol>
<li>Baca seluruh paragraf sekali, lalu tanyakan: <strong>kalimat mana yang dijelaskan oleh kalimat lain?</strong></li>
<li>Uji dengan kata “misalnya” atau “buktinya”. Kalau sebuah kalimat bisa diawali kata itu, ia kalimat penjelas.</li>
<li>Baru lihat letaknya: awal (deduktif), akhir (induktif), tengah (ineratif), awal dan akhir (campuran), tidak ada (deskriptif).</li>
</ol>
<p>Kata <em>jadi</em>, <em>dengan demikian</em>, atau <em>oleh karena itu</em> di kalimat terakhir memang sering menandai induktif. Tetapi kalau kalimat pertama juga memuat gagasan umum yang sama, jawabannya campuran.</p>`, "Cara Mengerjakan"),
  tbl("Tiga Penggolongan Paragraf", "Satu Paragraf Bisa Punya Tiga Nama", ["Dilihat dari", "Yang ditanyakan", "Pilihannya"], [
    ["Letak kalimat utama", "Di mana gagasan umumnya?", "Deduktif, induktif, ineratif, campuran, deskriptif"],
    ["Isi atau tujuan", "Penulis sedang apa?", "Argumentasi, eksposisi, deskripsi, persuasi, narasi"],
    ["Teknik pengembangan", "Bagaimana kalimat penjelasnya disusun?", "Umum-khusus, khusus-umum, generalisasi, definisi, sebab-akibat, akibat-sebab, sebab-akibat 1-akibat 2, analogi, kronologi, perbandingan, contoh, klasifikasi"]
  ], [{ label: "Contoh", target: "none", title: "Satu paragraf, tiga jawaban", text: "“Tembaga memuai jika dipanaskan. Besi juga. Perak pun demikian. Jadi, logam memuai jika dipanaskan.” Menurut letak: induktif. Menurut isi: eksposisi. Menurut teknik: generalisasi." }]),
  tbl("Contoh Karya Tulis Mini", "Rumusan, Tujuan, dan Simpulan yang Sejajar", ["Bagian", "Isi", "Yang perlu diperhatikan"], [
    ["Judul", "Pengaruh Kebiasaan Mencatat terhadap Pemahaman Materi Kuliah Daring", "Kata <em>terhadap</em> huruf kecil, tanpa titik."],
    ["Rumusan 1", "Bagaimana kebiasaan mencatat mahasiswa kuliah daring?", "Kalimat tanya."],
    ["Rumusan 2", "Apa pengaruh kebiasaan mencatat terhadap pemahaman materi?", "Kalimat tanya."],
    ["Tujuan 1", "Untuk mendeskripsikan kebiasaan mencatat mahasiswa kuliah daring.", "Menjawab rumusan 1."],
    ["Tujuan 2", "Untuk mengetahui pengaruh kebiasaan mencatat terhadap pemahaman materi.", "Menjawab rumusan 2, urutannya sama."],
    ["Simpulan", "Dua kalimat atau lebih: satu jawaban untuk setiap rumusan.", "Tidak memuat hal baru yang belum dibahas."]
  ], [brs("Kesejajaran", 3, "Yang sering keliru", "Tujuan ditulis dengan urutan berbeda dari rumusan masalahnya. Modul sendiri memuat contoh seperti itu, jadi perhatikan saat diminta mencari kekurangan.")]),
  A("Satu Sumber, Empat Bentuk", `<p>Sumbernya sama, bentuknya berbeda tergantung tempatnya. Contoh untuk buku karya Gorys Keraf:</p>
<ul>
<li><strong>Kutipan langsung pendek:</strong> diapit tanda petik, diikuti (Keraf, 2004: 121).</li>
<li><strong>Kutipan tidak langsung:</strong> Menurut Keraf (2004: 121), … ditulis dengan bahasa sendiri, tanpa tanda petik.</li>
<li><strong>Footnote:</strong> <sup>1</sup> Gorys Keraf, <em>Komposisi</em>, (Ende: Nusa Indah, 2004), hlm. 121.</li>
<li><strong>Daftar pustaka:</strong> Keraf, Gorys. 2004. <em>Komposisi</em>. Ende: Nusa Indah.</li>
</ul>
<p>Nama dibalik hanya di daftar pustaka. Halaman ditulis di kutipan dan footnote, tidak di daftar pustaka buku.</p>`, "Menggabungkan P11"),
  tbl("Menulis dan Memeriksa Esai", "Satu Paragraf Isi, dari P12 sampai P15", ["Pertemuan", "Yang dikerjakan", "Contoh"], [
    ["P12 • menulis", "Klaim, alasan, bukti dengan sitasi, tafsiran, penegas", "Klaim: “Kerangka karangan mempercepat penulisan.” Tafsiran dimulai dengan “Artinya, …”"],
    ["P13 • merevisi", "Isi, lalu paragraf, kalimat, dan ejaan", "“sebab agar” memuat dua kata hubung, jadi pilih satu."],
    ["P14 • menilai", "Apakah data benar-benar mendukung klaim?", "“Dua teman saya lulus tanpa mencatat, jadi mencatat tidak berguna.” Generalisasi terburu-buru."],
    ["P15 • memeriksa akhir", "Empat kali baca, masing-masing satu tujuan", "Pembaca, argumen dan sumber, bahasa, bentuk."]
  ], [brs("Yang paling sering hilang", 0, "Tafsiran", "Paragraf yang berhenti sesudah kutipan membuat pembaca menebak sendiri hubungan bukti dengan klaim."), brs("Revisi atau uji baca?", 1, "Beda ukuran pekerjaannya", "Revisi mengubah isi dan susunan. Penyuntingan membenahi kalimat. Uji baca mencari salah ketik dan tanda baca.")]),
  tip("Kalimat yang kelihatannya benar", `<ul><li>“Menurut Keraf (2004: 121) menjelaskan bahwa …” Pilih salah satu: <em>Menurut Keraf, …</em> atau <em>Keraf menjelaskan bahwa …</em></li><li>“Menurut Gorys Keraf (2004) …” Dalam kutipan cukup nama belakang.</li><li>Parafrase tanpa menyebut sumber tetap termasuk plagiat, walaupun kata-katanya sudah diganti.</li><li>Judul memakai titik di akhir, atau menulis <em>Dengan</em>, <em>Sebagai</em>, <em>Terhadap</em> dengan huruf kapital di tengah.</li></ul>`, "warn"),
  tip("Catatan untuk ujian: yang tumpang tindih di modul", `<ul><li>Teknik pengembangan disebut 11 di pengantar, tetapi uraiannya 12.</li><li>Kutipan tepat 4 baris bisa masuk pendek maupun panjang menurut kalimat modul. Pegangan yang aman: kurang dari 4 baris pendek, 4 baris atau lebih panjang.</li><li>Modul memasangkan kesatuan dengan kohesi dan kepaduan dengan koherensi. Buku lain bisa terbalik.</li></ul>`, "rose"),
  rv("Cek Pemahaman", "Jawab Dulu, Baru Buka", [
    ["“Mari kita kurangi sampah plastik.” Menutup paragraf jenis apa?", "Persuasi", "Mengajak pembaca berbuat. Argumentasi berhenti pada meyakinkan."],
    ["Karangan sudah selesai, amanat utamanya disebut apa?", "Tema", "Topik adalah pokok pembicaraan, judul adalah namanya."],
    ["BAB berapa yang hanya berisi teori rujukan?", "BAB II", "Tinjauan pustaka, tanpa hasil pengamatan."],
    ["Data berupa angka kuesioner diolah dengan statistik. Kualitatif atau kuantitatif?", "Kuantitatif", "Menguji hubungan antarvariabel."],
    ["Sumber yang sama persis dengan catatan kaki tepat di atasnya ditulis apa?", "Ibid.", "Kalau sudah diselingi sumber lain, op. cit."],
    ["Nama “Surahmat” di daftar pustaka ditulis bagaimana?", "Surahmat", "Nama satu kata tidak dibalik."]
  ])
];

const cheatsheet = [
  tbl("Lembar Utama", "Penanda Cepat Jenis Paragraf", ["Kalau menemukan", "Berarti", "Golongan"], [
    ["Gagasan umum di kalimat pertama", "Deduktif", "Letak"],
    ["Ditutup <em>jadi</em>, <em>dengan demikian</em>", "Induktif (cek juga campuran)", "Letak"],
    ["Alasan dan bukti untuk pendapat", "Argumentasi", "Isi"],
    ["Langkah, tahap, atau definisi", "Eksposisi", "Isi"],
    ["<em>Mari</em>, <em>ayo</em>, <em>sebaiknya</em>", "Persuasi", "Isi"],
    ["Fakta sejenis lalu simpulan", "Generalisasi", "Teknik"],
    ["<em>Sama halnya dengan</em>", "Analogi", "Teknik"],
    ["<em>Dikelompokkan menjadi</em>, <em>terdiri atas</em>", "Klasifikasi", "Teknik"],
    ["Akibat disebut lebih dulu, lalu <em>disebabkan oleh</em>", "Akibat-sebab", "Teknik"]
  ]),
  tbl("Sistematika", "Makalah dan Skripsi", ["Bagian", "Makalah", "Skripsi"], [
    ["Awal", "Pendahuluan", "BAB I Pendahuluan"], ["Teori", "Menyatu di pembahasan", "BAB II Tinjauan pustaka"], ["Cara", "-", "BAB III Metode penelitian"], ["Isi", "Pembahasan", "BAB IV Hasil dan pembahasan"], ["Akhir", "Penutup, daftar pustaka", "BAB V Penutup, daftar pustaka"]
  ]),
  tbl("Kutipan", "Langsung atau Tidak Langsung", ["", "Langsung pendek", "Langsung panjang", "Tidak langsung"], [
    ["Isi", "Sama persis", "Sama persis", "Bahasa sendiri"], ["Panjang", "Kurang dari 4 baris", "4 baris atau lebih", "Bebas"], ["Letak", "Menyatu", "Terpisah, menjorok 5–7 ketukan", "Menyatu"], ["Tanda petik", "Wajib", "Boleh ada, boleh tidak", "Tidak ada"]
  ]),
  tbl("Referensi", "Urutan Penulisan", ["Tempat", "Urutan", "Nama"], [
    ["Bodynote", "Nama belakang, tahun: halaman", "Nama belakang saja"],
    ["Footnote", "Nama, judul, kota, penerbit, tahun, halaman", "Lengkap, tidak dibalik"],
    ["Daftar pustaka", "Nama. Tahun. Judul. Kota: Penerbit.", "Dibalik, tanpa gelar"]
  ], [brs("Letak tahun", 1, "Posisi tahun berbeda", "Di footnote tahun ditulis di belakang (sesudah penerbit), di daftar pustaka langsung sesudah nama.")]),
  tbl("Pasangan yang Mirip", "Bedanya dalam Satu Baris", ["Ini", "Itu", "Pembeda"], [
    ["Deskriptif", "Deskripsi", "Tanpa kalimat utama, atau menggambarkan objek"],
    ["Argumentasi", "Persuasi", "Meyakinkan, atau mengajak"],
    ["Analogi", "Perbandingan", "Menjelaskan yang asing lewat yang dikenal, atau mencari persamaan dan perbedaan"],
    ["Topik", "Tema", "Pokok pembicaraan, atau amanat utama"],
    ["Topik", "Tesis", "Frasa, atau pernyataan sikap yang bisa dibantah"],
    ["Bukti", "Tafsiran", "Data dari sumber, atau penjelasan artinya bagi klaim"],
    ["Revisi", "Uji baca", "Isi dan susunan, atau salah ketik dan tanda baca"],
    ["Ibid.", "Op. cit.", "Sumber tepat di atasnya, atau sudah diselingi"],
    ["Kata baku", "Tidak baku", "analisis, praktik, risiko, atau analisa, praktek, resiko"]
  ])
];

const I = ["Argumentasi", "Eksposisi", "Deskripsi", "Persuasi", "Narasi"], T = ["Analogi", "Klasifikasi", "Kronologi", "Akibat-sebab", "Generalisasi", "Definisi"];
const sumber = (label, pola) => ({ ...LAB.pustaka.presets.find(p => pola.test(p.label)), label });
const BUATAN = "Contoh latihan (bukan dari modul)";
const simulator = [
  { ...LAB.paragraf, label: "Simulator • Letak Kalimat Utama", title: "Paragraf Baru: Temukan Kalimat Utamanya",
    desc: "Klik kalimat yang memuat gagasan umum, lalu tentukan jenis paragrafnya dari letak kalimat itu. Kelima paragraf ini tidak ada di P9.", items: [
    { jenis: "induktif", utama: [4], src: BUATAN, kal: ["Ponsel yang diletakkan di samping bantal sering dibuka lagi sebelum tidur.", "Cahaya layarnya membuat mata sulit beristirahat.", "Notifikasi yang masuk juga memecah waktu tidur.", "Pagi harinya tubuh terasa kurang segar.", "Oleh karena itu, ponsel sebaiknya dijauhkan dari tempat tidur."], teknik: "khusus-umum.", note: "Kalimat 1–4 adalah alasan, kalimat 5 menyimpulkannya." },
    { jenis: "deduktif", utama: [0], src: BUATAN, kal: ["Perpustakaan digital memudahkan mahasiswa jarak jauh mencari referensi.", "Koleksinya dapat dibuka kapan saja tanpa datang ke kampus.", "Pencarian judul hanya membutuhkan kata kunci.", "Beberapa buku bahkan dapat diunduh untuk dibaca tanpa internet."], note: "Setiap kalimat sesudahnya bisa diawali kata “buktinya”." },
    { jenis: "campuran", utama: [0, 4], src: BUATAN, kal: ["Membuat kerangka sebelum menulis menghemat waktu.", "Penulis sudah tahu bagian apa yang akan dibahas.", "Bahan yang tidak dipakai dapat disisihkan sejak awal.", "Urutan gagasan pun tidak perlu dibongkar di tengah jalan.", "Jelaslah bahwa kerangka membuat proses menulis lebih cepat."], note: "Kalimat 5 mengulang gagasan kalimat 1 dengan kata lain. Kalau hanya melihat kalimat penutup, mudah terkecoh menjawab induktif." },
    { jenis: "ineratif", utama: [2], src: BUATAN, kal: ["Setiap akhir pekan antrean di loket mencapai pintu masuk.", "Sebagian pengunjung pulang karena terlalu lama menunggu.", "Museum itu membutuhkan pemesanan tiket secara daring.", "Pengunjung dapat memilih jam kedatangan dari rumah.", "Petugas juga dapat mengatur jumlah orang di setiap ruang."], note: "Dua kalimat pertama menunjukkan masalah, dua kalimat terakhir merinci manfaat." },
    { jenis: "deskriptif", utama: [], src: BUATAN, kal: ["Ruang baca itu berada di lantai dua.", "Dindingnya berwarna krem dengan jendela besar di sisi timur.", "Enam meja kayu tersusun dalam dua baris.", "Di sudut ruangan terdapat rak setinggi dua meter."], note: "Tidak ada kalimat yang dijelaskan oleh kalimat lain. Semua sama penting." }
  ] },
  ex("Latihan 1 • Isi dan Teknik", "Dua Pertanyaan untuk Satu Paragraf", ["Paragraf", "Menurut isi", "Teknik"], [
    ["Sampah rumah tangga dikelompokkan menjadi tiga, yaitu organik, anorganik, dan berbahaya. Setiap kelompok dibuang di wadah berbeda.", [I, "Eksposisi"], [T, "Klasifikasi"], "Menjelaskan dengan mengelompokkan."],
    ["Banyak tanaman di kebun itu layu. Daunnya menguning dan tanahnya retak. Keadaan ini disebabkan oleh kemarau yang lebih panjang daripada biasanya.", [I, "Eksposisi"], [T, "Akibat-sebab"], "Akibat disebut lebih dulu, penyebabnya di akhir."],
    ["Dini hari Bagas berangkat ke stasiun. Kemudian kereta tiba terlambat dua jam. Sesampainya di kota tujuan, hujan turun deras.", [I, "Narasi"], [T, "Kronologi"], "Ada tokoh, peristiwa, dan urutan waktu."],
    ["Membaca tanpa mencatat sama halnya dengan menimba air memakai ember bocor. Airnya terangkat, tetapi hanya sedikit yang tersisa.", [I, "Eksposisi"], [T, "Analogi"], "Hal yang dijelaskan dipadankan dengan hal yang sudah dikenal."]
  ]),
  { ...LAB.judul, title: "Rapikan Judul Sebelum Dikumpulkan", contoh: [
    { label: "Judul 1", t: "Analisa Pengaruh Media Sosial Terhadap Minat Baca Mahasiswa." },
    { label: "Judul 2", t: "Pemanfaatan Limbah Kulit Pisang Sebagai Pupuk Non Kimia" },
    { label: "Judul 3", t: "Peningkatan aktifitas belajar dengan Metoda Diskusi" },
    { label: "Judul 4", t: "Resiko Penggunaan Kata Sandi Yang Sama Di Banyak Aplikasi" }
  ] },
  { ...LAB.pustaka, title: "Dari Data Sumber ke Daftar Pustaka", labelContoh: "Contoh sumber",
    desc: "Isi data buku, jurnal, atau situs, lalu bandingkan bentuknya di daftar pustaka, bodynote, dan footnote.", presets: [
    { label: "Satu penulis", v: { jenis: "buku", penulis: "Gorys Keraf", tahun: "2004", judul: "Komposisi", kota: "Ende", penerbit: "Nusa Indah", hlm: "121" } },
    { label: "Dua penulis", v: { jenis: "buku", penulis: "Abdul Chaer\nLeonie Agustina", tahun: "2004", judul: "Sosiolinguistik: Perkenalan Awal", kota: "Jakarta", penerbit: "Rineka Cipta", hlm: "69" } },
    sumber("Tiga penulis", /tiga penulis/), sumber("Jurnal", /jurnal/), sumber("Internet", /internet/)
  ] },
  det("Latihan 2 • Sunting Karya Tulis", "Satu Naskah, Tujuh Perbaikan", "Naskah pendek ini memuat kesalahan dari P9, P10, dan P11. Temukan alasannya sebelum mengeklik.", ["Bagian", "Tertulis di naskah"], [
    ["Judul", "Pengaruh Kebiasaan Mencatat Terhadap Pemahaman Materi."],
    ["Rumusan masalah", "Kebiasaan mencatat mahasiswa kuliah daring."],
    ["Tujuan", "Bagaimana pengaruh mencatat terhadap pemahaman?"],
    ["Kutipan", "Menurut Keraf (2004: 121) menjelaskan bahwa kerangka membantu penulis."],
    ["Kutipan langsung pendek", "Kerangka karangan adalah rencana kerja (Keraf, 2004: 121). <em>(disalin persis dari sumber)</em>"],
    ["Daftar pustaka", "Gorys Keraf. 2004. <em>Komposisi</em>. Nusa Indah: Ende."],
    ["Simpulan", "Menambahkan topik baru yang belum dibahas."]
  ], [
    [0, 1, "Pengaruh Kebiasaan Mencatat terhadap Pemahaman Materi", "<em>terhadap</em> adalah kata tugas, dan judul tidak diakhiri titik."],
    [1, 1, "Bagaimana kebiasaan mencatat mahasiswa kuliah daring?", "Rumusan masalah ditulis sebagai pertanyaan."],
    [2, 1, "Untuk mengetahui pengaruh mencatat terhadap pemahaman.", "Yang bertanya adalah rumusan masalah. Tujuan berupa pernyataan."],
    [3, 1, "Menurut Keraf (2004: 121), kerangka membantu penulis.", "<em>Menurut</em> dan <em>menjelaskan</em> tidak dipakai bersamaan."],
    [4, 1, "“Kerangka karangan adalah rencana kerja” (Keraf, 2004: 121).", "Kutipan langsung pendek wajib diapit tanda petik."],
    [5, 1, "Keraf, Gorys. 2004. <em>Komposisi</em>. Ende: Nusa Indah.", "Nama dibalik, dan kota ditulis sebelum penerbit."],
    [6, 1, "Menjawab setiap rumusan masalah secara berurutan.", "Simpulan tidak memuat pembahasan baru."]
  ])
];

const flashcards = [
  K("Paragraf", "Tiga cara menggolongkan paragraf?", "Menurut letak kalimat utama, menurut isi, dan menurut teknik pengembangan."),
  K("Paragraf", "Cara menguji sebuah kalimat penjelas?", "Coba awali dengan “misalnya” atau “buktinya”. Kalau cocok, itu kalimat penjelas."),
  K("Paragraf", "Induktif dan campuran sama-sama ditutup simpulan. Bedanya?", "Campuran juga memuat gagasan umum yang sama di awal paragraf."),
  K("KTI", "Hubungan rumusan masalah, tujuan, dan simpulan?", "Jumlah dan urutannya sejajar: rumusan bertanya, tujuan menyatakan, simpulan menjawab."),
  K("KTI", "Lima bab skripsi?", "Pendahuluan, tinjauan pustaka, metode penelitian, hasil dan pembahasan, penutup."),
  K("KTI", "Topik, tema, judul?", "Pokok pembicaraan, amanat utama, nama karangan."),
  K("Judul", "Kata apa yang ditulis huruf kecil di tengah judul?", "Kata tugas: di, ke, dari, dan, yang, untuk, sebagai, dengan, terhadap, pada."),
  K("Kutipan", "Kapan tanda petik wajib?", "Pada kutipan langsung pendek (kurang dari 4 baris)."),
  K("Kutipan", "Tiga unsur yang selalu disebut?", "Nama belakang penulis, tahun terbit, halaman."),
  K("Referensi", "Di mana nama penulis dibalik?", "Hanya di daftar pustaka. Di footnote ditulis biasa."),
  K("Referensi", "Kota atau penerbit dulu?", "Kota dulu, lalu titik dua, lalu penerbit."),
  K("Esai", "Lima unsur paragraf argumentasi?", "Klaim, alasan, bukti dengan sitasi, tafsiran, penegas."),
  K("Esai", "Urutan merevisi?", "Isi, paragraf, kalimat, lalu ejaan."),
  K("Esai", "Tiga unsur utama argumen?", "Klaim, data, dan penghubung yang menjelaskan mengapa data mendukung klaim."),
  K("Referensi", "Kutipan dari sumber kedua?", "Penulis asli (dalam penulis buku yang dibaca, tahun: halaman).")
];

const lintas = [
  Q("Paragraf memuat tiga fakta sejenis, lalu ditutup “Dengan demikian, …” yang menyimpulkan semuanya. Letak kalimat utama dan tekniknya adalah…", ["Induktif, generalisasi", "Deduktif, contoh", "Ineratif, analogi", "Deskriptif, klasifikasi"], 0, "Simpulan di akhir = induktif, fakta sejenis menuju simpulan umum = generalisasi."),
  Q("Rumusan masalah sebuah makalah ada tiga. Jumlah tujuan dan jawaban di simpulan sebaiknya…", ["Tiga tujuan dan tiga jawaban", "Satu tujuan dan satu jawaban", "Tiga tujuan dan satu jawaban", "Bebas, tidak berhubungan"], 0, "Ketiganya sejajar."),
  Q("Penulisan daftar pustaka yang benar untuk buku <em>Komposisi</em> karya Gorys Keraf adalah…", ["Keraf, Gorys. 2004. Komposisi. Ende: Nusa Indah.", "Gorys Keraf. 2004. Komposisi. Ende: Nusa Indah.", "Keraf, Gorys. Komposisi. 2004. Nusa Indah: Ende.", "Keraf, G. Komposisi. Ende, 2004: 121."], 0, "Nama dibalik, tahun, judul, kota: penerbit. Halaman tidak ditulis."),
  Q("Judul yang penulisannya sudah benar adalah…", ["Pemanfaatan Limbah Kulit Pisang sebagai Pupuk", "Pemanfaatan Limbah Kulit Pisang Sebagai Pupuk", "Pemanfaatan limbah kulit pisang sebagai pupuk.", "Pemanfaatan Limbah kulit Pisang sebagai Pupuk"], 0, "Kata <em>sebagai</em> huruf kecil, kata lain kapital, tanpa titik."),
  Q("Paragraf latar belakang diakhiri “Mari kita dukung gerakan ini.” Dalam karya ilmiah kalimat itu kurang tepat karena…", ["Bersifat persuasi, bukan menyajikan fakta dan masalah", "Tidak memakai tanda petik", "Terlalu pendek untuk paragraf", "Harus ditulis di daftar pustaka"], 0, "Latar belakang memuat alasan dan keadaan nyata, bukan ajakan."),
  Q("Mahasiswa menulis ulang pendapat seorang ahli dengan bahasanya sendiri. Yang masih wajib dicantumkan adalah…", ["Sumbernya", "Tanda petik", "Seluruh kalimat asli", "Riwayat hidup ahli"], 0, "Itu kutipan tidak langsung. Tanda petik tidak perlu, sumber tetap wajib."),
  Q("Peneliti mewawancarai lima pedagang untuk memahami pengalaman mereka tanpa olah statistik. Hasil wawancara dibahas di…", ["Penelitian kualitatif, BAB IV", "Penelitian kuantitatif, BAB II", "Penelitian kualitatif, BAB II", "Penelitian kuantitatif, BAB V"], 0, "Tanpa statistik = kualitatif. Hasil dan pembahasan ada di BAB IV."),
  Q("Kalimat pengutipan yang benar adalah…", ["Menurut Keraf (2004: 121), kerangka memudahkan penulis.", "Menurut Keraf (2004: 121) menjelaskan bahwa kerangka memudahkan penulis.", "Menurut (Keraf, 2004: 121) kerangka memudahkan penulis.", "Gorys Keraf, 2004: 121 menjelaskan, kerangka memudahkan penulis."], 0, "Sesudah “menurut X,” langsung isi pendapatnya."),
  Q("“Deskriptif” dan “deskripsi” berbeda karena…", ["Deskriptif menurut letak kalimat utama, deskripsi menurut isi", "Deskriptif menurut isi, deskripsi menurut teknik", "Keduanya sama persis", "Deskripsi tidak punya kalimat penjelas"], 0, "Paragraf deskriptif tidak memiliki kalimat utama karena semua kalimatnya sama penting."),
  Q("Sebuah paragraf isi berhenti tepat sesudah kutipan. Unsur yang belum ada adalah…", ["Tafsiran", "Bukti", "Sitasi", "Klaim"], 0, "Kutipan sudah menjadi bukti. Yang belum ada adalah penjelasan artinya bagi klaim."),
  Q("“Dua teman saya lulus tanpa mencatat, jadi mencatat tidak berguna.” Sesat pikir ini disebut…", ["Generalisasi terburu-buru", "Menyerang orang", "Dilema palsu", "Ikut banyak orang"], 0, "Simpulan tentang semua orang diambil dari dua contoh."),
  Q("Catatan kaki nomor 3 merujuk sumber yang sama dengan nomor 1, sedangkan nomor 2 merujuk sumber lain. Bentuk singkatnya adalah…", ["Op. cit.", "Ibid.", "Et al.", "Sic"], 0, "Ibid. hanya untuk sumber tepat di atasnya.")
];

module.exports = {
  inti,
  hero: { title: "Dari Paragraf sampai Esai Jadi", text: "Menyusun <strong>paragraf</strong>, menata <strong>karya tulis</strong>, mencantumkan <strong>sumber</strong>, lalu menulis dan merevisi <strong>esai argumentasi</strong>." },
  materi, cheatsheet, simulator, flashcards, lintas,
  ringkasan: `🔎 Kalimat utama = kalimat yang dijelaskan kalimat lain. Letak: awal, akhir, tengah, awal+akhir, tidak ada
🗂️ Satu paragraf punya 3 nama: menurut letak, isi, dan teknik
📐 Rumusan (tanya) = tujuan (pernyataan) = simpulan (jawaban), jumlah dan urutannya sejajar
✒️ Judul: kata tugas kecil, tanpa titik, kata baku
📚 Daftar pustaka: Nama dibalik. Tahun. Judul. Kota: Penerbit. • Footnote: nama tidak dibalik
📝 Esai: klaim, alasan, bukti, tafsiran, penegas • revisi: isi → paragraf → kalimat → ejaan
💬 Kutipan pendek (<4 baris) wajib tanda petik • parafrase tetap menyebut sumber`
};
