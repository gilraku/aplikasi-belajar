// Diagram interaktif untuk Materi Lengkap Dasar-dasar SI P9–P15 (Menuju UAS)
const { box, arrow, path, poly, svg, text, diagram } = require("./svg.js");

const netScope = diagram({
  label: "Diagram Interaktif • Cakupan Jaringan",
  title: "LAN ⊂ MAN ⊂ WAN",
  maxw: 680,
  svg: svg(680, 320,
    box(15, 15, 650, 290, "", "violet", "wan", { fill: "#f5f3ff", sw: 2.5 }) +
    text(340, 38, "WAN (Wide Area Network) — antar negara • fiber optic", { size: 13, color: "#5b21b6" }) +
    box(65, 65, 550, 215, "", "sky", "man", { fill: "#f0f9ff", sw: 2.5 }) +
    text(340, 88, "MAN (Metropolitan Area Network) — antar kota • perlu operator", { size: 13, color: "#0369a1" }) +
    box(135, 118, 410, 138, "", "emerald", "lan", { fill: "#ecfdf5", sw: 2.5 }) +
    text(340, 142, "LAN (Local Area Network) — ruangan / gedung", { size: 13, color: "#047857" }) +
    box(170, 168, 100, 62, "Ruang A|PC + UTP", "white", null, { size: 12 }) +
    box(290, 168, 100, 62, "Hub /|Router", "amber", "dev", { size: 12 }) +
    box(410, 168, 100, 62, "Ruang B|PC + UTP", "white", null, { size: 12 }) +
    arrow(270, 199, 286, 199) + arrow(390, 199, 406, 199)
  ),
  parts: [
    { id: "lan", label: "LAN", title: "LAN (Local Area Network)", text: "Cakupan lokal (antar ruangan / antar gedung). Akses cepat, biaya pasang & rawat terjangkau, tetapi wilayahnya sempit." },
    { id: "dev", label: "Perangkat LAN", title: "Kabel UTP, Hub, dan Router", text: "Modul menyebut UTP (<em>Unshielded Twisted Pair</em>), hub, dan router untuk LAN. ➕ Secara teknis UTP adalah kabel, sedangkan hub & router adalah perangkat jaringan." },
    { id: "man", label: "MAN", title: "MAN (Metropolitan Area Network)", text: "Cakupan lebih luas (antar kota), membutuhkan operator, keamanan cukup baik, tetapi biaya operasi mahal dan perbaikannya rumit serta lama." },
    { id: "wan", label: "WAN", title: "WAN (Wide Area Network)", text: "Cakupan paling luas (antar negara), memakai teknologi canggih seperti kabel <em>fiber optic</em>. Memudahkan bisnis global, tetapi mahal dan lebih rentan pencurian data." }
  ]
});

