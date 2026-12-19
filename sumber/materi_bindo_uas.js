// Materi Lengkap Bahasa Indonesia P9–P11 (menuju UAS).
// Sumber: modul P9-indo (BAB 6 paragraf), P10-indo (BAB 7 penulisan KTI), P11-indo (BAB 8 pemahaman KTI),
// dan P11-metode indo (metode penulisan referensi). Tambahan di luar modul ditandai ➕.
// Gaya: setiap istilah dijelaskan artinya, kapan dipakai, contohnya, dan kekeliruan yang sering terjadi.
const { box, arrow, svg, text, diagram } = require("./svg.js");
const A = (title, html, label) => ({ type: "article", label, title, html });
const tip = (heading, html, tone) => ({ type: "callout", tone: tone || "tip", heading, html });
const tbl = (title, headers, rows, modes, label, note) => ({ type: "table", label: label || "Tabel Interaktif", title, headers, rows, modes: modes || [], defaultNote: note });
const rv = (label, title, items) => ({ type: "reveal", label, title, items });

// ================= P9 =================
// Lima baris paragraf: kotak kuning = kalimat utama
const baris = (y, id, label, warna) => {
  const w = 64, g = 8, x0 = 230;
  return box(10, y, 200, 44, label, "slate", id, { size: 14 }) + warna.map((u, i) => box(x0 + i * (w + g), y + 6, w, 32, u ? "utama" : "", u ? "amber" : "white", null, { size: 11, r: 6 })).join("");
};
const letakDiagram = diagram({
  label: "Diagram Interaktif", title: "Di Mana Kalimat Utamanya?", desc: "Setiap baris = satu paragraf, setiap kotak = satu kalimat. Kotak kuning = kalimat utama. Klik nama jenisnya.", minw: 560,
  svg: svg(620, 300,
    baris(10, "ded", "Deduktif", [1, 0, 0, 0, 0]) + baris(68, "ind", "Induktif", [0, 0, 0, 0, 1]) + baris(126, "ine", "Ineratif", [0, 0, 1, 0, 0]) +
    baris(184, "cam", "Campuran", [1, 0, 0, 0, 1]) + baris(242, "des", "Deskriptif", [0, 0, 0, 0, 0])
  ),
  parts: [
    { id: "ded", label: "Deduktif", title: "Deduktif: umum → khusus", text: "Kalimat utama di awal, berupa pernyataan umum yang maknanya menyeluruh. Kalimat sesudahnya merinci. <strong>Kapan dipakai:</strong> saat pembaca perlu langsung tahu intinya, misalnya pembuka bab atau paragraf pembahasan. <strong>Kekeliruan:</strong> menganggap kalimat pertama selalu kalimat utama. Di paragraf ineratif, kalimat pertama justru penjelas." },
    { id: "ind", label: "Induktif", title: "Induktif: khusus → umum", text: "Kalimat utama di akhir, berupa simpulan. Penanda: <em>jadi, dengan demikian, oleh sebab itu, hal itulah</em>. <strong>Kapan dipakai:</strong> saat ingin membangun alasan dulu, misalnya paragraf argumentasi. <strong>Kekeliruan:</strong> semua kalimat yang diawali “oleh karena itu” dianggap kalimat utama, padahal bisa saja hanya akibat kecil di tengah paragraf." },
    { id: "ine", label: "Ineratif", title: "Ineratif: kalimat utama di tengah", text: "Diawali dan diakhiri kalimat penjelas. Paling sulit dikenali karena tidak ada penanda posisi. Uji: kalimat mana yang dijelaskan oleh kalimat sebelum <em>dan</em> sesudahnya?" },
    { id: "cam", label: "Campuran", title: "Variatif/campuran: awal dan akhir", text: "Gagasan umum muncul dua kali: sebagai pembuka dan sebagai simpulan (contoh modul: “Manfaat daun kelor … tidak perlu diragukan lagi” … “Tak dapat dipungkiri, daun kelor memang memiliki banyak manfaat …”). Kalimat akhir biasanya mengulang dengan kata berbeda." },
    { id: "des", label: "Deskriptif", title: "Deskriptif: tanpa kalimat utama", text: "Semua kalimat adalah kalimat inti yang sama penting. Contoh modul: ciri-ciri tanaman kelor (batang, cabang, daun, buah, akar). <strong>Jangan tertukar</strong> dengan paragraf <em>deskripsi</em> (penggolongan menurut isi)." }
  ]
});

// ================= P10 =================
const selarasDiagram = diagram({
  label: "Diagram Interaktif", title: "Benang Merah Makalah", desc: "Rumusan masalah menjadi poros: tujuan, pembahasan, dan simpulan harus menjawab hal yang sama. Klik setiap kotak.", minw: 560,
  svg: svg(720, 250,
    box(10, 95, 130, 60, "Latar|belakang", "slate", "lb", { size: 14 }) + arrow(140, 125, 168, 125) +
    box(170, 95, 130, 60, "Rumusan|masalah", "amber", "rm", { size: 14 }) +
    arrow(300, 110, 368, 50) + arrow(300, 125, 368, 125) + arrow(300, 140, 368, 200) +
    box(370, 20, 150, 56, "Tujuan", "sky", "tj", { size: 14 }) + box(370, 97, 150, 56, "Pembahasan|(Bab IV)", "violet", "pb", { size: 14 }) + box(370, 174, 150, 56, "Simpulan", "emerald", "sp", { size: 14 }) +
    arrow(520, 202, 568, 202) + box(570, 174, 140, 56, "Saran", "emerald", "sr", { size: 14 }) +
    text(600, 70, "jumlah sama", { size: 12, color: "#475569" }) + text(600, 125, "urutan sama", { size: 12, color: "#475569" })
  ),
  parts: [
    { id: "lb", label: "Latar belakang", title: "Latar belakang: mengapa topik ini penting", text: "Berisi keadaan nyata dan masalah yang membuat tema perlu dibahas, <strong>ditentukan sendiri dari pemikiran dan pengamatan</strong>. Pola yang aman: fakta/keadaan → celah masalah → alasan memilih tema. <strong>Kekeliruan:</strong> berisi definisi (itu untuk dasar teori), pujian (“sangat efektif”), atau hasil yang diharapkan." },
    { id: "rm", label: "Rumusan masalah", title: "Rumusan masalah: pertanyaan yang akan dijawab", text: "Kalimat tanya dengan <em>bagaimana, apa, mengapa</em>, mengikuti inti tema/judul. Untuk karya tulis penelitian, rumusan tidak lagi menanyakan definisi, tetapi proses dan pengaruh. <strong>Kekeliruan:</strong> pertanyaan ya/tidak (“Apakah … dapat …?”) yang jawabannya sempit, atau pertanyaan yang keluar dari tema." },
    { id: "tj", label: "Tujuan", title: "Tujuan: rumusan masalah dalam bentuk pernyataan", text: "“Bagaimana pemanfaatan X?” → “Untuk mengetahui pemanfaatan X.” Jumlah dan urutannya sejajar dengan rumusan masalah. Di contoh makalah modul, urutan tujuan 1 dan 2 tertukar dengan rumusan 1 dan 2; sebaiknya disejajarkan." },
    { id: "pb", label: "Pembahasan", title: "Pembahasan: menjawab satu per satu", text: "Jumlah penjelasan sesuai jumlah rumusan masalah. Pada makalah, pembahasan berisi penjelasan + kutipan teori (bodynote atau footnote). Pada skripsi, hasil dan pembahasan ada di Bab IV, sedangkan teori di Bab II." },
    { id: "sp", label: "Simpulan", title: "Simpulan: jawaban rumusan masalah", text: "Satu rumusan → satu jawaban. Tiga rumusan → tiga jawaban. Simpulan diambil dari pembahasan, bukan informasi baru. <strong>Kekeliruan:</strong> simpulan berisi ringkasan bab atau harapan." },
    { id: "sr", label: "Saran", title: "Saran: aplikatif dan teknis", text: "Pendapat penulis yang sesuai simpulan, ditujukan kepada pihak yang bisa memakai hasilnya. Lemah: “Semoga bermanfaat.” Kuat: “Pengajar dapat memakai daftar kata bunyi nasal untuk latihan pelafalan.”" }
  ]
});

