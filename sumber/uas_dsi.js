// Isi UAS (P16) Dasar-dasar Sistem Informasi: P9–P15 dirangkai lewat satu kasus rekaan (Toko Buku Aksara).
const { A, tip, tbl, brs, rv, ex, det, K, Q } = require("./uas_util.js");
const { diagram, svg, box, arrow, text, path } = require("./svg.js");

const inti = {
  9: { label: "Internet, intranet, extranet", inti: "Sejarah ARPANET, sebaran jaringan LAN–MAN–WAN, sembilan layanan internet, dan standar Web.", awas: "Intranet hanya untuk orang dalam. Extranet membuka sebagian intranet ke pihak luar tertentu." },
  10: { label: "BIS dan e-commerce", inti: "BIS memadukan organisasi, manajemen, dan teknologi. E-commerce dikelompokkan menurut siapa yang bertransaksi dengan siapa.", awas: "Intrabusiness antardepartemen, B2E dari organisasi ke pegawainya." },
  11: { label: "SDLC, tim, toolkits", inti: "Lima tahap SDLC, lima peran tim, serta <em>methods</em>, <em>technique</em>, dan <em>tools</em>.", awas: "Structured itu linear, RAD itu iterative dengan prototyping." },
  12: { label: "Conception dan analysis", inti: "Business case, empat kelayakan (operational, schedule, technical, economic), sepuluh biaya, lalu requirement.", awas: "Functional = fitur yang diharapkan, non-functional = batasan." },
  13: { label: "Design dan construction", inti: "Logical, physical, dan human activity design, lalu membangun, menguji, dan mendokumentasikan.", awas: "Processing design masuk <strong>logical</strong>, database design masuk <strong>physical</strong>." },
  14: { label: "Implementation, maintenance", inti: "Tiga cara beralih sistem, enam kegiatan teknis, tiga kegiatan sosial, dan empat tipe pemeliharaan.", awas: "Adaptive menyesuaikan dengan lingkungan, perfective membuat lebih baik." },
  15: { label: "Knowledge management", inti: "Explicit dan tacit knowledge, empat proses KM, dan lima disiplin Senge.", awas: "KM memperbaiki kinerja individu, tim, dan organisasi. E-learning berfokus pada pembelajaran individu." }
};

const SIKLUS = [
  ["con", "System|Conception", "amber", "P12", "Apakah layak dibangun?", "Hasilnya business case: cost &amp; benefit serta risiko. Diperiksa dengan empat kelayakan (operational, schedule, technical, economic)."],
  ["ana", "System|Analysis", "sky", "P12", "Apa yang dibutuhkan?", "Elicitation menggali kebutuhan, specification menuliskannya. Requirement terbagi menjadi functional dan non-functional."],
  ["des", "System|Design", "indigo", "P13", "Bagaimana bentuknya?", "Hasilnya system specification (blueprint): logical, physical, dan human activity systems design. ETHICS menimbang sisi teknis dan sosial."],
  ["kon", "System|Construction", "violet", "P13", "Bagaimana dibuat?", "Building, testing, documenting. Pilihannya membangun sendiri, memesan (bespoke), atau membeli paket."],
  ["imp", "System|Implementation", "emerald", "P14", "Bagaimana mulai dipakai?", "Direct, parallel, atau hybrid. Enam kegiatan teknis berjalan bersama tiga kegiatan sosial."],
  ["mai", "System|Maintenance", "rose", "P14", "Bagaimana dirawat?", "Perfective, adaptive, corrective, preventative. Permintaan perubahan yang besar bisa memulai siklus baru."]
];
const siklus = diagram({
  label: "Diagram Interaktif", title: "Umur Sebuah Sistem Informasi", desc: "P12 sampai P14 membahas enam tahap ini. Klik satu tahap untuk melihat pertanyaan yang dijawab dan hasilnya.", minw: 620,
  svg: svg(720, 200, SIKLUS.map(([id, n, t, p], i) => box(8 + i * 119, 44, 105, 66, n, t, id, { size: 12.5 }) + text(60 + i * 119, 28, p, { size: 12, color: "#475569" })).join("") +
    SIKLUS.slice(1).map((_, i) => arrow(114 + i * 119, 77, 125 + i * 119, 77)).join("") +
    path("M 655 114 C 655 178, 60 178, 60 116", { dash: "6 5" }) + text(360, 182, "perubahan besar: mulai lagi dari awal", { size: 12.5, color: "#881337" })),
  parts: SIKLUS.map(([id, n, , p, q, t]) => ({ id, label: n.replace("|", " "), title: `${n.replace("|", " ")} (${p}): ${q}`, text: t }))
});

