// Materi Lengkap Bahasa Inggris P15 — Module 13 Learning for the future
const { box, arrow, svg, text, diagram } = require("./svg.js");
const { free, A, tip, say, T } = require("./bing_uas_util.js");

const yakin = diagram({
  label: "Diagram Interaktif", title: "Skala Keyakinan", desc: "It ___ rain tomorrow. Klik setiap bentuk untuk melihat artinya.", minw: 600,
  svg: svg(780, 180,
    arrow(20, 130, 760, 130, { w: 3 }) + text(80, 162, "pasti tidak", { size: 13, color: "#475569" }) + text(700, 162, "pasti ya", { size: 13, color: "#475569" }) + text(390, 162, "tidak tahu", { size: 13, color: "#475569" }) +
    box(20, 50, 150, 54, "won't", "rose", "wn", { size: 17 }) + box(210, 50, 160, 54, "might not", "amber", "mn", { size: 17 }) + box(410, 50, 160, 54, "might", "sky", "m", { size: 17 }) + box(610, 50, 150, 54, "will", "emerald", "w", { size: 17 })
  ),
  parts: [
    { id: "wn", label: "won't", title: "Yakin tidak terjadi", text: "<em>It <strong>won't</strong> rain tomorrow.</em> = Besok tidak akan hujan." },
    { id: "mn", label: "might not", title: "Mungkin tidak terjadi", text: "<em>It <strong>might not</strong> rain.</em> = Mungkin tidak hujan. Masih ada kemungkinan hujan." },
    { id: "m", label: "might", title: "Mungkin terjadi", text: "<em>It <strong>might</strong> rain.</em> = Mungkin hujan. Hampir sama dengan <em>Maybe it'll rain</em>." },
    { id: "w", label: "will", title: "Yakin terjadi", text: "<em>It<strong>'ll</strong> rain tomorrow.</em> = Besok akan hujan (menurut pembicara)." }
  ]
});

