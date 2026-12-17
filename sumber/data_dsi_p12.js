// Dasar-dasar Sistem Informasi — Pertemuan 12: System Conception dan System Analysis (sumber: modul BAB 11)
const COST = ["Hardware costs", "Software costs", "Installation costs", "Environmental costs", "Running costs", "Security costs", "Training costs", "Wider organisational costs"];
const STK = ["Clients", "End-users", "External Parties"];
const REQ = ["Functional requirement", "Non-functional requirement"];

const Q = [
  ["Biaya-biaya pengembangan sistem informasi yang dapat diukur disebut dengan …", ["Tangible Costs", "Invisible Costs", "Intangible Cost", "Visual Cost", "Hidden Cost"], 0, "Disebut juga Visible Costs. <em>(Latihan 2 modul no. 1)</em>", ["Benar.", "Nama lain Intangible Costs.", "Tidak dapat/sulit diukur.", "Istilah pengecoh.", "Nama lain Intangible Costs."]],
  ["Berikut ini adalah pernyataan yang benar mengenai Intangible Costs, KECUALI …", ["Biaya-biaya pengembangan yang tidak dapat diukur/sulit diukur", "Biaya-biaya pengembangan yang sulit diukur", "Biaya-biaya pengembangan yang memerlukan usaha keras untuk diukur", "Biaya-biaya pengembangan yang mudah diukur", "Biaya-biaya pengembangan yang termasuk hidden cost"], 3, "Yang mudah diukur adalah Tangible Costs. <em>(Latihan 2 modul no. 2)</em>", ["Benar tentang intangible.", "Benar tentang intangible.", "Benar tentang intangible.", "Benar, pengecualiannya (ini sifat tangible).", "Benar tentang intangible."]],
  ["Berikut ini adalah termasuk stakeholder yang dilibatkan dalam pengembangan sistem informasi, KECUALI …", ["External Parties", "End-User", "Clients", "Pemangku Kepentingan", "Kompetitor"], 4, "Stakeholder di modul: Clients, End-users, External Parties (semuanya pemangku kepentingan). <em>(Latihan 2 modul no. 3)</em>", ["Dilibatkan.", "Dilibatkan.", "Dilibatkan.", "Padanan bahasa Indonesia dari stakeholder.", "Benar, pesaing tidak dilibatkan."]],
  ["Kegiatan di bawah ini adalah kegiatan yang dilaksanakan pada fase system conception, KECUALI …", ["Melakukan feasibility study", "Menentukan parameter dari SI yang akan dibangun dan proses pengembangannya", "Membuat rencana proses pengembangan SI", "Memposisikan client adalah major stakeholder", "Mengimplementasikan sistem yang dibuat"], 4, "Implementasi ada di fase akhir (BAB 13), bukan conception. <em>(Latihan 2 modul no. 4)</em>", ["Kegiatan conception.", "Kegiatan conception.", "Kegiatan conception.", "Kegiatan conception.", "Benar, bukan kegiatan conception."]],
  ["Di bawah ini termasuk feasibility study yang harus dilaksanakan pada fase system conception (Gambar 11.1), KECUALI …", ["Business feasibility", "Operational feasibility", "Schedule feasibility", "Technical feasibility", "Economic feasibility"], 0, "4 studi kelayakan di modul: Operational, Schedule, Technical, Economic (O-S-T-E). <em>(Latihan 2 modul no. 5)</em>", ["Benar, tidak ada di Gambar 11.1.", "Ada.", "Ada.", "Ada.", "Ada."]],
  ["Dokumen gambaran pemanfaatan SI dalam proses bisnis organisasi yang memuat cost & benefit serta perkiraan risiko dan dampak negatif disebut …", ["Business Case", "User Manual", "System Documentation", "Data Dictionary", "Configuration Plan"], 0, "Disusun pada fase System Conception / System Planning.", ["Benar.", "Dokumen konstruksi.", "Dokumen konstruksi.", "Kamus elemen data.", "Strategi maintenance."]],
  ["Biaya perkabelan (wiring), furnitur, dan AC pada pengembangan sistem informasi termasuk dalam kategori …", ["Environmental costs", "Hardware costs", "Running costs", "Installation costs", "Networking costs"], 0, "", ["Benar.", "Komputer, printer, storage.", "Listrik, komunikasi.", "Data entry, data conversion.", "Hardware/software jaringan."]],
  ["Biaya menyewa orang/konsultan IT untuk memberikan pelatihan pengembangan SI yang menurut modul “biasanya sering disepelekan” adalah …", ["Training costs", "Security costs", "Maintenance costs", "Wider organisational costs", "Software costs"], 0, "", ["Benar.", "Risk & disaster management.", "Hardware & software maintenance.", "Struktur gaji baru, manajemen.", "Paket software, tools."]],
  ["Efektivitas, kepuasan pelanggan (customer satisfaction), dan hubungan yang lebih baik dengan pemasok adalah contoh …", ["Intangible Benefits", "Tangible Benefits", "Intangible Costs", "Tangible Costs", "Hidden Risks"], 0, "Keuntungan yang sulit diukur langsung dengan angka.", ["Benar.", "Keuntungan yang mudah diukur.", "Biaya, bukan keuntungan.", "Biaya, bukan keuntungan.", "Bukan benefits."]],
  ["Dalam System Analysis, fitur-fitur yang diharapkan dimiliki sistem informasi (expected features of an IS) disebut …", ["Functional requirement", "Non-functional requirement", "Feasibility study", "Business case", "Technical constraint"], 0, "Sedangkan batasan pengembangan disebut Non-functional requirement.", ["Benar.", "Constraints on system development.", "Studi kelayakan.", "Dokumen perencanaan.", "Lebih dekat ke non-functional."]],
  ["Dua kegiatan utama pada fase System Analysis menurut modul adalah …", ["Requirements elicitation dan membuat Requirements specification", "Software acquisition dan hardware acquisition", "Direct conversion dan parallel implementation", "Unit testing dan acceptance testing", "Job design dan procedure design"], 0, "", ["Benar.", "Technical implementation.", "Tipe implementasi.", "Tahap testing konstruksi.", "Human activity design."]],
  ["Kunci keberhasilan kegiatan membuat Requirements specification menurut modul adalah …", ["Kemampuan tim pengembang mempresentasikan spesifikasi di hadapan users agar users memahami kebutuhannya dengan benar", "Membeli hardware paling mahal", "Menulis kode program tanpa dokumentasi", "Menghindari diskusi dengan end-users", "Menyembunyikan biaya pelatihan"], 0, "", ["Benar.", "Keliru.", "Keliru.", "Justru harus melibatkan users.", "Keliru."]],
  ["Kelompok stakeholder berupa para pengambil keputusan (managerial groups) di semua jenjang organisasi yang umumnya memberi informasi tentang objective pemanfaatan SI adalah …", ["Clients", "End-users", "External Parties", "Programmers", "Operators"], 0, "", ["Benar.", "Fokus functionality & usability.", "Masukan kualitas layanan.", "Tim pengembang.", "Menjalankan server."]],
  ["Kebutuhan akan functionality dan usability dari sistem informasi umumnya diperoleh dari kelompok stakeholder …", ["End-users", "Clients", "External Parties", "Kompetitor", "Vendor hardware"], 0, "", ["Benar.", "Memberi objective manajemen.", "Masukan kualitas layanan.", "Bukan stakeholder.", "Bukan 3 kelompok utama modul."]]
];

