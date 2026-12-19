// Bahasa Indonesia P9–P11 (menuju UAS): data simulator. Logikanya ada di web/src/scripts/labs.js
// (LAB_PARAGRAF, LAB_JUDUL, LAB_PUSTAKA); di sini hanya isi latihan dan daftar kata.
const MODUL9 = "Contoh dari modul P9 (disadur modul dari alodokter.com)";

// P9 • kalimat utama → jenis paragraf menurut letak kalimat utama. utama = indeks kalimat utama (mulai 0).
const paragraf = {
  type: "lab-paragraf", label: "Simulator • Letak Kalimat Utama", title: "Temukan Kalimat Utama, Tentukan Jenis Paragrafnya",
  desc: "Langkah 1: klik kalimat yang memuat gagasan umum. Langkah 2: tentukan jenis paragraf dari letak kalimat itu. Paragraf 1–5 adalah lima contoh “daun kelor” dari modul: isinya hampir sama, yang berubah hanya letak kalimat utamanya.",
  items: [
    { jenis: "deduktif", utama: [0], src: MODUL9, kal: [
      "Manfaat daun kelor bagi kesehatan tidak perlu diragukan lagi.",
      "Tanaman ini memang sudah lama dikenal sebagai tanaman herbal yang baik untuk menjaga tekanan darah hingga mencegah kanker.",
      "Tak hanya itu, daun kelor ternyata memiliki beragam manfaat lainnya.",
      "Daun kelor dapat diolah menjadi jamu, teh herbal, dan suplemen.",
      "Tak sedikit pula orang yang menggunakan daun kelor sebagai bahan masakan.",
      "Dalam pengobatan tradisional, daun kelor dipercaya berkhasiat untuk mengobati diabetes, nyeri sendi, infeksi bakteri, hingga kanker."],
      teknik: "umum-khusus (pernyataan umum dulu, lalu rinciannya).",
      note: "Kalimat 2–6 semuanya merinci <em>manfaat</em> yang disebut di kalimat 1. Kalimat utama deduktif bermakna umum dan menyeluruh." },
    { jenis: "induktif", utama: [5], src: MODUL9, kal: [
      "Daun kelor memang sudah lama dikenal sebagai tanaman herbal yang baik untuk menjaga tekanan darah hingga mencegah kanker.",
      "Tak hanya itu, daun kelor ternyata memiliki beragam manfaat lainnya.",
      "Daun kelor dapat diolah menjadi jamu, teh herbal, dan suplemen.",
      "Tak sedikit pula orang yang menggunakan daun kelor sebagai bahan masakan.",
      "Dalam pengobatan tradisional, daun kelor dipercaya berkhasiat untuk mengobati diabetes, nyeri sendi, infeksi bakteri, hingga kanker.",
      "Tidak perlu diragukan lagi bahwa daun kelor memiliki banyak manfaat bagi kesehatan."],
      teknik: "khusus-umum (rincian dulu, simpulan di akhir).",
      note: "Kalimat terakhir merangkum semua rincian sebelumnya. Penanda simpulan yang sering muncul: <em>jadi, dengan demikian, oleh sebab itu, hal itulah</em>." },
    { jenis: "ineratif", utama: [3], src: MODUL9, kal: [
      "Tanaman ini memang sudah lama dikenal sebagai tanaman herbal yang baik untuk menjaga tekanan darah hingga mencegah kanker.",
      "Tak hanya itu, daun kelor ternyata memiliki beragam manfaat lainnya.",
      "Daun kelor dapat diolah menjadi jamu, teh herbal, dan suplemen.",
      "Manfaat daun kelor bagi kesehatan tidak perlu diragukan lagi.",
      "Tak sedikit orang yang menggunakan daun kelor sebagai bahan masakan.",
      "Dalam pengobatan tradisional, daun kelor dipercaya berkhasiat untuk mengobati diabetes, nyeri sendi, infeksi bakteri, hingga kanker."],
      note: "Kalimat utama di tengah, diapit kalimat penjelas. Catatan: di contoh modul, kalimat pertama dibuka “Tanaman ini” padahal tanamannya belum disebut, jadi rujukannya menggantung. Saat menulis sendiri, sebut dulu bendanya (“Tanaman kelor …”)." },
    { jenis: "campuran", utama: [0, 6], src: MODUL9, kal: [
      "Manfaat daun kelor bagi kesehatan tidak perlu diragukan lagi.",
      "Tanaman ini memang sudah lama dikenal sebagai tanaman herbal yang baik untuk menjaga tekanan darah hingga mencegah kanker.",
      "Tak hanya itu, daun kelor ternyata memiliki beragam manfaat lainnya.",
      "Daun kelor dapat diolah menjadi jamu, teh herbal, dan suplemen.",
      "Tak sedikit pula orang yang menggunakan daun kelor sebagai bahan masakan.",
      "Dalam pengobatan tradisional, daun kelor dipercaya berkhasiat untuk mengobati diabetes, nyeri sendi, infeksi bakteri, hingga kanker.",
      "Tak dapat dipungkiri, daun kelor memang memiliki banyak manfaat bagi kesehatan."],
      note: "Gagasan yang sama muncul dua kali: dibuka sebagai pernyataan umum, ditutup sebagai simpulan. Modul menyebutnya paragraf variatif/campuran." },
    { jenis: "deskriptif", utama: [], src: "Contoh dari modul P9 (disadur modul dari wikipedia.org)", kal: [
      "Tanaman kelor memiliki ketinggian 7 sampai 11 meter, berbatang berkayu (lignosus), tegak, berwarna putih kotor, kulit tipis, permukaan kasar.",
      "Tipe percabangan kelor adalah simpodial, arah cabang tegak atau miring, cenderung tumbuh lurus dan memanjang.",
      "Batang kelor berupa batang majemuk, bertangkai panjang, tersusun berseling, beranak daun gasal.",
      "Helai daun saat muda berwarna hijau muda dan berukuran kecil dengan diameter 1 sampai 2 cm.",
      "Buah berbentuk panjang bersegi tiga, panjang 20 sampai 60 cm, buah muda berwarna hijau dan setelah tua menjadi cokelat, bentuk biji bulat berwarna coklat kehitaman.",
      "Akarnya berjenis akar tunggang, berwarna putih, dan membesar seperti lobak."],
      why: "✓ Tepat. Setiap kalimat menggambarkan satu bagian tanaman (batang, cabang, daun, buah, akar). Tidak ada yang membawahi yang lain.",
      note: "Paragraf deskriptif (menurut letak) tidak punya kalimat utama karena semua kalimatnya kalimat inti. Jangan tertukar dengan paragraf <strong>deskripsi</strong> (menurut isi) yang menggambarkan benda atau tempat secara rinci." },
    { jenis: "induktif", utama: [4], src: "Latihan soal modul P9 no. 6 (disadur dari Burhan Nurgiyantoro)", kal: [
      "Biasanya pelajar bahasa mampu menulis setelah menguasai tiga keterampilan yang lain.",
      "Dibandingkan tiga keterampilan bahasa yang lain, keterampilan menulis lebih sulit dikuasai.",
      "Hal ini disebabkan keterampilan menulis menghendaki penguasaan berbagai unsur kebahasaan seperti grafologi, struktur bahasa, penguasaan kosakata, dan unsur di luar bahasa itu sendiri yang akan menjadi isi dari karangan.",
      "Baik unsur bahasa maupun unsur di luar bahasa harus terjalin sedemikian rupa sehingga menghasilkan karangan yang runtut dan padu.",
      "Oleh karena itu, wajar jika keterampilan menulis dianggap sebagai keterampilan berbahasa yang paling sulit dikuasai oleh pembelajar bahasa."],
      teknik: "khusus-umum (contoh modul untuk teknik ini).",
      note: "Kalimat 2 mirip kalimat utama, tetapi kalimat 5 yang menyimpulkan seluruh paragraf dengan penanda <em>oleh karena itu</em>. Jawaban latihan no. 6: B (induktif)." },
    { jenis: "deduktif", utama: [0], src: "Latihan soal modul P9 no. 8", kal: [
      "Ada yang berpendapat bahwa mengoleksi benda-benda kuno tak ubahnya mengumpulkan sejarah masa lalu.",
      "Dengan mengoleksi benda kuno, seseorang akan berusaha mengetahui latar belakang benda itu sendiri.",
      "Usaha mengetahui latar belakang benda itu dapat dilakukan dengan mencari literatur pendukung yang tepat.",
      "Selain itu, seorang penggemar benda kuno juga harus berusaha menggali nilai-nilai luhur yang terkandung di dalamnya."],
      note: "Gagasan pokoknya: mengoleksi benda kuno seperti mengumpulkan sejarah (jawaban latihan no. 8: A). Kalimat 2–4 menjelaskan apa saja yang dilakukan kolektor." },
    { jenis: "induktif", utama: [3], src: "Latihan soal modul P9 no. 9", kal: [
      "Tembaga jika dipanaskan akan memuai.",
      "Besi jika terkena panas juga akan memuai.",
      "Perak jika dipanaskan pun akan memuai.",
      "Dengan demikian, logam jika dipanaskan akan memuai."],
      teknik: "generalisasi (beberapa fakta khusus yang mirip → satu kesimpulan umum). Jawaban latihan no. 9: D.",
      note: "Generalisasi selalu induktif, tetapi tidak semua paragraf induktif generalisasi: generalisasi menuntut fakta-fakta yang <strong>sejenis</strong> (tembaga, besi, perak = logam)." },
    { jenis: "deduktif", utama: [0], src: "Latihan soal modul P9 no. 7", kal: [
      "Krisis minyak bumi yang disebut juga krisis energi, menambah parahnya inflasi.",
      "Dalam waktu singkat, harga minyak naik empat kali lipat.",
      "Biaya transportasi ikut naik.",
      "Ongkos produksi pun naik karena pabrik banyak menggunakan minyak bumi.",
      "Akibatnya harga barang menjadi tinggi pula."],
      teknik: "sebab-akibat 1-akibat 2: harga minyak naik (sebab) → biaya transportasi dan ongkos produksi naik (akibat 1) → harga barang naik (akibat 2). Jawaban latihan no. 7: D.",
      note: "Letak dan teknik adalah dua penggolongan yang berbeda: paragraf ini deduktif menurut letak, dan sebab-akibat 1-akibat 2 menurut teknik pengembangan." },
    { jenis: "ineratif", utama: [2], src: "Contoh tambahan (bukan dari modul)", kal: [
      "Banyak pemilik toko kecil masih mencatat penjualan di buku tulis.",
      "Catatan seperti itu mudah hilang dan sulit dijumlahkan pada akhir bulan.",
      "Aplikasi kasir digital membantu usaha kecil mengelola penjualan dengan lebih rapi.",
      "Setiap transaksi langsung tersimpan beserta tanggal dan jumlahnya.",
      "Laporan harian pun dapat dilihat tanpa menghitung ulang."],
      note: "Kalimat 1–2 menggambarkan masalah, kalimat 3 menyatakan gagasan umum, kalimat 4–5 merinci manfaatnya." },
    { jenis: "campuran", utama: [0, 4], src: "Contoh tambahan (bukan dari modul)", kal: [
      "Kata sandi yang lemah menjadi pintu masuk utama pencurian akun.",
      "Banyak pengguna memakai tanggal lahir atau urutan angka sebagai kata sandi.",
      "Kata sandi yang sama juga sering dipakai di beberapa aplikasi sekaligus.",
      "Ketika satu aplikasi bocor, akun di aplikasi lain ikut terancam.",
      "Dengan demikian, kebiasaan membuat kata sandi menentukan aman tidaknya akun pengguna."],
      note: "Kalimat 1 dan kalimat 5 sama-sama gagasan umum: pembuka dan simpulan." }
  ]
};