const duelStrategi = {
  type: "duel", label: "Duel", title: "Structured Methods vs RAD pada Proyek yang Sama",
  desc: "Toko Buku Aksara ingin aplikasi pemesanan. Pemiliknya <strong>belum yakin</strong> dengan fitur yang dibutuhkan.",
  q: "Metode mana yang lebih cocok untuk keadaan ini?",
  opts: ["Structured methods", "RAD", "Sama saja"], ans: 1, menang: 1,
  nama: ["Structured", "RAD"],
  langkah: [
    { a: "Minggu 1–2", kiri: "Kebutuhan ditulis lengkap dulu sebagai dokumen.", kanan: "Prototype sederhana dibuat dari kebutuhan yang sudah diketahui.", say: "Structured menuntut input dan output tiap tahap jelas. RAD mulai dari contoh yang bisa dicoba." },
    { a: "Minggu 4", kiri: "Tahap design selesai. Pemilik baru melihat dokumen.", kanan: "Pemilik mencoba prototype dan minta fitur ambil di toko.", nada: ["bad", "ok"], say: "Permintaan yang belum terpikir muncul saat contoh dicoba." },
    { a: "Perubahan kebutuhan", kiri: "Kembali ke tahap analysis, dokumen ditulis ulang.", kanan: "Masuk ke putaran berikutnya.", nada: ["bad", "ok"], say: "Linear model mahal kalau berubah di tengah. Iterative model memang dirancang untuk berulang." },
    { a: "Kalau kebutuhannya sudah pasti", kiri: "Rapi dan mudah diperiksa di setiap tahap.", kanan: "Putaran prototyping menjadi kurang berguna.", nada: ["ok", "bad"], say: "Jadi bukan soal mana yang lebih baik, tetapi mana yang cocok dengan keadaannya." }
  ],
  why: "Kata kunci di soal: “belum yakin”, “dicoba dulu”, dan “prototype” menunjuk ke RAD (iterative, contohnya DSDM). “Setiap tahap jelas input dan output-nya” menunjuk ke structured (linear, contohnya SSADM)."
};
const tebakBiaya = {
  type: "tebak", label: "Tebak Dulu", title: "Biaya Mana yang Lupa Dihitung?",
  desc: "Anggaran sistem baru sudah memuat komputer, lisensi software, pemasangan kabel, dan langganan listrik. Seminggu setelah dipakai, kasir masih kembali ke buku catatan.",
  q: "Komponen biaya mana yang paling mungkin terlewat?",
  opts: ["Hardware costs", "Training costs", "Environmental costs"], ans: 1,
  kandidat: ["Hardware", "Software", "Environmental", "Running", "Training"],
  langkah: [
    { say: "Komputer dan lisensi sudah ada di anggaran. Hardware dan software costs dicoret.", on: [0, 1], off: [0, 1] },
    { say: "Pemasangan kabel termasuk environmental costs, listrik termasuk running costs. Keduanya juga sudah dihitung.", on: [2, 3], off: [2, 3] },
    { say: "Gejalanya ada pada orang, bukan alat: kasir belum terbiasa dan kembali ke cara lama.", kartu: ["Gejala", "Pengguna kembali ke cara lama"] },
    { say: "Itu tanda pelatihan tidak dianggarkan.", ok: [4] }
  ],
  why: "Modul menyebut <strong>training costs</strong> sering disepelekan. Pasangannya di P14 adalah <em>user &amp; operator training</em>, bagian dari social implementation."
};

