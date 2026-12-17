// Dasar-dasar Sistem Informasi — Pertemuan 15: Knowledge Management & Learning Organization (sumber: modul BAB 14)
const BENTUK = ["Explicit Knowledge", "Tacit Knowledge"];
const CONT = ["Declarative (knowing what)", "Procedural (knowing how)", "Reasoning (knowing why)", "Linguistic (interpretation)"];
const DISC = ["System Thinking", "Personal Mastery", "Mental Models", "Shared Vision", "Team Learning"];

const Q = [
  ["Berikut ini adalah hal yang benar berkaitan dengan konsep explicit knowledge, KECUALI …", ["Knowledge yang siap diakses", "Objective", "Technical", "Irrational", "Formalized"], 3, "Ciri explicit knowledge: objective, technical, <strong>rational</strong> (bukan irrational!), formalized, documented, codified, simple, no need for interpretation, teachable. <em>(Latihan 2 modul no. 1)</em>", ["Benar tentang explicit.", "Benar tentang explicit.", "Benar tentang explicit.", "Benar, pengecualiannya (seharusnya rational).", "Benar tentang explicit."]],
  ["Berikut ini adalah hal yang benar berkaitan dengan konsep tacit knowledge, KECUALI …", ["Subjective", "Cognitive", "Experiential", "Takes short time to learn", "Expertise"], 3, "Ciri tacit knowledge: subjective, cognitive, experiential, <strong>takes long to learn</strong> (bukan short time!), expertise, high level skills. <em>(Latihan 2 modul no. 2)</em>", ["Benar tentang tacit.", "Benar tentang tacit.", "Benar tentang tacit.", "Benar, pengecualiannya (seharusnya takes long to learn).", "Benar tentang tacit."]],
  ["Kerangka berpikir (framework) untuk memahami structures, patterns, dan relationships yang membentuk organizational behavior disebut dengan …", ["Mental Models", "System thinking", "Shared vision", "Team learning", "Capacity building"], 1, "Disiplin melihat secara menyeluruh (seeing wholes) dari Peter Senge. <em>(Latihan 2 modul no. 3)</em>", ["Norma/personal pictures yang memengaruhi tindakan.", "Benar.", "Visi bersama masa depan.", "Tim sebagai unit belajar.", "Bukan bagian 5 disiplin."]],
  ["Knowledge dalam organisasi berdasarkan content-nya dibedakan menjadi empat. Di bawah ini adalah pembagian yang tepat, KECUALI …", ["Declarative knowledge", "Procedural knowledge", "Structural knowledge", "Reasoning knowledge", "Linguistic knowledge"], 2, "4 content knowledge: Declarative (what), Procedural (how), Reasoning (why), Linguistic (interpretation). <em>(Latihan 2 modul no. 4)</em>", ["Knowing what.", "Knowing how.", "Benar, tidak termasuk 4 pembagian content.", "Knowing why.", "Interpretation."]],
  ["Berikut ini adalah empat aspek (key process) yang ada pada knowledge management, KECUALI …", ["Create knowledge", "Capture & codify knowledge", "Distributed knowledge", "Sharing knowledge", "Justify knowledge"], 4, "4 aspek KM di modul: Create, Capture & codify, Distributed, dan Sharing knowledge. <em>(Latihan 2 modul no. 5)</em>", ["Aspek 1.", "Aspek 2.", "Aspek 3.", "Aspek 4.", "Benar, bukan bagian 4 aspek KM."]],
  ["Penyimpan pengetahuan organisasi mengenai proses bisnis dan lingkungannya yang menjadi critical resources bagi organisasi di pasar ekonomi disebut …", ["Organisational memory", "Personal mastery", "Mental models", "Explicit manual", "Data dictionary"], 0, "", ["Benar.", "Komitmen belajar individu.", "Norma/gambaran pribadi.", "Bukan istilah modul.", "Kamus elemen data (BAB 13)."]],
  ["Tacit knowledge (Informal Internal Knowledge) berada di dalam otak individu anggota organisasi, sulit diakses, dan hanya dapat diakses dengan …", ["Elicitation technique", "Direct conversion", "Firewall dan VPN", "Volume testing", "FTP"], 0, "", ["Benar.", "Tipe implementasi.", "Pengamanan jaringan.", "Pengujian kinerja.", "Transfer berkas."]],
  ["Berdasarkan susunannya, email correspondence termasuk contoh … sedangkan procedure, manuals, dan courses termasuk …", ["Unstructured knowledge; Structured knowledge", "Structured knowledge; Unstructured knowledge", "Explicit knowledge; Linguistic knowledge", "Declarative knowledge; Reasoning knowledge", "Tacit knowledge; Team learning"], 0, "", ["Benar.", "Terbalik.", "Keliru.", "Pembagian berdasarkan content.", "Keliru."]],
  ["Knowledge management ditujukan untuk menyediakan … bagi … pada … dengan memanfaatkan metodologi full lifecycle serta people, process, & technology.", ["The best knowledge; the right person; the right time", "The cheapest hardware; every customer; every year", "Raw data; all competitors; random time", "Tacit data; external vendor; installation time", "Software packages; operators; maintenance time"], 0, "", ["Benar.", "Keliru.", "Keliru.", "Keliru.", "Keliru."]],
  ["Perbedaan fokus antara E-Learning dan Knowledge Management (KM) menurut modul adalah …", ["E-learning meningkatkan pembelajaran individu; KM berfokus pada perbaikan kinerja individu, organisasi, atau tim", "E-learning hanya untuk perusahaan besar; KM hanya untuk sekolah", "KM tidak berpusat pada pengetahuan", "E-learning menggantikan seluruh peran KM", "KM hanya untuk menyimpan email"], 0, "", ["Benar.", "Keliru.", "Keduanya sama-sama berpusat pada pengetahuan.", "Keliru.", "Keliru."]],
  ["Definisi Learning Organization sebagai “organisasi yang terampil menciptakan, memperoleh, menafsirkan, mentransfer, dan mempertahankan pengetahuan, serta sengaja memodifikasi perilakunya” dikemukakan oleh …", ["David Garvin", "Peter Senge", "Peter Drucker", "Gary Ahlquist", "Mumford"], 0, "", ["Benar.", "Penggagas The Fifth Discipline.", "Menekankan kecepatan belajar sebagai keunggulan kompetitif berkelanjutan.", "Menekankan dunia yang kompleks, dinamis, dan kompetitif global.", "Pengembang metoda ETHICS (BAB 12)."]],
  ["Prinsip “Organizations learn only through individuals who learn” dan komitmen belajar sepanjang hayat (lifelong learning) adalah ciri disiplin …", ["Personal Mastery", "Mental Models", "Shared Vision", "Team Learning", "System Thinking"], 0, "", ["Benar.", "Norma/personal pictures.", "Visi bersama masa depan.", "Diskusi & dialog tim.", "Seeing wholes."]],
  ["Disiplin Learning Organization yang membentuk tim/grup sebagai unit belajar (learning unit) dengan membangun kemampuan diskusi dan dialog adalah …", ["Team Learning", "Shared Vision", "Mental Models", "Personal Mastery", "System Thinking"], 0, "", ["Benar.", "Visi bersama.", "Norma/personal pictures.", "Belajar sepanjang hayat individu.", "Kerangka berpikir menyeluruh."]],
  ["Dalam Gambar 14.1 Siklus Knowledge Management, tujuh tahapan yang mengelilingi pusat Knowledge Management adalah …", ["Create, Capture, Refine, Store, Manage, Disseminate, dan Assess/Evaluate", "Planning, Analysis, Design, Build, Test, Install, dan Use", "Input, Process, Output, Control, Feedback, Boundary, dan Storage", "LAN, MAN, WAN, Intranet, Extranet, Web, dan VPN", "B2B, B2C, C2C, C2B, B2E, B2B2C, dan G2C"], 0, "", ["Benar.", "Tahap SDLC.", "Karakteristik sistem.", "Jaringan.", "Klasifikasi e-commerce."]]
];

