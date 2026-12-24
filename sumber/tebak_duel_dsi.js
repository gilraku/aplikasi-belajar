// Isi blok "tebak" dan "duel" Dasar-dasar Sistem Informasi P9–P15. Dipasang di tebak_duel.js; format blok ada di web/src/scripts/duel.js.
const TEBAK = "Tebak Dulu", DUEL = "Duel";

const tebakMetode = {
  type: "tebak", label: TEBAK, title: "Metode Pengembangan Mana yang Cocok?",
  desc: "Sebuah klinik ingin sistem antrean. Pemiliknya belum yakin kebutuhannya, jadi ia minta <strong>contoh tampilan yang bisa dicoba setiap dua minggu, lalu diperbaiki</strong> sesuai masukan petugas.",
  q: "Metode mana yang paling sesuai?",
  opts: ["Structured methods", "Rapid Application Development (RAD)", "Object-oriented methods"], ans: 1,
  kandidat: ["Structured", "RAD", "Object-oriented"],
  langkah: [
    { say: "Mulai dari tiga metode di modul, lalu coret dengan petunjuk di cerita.", on: [0, 1, 2] },
    { say: "Petunjuk 1: dicoba lalu diperbaiki berulang kali, berarti butuh <em>iterative model</em>. Structured methods memakai <em>linear model</em>, jadi dicoret.", on: [1, 2], off: [0], kartu: ["Dicoba, lalu diperbaiki", "Iterative model"] },
    { say: "Petunjuk 2: contoh tampilan yang bisa dicoba adalah <em>prototype</em>. Prototyping adalah ciri RAD, sedangkan ciri object-oriented adalah <em>object modelling</em>, yang tidak disebut di cerita.", on: [1], off: [2], kartu: ["Contoh tampilan yang bisa dicoba", "Prototyping"] },
    { say: "Yang tersisa RAD. Contoh metodenya di modul: DSDM.", ok: [1] }
  ],
  why: "RAD = <em>iterative model</em> + <em>prototyping</em>. Object-oriented juga bisa iteratif, jadi kata \"berulang\" saja belum cukup. Yang memastikan adalah <strong>prototyping</strong>. Structured cocok kalau kebutuhannya sudah jelas sejak awal, karena setiap tahap punya input dan output yang pasti."
};
const duelImplementasi = {
  type: "duel", label: DUEL, title: "Direct Conversion vs Parallel Implementation",
  desc: "Kampus mengganti sistem KRS. Di hari kedua, sistem baru gagal menyimpan data.",
  q: "Dengan tipe mana mahasiswa tetap bisa mengisi KRS hari itu?",
  opts: ["Direct Conversion", "Parallel Implementation", "Dua-duanya"], ans: 1, menang: 1,
  nama: ["Direct Conversion", "Parallel Implementation"],
  langkah: [
    { a: "Hari 1", kiri: "Sistem lama dimatikan. Semua langsung memakai sistem baru.", kanan: "Sistem baru dipakai bersamaan dengan sistem lama.", say: "Direct Conversion tidak punya masa transisi. Parallel menjalankan dua sistem sekaligus." },
    { a: "Hari 2, sistem baru gagal", kiri: "Pengisian KRS berhenti.", kanan: "Pengisian KRS lanjut di sistem lama.", nada: ["bad", "ok"], say: "Kerusakannya sama. Yang berbeda adalah ada tidaknya sistem cadangan." },
    { a: "Selama perbaikan", kiri: "Semua menunggu sampai selesai.", kanan: "Perbaikan bisa dikerjakan tanpa menghentikan layanan.", nada: ["bad", "ok"], say: "Karena itu modul menyebut Parallel sebagai <em>The Cautious Approach</em>." },
    { a: "➕ Tenaga dan biaya", kiri: "Lebih ringan, hanya satu sistem yang dijalankan.", kanan: "Lebih berat, dua sistem dijalankan dan datanya harus dicocokkan.", nada: ["ok", "bad"], say: "Keamanan Parallel ada harganya: selama masa transisi pekerjaannya bertambah." }
  ],
  why: "Parallel Implementation masih punya sistem lama sebagai cadangan. Direct Conversion (<em>Big-Bang</em>) lebih cepat dan murah, tetapi kegagalan langsung menghentikan pekerjaan. Kata kunci di soal: \"tanpa masa transisi\" berarti Direct, \"bersamaan dengan sistem lama\" berarti Parallel, \"bertahap per bagian\" berarti Hybrid."
};