// ================= P11 =================
const alurKutip = diagram({
  label: "Diagram Interaktif", title: "Satu Sumber, Tiga Tempat Penulisan", desc: "Sumber yang sama ditulis berbeda di teks, di catatan kaki, dan di daftar pustaka. Klik setiap kotak.", minw: 560,
  svg: svg(720, 240,
    box(250, 10, 220, 60, "Buku yang dibaca|Fathur Rokhman & Surahmat, 2020", "slate", "src", { size: 13 }) +
    arrow(300, 70, 110, 128) + arrow(360, 70, 360, 128) + arrow(420, 70, 610, 128) +
    box(10, 130, 210, 90, "Bodynote|Rokhman dan Surahmat|(2020: 15)", "amber", "bn", { size: 13 }) +
    box(255, 130, 210, 90, "Footnote|Fathur Rokhman dan Surahmat,|judul, (Jakarta: …, 2020), hlm. 15", "sky", "fn", { size: 12 }) +
    box(500, 130, 210, 90, "Daftar pustaka|Rokhman, Fathur dan Surahmat.|2020. Judul. Jakarta: Bumi Aksara.", "emerald", "dp", { size: 12 })
  ),
  parts: [
    { id: "src", label: "Sumber", title: "Data sumber yang perlu dicatat sejak membaca", text: "Nama penulis, tahun, judul, kota terbit, penerbit, dan halaman yang dikutip. Untuk jurnal: nama jurnal, volume, nomor, halaman. Untuk internet: alamat dan tanggal akses. Mencatat sejak awal mencegah kutipan tanpa sumber." },
    { id: "bn", label: "Bodynote", title: "Bodynote (catatan tengah): di dalam kalimat", text: "<strong>Nama belakang saja</strong> + tahun + halaman. Tiga pola: Menurut Rokhman dan Surahmat (2020: 15), … / Rokhman dan Surahmat (2020: 15) menjelaskan bahwa … / … (Rokhman dan Surahmat, 2020: 15)." },
    { id: "fn", label: "Footnote", title: "Footnote (catatan kaki): di bawah halaman", text: "Di kalimat hanya ada angka kecil di kanan atas. Di bawah halaman: <strong>nama lengkap tidak dibalik</strong>, judul (miring), (kota: penerbit, tahun), halaman. Pemakaian berikutnya: <em>Ibid.</em> atau <em>op. cit.</em>" },
    { id: "dp", label: "Daftar pustaka", title: "Daftar pustaka: di akhir tulisan", text: "<strong>Nama dibalik</strong>, gelar dibuang, lalu tahun, judul (miring), kota: penerbit. Tanpa halaman kutipan. Semua sumber yang dikutip wajib ada di sini, dan sebaliknya." }
  ]
});

