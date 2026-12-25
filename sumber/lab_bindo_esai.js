// Bahasa Indonesia P12–P15 (esai argumentasi ilmiah, Tugas 2): data simulator.
// Logikanya ada di web/src/scripts/labs.js (LAB_SUSUN, LAB_REVISI, LAB_SITASI, dan LAB_PERIKSA milik P7).
// Semua contoh paragraf memakai topik yang berbeda-beda, jadi tidak membentuk satu esai utuh yang bisa disalin.

// P12 • susun kalimat acak menjadi paragraf argumentasi. kal = urutan yang benar; sumbang = kalimat yang tidak ikut dipakai.
const susun = {
  type: "lab-susun", label: "Simulator • Susun Paragraf Argumentasi", title: "Urutkan Kalimatnya, Sisihkan yang Tidak Sesuai",
  desc: "Klik kalimat sesuai urutan yang menurutmu benar. Setiap soal punya satu kalimat sumbang: isinya benar, tetapi tidak mendukung klaim, jadi jangan dimasukkan. Perhatikan kata rujukan (itu, tersebut, artinya, oleh karena itu) karena kata itu menunjukkan kalimat mana yang harus ada sebelumnya.",
  items: [
    { nama: "Isi: alasan + bukti", topik: "Paragraf isi tentang media sosial dan budaya daerah", kal: [
      { t: "Media sosial memudahkan budaya daerah dikenal di luar tempat asalnya.", p: "Klaim", w: "Pendapat yang akan dibuktikan. Kalimat lain di paragraf ini menjelaskan kalimat ini." },
      { t: "Kemudahan itu muncul karena setiap pengguna dapat mengunggah konten tanpa melalui lembaga penyiaran.", p: "Alasan", w: "Menjawab “mengapa klaimnya benar?”. “Kemudahan itu” merujuk ke kata “memudahkan” di klaim." },
      { t: "Khatimah (2018) menjelaskan bahwa media sosial memudahkan orang berkomunikasi, berpartisipasi, dan membentuk jaringan.", p: "Bukti + sitasi", w: "Keterangan dari sumber. Nama dan tahun disebut supaya pembaca bisa memeriksanya." },
      { t: "Jaringan seperti itulah yang membuat rekaman tari daerah dapat ditonton oleh orang di negara lain.", p: "Tafsiran", w: "Menghubungkan bukti dengan klaim. Tanpa kalimat ini, pembaca harus menebak apa gunanya kutipan tadi." },
      { t: "Dengan demikian, perkenalan budaya tidak lagi bergantung pada stasiun televisi atau pertunjukan langsung.", p: "Penegas", w: "Menutup paragraf dengan makna yang lebih tajam daripada klaim, bukan sekadar mengulang." }],
      sumbang: { t: "Instagram dan WhatsApp dimiliki oleh perusahaan yang sama.", w: "Benar, tetapi tidak menjelaskan mengapa budaya daerah lebih mudah dikenal. Kalimat seperti ini merusak kesatuan paragraf (P9)." } },
    { nama: "Isi: sumber sebagai dasar", topik: "Paragraf isi tentang perbedaan makna pesan", kal: [
      { t: "Pesan yang sama dapat dipahami berbeda oleh orang dari budaya yang berbeda.", p: "Klaim", w: "Pernyataan umum yang perlu didukung." },
      { t: "Perbedaan tersebut terjadi karena cara memilih dan mengemas pesan dipelajari dari lingkungan.", p: "Alasan", w: "“Perbedaan tersebut” hanya bisa muncul sesudah klaim." },
      { t: "Menurut Halik (2015), budaya ikut menentukan siapa yang diajak bicara, hal yang boleh disampaikan, dan simbol yang dipakai.", p: "Bukti + sitasi", w: "Parafrase dari sumber. Pola “Menurut X (tahun), …” langsung diikuti isi pendapatnya, tanpa “menjelaskan bahwa”." },
      { t: "Artinya, sebuah gestur yang sopan di satu daerah dapat terasa kasar di daerah lain.", p: "Tafsiran", w: "“Artinya” membuka penjelasan atas bukti di kalimat sebelumnya." },
      { t: "Oleh karena itu, latar budaya lawan bicara perlu dikenali sebelum pesannya dinilai.", p: "Penegas", w: "Simpulan yang diambil dari seluruh paragraf." }],
      sumbang: { t: "Bahasa Indonesia memiliki banyak kata serapan dari bahasa Belanda.", w: "Masih tentang bahasa, tetapi bukan tentang perbedaan cara memahami pesan." } },
    { nama: "Isi: menjawab sanggahan", topik: "Paragraf isi yang menanggapi pendapat lain (topik pencadangan data)", kal: [
      { t: "Sebagian orang menilai pencadangan data merepotkan.", p: "Pandangan lain", w: "Pendapat yang berlawanan disebut dulu dengan adil, tanpa diejek." },
      { t: "Penilaian itu masuk akal jika berkas harus disalin sendiri setiap hari.", p: "Pengakuan", w: "Mengakui bagian yang benar membuat penulis terlihat objektif." },
      { t: "Akan tetapi, layanan penyimpanan awan dapat menyalin berkas secara otomatis.", p: "Bantahan", w: "“Akan tetapi” membalik arah. Konjungsi antarkalimat ini benar di awal kalimat, asalkan bukan di awal paragraf." },
      { t: "Layanan tersebut cukup diatur satu kali pada awal pemakaian.", p: "Penjelas", w: "“Layanan tersebut” merujuk ke layanan penyimpanan awan." },
      { t: "Dengan demikian, alasan merepotkan tidak lagi cukup kuat untuk menunda pencadangan.", p: "Penegas", w: "Kembali ke klaim penulis setelah sanggahan dijawab." }],
      sumbang: { t: "Harga laptop berbeda-beda menurut mereknya.", w: "Tidak berhubungan dengan repot atau tidaknya pencadangan." } },
    { nama: "Pembuka", topik: "Paragraf pembuka (topik antrean di puskesmas)", kal: [
      { t: "Banyak layanan kesehatan masih memakai nomor antrean dari kertas.", p: "Keadaan nyata", w: "Pembuka berangkat dari keadaan yang dikenal pembaca." },
      { t: "Dengan cara itu, pasien harus datang pagi tanpa tahu kapan akan dipanggil.", p: "Masalah", w: "“Dengan cara itu” merujuk ke nomor antrean kertas." },
      { t: "Akibatnya, ruang tunggu penuh dan waktu pasien terbuang.", p: "Dampak", w: "Menunjukkan mengapa masalahnya penting." },
      { t: "Oleh karena itu, antrean daring perlu diterapkan karena mempersingkat waktu tunggu dan mengurangi penumpukan pasien.", p: "Tesis", w: "Sikap penulis + dua alasan. Dua alasan ini menjadi peta: masing-masing dibahas di satu paragraf isi." }],
      sumbang: { t: "Puskesmas adalah singkatan dari pusat kesehatan masyarakat.", w: "Definisi yang sudah diketahui pembaca. Pembuka yang berisi definisi menunda tesis." } },
    { nama: "Penutup", topik: "Paragraf penutup (topik keamanan akun)", kal: [
      { t: "Keamanan akun tidak cukup dijaga dengan kata sandi saja.", p: "Penegasan tesis", w: "Tesis diulang dengan kalimat yang berbeda dari pembuka." },
      { t: "Kata sandi mudah bocor karena sering dipakai ulang di banyak layanan.", p: "Rangkuman argumen 1", w: "Inti paragraf isi pertama, cukup satu kalimat." },
      { t: "Celah tersebut dapat ditutup dengan verifikasi dua langkah yang meminta bukti kedua saat masuk.", p: "Rangkuman argumen 2", w: "“Celah tersebut” merujuk ke kata sandi yang bocor." },
      { t: "Oleh karena itu, kampus sebaiknya mewajibkan verifikasi dua langkah pada akun mahasiswa.", p: "Saran", w: "Saran yang jelas: siapa melakukan apa. Bandingkan dengan “semoga bermanfaat”." }],
      sumbang: { t: "Sidik jari juga mulai dipakai untuk membayar belanja.", w: "Informasi baru. Penutup hanya menyimpulkan hal yang sudah dibahas." } }
  ]
};