// P9
const duelIntranet = {
  type: "duel", label: DUEL, title: "Intranet vs Extranet",
  desc: "Sebuah toko punya portal stok di jaringannya sendiri. Pemasok di kota lain ingin melihat stok supaya bisa mengirim barang tepat waktu.",
  q: "Jaringan mana yang bisa dipakai pemasok itu?",
  opts: ["Intranet", "Extranet", "Dua-duanya"], ans: 1, menang: 1,
  nama: ["Intranet", "Extranet"],
  langkah: [
    { a: "Karyawan membuka portal", kiri: "Bisa.", kanan: "Bisa.", nada: ["ok", "ok"], say: "Extranet adalah intranet yang diperluas, jadi karyawan tetap bisa memakainya." },
    { a: "Pemasok di kota lain membuka portal", kiri: "Tidak bisa, portal hanya untuk jaringan internal.", kanan: "Bisa, lewat internet publik.", nada: ["bad", "ok"], say: "Intranet adalah <em>internal corporate network</em>. Extranet memakai fasilitas komunikasi publik untuk menghubungkan mitra." },
    { a: "Jalur yang dilewati data", kiri: "Jaringan milik perusahaan.", kanan: "Jaringan publik.", say: "Di sinilah risiko tambahan extranet muncul." },
    { a: "Pengamanan", kiri: "Data tidak keluar ke jaringan publik.", kanan: "Wajib memakai VPN dengan tunneling, firewall, dan pengkodean data.", nada: ["ok", ""], say: "Manfaat extranet dibayar dengan pengamanan yang lebih berat." }
  ],
  why: "Pemasok bukan karyawan dan berada di luar jaringan perusahaan, jadi yang dibutuhkan <strong>extranet</strong>. Kata kunci di soal: \"khusus karyawan\" atau \"internal\" berarti intranet; \"pemasok\", \"distributor\", \"mitra\", atau \"VPN\" berarti extranet."
};

// P10
const tebakEcommerce = {
  type: "tebak", label: TEBAK, title: "Klasifikasi E-Commerce yang Mana?",
  desc: "Pabrik sepatu menjual produknya ke sebuah toko daring. Toko daring itu lalu menjualnya ke <strong>pembeli perorangan</strong>.",
  q: "Seluruh rangkaian itu termasuk klasifikasi apa?",
  opts: ["B2B", "B2C", "B2B2C"], ans: 2,
  kandidat: ["B2B", "B2C", "B2B2C"],
  langkah: [
    { say: "Tentukan siapa saja yang bertransaksi, lalu cocokkan dengan nama klasifikasinya.", on: [0, 1, 2] },
    { say: "Transaksi pertama terjadi antara dua organisasi. B2B cocok untuk bagian ini saja.", on: [0, 2], kartu: ["Pabrik ke toko daring", "Bisnis ke bisnis"] },
    { say: "Transaksi kedua terjadi antara bisnis dan pembeli perorangan. B2C cocok untuk bagian ini saja.", on: [1, 2], kartu: ["Toko daring ke pembeli", "Bisnis ke konsumen"] },
    { say: "Yang ditanyakan seluruh rangkaiannya: bisnis, bisnis lain, lalu konsumen.", ok: [2], off: [0, 1] }
  ],
  why: "Dalam <strong>B2B2C</strong>, bisnis pertama menjual ke bisnis kedua, dan bisnis kedua meneruskannya ke konsumen. Hitung pihaknya: dua bisnis dan satu konsumen, jadi B, B, lalu C. Kalau soal hanya menceritakan pabrik dan toko, jawabannya B2B. Kalau hanya toko dan pembeli, jawabannya B2C."
};

// P12
const tebakKelayakan = {
  type: "tebak", label: TEBAK, title: "Kelayakan Mana yang Bermasalah?",
  desc: "Sekolah ingin memakai presensi sidik jari. Dananya ada, alatnya mudah dibeli, dan pemasangannya selesai sebelum semester mulai. Namun <strong>para guru menolak memakainya</strong> karena cara kerja hariannya berubah.",
  q: "Studi kelayakan mana yang belum terpenuhi?",
  opts: ["Operational feasibility", "Technical feasibility", "Schedule feasibility", "Economic feasibility"], ans: 0,
  kandidat: ["Operational", "Schedule", "Technical", "Economic"],
  langkah: [
    { say: "Modul menyebut empat studi kelayakan. Cocokkan satu per satu dengan ceritanya.", on: [0, 1, 2, 3] },
    { say: "Economic menanyakan apakah biayanya sepadan dan tersedia. Dananya ada.", on: [3], off: [3], kartu: ["Dananya ada", "Economic terpenuhi"] },
    { say: "Technical menanyakan apakah teknologinya tersedia dan bisa dipasang. Alatnya mudah dibeli.", on: [2], off: [2], kartu: ["Alatnya mudah dibeli", "Technical terpenuhi"] },
    { say: "Schedule menanyakan apakah selesai tepat waktu. Pemasangannya selesai sebelum semester.", on: [1], off: [1], kartu: ["Selesai sebelum semester", "Schedule terpenuhi"] },
    { say: "Operational menanyakan apakah sistem akan benar-benar dipakai dan cocok dengan cara kerja organisasi. Di sini masalahnya.", ok: [0], kartu: ["Guru menolak memakai", "Operational bermasalah"] }
  ],
  why: "<strong>Operational feasibility</strong> menyangkut orang dan cara kerjanya: sistem yang mampu dibeli dan dipasang tetap gagal kalau tidak dipakai. ➕ Modul hanya menyebut nama keempat studi; arti masing-masing di sini memakai pengertian yang umum. <em>Business feasibility</em> tidak termasuk daftar modul."
};

