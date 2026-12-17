// Dasar-dasar Sistem Informasi — Pertemuan 10: Business Information System (sumber: modul BAB 9)
const FUNG = ["Main function", "Supporting function"];
const KLAS = ["B2B", "B2C", "B2B2C", "C2B", "Intrabusiness", "B2E", "C2C", "C-Commerce", "E-Government"];
const PILAR = ["People", "Public Policy", "Marketing & Advertisement", "Support Services", "Business Partnerships"];

const Q = [
  ["Penerapan teknologi informasi (TI) untuk kebutuhan organisasi dan manajerial untuk memberikan solusi bisnis disebut …", ["Business Information System", "Transaction Information System", "Management Information System", "Decision Support System", "E-Commerce"], 0, "Definisi BIS menurut Petkov di modul. <em>(Latihan 2 modul no. 1)</em>", ["Benar.", "Bukan nama resminya.", "Salah satu bagian BIS.", "Salah satu bagian BIS.", "Salah satu bagian BIS."]],
  ["Di bawah ini adalah contoh dari supporting functions dari bisnis organisasi menurut modul, KECUALI …", ["Human resources function", "Finance function", "Inventory function", "Infrastructure function", "Internet services function"], 4, "Yang ada di modul adalah <strong>Information services function</strong>, bukan Internet services function. <em>(Latihan 2 modul no. 2)</em>", ["Ada.", "Ada.", "Ada.", "Ada.", "Benar, pengecoh (seharusnya Information services function)."]],
  ["C2C adalah singkatan dari …", ["Consumer to Consumer", "Consumer to Customer", "Customer to Customer", "Consumer to Consumption", "Conception to Consumer"], 0, "Transaksi E-Commerce antar individu, contoh: eBay. <em>(Latihan 2 modul no. 3)</em>", ["Benar.", "Keliru.", "Keliru.", "Keliru.", "Keliru."]],
  ["Transaksi yang terjadi ketika bisnis (B1) melakukan penjualan produk ke bisnis lain (B2), lalu B2 menjual atau memberi produk tersebut ke seseorang yang merupakan customer atau karyawan disebut …", ["B2B", "B2C", "C2B", "B2B2C", "B2B2B"], 3, "<em>(Latihan 2 modul no. 4)</em>", ["Antar organisasi saja.", "Langsung bisnis ke konsumen.", "Individu ke bisnis.", "Benar.", "Tidak ada di klasifikasi modul."]],
  ["Transaksi yang memungkinkan seseorang menggunakan internet untuk menjual produk atau layanan ke masing-masing individu dan organisasi disebut …", ["B2B", "B2C", "C2C", "C2B", "C2C2B"], 3, "<em>(Latihan 2 modul no. 5)</em>", ["Antar bisnis.", "Bisnis ke konsumen.", "Antar individu.", "Benar.", "Tidak ada."]],
  ["Tiga elemen dasar dari Business Information System menurut modul adalah …", ["Organisasi, management, dan teknologi", "Input, proses, dan output", "People, process, dan knowledge", "Hardware, software, dan brainware", "B2B, B2C, dan C2C"], 0, "", ["Benar.", "Alur kerja SI (P3).", "Pilar KM (P15).", "Komponen komputer (P6).", "Klasifikasi e-commerce."]],
  ["Awal mula e-commerce pada tahun 1970 dimulai dengan transaksi elektronik transfer uang pada institusi keuangan yang dikenal dengan …", ["EFT (Electronic Funds Transfer)", "EDI (Electronic Data Interchange)", "Social Commerce", "E-Tailing", "M-Commerce"], 0, "Setelah EFT baru muncul EDI untuk transfer dokumen rutin.", ["Benar.", "Transfer dokumen rutin setelah EFT.", "Muncul 2009.", "Sebutan lain B2C.", "Muncul sekitar 2001."]],
  ["Perbedaan antara E-Business dan E-Commerce yang tepat menurut modul adalah …", ["E-Business memiliki arti lebih luas, mencakup layanan pelanggan, kolaborasi rekan bisnis, e-learning, dan transaksi internal selain jual-beli", "E-Commerce lebih luas daripada E-Business", "E-Business hanya untuk transaksi antar individu (C2C)", "E-Commerce tidak memakai internet", "Keduanya memiliki arti yang persis sama"], 0, "", ["Benar.", "Terbalik.", "Keliru.", "Justru memakai internet/intranet.", "Modul menegaskan keduanya berbeda."]],
  ["Lokasi daring untuk melakukan pembelian dan penjualan terhadap transaksi ekonomi (barang, jasa, atau informasi) disebut …", ["Electronic Market (e-marketplace)", "Intrabusiness", "Public Policy", "Electronic Funds Transfer", "Supporting Function"], 0, "", ["Benar.", "Transaksi antar departemen.", "Pilar kebijakan publik.", "Transfer dana bank.", "Fungsi pendukung bisnis."]],
  ["Berikut termasuk lima pilar pendukung dalam E-Commerce Framework (Gambar 9.1), KECUALI …", ["People (Manusia)", "Public Policy (Kebijakan Publik)", "Marketing and Advertisement", "Business Partnerships", "Transaction Processing"], 4, "5 pilar: People, Public Policy, Marketing & Advertisement, Support Services, Business Partnerships.", ["Pilar 1.", "Pilar 2.", "Pilar 3.", "Pilar 5.", "Benar, TPS bukan pilar framework."]],
  ["Klasifikasi E-Commerce yang mencakup sekitar 85% transaksi E-Commerce (contoh modul: Dell memesan sparepart) adalah …", ["Business-to-Business (B2B)", "Business-to-Consumer (B2C)", "Consumer-to-Consumer (C2C)", "Business-to-Employees (B2E)", "E-Government"], 0, "", ["Benar.", "Retail/e-tailing, contoh amazon.com.", "Antar individu, contoh eBay.", "Organisasi ke pegawai.", "Pemerintah ke bisnis/warga."]],
  ["Kegiatan retail antara bisnis dan pembeli individu (contoh modul: amazon.com) disebut B2C atau sering disebut juga …", ["E-tailing", "C-commerce", "Intrabusiness", "EFT", "EDI"], 0, "", ["Benar.", "Collaborative commerce.", "Antar departemen internal.", "Transfer uang elektronik.", "Transfer dokumen rutin."]],
  ["Rekan bisnis saling berkomunikasi dan merancang produk baru secara bersama-sama secara daring termasuk klasifikasi …", ["Collaborative Commerce (c-commerce)", "Business-to-Employees (B2E)", "Intrabusiness E-Commerce", "Consumer-to-Consumer (C2C)", "E-Government"], 0, "", ["Benar.", "Organisasi ke pegawai.", "Antar departemen dalam satu organisasi.", "Antar individu.", "Pemerintah ke bisnis/warga."]],
  ["Dalam E-Government, layanan pemerintah kepada bisnis dan kepada warga individu masing-masing disingkat …", ["G2B dan G2C", "B2G dan C2B", "B2B dan B2C", "G2E dan B2E", "C2C dan G2G"], 0, "", ["Benar.", "Modul menulis G2B dan G2C.", "Antar bisnis / bisnis ke konsumen.", "Tidak disebut di modul.", "Tidak disebut di modul."]]
];