// P13 • revisi kalimat dari Contoh Tugas 2 di LMS. bag = potongan kalimat; x = bermasalah (dengan alasan w).
const revisi = {
  type: "lab-revisi", label: "Simulator • Bengkel Revisi", title: "Temukan Bagian yang Bermasalah, Pilih Perbaikannya",
  desc: "Sepuluh kalimat dari Contoh Tugas 2 di LMS. Langkah 1: klik semua bagian yang perlu diperbaiki. Langkah 2: pilih hasil revisi yang paling tepat. Perbaikannya mengubah kalimat sesedikit mungkin supaya maksud penulis tetap sama.",
  items: [
    { src: "Contoh Tugas 2, paragraf 1", lapis: "Kalimat dan ejaan", bag: [
      { t: "akan tetapi,", x: 1, w: "Awal kalimat harus diawali huruf kapital: “Akan tetapi,”." },
      { t: "banyak manusia berdialog lebih cenderung ke arah komunikasi dengan gaya nonverbal", x: 1, w: "Terlalu panjang untuk maksud yang sederhana: “banyak orang lebih memilih komunikasi nonverbal”." },
      { t: "sebab agar", x: 1, w: "Dua kata hubung dengan tugas berbeda dipakai sekaligus. “Sebab” menyatakan alasan, “agar” menyatakan tujuan. Pilih satu." },
      { t: "mudah dipahami dan dicerna." }],
      opsi: [
        { t: "Akan tetapi, banyak orang lebih memilih komunikasi nonverbal karena lebih mudah dipahami.", ok: 1, w: "Kapital benar, satu kata hubung, dan kalimatnya ringkas." },
        { t: "Tetapi, banyak orang lebih memilih komunikasi nonverbal, karena lebih mudah dipahami.", w: "“Tetapi” tidak dipakai di awal kalimat, dan “karena” di tengah kalimat tidak didahului koma." },
        { t: "Akan tetapi, banyak manusia berdialog lebih cenderung nonverbal agar supaya mudah dipahami.", w: "“Agar supaya” juga dobel. Pilih “agar” atau “supaya”." }],
      note: "Kalimatnya sudah rapi, tetapi <strong>isinya</strong> masih perlu bukti: dari mana diketahui bahwa <em>banyak</em> orang memilih nonverbal? Di esai ilmiah, pernyataan jumlah seperti ini butuh sumber atau diganti pernyataan yang bisa dipertanggungjawabkan." },
    { src: "Contoh Tugas 2, paragraf 1", lapis: "Kalimat", bag: [
      { t: "Selain itu," },
      { t: "Komunikasi", x: 1, w: "Sesudah koma dan bukan nama diri, jadi huruf kecil: “komunikasi”." },
      { t: "juga merupakan salah satu perilaku," },
      { t: "dari perilaku itulah yang memberikan pesan sebelum pesan itu diobservasi oleh seseorang,", x: 1, w: "Diawali kata depan “dari” dan diikuti “yang”, sehingga tidak jelas siapa subjeknya. Kalimat baru juga hanya disambung dengan koma." },
      { t: "dan setiap perilaku itu juga memberikan makna dan pesan." }],
      opsi: [
        { t: "Selain itu, komunikasi merupakan perilaku. Setiap perilaku menyampaikan pesan yang dapat diamati dan dimaknai oleh orang lain.", ok: 1, w: "Satu kalimat panjang dipecah menjadi dua, masing-masing dengan subjek dan predikat yang jelas." },
        { t: "Selain itu, komunikasi juga merupakan perilaku, dari perilaku itulah yang memberikan pesan dan makna.", w: "Bagian “dari perilaku itulah yang …” masih tanpa subjek yang jelas." },
        { t: "Selain itu, dalam komunikasi merupakan salah satu perilaku yang memberikan pesan.", w: "“Dalam komunikasi merupakan …” menghilangkan subjek karena didahului kata depan (P5)." }],
      note: "Tanda kalimat perlu dipecah: ada lebih dari dua gagasan, atau pembaca harus mengulang dari awal untuk mencari subjeknya." },
    { src: "Contoh Tugas 2, paragraf 1", lapis: "Kalimat dan ejaan", bag: [
      { t: "Dengan demikian", x: 1, w: "Penghubung antarkalimat diikuti koma: “Dengan demikian,”." },
      { t: "tidak dapat dipungkiri lagi bahwasanya", x: 1, w: "Penegasan panjang yang tidak menambah bukti. Langsung nyatakan isinya." },
      { t: "manusia" },
      { t: "tidak mungkin untuk tidak", x: 1, w: "“Untuk” tidak diperlukan: “tidak mungkin tidak”." },
      { t: "berkomunikasi." }],
      opsi: [
        { t: "Dengan demikian, manusia tidak mungkin tidak berkomunikasi.", ok: 1, w: "Koma lengkap dan kata yang tidak perlu sudah hilang." },
        { t: "Dengan demikian tidak dapat dipungkiri bahwa manusia tidak mungkin tidak berkomunikasi.", w: "Koma sesudah “Dengan demikian” belum ada." },
        { t: "Jadi dengan demikian, manusia tidak mungkin tidak berkomunikasi.", w: "“Jadi” dan “dengan demikian” sama-sama penanda simpulan. Pilih satu." }],
      note: "Gagasan ini dikenal luas sebagai aksioma komunikasi Watzlawick, Beavin, dan Jackson (1967). Gagasan milik orang lain perlu sitasi. Baca dan kutip sumber yang benar-benar dibaca, atau pakai pola <em>dalam</em> untuk sumber kedua (P11)." },
    { src: "Contoh Tugas 2, paragraf 2", lapis: "Ejaan", bag: [
      { t: "… yang memudahkan semua orang untuk dapat berkomunikasi, berpartisipasi," },
      { t: "saling berbagi dan membentuk", x: 1, w: "Rincian lebih dari dua unsur memakai koma sebelum “dan” (EYD V): “berpartisipasi, saling berbagi, dan membentuk”." },
      { t: "sebuah jaringan secara" },
      { t: "onlinse", x: 1, w: "Salah ketik. “Online” dicetak miring, atau pakai padanannya: “daring”." },
      { t: "(Khatimah, 2018)." }],
      opsi: [
        { t: "… yang memudahkan orang berkomunikasi, berpartisipasi, saling berbagi, dan membentuk jaringan secara daring (Khatimah, 2018).", ok: 1, w: "Koma perincian lengkap, salah ketik hilang, sitasi tetap di sebelum titik." },
        { t: "… yang memudahkan orang berkomunikasi, berpartisipasi, saling berbagi, dan membentuk jaringan secara daring. (Khatimah, 2018)", w: "Sitasi di akhir kalimat ditulis <strong>sebelum</strong> titik, karena masih bagian dari kalimat itu." },
        { t: "… yang memudahkan orang berkomunikasi, berpartisipasi, saling berbagi dan membentuk jaringan secara online (Khatimah, 2018).", w: "Koma sebelum “dan” belum ada, dan “online” belum dicetak miring." }],
      note: "Salah ketik tidak mengubah arti, tetapi mudah ditemukan pembaca dan mengurangi kepercayaan pada tulisan. Pemeriksa ejaan di pengolah kata biasanya sudah menandainya." },
    { src: "Contoh Tugas 2, paragraf 2", lapis: "Kalimat dan ejaan", bag: [
      { t: "media sosial adalah", x: 1, w: "Awal kalimat, jadi “Media sosial”." },
      { t: "media online yang mendukung interaksi sosial" },
      { t: "dan media sosial menggunakan", x: 1, w: "Subjek yang sama diulang di kalimat yang sama. Cukup “dan menggunakan”." },
      { t: "teknologi berbasis web yang mengubah komunikasi menjadi dialog interaktif (Liedfray et al., 2022)." }],
      opsi: [
        { t: "Media sosial adalah media daring yang mendukung interaksi sosial dan menggunakan teknologi berbasis web untuk mengubah komunikasi menjadi dialog interaktif (Liedfray et al., 2022).", ok: 1, w: "Kapital benar dan subjek cukup disebut sekali." },
        { t: "Media sosial adalah media daring yang mendukung interaksi sosial. Dan menggunakan teknologi berbasis web (Liedfray et al., 2022).", w: "“Dan” tidak membuka kalimat, dan kalimat keduanya kehilangan subjek." },
        { t: "Adapun media sosial merupakan adalah media daring yang mendukung interaksi sosial (Liedfray et al., 2022).", w: "“Merupakan” dan “adalah” bertugas sama. Pilih satu." }],
      note: "Di lapisan isi: paragraf 2 sudah menjelaskan pengertian media sosial dari Khatimah (2018). Dua definisi berurutan membuat paragraf berputar. Pilih satu, atau tunjukkan apa yang <em>ditambahkan</em> oleh sumber kedua." },
    { src: "Contoh Tugas 2, paragraf 2", lapis: "Isi dan pilihan kata", bag: [
      { t: "Hal ini" },
      { t: "membuktikan bahwasanya", x: 1, w: "Terlalu kuat. Banyaknya aplikasi menunjukkan sesuatu, tetapi belum membuktikan. Pakai “menunjukkan bahwa”." },
      { t: "kemajuan teknologi komunikasi semakin canggih.", x: 1, w: "Yang canggih adalah teknologinya, bukan kemajuannya. Kemajuan bisa pesat atau lambat." }],
      opsi: [
        { t: "Beragamnya platform itu menunjukkan bahwa teknologi komunikasi semakin berkembang.", ok: 1, w: "Rujukan “hal ini” diperjelas, kata kerjanya sesuai dengan kekuatan bukti, dan pasangan katanya tepat." },
        { t: "Hal ini membuktikan bahwa kemajuan teknologi komunikasi semakin canggih sekali.", w: "Masih “membuktikan”, dan “semakin … sekali” berlebihan." },
        { t: "Hal ini menunjukkan bahwa kemajuan teknologi komunikasi semakin canggih.", w: "Kata kerjanya sudah tepat, tetapi “kemajuan … canggih” belum diperbaiki." }],
      note: "Tangga kekuatan kata kerja: <em>mengisyaratkan → menunjukkan → membuktikan</em>. Pakai “membuktikan” hanya jika buktinya menutup kemungkinan lain." },
    { src: "Contoh Tugas 2, paragraf 2", lapis: "Kalimat", bag: [
      { t: "Maka dari itu,", x: 1, w: "Catatan Tugas 2 no. 8 meminta “maka” tidak membuka kalimat. Pakai “Oleh karena itu,”." },
      { t: "tanpa disadari bahwa", x: 1, w: "Membuat seluruh kalimat menjadi anak kalimat, sehingga tidak ada induk kalimatnya." },
      { t: "peran media sosial sebagai media komunikasi antarbudaya sangat penting." }],
      opsi: [
        { t: "Oleh karena itu, media sosial berperan penting sebagai media komunikasi antarbudaya.", ok: 1, w: "Ada subjek (media sosial) dan predikat (berperan penting)." },
        { t: "Oleh karena itu, tanpa disadari bahwa media sosial berperan penting sebagai media komunikasi antarbudaya.", w: "“Tanpa disadari bahwa” masih menghilangkan induk kalimat." },
        { t: "Sehingga media sosial berperan penting sebagai media komunikasi antarbudaya.", w: "“Sehingga” tidak membuka kalimat (catatan Tugas 2 no. 8)." }],
      note: "Kalimat ini sebenarnya <strong>tesis</strong> esai, tetapi baru muncul di akhir paragraf 2. Pada lapisan isi, kalimat seperti ini dipindahkan ke akhir paragraf pembuka." },
    { src: "Contoh Tugas 2, paragraf 4", lapis: "Kalimat", bag: [
      { t: "Meninjau lebih jauh bahwa", x: 1, w: "Siapa yang meninjau? Tidak disebut, dan “bahwa” mengubah sisanya menjadi anak kalimat." },
      { t: "komunikasi memiliki dampak" },
      { t: "yang sangat signifikan", x: 1, w: "“Signifikan” dalam tulisan ilmiah biasanya merujuk ke hasil uji statistik. Tanpa data, pakai “besar” atau jelaskan dampaknya." },
      { t: "terhadap kebudayaan." }],
      opsi: [
        { t: "Komunikasi berdampak besar terhadap kebudayaan.", ok: 1, w: "Subjek langsung di depan dan pembukanya tidak bertele-tele." },
        { t: "Meninjau lebih jauh, bahwa komunikasi memiliki dampak yang signifikan terhadap kebudayaan.", w: "Menambah koma tidak memunculkan induk kalimat." },
        { t: "Jika ditinjau lebih jauh bahwa komunikasi berdampak besar terhadap kebudayaan.", w: "Masih anak kalimat semua. Hapus “bahwa” dan beri koma, atau mulai langsung dari “Komunikasi …”." }],
      note: "Sesudah kalimatnya benar, jelaskan <em>dampak apa</em>. Kalimat utama yang umum perlu diikuti rincian supaya paragraf lengkap." },
    { src: "Contoh Tugas 2, paragraf 4", lapis: "Isi dan kalimat", bag: [
      { t: "Oleh karena itu," },
      { t: "sebagai bangsa yang berkembang dari negara lain", x: 1, w: "Maksudnya kabur: bangsa mana, dan apa hubungannya dengan negara lain?" },
      { t: "maka hal ini", x: 1, w: "“Oleh karena itu … maka …” menandai akibat dua kali, dan “hal ini” tidak jelas merujuk ke mana." },
      { t: "menjadi kesempatan emas untuk" },
      { t: "memperkenalkan antarbudaya", x: 1, w: "“Antar-” adalah bentuk terikat, artinya “di antara”. Yang diperkenalkan adalah budaya, bukan antarbudaya." },
      { t: "melalui media komunikasi." }],
      opsi: [
        { t: "Oleh karena itu, media sosial menjadi kesempatan bagi Indonesia untuk memperkenalkan budayanya ke negara lain.", ok: 1, w: "Pelaku, tindakan, dan tujuannya jelas." },
        { t: "Oleh karena itu, maka media sosial menjadi kesempatan emas untuk memperkenalkan antarbudaya.", w: "“Oleh karena itu, maka” dobel, dan “memperkenalkan antarbudaya” belum diperbaiki." },
        { t: "Oleh karena itu, sebagai bangsa yang berkembang, hal ini menjadi kesempatan untuk antarbudaya.", w: "“Hal ini” masih kabur dan “untuk antarbudaya” tidak bermakna." }],
      note: "Uji cepat kata ber-<em>antar-</em>: selalu butuh kata yang diterangkan (komunikasi <u>antarbudaya</u>, hubungan <u>antarnegara</u>, dialog <u>antarmanusia</u>)." },
    { src: "Contoh Tugas 2, paragraf 4", lapis: "Isi dan pilihan kata", bag: [
      { t: "Setiap negara memiliki budaya yang" },
      { t: "sangat luar biasa,", x: 1, w: "“Luar biasa” sudah berarti melebihi yang biasa, jadi “sangat” berlebihan. Selain itu, ini pujian, bukan argumen." },
      { t: "dan" },
      { t: "sangat disayangkan ketika", x: 1, w: "Ungkapan perasaan. Tulisan ilmiah menyatakan keadaan dan akibatnya." },
      { t: "budaya itu belum sampai ke ranah internasional." }],
      opsi: [
        { t: "Setiap negara memiliki budaya yang khas, tetapi tidak semuanya dikenal di tingkat internasional.", ok: 1, w: "Netral, bisa diperiksa, dan pertentangannya jelas (tetapi, didahului koma)." },
        { t: "Setiap negara memiliki budaya yang amat sangat luar biasa, tetapi sayang sekali belum dikenal.", w: "Justru menambah kata berlebihan dan ungkapan perasaan." },
        { t: "Setiap negara memiliki budaya yang khas. Tetapi tidak semuanya dikenal di tingkat internasional.", w: "“Tetapi” tidak membuka kalimat. Gabungkan dengan koma, atau pakai “Akan tetapi,”." }],
      note: "Kata yang sering menandakan pujian tanpa bukti: <em>sangat luar biasa, sangat penting, emas, tidak perlu diragukan</em>. Ganti dengan keterangan yang bisa diperiksa." }
  ]
};