// P13
const duelBespoke = {
  type: "duel", label: DUEL, title: "Bespoke vs Package",
  desc: "Kampus punya aturan KRS yang tidak ada di aplikasi jadi mana pun, dan aturan itu tidak bisa diubah.",
  q: "Cara mana yang paling sesuai dengan kebutuhan kampus itu?",
  opts: ["Bespoke", "Package", "Sama saja"], ans: 0, menang: 0,
  nama: ["Bespoke", "Package (tailored)"],
  langkah: [
    { a: "Kecocokan dengan kebutuhan", kiri: "Dibuat khusus, jadi aturan KRS kampus bisa dimasukkan.", kanan: "Generik. Setelah disesuaikan pun sering masih kurang cocok.", nada: ["ok", "bad"], say: "Ini syarat utama di cerita, jadi bobotnya paling besar." },
    { a: "Biaya pengembangan", kiri: "Semua <em>resources</em> pengembangan ditanggung sendiri.", kanan: "Terhindar dari biaya pengembangan yang tinggi.", nada: ["bad", "ok"], say: "Kelebihan package. Kalau dana yang paling terbatas, jawabannya bisa berubah." },
    { a: "Kecocokan dengan sistem customer dan supplier", kiri: "Harus dirancang sendiri.", kanan: "Tinggi, karena dibuat vendor yang terkenal di bidang bisnis yang sama.", nada: ["", "ok"], say: "Penting untuk toko atau pabrik, tetapi tidak menentukan untuk aturan KRS internal." },
    { a: "Hasil untuk kampus ini", kiri: "Aturan KRS jalan sesuai ketentuan.", kanan: "Aturan khususnya tidak tertampung.", nada: ["ok", "bad"], say: "Package unggul di dua hal, tetapi gagal di syarat yang tidak bisa ditawar." }
  ],
  why: "Aturan yang tidak bisa diubah dan tidak ada di aplikasi jadi membutuhkan <strong>bespoke</strong>. Kata kunci di soal: \"cocok dengan kebutuhan organisasi\" berarti bespoke, \"menghindari biaya pengembangan tinggi\" atau \"generik\" berarti package, \"dibuat sendiri secara internal\" berarti build."
};

// P15
const duelKnowledge = {
  type: "duel", label: DUEL, title: "Explicit vs Tacit Knowledge",
  desc: "Teknisi senior yang sudah 15 tahun bekerja pindah ke perusahaan lain. Ia meninggalkan buku manual, tetapi tidak pernah menceritakan caranya menebak kerusakan dari pola log.",
  q: "Pengetahuan mana yang ikut hilang dari perusahaan?",
  opts: ["Explicit", "Tacit", "Dua-duanya"], ans: 1,
  nama: ["Explicit", "Tacit"],
  langkah: [
    { a: "Contoh di cerita", kiri: "Buku manual.", kanan: "Cara menebak kerusakan dari pola log.", say: "Yang satu tertulis, yang lain hanya ada di kepala teknisi itu." },
    { a: "Tempat menyimpannya", kiri: "Dokumen perusahaan.", kanan: "Otak individu.", say: "Explicit sudah <em>documented</em> dan <em>codified</em>. Tacit bersifat <em>experiential</em>." },
    { a: "Setelah teknisi pindah", kiri: "Masih bisa dibaca siapa saja.", kanan: "Ikut pergi bersama orangnya.", nada: ["ok", "bad"], say: "Perusahaan hanya memiliki pengetahuan yang sudah dipindahkan dari kepala ke dokumen." },
    { a: "Cara menyelamatkannya", kiri: "Cukup disimpan dan diperbarui.", kanan: "Digali dengan <em>elicitation technique</em> sebelum orangnya pergi.", nada: ["ok", ""], say: "Di siklus Knowledge Management, ini tugas tahap <em>Capture</em>." }
  ],
  why: "<strong>Tacit knowledge</strong> berada di dalam otak individu, jadi hilang ketika orangnya pergi. Explicit sudah didokumentasikan, sehingga tetap tinggal di perusahaan. Karena itu keahlian tingkat tinggi perlu digali selagi orangnya masih bekerja di sana."
};

module.exports = { tebakMetode, duelImplementasi, duelIntranet, tebakEcommerce, tebakKelayakan, duelBespoke, duelKnowledge };