module.exports = [
  A("Isi Module 13", `<p>Judul LMS terpotong menjadi <strong>Infinitive of…</strong>; di modul judul lengkapnya <strong>Infinitive of purpose</strong>. Modul <em>Learning for the future</em> juga membahas <em>will, won't, might</em>, kosakata pendidikan dan karier, bacaan tentang bahasa Inggris yang disederhanakan, dan cara mengisi formulir kursus.</p>`, "Bagian 1"),
  A("Infinitive of Purpose: Menyatakan Tujuan", `<p><strong>Infinitive</strong> adalah kata kerja dasar dengan <em>to</em>: <em>to study, to buy</em>. <strong>Purpose</strong> berarti tujuan. Jadi <strong>infinitive of purpose</strong> adalah <strong>to + V1</strong> yang menjawab “untuk apa?”.</p>
<ul><li><em>I'm saving money <strong>to buy</strong> a laptop.</em> Saya menabung untuk membeli laptop.</li><li><em>He phoned me <strong>to ask</strong> about the homework.</em></li><li><em>She went back to college <strong>to get</strong> some qualifications.</em></li></ul>
<p>Pertanyaannya <strong>Why …?</strong> Jawabannya boleh langsung dimulai dengan <em>To</em>: <em>Why did you go to town? <strong>To meet</strong> a friend.</em></p>
<p>Kata kerja setelah <em>to</em> selalu V1, apa pun tense kalimatnya: <em>I <strong>went</strong> there to <strong>learn</strong></em>, bukan <s>to learned</s>.</p>`, "Bagian 2"),
  T("Tabel Interaktif", "to, for, atau because?", ["Setelahnya", "Pakai", "Contoh"],
    [["Kata kerja (V1)", "to", "I went to the café <strong>to meet</strong> Sam."], ["Kata benda", "for", "I went to the café <strong>for lunch</strong>."], ["Kalimat (subjek + kata kerja)", "because", "I went to the café <strong>because I was</strong> hungry."]],
    [{ label: "Dari “untuk”", target: "row", row: 0, title: "“untuk” punya dua terjemahan", text: "“untuk <em>belajar</em>” → <em>to study</em>. “untuk <em>makan siang</em>” → <em>for lunch</em>. Lihat dulu kata sesudahnya: kata kerja atau kata benda." }, { label: "➕ in order to", target: "row", row: 0, title: "Versi formal", text: "<em>in order to + V1</em> artinya sama, dipakai dalam tulisan resmi: <em>We are writing <strong>in order to</strong> inform you …</em>" }]),
  tip("Kesalahan yang sering terjadi", "<s>I came here for study English</s> → <em>I came here <strong>to study</strong> English</em>. • <s>for to get a job</s> → <em><strong>to get</strong> a job</em>. • <s>I went to the shop to bought milk</s> → <em>… to <strong>buy</strong> milk</em>. • Jangan tertukar dengan arah: <em>I went <strong>to</strong> the shop</em> (ke) <em><strong>to</strong> buy milk</em> (untuk).", "warn"),
  free("Latihan • Gabungkan dengan to", "Ketik to + kata kerja", "Contoh: I went to the shop (buy) ___ some milk. → to buy", [
    ["She's going to London (learn) ___ English.", "to learn"], ["He got a job (earn) ___ some money.", "to earn"], ["We went to the station (meet) ___ my aunt.", "to meet"], ["They stopped (have) ___ a rest.", "to have"], ["I'm going to evening classes (get) ___ a qualification.", "to get"], ["She phoned the college (ask) ___ about the course.", "to ask"]
  ]),
  A("will, won't, dan might: Perkiraan", `<p>Ketiganya dipakai untuk <strong>memperkirakan</strong> masa depan, dan diikuti V1 tanpa <em>to</em>:</p>
<ul><li><strong>will ('ll)</strong>: pembicara yakin. <em>You<strong>'ll</strong> be a good teacher.</em></li><li><strong>won't</strong> (= will not): pembicara yakin tidak. <em>He <strong>won't</strong> fail.</em></li><li><strong>might</strong>: mungkin. <em>I <strong>might</strong> study abroad.</em></li><li><strong>might not</strong>: mungkin tidak. <em>We <strong>might not</strong> have time.</em></li></ul>
<p>Pertanyaan dengan <em>will</em>: <em><strong>Will</strong> it be difficult?</em> Yes, it will. / No, it won't. Pertanyaan dengan <em>might</em> jarang dipakai; lebih wajar <em>Do you think you'll …?</em></p>
<p>Biasanya didahului <em>I think</em>: <em>I <strong>think</strong> it'll be easy.</em> Negatifnya diletakkan di depan: <em>I <strong>don't think</strong> it'll be easy</em>, bukan <s>I think it won't …</s> (tidak salah, tetapi kurang wajar).</p>`, "Bagian 3"),
  yakin,
  T("Tabel Interaktif", "going to (P14) dan will (P15)", ["Situasi", "Bentuk", "Contoh"],
    [["Rencana yang sudah diputuskan", "be going to", "I'm going to study law."], ["Perkiraan atau pendapat", "will", "I think it'll be difficult."], ["Tawaran saat itu juga", "I'll", "I'll help you."], ["Belum pasti", "might", "I might study law, or I might get a job."]],
    [{ label: "Bedakan", target: "row", row: 1, title: "Diputuskan atau diperkirakan?", text: "Yang kamu <em>niatkan</em> → <em>going to</em>. Yang kamu <em>perkirakan</em> tentang masa depan → <em>will</em>." }]),
  free("Latihan • will, won't, might, might not", "Ketik bentuk yang paling tepat", "Yakin → will/won't. Tidak yakin → might/might not.", [
    ["I'm sure they ___ win. They're the best team.", ["will", "'ll"]], ["I don't know my plans. I ___ stay at home.", "might"], ["It's July in Dubai. It definitely ___ snow.", ["won't", "will not"]], ["I'm not sure. She ___ come because she's ill. (mungkin tidak)", ["might not", "mightn't"]], ["Don't worry. The exam ___ be difficult; I'm certain.", ["won't", "will not"]]
  ]),
  A("Kosakata: Pendidikan dan Karier", `<ul><li><strong>take / do an exam</strong> = mengikuti ujian. <strong>pass</strong> = lulus. <strong>fail</strong> = tidak lulus. Jebakan: <em>pass an exam</em> bukan “melewati/mengikuti ujian”.</li><li><strong>get into university</strong> = diterima; <strong>get a degree</strong> = meraih gelar (S1).</li><li><strong>do a course (in …)</strong> = mengikuti kursus/program.</li><li><strong>apply for</strong> = melamar/mendaftar: <em>apply <strong>for</strong> a job</em>. ➕ Kepada lembaganya memakai <em>to</em>: <em>apply <strong>to</strong> a university</em>.</li><li><strong>train to be a nurse</strong> atau <strong>train as a nurse</strong> = menjalani pendidikan untuk menjadi perawat.</li><li><strong>earn money</strong> = memperoleh uang dari bekerja. ➕ <em>win money</em> dari undian.</li><li><strong>be unemployed</strong> = tidak punya pekerjaan.</li></ul>
<p>Mata pelajaran ditulis tanpa <em>the</em>, dan yang berakhiran -s tetap tunggal: <em>Economics <strong>is</strong> difficult. I study law.</em> Nama bahasa selalu berhuruf besar: <em>English, Indonesian</em>.</p>`, "Bagian 4"),
  A("Bacaan: Bahasa Inggris yang Dipermudah", `<p>Teks <em>Easy English?</em> menceritakan beberapa usaha menyederhanakan bahasa Inggris:</p>
<ul><li><strong>Basic English</strong> (1930), disusun Charles Ogden: hanya sekitar 850 kata. Pengkritiknya merasa kata sebanyak itu tidak cukup untuk menyampaikan semua hal.</li><li><strong>Anglic</strong>, disusun R. E. Zachrisson: tata bahasanya tetap, ejaannya dibuat lebih sesuai dengan bunyinya.</li><li><strong>Seaspeak</strong>: kalimat standar yang pendek dan jelas untuk komunikasi antarkapal, supaya awak dari berbagai negara tidak salah paham.</li><li><strong>Bahasa internet dan pesan singkat</strong>: singkatan seperti <em>OIC</em> (Oh, I see) dan <em>TTYL</em> (Talk to you later).</li></ul>
<p>Untuk menanggapi bacaan: <em>I agree because …</em> / <em>I don't agree because …</em> <strong>agree</strong> adalah kata kerja, jadi <s>I'm agree</s> dan <s>I'm not agree</s> salah.</p>`, "Bagian 5"),
  A("Writing: Brosur Kursus dan Formulir", `<p>Brosur kampus di modul menawarkan bidang seperti <em>leisure and tourism</em> (pariwisata), <em>information technology</em>, <em>childcare</em> (pengasuhan anak), <em>sports studies</em>, <em>performing arts</em> (seni pertunjukan), dan <em>fashion design</em>. Setiap kursus bisa <strong>full-time</strong> (penuh) atau <strong>part-time</strong> (paruh waktu, misalnya malam hari).</p>
<p>Saat mengisi formulir:</p>
<ul><li><em>Please complete in <strong>block letters</strong></em> → tulis dengan huruf besar semua.</li><li><strong>Surname</strong> = nama belakang; <strong>first name(s)</strong> = nama depan. ➕ Kalau namamu hanya satu kata, ikuti petunjuk lembaganya; sering kali nama yang sama diisikan di kedua kolom.</li><li><strong>n/a</strong> untuk bagian yang tidak berlaku bagimu. Jangan dibiarkan kosong.</li><li><strong>Reasons for taking the course</strong> → tempat memakai infinitive of purpose: <em>I'd like to do this course <strong>to improve</strong> my English and <strong>to get</strong> a better job.</em></li></ul>`, "Bagian 6"),
  T("Contoh Formulir", "Formulir Pendaftaran Kursus (orang dan data rekaan)", ["Kolom", "Isi"],
    [["Surname", "PRATAMA"], ["First name(s)", "DEWI"], ["Date of birth", "14/03/2006"], ["Nationality", "INDONESIAN"], ["Course", "INFORMATION TECHNOLOGY"], ["Full-time / part-time", "PART-TIME"], ["Level", "ELEMENTARY"], ["Previous courses at this college", "N/A"], ["Reasons for taking the course", "To learn about computers and to get a job in an office."]],
    [{ label: "Kalimat tujuan", target: "row", row: 8, title: "Dua tujuan dengan and", text: "<em><strong>To learn</strong> … and <strong>to get</strong> …</em> Pada formulir, jawaban boleh langsung diawali <em>To</em>." }]),
  say("🔊 Pelafalan", "Mata Pelajaran, won't, dan Vokal o", [
    ["politics", "PO-lə-tiks"], ["economics", "ee-kə-NO-miks"], ["engineering", "en-jə-NEER-ing"], ["literature", "LIT-rə-chə", "Biasanya tiga suku kata."], ["medicine", "MED-sən", "i tengah hampir hilang."], ["management", "MAN-ij-mənt"], ["information technology", "in-fə-MAY-shən tek-NO-lə-jee", "ch dibaca /k/."], ["design", "di-ZAIN", "g tidak dibaca."],
    ["job, college", "/ɒ/ pendek"], ["won't, go, diploma", "/əʊ/"], ["course, law, form", "/ɔː/ panjang"], ["I won't go.", "won't /wəʊnt/, bukan want /wɒnt/"]
  ], 3)
];
