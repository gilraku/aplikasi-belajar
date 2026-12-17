// Dasar-dasar Sistem Informasi — Pertemuan 14: System Implementation dan System Maintenance (sumber: modul BAB 13)
const IMPL = ["Direct Conversion", "Parallel Implementation", "Hybrid Implementation"];
const MNT = ["Perfective maintenance", "Adaptive maintenance", "Corrective maintenance", "Preventative maintenance"];
const STR = ["Maintenance Team", "Flexibility Analysis", "Configuration Management", "Rejuvenation of Ageing System"];

const Q = [
  ["Penggantian sistem dilakukan secara bertahap, per subsistem atau per modul atau per bagian (The Evolutionary Approach), sering disebut dengan …", ["Parallel Implementation", "Hybrid Implementation", "Technical Implementation", "Formalized Implementation", "Objective Implementation"], 1, "<em>(Latihan 2 modul no. 1)</em>", ["Sistem baru & lama berjalan bersamaan.", "Benar.", "Sisi teknis implementasi.", "Istilah pengecoh.", "Istilah pengecoh."]],
  ["Berikut ini adalah hal yang benar berkaitan dengan beberapa hal teknis (technical system implementation) yang perlu diketahui terkait implementasi SI, KECUALI …", ["Software acquisition", "Hardware acquisition", "Data preparation & conversion", "Building session", "Testing, Introduction / delivery"], 3, "6 hal teknis: Software acquisition, Hardware acquisition, Data preparation & conversion, Installation, Testing, Introduction/delivery. <em>(Latihan 2 modul no. 2)</em>", ["Ada.", "Ada.", "Ada.", "Benar, tidak ada di modul.", "Ada."]],
  ["Berikut ini adalah beberapa alasan untuk mengubah atau memperbaiki sistem informasi, KECUALI karena adanya …", ["Bugs in systems", "Changes in processes", "New request from organisational stakeholders", "Technical problems with hardware and software", "Changes in the system building"], 4, "Alasan ke-5 di modul adalah <strong>Changes in the environment</strong> (mis. regulasi pemerintah baru). <em>(Latihan 2 modul no. 3)</em>", ["Ada.", "Ada.", "Ada.", "Ada.", "Benar, pengecoh (seharusnya Changes in the environment)."]],
  ["Berikut ini termasuk dari beberapa tipe maintenance activity, KECUALI …", ["Procedural maintenance", "Perfective maintenance", "Adaptive maintenance", "Corrective maintenance", "Preventative maintenance"], 0, "4 tipe maintenance: Perfective, Adaptive, Corrective, Preventative (P-A-C-P). <em>(Latihan 2 modul no. 4)</em>", ["Benar, tidak termasuk 4 tipe.", "Perbaikan agar lebih baik.", "Menyesuaikan dengan lingkungan.", "Perbaikan error/bugs.", "Agar lebih mudah dipelihara."]],
  ["Tiga kegiatan yang benar dilaksanakan pada social system implementation adalah …", ["User group formation – User dan operator training – User acceptance", "User group foundation – User dan operator training – User acceptance", "User group foundation – User dan operator processing – User acceptance", "User group foundation – User dan operator processing – User technology acceptance", "User group foundation – User dan operator formation – User technology acceptance"], 0, "<em>(Latihan 2 modul no. 5)</em>", ["Benar, persis sesuai modul.", "Keliru kata foundation.", "Keliru foundation & processing.", "Keliru.", "Keliru."]],
  ["Tipe implementasi di mana sistem baru langsung menggantikan sistem lama secara menyeluruh tanpa transition period (Big-Bang / The Confident Approach) adalah …", ["Direct Conversion", "Parallel Implementation", "Hybrid Implementation", "Social Implementation", "Adaptive Conversion"], 0, "", ["Benar.", "Bersamaan dengan sistem lama.", "Bertahap per modul.", "Sisi sosial implementasi.", "Istilah pengecoh."]],
  ["Tipe implementasi di mana sistem baru dipakai bersamaan dengan sistem lama sehingga operasional tidak terganggu bila sistem baru bermasalah (The Cautious Approach) adalah …", ["Parallel Implementation", "Direct Conversion", "Hybrid Implementation", "Big-Bang Implementation", "Evolutionary Conversion"], 0, "", ["Benar.", "Langsung tanpa masa transisi.", "Bertahap per modul.", "Nama lain Direct Conversion.", "Nama lain Hybrid Implementation."]],
  ["Pada tahap Data preparation & conversion, hal khusus yang perlu dibuatkan untuk “Green field” Systems adalah …", ["Kamus elemen data sebagai referensi cara memasukkan data ke dalam sistem", "Tools transfer data dari sistem lama yang sangat kompleks", "Penghapusan seluruh database lama", "Pembelian mainframe baru", "Pembentukan tim iklan"], 0, "Green field systems adalah sistem baru yang tidak menggantikan SI lama.", ["Benar.", "Itu bila menggantikan SI lama.", "Keliru.", "Bukan.", "Bukan."]],
  ["Pengujian paling akhir dalam pembangunan Sistem Informasi yang menandai berakhirnya proses pembangunan SI adalah …", ["Acceptance test", "Unit test", "Volume test", "Stress test", "Feasibility test"], 0, "", ["Benar.", "Uji modul awal.", "Uji beban data besar.", "Uji kinerja.", "Tahap conception."]],
  ["Pelatihan pada Social System Implementation (User & operator training) dianggap selesai menurut modul apabila …", ["Knowledge mengenai semua hal terkait SI telah ditransfer ke user dan ada beberapa user yang menjadi expert", "Software sudah selesai diinstal di server", "Semua hardware sudah dibeli", "Tim pemelihara sudah dibubarkan", "Semua dokumen lama dibakar"], 0, "", ["Benar.", "Itu instalasi teknis.", "Hardware acquisition.", "Maintenance justru berkelanjutan.", "Keliru."]],
  ["Perbaikan sistem agar menjadi lebih baik, baik dari sisi tampilan maupun kinerja, termasuk tipe …", ["Perfective maintenance", "Adaptive maintenance", "Corrective maintenance", "Preventative maintenance", "Technical maintenance"], 0, "", ["Benar.", "Mendekatkan SI dengan lingkungan.", "Memperbaiki error/bugs.", "Agar lebih mudah dipelihara.", "Bukan 4 tipe modul."]],
  ["Perbaikan sistem dengan tujuan agar sistem lebih mudah dipelihara (seperti melengkapi dokumen dan mengurangi ketergantungan pada IT system) termasuk tipe …", ["Preventative maintenance", "Corrective maintenance", "Adaptive maintenance", "Perfective maintenance", "Direct maintenance"], 0, "", ["Benar.", "Karena error/bugs.", "Menyesuaikan lingkungan.", "Memperbaiki tampilan/kinerja.", "Bukan 4 tipe modul."]],
  ["Menurut penelitian Swanson (1992) di modul, biaya maintenance untuk IT system kuno bisa mencapai … dan rata-rata programmer menghabiskan … waktunya untuk memelihara sistem yang ada.", ["5 kali lebih besar dari biaya pembangunan; lebih dari 50% waktunya", "Setengah biaya pembangunan; kurang dari 10% waktunya", "Sama dengan biaya pembangunan; tepat 20% waktunya", "10 kali lebih kecil; tidak perlu waktu khusus", "2 kali lebih besar; 15% waktunya"], 0, "", ["Benar.", "Keliru.", "Keliru.", "Keliru.", "Keliru."]],
  ["Strategi pemeliharaan yang mendokumentasikan setiap perubahan konfigurasi IT system dengan baik agar efektif disebut …", ["Configuration Management", "Maintenance Team", "Flexibility Analysis", "Rejuvenation of Ageing System", "Direct Conversion"], 0, "", ["Benar.", "Tim khusus pemeliharaan.", "Sistem dirancang mampu memelihara diri (Fitzgerald, 2000).", "Rencana upgrade sistem menua.", "Tipe implementasi."]]
];