module.exports = {
  id: "p10",
  nomor: 10,
  judul: "Business Information System",
  ujian: "UAS",
  hero: {
    badge: "Materi 10 • Dasar-dasar SI (BAB 9)",
    title: "Solusi Bisnis Berbasis TI dan Ekosistem E-Commerce",
    text: "Pahami <strong>definisi &amp; elemen BIS</strong>, <strong>fungsi utama vs pendukung</strong>, sejarah &amp; beda <strong>E-Commerce vs E-Business</strong>, <strong>5 pilar E-Commerce Framework</strong>, dan <strong>9 klasifikasi E-Commerce</strong>."
  },
  cheatsheet: [
    {
      type: "callout",
      label: "Interaktif 1 • Konsep & Elemen BIS",
      tone: "info",
      heading: "Business Information Systems (Petkov)",
      html: "<strong>BIS</strong> = penerapan teknologi informasi (TI) untuk kebutuhan organisasi dan manajerial guna memberikan <strong>solusi bisnis</strong>.<br><strong>3 Elemen BIS:</strong> Organisasi, Management, dan Teknologi.<br><strong>Sistem di dalam BIS:</strong> E-Commerce, TPS, MIS, dan DSS.<br><strong>2 Fungsi Bisnis:</strong> Main functions (inti) dan Supporting functions (HR, Finance, Inventory, Infrastructure, <strong>Information services</strong> — bukan Internet services!)."
    },
    {
      type: "flow",
      label: "Interaktif 2 • Tonggak Sejarah E-Commerce",
      title: "Dari 1970 sampai Social Commerce",
      items: [
        "1970: EFT (transfer uang) → disusul EDI (transfer dokumen rutin)",
        "1990: Internet berkembang → istilah E-Commerce lahir & tumbuh pesat",
        "1999: Banyak bergeser dari B2C ke B2B",
        "2001: B2B ke B2E; tumbuh c-commerce, e-gov, e-learning, m-commerce",
        "2009: Social commerce channels (Facebook, Twitter)"
      ],
      highlight: 1,
      note: "<strong>E-Business</strong> lebih luas dari E-Commerce: mencakup layanan pelanggan, kolaborasi mitra, e-learning, dan transaksi internal. <strong>E-Marketplace</strong> = lokasi daring transaksi digital."
    },
    {
      type: "cards",
      label: "Interaktif 3 • E-Commerce Framework (Gambar 9.1)",
      title: "5 Pilar Pendukung di Atas Infrastruktur & Management",
      cols: 3,
      items: [
        { badge: "Pilar 1", tone: "indigo", title: "People (Manusia)", text: "Buyers, sellers, intermediaries, staf layanan, tim SI, manajemen." },
        { badge: "Pilar 2", tone: "violet", title: "Public Policy", text: "Pajak, hukum, privasi, regulasi, kepatuhan, standar teknis." },
        { badge: "Pilar 3", tone: "amber", title: "Marketing & Advertisement", text: "Riset pasar, promosi, konten web, targeted marketing." },
        { badge: "Pilar 4", tone: "emerald", title: "Support Services", text: "Order fulfillment, logistik, pembayaran, konten, keamanan." },
        { badge: "Pilar 5", tone: "rose", title: "Business Partnerships", text: "Afiliasi, joint venture, bursa, e-marketplace, konsorsium." },
        { badge: "Fondasi", tone: "sky", title: "5 Infrastruktur + Management", text: "Common services, messaging, multimedia, network, interfacing — dikelola Management." }
      ]
    },
    {
      type: "table",
      label: "Interaktif 4 • 9 Klasifikasi E-Commerce",
      title: "Siapa Bertransaksi dengan Siapa?",
      headers: ["Klasifikasi", "Arti & Ciri Kunci", "Contoh"],
      rows: [
        ["B2B", "Transaksi antar organisasi (~85% transaksi E-Commerce)", "Dell memesan sparepart lewat E-Commerce"],
        ["B2C", "Retail antara bisnis dan pembeli individu (<em>e-tailing</em>)", "amazon.com"],
        ["B2B2C", "Bisnis B1 jual ke B2, lalu B2 jual/beri ke customer atau karyawan", "Produsen → distributor/perusahaan → pelanggan/staf"],
        ["C2B", "Individu menjual produk/layanan ke individu & organisasi lewat internet", "Freelancer menawarkan jasa ke perusahaan"],
        ["Intrabusiness", "Transaksi antar departemen dalam satu organisasi dengan individunya", "Pengadaan alat kantor antar divisi internal"],
        ["B2E", "Pengiriman jasa, informasi, atau produk dari organisasi ke pegawainya", "Portal benefit & pelatihan pegawai"],
        ["C2C", "Transaksi langsung antar individu", "eBay"],
        ["C-Commerce", "Kegiatan & komunikasi daring bersama untuk tujuan bersama", "Rekan bisnis merancang produk baru bersama"],
        ["E-Government", "Pemerintah menyediakan barang/layanan/info ke bisnis (G2B) atau warga (G2C)", "Portal pajak / layanan perizinan daring"]
      ],
      modes: [
        { label: "Sering tertukar", target: "row", row: 2, title: "B2B2C vs B2E vs Intrabusiness", text: "Ada dua bisnis berantai (B1 → B2 → customer/karyawan) = <strong>B2B2C</strong>. Organisasi → pegawainya sendiri = <strong>B2E</strong>. Antar departemen dalam organisasi = <strong>Intrabusiness</strong>." }
      ]
    }
  ],
  simulator: [
    {
      type: "exercise",
      label: "Permainan 1 • Klasifikasi E-Commerce",
      title: "Transaksi Ini Masuk Klasifikasi yang Mana?",
      headers: ["Skenario Transaksi", "Klasifikasi"],
      rows: [
        { cells: ["Perusahaan Dell memesan suku cadang dari pemasok lewat portal E-Commerce"], fields: [{ options: KLAS, answer: "B2B" }], ok: "✓ Antar organisasi (~85% transaksi)." },
        { cells: ["Pembeli perorangan berbelanja buku di amazon.com (e-tailing)"], fields: [{ options: KLAS, answer: "B2C" }], ok: "✓ Retail bisnis ke individu." },
        { cells: ["Bisnis B1 menjual produk ke bisnis B2, lalu B2 menyalurkannya ke pelanggan/karyawan"], fields: [{ options: KLAS, answer: "B2B2C" }], ok: "✓ Rantai B1 → B2 → C." },
        { cells: ["Seseorang menjual jasa desain atau foto stok ke perusahaan melalui internet"], fields: [{ options: KLAS, answer: "C2B" }], ok: "✓ Individu ke organisasi." },
        { cells: ["Dua individu saling bertransaksi jual-beli barang koleksi di eBay"], fields: [{ options: KLAS, answer: "C2C" }], ok: "✓ Antar individu." },
        { cells: ["Perusahaan mengirim layanan informasi gaji, pelatihan, dan produk internal ke pegawainya"], fields: [{ options: KLAS, answer: "B2E" }], ok: "✓ Business-to-Employees." },
        { cells: ["Dua perusahaan mitra merancang desain produk baru bersama-sama secara daring"], fields: [{ options: KLAS, answer: "C-Commerce" }], ok: "✓ Collaborative Commerce." },
        { cells: ["Pemerintah menyediakan portal layanan perizinan untuk usaha (G2B) dan warga (G2C)"], fields: [{ options: KLAS, answer: "E-Government" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 2 • Pilar E-Commerce Framework",
      title: "Ini Tugas Pilar yang Mana?",
      headers: ["Kegiatan / Unsur", "Pilar"],
      rows: [
        { cells: ["Aturan pajak digital, perlindungan privasi data, dan kepatuhan regulasi"], fields: [{ options: PILAR, answer: "Public Policy" }], ok: "✓" },
        { cells: ["Pengiriman barang (logistik), payment gateway, dan pengembangan keamanan sistem"], fields: [{ options: PILAR, answer: "Support Services" }], ok: "✓" },
        { cells: ["Program afiliasi, joint venture, dan kerjasama dengan e-marketplace"], fields: [{ options: PILAR, answer: "Business Partnerships" }], ok: "✓" },
        { cells: ["Riset pasar, kampanye promosi, dan iklan tertarget (targeted marketing)"], fields: [{ options: PILAR, answer: "Marketing & Advertisement" }], ok: "✓" },
        { cells: ["Pembeli, penjual, perantara, tim SI, dan manajer"], fields: [{ options: PILAR, answer: "People" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 3 • Fungsi Bisnis Organisasi",
      title: "Main Function atau Supporting Function?",
      headers: ["Fungsi di Perusahaan", "Kelompok"],
      rows: [
        { cells: ["Human resources function (rekrutmen & SDM)"], fields: [{ options: FUNG, answer: "Supporting function" }], ok: "✓" },
        { cells: ["Finance function & Inventory function"], fields: [{ options: FUNG, answer: "Supporting function" }], ok: "✓" },
        { cells: ["Information services function & Infrastructure function"], fields: [{ options: FUNG, answer: "Supporting function" }], ok: "✓ Ingat: Information services, bukan Internet services." },
        { cells: ["Produksi dan penjualan produk utama perusahaan"], fields: [{ options: FUNG, answer: "Main function" }], ok: "✓ Fungsi bisnis utama." }
      ]
    }
  ],
  flashcards: [
    { tag: "Definisi", q: "Definisi Business Information Systems (Petkov)?", a: "Penerapan teknologi informasi (TI) untuk kebutuhan organisasi dan manajerial untuk memberikan solusi bisnis." },
    { tag: "Fungsi", q: "5 contoh supporting functions di modul?", a: "Human resources, Finance, Inventory, Infrastructure, dan Information services function. (Bukan Internet services!)" },
    { tag: "Elemen", q: "3 elemen BIS dan 4 sistem yang termasuk BIS?", a: "Elemen: organisasi, management, teknologi. Sistem: e-commerce, TPS, MIS, DSS." },
    { tag: "Sejarah", q: "Apa EFT dan EDI (1970-an)?", a: "EFT (Electronic Funds Transfer): transfer uang elektronik antar institusi keuangan. EDI (Electronic Data Interchange): transfer dokumen rutin." },
    { tag: "Definisi", q: "Beda E-Commerce dan E-Business?", a: "E-Commerce: jual-beli/dagang barang, jasa, data lewat internet/intranet. E-Business lebih luas: mencakup layanan pelanggan, kolaborasi mitra, e-learning, dan transaksi internal." },
    { tag: "Konsep", q: "Apa itu E-Marketplace (Electronic Market)?", a: "Lokasi daring untuk melakukan pembelian dan penjualan transaksi ekonomi (barang, jasa, informasi) yang mendukung E-Commerce." },
    { tag: "Framework", q: "5 pilar pendukung E-Commerce Framework?", a: "People (manusia), Public Policy (kebijakan publik), Marketing & Advertisement, Support Services, dan Business Partnerships." },
    { tag: "Klasifikasi", q: "B2B vs B2C?", a: "B2B: antar organisasi (~85%, contoh Dell). B2C: retail bisnis ke individu / e-tailing (contoh amazon.com)." },
    { tag: "Klasifikasi", q: "Apa itu B2B2C?", a: "Bisnis (B1) menjual produk ke bisnis lain (B2), lalu B2 menjual/memberi ke customer atau karyawan." },
    { tag: "Klasifikasi", q: "Apa itu C2B dan C2C?", a: "C2B: individu menjual produk/layanan ke individu & organisasi lewat internet. C2C: transaksi antar individu (contoh eBay)." },
    { tag: "Klasifikasi", q: "Beda Intrabusiness dan B2E?", a: "Intrabusiness: transaksi antar berbagai departemen dalam satu organisasi dengan individunya. B2E: pengiriman jasa/info/produk dari organisasi ke pegawainya." },
    { tag: "Klasifikasi", q: "C-Commerce vs E-Government?", a: "C-Commerce: kolaborasi daring bersama (mis. rancang produk baru). E-Government: pemerintah menyediakan layanan/barang/info ke bisnis (G2B) atau warga (G2C)." }
  ],
  quiz: Q.map(([q, opts, ans, exp, optExp]) => ({ q, opts, ans, exp, optExp })),
  ringkasan: `*RANGKUMAN KILAT UAS — DASAR-DASAR SI P10 (BAB 9)*
📚 *Business Information System*

1️⃣ BIS (Petkov): penerapan TI untuk kebutuhan organisasi & manajerial guna memberi solusi bisnis. Elemen: organisasi, management, teknologi. Sistem: E-Commerce, TPS, MIS, DSS.
2️⃣ Fungsi bisnis: Main functions & Supporting functions (HR, Finance, Inventory, Infrastructure, Information services — bukan Internet services!).
3️⃣ E-Commerce: dagang elektronik via internet/intranet (1970 EFT & EDI → 1990 E-Commerce → 2009 social commerce). E-Business lebih luas dari E-Commerce.
4️⃣ Framework (Gambar 9.1): Aplikasi di atas 5 pilar (People, Public Policy, Marketing & Advertisement, Support Services, Business Partnerships) + 5 infrastruktur + pondasi Management.
5️⃣ 9 Klasifikasi: B2B (85%, Dell), B2C (e-tailing, Amazon), B2B2C, C2B, Intrabusiness, B2E, C2C (eBay), C-Commerce, E-Government (G2B, G2C).`
};
