// Dasar-dasar Sistem Informasi — Pertemuan 11: Development Process dan Development Toolkits (sumber: modul BAB 10)
const TIM = ["Project Manager", "Business Analyst", "System Analyst", "Programmer", "Change Manager"];
const MET = ["Structured methods", "Rapid Application Development (RAD)", "Object-oriented methods"];
const KIT = ["Methods (metoda)", "Technique (teknik)", "Tools (alat bantu)"];

const Q = [
  ["Ilmu dan seni yang bertujuan untuk melakukan perancangan (designing) dan pembuatan sistem informasi secara ekonomis dan elegan adalah pengertian dari …", ["Development process", "Development life cycle", "Development method", "Development toolkits", "Development process mining"], 0, "Definisi di bagian C.1 modul. <em>(Latihan 2 modul no. 1)</em>", ["Benar.", "Siklus tahapan SDLC.", "Kerangka kerja/metoda.", "Kumpulan metoda, teknik, dan tools.", "Istilah pengecoh."]],
  ["Berikut ini yang termasuk ke dalam urutan proses SDLC yang benar menurut modul adalah …", ["Planning - Analysis - Design - Implementation - Use", "Use - Analysis - Design - Planning - Implementation", "Planning - Design - Analysis - Implementation - Use", "Planning - Analysis - Design - Planning - Implementation", "Planning - Analysis - Use - Design - Implementation"], 0, "<em>(Latihan 2 modul no. 2)</em>", ["Benar.", "Urutan terbalik.", "Design mendahului Analysis (keliru).", "Planning muncul dua kali.", "Use sebelum Design (keliru)."]],
  ["Seseorang yang dipercaya dan diberi amanah sebagai penggerak dan pemimpin organisasi/perusahaan/proyek untuk mencapai goals atau tujuan proyek disebut …", ["Business Analyst", "System Analyst", "Project Manager", "Knowledge Management Expert", "System Manager"], 2, "<em>(Latihan 2 modul no. 3)</em>", ["Ahli domain bisnis.", "Perencanaan & rekomendasi pemilihan SI.", "Benar.", "Tidak ada di tim modul.", "Tidak ada di tim modul."]],
  ["Yang didefinisikan sebagai linear model yang setiap tahapannya jelas input serta output-nya adalah …", ["Structured methods", "Direct Method", "Rapid application development methods", "Object-oriented methods", "OOP"], 0, "Contohnya SSADM. <em>(Latihan 2 modul no. 4)</em>", ["Benar.", "Istilah pengecoh.", "Iterative model dengan prototyping.", "Bisa linear atau iterative, memakai object modelling.", "Paradigma pemrograman."]],
  ["Seseorang yang memiliki tanggung jawab untuk melaksanakan perencanaan, penelitian, pengkoordinasian, dan memberikan rekomendasi dalam memilih perangkat lunak atau sistem yang paling sesuai dengan kebutuhan organisasi disebut …", ["Business Analyst", "System Analyst", "Project Manager", "Knowledge Management Expert", "System Manager"], 1, "<em>(Latihan 2 modul no. 5)</em>", ["Ahli domain bisnis & kualitas layanan.", "Benar.", "Pemimpin/penggerak proyek.", "Pengecoh.", "Pengecoh."]],
  ["Karena sistem informasi dilihat sebagai Socio-technical System, empat hal yang dikembangkan menurut modul adalah …", ["Information system, human activity system, information technology system, dan system of use", "Hardware, software, brainware, dan data", "Planning, analysis, design, dan use", "Input, process, output, dan feedback", "Bespoke, package, build, dan tailored"], 0, "", ["Benar.", "Komponen komputer (P6).", "Sebagian tahap SDLC.", "Karakteristik sistem (P1).", "Cara membangun aplikasi."]],
  ["Peran dalam tim pengembangan yang fokus pada implementasi sistem informasi dan biasanya berasal dari dalam organisasi adalah …", ["Change Manager", "Programmer", "Business Analyst", "System Analyst", "Project Manager"], 0, "", ["Benar.", "Menulis kode & algoritma.", "Ahli domain bisnis (bisa dalam/luar).", "Rekomendasi perangkat lunak.", "Pemimpin proyek."]],
  ["Tiga bagian penyusun Development Toolkit menurut modul adalah …", ["Methods, Technique, dan Tools", "Hardware, Software, dan Network", "Planning, Analysis, dan Design", "Bespoke, Package, dan Tailored", "SSADM, DSDM, dan UML"], 0, "", ["Benar.", "Komponen TI.", "Tahap SDLC.", "Cara pengadaan SI.", "Contoh-contoh metoda."]],
  ["Dalam Development Toolkit, kerangka kerja (framework) untuk membangun suatu sistem secara menyeluruh disebut …", ["Methods (metoda)", "Technique (teknik)", "Tools (alat bantu)", "Prototyping", "Notation"], 0, "Technique = bagian dari metoda; Tools = perangkat pendukung metoda & teknik.", ["Benar.", "Bagian dari metoda.", "Perangkat bantu.", "Teknik pada RAD.", "Simbol dokumentasi."]],
  ["Rapid Application Development (RAD) yang diperkenalkan Stapleton (1997) bercirikan …", ["Iterative model dengan menggunakan prototyping, contoh: DSDM", "Linear model dengan input-output kaku, contoh: SSADM", "Hanya menggunakan diagram tabel basis data", "Tidak melibatkan pengguna sama sekali", "Hanya berlaku untuk perangkat keras"], 0, "DSDM = Dynamic Systems Development Method.", ["Benar.", "Itu Structured methods.", "Keliru.", "Justru sering memakai prototipe bersama user.", "Keliru."]],
  ["UML (Unified Modelling Language) adalah contoh notasi yang umum digunakan pada metode …", ["Object-oriented methods", "Structured methods", "Direct methods", "Linear-only methods", "File processing methods"], 0, "Object-oriented methods bisa memakai model linear maupun iteratif.", ["Benar.", "Contohnya SSADM.", "Bukan metode modul.", "OO bisa linear atau iteratif.", "Bukan metode pengembangan."]],
  ["Setiap development method mempunyai 3 komponen terintegrasi, yaitu model tahapan proses, teknik di dalam tahapan, dan …", ["Metoda/cara pendokumentasian spesifik yang terkait dengan teknik dan notasinya", "Daftar gaji tim pengembang", "Jaringan komputer lokal", "Layanan pelanggan 24 jam", "Strategi iklan media sosial"], 0, "", ["Benar.", "Bukan komponen metode.", "Bukan.", "Bukan.", "Bukan."]],
  ["Teknik pengembangan yang digunakan untuk memahami work environment pengguna serta melakukan elicitation & negotiation dengan pengguna disebut …", ["User-centric technique", "Developer-centric technique", "Structured technique", "Package technique", "System-centric technique"], 0, "", ["Benar.", "Untuk dokumentasi & komunikasi antar pengembang.", "Nama metode.", "Cara pengadaan.", "Istilah pengecoh."]],
  ["Dua cara mengembangkan sistem informasi yang disebut di bagian awal BAB 10 adalah …", ["Bespoke (pemesanan) dan Package (beli paket jadi lalu tailored)", "LAN dan WAN", "Intranet dan Extranet", "Tangible dan Intangible", "Explicit dan Tacit"], 0, "", ["Benar.", "Jenis jaringan.", "Jaringan organisasi.", "Jenis biaya/manfaat.", "Jenis knowledge."]]
];