module.exports = {
  id: "p14",
  nomor: 14,
  judul: "System Implementation dan System Maintenance",
  ujian: "UAS",
  hero: {
    badge: "Materi 14 • Dasar-dasar SI (BAB 13)",
    title: "Mengoperasikan Sistem Baru dan Merawatnya Berkelanjutan",
    text: "Pahami <strong>3 tipe System Implementation</strong>, beda <strong>Technical (6) vs Social (3) Implementation</strong>, <strong>5 alasan</strong> &amp; <strong>4 tipe Maintenance Activity</strong>, fakta <strong>Swanson (1992)</strong>, dan <strong>4 strategi Maintenance</strong>."
  },
  cheatsheet: [
    {
      type: "table",
      label: "Interaktif 1 • 3 Tipe System Implementation",
      title: "Direct Conversion vs Parallel vs Hybrid",
      headers: ["Tipe", "Julukan di Modul", "Cara Kerja"],
      rows: [
        ["Direct Conversion", "Big-Bang / The Confident Approach", "Sistem baru langsung menggantikan sistem lama secara menyeluruh tanpa <em>transition period</em>"],
        ["Parallel Implementation", "The Cautious Approach", "Sistem baru &amp; lama dipakai bersamaan; bila sistem baru bermasalah, operasional aman karena sistem lama masih jalan"],
        ["Hybrid Implementation", "The Evolutionary Approach", "Penggantian dilakukan bertahap per subsistem, per modul, atau per bagian"]
      ],
      modes: [
        { label: "Hafal julukannya", target: "none", title: "Sering keluar di soal", text: "Confident / Big-Bang = <strong>Direct</strong> • Cautious = <strong>Parallel</strong> • Evolutionary = <strong>Hybrid</strong>." }
      ]
    },
    {
      type: "row",
      cols: [1, 1],
      blocks: [
        {
          type: "callout",
          label: "Interaktif 2 • Technical Implementation (6)",
          tone: "info",
          heading: "Sisi Teknis Implementasi",
          html: "<ol><li><strong>Software acquisition</strong> (system sw, DBMS, package)</li><li><strong>Hardware acquisition</strong> (komputer, peripheral, jaringan)</li><li><strong>Data preparation &amp; conversion</strong> (tools transfer data; untuk <em>Green field Systems</em> buat <strong>kamus elemen data</strong>)</li><li><strong>Installation</strong> (pasang hw/sw &amp; pindah data)</li><li><strong>Testing</strong> (<strong>Acceptance test</strong> = uji terakhir, tanda akhir pembangunan SI)</li><li><strong>Introduction / delivery</strong> (operasional organisasi)</li></ol>"
        },
        {
          type: "callout",
          label: "Interaktif 3 • Social Implementation (3)",
          tone: "success",
          heading: "Sisi Sosial Implementasi",
          html: "<ol><li><strong>User group formation</strong>: pembentukan kelompok pengguna SI.</li><li><strong>User &amp; operator training</strong>: pelatihan software &amp; SOP baru; selesai bila <em>knowledge</em> sudah ditransfer dan ada user menjadi <em>expert</em>.</li><li><strong>User acceptance</strong>: mengusahakan users beradaptasi &amp; menerima SI baru (bagian acceptance test).</li></ol>"
        }
      ]
    },
    {
      type: "table",
      label: "Interaktif 4 • 4 Tipe Maintenance Activity (P-A-C-P)",
      title: "Kenapa & Bagaimana SI Dipelihara?",
      headers: ["Tipe Maintenance", "Tujuan Perbaikan", "Contoh"],
      rows: [
        ["Perfective maintenance", "Agar sistem menjadi <strong>lebih baik</strong> (tampilan maupun kinerja)", "Optimasi kecepatan &amp; pembaruan antarmuka"],
        ["Adaptive maintenance", "Mendekatkan SI dengan <strong>lingkungannya</strong> (<em>human activity systems</em>)", "Penyesuaian regulasi pemerintah / proses bisnis baru"],
        ["Corrective maintenance", "Memperbaiki karena ada <strong>error / bugs</strong>", "Menambal bug perhitungan tagihan"],
        ["Preventative maintenance", "Agar sistem <strong>lebih mudah dipelihara</strong> di masa depan", "Melengkapi dokumentasi, mengurangi ketergantungan IT (lebih fleksibel)"]
      ],
      modes: [
        { label: "5 Alasan Maintenance", target: "none", title: "Penyebab SI diubah/diperbaiki", text: "(1) Bugs in systems, (2) Changes in processes, (3) New request from organisational stakeholders, (4) Technical problems with hardware &amp; software (perlu upgrade), (5) Changes in the environment (mis. government regulations)." },
        { label: "Pengecoh", target: "none", title: "Bukan tipe maintenance", text: "<strong>Procedural maintenance</strong> ✗ bukan termasuk 4 tipe maintenance!" }
      ]
    },
    {
      type: "cards",
      label: "Interaktif 5 • Fakta Swanson (1992) & 4 Strategi Maintenance",
      title: "Biaya 5× Pembangunan & >50% Waktu Programmer",
      cols: 2,
      items: [
        { badge: "Strategi 1", tone: "indigo", title: "Maintenance Team", text: "Tim spesial yang bertanggung jawab melakukan <em>modifying, fixing, dan updating</em> IT Systems." },
        { badge: "Strategi 2", tone: "sky", title: "Flexibility Analysis (Fitzgerald, 2000)", text: "Sistem dirancang mampu memelihara diri sendiri dan mengantisipasi perubahan masa depan." },
        { badge: "Strategi 3", tone: "emerald", title: "Configuration Management", text: "Setiap perubahan konfigurasi IT system didokumentasikan dengan baik." },
        { badge: "Strategi 4", tone: "amber", title: "Rejuvenation of Ageing System", text: "Rencana <em>upgrade of ageing systems</em> sebagai bagian dari <em>IT Strategy</em>." }
      ]
    }
  ],
  simulator: [
    {
      type: "exercise",
      label: "Permainan 1 • Tipe System Implementation",
      title: "Direct, Parallel, atau Hybrid?",
      headers: ["Strategi Peluncuran", "Tipe Implementasi"],
      rows: [
        { cells: ["Langsung mematikan sistem lama dan memakai sistem baru menyeluruh tanpa masa transisi (Big-Bang)"], fields: [{ options: IMPL, answer: "Direct Conversion" }], ok: "✓ The Confident Approach." },
        { cells: ["Menjalankan sistem lama dan baru bersamaan agar operasional tidak terganggu bila ada gangguan"], fields: [{ options: IMPL, answer: "Parallel Implementation" }], ok: "✓ The Cautious Approach." },
        { cells: ["Mengganti sistem secara bertahap mulai dari modul keuangan, lalu modul gudang, lalu SDM"], fields: [{ options: IMPL, answer: "Hybrid Implementation" }], ok: "✓ The Evolutionary Approach." }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 2 • Klasifikasi Maintenance Activity",
      title: "Perfective, Adaptive, Corrective, atau Preventative?",
      headers: ["Kasus Pemeliharaan", "Tipe Maintenance"],
      rows: [
        { cells: ["Memperbaiki bug yang membuat tombol simpan data error saat ditekan"], fields: [{ options: MNT, answer: "Corrective maintenance" }], ok: "✓ Error/bugs." },
        { cells: ["Mengubah tarif dan format pelaporan sistem karena peraturan pemerintah baru terbit"], fields: [{ options: MNT, answer: "Adaptive maintenance" }], ok: "✓ Menyesuaikan lingkungan." },
        { cells: ["Meningkatkan kecepatan loading dan memperbarui tampilan agar lebih nyaman dipakai"], fields: [{ options: MNT, answer: "Perfective maintenance" }], ok: "✓ Tampilan & kinerja lebih baik." },
        { cells: ["Melengkapi dokumentasi teknis dan membuat sistem lebih fleksibel agar mudah dirawat kelak"], fields: [{ options: MNT, answer: "Preventative maintenance" }], ok: "✓ Mudah dipelihara." }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 3 • Strategi System Maintenance",
      title: "Cocokkan Kebijakan dengan Strateginya",
      headers: ["Langkah Organisasi", "Strategi"],
      rows: [
        { cells: ["Membentuk tim khusus yang fokus melakukan modifying, fixing, dan updating IT systems"], fields: [{ options: STR, answer: "Maintenance Team" }], ok: "✓" },
        { cells: ["Merancang sistem agar mampu memelihara diri dan mengantisipasi perubahan masa depan (Fitzgerald, 2000)"], fields: [{ options: STR, answer: "Flexibility Analysis" }], ok: "✓" },
        { cells: ["Mendokumentasikan setiap perubahan konfigurasi server dan aplikasi secara disiplin"], fields: [{ options: STR, answer: "Configuration Management" }], ok: "✓" },
        { cells: ["Menyusun rencana upgrade sistem-sistem tua sebagai bagian dari IT Strategy"], fields: [{ options: STR, answer: "Rejuvenation of Ageing System" }], ok: "✓" }
      ]
    }
  ],
  flashcards: [
    { tag: "Implementasi", q: "3 tipe System Implementation + julukannya?", a: "Direct Conversion (Big-Bang / Confident) • Parallel Implementation (Cautious) • Hybrid Implementation (Evolutionary)." },
    { tag: "Teknis", q: "6 hal dalam Technical System Implementation?", a: "Software acquisition, Hardware acquisition, Data preparation & conversion, Installation, Testing, Introduction/delivery." },
    { tag: "Teknis", q: "Apa yang diperlukan untuk “Green field” Systems pada data preparation?", a: "Kamus elemen data sebagai referensi cara memasukkan data ke dalam sistem." },
    { tag: "Teknis", q: "Uji apa yang menandai berakhirnya proses pembangunan SI?", a: "Acceptance test." },
    { tag: "Sosial", q: "3 kegiatan Social System Implementation?", a: "User group formation, User & operator training, dan User acceptance." },
    { tag: "Sosial", q: "Kapan User & operator training dianggap selesai?", a: "Bila knowledge tentang semua hal terkait SI sudah ditransfer ke user dan ada beberapa user menjadi expert." },
    { tag: "Maintenance", q: "5 alasan mengubah/memperbaiki SI?", a: "Bugs in systems, Changes in processes, New request from organisational stakeholders, Technical problems with hw/sw, Changes in the environment." },
    { tag: "Maintenance", q: "4 tipe Maintenance Activity (P-A-C-P)?", a: "Perfective (lebih baik), Adaptive (sesuaikan lingkungan), Corrective (perbaiki bugs), Preventative (mudahkan pemeliharaan)." },
    { tag: "Fakta", q: "Temuan penelitian Swanson (1992) tentang maintenance?", a: "Biaya maintenance IT kuno bisa 5× biaya bangun; sebagian besar untuk infrastruktur; programmer habis >50% waktu untuk memelihara sistem." },
    { tag: "Strategi", q: "4 strategi System Maintenance?", a: "Maintenance Team, Flexibility Analysis (Fitzgerald, 2000), Configuration Management, Rejuvenation of Ageing System." },
    { tag: "Jebakan", q: "Pengecoh di soal Latihan 2 BAB 13?", a: "Building session (bukan teknis) • Changes in the system building (seharusnya environment) • Procedural maintenance (bukan tipe maintenance)." },
    { tag: "Maintenance", q: "Apa definisi System Maintenance di modul?", a: "Pemeliharaan SI yang telah dibangun & diimplementasikan; perbaikan/koreksi sesuai permintaan user & client, sering perlu re-engineering bagian tertentu." }
  ],
  quiz: Q.map(([q, opts, ans, exp, optExp]) => ({ q, opts, ans, exp, optExp })),
  ringkasan: `*RANGKUMAN KILAT UAS — DASAR-DASAR SI P14 (BAB 13)*
📚 *System Implementation dan System Maintenance*

1️⃣ 3 Tipe Implementasi: Direct Conversion (Big-Bang / Confident, tanpa transisi) • Parallel (Cautious, jalan bersamaan) • Hybrid (Evolutionary, bertahap per modul).
2️⃣ Technical Implementation (6): Software acquisition, Hardware acquisition, Data preparation & conversion (Green field → kamus elemen data), Installation, Testing (Acceptance test = akhir pembangunan), Introduction/delivery.
3️⃣ Social Implementation (3): User group formation • User & operator training (selesai bila ada user expert) • User acceptance.
4️⃣ 5 Alasan Maintenance: Bugs, Changes in processes, New request stakeholders, Technical problems hw/sw, Changes in the environment (regulasi).
5️⃣ 4 Tipe Maintenance (P-A-C-P): Perfective (tampilan/kinerja) • Adaptive (lingkungan) • Corrective (bugs) • Preventative (mudah dipelihara). (Procedural ✗)
6️⃣ Swanson (1992): biaya maintenance kuno bisa 5× bangun; >50% waktu programmer. 4 Strategi: Maintenance Team, Flexibility Analysis (Fitzgerald, 2000), Configuration Management, Rejuvenation of Ageing System.`
};