const intranetExtranet = diagram({
  label: "Diagram Interaktif • Perbandingan Jaringan",
  title: "Intranet ⊂ Extranet ⊂ Internet",
  maxw: 680,
  svg: svg(680, 310,
    box(15, 15, 650, 280, "", "sky", "internet", { fill: "#f0f9ff", dash: "8 5" }) +
    text(340, 38, "INTERNET — jaringan publik global (semua orang)", { size: 13, color: "#0369a1" }) +
    box(70, 65, 540, 205, "", "amber", "extranet", { fill: "#fffbeb", sw: 2.5 }) +
    text(340, 88, "EXTRANET — mitra, pemasok, pelanggan via internet publik", { size: 13, color: "#92400e" }) +
    box(150, 118, 380, 125, "", "indigo", "intranet", { fill: "#eef2ff", sw: 2.5 }) +
    text(340, 144, "INTRANET — internal perusahaan (karyawan)", { size: 13, color: "#312e81" }) +
    box(190, 168, 130, 54, "Portal SDM &|SOP Internal", "white", null, { size: 12 }) +
    box(360, 168, 130, 54, "KMS &|Workgroup", "white", null, { size: 12 }) +
    box(25, 148, 100, 66, "Firewall +|VPN Tunnel", "rose", "sec", { size: 12 }) +
    arrow(125, 181, 146, 181, { color: "#e11d48" })
  ),
  parts: [
    { id: "intranet", label: "Intranet", title: "Intranet (Internal Corporate Network)", text: "Jaringan internal perusahaan yang memakai standar & fasilitas Internet/WWW agar karyawan mudah mengakses <em>corporate information</em> lewat browser." },
    { id: "extranet", label: "Extranet", title: "Extranet", text: "Intranet yang memanfaatkan fasilitas komunikasi publik / internet publik (misalnya untuk menghubungkan perusahaan dengan mitra, pemasok, atau cabang jarak jauh)." },
    { id: "sec", label: "Pengamanan", title: "VPN, Firewall, dan Encoding", text: "Extranet umumnya memakai <strong>VPN dengan tunneling</strong>, diperkuat <strong>firewall</strong> dan pengkodean (<em>encoded & decoded</em>) data saat pengiriman." },
    { id: "internet", label: "Internet", title: "Internet (Publik)", text: "Jaringan global terbuka yang dipakai siapa saja untuk komunikasi data, web, email, hingga layanan bisnis." }
  ]
});

const ecomFramework = diagram({
  label: "Diagram Interaktif • Gambar 9.1",
  title: "E-Commerce Framework (Atap, 5 Pilar, Infrastruktur)",
  minw: 560,
  svg: svg(760, 390,
    poly("380,12 735,88 25,88", "sky", "apps", "Electronic Commerce Applications|E-gov • E-learning • M-commerce • Auctions • Social Commerce • Online Banking", 380, 62, { size: 12 }) +
    box(30, 102, 130, 118, "1. People|Buyers, Sellers,|Intermediaries,|Management", "indigo", "p1", { size: 11 }) +
    box(172, 102, 130, 118, "2. Public Policy|Taxes, Legal,|Privacy,|Regulations", "violet", "p2", { size: 11 }) +
    box(314, 102, 132, 118, "3. Marketing &|Advertisement|Research, Promo,|Targeted Mktg", "amber", "p3", { size: 11 }) +
    box(458, 102, 130, 118, "4. Support|Services|Logistics, Pay,|Security", "emerald", "p4", { size: 11 }) +
    box(600, 102, 130, 118, "5. Business|Partnerships|Affiliate, JV,|E-marketplace", "rose", "p5", { size: 11 }) +
    box(30, 236, 700, 74, "5 Infrastruktur Pendukung|(1) Common Business Services • (2) Messaging & Info • (3) Multimedia & Publishing • (4) Network • (5) Interfacing", "sky", "infra", { size: 11 }) +
    box(30, 326, 700, 48, "MANAGEMENT (Pondasi Tata Kelola)", "slate", "mgmt", { fill: "#0f172a", color: "#ffffff", size: 13 })
  ),
  parts: [
    { id: "apps", label: "Aplikasi EC", title: "Atap: Electronic Commerce Applications", text: "Berbagai aplikasi e-commerce: direct marketing, online banking, e-government, e-purchasing, B2B exchanges, social commerce, e-learning, m-commerce, lelang (auctions), travel, dan layanan konsumen." },
    { id: "p1", label: "People", title: "Pilar 1: People (Manusia)", text: "Pembeli, penjual, perantara, staf layanan, tim SI, dan manajemen yang menjalankan aktivitas e-commerce." },
    { id: "p2", label: "Public Policy", title: "Pilar 2: Public Policy (Kebijakan Publik)", text: "Pajak, hukum, privasi, regulasi, kepatuhan, dan standar teknis." },
    { id: "p3", label: "Marketing", title: "Pilar 3: Marketing and Advertisement", text: "Riset pasar, promosi, konten web, dan pemasaran tertarget." },
    { id: "p4", label: "Support Services", title: "Pilar 4: Support Services (Layanan Pendukung)", text: "Pemenuhan pesanan, logistik/pengiriman, pembayaran elektronik, konten, dan pengembangan sistem keamanan." },
    { id: "p5", label: "Partnerships", title: "Pilar 5: Business Partnerships (Kerjasama Bisnis)", text: "Program afiliasi, joint venture, bursa dagang, e-marketplace, dan konsorsium." },
    { id: "infra", label: "Infrastruktur", title: "5 Infrastruktur E-Commerce", text: "Menopang lima pilar: (1) layanan bisnis umum (pembayaran, keamanan), (2) perpesanan & distribusi (EDI, email, HTTP), (3) multimedia & penerbitan (HTML, XML), (4) jaringan (internet, seluler, Wi-Fi), (5) antarmuka/interfacing (database, ERP)." },
    { id: "mgmt", label: "Management", title: "Pondasi: Management", text: "Pengelolaan seluruh aktivitas, unit organisasi, dan teknologi agar kerangka kerja berjalan selaras." }
  ]
});