module.exports = {
  id: "p15",
  nomor: 15,
  judul: "Knowledge Management & Learning Organization",
  ujian: "UAS",
  hero: {
    badge: "Materi 15 • Dasar-dasar SI (BAB 14)",
    title: "Mengelola Pengetahuan dan Membangun Organisasi Pembelajar",
    text: "Pahami <strong>Explicit vs Tacit Knowledge</strong>, pembagian menurut <strong>content &amp; susunan</strong>, <strong>4 key process &amp; siklus KM</strong>, beda <strong>KM vs E-Learning</strong>, serta <strong>5 Disiplin Learning Organization (Peter Senge)</strong>."
  },
  cheatsheet: [
    {
      type: "table",
      label: "Interaktif 1 • Explicit vs Tacit Knowledge",
      title: "Dua Bentuk Organisational Knowledge",
      headers: ["Aspek", "Explicit Knowledge (Structured Internal)", "Tacit Knowledge (Informal Internal)"],
      rows: [
        ["Lokasi & akses", "Siap diakses karena telah <strong>didokumentasikan &amp; tersusun baik</strong>", "Di dalam <strong>otak individu</strong>; sulit diakses, hanya lewat <strong>elicitation technique</strong>"],
        ["Sifat", "Objective, technical, <strong>rational</strong>, formalized, documented, codified", "Subjective, cognitive, experiential, <strong>expertise</strong>, high level skills"],
        ["Belajar & transfer", "Simple, <em>no need for interpretation</em>, <strong>teachable</strong>", "<strong>Takes long to learn</strong>, sulit dituliskan"],
        ["Contoh", "SOP, manual, modul, prosedur tertulis", "Intuisi negosiasi senior, keahlian diagnosis ahli"]
      ],
      modes: [
        { label: "➕ Koreksi modul", target: "row", row: 0, title: "Salah salin di modul BAB 14", text: "Modul sempat salah salin kalimat “siap diakses, karena telah didokumentasikan” pada awal definisi Tacit Knowledge. Yang benar: Tacit berada di otak individu, <strong>sulit diakses</strong>, hanya lewat <em>elicitation technique</em>." },
        { label: "Jebakan soal", target: "row", row: 2, title: "Lawan kata di Latihan 2", text: "Explicit = <em>rational</em> (bukan <em>irrational</em>). Tacit = <em>takes long to learn</em> (bukan <em>takes short time to learn</em>)." }
      ]
    },
    {
      type: "row",
      cols: [1, 1],
      blocks: [
        {
          type: "callout",
          label: "Interaktif 2 • Berdasarkan Content (4)",
          tone: "info",
          heading: "What • How • Why • Interpretation",
          html: "<ol><li><strong>Declarative knowledge</strong> = <em>knowing what</em></li><li><strong>Procedural knowledge</strong> = <em>knowing how</em></li><li><strong>Reasoning knowledge</strong> = <em>knowing why</em></li><li><strong>Linguistic</strong> = <em>interpretation</em></li></ol><em>Pengecoh: Structural knowledge ✗</em>"
        },
        {
          type: "callout",
          label: "Interaktif 3 • Berdasarkan Susunan (2)",
          tone: "success",
          heading: "Structured vs Unstructured",
          html: "<ul><li><strong>Structured:</strong> <em>procedure, manuals, courses, etc.</em></li><li><strong>Unstructured:</strong> <em>email correspondence</em></li></ul>Knowledge yang kompleks &amp; sulit ditiru menghasilkan <strong>long-term &amp; sustainable competitive advantage</strong>."
        }
      ]
    },
    {
      type: "flow",
      label: "Interaktif 4 • Knowledge Management (KM)",
      title: "4 Key Process KM & Pilar People–Process–Technology",
      items: ["1. Create knowledge", "2. Capture & codify knowledge", "3. Distributed knowledge", "4. Sharing knowledge"],
      highlight: 3,
      note: "Tujuan KM: <strong>the best knowledge</strong> untuk <strong>the right person</strong> pada <strong>the right time</strong>. Prasyarat: <em>information management</em> yang efektif. Beda dengan <strong>E-learning</strong> (fokus pembelajaran individu): KM fokus perbaikan kinerja individu, tim, &amp; organisasi. (Pengecoh: <em>Justify knowledge</em> ✗)"
    },
    {
      type: "cards",
      label: "Interaktif 5 • 5 Disiplin Learning Organization (Peter Senge, 1990)",
      title: "The Fifth Discipline",
      cols: 2,
      items: [
        { badge: "System Thinking", tone: "indigo", title: "Seeing Wholes", text: "Kerangka berpikir memahami <em>structures, patterns, and relationships</em> yang membentuk <em>organizational behavior</em>." },
        { badge: "Personal Mastery", tone: "emerald", title: "Lifelong Learning", text: "<em>Organizations learn only through individuals who learn</em> — komitmen individu belajar sepanjang hayat." },
        { badge: "Mental Models", tone: "amber", title: "Norms & Personal Pictures", text: "Menentukan bagaimana seseorang bertindak (<em>norms</em>) dan memengaruhi tindakan orang lain." },
        { badge: "Shared Vision", tone: "sky", title: "Picture of a Future", text: "Visi bersama semua anggota organisasi; membantu membangun <em>overarching goals</em>." },
        { badge: "Team Learning", tone: "violet", title: "Learning Unit", text: "Tim sebagai unit belajar lewat diskusi &amp; dialog untuk menyelaraskan pola pikir dengan tim &amp; organisasi." }
      ]
    }
  ],
  simulator: [
    {
      type: "exercise",
      label: "Permainan 1 • Explicit atau Tacit?",
      title: "Kelompokkan Ciri & Contoh Knowledge",
      headers: ["Ciri / Contoh", "Bentuk Knowledge"],
      rows: [
        { cells: ["Objective, technical, rational, formalized, documented, codified, teachable"], fields: [{ options: BENTUK, answer: "Explicit Knowledge" }], ok: "✓" },
        { cells: ["Subjective, cognitive, experiential, takes long to learn, expertise"], fields: [{ options: BENTUK, answer: "Tacit Knowledge" }], ok: "✓" },
        { cells: ["Hanya bisa diakses dari otak individu menggunakan elicitation technique"], fields: [{ options: BENTUK, answer: "Tacit Knowledge" }], ok: "✓" },
        { cells: ["Buku SOP, panduan operasional, dan prosedur yang tersusun rapi"], fields: [{ options: BENTUK, answer: "Explicit Knowledge" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 2 • Knowledge Berdasarkan Content",
      title: "Declarative, Procedural, Reasoning, atau Linguistic?",
      headers: ["Makna / Contoh", "Kategori Content"],
      rows: [
        { cells: ["Knowing what — mengetahui apa saja komponen sistem informasi"], fields: [{ options: CONT, answer: "Declarative (knowing what)" }], ok: "✓" },
        { cells: ["Knowing how — mengetahui langkah-langkah menjalankan backup database"], fields: [{ options: CONT, answer: "Procedural (knowing how)" }], ok: "✓" },
        { cells: ["Knowing why — mengetahui mengapa perusahaan memilih implementasi paralel"], fields: [{ options: CONT, answer: "Reasoning (knowing why)" }], ok: "✓" },
        { cells: ["Interpretation — menafsirkan makna istilah dan bahasa dalam dokumen bisnis"], fields: [{ options: CONT, answer: "Linguistic (interpretation)" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 3 • 5 Disiplin Peter Senge",
      title: "Cocokkan Ciri dengan Disiplinnya",
      headers: ["Ciri / Deskripsi", "Disiplin"],
      rows: [
        { cells: ["Framework memahami structures, patterns, dan relationships (seeing wholes)"], fields: [{ options: DISC, answer: "System Thinking" }], ok: "✓" },
        { cells: ["Komitmen individu belajar sepanjang hayat (lifelong learning)"], fields: [{ options: DISC, answer: "Personal Mastery" }], ok: "✓" },
        { cells: ["Menentukan bagaimana seseorang bertindak (norms) lewat personal pictures"], fields: [{ options: DISC, answer: "Mental Models" }], ok: "✓" },
        { cells: ["Visi bersama memelihara gambaran masa depan (picture of a future) & overarching goals"], fields: [{ options: DISC, answer: "Shared Vision" }], ok: "✓" },
        { cells: ["Membentuk tim sebagai learning unit lewat kemampuan diskusi dan dialog"], fields: [{ options: DISC, answer: "Team Learning" }], ok: "✓" }
      ]
    }
  ],
  flashcards: [
    { tag: "Knowledge", q: "Mengapa knowledge menjadi keunggulan kompetitif?", a: "Kompleks dan sulit ditiru sehingga menghasilkan long-term & sustainable competitive advantage." },
    { tag: "Memori", q: "Apa itu organisational memory?", a: "Pengetahuan mengenai bisnis proses dan lingkungannya yang menjadi critical resources organisasi di pasar ekonomi." },
    { tag: "Bentuk", q: "Ciri Explicit Knowledge?", a: "Siap diakses, terdokumentasi, objective, technical, rational, formalized, documented, codified, simple, teachable." },
    { tag: "Bentuk", q: "Ciri Tacit Knowledge?", a: "Ada di otak individu, sulit diakses (butuh elicitation technique), subjective, cognitive, experiential, takes long to learn, expertise, high level skills." },
    { tag: "Content", q: "4 jenis knowledge berdasarkan content?", a: "Declarative (knowing what), Procedural (knowing how), Reasoning (knowing why), Linguistic (interpretation). (Structural ✗)" },
    { tag: "Susunan", q: "Knowledge berdasarkan susunannya?", a: "Structured (procedure, manuals, courses) dan Unstructured (email correspondence)." },
    { tag: "KM", q: "Tujuan utama Knowledge Management?", a: "Menyediakan the best knowledge untuk the right person pada the right time (full lifecycle + people, process, technology)." },
    { tag: "KM", q: "4 key process (aspek) Knowledge Management?", a: "Create knowledge, Capture & codify knowledge, Distributed knowledge, Sharing knowledge. (Justify ✗)" },
    { tag: "Siklus", q: "7 tahap Siklus KM (Gambar 14.1)?", a: "Create → Capture → Refine → Store → Manage → Disseminate → Assess, Evaluate." },
    { tag: "KM vs EL", q: "Beda Knowledge Management dan E-Learning?", a: "E-learning untuk meningkatkan pembelajaran individu; KM untuk perbaikan kinerja individu, organisasi, atau tim." },
    { tag: "LO", q: "Definisi Learning Organization menurut David Garvin?", a: "Organisasi yang terampil menciptakan, memperoleh, menafsirkan, mentransfer, mempertahankan pengetahuan, dan sengaja memodifikasi perilakunya." },
    { tag: "Senge", q: "5 disiplin Learning Organization (Peter Senge, 1990)?", a: "System Thinking, Personal Mastery, Mental Models, Shared Vision, Team Learning." }
  ],
  quiz: Q.map(([q, opts, ans, exp, optExp]) => ({ q, opts, ans, exp, optExp })),
  ringkasan: `*RANGKUMAN KILAT UAS — DASAR-DASAR SI P15 (BAB 14)*
📚 *Knowledge Management & Learning Organization*

1️⃣ Knowledge = sumber daya strategis (long-term & sustainable competitive advantage); butuh budaya sharing knowledge & organisational memory.
2️⃣ 2 Bentuk: Explicit (terdokumentasi, objective, rational, teachable) vs Tacit (otak individu, elicitation technique, subjective, takes long to learn, expertise).
3️⃣ Content (4): Declarative (what), Procedural (how), Reasoning (why), Linguistic (interpretation). Susunan (2): Structured (manuals) vs Unstructured (email).
4️⃣ KM: best knowledge → right person → right time (people, process, technology). 4 Aspek: Create, Capture & codify, Distributed, Sharing (Justify ✗). Siklus (7): Create → Capture → Refine → Store → Manage → Disseminate → Assess/Evaluate.
5️⃣ Learning Organization (Senge & Garvin): 5 Disiplin Peter Senge = System Thinking (seeing wholes) • Personal Mastery (lifelong learning) • Mental Models (norms) • Shared Vision • Team Learning (diskusi & dialog).`
};