module.exports = {
  id: "p11",
  nomor: 11,
  judul: "Development Process dan Development Toolkits",
  ujian: "UAS",
  hero: {
    badge: "Materi 11 • Dasar-dasar SI (BAB 10)",
    title: "Tim, Siklus SDLC, Metode, Teknik, dan Tools Pengembangan SI",
    text: "Pahami <strong>konsep development process &amp; socio-technical system</strong>, siklus <strong>SDLC</strong>, <strong>5 peran tim pengembang</strong>, <strong>3 bagian development toolkit</strong>, <strong>3 metode pengembangan</strong>, serta teknik <strong>developer-centric vs user-centric</strong>."
  },
  cheatsheet: [
    {
      type: "flow",
      label: "Interaktif 1 • Siklus SDLC (Versi Modul)",
      title: "Urutan 5 Tahap SDLC",
      items: ["1. Planning", "2. Analysis", "3. Design", "4. Implementation", "5. Use"],
      highlight: 0,
      note: "<strong>Development process</strong> = ilmu dan seni merancang &amp; membuat SI secara <strong>ekonomis dan elegan</strong>. Idealnya SI dirancang paralel dengan <em>Human Activity System</em>."
    },
    {
      type: "cards",
      label: "Interaktif 2 • 5 Peran Minimal Development Team",
      title: "Siapa Mengerjakan Apa?",
      cols: 2,
      items: [
        { badge: "Project Manager", tone: "indigo", title: "Penggerak & Pemimpin Proyek", text: "Mencapai <em>goals</em> proyek, memahami keseluruhan proses bisnis, dan memastikan semua berjalan semestinya." },
        { badge: "Business Analyst", tone: "sky", title: "Ahli Domain Bisnis", text: "Bisa dari dalam/luar organisasi; fokus meningkatkan kualitas layanan, membantu integrasi &amp; pengujian solusi baru." },
        { badge: "System Analyst", tone: "emerald", title: "Perencana & Perekomendasi SI", text: "Melaksanakan perencanaan, penelitian, pengkoordinasian, dan <strong>rekomendasi memilih software/sistem</strong> paling sesuai." },
        { badge: "Programmer", tone: "amber", title: "Pemecah Masalah dengan Kode", text: "Menulis kode, menguasai bahasa pemrograman tertentu, dan memahami algoritma dengan baik." },
        { badge: "Change Manager", tone: "rose", title: "Pengawal Implementasi", text: "Berperan dalam implementasi SI; biasanya berasal dari <strong>dalam organisasi</strong>." }
      ]
    },
    {
      type: "table",
      label: "Interaktif 3 • Development Toolkits",
      title: "Beda Methods, Technique, dan Tools",
      headers: ["Bagian", "Pengertian", "Hubungannya"],
      rows: [
        ["Methods (metoda)", "Kerangka kerja (<em>framework</em>) untuk membangun sistem secara menyeluruh", "Payung besar yang memuat tahapan, teknik, dan cara dokumentasi"],
        ["Technique (teknik)", "Bagian dari metoda untuk melaksanakan bagian tahapan pengembangan", "Sarana komunikasi antar pengembang (<em>developer-centric</em>) &amp; dengan user (<em>user-centric</em>)"],
        ["Tools (alat bantu)", "Perangkat bantu pelaksanaan pengembangan", "Harus mendukung (<em>support</em>) metoda dan teknik yang dipakai"]
      ],
      modes: [
        { label: "Developer vs User", target: "row", row: 1, title: "Dua kelompok Development Technique", text: "<strong>Developer-centric:</strong> dokumentasi &amp; komunikasi antar pengembang. <strong>User-centric:</strong> memahami <em>work environment</em>, <em>elicitation &amp; negotiation</em> dengan pengguna." }
      ]
    },
    {
      type: "table",
      label: "Interaktif 4 • 3 Development Methods",
      title: "Structured vs RAD vs Object-Oriented",
      headers: ["Metode", "Sifat Model", "Ciri Utama", "Contoh"],
      rows: [
        ["Structured methods", "Linear model", "Setiap tahapan jelas input &amp; output; data &amp; process modeling", "SSADM"],
        ["Rapid Application Development (RAD)", "Iterative model", "Diperkenalkan Stapleton (1997); memakai <em>prototyping</em>; teknik bervariasi", "DSDM"],
        ["Object-oriented methods", "Linear atau iterative", "Memakai <em>object modelling</em>", "OO notation, UML"]
      ],
      modes: [
        { label: "3 Komponen Metode", target: "none", title: "Semua metode punya 3 komponen", text: "(1) Model tahapan proses pengembangan, (2) teknik dalam tahapan, (3) metoda pendokumentasian spesifik yang sesuai notasi tekniknya." }
      ]
    }
  ],
  simulator: [
    {
      type: "exercise",
      label: "Permainan 1 • Peran Tim Pengembang",
      title: "Tugas Ini Milik Siapa?",
      headers: ["Tanggung Jawab", "Peran"],
      rows: [
        { cells: ["Memimpin proyek agar tujuan tercapai dan memastikan keseluruhan proses berjalan semestinya"], fields: [{ options: TIM, answer: "Project Manager" }], ok: "✓" },
        { cells: ["Melakukan penelitian, pengkoordinasian, dan memberi rekomendasi pemilihan perangkat lunak terbaik"], fields: [{ options: TIM, answer: "System Analyst" }], ok: "✓" },
        { cells: ["Ahli domain bisnis organisasi yang fokus meningkatkan kualitas layanan dan membantu integrasi solusi"], fields: [{ options: TIM, answer: "Business Analyst" }], ok: "✓" },
        { cells: ["Menulis kode program dengan bahasa pemrograman dan algoritma yang tepat"], fields: [{ options: TIM, answer: "Programmer" }], ok: "✓" },
        { cells: ["Mengawal proses implementasi perubahan SI dan umumnya berasal dari dalam organisasi"], fields: [{ options: TIM, answer: "Change Manager" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 2 • Pilih Metode Pengembangan",
      title: "Structured, RAD, atau Object-Oriented?",
      headers: ["Deskripsi / Contoh", "Metode"],
      rows: [
        { cells: ["Model linear di mana setiap tahapan memiliki input dan output yang jelas (contoh: SSADM)"], fields: [{ options: MET, answer: "Structured methods" }], ok: "✓" },
        { cells: ["Model iteratif dengan prototyping yang diperkenalkan Stapleton, 1997 (contoh: DSDM)"], fields: [{ options: MET, answer: "Rapid Application Development (RAD)" }], ok: "✓" },
        { cells: ["Memakai object modelling, dapat diterapkan secara linear maupun iteratif (contoh: UML)"], fields: [{ options: MET, answer: "Object-oriented methods" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 3 • Development Toolkit",
      title: "Methods, Technique, atau Tools?",
      headers: ["Pengertian", "Bagian Toolkit"],
      rows: [
        { cells: ["Kerangka kerja (framework) untuk membangun suatu sistem secara menyeluruh"], fields: [{ options: KIT, answer: "Methods (metoda)" }], ok: "✓" },
        { cells: ["Bagian dari metoda untuk melaksanakan bagian tertentu dari tahapan pengembangan"], fields: [{ options: KIT, answer: "Technique (teknik)" }], ok: "✓" },
        { cells: ["Perangkat bantu yang harus mendukung metoda dan teknik dalam proses pengembangan"], fields: [{ options: KIT, answer: "Tools (alat bantu)" }], ok: "✓" }
      ]
    }
  ],
  flashcards: [
    { tag: "Definisi", q: "Pengertian development process di modul?", a: "Ilmu dan seni untuk melakukan perancangan (designing) dan pembuatan sistem informasi secara ekonomis dan elegan." },
    { tag: "Socio-tech", q: "4 hal yang dikembangkan pada Socio-technical System?", a: "Information system (CBIS), Human activity system, Information technology system, dan System of use." },
    { tag: "SDLC", q: "Urutan 5 tahap SDLC menurut modul?", a: "Planning → Analysis → Design → Implementation → Use." },
    { tag: "Tim", q: "5 peran minimal dalam Development Team?", a: "Project Manager, Business Analyst, System Analyst, Programmer, dan Change Manager." },
    { tag: "Tim", q: "Beda Business Analyst dan System Analyst?", a: "Business Analyst: ahli domain bisnis, fokus kualitas layanan & integrasi. System Analyst: perencanaan, penelitian, koordinasi, rekomendasi pilihan software/sistem." },
    { tag: "Tim", q: "Tugas Change Manager?", a: "Berperan dalam implementasi SI; biasanya berasal dari dalam organisasi." },
    { tag: "Toolkit", q: "3 bagian Development Toolkit?", a: "Methods (kerangka kerja menyeluruh), Technique (bagian metoda untuk satu tahap), Tools (perangkat bantu pendukung metoda & teknik)." },
    { tag: "Metode", q: "Ciri Structured methods + contohnya?", a: "Linear model dengan input & output tiap tahap jelas; data & process modeling. Contoh: SSADM." },
    { tag: "Metode", q: "Ciri RAD methods + contohnya?", a: "Iterative model dengan prototyping (Stapleton, 1997). Contoh: DSDM (Dynamic Systems Development Method)." },
    { tag: "Metode", q: "Ciri Object-oriented methods + contohnya?", a: "Object modelling; bisa linear atau iterative. Contoh: OO modeling notation, UML." },
    { tag: "Metode", q: "3 komponen terintegrasi setiap development method?", a: "Model tahapan proses pengembangan, teknik di dalam tahapan, dan cara pendokumentasian spesifik sesuai notasinya." },
    { tag: "Teknik", q: "Developer-centric vs User-centric technique?", a: "Developer-centric: dokumentasi & komunikasi antar pengembang. User-centric: memahami work environment, elicitation & negotiation dengan user." }
  ],
  quiz: Q.map(([q, opts, ans, exp, optExp]) => ({ q, opts, ans, exp, optExp })),
  ringkasan: `*RANGKUMAN KILAT UAS — DASAR-DASAR SI P11 (BAB 10)*
📚 *Development Process dan Development Toolkits*

1️⃣ Development process: ilmu & seni merancang dan membuat SI secara ekonomis dan elegan. Socio-technical system: IS, Human activity system, IT system, System of use.
2️⃣ SDLC: Planning → Analysis → Design → Implementation → Use. Cara: Bespoke vs Package (tailored).
3️⃣ Tim (5 peran): Project Manager • Business Analyst • System Analyst • Programmer • Change Manager (dari internal).
4️⃣ Toolkit: Methods (framework) • Technique (bagian metoda) • Tools (perangkat pendukung).
5️⃣ 3 Metode: Structured (linear, SSADM) • RAD (iteratif + prototyping, Stapleton 1997, DSDM) • Object-oriented (linear/iteratif, UML).
6️⃣ Teknik: Developer-centric (antar pengembang) vs User-centric (lingkungan kerja, elicitation & negotiation).`
};