const sdlcCycle = diagram({
  label: "Diagram Interaktif • Siklus Pengembangan SI",
  title: "SDLC (5 Tahap Modul) & Sistem Sosio-Teknis",
  minw: 560,
  svg: svg(760, 290,
    box(15, 25, 125, 72, "1. Planning|Conception|(Bab 11)", "sky", "s1", { size: 12 }) +
    box(165, 25, 125, 72, "2. Analysis|Requirements|(Bab 11)", "indigo", "s2", { size: 12 }) +
    box(315, 25, 125, 72, "3. Design|Blueprint|(Bab 12)", "violet", "s3", { size: 12 }) +
    box(465, 25, 130, 72, "4. Implementation|Build & Deploy|(Bab 12–13)", "amber", "s4", { size: 12 }) +
    box(620, 25, 125, 72, "5. Use|Maintenance|(Bab 13)", "emerald", "s5", { size: 12 }) +
    arrow(140, 61, 161, 61) + arrow(290, 61, 311, 61) + arrow(440, 61, 461, 61) + arrow(595, 61, 616, 61) +
    path("M682 97 L682 128 L77 128 L77 101", { color: "#64748b", dash: "6 4" }) +
    text(380, 146, "siklus berulang: hasil evaluasi pemakaian memicu perencanaan baru", { size: 11, weight: 600, color: "#64748b" }) +
    box(25, 175, 710, 95, "", "slate", "st", { fill: "#f8fafc", dash: "6 5" }) +
    text(380, 195, "SI Dilihat sebagai Socio-technical System (4 Hal yang Dikembangkan)", { size: 12, color: "#334155" }) +
    box(45, 212, 155, 44, "Information System", "indigo", "st", { size: 11 }) +
    box(215, 212, 165, 44, "Human Activity System", "rose", "st", { size: 11 }) +
    box(395, 212, 165, 44, "IT System", "sky", "st", { size: 11 }) +
    box(575, 212, 140, 44, "System of Use", "emerald", "st", { size: 11 })
  ),
  parts: [
    { id: "s1", label: "Planning", title: "1. Planning", text: "Menyusun Business Case, studi kelayakan, estimasi biaya/manfaat, dan rencana pengembangan." },
    { id: "s2", label: "Analysis", title: "2. Analysis", text: "Menggali kebutuhan pengguna (elicitation) dan menyusun spesifikasi kebutuhan." },
    { id: "s3", label: "Design", title: "3. Design", text: "Merancang blueprint sistem (logical, physical, dan human activity systems design)." },
    { id: "s4", label: "Implementation", title: "4. Implementation", text: "Membangun aplikasi, menguji, melatih pengguna, dan mengoperasikan sistem baru." },
    { id: "s5", label: "Use", title: "5. Use (Pemanfaatan & Pemeliharaan)", text: "Sistem digunakan dalam operasional harian dan dipelihara secara berkelanjutan." },
    { id: "st", label: "Socio-technical", title: "4 Hal pada Socio-technical System", text: "Pengembangan SI tidak hanya coding: harus mencakup Information System (CBIS), Human Activity System (aktivitas manusia), IT System (proses TI), dan System of Use (cara pemanfaatan)." }
  ]
});