const materi = [
  A("Tujuh Bab, Satu Cerita", `<p>Materi DSI sesudah UTS bisa dibaca sebagai satu cerita:</p>
<ul>
<li><strong>P9–P10: medannya.</strong> Jaringan dan jenis bisnis yang memakainya.</li>
<li><strong>P11: cara kerjanya.</strong> Siapa yang membangun sistem dan dengan metode apa.</li>
<li><strong>P12–P14: perjalanannya.</strong> Dari ide, analisis, rancangan, pembuatan, pemakaian, sampai perawatan.</li>
<li><strong>P15: hasil jangka panjangnya.</strong> Pengetahuan yang tersimpan dan organisasi yang terus belajar.</li>
</ul>
<p>Untuk soal cerita, langkah pertama adalah menentukan <strong>kejadiannya ada di tahap mana</strong>. Setelah itu pilihan jawabannya biasanya tinggal dua.</p>`, "Gambaran Besar"),
  siklus,
  tbl("Satu Kasus, Tujuh Pertemuan", "Toko Buku Aksara Membangun Toko Daring", ["Yang terjadi", "Istilah di modul", "Pertemuan"], [
    ["Pegawai membuka jadwal kerja lewat portal yang hanya bisa dibuka dari dalam", "Intranet", "P9"],
    ["Penerbit rekanan diberi akses ke data stok lewat VPN", "Extranet", "P9"],
    ["Pembeli perorangan membeli buku di situsnya", "B2C", "P10"],
    ["Toko memesan stok ke penerbit secara elektronik", "B2B", "P10"],
    ["Prototype dicoba kasir setiap dua minggu lalu diperbaiki", "RAD, iterative model", "P11"],
    ["Pemilik menghitung untung rugi dan risikonya", "Business case, economic feasibility", "P12"],
    ["“Pembeli bisa mencari buku” dan “harus jalan di komputer lama”", "Functional dan non-functional requirement", "P12"],
    ["Menentukan tabel, kabel jaringan, dan tampilan layar", "Physical design", "P13"],
    ["Kasir mencoba sistem dan menyatakan bisa diterima", "Acceptance testing", "P13–P14"],
    ["Cabang pertama memakai sistem baru, cabang lain menyusul", "Hybrid implementation", "P14"],
    ["Aturan pajak berubah, perhitungan disesuaikan", "Adaptive maintenance", "P14"],
    ["Cara melayani pelanggan sulit milik pegawai senior ditulis menjadi panduan", "Tacit menjadi explicit knowledge", "P15"]
  ], [
    brs("Extranet", 1, "Bukan sekadar internet", "Penerbit hanya melihat bagian yang dibuka untuknya, lewat jalur yang diamankan. Itu sebabnya disebut extranet."),
    brs("Functional", 6, "Fitur dan batasan", "Yang pertama fitur, yang kedua kendala. Kalau kalimatnya bisa dijawab “sistem bisa melakukan …”, itu functional."),
    brs("Hybrid", 9, "Bertahap per bagian", "Kalau semua cabang berganti pada hari yang sama, itu direct. Kalau sistem lama tetap berjalan bersama, itu parallel."),
    brs("Adaptive", 10, "Penyebabnya dari luar", "Sistemnya tidak rusak. Lingkungannya yang berubah.")
  ]),
  duelStrategi,
  tebakBiaya,
  tbl("Istilah yang Muncul di Dua Bab", "Mirip Namanya, Beda Tempatnya", ["Istilah", "Di bab satu", "Di bab lain"], [
    ["Acceptance", "Acceptance testing: salah satu dari lima testing (P13)", "Acceptance test: uji terakhir implementasi teknis. User acceptance: kegiatan sosial (P14)"],
    ["Training", "Training costs: komponen biaya (P12)", "User &amp; operator training: kegiatan sosial (P14)"],
    ["Procedure", "Procedure design: rancangan pola kerja (P13)", "Procedural knowledge: <em>knowing how</em> (P15)"],
    ["Implementation", "Tahap keempat SDLC (P11)", "System implementation: teknis dan sosial (P14)"],
    ["Elicitation", "Requirements elicitation: menggali kebutuhan user (P12)", "Elicitation technique: menggali tacit knowledge (P15)"],
    ["Structured", "Structured methods: linear model (P11)", "Structured knowledge: procedure, manuals, courses (P15)"]
  ]),
  A("SDLC Lima Tahap dan Enam Tahap Modul", `<p>P11 menulis SDLC sebagai <strong>Planning, Analysis, Design, Implementation, Use</strong>. Bab-bab berikutnya memakai nama yang lebih rinci: conception, analysis, design, construction, implementation, maintenance.</p>
<p>Keduanya tidak bertentangan. Conception adalah planning, construction menjadi bagian dari pelaksanaan, dan maintenance berlangsung selama sistem dipakai (use). Kalau soal menyebut “lima tahap SDLC”, jawab dengan daftar P11.</p>`, "Supaya Tidak Bingung"),
  tip("Pengecoh yang sering muncul", `<ul><li><strong>Business feasibility</strong> bukan salah satu dari empat feasibility.</li><li><strong>Procedural maintenance</strong> bukan tipe maintenance.</li><li><strong>Structural knowledge</strong> dan <strong>justify knowledge</strong> tidak ada di daftar modul.</li><li><strong>Kompetitor</strong> bukan stakeholder pengembangan SI.</li><li><strong>Internet services</strong> bukan supporting function, yang benar <em>information services</em>.</li><li><strong>Data processing</strong> bukan arti data design, yang benar <em>data structures</em>.</li></ul>`, "warn"),
  rv("Cek Pemahaman", "Jawab Dulu, Baru Buka", [
    ["Bug pada perhitungan diskon diperbaiki. Tipe maintenance apa?", "Corrective", "Ada kesalahan yang dibetulkan."],
    ["Dokumentasi dilengkapi supaya sistem mudah dirawat nanti?", "Preventative", "Tujuannya memudahkan pemeliharaan di masa depan."],
    ["Siapa di tim yang biasanya berasal dari dalam organisasi dan mengawal implementasi?", "Change Manager", "Business Analyst bisa dari dalam atau luar."],
    ["Uji apa yang menandai berakhirnya pembangunan SI?", "Acceptance test", "Dilakukan bersama client atau end-user."],
    ["Pegawai senior tahu cara menenangkan pelanggan marah, tetapi sulit menjelaskannya?", "Tacit knowledge", "Berbasis pengalaman dan sulit dituliskan."],
    ["“Knowing why” adalah jenis pengetahuan apa?", "Reasoning knowledge", "Declarative = what, procedural = how."]
  ])
];