// P10 • pemeriksa judul (huruf kapital EYD V, kata tugas, bentuk terikat, kata baku, singkatan)
const judul = {
  type: "lab-judul", label: "Simulator • Rapikan Judul", title: "Ketik Judul, Lihat Penulisan yang Benar",
  desc: "Aturan judul menurut EYD V: setiap kata diawali huruf kapital, kecuali kata tugas (di, ke, dari, dan, yang, untuk, sebagai, dengan, terhadap, pada, …) yang tidak di awal judul. Judul tanpa titik. Pemeriksa ini berjalan di perangkatmu saja.",
  maksKata: 15,
  kataTugas: ["di", "ke", "dari", "dan", "yang", "untuk", "bagi", "pada", "dalam", "sebagai", "dengan", "terhadap", "tentang", "atau", "oleh", "serta", "antara", "akan", "karena", "sejak", "hingga", "sampai", "melalui", "kepada", "daripada", "tetapi", "atas", "demi", "per", "secara", "si", "sang", "para", "agar", "supaya", "maupun", "bahwa", "beserta"],
  terikat: ["non", "swa", "pasca", "pra", "antar", "multi", "semi", "sub", "tuna", "dwi", "purna", "ekstra", "intra", "inter", "kontra", "panca", "ultra", "awa", "nir"],
  namaDiri: ["indonesia", "islam", "asean", "jawa", "eropa"],
  singkatan: ["PT", "CV", "UD", "TNI", "DPR", "UMKM", "BUMN", "SMA", "SMK", "SD", "SMP", "UMY", "PJJ", "IT"],
  tidakBaku: { analisa: "analisis", sistim: "sistem", praktek: "praktik", resiko: "risiko", kwalitas: "kualitas", efektifitas: "efektivitas", aktifitas: "aktivitas", kreatifitas: "kreativitas", produktifitas: "produktivitas", obyek: "objek", subyek: "subjek", metoda: "metode", tehnik: "teknik", ijin: "izin", jaman: "zaman", nasehat: "nasihat", standarisasi: "standardisasi", apotik: "apotek", teoritis: "teoretis", kharisma: "karisma", hakekat: "hakikat", propinsi: "provinsi", jadual: "jadwal", komplit: "komplet", teransportasi: "transportasi", kripik: "keripik", sekedar: "sekadar" },
  asing: ["e-learning", "busway", "online", "offline", "fast", "food", "smartphone", "website", "e-commerce", "marketplace", "software", "hardware", "user", "update", "upgrade", "trend", "deadline", "feedback", "chatbot", "cloud", "database", "game", "gadget"],
  contoh: [
    { label: "Latihan no. 1 (A)", t: "Pemanfaatan Kotoran Hewan Sebagai Bahan Bakar Gas Alternatif" },
    { label: "Latihan no. 4 (A)", t: "Pemanfaatan Jamur sebagai Makanan Non Kolesterol" },
    { label: "Latihan no. 7 (D)", t: "Peningkatan kesejahteraan Bangsa Dengan Swasembada Pangan" },
    { label: "Latihan no. 7 (B)", t: "Peningkatan Swa Sembada Pangan" },
    { label: "Latihan no. 10 (B)", t: "Pemanfaatan program e-learning sebagai media pembelajaran" },
    { label: "Latihan no. 26 (A)", t: "PENINGKATAN PEMANFAATAN BUS TRANSJOGJA DENGAN SISTEM BUSWAY SEBAGAI SARANA TRANSPORTASI DI JOGJA." },
    { label: "Latihan no. 26 (C)", t: "Peningkatan Pemanfaatan Bus Transjogja Dengan Sistem Busway Sebagai Sarana Transportasi di Jogja" },
    { label: "Latihan no. 29 (A)", t: "Analisa Pengaruh Promosi terhadap Peningkatan Penjualan pada Pt. Martina Berto" }
  ]
};