const conceptionAnalysis = diagram({
  label: "Diagram Interaktif • Bab 11 (Gambar 11.1 & 11.2)",
  title: "Alur System Conception → System Analysis",
  minw: 560,
  svg: svg(760, 320,
    box(15, 20, 340, 280, "", "sky", null, { fill: "#f0f9ff", sw: 2 }) +
    text(185, 44, "FASE 1: SYSTEM CONCEPTION / PLANNING", { size: 12, color: "#0369a1" }) +
    box(35, 65, 300, 56, "Business Case|Cost & Benefit • Risk / Negative Outcome", "white", "bc", { size: 12 }) +
    box(35, 138, 142, 62, "Operational|Feasibility", "indigo", "feas", { size: 12 }) +
    box(193, 138, 142, 62, "Schedule|Feasibility", "indigo", "feas", { size: 12 }) +
    box(35, 215, 142, 62, "Technical|Feasibility", "indigo", "feas", { size: 12 }) +
    box(193, 215, 142, 62, "Economic|Feasibility", "indigo", "feas", { size: 12 }) +
    arrow(355, 160, 396, 160, { w: 3 }) +
    box(400, 20, 345, 280, "", "emerald", null, { fill: "#ecfdf5", sw: 2 }) +
    text(572, 44, "FASE 2: SYSTEM ANALYSIS", { size: 12, color: "#047857" }) +
    box(420, 65, 305, 58, "1. Requirements Elicitation|Gali masukan dari Clients, End-users, External", "amber", "elic", { size: 11 }) +
    arrow(572, 123, 572, 146) +
    box(420, 150, 305, 58, "2. Requirements Specification|Gambaran lengkap & dipresentasikan ke users", "violet", "spec", { size: 11 }) +
    box(420, 224, 145, 54, "Functional Req.|Fitur yang diharapkan", "white", "req", { size: 11 }) +
    box(580, 224, 145, 54, "Non-Functional|Batasan pengembangan", "white", "req", { size: 11 })
  ),
  parts: [
    { id: "bc", label: "Business Case", title: "Business Case", text: "Gambaran pemanfaatan SI dalam proses bisnis: memuat <strong>cost & benefit</strong> (tangible & intangible) serta perkiraan <strong>risiko</strong> termasuk dampak negatif." },
    { id: "feas", label: "4 Feasibility", title: "4 Feasibility Study (Gambar 11.1)", text: "Operational, Schedule, Technical, dan Economic feasibility. <strong>Business feasibility</strong> bukan bagian dari 4 jenis di modul!" },
    { id: "elic", label: "Elicitation", title: "Requirements Elicitation", text: "Menggali kebutuhan dari 3 kelompok stakeholder: <strong>Clients</strong> (objective), <strong>End-users</strong> (functionality & usability), dan <strong>External Parties</strong> (kualitas layanan)." },
    { id: "spec", label: "Specification", title: "Requirements Specification", text: "Dokumen gambaran lengkap kebutuhan users; kuncinya adalah kemampuan tim pengembang mempresentasikannya agar users memahami kebutuhannya dengan benar." },
    { id: "req", label: "2 Jenis Req.", title: "Functional vs Non-Functional", text: "<strong>Functional requirement</strong> = fitur yang diharapkan dari SI. <strong>Non-functional requirement</strong> = batasan/kendala (<em>constraints</em>) pengembangan sistem." }
  ]
});