module.exports = {
  p9: [
    A("Apa Itu Paragraf?", `<p><strong>Paragraf</strong> adalah bagian karangan yang terdiri atas beberapa kalimat yang berkaitan secara utuh dan padu serta membentuk <strong>satu kesatuan pikiran</strong>. Penulisan paragraf dimulai dengan garis baru yang dimajukan (<em>indentation</em>, Tarigan 2008), atau ditulis sejajar tetapi diberi jarak dengan paragraf lain.</p>
<p>Secara lahiriah, paragraf punya empat bagian:</p>
<ul>
<li><strong>Kalimat topik/kalimat utama</strong>: memuat gagasan pokok. Biasanya paling umum dan bisa berdiri sendiri.</li>
<li><strong>Kalimat penjelas</strong>: merinci, memberi contoh, alasan, atau data untuk kalimat utama.</li>
<li><strong>Kalimat penegas</strong>: menegaskan kembali gagasan, biasanya di akhir.</li>
<li><strong>Penghubung antarkalimat</strong>: kata atau frasa yang menyambungkan kalimat (tak hanya itu, selain itu, oleh karena itu).</li>
</ul>
<p>Dari bentuknya (Ermanto dan Emidar, 2018), paragraf yang terdiri atas beberapa kalimat disebut <strong>paragraf sempurna</strong>, sedangkan yang hanya satu kalimat disebut <strong>paragraf sederhana</strong>. Beberapa paragraf yang tergabung menjadi satu teks disebut <strong>wacana</strong>.</p>`, "Bagian 1"),
    tip("Hubungannya dengan Tugas 1", "Catatan koreksi Tugas 1 meminta setiap paragraf minimal tiga kalimat: <strong>utama, penjelas, penegas</strong>. Ketiganya adalah bagian paragraf dari modul ini. Paragraf satu kalimat (paragraf sederhana) tidak dipakai di karya tulis akademik.", "info"),
    A("Tiga Syarat Paragraf yang Baik", `<p>Modul menyebut tiga syarat yang <strong>wajib</strong> dipenuhi agar paragraf padu.</p>
<p><strong>1. Kepaduan</strong> = kekompakan hubungan antara satu kalimat dengan kalimat lain. Dibentuk dengan empat unsur:</p>
<ul>
<li><strong>Repetisi kata kunci</strong>: mengulang kata inti (daun kelor … daun kelor …).</li>
<li><strong>Kata ganti</strong>: <em>ia, mereka, -nya, ini, itu, tanaman ini</em> merujuk hal yang sudah disebut.</li>
<li><strong>Kata transisi</strong>: <em>selain itu, tak hanya itu, akibatnya, oleh karena itu, kemudian</em>.</li>
<li><strong>Urutan isi</strong>: kalimat disusun runtut (waktu, umum-khusus, sebab-akibat).</li>
</ul>
<p><strong>2. Kesatuan</strong> = semua kalimat mendukung <strong>satu</strong> pikiran utama. Kalimat yang membahas hal lain, walaupun benar, merusak kesatuan.</p>
<p><strong>3. Kelengkapan</strong> = pembicaraan tuntas: ada cukup kalimat penjelas yang menunjang kalimat topik.</p>`, "Bagian 2"),
    tbl("Contoh Pelanggaran Setiap Syarat", ["Syarat", "Contoh yang melanggar", "Perbaikannya"], [
      ["Kepaduan", "Aplikasi kasir mencatat transaksi. Laporan bisa dicetak. Stok terpantau. (kalimat berdiri sendiri-sendiri)", "Aplikasi kasir mencatat setiap transaksi. <strong>Dari catatan itu</strong>, laporan harian dapat dicetak. <strong>Selain itu</strong>, stok barang ikut terpantau."],
      ["Kesatuan", "… laporan harian dapat dicetak. <strong>Harga ponsel pintar terus naik setiap tahun.</strong> …", "Hapus kalimat yang keluar topik, atau pindahkan ke paragraf lain yang membahasnya."],
      ["Kelengkapan", "Aplikasi kasir bermanfaat bagi usaha kecil. Banyak yang sudah memakainya.", "Tambahkan kalimat penjelas: apa saja manfaatnya, contoh, data, atau alasannya."]
    ], [{ label: "Kohesi dan koherensi", target: "col", col: 0, title: "Istilah di latihan soal", text: "Latihan no. 2 memakai istilah <strong>kohesi, koherensi, kelengkapan</strong>. Ringkasan modul memasangkan kesatuan = kohesi dan kepaduan = koherensi. ➕ Buku lain ada yang memasangkan sebaliknya; dalam linguistik, kohesi = keterkaitan bentuk (kata ganti, transisi, repetisi), koherensi = keterkaitan makna. Untuk soal modul ini, hafalkan tiga kata kuncinya." }]),
    A("Jenis Paragraf Menurut Letak Kalimat Utama", `<p>Penggolongan pertama didasarkan pada <strong>di mana kalimat utama berada</strong>. Caranya selalu dua langkah: <strong>temukan kalimat utama dulu</strong>, baru lihat posisinya.</p>
<p>Cara menemukan kalimat utama: tanyakan pada setiap kalimat, “apakah kalimat-kalimat lain menjelaskan kalimat ini?”. Kalimat utama adalah yang <em>dijelaskan</em>, bukan yang <em>menjelaskan</em>. Ciri lain: kalimat utama bisa berdiri sendiri tanpa kata rujukan (tidak diawali “hal ini”, “tak hanya itu”), dan maknanya mencakup kalimat lain.</p>`, "Bagian 3"),
    letakDiagram,
    tip("Kekeliruan yang sering terjadi", "<ul><li><strong>Kalimat pertama otomatis dianggap kalimat utama.</strong> Di paragraf induktif dan ineratif, kalimat pertama adalah penjelas.</li><li><strong>Kalimat yang diawali “Tak hanya itu” atau “Hal ini” dianggap kalimat utama.</strong> Kata rujukan menandakan kalimat itu menyambung kalimat lain, jadi biasanya penjelas.</li><li><strong>Deskriptif dan deskripsi tertukar.</strong> Deskriptif = tanpa kalimat utama (letak); deskripsi = menggambarkan benda/tempat (isi).</li><li><strong>Contoh ineratif di modul</strong> dibuka “Tanaman ini …” padahal tanamannya belum disebut. Saat menulis sendiri, sebut dulu bendanya.</li></ul>", "warn"),
    A("Jenis Paragraf Menurut Isi", `<p>Penggolongan kedua didasarkan pada <strong>tujuan dan isi</strong> paragraf. Satu paragraf bisa sekaligus deduktif (letak) dan argumentasi (isi), karena penggolongannya berbeda.</p>`, "Bagian 4"),
    tbl("Lima Jenis Menurut Isi: Arti, Kapan Dipakai, Contoh", ["Jenis", "Artinya", "Kapan dipakai", "Contoh di modul", "Jangan tertukar dengan"], [
      ["Argumentasi", "Berisi pendapat tentang suatu masalah dari berbagai sudut pandang penulis", "Meyakinkan pembaca bahwa pendapat benar (pembahasan, opini)", "Peran orang tua dalam pembelajaran daring SD sangat besar …", "Persuasi: argumentasi tidak mengajak berbuat"],
      ["Eksposisi", "Menjelaskan tahapan proses suatu kegiatan secara sistematis, atau definisi istilah/ilmu", "Menerangkan cara kerja, prosedur, atau pengertian", "Flamboyan adalah tanaman … Delonix berasal dari kata Yunani …", "Deskripsi: eksposisi memberi informasi, bukan kesan indra"],
      ["Deskripsi", "Menggambarkan kondisi, letak, atau benda secara detail", "Membuat pembaca seolah melihat/mendengar sendiri", "Aku tinggal di rumah kecil dekat sawah … gemericik suara air irigasi …", "Paragraf deskriptif (tanpa kalimat utama)"],
      ["Persuasi", "Berisi ajakan agar pembaca mengikuti ajakan penulis", "Kampanye, imbauan, iklan layanan masyarakat", "… Oleh karena itu, mari tingkatkan kedisiplinan terhadap protokol kesehatan.", "Argumentasi: persuasi berakhir dengan ajakan"],
      ["Narasi", "Cerita yang dilengkapi peristiwa, tokoh, dan latar", "Cerpen, pengalaman, biografi", "Setengah berbisik, mereka bercerita … Muka ibu pun berubah pucat.", "Kronologi (teknik): narasi punya tokoh dan konflik"]
    ]),
    A("Teknik Pengembangan Paragraf", `<p>Penggolongan ketiga adalah <strong>cara gagasan utama dikembangkan</strong>. Modul menguraikan 12 teknik (pengantarnya menyebut 11). Kunci membedakannya: lihat <strong>hubungan antara kalimat utama dan kalimat penjelas</strong>.</p>`, "Bagian 5"),
    { type: "tabs", label: "Teknik Pengembangan • 12 Teknik", title: "Arti, Contoh dari Modul, dan Pembedanya", tabs: [
      { label: "Umum ↔ khusus", blocks: [tbl("Umum-khusus, khusus-umum, generalisasi", ["Teknik", "Artinya", "Contoh dari modul", "Pembeda"], [
        ["Umum-khusus", "Pikiran utama (umum) di awal, lalu pikiran penjelas (khusus)", "Aloe vera memiliki banyak manfaat → gel untuk luka bakar, lateks untuk sembelit, bahan kosmetik", "Bentuknya sama dengan paragraf deduktif"],
        ["Khusus-umum", "Pikiran penjelas dulu, pikiran utama di akhir", "Keterampilan menulis butuh grafologi, struktur, kosakata … Oleh karena itu, menulis dianggap paling sulit", "Rinciannya boleh beragam jenis"],
        ["Generalisasi", "Sejumlah fakta khusus yang <strong>mirip</strong> → kesimpulan umum", "Air, sirup, jus, kecap, minyak goreng membeku di freezer → benda cair membeku jika didinginkan", "Faktanya sejenis dan polanya berulang (… juga …, … pun …)"]
      ])] },
      { label: "Sebab ↔ akibat", blocks: [tbl("Sebab-akibat, akibat-sebab, sebab-akibat 1-akibat 2", ["Teknik", "Artinya", "Contoh dari modul", "Penanda"], [
        ["Sebab-akibat", "Peristiwa penyebab di awal, akibat di akhir", "Curah hujan tinggi, hutan gundul, bangunan di resapan, sampah → <strong>Hal inilah yang mengakibatkan banjir</strong>", "mengakibatkan, hal inilah, sehingga"],
        ["Akibat-sebab", "Akibat di awal, lalu penyebabnya", "<strong>Banjir sering terjadi</strong>. Hal ini disebabkan oleh curah hujan … hutan … sampah", "disebabkan oleh, karena, sebab"],
        ["Sebab-akibat 1-akibat 2", "Satu sebab → akibat pertama → akibat pertama memicu akibat kedua", "Harga minyak naik → biaya transportasi dan ongkos produksi naik → harga barang naik", "akibatnya … pula, rantai berurutan"]
      ], [{ label: "Salah ketik modul", target: "row", row: 1, title: "Definisi akibat-sebab", text: "Modul membuka uraian akibat-sebab dengan “Paragraf <strong>sebab-akibat</strong> dikembangkan dengan menuliskan peristiwa-peristiwa yang menjadi akibat …”. Yang dimaksud adalah <strong>akibat-sebab</strong>." }])] },
      { label: "Membandingkan", blocks: [tbl("Analogi dan perbandingan", ["Teknik", "Artinya", "Contoh dari modul", "Pembeda"], [
        ["Analogi", "Menjelaskan hal yang belum dikenal dengan membandingkannya dengan hal yang sudah dikenal", "Merawat tanaman hias sama halnya dengan merawat anak: perlu cinta, kasih sayang, dan asupan", "Dua hal <strong>berbeda jenis</strong>; tujuannya menjelaskan"],
        ["Perbandingan", "Mengungkapkan persamaan dan perbedaan dua objek atau lebih", "Tumbuhan (mangga, pepaya, pisang) memerlukan air; begitu pula binatang (sapi, kuda, kucing)", "Objeknya dibandingkan apa adanya; penanda: sebagaimana, begitu pula, berbeda dengan"]
      ])] },
      { label: "Menguraikan", blocks: [tbl("Definisi, contoh, klasifikasi, kronologi", ["Teknik", "Artinya", "Contoh dari modul", "Penanda"], [
        ["Definisi", "Memberi batasan tentang sesuatu, diuraikan dalam beberapa kalimat", "Limbah adalah buangan dari proses produksi … organik … anorganik …", "adalah, merupakan, diartikan sebagai"],
        ["Contoh", "Pernyataan diikuti rincian berupa contoh-contoh", "Limbah organik mudah diurai … seperti daun kering, sisa sayuran, kulit buah …", "seperti, misalnya, contohnya"],
        ["Klasifikasi", "Mengelompokkan suatu objek/bidang agar mudah dipahami", "Ilmu bahasa dikelompokkan menjadi sintaktik, fonologi, semantik", "dikelompokkan menjadi, terdiri atas, dibagi"],
        ["Kronologi", "Berdasarkan urutan waktu kejadian", "Dini hari Bu Ratna bangun … kemudian … sesampainya di pasar …", "lalu, kemudian, setelah itu, keterangan waktu"]
      ])] }
    ] },
    tip("Kekeliruan yang sering terjadi", "<ul><li><strong>Generalisasi vs khusus-umum.</strong> Keduanya diakhiri simpulan. Generalisasi menuntut fakta-fakta yang <em>sejenis</em> dan berpola sama (tembaga, besi, perak memuai). Khusus-umum rinciannya boleh beragam.</li><li><strong>Contoh vs klasifikasi.</strong> Contoh hanya menyebut anggota (daun kering, kulit buah). Klasifikasi membagi ke kelompok lalu menjelaskan setiap kelompok.</li><li><strong>Analogi vs perbandingan.</strong> Analogi memakai hal yang sudah akrab untuk menjelaskan hal lain (tanaman ↔ anak). Perbandingan membahas persamaan/perbedaan objeknya sendiri.</li><li><strong>Kronologi vs narasi.</strong> Kronologi adalah teknik (urutan waktu); narasi adalah jenis isi (cerita dengan tokoh dan latar).</li></ul>", "warn"),
    A("Kunci Latihan Soal Modul P9", `<p>Modul tidak menyertakan kunci. Berikut kunci yang disusun dari isi modul (semua soal ada di tab Kuis dengan penjelasannya):</p>
<p>1 D (paragraf) • 2 A (kohesi, koherensi, kelengkapan) • 3 E (kalimat menarik bukan unsur kepaduan) • 4 C (ineratif) • 5 B (induktif) • 6 B (induktif) • 7 D (sebab-akibat 1-akibat 2) • 8 A • 9 D (generalisasi) • 10 A.</p>
<p>Soal no. 10 meminta “kesimpulan” padahal paragrafnya deduktif dan tidak ditutup simpulan. A dipilih karena berupa kalimat utuh yang merangkum isi tentang PMI; B dan C hanya frasa topik.</p>`, "Bagian 6"),
    rv("Cek Pemahaman", "Jawab Dulu, Lalu Buka", [
      { prompt: "Kalimat pertama paragraf diawali “Tak hanya itu, …”. Mungkinkah itu kalimat utama?", answer: "Hampir pasti bukan.", reason: "“Tak hanya itu” merujuk hal yang sudah disebut, jadi kalimat itu melanjutkan kalimat lain (penjelas)." },
      { prompt: "Paragraf menyebut ciri-ciri sebuah benda satu per satu tanpa kalimat yang merangkum. Jenis menurut letak?", answer: "Deskriptif.", reason: "Tidak ada kalimat utama; semua kalimat inti." },
      { prompt: "“Akibatnya, harga barang menjadi tinggi pula.” Teknik apa yang paling mungkin?", answer: "Sebab-akibat 1-akibat 2.", reason: "“… pula” menandai akibat lanjutan dari akibat sebelumnya." },
      { prompt: "Kalimat yang benar tetapi membahas hal lain muncul di tengah paragraf. Syarat apa yang dilanggar?", answer: "Kesatuan.", reason: "Semua kalimat harus mendukung satu pikiran utama." }
    ])
  ],

  p10: [
    A("Apa Itu Karya Tulis Ilmiah?", `<p><strong>Karya tulis ilmiah (KTI)</strong> adalah karya tulis yang disusun berdasarkan proses <strong>pengamatan dan analisis mendalam</strong> terhadap suatu objek, berisi fakta dari hasil pengamatan atau penelitian, dan dilengkapi referensi teori yang relevan.</p>
<p>Bahasanya: <strong>kata baku, kalimat efektif, ejaan yang benar</strong>, serta jelas, lugas, dan logis. Sistematikanya mengikuti aturan lembaga yang menugaskan, disebut <strong>gaya selingkung</strong>.</p>
<p>Jenisnya beragam: esai ilmiah, laporan praktikum, makalah, laporan penelitian, tugas akhir/skripsi, tesis, disertasi, dan artikel jurnal. Modul membaginya menjadi dua model besar: <strong>KTI sederhana</strong> (makalah/paper) dan <strong>KTI lengkap</strong> (berdasarkan penelitian: skripsi, tugas akhir, penelitian mandiri).</p>
<p>Sebelum menulis, penelitian yang baik bisa menjawab tujuh pertanyaan: mengapa judulnya penting, apa yang diteliti dan batasannya, teori apa yang mendukung, bagaimana caranya, apa prediksi hasilnya, berapa lama waktunya, dan apakah sumber dayanya tersedia.</p>`, "Bagian 1"),
    A("Penelitian Kualitatif dan Kuantitatif", `<p>Berdasarkan <strong>jenis data dan cara pengolahannya</strong>, penelitian dibedakan menjadi dua.</p>
<p><strong>Penelitian kualitatif</strong> adalah penelitian yang temuannya <strong>tidak</strong> diperoleh melalui prosedur statistik atau hitungan (Strauss dan Corbin). Disebut juga <em>pendekatan investigasi</em> karena peneliti bertatap muka dan berinteraksi langsung dengan orang di tempat penelitian (McMillan dan Schumacher). Peneliti menggambarkan dan menganalisis individu, pemikiran, dan fenomena sosial, lalu menafsirkannya. Contoh: mengamati strategi penutur asing belajar berbicara bahasa Indonesia.</p>
<p><strong>Penelitian kuantitatif</strong> adalah penelitian yang temuannya diperoleh <strong>dengan</strong> prosedur statistik atau pengukuran (Jaya, 2020). Tujuannya menguji teori dengan meneliti <strong>hubungan antarvariabel</strong>. Variabel (Creswell) adalah karakteristik atau atribut individu/organisasi yang dapat diukur dan berbeda antarorang. Data berupa angka. Paradigmanya <strong>positivisme</strong>: logika eksperimen, mencari hukum universal, dan netral (hanya meneliti yang dapat diamati dan diukur). Laporannya berstruktur ketat: pendahuluan, tinjauan pustaka, landasan teori, metode, hasil, pembahasan.</p>
<p>Bagian metode penelitian menyebut tipe ketiga, <strong>mix</strong> (perpaduan keduanya). Setelah tipenya diketahui, jenis penelitiannya bisa eksperimen, penelitian tindakan kelas, atau <em>research and development</em> (pengembangan produk).</p>`, "Bagian 2"),
    tbl("Kualitatif atau Kuantitatif? Cara Cepat Membedakan", ["Pertanyaan", "Jika jawabannya…", "Maka"], [
      ["Apakah hasilnya angka yang diolah statistik?", "Ya", "Kuantitatif"],
      ["Apakah peneliti mewawancarai/mengamati langsung lalu menafsirkan?", "Ya", "Kualitatif"],
      ["Apakah ada variabel yang diukur dan dihubungkan?", "Ya", "Kuantitatif"],
      ["Apakah yang dicari pemahaman tentang fenomena atau sudut pandang orang?", "Ya", "Kualitatif"]
    ], [{ label: "Kekeliruan umum", target: "row", row: 1, title: "Wawancara ada di keduanya", text: "Rancangan kuantitatif (McMillan dan Schumacher) juga bisa memakai kuesioner, observasi, atau wawancara. Pembedanya bukan alat pengumpul data, tetapi <strong>apakah temuannya diolah dengan statistik</strong>." }]),
    A("Empat Langkah Menulis KTI", `<ol>
<li><strong>Menyiapkan topik.</strong> Topik adalah <em>pokok pembicaraan</em> (Keraf, 2004: 108). Topik berbeda dengan tema dan judul. <strong>Tema</strong> berasal dari kata Yunani <em>tithenai</em> (‘menempatkan’); dilihat dari karangan yang sudah selesai, tema adalah <strong>amanat utama</strong> yang disampaikan penulis (Keraf, 2004: 121). <strong>Judul</strong> adalah nama karangan yang ditulis di sampul/kepala tulisan.</li>
<li><strong>Merumuskan masalah serta menentukan tujuan dan ruang lingkup.</strong> Ruang lingkup membatasi apa yang dibahas supaya tulisan tidak melebar.</li>
<li><strong>Mengumpulkan bahan</strong> sebagai bukti, keterangan, atau alasan. Dari perpustakaan (buku, artikel majalah/jurnal/koran, makalah, <em>e-book</em>) dan dari lapangan (wawancara yang direkam atau dicatat di kartu data). Harus cermat dan teliti.</li>
<li><strong>Menyusun kerangka</strong>: garis besar tulisan yang akan disusun.</li>
</ol>`, "Bagian 3"),
    tip("Model kerangka Keraf tidak ada di modul", "Langkah keempat menyebut “model kerangka yang ditawarkan oleh Keraf (2004: 123)”, tetapi modelnya tidak dicantumkan. ➕ Kerangka yang umum dipakai: judul → bab dan subbab bernomor (1, 1.1, 1.2 …), setiap subbab berupa frasa atau kalimat singkat yang menjadi bahan satu atau beberapa paragraf.", "info"),
    A("Sistematika Makalah dan KTI Penelitian", `<p><strong>Makalah/paper</strong> (KTI sederhana) terdiri atas tiga bagian, boleh juga ditulis sebagai Bab I–III:</p>
<ul>
<li><strong>Pendahuluan</strong>: latar belakang, rumusan masalah, tujuan, manfaat.</li>
<li><strong>Pembahasan</strong>: menjelaskan setiap masalah di rumusan masalah, jumlahnya sesuai jumlah rumusan, dengan kutipan sumber (bodynote atau footnote).</li>
<li><strong>Penutup</strong>: simpulan dan saran. Lalu <strong>daftar pustaka</strong>.</li>
</ul>
<p><strong>KTI penelitian</strong> (skripsi/tugas akhir) lebih lengkap:</p>
<ul>
<li><strong>BAB I Pendahuluan</strong>: latar belakang (lebih detail sesuai bidang kajian), rumusan masalah (bukan lagi pertanyaan definisi, tetapi proses dan pengaruh), tujuan, manfaat, dan <strong>definisi operasional</strong> (penjelasan istilah yang sering dipakai; tidak wajib).</li>
<li><strong>BAB II Tinjauan pustaka/dasar teori</strong>: hanya rujukan teori sebagai dasar pemikiran, <strong>tanpa</strong> hasil pengamatan.</li>
<li><strong>BAB III Metode penelitian</strong>: cara pemecahan masalah secara terencana dan cermat (Syamsudin, 2009: 14).</li>
<li><strong>BAB IV Hasil dan pembahasan</strong>: disusun sesuai rumusan masalah. Pembahasan yang tidak sesuai rumusan menunjukkan laporan tidak sistematis.</li>
<li><strong>BAB V Penutup</strong>: simpulan (jawaban rumusan masalah) dan saran (aplikatif dan teknis).</li>
</ul>`, "Bagian 4"),
    selarasDiagram,
    A("Menulis Judul", `<p>Judul harus <strong>sesuai tema</strong> dan ditulis menurut aturan huruf kapital EYD V:</p>
<ul>
<li>Huruf pertama <strong>setiap kata</strong> ditulis kapital, termasuk setiap unsur kata bertanda hubung (<em>E-Learning</em>, <em>Kota-Kota</em>).</li>
<li><strong>Kata tugas</strong> (kata depan dan kata hubung: di, ke, dari, dan, yang, untuk, bagi, pada, dalam, sebagai, dengan, terhadap, tentang, atau, oleh) ditulis <strong>huruf kecil</strong>, kecuali di awal judul.</li>
<li>Judul boleh ditulis <strong>kapital semua</strong> (biasanya di sampul), asalkan konsisten, termasuk kata tugasnya.</li>
<li>Judul <strong>tidak diakhiri titik</strong>.</li>
<li><strong>Bentuk terikat</strong> (non-, swa-, pasca-, antar-, multi-, sub-, tuna-) ditulis serangkai: nonkolesterol, swasembada, pascasarjana. Diberi tanda hubung hanya jika diikuti huruf kapital (non-Indonesia).</li>
<li>Pakai <strong>kata baku</strong> (analisis, sistem, praktik, risiko) dan tulis singkatan badan usaha dengan benar (<strong>PT</strong>, bukan Pt. atau PT.).</li>
<li>Jika judul disebut <strong>di dalam kalimat</strong>, judul diapit tanda petik dan aturan kapitalnya tetap berlaku: berjudul “Penyuluhan Pertanian bagi Petani di Desa Limbangan”.</li>
</ul>`, "Bagian 5"),
    tbl("Judul dari Latihan Soal: Salah dan Benar", ["No.", "Pilihan yang keliru", "Kelirunya", "Jawaban"], [
      ["1", "Pemanfaatan Kotoran Hewan <strong>Sebagai</strong> Bahan Bakar Gas Alternatif", "Kata tugas kapital", "D: Pemanfaatan Biji Jarak sebagai Alternatif Bahan Bakar Kendaraan"],
      ["4", "… Makanan <strong>Non Kolesterol</strong> / … Jamur <strong>Sebagai</strong> …", "Bentuk terikat dipisah; kata tugas kapital", "B: Pemanfaatan Jamur sebagai Makanan Nonkolesterol"],
      ["7", "Peningkatan <strong>Swa Sembada</strong> Pangan / Peningkatan <strong>kesejahteraan</strong> Bangsa <strong>Dengan</strong> …", "Bentuk terikat dipisah; kapital tidak konsisten", "A: Pemberdayaan Petani dalam Peningkatan Swasembada Pangan"],
      ["10", "Pemanfaatan Program <strong>E-learning Sebagai</strong> Media Pembelajaran", "Unsur kedua tidak kapital; kata tugas kapital", "D: Pemanfaatan Program E-Learning sebagai Media Pembelajaran"],
      ["26", "… DI JOGJA<strong>.</strong> / … <strong>Dengan</strong> Sistem Busway <strong>Sebagai</strong> …", "Bertitik; kata tugas kapital", "D: … Transjogja dengan Sistem Busway sebagai Sarana Transportasi di Jogja"],
      ["29", "<strong>Analisa</strong> … pada <strong>Pt.</strong> / <strong>PT.</strong> Martina Berto", "Tidak baku; singkatan salah", "C: Analisis Pengaruh Promosi terhadap Peningkatan Penjualan pada PT Martina Berto"]
    ], [], "Tabel Interaktif", "Coba sendiri di tab Simulator: ketik judul, lihat bentuk yang benar."),
    A("Menulis Latar Belakang dan Rumusan Masalah", `<p><strong>Latar belakang</strong> menjelaskan <strong>alasan memilih tema</strong>, ditentukan sendiri berdasarkan pemikiran dan pengamatan, sehingga alasannya logis bagi pembaca. Kalimat latar belakang yang baik memuat:</p>
<ul><li><strong>keadaan/fakta nyata</strong> (biji pepaya hanya dibuang; penyakit pernapasan bermunculan di kota besar), dan</li><li><strong>celah atau masalah</strong> yang menghubungkan fakta itu dengan tema (padahal mengandung protein; belum dimanfaatkan maksimal).</li></ul>
<p><strong>Rumusan masalah</strong> berisi rincian masalah yang akan dibahas, dalam bentuk kalimat tanya dengan <em>bagaimana, apa, mengapa</em>. Rumusan yang baik <strong>mengikuti inti tema</strong>: tema “mengatasi penyusutan areal pertanian” → “Bagaimana mengatasi penyusutan areal pertanian?”.</p>`, "Bagian 6"),
    tbl("Memilih Kalimat Latar Belakang di Soal", ["Bentuk pilihan", "Contoh", "Layak jadi latar belakang?"], [
      ["Fakta + masalah yang terkait tema", "Biji pepaya hanya dibuang, padahal mengandung protein …", "✓ Paling tepat"],
      ["Fakta masalah saja, spesifik dan aktual", "Penyakit pernapasan baru bermunculan di kota besar dalam dua tahun terakhir", "✓ Tepat jika sesuai tema"],
      ["Definisi", "Polusi udara adalah kondisi udara yang …", "✗ Tempatnya di dasar teori"],
      ["Pujian/klaim tanpa masalah", "Transjogja sangat efektif untuk menunjang kegiatan sehari-hari", "✗ Tidak menunjukkan alasan meneliti"],
      ["Hasil/manfaat yang diharapkan", "Dengan sistem kliping, siswa akan lebih aktif", "✗ Itu tujuan/hipotesis"],
      ["Cara atau temuan", "Perbandingan biji pepaya dengan tepung 1:1", "✗ Itu isi pembahasan"],
      ["Terlalu umum", "Hidup sehat menjadi dambaan setiap makhluk hidup …", "✗ Tidak spesifik ke tema"]
    ], [{ label: "Kunci latihan", target: "col", col: 2, title: "Latar belakang & rumusan di latihan P10", text: "2 A • 3 B • 5 A • 6 C • 8 B • 11 D • 12 B (versi P10) • 15 D • 19 B • 20 B • 22 A • 23 D • 24 D • 25 A. Soal 19, 20, dan 24 punya pilihan yang mirip; alasannya ada di penjelasan tiap soal di tab Kuis." }]),
    A("Bedah Contoh Makalah di Modul", `<p>Modul menyertakan contoh makalah “Penerapan Pendekatan Proses untuk Meningkatkan Keterampilan Berbicara Bahasa Indonesia bagi Penutur Asing”. Yang bisa ditiru:</p>
<ul>
<li><strong>Latar belakang</strong> bergerak dari umum (bahasa kedua dianggap sulit) ke khusus (penelitian tentang penutur asing belajar bahasa Indonesia masih sedikit), lalu menyebut alasan memilih pendekatan proses.</li>
<li><strong>Pembahasan</strong> dibagi per rumusan masalah (2.1 penerapan pendekatan proses, 2.2 hasil, 2.3 strategi) dan setiap teori diberi kutipan bodynote (Menurut Abimanyu dalam Herliana (2013), …).</li>
<li><strong>Daftar pustaka</strong> memuat semua sumber yang dikutip, urut abjad.</li>
</ul>
<p>Yang perlu dikritisi:</p>
<ul>
<li>Judul di halaman sampul modul P10 tertulis “<strong>Peningkatkan</strong>” (seharusnya Peningkatan) dan berbeda dengan judul di modul P11.</li>
<li>Rumusan masalah 1 (bagaimana penerapan …) dan 2 (apakah … dapat meningkat) tidak sejajar dengan urutan tujuan 1 (pengaruh …) dan 2 (penerapan …).</li>
<li>Rumusan masalah 2 berbentuk “Apakah …?”, yang jawabannya hanya ya/tidak.</li>
</ul>`, "Bagian 7"),
    rv("Cek Pemahaman", "Jawab Dulu, Lalu Buka", [
      { prompt: "Bagian mana yang hanya berisi teori, tanpa hasil pengamatan?", answer: "BAB II Tinjauan pustaka/dasar teori (KTI penelitian).", reason: "Pada makalah, teori dan penjelasan menyatu di bagian pembahasan." },
      { prompt: "Rumusan masalah ada dua. Berapa kalimat simpulan?", answer: "Dua.", reason: "Simpulan = jawaban atas setiap rumusan masalah." },
      { prompt: "“Polusi udara adalah …” cocok sebagai latar belakang?", answer: "Tidak. Itu definisi.", reason: "Latar belakang berisi keadaan nyata dan masalah. Definisi masuk dasar teori." },
      { prompt: "Tulis “Pengaruh Media Sosial Terhadap Minat Baca” dengan benar.", answer: "Pengaruh Media Sosial terhadap Minat Baca", reason: "“terhadap” adalah kata depan, ditulis kecil jika tidak di awal judul." }
    ])
  ],

  p11: [
    tip("Hubungan modul P10 dan P11", "Modul P11 (“Pemahaman Karya Tulis Ilmiah”) mengulang hampir seluruh isi modul P10 dan latihan soalnya sama. Bagian yang baru di P11: aturan <strong>(sic!)</strong>, contoh daftar pustaka dengan tiga penulis yang ditulis lengkap, dan lampiran <strong>Metode Penulisan Referensi Ilmiah</strong> (manual, Ms Word, Mendeley). Karena itu, Materi Lengkap P11 dipusatkan pada kutipan, catatan kaki, dan daftar pustaka. Jenis penelitian, sistematika, dan judul ada di P10.", "info"),
    A("Apa Itu Kutipan dan Mengapa Wajib?", `<p><strong>Kutipan</strong> adalah pinjaman kalimat atau pendapat/ide/gagasan orang lain yang diambil dari sumber tertentu. Kutipan dipakai untuk <strong>memperkuat temuan</strong> pada suatu permasalahan ilmiah.</p>
<p>Setiap kutipan menyebut tiga hal: (1) <strong>nama penulis/editor, cukup nama belakang</strong>; (2) <strong>tahun</strong> terbit; (3) <strong>halaman</strong> yang dikutip. Contoh: (Keraf, 2004: 121).</p>
<p>Metode penulisan referensi secara umum ada dua bentuk: sebagai <strong>kutipan</strong> di dalam tulisan, dan sebagai <strong>daftar pustaka</strong> di akhir tulisan. Kutipan sendiri ditulis dengan dua cara: <strong>bodynote</strong> (catatan tengah, di dalam teks) atau <strong>footnote</strong> (catatan kaki, di bawah halaman). ➕ Mengambil pendapat orang tanpa menyebut sumbernya termasuk plagiarisme.</p>`, "Bagian 1"),
    alurKutip,
    A("Prinsip Mengutip", `<p>Prinsip utamanya: <strong>jangan mengubah tulisan</strong> yang dikutip langsung. Dua aturan turunannya:</p>
<ul>
<li><strong>(sic!)</strong>: jika naskah asal mengandung kesalahan, biarkan apa adanya lalu beri tanda <em>(sic!)</em> sesudahnya. Contoh: “… hal itu memiliki makna (sic!) yang ambigu.” Tanda ini memberi tahu pembaca bahwa kesalahan berasal dari sumber, bukan dari pengutip.</li>
<li><strong>Titik tiga (…)</strong>: bagian yang dikutip boleh dihilangkan asalkan <strong>makna tidak berubah</strong>; bagian yang hilang diganti titik tiga. Contoh: “… kebahasaan memberikan pemahaman yang berbeda pada tiap manusia.”</li>
</ul>`, "Bagian 2"),
    A("Kutipan Langsung: Pendek dan Panjang", `<p><strong>Kutipan langsung</strong> menulis penjelasan orang lain <strong>sama persis</strong> seperti sumber aslinya. Bentuknya dua.</p>
<p><strong>Kutipan pendek</strong>: kurang dari 4 baris, ditulis menyatu dengan teks, jarak baris sama dengan teks (2 atau 1,5 spasi), dan diapit tanda petik.</p>
<blockquote>Terkait dengan keindahan bahasa verbal, Tarigan (1986: 81) menyatakan bahwa “Bagaimanapun juga kemampuan pembicara dalam mengeksploitasi kelenturan bahasa akan menimbulkan kekuatan dan keindahan bahasa.”</blockquote>
<p><strong>Kutipan panjang</strong>: 4 baris atau lebih, dipisahkan dari badan teks, seluruhnya menjorok ke dalam 5–7 ketukan, tanda petik boleh ada boleh tidak. ➕ Lazimnya berspasi 1. Contoh modul: definisi model pembelajaran dari Joyce dan Weil (2000: 3) yang ditulis sebagai blok tersendiri.</p>`, "Bagian 3"),
    tip("Batas 4 baris di modul tumpang tindih", "Modul menulis kutipan pendek “tidak lebih dari 4 baris” dan kutipan panjang “4 baris atau lebih”, sehingga kutipan tepat 4 baris masuk keduanya. Pegangan yang aman: <strong>kurang dari 4 baris = pendek</strong>, <strong>4 baris atau lebih = panjang</strong>.", "warn"),
    A("Kutipan Tidak Langsung dan Sumber Kedua", `<p><strong>Kutipan tidak langsung</strong> dilakukan dengan <strong>parafrase</strong>: mengambil gagasan dari sumber, tetapi diungkapkan dengan bahasa pengutip. Disebut juga menyitir (<em>sitiran</em>). Syaratnya: hanya ide pokok dengan bahasa sendiri, menyatu dengan teks, jarak baris sama, <strong>tanpa tanda petik</strong>. (Modul menulis “Pengutipan tidak dilakukan dengan membuat parafrase”; maksudnya pengutipan <em>tidak langsung</em>.)</p>
<blockquote>Beberapa penulis buku seperti King (1995: 1) mendefinisikan diskusi sebagai sebuah kebiasaan berbicara di depan khalayak dan mengikuti sebuah aturan …</blockquote>
<p><strong>Mengutip dari sumber kedua</strong>: saat pendapat seseorang dibaca di buku orang lain, tulis penulis aslinya lalu “dalam” + penulis buku yang benar-benar dibaca: <strong>King (dalam Pratama, 2013: 29)</strong>. Yang masuk daftar pustaka adalah sumber yang dibaca (Pratama). Modul P10 juga memakai bentuk “via”: (McMillan dan Schummacher via Damaianti, 2009: 73).</p>`, "Bagian 4"),
    tbl("Tiga Pola Bodynote dan Kesalahan di Latihan", ["Pola", "Contoh benar", "Salah yang sering muncul"], [
      ["Menurut …", "Menurut Tarigan (2007: 202), …", "Menurut (Supriadi, 2000: 47) … (kurung salah tempat); Menurut Gorkin (2011), <strong>bahwa</strong> … (➕ “bahwa” tidak perlu)"],
      ["Nama di awal kalimat", "Malik (2007: 202) menyatakan bahwa …", "Dedi Supriadi (2000: 47) menjelaskan … (nama lengkap); Menurut Supriadi menjelaskan … (dobel)"],
      ["Di akhir kalimat", "… penutur asing (Siroj, 2015).", "(Supriadi: 2000, 47) (urutan tahun-halaman terbalik); alamat situs ditulis di teks"],
      ["Sumber kedua", "Menurut Maulana (dalam Budiarto, 2015: 15), …", "Menurut Ansori Maulana 2013 dalam Agus Budiarto 2015 (nama lengkap, tanpa kurung)"]
    ], [{ label: "Kunci latihan", target: "col", col: 1, title: "Kutipan di latihan P10/P11", text: "13 B (= 27) • 14 B • 18 C. Soal 18: alamat situs tidak ditulis di teks, cukup di daftar pustaka." }]),
    A("Catatan Kaki (Footnote)", `<p>Pada <strong>footnote</strong>, kalimat yang memakai kutipan cukup diberi <strong>angka kecil di kanan atas</strong>, urut sejak kutipan pertama. Sumbernya ditulis lengkap di bagian bawah halaman yang sama, dengan urutan:</p>
<ol><li>nama lengkap (boleh dengan gelar), <strong>tidak dibalik</strong></li><li>judul buku/tulisan</li><li>kota terbit</li><li>penerbit</li><li>tahun terbit</li><li>halaman yang dikutip (untuk buku)</li></ol>
<blockquote><sup>1</sup> Rudi Susilana, M.Pd., dan Cepi Riyana, <em>Media Pembelajaran</em>, (Bandung: Jurusan Kurikulum dan Teknologi Pendidikan FIP, UPI, 2008), hlm. 46.</blockquote>
<p>Untuk sumber internet: nama, judul tulisan, alamat akses, tahun publikasi, dan waktu akses.</p>
<p>Sumber yang dipakai lagi tidak perlu ditulis ulang lengkap:</p>
<ul><li><strong><em>Ibid.</em></strong> (<em>ibidem</em>, ‘di tempat yang sama’): sumber sama dengan catatan <strong>tepat di atasnya</strong>. Jika halamannya beda: <em>Ibid.</em>, hlm. 121.</li>
<li><strong><em>Op. cit.</em></strong> (<em>opere citato</em>, ‘dalam karya yang telah dikutip’): sumber sama dengan catatan sebelumnya yang <strong>sudah diselingi sumber lain</strong>. Ditulis dengan nama belakang: Keraf, <em>op. cit.</em>, hlm. 123.</li>
<li>➕ <strong><em>Loc. cit.</em></strong> (<em>loco citato</em>): seperti <em>op. cit.</em>, tetapi halamannya juga sama.</li></ul>
<p>Modul menulisnya “opcit”. Penulisan yang lazim: <em>op. cit.</em> (bertitik, dicetak miring).</p>`, "Bagian 5"),
    A("Daftar Pustaka", `<p><strong>Daftar pustaka</strong> adalah data semua referensi yang dipakai sebagai rujukan dan sumber teori, dari buku, internet, media massa, jurnal, atau karya tulis lain. Urutannya sama untuk semua jenis sumber:</p>
<p style="text-align:center"><strong>nama. tahun terbit. judul tulisan. tempat terbit: penerbit.</strong></p>
<p>Judul buku dicetak <strong>miring</strong>. Daftar diurutkan menurut abjad nama belakang. Tidak ada nomor halaman kutipan.</p>
<p><strong>Penulisan nama</strong> berbeda dengan unsur lain: <strong>dibalik</strong> (nama paling belakang ke depan, diikuti koma, lalu nama lainnya sesuai urutan) dan <strong>gelar dibuang</strong>.</p>
<ul>
<li><strong>Satu penulis</strong>: Yunus Abidin → <strong>Abidin, Yunus</strong>. Ach. Muhib Zainuri → <strong>Zainuri, Ach. Muhib</strong> (hanya nama terakhir yang pindah).</li>
<li><strong>Dua penulis</strong>: semua nama dibalik, dihubungkan “dan”: <strong>Anwar, Syaiful dan Purnomo, Puji</strong>. Nama satu kata tetap: <strong>Rokhman, Fathur dan Surahmat</strong>.</li>
<li><strong>Lebih dari dua penulis</strong>: tetap ditulis semua: <strong>Anwar, Syaiful, Purnomo, Puji, dan Mukhlis</strong>. (Contoh di modul P10 memakai “Suyitno, Imam dkk.”, bertentangan dengan aturan yang ditulis di atasnya.)</li>
</ul>`, "Bagian 6"),
    tbl("Contoh Setiap Jenis Sumber (dari modul)", ["Jenis", "Contoh"], [
      ["Buku", "Anwar, Syaiful dan Purnomo, Puji. 2015. <em>Perkembangan Mesin Industri di Indonesia</em>. Yogyakarta: Media Pustaka."],
      ["Jurnal", "Sarimanah, Eri. 2009. Bahasa dan Sastra dalam Perspektif Pendidikan. <em>Jurnal Penelitian Pendidikan Bahasa dan Sastra Indonesia</em> Vol-1 Jurusan PBSI FPBSI UPI, hlm. 81–100."],
      ["Artikel koran", "Hidayat, Arif. 2020. Penanganan Limbah Medis saat Pandemi. Jakarta: <em>Republika</em> (Edisi 17/11/2020)."],
      ["Karya tidak diterbitkan", "Prasetyo, Yogi Andri. 2012. Laporan Kerja Praktik “…”. Yogyakarta: Jurusan Teknik Mesin UMY."],
      ["Dokumen resmi", "Undang-Undang Nomor 24 Tahun 2009 tentang Bahasa, Bendera, dan Lambang Negara, serta Lagu Kebangsaan."],
      ["Internet", "Atiqah, Nurul. 2011. <em>Sejarah Kewujudan Blog</em>. Diakses dari http://www.scribd.com/… pada 17 Juni 2011, pukul 08.00."]
    ], [{ label: "Kunci latihan", target: "col", col: 1, title: "Daftar pustaka di latihan P10/P11", text: "9 A • 16 A • 17 A • 28 B • 30 B. Soal 17: datanya “Jurnal Internasional” tetapi pilihannya “Jurnal Indonesia”; yang dinilai formatnya. Soal 28: pilihan B dan D di modul sama persis." }]),
    tip("Kekeliruan yang sering terjadi", "<ul><li><strong>Nama tidak dibalik</strong> (Sarwoko Mangkoediharjo. 2009. …) atau dibalik salah (Irwan, Rouf; Zainuri, Muhib Ach.).</li><li><strong>Gelar ikut ditulis</strong> di daftar pustaka. Gelar hanya boleh di footnote.</li><li><strong>Kota dan penerbit tertukar</strong> (Widyastana: Surabaya). Yang benar: Surabaya: Widyastana.</li><li><strong>Tahun hilang</strong> atau ditaruh di akhir.</li><li><strong>Hanya menulis alamat situs</strong> tanpa nama, tahun, dan judul.</li><li><strong>Mencampur gaya</strong>: sebagian entri gaya modul, sebagian gaya APA.</li></ul>", "warn"),
    A("Metode Penulisan Referensi: Manual, Ms Word, Mendeley", `<p>Lampiran “Metode Penulisan Referensi Ilmiah” menunjukkan tiga cara membuat kutipan dan daftar pustaka:</p>
<ol>
<li><strong>Manual</strong>: kutipan seperti (Siroj, 2015) dan daftar pustakanya diketik sendiri. Cocok untuk tulisan pendek; rawan beda format dan sumber yang lupa dicantumkan.</li>
<li><strong>Otomatis dengan Ms Word</strong>: menu <strong>References</strong> → <em>Insert Citation</em> untuk memasukkan data sumber, lalu <em>Bibliography</em> untuk membuat daftar pustaka. Contoh hasilnya: (Budiana, Indrowaty, &amp; Ambarastuti, 2018).</li>
<li><strong>Online dengan manajer referensi</strong>: Mendeley, Zotero, EndNote, dan lainnya. Data sumber disimpan sekali, lalu kutipan dan daftar pustaka dibuat otomatis dalam gaya yang dipilih. Contoh hasil Mendeley: (Budiana et al., 2018) dan (Widia &amp; Nurramdhani, 2020).</li>
</ol>
<p>Hasil Word dan Mendeley di modul memakai <strong>gaya APA</strong>: nama depan disingkat (Budiana, N.), “&amp;” sebelum penulis terakhir, tahun dalam kurung sesudah nama, nomor jurnal dalam kurung: 9(2), 108–122. Ini berbeda dengan gaya pada modul utama (nama depan ditulis penuh, “dan”, tahun tanpa kurung). Keduanya benar; yang penting <strong>satu gaya dipakai konsisten</strong> dalam satu tulisan, sesuai pedoman lembaga.</p>`, "Bagian 7"),
    tbl("Gaya Modul vs Gaya APA (Word/Mendeley)", ["Unsur", "Gaya modul", "Gaya APA"], [
      ["Nama", "Rokhman, Fathur dan Surahmat", "Rokhman, F., & Surahmat"],
      ["Tahun", "2020.", "(2020)."],
      ["Tiga penulis+ di teks", "Suyitno dkk. (2018)", "(Suyitno et al., 2018)"],
      ["Kota terbit", "Ditulis: Jakarta: Bumi Aksara", "➕ APA edisi 7 tidak menulis kota: Bumi Aksara."],
      ["Jurnal", "… Jurnal X Vol-1 …, hlm. 81–100.", "… <em>Jurnal X</em>, <em>9</em>(2), 108–122."]
    ], [], "Tabel Interaktif", "Coba keduanya di tab Simulator: Penyusun Referensi menampilkan gaya modul dan gaya APA sekaligus."),
    rv("Cek Pemahaman", "Jawab Dulu, Lalu Buka", [
      { prompt: "Tulis bodynote untuk Prof. Dr. H. Imam Suyitno, M.Pd. (2018), halaman 30.", answer: "Suyitno (2018: 30) atau (Suyitno, 2018: 30)", reason: "Nama belakang saja, tanpa gelar." },
      { prompt: "Tulis nama Prof. Dr. Fathur Rokhman, M.Hum. di daftar pustaka.", answer: "Rokhman, Fathur.", reason: "Gelar dibuang, nama belakang ke depan." },
      { prompt: "Footnote no. 3 mengutip buku yang sama dengan no. 2, halaman sama. Ditulis?", answer: "Ibid.", reason: "Sumber sama dengan catatan tepat di atasnya." },
      { prompt: "Kutipan langsung 6 baris. Bagaimana menulisnya?", answer: "Terpisah dari teks, menjorok 5–7 ketukan, tanda petik boleh tidak.", reason: "Kutipan panjang (4 baris atau lebih)." }
    ])
  ]
};
