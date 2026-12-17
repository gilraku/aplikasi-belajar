// Dasar-dasar Sistem Informasi — Pertemuan 13: System Design dan System Construction (sumber: modul BAB 12)
const DES = ["Logical design", "Physical design", "Human Activity Systems Design"];
const TST = ["Unit Testing", "Module / System Testing", "Volume / Stress Testing", "Integration Testing", "Acceptance Testing"];
const BLD = ["Building The User Interface", "Building The Business Rules & Application Logic", "Building The Transaction Layer", "Building Using Package", "Building Using Software Component"];

const Q = [
  ["Berikut adalah tahapan yang benar terkait socio-technical design (ETHICS), KECUALI …", ["Development process and resource experience", "Diagnosis of technical and human need", "Set out a range of technical and social alternative", "Rank each technical and human alternative", "Develop detailed socio-technical design"], 0, "4 tahapan ETHICS (Mumford, 1983): Diagnosis → Set out alternatives → Rank alternatives → Develop detailed socio-technical design. <em>(Latihan 2 modul no. 1)</em>", ["Benar, tidak ada dalam 4 tahap ETHICS.", "Tahap 1.", "Tahap 2.", "Tahap 3.", "Tahap 4."]],
  ["Di bawah ini termasuk bagian dari logical design, KECUALI …", ["Input design, yaitu perancangan data yang dimasukkan", "Output design, yaitu perancangan bentuk/form keluaran", "Processing design, yaitu perancangan proses-proses dalam sistem", "Data processing, yaitu perancangan data structures", "Communication design, yaitu perancangan communication framework"], 3, "Nama yang benar adalah <strong>Data design</strong> (bukan Data processing!). <em>(Latihan 2 modul no. 2)</em>", ["Bagian logical design.", "Bagian logical design.", "Bagian logical design.", "Benar, nama keliru (seharusnya Data design).", "Bagian logical design."]],
  ["Berikut adalah termasuk dari bagian physical design yang benar, KECUALI …", ["Hardware design", "Software design", "Communication design", "Processing design", "Interface design"], 3, "Physical design (5): hardware, software, communication, database, interface. Processing design milik logical design. <em>(Latihan 2 modul no. 3)</em>", ["Bagian physical design.", "Bagian physical design.", "Bagian physical design.", "Benar, ini bagian logical design.", "Bagian physical design."]],
  ["Pengertian di bawah ini adalah benar, KECUALI …", ["Input design, yaitu perancangan data yang dimasukkan", "Output design, yaitu perancangan bentuk/form keluaran", "Processing design, yaitu perancangan proses-proses dalam sistem", "Data design, yaitu perancangan data processing", "Communication design, yaitu perancangan communication framework"], 3, "Data design adalah perancangan <strong>data structures</strong>, bukan data processing. <em>(Latihan 2 modul no. 4)</em>", ["Benar.", "Benar.", "Benar.", "Benar, pengecualiannya (seharusnya data structures).", "Benar."]],
  ["Yang termasuk bagian dari Building The Application di bawah ini adalah benar, KECUALI …", ["Building The User Interface", "Building The Business Rules & Application Logic", "Building The Transaction Layer", "Building Using Data Transaction Package", "Building Using Software Component"], 3, "Yang ada di modul adalah <strong>Building Using Package</strong> (bukan Data Transaction Package). <em>(Latihan 2 modul no. 5)</em>", ["Ada.", "Ada.", "Ada.", "Benar, istilah pengecoh.", "Ada."]],
  ["Keluaran utama dari tahap System Design berupa blueprint untuk pekerjaan konstruksi sistem disebut …", ["System specification", "Business case", "User manual", "Feasibility study", "Organisational memory"], 0, "", ["Benar.", "Keluaran System Conception.", "Dokumen konstruksi untuk pengguna.", "Kegiatan Conception.", "Konsep Knowledge Management."]],
  ["Metoda socio-technical design ETHICS yang dikembangkan Mumford (1983) memiliki dua tujuan utama, yaitu …", ["Improving job satisfaction (social system) dan Work efficiency (technical system)", "Menurunkan biaya hardware dan menaikkan harga jual", "Menghapus semua sistem lama dalam semalam dan memecat operator", "Mengganti DBMS dan memperluas jaringan WAN", "Menyusun iklan dan riset pasar"], 0, "ETHICS = Effective Technical and Human Implementation Computer System.", ["Benar.", "Bukan tujuan ETHICS.", "Keliru.", "Bukan.", "Bukan."]],
  ["Perancangan untuk menyeimbangkan job satisfaction dengan work efficiency, membentuk tim dengan kejelasan authority & control, serta pola kerja baru merupakan bagian dari …", ["Human Activity Systems Design", "Logical design", "Physical design", "Volume testing", "Data conversion"], 0, "Terdiri dari Job design, Team/Group design, dan Procedure design.", ["Benar.", "Input, output, processing, data, communication, control & security.", "Hardware, software, communication, database, interface.", "Pengujian kinerja.", "Kegiatan implementasi."]],
  ["Tiga cara membangun aplikasi sistem informasi pada tahap System Construction menurut modul adalah …", ["Build (buat sendiri), Bespoke (pemesanan/outsourcing), dan Package (beli paket jadi/tailored)", "LAN, MAN, dan WAN", "Direct, Parallel, dan Hybrid", "Create, Capture, dan Share", "Unit, Integration, dan Acceptance"], 0, "", ["Benar.", "Jenis jaringan.", "Tipe implementasi.", "Proses KM.", "Jenis testing."]],
  ["Kelemahan utama dari Package Development with Tailored menurut modul adalah …", ["Bersifat generik dan sering kali kurang sesuai dengan kebutuhan walaupun sudah disesuaikan", "Harus menginvestasikan semua resources pengembangan dari nol", "Tidak memiliki kompatibilitas dengan sistem pelanggan maupun pemasok", "Selalu lebih mahal daripada membuat sendiri dari awal", "Tidak bisa dipakai di bidang bisnis"], 0, "Investasi semua resources adalah kelemahan Bespoke Development.", ["Benar.", "Kelemahan Bespoke Development.", "Justru kompatibilitasnya tinggi.", "Justru menghindari biaya pengembangan tinggi.", "Keliru."]],
  ["Pengujian aplikasi menggunakan data yang besar dan data yang sebenarnya (performance test) disebut …", ["Volume Testing atau Stress Testing", "Unit Testing", "Integration Testing", "Acceptance Testing", "Module Testing"], 0, "", ["Benar.", "Uji modul individual.", "Uji setelah diintegrasikan.", "Uji kepuasan client/end-user.", "Uji seluruh aplikasi setelah unit testing."]],
  ["Pengujian penggunaan aplikasi oleh client atau end-users untuk melihat apakah mereka puas (satisfied with system) disebut …", ["Acceptance Testing", "Unit Testing", "Volume Testing", "Stress Testing", "Module Testing"], 0, "", ["Benar.", "Uji modul individual.", "Uji data besar.", "Uji kinerja/beban.", "Uji seluruh aplikasi oleh pengembang."]],
  ["Dokumen yang berisi penjelasan mengenai structure & behaviour of IT systems dan sangat diperlukan oleh tim pemelihara atau pengembang berikutnya adalah …", ["System Documentation", "User Documentation / User Manuals", "Business Case", "Feasibility Report", "Data Entry Form"], 0, "User Documentation adalah panduan bagi pengguna untuk memakai aplikasi.", ["Benar.", "Untuk users menggunakan aplikasi.", "Tahap conception.", "Tahap conception.", "Bagian UI."]],
  ["Tool utama yang disebut modul untuk Building The Transaction Layer dan Building The Data Management Layer adalah …", ["DBMS (Database Management System)", "Web Tools", "Firewall", "VPN", "Spreadsheet"], 0, "", ["Benar.", "Untuk Building The User Interface.", "Pengamanan jaringan.", "Pengamanan jaringan.", "Tidak disebut di modul."]]
];