const designProcess = diagram({
  label: "Diagram Interaktif • Gambar 12.1",
  title: "Proses Perancangan (System Design) ke System Construction",
  minw: 560,
  svg: svg(760, 340,
    box(15, 115, 115, 66, "System|Analysis", "slate", "sa", { size: 13 }) +
    box(165, 25, 430, 225, "", "indigo", null, { fill: "#f8fafc", dash: "7 5" }) +
    box(185, 45, 185, 76, "Information Systems|Design|(Logical + Physical)", "sky", "isd", { size: 12 }) +
    box(395, 45, 185, 76, "Human Activity|Systems Design|(Job, Team, Procedure)", "amber", "hasd", { size: 12 }) +
    arrow(370, 75, 391, 75) + arrow(395, 92, 374, 92) +
    box(235, 165, 290, 62, "Socio-Technical Systems Design|(Metoda ETHICS — Mumford, 1983)", "violet", "stsd", { size: 12 }) +
    path("M277 121 L277 144 L380 144 L380 161") + path("M487 121 L487 144 L380 144", { noArrow: true }) +
    box(630, 115, 115, 66, "Stakeholders", "rose", "stk", { size: 13 }) +
    arrow(130, 148, 161, 148) + arrow(630, 148, 599, 148) +
    box(260, 275, 240, 50, "System Construction|(Build • Test • Document)", "emerald", "sc", { size: 12 }) +
    arrow(380, 250, 380, 271)
  ),
  parts: [
    { id: "sa", label: "Input", title: "Masukan dari System Analysis", text: "Spesifikasi kebutuhan (requirements specification) menjadi bahan baku untuk merancang sistem." },
    { id: "isd", label: "IS Design", title: "Information Systems Design", text: "Terdiri dari <strong>Logical design</strong> (input, output, processing, data, communication, control & security) dan <strong>Physical design</strong> (hardware, software, communication, database, interface)." },
    { id: "hasd", label: "HAS Design", title: "Human Activity Systems Design", text: "Merancang sisi manusia: <strong>Job design</strong> (job satisfaction vs efficiency), <strong>Team/Group design</strong> (authority & control), dan <strong>Procedure design</strong> (pola kerja baru)." },
    { id: "stsd", label: "Socio-Technical", title: "Socio-Technical Systems Design (ETHICS)", text: "Metoda ETHICS (Mumford, 1983) menyatukan sistem sosial (<em>job satisfaction</em>) dan teknis (<em>work efficiency</em>) lewat 4 langkah." },
    { id: "stk", label: "Stakeholders", title: "Partisipasi Stakeholders", text: "Stakeholder dilibatkan dalam perancangan agar perubahan pola kerja bisa diterima dan meminimalkan ketidakpastian." },
    { id: "sc", label: "Construction", title: "System Construction", text: "Menjalankan 3 kegiatan utama berdasarkan blueprint: <strong>Building</strong>, <strong>Testing</strong> (unit → acceptance), dan <strong>Documenting</strong> (user manual & system documentation)." }
  ]
});