const cheatsheet = [
  tbl("Lembar Utama", "Daftar yang Harus Hafal", ["Topik", "Isinya", "Jembatan"], [
    ["Jaringan", "LAN (gedung, UTP), MAN (antarkota, operator), WAN (antarnegara, fiber optic)", "3 sebaran"],
    ["Elemen BIS", "Organisasi, Management, Teknologi", "3"],
    ["SDLC", "Planning → Analysis → Design → Implementation → Use", "5 tahap"],
    ["Tim", "Project Manager, Business Analyst, System Analyst, Programmer, Change Manager", "5 peran"],
    ["Feasibility", "Operational, Schedule, Technical, Economic", "O-S-T-E"],
    ["Stakeholder", "Clients, End-users, External parties", "3"],
    ["ETHICS", "Diagnosis → Set out alternatives → Rank → Detailed design", "4 tahap"],
    ["Testing", "Unit, Module/System, Volume/Stress, Integration, Acceptance", "5 jenis"],
    ["Implementation", "Direct (confident), Parallel (cautious), Hybrid (evolutionary)", "3 tipe"],
    ["Maintenance", "Perfective, Adaptive, Corrective, Preventative", "P-A-C-P"],
    ["KM", "Create, Capture &amp; codify, Distributed, Sharing", "4 proses"],
    ["Senge", "System thinking, Personal mastery, Mental models, Shared vision, Team learning", "5 disiplin"]
  ]),
  tbl("Klasifikasi E-Commerce", "Siapa Menjual kepada Siapa", ["Kode", "Penjual → pembeli", "Contoh"], [
    ["B2B", "Organisasi → organisasi", "Dell memesan sparepart"], ["B2C", "Bisnis → perorangan", "amazon.com"], ["C2C", "Perorangan → perorangan", "eBay"], ["C2B", "Perorangan → organisasi", "Freelancer menawarkan jasa"], ["B2B2C", "Bisnis → bisnis → pelanggan", "Produsen lewat distributor"], ["B2E", "Organisasi → pegawainya", "Portal pelatihan pegawai"], ["Intrabusiness", "Antardepartemen satu organisasi", "Pengadaan internal"], ["C-commerce", "Rekan bekerja sama", "Merancang produk bersama"], ["E-government", "Pemerintah → bisnis atau warga", "G2B, G2C"]
  ]),
  tbl("Design", "Logical, Physical, atau Human Activity?", ["Rancangan", "Bagiannya", "Cara mengenali"], [
    ["Logical (6)", "Input, output, processing, data, communication (framework), control &amp; security", "Apa yang dikerjakan sistem"],
    ["Physical (5)", "Hardware, software, communication (hw &amp; sw), database, interface", "Diwujudkan dengan apa"],
    ["Human activity (3)", "Job, team/group, procedure", "Bagaimana orang bekerja"]
  ], [brs("Communication", 0, "Ada di dua tempat", "Communication di logical adalah kerangkanya, di physical adalah perangkat keras dan lunaknya.")]),
  tbl("Pasangan yang Mirip", "Bedanya dalam Satu Baris", ["Ini", "Itu", "Pembeda"], [
    ["Telnet", "FTP", "Masuk ke komputer lain, atau memindahkan berkas"],
    ["E-commerce", "E-business", "Jual beli, atau seluruh kegiatan bisnis elektronik"],
    ["EFT", "EDI", "Transfer uang, atau transfer dokumen rutin"],
    ["Methods", "Technique", "Kerangka menyeluruh, atau cara untuk satu tahap"],
    ["Tangible", "Intangible", "Bisa diukur, atau sulit diukur"],
    ["Bespoke", "Package", "Dibuat khusus, atau paket jadi yang disesuaikan"],
    ["User manual", "System documentation", "Untuk pengguna, atau untuk tim pemelihara"],
    ["Explicit", "Tacit", "Terdokumentasi, atau ada di kepala orang"]
  ]),
  tip("Tahun dan nama", "<p>ARPANET 1969 • Tim Berners-Lee, CERN (Web) • Stapleton 1997 (RAD) • Mumford 1983 (ETHICS) • Swanson 1992 (biaya maintenance bisa 5×) • Fitzgerald 2000 (flexibility analysis) • Peter Senge 1990 (The Fifth Discipline) • David Garvin (definisi learning organization).</p>")
];