module.exports = {
  id: "p13",
  nomor: 13,
  judul: "System Design dan System Construction",
  ujian: "UAS",
  hero: {
    badge: "Materi 13 • Dasar-dasar SI (BAB 12)",
    title: "Dari Blueprint ETHICS sampai Pembangunan, Testing, & Dokumentasi",
    text: "Pahami <strong>System Design &amp; metoda ETHICS</strong>, beda <strong>Logical, Physical, &amp; Human Activity Design</strong>, cara konstruksi (<strong>Build, Bespoke, Package</strong>), <strong>3 kegiatan utama System Construction</strong>, 5 jenis <strong>Testing</strong>, dan <strong>Tools</strong>-nya."
  },
  cheatsheet: [
    {
      type: "callout",
      label: "Interaktif 1 • System Design & ETHICS (Mumford, 1983)",
      tone: "info",
      heading: "Blueprint & 4 Tahap Socio-Technical Design",
      html: "<strong>System Design</strong> menghasilkan <strong>system specification</strong> (<em>blueprint</em>) untuk konstruksi. Awalnya TI sering <strong>menurunkan efektivitas kerja sementara</strong> karena perubahan pola kerja, lalu memperbaikinya.<br><strong>ETHICS</strong> (<em>Effective Technical and Human Implementation Computer System</em>) punya <strong>2 tujuan</strong>: <em>Improving job satisfaction</em> (sosial) &amp; <em>Work efficiency</em> (teknis).<br><strong>4 Tahap:</strong> (1) Diagnosis of technical and human need → (2) Set out a range of technical and social alternative → (3) Rank each technical and human alternative → (4) Develop detailed socio-technical design."
    },
    {
      type: "table",
      label: "Interaktif 2 • Komponen System Design",
      title: "Logical vs Physical vs Human Activity Systems Design",
      headers: ["Komponen", "Bagian-bagiannya", "Fokus Utama"],
      rows: [
        ["Logical design (6)", "Input, Output, <strong>Processing</strong>, <strong>Data</strong> (<em>data structures</em>), Communication (<em>framework</em>), Control &amp; security (<em>disaster &amp; security</em>)", "Apa yang dilakukan sistem secara konseptual"],
        ["Physical design (5)", "Hardware, Software, Communication (<em>hw &amp; sw</em>), Database, Interface", "Detail teknis perwujudan nyata sistem"],
        ["Human Activity Systems Design (3)", "<strong>Job design</strong> (satisfaction vs efficiency), <strong>Team/Group design</strong> (authority &amp; control), <strong>Procedure design</strong> (pola kerja)", "Menyelaraskan manusia dan pola kerja dengan SI"]
      ],
      modes: [
        { label: "Jebakan soal", target: "row", row: 0, title: "Awas tertukar!", text: "<strong>Data design</strong> = data structures (bukan Data processing!). <strong>Processing design</strong> ada di <strong>Logical</strong>, BUKAN Physical." }
      ]
    },
    {
      type: "choices",
      label: "Interaktif 3 • Cara Konstruksi: Bespoke vs Package",
      title: "Build • Bespoke • Package (Tailored)",
      style: "pills",
      options: [
        { label: "Bespoke Development", tone: "indigo", badge: "Pemesanan / Custom", title: "Cocok dengan Kebutuhan",
          text: "SI dibangun khusus sehingga <strong>match</strong> dengan kebutuhan organisasi dan bisa memakai komponen yang sudah ada.",
          note: "<strong>Kelemahan:</strong> harus menginvestasikan semua <em>resources</em> pengembangan sistem." },
        { label: "Package + Tailored", tone: "emerald", badge: "Beli Paket Jadi", title: "Cepat & Kompatibel",
          text: "Dibuat perusahaan terkenal pada domain bisnis sama, kompatibilitas tinggi dengan sistem <em>customer &amp; supplier</em>, menghindari biaya pengembangan tinggi.",
          note: "<strong>Kelemahan:</strong> bersifat generik dan sering kurang sesuai kebutuhan walau sudah disesuaikan." }
      ]
    },
    {
      type: "cards",
      label: "Interaktif 4 • 3 Kegiatan Utama System Construction",
      title: "Build → Test → Document (+ Tools)",
      cols: 3,
      items: [
        { badge: "1. Building (5)", tone: "sky", title: "Pembuatan Aplikasi", text: "User Interface (form, menu, report) • Business Rules &amp; Logic (algoritma) • Transaction Layer (update) • Using Package • Using Software Component." },
        { badge: "2. Testing (5)", tone: "amber", title: "Testing Aplikasi", text: "Unit Testing → Module/System Testing → Volume/Stress Testing (data besar) → Integration Testing → Acceptance Testing (client/end-user)." },
        { badge: "3. Documenting (2)", tone: "violet", title: "Dokumentasi & Tools", text: "<strong>User Manuals</strong> (untuk users) &amp; <strong>System Documentation</strong> (structure &amp; behaviour untuk tim pemelihara). Tools: Web tools, bahasa pemrograman, IDE, <strong>DBMS</strong>." }
      ]
    }
  ],
  simulator: [
    {
      type: "exercise",
      label: "Permainan 1 • Komponen System Design",
      title: "Logical, Physical, atau Human Activity Design?",
      headers: ["Aktivitas Perancangan", "Komponen"],
      rows: [
        { cells: ["Data design (perancangan data structures) dan Processing design"], fields: [{ options: DES, answer: "Logical design" }], ok: "✓" },
        { cells: ["Control & security design (disaster and security management)"], fields: [{ options: DES, answer: "Logical design" }], ok: "✓" },
        { cells: ["Hardware design, Software design, Database design, dan Interface design"], fields: [{ options: DES, answer: "Physical design" }], ok: "✓" },
        { cells: ["Job design (seimbangkan job satisfaction & work efficiency) dan Procedure design"], fields: [{ options: DES, answer: "Human Activity Systems Design" }], ok: "✓" },
        { cells: ["Team/Group design untuk kejelasan authority and control"], fields: [{ options: DES, answer: "Human Activity Systems Design" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 2 • Jenis Testing Aplikasi",
      title: "Ini Jenis Pengujian yang Mana?",
      headers: ["Skenario Pengujian", "Jenis Testing"],
      rows: [
        { cells: ["Menguji masing-masing program atau modul perangkat lunak secara individual"], fields: [{ options: TST, answer: "Unit Testing" }], ok: "✓" },
        { cells: ["Menguji keseluruhan aplikasi setelah unit testing selesai"], fields: [{ options: TST, answer: "Module / System Testing" }], ok: "✓" },
        { cells: ["Menguji kinerja aplikasi dengan data bervolume besar dan data sebenarnya"], fields: [{ options: TST, answer: "Volume / Stress Testing" }], ok: "✓ Performance test." },
        { cells: ["Menguji keseluruhan sistem setelah berbagai aplikasi diintegrasikan"], fields: [{ options: TST, answer: "Integration Testing" }], ok: "✓" },
        { cells: ["Pengujian oleh client/end-users untuk memastikan mereka puas dengan sistem"], fields: [{ options: TST, answer: "Acceptance Testing" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 3 • Building The Application",
      title: "Sub-kegiatan Pembuatan Aplikasi",
      headers: ["Pekerjaan", "Sub-kegiatan"],
      rows: [
        { cells: ["Membuat data entry form, menus, dan reports"], fields: [{ options: BLD, answer: "Building The User Interface" }], ok: "✓" },
        { cells: ["Membuat program, routine, function, atau object berisi aturan/algoritma proses"], fields: [{ options: BLD, answer: "Building The Business Rules & Application Logic" }], ok: "✓" },
        { cells: ["Membuat update functions (didukung tool DBMS)"], fields: [{ options: BLD, answer: "Building The Transaction Layer" }], ok: "✓" },
        { cells: ["Melakukan package selection dan package tailoring"], fields: [{ options: BLD, answer: "Building Using Package" }], ok: "✓" },
        { cells: ["Mempergunakan pre-built software component dalam pembuatan aplikasi"], fields: [{ options: BLD, answer: "Building Using Software Component" }], ok: "✓" }
      ]
    }
  ],
  flashcards: [
    { tag: "Design", q: "Keluaran System Design dan dampaknya pada awal implementasi?", a: "Menghasilkan system specification (blueprint). Awalnya meningkatkan uncertainty dan menurunkan efektivitas kerja sementara sebelum pola kerja membaik." },
    { tag: "ETHICS", q: "2 tujuan dan 4 tahapan metoda ETHICS (Mumford, 1983)?", a: "Tujuan: Improving job satisfaction (sosial) & Work efficiency (teknis). Tahap: Diagnosis need → Set out alternatives → Rank alternatives → Develop detailed socio-technical design." },
    { tag: "Logical", q: "6 bagian Logical design?", a: "Input, Output, Processing, Data (data structures), Communication (framework), Control & security (disaster & security management)." },
    { tag: "Physical", q: "5 bagian Physical design?", a: "Hardware, Software, Communication (hw & sw), Database, Interface design. (Processing design BUKAN physical!)" },
    { tag: "HAS", q: "3 bagian Human Activity Systems Design?", a: "Job design (satisfaction vs efficiency), Team/Group design (authority & control), Procedure design (pattern of work)." },
    { tag: "Konstruksi", q: "3 cara membangun aplikasi di System Construction?", a: "Build (buat sendiri), Bespoke (pemesanan/outsourcing), Package (beli paket jadi lalu tailored)." },
    { tag: "Konstruksi", q: "Kelebihan & kelemahan Bespoke vs Package?", a: "Bespoke: match kebutuhan, tapi butuh investasi semua resources. Package: kompatibel & hemat biaya bangun, tapi generik/kurang sesuai walau tailored." },
    { tag: "Building", q: "5 sub-kegiatan Building The Application?", a: "User Interface, Business Rules & Application Logic, Transaction Layer, Building Using Package, Building Using Software Component." },
    { tag: "Testing", q: "5 jenis Testing Aplikasi?", a: "Unit Testing, Module/System Testing, Volume/Stress Testing (performance test), Integration Testing, Acceptance Testing." },
    { tag: "Dokumen", q: "2 dokumen minimal pada Documenting The Application?", a: "User Documentation/User Manuals (untuk users) dan System Documentation (structure & behaviour IT systems untuk tim pemelihara)." },
    { tag: "Tools", q: "Tools pada System Construction?", a: "UI: Web tools, bahasa pemrograman, IDE. Logic: bahasa pemrograman, IDE. Transaction & Data Management Layer: DBMS." },
    { tag: "Jebakan", q: "Data design merancang apa?", a: "Data structures (bukan data processing!)." }
  ],
  quiz: Q.map(([q, opts, ans, exp, optExp]) => ({ q, opts, ans, exp, optExp })),
  ringkasan: `*RANGKUMAN KILAT UAS — DASAR-DASAR SI P13 (BAB 12)*
📚 *System Design dan System Construction*

1️⃣ System Design menghasilkan system specification (blueprint). Metoda socio-technical ETHICS (Mumford, 1983): tujuan job satisfaction + work efficiency; 4 tahap (Diagnosis → Set out alternatives → Rank → Develop detailed design).
2️⃣ Komponen Design:
   • Logical (6): Input, Output, Processing, Data (data structures!), Communication (framework), Control & security.
   • Physical (5): Hardware, Software, Communication (hw/sw), Database, Interface. (Processing ✗)
   • Human Activity (3): Job design, Team/Group design, Procedure design.
3️⃣ Construction: Build / Bespoke (match, investasi penuh) / Package+Tailored (hemat & kompatibel, tapi generik).
4️⃣ 3 Kegiatan Construction: Building (UI, Business Rules/Logic, Transaction Layer, Package, Software Component) • Testing (Unit, Module/System, Volume/Stress, Integration, Acceptance) • Documenting (User Manuals & System Documentation).
5️⃣ Tools: Web tools, bahasa pemrograman, IDE, dan DBMS (Transaction & Data Management Layer).`
};