const implTypes = diagram({
  label: "Diagram Interaktif • Perbandingan 3 Tipe Implementasi",
  title: "Direct Conversion vs Parallel vs Hybrid",
  minw: 560,
  svg: svg(760, 310,
    text(85, 24, "Tipe", { size: 12, color: "#64748b" }) + text(440, 24, "Garis Waktu Transisi (Lama → Baru)", { size: 12, color: "#64748b" }) +
    // Direct
    box(15, 42, 165, 72, "Direct Conversion|Big-Bang / Confident", "rose", "direct", { size: 12 }) +
    box(200, 52, 240, 48, "Sistem Lama", "slate", "direct", { size: 12 }) +
    box(446, 52, 295, 48, "Sistem Baru (langsung penuh)", "rose", "direct", { size: 12 }) +
    `<line x1="443" y1="42" x2="443" y2="112" stroke="#e11d48" stroke-width="3" stroke-dasharray="4 3"/>` +
    // Parallel
    box(15, 130, 165, 76, "Parallel|The Cautious Approach", "sky", "parallel", { size: 12 }) +
    box(200, 136, 370, 30, "Sistem Lama (tetap jalan saat transisi)", "slate", "parallel", { size: 11 }) +
    box(340, 172, 401, 30, "Sistem Baru (jalan bersamaan dulu)", "sky", "parallel", { size: 11 }) +
    // Hybrid
    box(15, 222, 165, 76, "Hybrid|The Evolutionary Approach", "emerald", "hybrid", { size: 12 }) +
    box(200, 232, 135, 52, "Modul 1|Baru", "emerald", "hybrid", { size: 11 }) +
    box(345, 232, 135, 52, "Modul 2|Baru", "emerald", "hybrid", { size: 11 }) +
    box(490, 232, 135, 52, "Modul 3|Baru", "emerald", "hybrid", { size: 11 }) +
    box(635, 232, 106, 52, "Penuh", "indigo", "hybrid", { size: 11 }) +
    arrow(335, 258, 342, 258) + arrow(480, 258, 487, 258) + arrow(625, 258, 632, 258)
  ),
  parts: [
    { id: "direct", label: "Direct Conversion", title: "Direct Conversion (Big-Bang / Confident Approach)", text: "Sistem baru langsung menggantikan sistem lama secara menyeluruh <strong>tanpa masa transisi</strong>. Cepat dan hemat biaya operasional ganda, tetapi risikonya tinggi bila sistem baru bermasalah." },
    { id: "parallel", label: "Parallel", title: "Parallel Implementation (The Cautious Approach)", text: "Sistem baru dan sistem lama dijalankan <strong>bersamaan</strong>. Aman karena jika sistem baru bermasalah, operasional tetap berjalan lewat sistem lama." },
    { id: "hybrid", label: "Hybrid", title: "Hybrid Implementation (The Evolutionary Approach)", text: "Penggantian dilakukan <strong>bertahap</strong> per subsistem, per modul, atau per bagian. Mengurangi risiko sekaligus memberi waktu adaptasi bagi pengguna." }
  ]
});

const kmCycle = diagram({
  label: "Diagram Interaktif • Gambar 14.1",
  title: "Siklus Knowledge Management",
  maxw: 680,
  svg: svg(680, 390,
    box(260, 160, 160, 70, "Knowledge|Management", "indigo", "km", { fill: "#0f172a", color: "#ffffff", size: 14 }) +
    box(275, 16, 130, 50, "1. Create", "sky", "c1", { r: 24, size: 13 }) +
    box(470, 68, 135, 50, "2. Capture", "sky", "c2", { r: 24, size: 13 }) +
    box(520, 170, 135, 50, "3. Refine", "emerald", "c3", { r: 24, size: 13 }) +
    box(450, 286, 135, 50, "4. Store", "emerald", "c4", { r: 24, size: 13 }) +
    box(100, 286, 135, 50, "5. Manage", "amber", "c5", { r: 24, size: 13 }) +
    box(25, 170, 145, 50, "6. Disseminate", "violet", "c6", { r: 24, size: 13 }) +
    box(75, 68, 145, 50, "7. Assess,|Evaluate", "rose", "c7", { r: 24, size: 12 }) +
    path("M405 42 Q452 46 476 66") +
    path("M560 118 Q585 142 585 166") +
    path("M582 220 Q568 258 534 282") +
    path("M450 315 Q340 342 239 315") +
    path("M142 286 Q105 256 98 224") +
    path("M100 170 Q105 142 128 120") +
    path("M214 68 Q242 46 272 42")
  ),
  parts: [
    { id: "km", label: "Pusat KM", title: "Knowledge Management", text: "Menyediakan <em>the best knowledge</em> untuk <em>the right person</em> pada <em>the right time</em> dengan memanfaatkan <strong>people, process, & technology</strong>." },
    { id: "c1", label: "Create", title: "Create (Menciptakan)", text: "Pengetahuan baru lahir dari pengalaman kerja, riset, inovasi, dan pembelajaran organisasi." },
    { id: "c2", label: "Capture", title: "Capture (Menangkap)", text: "Menangkap pengetahuan (termasuk tacit knowledge lewat teknik elisitasi) agar tidak hilang saat karyawan keluar." },
    { id: "c3", label: "Refine", title: "Refine (Menyaring & Memperhalus)", text: "Mengolah, memvalidasi, dan menyusun pengetahuan dalam konteks yang jelas agar siap dipakai." },
    { id: "c4", label: "Store", title: "Store (Menyimpan)", text: "Menyimpan ke dalam <em>organisational memory</em> atau basis pengetahuan yang terstruktur." },
    { id: "c5", label: "Manage", title: "Manage (Mengelola)", text: "Memelihara, memperbarui, dan menjaga relevansi pengetahuan agar tidak usang." },
    { id: "c6", label: "Disseminate", title: "Disseminate (Menyebarkan)", text: "Mendistribusikan dan membagikan (<em>sharing</em>) pengetahuan kepada orang yang tepat saat dibutuhkan." },
    { id: "c7", label: "Assess & Evaluate", title: "Assess & Evaluate (Menilai)", text: "Mengevaluasi manfaat dan dampak pengetahuan untuk memicu penciptaan pengetahuan baru." }
  ]
});