const TAHAPAN = ["Conception", "Analysis", "Design", "Construction", "Implementation", "Maintenance"];
const MNT = ["Perfective", "Adaptive", "Corrective", "Preventative"];
const simulator = [
  {
    type: "penelusur", label: "Penelusur • Studi Kasus", title: "Toko Buku Aksara: dari Ide sampai Sistem Dirawat",
    desc: "Ikuti satu proyek dari awal sampai akhir. Di setiap langkah, coba sebutkan dulu nama tahapnya sebelum membaca penjelasan.",
    nodes: [{ t: "Toko Buku Aksara", s: "client dan end-users" }, { t: "Tim Pengembang", s: "5 peran" }],
    steps: [
      { on: 0, label: "Conception", msg: "Masalah   : stok di kasir dan di rak sering berbeda\nUsulan    : toko daring dengan stok bersama\nKelayakan : operational ✔  schedule ✔\n            technical ✔    economic ✔", hl: [2, 3], say: "Pemilik (client) adalah major stakeholder di tahap ini. Hasilnya <strong>business case</strong>." },
      { dot: "req", label: "Analysis: elicitation", msg: "Kasir    : mau cari buku lewat judul\nPemilik  : mau laporan harian\nPenerbit : mau melihat sisa stok bukunya", hl: [0, 1, 2], say: "Tiga kelompok stakeholder: end-user, client, dan external party. Keinginannya bisa saling bertentangan." },
      { on: 1, label: "Analysis: specification", msg: "Functional     : cari buku, laporan harian\nNon-functional : jalan di komputer lama,\n                 tampil di bawah 3 detik", hl: [0, 1], say: "Dipresentasikan kembali ke pengguna supaya mereka memastikan kebutuhannya sudah benar." },
      { on: 1, label: "Design", msg: "Logical        : input, output, processing, data\nPhysical       : server, database, tampilan\nHuman activity : pembagian tugas kasir", hl: [2], say: "Hasilnya <strong>blueprint</strong>. ETHICS mengingatkan bahwa kepuasan kerja sama pentingnya dengan efisiensi." },
      { on: 1, label: "Construction", msg: "Building    : halaman, aturan diskon, database\nTesting     : unit → system → stress → integration\nDocumenting : user manual, system documentation", hl: [1], say: "Yang diuji lebih dulu adalah bagian terkecil. Acceptance testing dilakukan bersama pengguna." },
      { dot: "res", label: "Implementation", msg: "Data lama dipindahkan, kasir dilatih\nMinggu 1–4: sistem lama dan baru berjalan bersama", hl: [1], say: "Dua sistem berjalan bersamaan berarti <strong>parallel implementation</strong>, <em>the cautious approach</em>." },
      { on: 0, label: "Maintenance", msg: "Bulan 3 : diskon salah hitung      → corrective\nBulan 6 : aturan pajak berubah     → adaptive\nBulan 9 : pencarian dipercepat     → perfective", hl: [0, 1, 2], say: "Lihat <strong>penyebabnya</strong> untuk menentukan tipenya: kesalahan, lingkungan, atau keinginan supaya lebih baik." },
      { on: 0, label: "Knowledge management", msg: "Cara kasir senior mencari buku langka\ndicatat menjadi panduan untuk kasir baru", hl: [1], say: "Tacit knowledge dijadikan explicit supaya tidak hilang saat orangnya pindah." }
    ]
  },
  ex("Latihan 1 • Tahap Mana?", "Kejadian ke Tahap Pengembangan", ["Kejadian", "Tahap"], [
    ["Tim mewawancarai kasir untuk mengetahui kebutuhannya", [TAHAPAN, "Analysis"], "Requirements elicitation."],
    ["Pemilik menilai apakah biayanya sepadan dengan manfaatnya", [TAHAPAN, "Conception"], "Economic feasibility, bagian dari business case."],
    ["Menentukan struktur data dan pembagian tugas pegawai", [TAHAPAN, "Design"], "Data design dan job design."],
    ["Menjalankan ribuan transaksi buatan untuk menguji ketahanan", [TAHAPAN, "Construction"], "Volume/stress testing."],
    ["Memindahkan data pelanggan lama dan melatih kasir", [TAHAPAN, "Implementation"], "Data conversion dan user training."],
    ["Menyesuaikan sistem dengan peraturan pajak yang baru", [TAHAPAN, "Maintenance"], "Adaptive maintenance."],
    ["Menulis user manual", [TAHAPAN, "Construction"], "Documenting termasuk kegiatan construction."]
  ]),
  ex("Latihan 2 • Tipe Maintenance", "Lihat Penyebabnya", ["Pekerjaan", "Tipe"], [
    ["Laporan bulanan salah menjumlahkan", [MNT, "Corrective"], "Ada kesalahan."],
    ["Tampilan dibuat lebih rapi dan lebih cepat", [MNT, "Perfective"], "Sistemnya sudah benar, dibuat lebih baik."],
    ["Format nomor pajak diubah pemerintah", [MNT, "Adaptive"], "Lingkungannya berubah."],
    ["Kode dirapikan dan dokumentasinya dilengkapi", [MNT, "Preventative"], "Supaya mudah dipelihara nanti."],
    ["Toko menambah shift malam, sistem mengikuti jam kerja baru", [MNT, "Adaptive"], "Menyesuaikan dengan human activity system."]
  ]),
  det("Latihan 3 • Periksa Laporan", "Laporan Proyek dengan Istilah Tertukar", "Setiap baris memuat satu istilah yang keliru. Sebutkan yang benar sebelum mengeklik.", ["Kalimat di laporan", "Istilah yang dipakai"], [
    ["Penerbit rekanan melihat stok lewat jalur VPN", "Intranet"],
    ["Pembeli perorangan membeli buku di situs toko", "B2B"],
    ["Sistem baru langsung menggantikan yang lama dalam satu malam", "The cautious approach"],
    ["Rancangan perangkat keras dan database", "Logical design"],
    ["“Laporan harus bisa dicetak per hari”", "Non-functional requirement"],
    ["Keahlian menawar harga milik pegawai senior", "Explicit knowledge"]
  ], [
    [0, 1, "Extranet", "Pihak luar tertentu diberi akses lewat jalur yang diamankan. Intranet hanya untuk internal."],
    [1, 1, "B2C", "Pembelinya perorangan, bukan organisasi."],
    [2, 1, "The confident approach (Big-Bang)", "Cautious adalah julukan parallel implementation."],
    [3, 1, "Physical design", "Logical membahas apa yang dikerjakan, physical membahas wujudnya."],
    [4, 1, "Functional requirement", "Itu fitur yang diharapkan, bukan batasan."],
    [5, 1, "Tacit knowledge", "Ada di kepala orangnya dan sulit dituliskan."]
  ])
];