// P14 • mencocokkan sitasi di teks dengan daftar pustaka
const sitasi = {
  type: "lab-sitasi", label: "Simulator • Pencocok Sitasi", title: "Apakah Setiap Kutipan Punya Pasangan di Daftar Pustaka?",
  desc: "Tempel isi esai di kotak pertama dan daftar pustaka di kotak kedua. Pencocok mencari sitasi berpola nama + tahun, lalu memasangkannya dengan daftar pustaka. Teks hanya diperiksa di perangkat ini: tidak dikirim dan tidak disimpan. Catatan kaki (footnote) dan kebenaran isi kutipan tetap perlu dicek sendiri.",
  contoh: [
    { label: "Contoh cocok", teks: "Media sosial memudahkan orang membentuk jaringan (Khatimah, 2018). Komunikasi di dalamnya berbentuk dialog interaktif (Liedfray et al., 2022).\nMenurut Halik (2015), budaya menentukan cara manusia mengemas pesan. Oleh karena itu, latar budaya lawan bicara perlu dikenali.", pustaka: "Halik, A. (2015). Peran Media Massa dalam Komunikasi Antarbudaya. Jurnal Al-Khitabah, 2(1), 83–92.\nKhatimah, H. (2018). Posisi dan Peran Media dalam Kehidupan Masyarakat. Tasamuh, 16(1), 119–138.\nLiedfray, T., Waani, F. J., & Lasut, J. J. (2022). Peran Media Sosial dalam Mempererat Interaksi antar Keluarga di Desa Esandom Kecamatan Tombatu Timur Kabupaten Minahasa Tenggara. Jurnal Ilmiah Society, 2(1)." },
    { label: "Contoh bermasalah", teks: "Media sosial memudahkan orang membentuk jaringan (Khatimah, 2019). Komunikasi di dalamnya berbentuk dialog interaktif (Liedfray et al., 2022).\nMenurut Halik (2015) menjelaskan bahwa budaya menentukan cara manusia mengemas pesan. Yunus Abidin (2019) membahas konsep dasar bahasa Indonesia.\nManusia menyampaikan pesan lewat sikap dan gerak tubuh (Mulyana, 2010).", pustaka: "Liedfray, T., Waani, F. J., & Lasut, J. J. (2022). Peran Media Sosial dalam Mempererat Interaksi antar Keluarga di Desa Esandom Kecamatan Tombatu Timur Kabupaten Minahasa Tenggara. Jurnal Ilmiah Society, 2(1).\nHalik, A. (2015). Peran Media Massa dalam Komunikasi Antarbudaya. Jurnal Al-Khitabah, 2(1), 83–92.\nKhatimah, H. (2018). Posisi dan Peran Media dalam Kehidupan Masyarakat. Tasamuh, 16(1), 119–138.\nAbidin, Yunus. 2019. Konsep Dasar Bahasa Indonesia. Jakarta Timur: Bumi Aksara.\nKeraf, Gorys. 2004. Komposisi. Ende: Nusa Indah." }
  ]
};