const fiveDisciplines = diagram({
  label: "Diagram Interaktif • The Fifth Discipline (Peter Senge, 1990)",
  title: "Lima Disiplin Learning Organization",
  maxw: 660,
  svg: svg(660, 320,
    box(235, 115, 190, 88, "5. System Thinking|Seeing Wholes|(Disiplin Pengikat)", "indigo", "st", { fill: "#312e81", color: "#ffffff", size: 13 }) +
    box(20, 20, 195, 76, "1. Personal Mastery|Komitmen lifelong|learning individu", "emerald", "pm", { size: 12 }) +
    box(445, 20, 195, 76, "2. Mental Models|Norma & gambaran|pribadi pengarah aksi", "amber", "mm", { size: 12 }) +
    box(20, 224, 195, 76, "3. Shared Vision|Visi bersama masa|depan organisasi", "sky", "sv", { size: 12 }) +
    box(445, 224, 195, 76, "4. Team Learning|Diskusi, dialog, dan|selaras pola pikir", "violet", "tl", { size: 12 }) +
    arrow(215, 80, 240, 118) + arrow(445, 80, 420, 118) + arrow(215, 240, 240, 200) + arrow(445, 240, 420, 200)
  ),
  parts: [
    { id: "st", label: "System Thinking", title: "System Thinking (Disiplin ke-5)", text: "Kerangka berpikir untuk memahami <em>structures, patterns, and relationships</em> yang membentuk perilaku organisasi; melihat sesuatu secara menyeluruh (<em>seeing wholes</em>)." },
    { id: "pm", label: "Personal Mastery", title: "Personal Mastery", text: "<em>Organizations learn only through individuals who learn</em> — komitmen individu untuk belajar sepanjang hayat (<em>lifelong learning</em>)." },
    { id: "mm", label: "Mental Models", title: "Mental Models", text: "Menentukan bagaimana seseorang bertindak (<em>norms</em>); berupa <em>personal pictures</em> yang memengaruhi tindakan diri sendiri dan orang lain." },
    { id: "sv", label: "Shared Vision", title: "Shared Vision", text: "Visi bersama seluruh anggota organisasi untuk memelihara gambaran masa depan (<em>picture of a future</em>) dan membangun tujuan bersama (<em>overarching goals</em>)." },
    { id: "tl", label: "Team Learning", title: "Team Learning", text: "Tim sebagai unit belajar (<em>learning unit</em>); membangun kemampuan diskusi & dialog serta menyelaraskan pola pikir anggota dengan tim dan organisasi." }
  ]
});

module.exports = { netScope, intranetExtranet, ecomFramework, sdlcCycle, conceptionAnalysis, designProcess, implTypes, kmCycle, fiveDisciplines };