const flashcards = [
  K("Cara kerja", "Langkah pertama mengerjakan soal cerita DSI?", "Tentukan kejadiannya ada di tahap mana, baru cari istilahnya."),
  K("Jaringan", "Intranet, extranet, internet?", "Intranet: internal. Extranet: internal yang dibuka untuk pihak luar tertentu. Internet: publik."),
  K("E-commerce", "Cara cepat membedakan jenis e-commerce?", "Cari siapa penjual dan siapa pembelinya. B = organisasi, C = perorangan, E = pegawai."),
  K("SDLC", "Lima tahap SDLC versi modul?", "Planning, Analysis, Design, Implementation, Use."),
  K("Metode", "Structured, RAD, object-oriented?", "Structured linear (SSADM), RAD iterative + prototyping (DSDM), object-oriented memakai object modelling (UML)."),
  K("Kelayakan", "Empat feasibility study?", "Operational, Schedule, Technical, Economic (O-S-T-E)."),
  K("Design", "Processing design dan database design termasuk apa?", "Processing: logical. Database: physical."),
  K("Implementation", "Julukan ketiga tipe implementasi?", "Direct: confident/big-bang. Parallel: cautious. Hybrid: evolutionary."),
  K("Implementation", "Tiga kegiatan social implementation?", "User group formation, user &amp; operator training, user acceptance."),
  K("Maintenance", "Cara menentukan tipe maintenance?", "Lihat penyebabnya: error (corrective), lingkungan (adaptive), ingin lebih baik (perfective), supaya mudah dirawat (preventative)."),
  K("Knowledge", "What, how, why, interpretation?", "Declarative, procedural, reasoning, linguistic."),
  K("Knowledge", "Kaitan P12 dan P15 lewat kata elicitation?", "Sama-sama menggali yang ada di kepala orang: kebutuhan user (P12), tacit knowledge (P15).")
];

