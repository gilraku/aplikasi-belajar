// Bahasa Indonesia — Pertemuan 9: Penyusunan dan Pengembangan Paragraf (modul "P9-indo", BAB 6, 10 halaman)
// Kunci latihan soal tidak ada di modul; kunci di sini disusun dari isi modul dan dijelaskan alasannya.
const lab = require("./lab_bindo_uas.js");
const TEK = ["Umum-khusus", "Khusus-umum", "Generalisasi", "Definisi", "Sebab-akibat", "Akibat-sebab", "Sebab-akibat 1-akibat 2", "Analogi", "Kronologi", "Perbandingan", "Contoh", "Klasifikasi"];
const ISI = ["Argumentasi", "Eksposisi", "Deskripsi", "Persuasi", "Narasi"];

module.exports = {
  id: "p9", nomor: 9, judul: "Penyusunan dan Pengembangan Paragraf", ujian: "UAS",
  hero: {
    badge: "Materi 9 • Bahasa Indonesia",
    title: "Paragraf: Satu Gagasan, Ditata dan Dikembangkan",
    text: "Pahami <strong>bagian paragraf</strong> (kalimat utama, penjelas, penegas), <strong>3 syarat</strong> (kepaduan, kesatuan, kelengkapan), jenis paragraf menurut <strong>letak kalimat utama</strong> dan menurut <strong>isi</strong>, serta <strong>12 teknik pengembangan</strong>."
  },
  cheatsheet: [
    { type: "table", label: "Interaktif 1 • Letak Kalimat Utama", title: "5 Jenis Paragraf Menurut Letak Kalimat Utama", headers: ["Jenis", "Letak kalimat utama", "Ciri yang mudah dikenali"],
      rows: [
        ["Deduktif", "Awal", "Kalimat pertama paling umum; sisanya merinci"],
        ["Induktif", "Akhir", "Ditutup simpulan: jadi, dengan demikian, oleh sebab itu, hal itulah"],
        ["Ineratif", "Tengah", "Diawali dan diakhiri kalimat penjelas"],
        ["Variatif/campuran", "Awal dan akhir", "Gagasan umum muncul dua kali: pembuka dan simpulan"],
        ["Deskriptif", "Tidak ada", "Semua kalimat sama penting (kalimat inti), mis. merinci ciri benda"]
      ],
      modes: [{ label: "Cara cepat", target: "col", col: 1, title: "Cari dulu, baru beri nama", text: "Tanyakan pada tiap kalimat: <strong>apakah kalimat lain menjelaskan kalimat ini?</strong> Yang dijelaskan = kalimat utama. Setelah ketemu, lihat posisinya." },
        { label: "Jebakan", target: "row", row: 4, title: "Deskriptif ≠ deskripsi", text: "<strong>Deskriptif</strong> = menurut letak (tanpa kalimat utama). <strong>Deskripsi</strong> = menurut isi (menggambarkan benda/tempat). Keduanya bisa terjadi pada paragraf yang sama, tetapi istilahnya beda penggolongan." }] },
    { type: "cards", label: "Interaktif 2 • Syarat Paragraf", title: "3 Syarat Paragraf yang Baik", cols: 3, items: [
      { badge: "1", tone: "sky", title: "Kepaduan", text: "Kalimat saling berhubungan. Dibentuk lewat <strong>repetisi kata kunci</strong>, <strong>kata ganti</strong>, <strong>kata transisi</strong>, dan <strong>urutan isi</strong>." },
      { badge: "2", tone: "emerald", title: "Kesatuan", text: "Semua kalimat mendukung <strong>satu</strong> pikiran utama. Kalimat yang keluar topik merusak kesatuan." },
      { badge: "3", tone: "amber", title: "Kelengkapan", text: "Pembicaraan tuntas: ada <strong>cukup kalimat penjelas</strong> yang menunjang kalimat topik." }
    ] },
    { type: "callout", tone: "info", heading: "Istilah kohesi dan koherensi di soal", html: "Latihan modul no. 2 menjawab syarat paragraf dengan <strong>kohesi, koherensi, kelengkapan</strong>. Ringkasan modul memasangkan <em>kesatuan = kohesi</em> dan <em>kepaduan = koherensi</em>. ➕ Buku lain ada yang memasangkannya sebaliknya. Dalam linguistik, <strong>kohesi</strong> = keterkaitan bentuk (kata ganti, kata transisi, repetisi) dan <strong>koherensi</strong> = keterkaitan makna. Untuk soal dari modul ini, ingat saja tiga kata kunci: <strong>kohesi, koherensi, kelengkapan</strong>." },
    { type: "table", label: "Interaktif 3 • Menurut Isi", title: "5 Jenis Paragraf Menurut Isi", headers: ["Jenis", "Isinya", "Penanda"],
      rows: [
        ["Argumentasi", "Pendapat tentang suatu masalah, dari sudut pandang penulis", "alasan, bukti; berperan, harus, sebab"],
        ["Eksposisi", "Menjelaskan proses/tahapan atau definisi suatu istilah/ilmu", "adalah, merupakan, langkah, tahap"],
        ["Deskripsi", "Menggambarkan kondisi, letak, atau benda secara detail", "kesan indra: warna, ukuran, suara, rasa"],
        ["Persuasi", "Ajakan agar pembaca mengikuti penulis", "mari, ayo, sebaiknya, hendaknya"],
        ["Narasi", "Cerita dengan peristiwa, tokoh, dan latar", "urutan waktu, tokoh, dialog"]
      ],
      modes: [{ label: "Argumentasi vs persuasi", target: "row", row: 3, title: "Bedanya di ujung", text: "Argumentasi berhenti pada <strong>meyakinkan</strong> (pendapat + alasan). Persuasi melangkah ke <strong>mengajak berbuat</strong> (contoh modul: “Oleh karena itu, mari tingkatkan kedisiplinan …”)." }] },
    { type: "table", label: "Interaktif 4 • Teknik Pengembangan", title: "12 Teknik Pengembangan Paragraf", headers: ["Teknik", "Alurnya", "Kata/penanda khas"],
      rows: [
        ["Umum-khusus", "Pernyataan umum → rincian", "kalimat pertama paling luas"],
        ["Khusus-umum", "Rincian → pernyataan umum", "oleh karena itu, jadi"],
        ["Generalisasi", "Fakta-fakta sejenis → simpulan umum", "… juga …, … pun …, dengan demikian"],
        ["Definisi", "Batasan suatu istilah, diuraikan", "adalah, merupakan, diartikan"],
        ["Sebab-akibat", "Sebab dulu → akibat di akhir", "mengakibatkan, hal inilah yang"],
        ["Akibat-sebab", "Akibat dulu → penyebabnya", "disebabkan oleh, karena"],
        ["Sebab-akibat 1-akibat 2", "Satu sebab → akibat 1 → akibat 2", "akibatnya … pula"],
        ["Analogi", "Hal asing dijelaskan lewat hal yang sudah dikenal", "sama halnya dengan, demikian pula"],
        ["Kronologi", "Urutan waktu kejadian", "dini hari, kemudian, sesampainya"],
        ["Perbandingan", "Persamaan dan perbedaan dua objek atau lebih", "sebagaimana, begitu pula, berbeda dengan"],
        ["Contoh", "Pernyataan → contoh-contoh", "seperti, misalnya, contohnya"],
        ["Klasifikasi", "Mengelompokkan objek", "dikelompokkan menjadi, terdiri atas, yaitu"]
      ],
      defaultNote: "Pengantar modul menyebut 11 teknik, tetapi uraiannya berisi 12 (klasifikasi ada di nomor 12)." },
    { type: "callout", tone: "warn", heading: "Catatan modul yang perlu diwaspadai", html: "<ul><li>Uraian <strong>akibat-sebab</strong> di modul dibuka dengan “Paragraf sebab-akibat dikembangkan dengan …”. Itu salah ketik: isinya menjelaskan <strong>akibat-sebab</strong> (akibat dulu, lalu penyebab).</li><li>Jumlah teknik: pengantar menyebut 11, uraian berisi 12.</li><li>Latihan no. 10 meminta “kesimpulan”, padahal paragrafnya deduktif dan tidak ditutup simpulan. Pilihan yang paling sesuai isi seluruh paragraf: A (PMI melakukan pelayanan transfusi darah bagi yang membutuhkan).</li></ul>" }
  ],
  simulator: [
    lab.paragraf,
    { type: "exercise", label: "Permainan Interaktif 1 • Teknik Pengembangan", title: "Paragraf Ini Dikembangkan dengan Teknik Apa?", desc: "Ringkasan alur paragraf. Pilih tekniknya.", headers: ["Alur paragraf", "Teknik"],
      rows: [
        ["Air, sirup, jus, kecap, dan minyak goreng membeku di freezer. Dengan demikian, benda cair membeku jika didinginkan.", "Generalisasi"],
        ["Banjir sering terjadi. Hal ini disebabkan curah hujan tinggi, hutan gundul, dan sampah menyumbat saluran.", "Akibat-sebab"],
        ["Curah hujan tinggi, hutan gundul, bangunan di daerah resapan, sampah di selokan. Hal inilah yang mengakibatkan banjir.", "Sebab-akibat"],
        ["Merawat tanaman hias sama halnya dengan merawat anak: perlu cinta, kasih sayang, dan asupan.", "Analogi"],
        ["Dini hari Bu Ratna bangun, menyiapkan dagangan, lalu ke pasar dan membuka lapak.", "Kronologi"],
        ["Limbah adalah buangan dari proses produksi … Limbah organik diartikan … Limbah anorganik adalah …", "Definisi"],
        ["Ilmu bahasa dikelompokkan menjadi tiga komponen: sintaktik, fonologi, dan semantik.", "Klasifikasi"],
        ["Limbah organik mudah diurai. Contohnya daun kering, sisa sayuran, kulit buah, dan kotoran hewan.", "Contoh"],
        ["Tumbuhan seperti mangga dan pisang memerlukan air. Begitu pula binatang seperti sapi dan kucing.", "Perbandingan"],
        ["Harga minyak naik → biaya transportasi dan ongkos produksi naik → harga barang naik.", "Sebab-akibat 1-akibat 2"]
      ].map(([c, a]) => ({ cells: [c], fields: [{ options: TEK, answer: a }], ok: "✓" })) },
    { type: "exercise", label: "Permainan Interaktif 2 • Jenis Menurut Isi", title: "Paragraf Ini Termasuk Jenis Apa?", desc: "Potongan diambil dari contoh di modul. Perhatikan tujuan penulisnya.", headers: ["Potongan", "Jenis"],
      rows: [
        ["“Orang tua berperan sebagai jembatan proses transfer pengetahuan dari guru ke murid. … orang tua harus mampu menjadi pengawas yang objektif …”", "Argumentasi"],
        ["“Flamboyan adalah tanaman yang khas dengan pohon besar dan bunga merah cerah. Flamboyan masuk dalam kingdom plantae …”", "Eksposisi"],
        ["“Warna hijau segar terbentang di sisi kanan, kiri, dan belakang rumah … Gemericik suara air irigasi …”", "Deskripsi"],
        ["“… Jika hal ini terus dibiarkan, bisa berakibat lebih parah lagi. Oleh karena itu, mari tingkatkan kedisiplinan …”", "Persuasi"],
        ["“Setengah berbisik, mereka bercerita. … Ibu dengan saksama mendengarkan bisikan nenek itu. Muka ibu pun berubah pucat.”", "Narasi"]
      ].map(([c, a]) => ({ cells: [c], fields: [{ options: ISI, answer: a }], ok: "✓" })) },
    { type: "exercise", label: "Permainan Interaktif 3 • Syarat Paragraf", title: "Kalimat Mana yang Merusak Kesatuan?", desc: "Topik paragraf: <em>manfaat aplikasi kasir digital bagi usaha kecil</em>. Tentukan apakah tiap kalimat mendukung topik itu.", headers: ["Kalimat", "Penilaian"],
      rows: [
        ["Setiap transaksi langsung tersimpan beserta tanggal dan jumlahnya.", "Mendukung topik"],
        ["Laporan penjualan harian dapat dilihat tanpa menghitung ulang.", "Mendukung topik"],
        ["Harga ponsel pintar terus naik setiap tahun.", "Keluar topik"],
        ["Stok barang yang hampir habis dapat diketahui lebih cepat.", "Mendukung topik"],
        ["Pemilik toko kecil biasanya juga aktif di media sosial.", "Keluar topik"]
      ].map(([c, a]) => ({ cells: [c], fields: [{ options: ["Mendukung topik", "Keluar topik"], answer: a }], ok: "✓" })) },
    { type: "reveal", label: "Cek Pemahaman", title: "Tebak Istilahnya", items: [
      { prompt: "Paragraf yang terdiri atas satu kalimat saja", answer: "Paragraf sederhana", reason: "Paragraf yang terdiri atas beberapa kalimat disebut paragraf sempurna (Ermanto dan Emidar, 2018)." },
      { prompt: "Kumpulan beberapa paragraf yang membentuk satu teks", answer: "Wacana", reason: "Bukan paragraf, bukan teks. Di latihan no. 1, pilihan “wacana” adalah pengecoh." },
      { prompt: "Kalimat yang menegaskan kembali gagasan di akhir paragraf", answer: "Kalimat penegas", reason: "Bagian paragraf menurut modul: kalimat utama, kalimat penjelas, kalimat penegas, penghubung antarkalimat. Dosen juga memakai syarat ini di catatan koreksi Tugas 1 (paragraf minimal 3 kalimat)." },
      { prompt: "Penulisan paragraf dimulai dengan garis baru yang dimajukan", answer: "Indentasi (menjorok)", reason: "Tarigan (2008). Atau ditulis sejajar dengan jarak antarparagraf." }
    ] }
  ],
  flashcards: [
    { tag: "P9", q: "Apa itu paragraf?", a: "Bagian karangan berisi beberapa kalimat yang berkaitan secara utuh dan padu serta membentuk satu kesatuan pikiran." },
    { tag: "P9", q: "Empat bagian paragraf (secara lahiriah)?", a: "Kalimat topik/utama, kalimat penjelas, kalimat penegas, penghubung antarkalimat." },
    { tag: "P9", q: "Tiga syarat paragraf?", a: "Kepaduan, kesatuan, kelengkapan (di latihan: kohesi, koherensi, kelengkapan)." },
    { tag: "P9", q: "Empat unsur pembentuk kepaduan?", a: "Repetisi kata kunci, kata ganti, kata transisi, urutan isi paragraf." },
    { tag: "P9", q: "Deduktif vs induktif?", a: "Deduktif: kalimat utama di awal. Induktif: di akhir (sering diawali jadi, dengan demikian, oleh sebab itu)." },
    { tag: "P9", q: "Ineratif dan campuran?", a: "Ineratif: kalimat utama di tengah. Campuran/variatif: di awal dan akhir." },
    { tag: "P9", q: "Paragraf deskriptif (menurut letak)?", a: "Tidak memiliki kalimat utama karena semua kalimat adalah kalimat inti." },
    { tag: "P9", q: "Lima jenis paragraf menurut isi?", a: "Argumentasi, eksposisi, deskripsi, persuasi, narasi." },
    { tag: "P9", q: "Eksposisi menjelaskan apa?", a: "Tahapan proses suatu kegiatan secara sistematis, atau definisi suatu istilah/ilmu." },
    { tag: "P9", q: "Generalisasi?", a: "Sejumlah fakta khusus yang mirip → satu kesimpulan umum (tembaga, besi, perak memuai → logam memuai)." },
    { tag: "P9", q: "Sebab-akibat 1-akibat 2?", a: "Satu sebab menimbulkan akibat pertama, akibat pertama menimbulkan akibat kedua." },
    { tag: "P9", q: "Analogi vs perbandingan?", a: "Analogi menjelaskan hal yang belum dikenal lewat hal yang sudah dikenal. Perbandingan mengungkap persamaan dan perbedaan dua objek atau lebih." },
    { tag: "P9", q: "Paragraf sempurna vs sederhana?", a: "Sempurna: beberapa kalimat. Sederhana: satu kalimat." }
  ],
  quiz: [
    { q: "Rangkaian beberapa kalimat yang saling bertautan dan mengungkapkan satu ide (memiliki satu pikiran utama dan beberapa pikiran penjelas) disebut…", opts: ["frasa", "klausa", "wacana", "paragraf", "teks"], ans: 3, exp: "Latihan modul no. 1. Wacana = gabungan beberapa paragraf." },
    { q: "Syarat-syarat paragraf yang baik adalah…", opts: ["kohesi, koherensi, kelengkapan", "persatuan, kesatuan, kebersamaan", "kohesi dan koherensi", "lengkap, singkat, dan jelas", "menarik, kohesi, dan jelas"], ans: 0, exp: "Latihan modul no. 2. Tiga syarat: kepaduan, kesatuan, kelengkapan. Pilihan “kohesi dan koherensi” kurang satu." },
    { q: "Kepaduan dapat dibentuk dengan unsur-unsur berikut, kecuali…", opts: ["repetisi kata kunci", "penggunaan kata ganti", "penggunaan kata transisi", "urutan isi paragraf", "penggunaan kalimat menarik"], ans: 4, exp: "Latihan modul no. 3. Kalimat menarik tidak termasuk empat unsur kepaduan." },
    { q: "Paragraf yang gagasan utamanya ada di tengah disebut…", opts: ["paragraf induktif", "paragraf deduktif", "paragraf ineratif", "paragraf deskriptif", "paragraf campuran"], ans: 2, exp: "Latihan modul no. 4." },
    { q: "Paragraf yang gagasan utamanya ada di akhir disebut…", opts: ["paragraf deduktif", "paragraf induktif", "paragraf ineratif", "paragraf deskriptif", "paragraf campuran"], ans: 1, exp: "Latihan modul no. 5." },
    { q: "“Biasanya pelajar bahasa mampu menulis setelah menguasai tiga keterampilan yang lain. … Oleh karena itu, wajar jika keterampilan menulis dianggap sebagai keterampilan berbahasa yang paling sulit dikuasai oleh pembelajar bahasa.” Berdasarkan letak gagasan utamanya, paragraf tersebut termasuk paragraf…", opts: ["deduktif", "induktif", "ineratif", "deskriptif", "campuran"], ans: 1, exp: "Latihan modul no. 6. Simpulan di akhir dengan penanda “oleh karena itu”. Di modul, paragraf ini juga contoh teknik khusus-umum." },
    { q: "“Krisis minyak bumi … menambah parahnya inflasi. Dalam waktu singkat, harga minyak naik empat kali lipat. Biaya transportasi ikut naik. Ongkos produksi pun naik … Akibatnya harga barang menjadi tinggi pula.” Paragraf di atas dikembangkan dengan teknik…", opts: ["akibat-sebab", "generalisasi", "analogi", "sebab-akibat 1-akibat 2", "khusus-umum"], ans: 3, exp: "Latihan modul no. 7. Harga minyak naik → biaya naik (akibat 1) → harga barang naik (akibat 2)." },
    { q: "“Ada yang berpendapat bahwa mengoleksi benda-benda kuno tak ubahnya mengumpulkan sejarah masa lalu. Dengan mengoleksi benda kuno, seseorang akan berusaha mengetahui latar belakang benda itu sendiri. …” Gagasan pokok paragraf tersebut adalah…", opts: ["Mengoleksi benda kuno seperti mengumpulkan sejarah.", "Kolektor benda kuno harus membaca literatur.", "Benda-benda kuno memiliki nilai-nilai tertentu.", "Benda kuno harus diketahui latar belakangnya.", "Benda kuno merupakan cerminan masa lalu yang banyak mengandung sejarah."], ans: 0, exp: "Latihan modul no. 8. Paragraf deduktif: gagasan pokok di kalimat pertama. Pilihan lain hanya rincian." },
    { q: "“Tembaga jika dipanaskan akan memuai. Besi jika terkena panas juga akan memuai. Perak jika dipanaskan pun akan memuai. Dengan demikian, logam jika dipanaskan akan memuai.” Paragraf di atas dikembangkan dengan teknik…", opts: ["umum-khusus", "definisi", "analogi", "generalisasi", "sebab-akibat"], ans: 3, exp: "Latihan modul no. 9. Fakta-fakta sejenis → kesimpulan umum." },
    { q: "“Kebutuhan akan darah semakin meningkat dari tahun ke tahun. Hal ini antara lain disebabkan oleh majunya teknologi dalam bidang kedokteran. Pelayanan usaha transfusi darah dipercayakan oleh pemerintah kepada PMI. PMI berupaya menghimpun anggota donor darah sukarela … PMI menyimpan serta menyalurkan kepada penderita yang memerlukan.” Kesimpulan paragraf di atas adalah…", opts: ["PMI melakukan pelayanan transfusi darah bagi yang membutuhkan.", "Peranan PMI sebagai pusat pelayanan transfusi darah", "Upaya PMI pada masyarakat yang membutuhkan transfusi darah.", "Kemajuan teknologi meningkatkan kebutuhan darah.", "Keberadaan PMI menguntungkan pemerintah."], ans: 0, exp: "Latihan modul no. 10 (kunci disusun dari isi paragraf; modul tidak memberi kunci). A merangkum kalimat 3–5 dan berbentuk kalimat utuh. B dan C berupa frasa topik, bukan simpulan. D hanya kalimat 1–2. E tidak dibahas." },
    { q: "Paragraf deskriptif (menurut letak kalimat utama) berarti paragraf yang…", opts: ["kalimat utamanya di awal", "menggambarkan benda secara rinci", "tidak memiliki kalimat utama", "kalimat utamanya di awal dan akhir"], ans: 2, exp: "Semua kalimatnya kalimat inti. “Menggambarkan benda secara rinci” adalah paragraf deskripsi (menurut isi)." },
    { q: "Paragraf yang berisi ajakan agar pembaca mengikuti keinginan penulis adalah paragraf…", opts: ["argumentasi", "persuasi", "eksposisi", "narasi"], ans: 1, exp: "Penanda: mari, ayo, sebaiknya. Argumentasi hanya meyakinkan, tidak mengajak berbuat." },
    { q: "Paragraf yang menjelaskan tahapan suatu proses secara sistematis atau definisi suatu istilah adalah paragraf…", opts: ["deskripsi", "narasi", "eksposisi", "persuasi"], ans: 2, exp: "Contoh modul: paragraf tentang flamboyan (klasifikasi ilmiah dan asal nama)." },
    { q: "“Merawat tanaman hias sama halnya dengan merawat anak.” Kalimat ini menandai teknik pengembangan…", opts: ["perbandingan", "analogi", "contoh", "definisi"], ans: 1, exp: "Analogi: menjelaskan yang belum dikenal (merawat tanaman) lewat yang sudah dikenal (merawat anak)." },
    { q: "Semua kalimat dalam paragraf mendukung satu pikiran utama. Syarat ini disebut…", opts: ["kepaduan", "kesatuan", "kelengkapan", "kronologi"], ans: 1, exp: "Kepaduan = hubungan antarkalimat; kelengkapan = cukup kalimat penjelas." },
    { q: "Paragraf yang dikembangkan dengan mengungkapkan persamaan dan perbedaan dua objek atau lebih disebut paragraf…", opts: ["klasifikasi", "perbandingan", "generalisasi", "contoh"], ans: 1, exp: "Klasifikasi = mengelompokkan; generalisasi = fakta sejenis → simpulan." },
    { q: "Penggunaan kata “Hal ini”, “Tanaman ini”, atau “Ia” untuk merujuk kalimat sebelumnya membentuk kepaduan melalui…", opts: ["repetisi kata kunci", "penggunaan kata ganti", "urutan isi paragraf", "kalimat penegas"], ans: 1, exp: "Kata ganti (dan kata penunjuk) menghubungkan kalimat tanpa mengulang kata yang sama." }
  ],
  ringkasan: `*BAHASA INDONESIA — PERTEMUAN 9*
🧱 *Penyusunan dan Pengembangan Paragraf*

*Bagian paragraf:* kalimat utama, kalimat penjelas, kalimat penegas, penghubung antarkalimat.
*Syarat:* kepaduan (repetisi kata kunci, kata ganti, kata transisi, urutan isi), kesatuan (satu pikiran utama), kelengkapan (cukup kalimat penjelas). Di latihan: kohesi, koherensi, kelengkapan.

*Menurut letak kalimat utama:*
• Deduktif = awal • Induktif = akhir • Ineratif = tengah
• Campuran/variatif = awal + akhir • Deskriptif = tanpa kalimat utama

*Menurut isi:* argumentasi (pendapat), eksposisi (proses/definisi), deskripsi (gambaran detail), persuasi (ajakan), narasi (cerita: peristiwa, tokoh, latar).

*12 teknik pengembangan:* umum-khusus, khusus-umum, generalisasi, definisi, sebab-akibat, akibat-sebab, sebab-akibat 1-akibat 2, analogi, kronologi, perbandingan, contoh, klasifikasi.`
};