// P15 • pemeriksa bahasa untuk Tugas 2. Logikanya sama dengan Pemeriksa Tugas 1 (P7), nomornya memakai catatan Tugas 2 (22 butir).
const P7 = require("./lab_bindo_periksa.js");
const periksa = Object.assign({}, P7, {
  label: "Simulator • Pemeriksa Tugas 2", title: "Periksa Bahasa, Kutipan, dan Kelengkapan Tugas 2",
  desc: "Tempel esaimu lengkap dari pernyataan orisinalitas sampai daftar pustaka. Pemeriksa menandai pelanggaran yang bisa dikenali otomatis dari 22 catatan dosen untuk Tugas 2, dengan nomor catatannya. Isi daftar pustaka tidak ikut diperiksa bahasanya. Teks tidak dikirim dan tidak disimpan.",
  // nomor catatan Tugas 1 → nomor catatan Tugas 2 (nomor 1–8 sama)
  petaNo: { 9: 9, 10: 9, 11: 10, 13: 12, 14: 13, 15: 14, 16: 15, 17: 16, 18: 17, 19: 18, 20: 19 },
  minKata: 0, // catatan Tugas 2 tidak menyebut panjang minimal
  bersitasi: { pernyataan: 2, kutipan: 21, pustaka: 22 },
  manual: [
    { no: 1, t: "Dikirim sebagai berkas PDF, dan PDF-nya sudah dibuka lagi" },
    { no: 2, t: "Pernyataan orisinalitas ada dan isinya benar" },
    { no: 11, t: "Pendapat sendiri (dari Tugas 1 atau topik baru) ditambah penjelasan dari pustaka" },
    { no: 21, t: "Semua kutipan memakai satu gaya: bodynote saja atau footnote saja" },
    { no: 22, t: "Daftar pustaka ada sesudah paragraf terakhir dan cocok dengan kutipannya (simulator P14)" },
    { no: 14, t: "Berbentuk paragraf, bukan poin dan bukan makalah dengan bab" },
    { no: 20, t: "Rata kanan-kiri, awal paragraf menjorok 1 tab (7–8 ketukan), atau tulisan tangan yang rapi" },
    { no: 6, t: "Sudah dibaca ulang: setiap kalimat punya subjek dan predikat, dan tidak mubazir" }
  ],
  contoh: "Pentingnya Literasi Digital Bagi Mahasiswa\nLiterasi digital adalah kemampuan memakai teknologi dengan bijak. Menurut saya kemampuan ini penting. Sehingga setiap mahasiswa perlu mempelajarinya.\nSelain itu, banyak informasi beredar tanpa di periksa. Khatimah (2018) membahas peran media bagi masyarakat. Pembaca sering percaya, karena judulnya menarik.\nLiterasi digital tidak hanya soal alat, juga soal sikap. Mahasiswa yang terlatih akan memeriksa sumber dulu. Tapi latihan itu jarang diberikan dikelas.\nDaftar Pustaka\nKhatimah, H. (2018). Posisi dan Peran Media dalam Kehidupan Masyarakat. Tasamuh, 16(1), 119–138."
});

module.exports = { susun, revisi, sitasi, periksa };