const lintas = [
  Q("Sebuah toko membuka data stoknya untuk penerbit rekanan lewat VPN, lalu memesan buku secara elektronik kepada penerbit itu. Istilah yang tepat berurutan adalah…", ["Extranet dan B2B", "Intranet dan B2C", "Extranet dan C2C", "Intranet dan B2E", "Internet dan intrabusiness"], 0, "Pihak luar tertentu diberi akses (extranet), dan transaksinya antarorganisasi (B2B)."),
  Q("Pemilik belum yakin dengan kebutuhannya dan ingin mencoba contoh sistem berulang kali. Pasangan metode dan modelnya adalah…", ["RAD dan iterative model", "Structured methods dan linear model", "SSADM dan iterative model", "Structured methods dan prototyping", "ETHICS dan linear model"], 0, "Prototyping yang diulang adalah ciri RAD."),
  Q("Urutan kejadian yang benar dalam pengembangan SI adalah…", ["Business case, requirements specification, blueprint, unit testing, acceptance test", "Requirements specification, business case, unit testing, blueprint, acceptance test", "Blueprint, business case, requirements specification, acceptance test, unit testing", "Unit testing, blueprint, business case, acceptance test, requirements specification", "Business case, blueprint, requirements specification, acceptance test, unit testing"], 0, "Conception, analysis, design, construction, lalu uji terakhir bersama pengguna."),
  Q("Kegiatan pelatihan pengguna muncul di dua tempat, yaitu sebagai…", ["Komponen biaya di conception dan kegiatan sosial di implementation", "Functional requirement dan logical design", "Unit testing dan maintenance", "Tangible benefit dan physical design", "Business rules dan transaction layer"], 0, "Training costs (P12) dan user &amp; operator training (P14)."),
  Q("Sistem lama dan baru dijalankan bersama selama sebulan, lalu ditemukan salah hitung dan diperbaiki. Istilahnya berurutan…", ["Parallel implementation dan corrective maintenance", "Direct conversion dan corrective maintenance", "Parallel implementation dan adaptive maintenance", "Hybrid implementation dan perfective maintenance", "Direct conversion dan preventative maintenance"], 0, "Berjalan bersama = parallel. Memperbaiki kesalahan = corrective."),
  Q("Kepuasan pelanggan meningkat setelah sistem dipakai, tetapi sulit dihitung dengan angka. Ini termasuk…", ["Intangible benefit", "Tangible benefit", "Running cost", "Tangible cost", "Non-functional requirement"], 0, "Sulit diukur = intangible, dan ini keuntungan."),
  Q("Prosedur kerja yang ditulis menjadi SOP dan keahlian pegawai yang belum tertulis berturut-turut adalah…", ["Explicit dan tacit knowledge", "Tacit dan explicit knowledge", "Declarative dan linguistic knowledge", "Structured dan structural knowledge", "Reasoning dan explicit knowledge"], 0, "Yang terdokumentasi explicit, yang ada di kepala orang tacit."),
  Q("“Sistem harus bisa berjalan di komputer lama milik toko” paling tepat disebut…", ["Non-functional requirement", "Functional requirement", "Business case", "Acceptance testing", "Human activity design"], 0, "Itu batasan pengembangan (constraint), bukan fitur."),
  Q("Peran yang paling tepat untuk mengawal pegawai beralih ke sistem baru adalah…", ["Change Manager", "Programmer", "System Analyst", "Project Manager", "Kompetitor"], 0, "Change Manager berperan dalam implementasi dan biasanya berasal dari dalam organisasi."),
  Q("Perbedaan tujuan knowledge management dan e-learning adalah…", ["KM memperbaiki kinerja individu, tim, dan organisasi; e-learning meningkatkan pembelajaran individu", "KM hanya untuk individu; e-learning untuk organisasi", "Keduanya sama persis", "KM hanya menyimpan dokumen; e-learning membangun sistem", "KM bagian dari corrective maintenance; e-learning bagian dari design"], 0, "Cakupan KM lebih luas, sampai tingkat organisasi.")
];

module.exports = {
  inti,
  hero: { title: "Satu Sistem, dari Ide sampai Dirawat", text: "Merangkai <strong>jaringan dan e-commerce</strong>, <strong>tahap pengembangan sistem</strong>, sampai <strong>knowledge management</strong> lewat satu kasus." },
  materi, cheatsheet, simulator, flashcards, lintas,
  ringkasan: `🧭 CERITANYA: medan (P9-10) → cara kerja (P11) → perjalanan sistem (P12-14) → pengetahuan (P15)
🔁 Conception → Analysis → Design → Construction → Implementation → Maintenance
🧮 O-S-T-E (feasibility) • P-A-C-P (maintenance) • 5 testing • 5 disiplin Senge
🛒 Penjual-pembeli: B = organisasi, C = perorangan, E = pegawai
🚦 Direct = confident • Parallel = cautious • Hybrid = evolutionary
⚠️ Bukan di modul: business feasibility, procedural maintenance, structural knowledge, kompetitor sebagai stakeholder`
};