module.exports = {
  id: "p12",
  nomor: 12,
  judul: "System Conception dan System Analysis",
  ujian: "UAS",
  hero: {
    badge: "Materi 12 • Dasar-dasar SI (BAB 11)",
    title: "Menyusun Business Case, Kelayakan, dan Analisis Kebutuhan",
    text: "Pahami <strong>Business Case &amp; 4 Feasibility Study</strong>, <strong>10 komponen biaya (Tangible vs Intangible)</strong>, <strong>IS Benefits</strong>, <strong>Functional vs Non-Functional Requirement</strong>, 2 kegiatan <strong>System Analysis</strong>, serta <strong>3 kelompok Stakeholder</strong>."
  },
  cheatsheet: [
    {
      type: "callout",
      label: "Interaktif 1 • System Conception / Planning",
      tone: "info",
      heading: "Business Case & 4 Kegiatan Conception",
      html: "<strong>Business Case</strong> = hasil evaluasi strategi pengembangan SI, berisi <strong>Cost &amp; Benefit</strong> serta perkiraan <strong>risiko (risk) &amp; dampak negatif</strong>.<br><strong>4 Kegiatan:</strong> (1) Feasibility study (<strong>Operational, Schedule, Technical, Economic</strong> — bukan Business!), (2) Menentukan parameter SI &amp; pengembangannya, (3) Membuat rencana pengembangan, (4) Client sebagai <em>major stakeholder</em>.<br><strong>6 Hal di System Planning (Gambar 11.2):</strong> batasan project, kegiatan yang dibutuhkan, estimasi waktu, estimasi biaya, urutan kegiatan, aktivitas yang bisa dilakukan bersamaan."
    },
    {
      type: "table",
      label: "Interaktif 2 • IS Costs & IS Benefits",
      title: "Tangible vs Intangible + 10 Komponen Biaya",
      headers: ["Komponen Biaya (10)", "Contoh di Modul"],
      rows: [
        ["Hardware costs", "Computers, printers, storage"],
        ["Software costs", "Off-the-shelf packages, bespoke software, tools"],
        ["Installation costs", "Data entry, data conversion"],
        ["Environmental costs", "Wiring, furniture, AC"],
        ["Running costs", "Electricity (listrik), communication costs"],
        ["Maintenance costs", "Pemeliharaan hardware &amp; software"],
        ["Security costs", "Risk management &amp; disaster management mechanism"],
        ["Networking costs", "Network hardware, software &amp; maintenance"],
        ["Training costs", "Menyewa konsultan IT untuk pelatihan (<strong>sering disepelekan!</strong>)"],
        ["Wider organisational costs", "New salary structures, management"]
      ],
      modes: [
        { label: "Tangible vs Intangible", target: "none", title: "Dapat diukur vs sulit diukur", text: "<strong>Tangible (Visible):</strong> dapat diukur (biaya maupun keuntungan; objective utama SI biasanya tangible benefits). <strong>Intangible (Invisible/Hidden):</strong> sulit/tidak dapat diukur (mis. customer satisfaction, effectiveness, better link with suppliers)." },
        { label: "Catatan Training", target: "row", row: 8, title: "Sering disepelekan", text: "Modul memberi catatan khusus bahwa biaya pelatihan (<em>training costs</em>) sering kali disepelekan organisasi." }
      ]
    },
    {
      type: "choices",
      label: "Interaktif 3 • System Analysis",
      title: "2 Jenis Requirement & 2 Kegiatan Utama",
      style: "pills",
      options: [
        { label: "Functional vs Non-Functional", tone: "indigo", badge: "Jenis Requirement", title: "Expected Features vs Constraints",
          text: "<strong>Functional requirement:</strong> fitur yang diharapkan dari SI (<em>expected features</em>). <strong>Non-functional requirement:</strong> batasan/kendala pengembangan sistem (<em>constraints</em>).",
          note: "Requirement bergantung perspektif stakeholder dan sering kali saling konflik atau subjektif." },
        { label: "Elicitation", tone: "emerald", badge: "Kegiatan 1", title: "Requirements Elicitation",
          text: "Mendapatkan masukan dari users akan hal yang dibutuhkan untuk menjalankan fungsinya.",
          note: "Kunci sukses: kemampuan tim mengidentifikasi dan memformulasikan kebutuhan users." },
        { label: "Specification", tone: "amber", badge: "Kegiatan 2", title: "Requirements Specification",
          text: "Gambaran lengkap mengenai kebutuhan dari users.",
          note: "Kunci sukses: kemampuan tim mempresentasikannya di hadapan users agar users memahami kebutuhannya dengan benar." }
      ]
    },
    {
      type: "cards",
      label: "Interaktif 4 • Stakeholder Pengembangan SI",
      title: "3 Kelompok Stakeholder (Kompetitor ✗)",
      cols: 3,
      items: [
        { badge: "Clients", tone: "indigo", title: "Pengambil Keputusan", text: "Managerial groups (semua jenjang). Info yang diperoleh: <strong>objective</strong> pemanfaatan SI." },
        { badge: "End-users", tone: "emerald", title: "Pengguna Langsung", text: "Pihak yang memakai SI setiap hari. Info yang diperoleh: kebutuhan <strong>functionality &amp; usability</strong>." },
        { badge: "External Parties", tone: "amber", title: "Pihak Luar Organisasi", text: "Memberi masukan berharga, umumnya terkait <strong>kualitas layanan</strong>." }
      ]
    }
  ],
  simulator: [
    {
      type: "exercise",
      label: "Permainan 1 • Kategori Biaya SI",
      title: "Pengeluaran Ini Masuk Biaya yang Mana?",
      headers: ["Pengeluaran", "Kategori Biaya"],
      rows: [
        { cells: ["Membeli komputer, printer, dan media storage baru"], fields: [{ options: COST, answer: "Hardware costs" }], ok: "✓" },
        { cells: ["Pemasangan kabel ruangan (wiring), meja, kursi, dan AC"], fields: [{ options: COST, answer: "Environmental costs" }], ok: "✓" },
        { cells: ["Proses data entry dan konversi data dari sistem lama ke baru"], fields: [{ options: COST, answer: "Installation costs" }], ok: "✓" },
        { cells: ["Tagihan listrik dan biaya komunikasi bulanan"], fields: [{ options: COST, answer: "Running costs" }], ok: "✓" },
        { cells: ["Menyewa konsultan IT untuk melatih karyawan (sering disepelekan)"], fields: [{ options: COST, answer: "Training costs" }], ok: "✓" },
        { cells: ["Mekanisme manajemen risiko dan disaster management"], fields: [{ options: COST, answer: "Security costs" }], ok: "✓" },
        { cells: ["Perubahan struktur gaji baru dan penyesuaian manajemen"], fields: [{ options: COST, answer: "Wider organisational costs" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 2 • Stakeholder",
      title: "Informasi Ini Berasal dari Stakeholder yang Mana?",
      headers: ["Peran & Jenis Masukan", "Stakeholder"],
      rows: [
        { cells: ["Manajer berbagai jenjang yang menentukan objective pemanfaatan SI"], fields: [{ options: STK, answer: "Clients" }], ok: "✓" },
        { cells: ["Staf kasir dan admin yang memberi masukan tentang functionality dan usability aplikasi"], fields: [{ options: STK, answer: "End-users" }], ok: "✓" },
        { cells: ["Pelanggan atau mitra luar organisasi yang memberi masukan terkait kualitas layanan"], fields: [{ options: STK, answer: "External Parties" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 3 • Analisis Requirement",
      title: "Functional atau Non-Functional Requirement?",
      headers: ["Kebutuhan Sistem", "Jenis Requirement"],
      rows: [
        { cells: ["Sistem harus dapat mencetak kuitansi pembayaran otomatis"], fields: [{ options: REQ, answer: "Functional requirement" }], ok: "✓ Expected feature." },
        { cells: ["Waktu respons halaman tidak boleh melebihi 2 detik"], fields: [{ options: REQ, answer: "Non-functional requirement" }], ok: "✓ Constraint." },
        { cells: ["Pengguna dapat mencari data mahasiswa berdasarkan NIM atau nama"], fields: [{ options: REQ, answer: "Functional requirement" }], ok: "✓ Expected feature." },
        { cells: ["Sistem harus mematuhi standar keamanan enkripsi data"], fields: [{ options: REQ, answer: "Non-functional requirement" }], ok: "✓ Constraint." }
      ]
    }
  ],
  flashcards: [
    { tag: "Conception", q: "Apa isi Business Case?", a: "Gambaran pemanfaatan SI dalam proses bisnis: memuat cost & benefit serta perkiraan risiko (risk) termasuk dampak negatif." },
    { tag: "Feasibility", q: "4 jenis feasibility study di Gambar 11.1?", a: "Operational, Schedule, Technical, dan Economic feasibility (O-S-T-E). Business feasibility bukan bagiannya." },
    { tag: "Planning", q: "6 hal yang diperhatikan dalam system planning (Gambar 11.2)?", a: "Batasan project, kegiatan dibutuhkan, estimasi waktu, estimasi biaya, urutan kegiatan, aktivitas yang bisa bersamaan." },
    { tag: "Biaya", q: "Tangible vs Intangible Costs?", a: "Tangible (Visible): dapat diukur. Intangible (Invisible/Hidden): tidak dapat/sulit diukur." },
    { tag: "Biaya", q: "10 komponen biaya pengembangan SI?", a: "Hardware, Software, Installation, Environmental, Running, Maintenance, Security, Networking, Training (sering disepelekan), Wider organisational costs." },
    { tag: "Manfaat", q: "Contoh Intangible Benefits di modul?", a: "Effectiveness, customer satisfaction, better link with suppliers." },
    { tag: "Analysis", q: "Apa itu Requirement?", a: "Semua keinginan yang bisa dipenuhi oleh SI yang akan dibangun; bervariasi, sering konflik dan subjektif." },
    { tag: "Analysis", q: "Functional vs Non-Functional requirement?", a: "Functional: fitur yang diharapkan (expected features). Non-functional: batasan/kendala pengembangan (constraints)." },
    { tag: "Analysis", q: "2 kegiatan utama System Analysis?", a: "Requirements elicitation (menggali masukan users) dan membuat Requirements specification (dokumen lengkap yang dipresentasikan ke users)." },
    { tag: "Stakeholder", q: "3 kelompok stakeholder yang dilibatkan?", a: "Clients (managerial groups → objective), End-users (pengguna langsung → functionality & usability), External Parties (pihak luar → kualitas layanan)." },
    { tag: "Jebakan", q: "Siapa yang BUKAN stakeholder pengembangan SI di soal modul?", a: "Kompetitor." },
    { tag: "Conception", q: "Siapa major stakeholder pada fase System Conception?", a: "Client." }
  ],
  quiz: Q.map(([q, opts, ans, exp, optExp]) => ({ q, opts, ans, exp, optExp })),
  ringkasan: `*RANGKUMAN KILAT UAS — DASAR-DASAR SI P12 (BAB 11)*
📚 *System Conception dan System Analysis*

1️⃣ Conception/Planning: susun Business Case (cost & benefit + risk/negative outcome). 4 kegiatan: feasibility study (Operational, Schedule, Technical, Economic — Business ✗), tentukan parameter, rencana pengembangan, Client = major stakeholder.
2️⃣ Biaya (IS Costs): Tangible (Visible, bisa diukur) vs Intangible (Invisible/Hidden, sulit diukur). 10 komponen: hardware, software, installation, environmental, running, maintenance, security, networking, training (sering disepelekan), wider organisational.
3️⃣ Manfaat (IS Benefits): Tangible (objective utama) vs Intangible (effectiveness, customer satisfaction, better link with suppliers).
4️⃣ Analysis: Requirement = keinginan yang dipenuhi SI (Functional = fitur; Non-functional = kendala). 2 kegiatan: Requirements elicitation & Requirements specification.
5️⃣ Stakeholder: Clients (objective), End-users (functionality & usability), External Parties (kualitas layanan). Kompetitor ✗.`
};