// P11 • penyusun daftar pustaka, bodynote, dan footnote (contoh dari modul dan latihan soal)
const pustaka = {
  type: "lab-pustaka", label: "Simulator • Penyusun Referensi", title: "Isi Data Sumber, Lihat Daftar Pustaka dan Kutipannya",
  desc: "Isi data buku/jurnal/situs. Hasilnya muncul langsung dalam empat bentuk: nama yang sudah dibalik, entri daftar pustaka gaya modul, tiga pola bodynote, dan footnote. Pilih contoh di bawah untuk membandingkan dengan modul.",
  presets: [
    { label: "Modul: satu penulis", v: { jenis: "buku", penulis: "Yunus Abidin", tahun: "2019", judul: "Konsep Dasar Bahasa Indonesia", kota: "Jakarta Timur", penerbit: "Bumi Aksara", hlm: "" } },
    { label: "Modul: dua penulis", v: { jenis: "buku", penulis: "Prof. Dr. Fathur Rokhman, M.Hum.\nSurahmat, S.Pd., M.Hum.", tahun: "2020", judul: "Linguistik Disruptif Pendekatan Kekinian Memahami Perkembangan Bangsa", kota: "Jakarta", penerbit: "Bumi Aksara", hlm: "" } },
    { label: "Modul: tiga penulis", v: { jenis: "buku", penulis: "Syaiful Anwar, M.T.\nPuji Purnomo, S.T.\nMukhlis, S.T.", tahun: "2015", judul: "Perkembangan Mesin Industri di Indonesia", kota: "Yogyakarta", penerbit: "Media Pustaka", hlm: "" } },
    { label: "Latihan no. 17", v: { jenis: "buku", penulis: "Sarwoko Mangkoediharjo", tahun: "2009", judul: "Strategi Tulis Artikel Jurnal Internasional", kota: "Surabaya", penerbit: "Widyastana", hlm: "" } },
    { label: "Latihan no. 30", v: { jenis: "buku", penulis: "Ach. Muhib Zainuri", tahun: "2009", judul: "Mesin Pemindah Bahan", kota: "Surabaya", penerbit: "Widyastana", hlm: "" } },
    { label: "Latihan no. 13 (kutipan)", v: { jenis: "buku", penulis: "Dedi Supriadi", tahun: "2000", judul: "(judul buku tidak disebut di soal)", kota: "(kota)", penerbit: "(penerbit)", hlm: "47" } },
    { label: "Latihan no. 14 (sumber kedua)", v: { jenis: "buku", penulis: "Agus Budiarto", tahun: "2015", judul: "(judul buku tidak disebut di soal)", kota: "(kota)", penerbit: "(penerbit)", hlm: "15", asli: "Ansori Maulana" } },
    { label: "Modul: jurnal", v: { jenis: "jurnal", penulis: "Eri Sarimanah", tahun: "2009", judul: "Bahasa dan Sastra dalam Perspektif Pendidikan", jurnal: "Jurnal Penelitian Pendidikan Bahasa dan Sastra Indonesia", vol: "1", no: "", hlmJurnal: "81–100", hlm: "" } },
    { label: "Latihan no. 16 (internet)", v: { jenis: "internet", penulis: "Nyimas Aisyah", tahun: "2016", judul: "Pendekatan Keterampilan Proses", url: "http://staff.uny.ac.id", akses: "28 September 2016", hlm: "" } }
  ]
};

module.exports = { paragraf, judul, pustaka };
