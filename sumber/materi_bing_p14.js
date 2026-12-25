// Materi Lengkap Bahasa Inggris P14 — Module 12 A weekend away
const { box, arrow, svg, text, diagram } = require("./svg.js");
const { free, A, tip, say, T } = require("./bing_uas_util.js");

const rencana = diagram({
  label: "Diagram Interaktif", title: "Dari Keinginan ke Rencana", desc: "Tiga cara membicarakan akhir pekan. Klik setiap bagian.", minw: 560,
  svg: svg(760, 190,
    arrow(20, 140, 740, 140, { w: 3 }) + text(65, 170, "baru ingin", { size: 13, color: "#475569" }) + text(675, 170, "sudah diputuskan", { size: 13, color: "#475569" }) +
    box(30, 60, 200, 54, "I'd like to go away", "violet", "l", { size: 15 }) + box(270, 60, 200, 54, "I want to go away", "amber", "w", { size: 15 }) + box(510, 60, 220, 54, "I'm going to go away", "emerald", "g", { size: 15 }) +
    text(130, 40, "ingin, halus", { size: 13, color: "#475569" }) + text(370, 40, "ingin, langsung", { size: 13, color: "#475569" }) + text(620, 40, "rencana", { size: 13, color: "#475569" })
  ),
  parts: [
    { id: "l", label: "would like to", title: "Keinginan yang halus", text: "Cocok untuk memesan, meminta, dan mengundang: <em>Would you like to come?</em> Belum tentu terjadi." },
    { id: "w", label: "want to", title: "Keinginan yang langsung", text: "Wajar dengan teman. Kepada pelayan atau orang yang belum dikenal terdengar memaksa." },
    { id: "g", label: "be going to", title: "Sudah diputuskan", text: "Ada niat, sering juga sudah ada persiapan: <em>I'm going to go away. The tickets are in my bag.</em>" }
  ]
});

module.exports = [
  A("Isi Module 12", `<p>LMS menulis <strong>Future Tense</strong>. Di modul <em>A weekend away</em>, bahasa Inggris untuk masa depan dimulai dari <strong>be going to</strong> (niat dan rencana), lalu <strong>want to</strong> dan <strong>would like to</strong> (keinginan). Bentuk <strong>will</strong> dan <strong>might</strong> untuk perkiraan baru muncul di Module 13, yaitu <a href="#/c/bahasa-inggris/m/p15">pertemuan 15</a>.</p>`, "Bagian 1"),
  A("be going to: Rencana", `<p>Dipakai saat kamu sudah <strong>memutuskan</strong> akan melakukan sesuatu. Rumusnya: <strong>subjek + am/is/are + going to + V1</strong>.</p>
<ul><li><em>I<strong>'m going to see</strong> my parents this weekend.</em></li><li><em>She <strong>isn't going to do</strong> the housework.</em></li><li><em><strong>Are</strong> you <strong>going to have</strong> a party?</em> Yes, I am. / No, I'm not.</li><li><em>What <strong>are</strong> you <strong>going to do</strong> tomorrow?</em></li></ul>
<p>Di sini <em>going</em> tidak berarti “pergi”. <em>I'm going to sleep</em> = saya akan tidur. Kalau kata kerjanya memang <em>go</em>, biasanya cukup ditulis <em>going</em> satu kali: <em>I'm <strong>going</strong> to the cinema tonight</em>.</p>
<p>Penanda waktunya: <em>tonight, tomorrow, this weekend, next week, on Sunday</em>. Kata <em>next</em> dan <em>this</em> tidak didahului <em>on/in</em>.</p>`, "Bagian 2"),
  tip("Kesalahan yang sering terjadi", "<s>I going to study</s> → <em>I<strong>'m</strong> going to study</em>. • <s>She's going to studies</s> → <em>She's going to <strong>study</strong></em>. • <s>What you are going to do?</s> → <em>What <strong>are you</strong> going to do?</em> • <s>on next week</s> → <em>next week</em>.", "warn"),
  rencana,
  A("want to dan would like to: Keinginan", `<p>Keduanya berarti “ingin” dan diikuti <strong>to + V1</strong>, atau langsung kata benda tanpa <em>to</em>:</p>
<ul><li><em>I <strong>want to stay</strong> in bed.</em> / <em>I <strong>want</strong> a rest.</em></li><li><em>I<strong>'d like to go</strong> to the country.</em> / <em>I<strong>'d like</strong> a coffee.</em></li></ul>
<p>Bedanya ada pada kata bantu. <strong>want</strong> kata kerja biasa, jadi memakai <em>do/does</em>: <em>She <strong>wants</strong> to …, She <strong>doesn't want</strong> to …, <strong>Does</strong> she want to …?</em> <strong>would like</strong> sudah punya kata bantu <em>would</em>: <em>She<strong>'d like</strong> to …, <strong>Would</strong> she like to …?</em></p>
<p><em>Would you like to …?</em> juga dipakai untuk mengundang: <em>Would you like to have dinner with us? Yes, I'd love to.</em></p>
<p>Bandingkan dengan P6: <em>I <strong>like swimming</strong></em> = saya suka berenang (umum). <em>I<strong>'d like to swim</strong></em> = saya ingin berenang (sekarang/nanti).</p>`, "Bagian 3"),
  T("Tabel Interaktif", "Satu Kegiatan, Tiga Pola", ["Pola", "I", "She", "Pertanyaan (you)"],
    [["be going to", "I'm going to go swimming.", "She's going to go swimming.", "Are you going to go swimming?"], ["want to", "I want to go swimming.", "She wants to go swimming.", "Do you want to go swimming?"], ["would like to", "I'd like to go swimming.", "She'd like to go swimming.", "Would you like to go swimming?"]],
    [{ label: "Kata bantu", target: "col", col: 3, title: "Are, Do, Would", text: "Jawaban singkatnya mengikuti kata bantu: <em>Yes, I am. / Yes, I do. / Yes, I would.</em>" }, { label: "She", target: "col", col: 2, title: "Hanya want yang mendapat -s", text: "<em>She want<strong>s</strong> to</em>, sedangkan <em>She<strong>'s</strong> going to</em> (= is) dan <em>She<strong>'d</strong> like to</em> (= would)." }]),
  free("Latihan • Perbaiki Rencananya", "Ketik kata yang hilang", "Singkatan boleh.", [
    ["Lena ___ going to study law.", ["is", "'s"]], ["What ___ you want to do tonight?", "do"], ["What ___ you like for your birthday?", "would"], ["Miko (want) ___ to visit us.", "wants"], ["I'd like ___ go for a long walk.", "to"], ["Where ___ you going on holiday?", "are"], ["We (not) ___ going to have a party.", ["aren't", "are not", "'re not"]], ["She ___ like to go out for a meal.", ["would", "'d"]]
  ]),
  A("Kosakata: Kegiatan Akhir Pekan", `<p>Kata kerja mana yang dipakai tidak bisa diterjemahkan langsung, jadi hafalkan sebagai pasangan:</p>
<ul><li><strong>go + -ing</strong>: go swimming, go shopping. <strong>go for a</strong>: go for a walk, go for a meal. <strong>go to the</strong>: go to the gym, go to the country (pedesaan).</li><li><strong>go out</strong> = keluar bersenang-senang; <strong>go away</strong> = pergi ke luar kota.</li><li><strong>have</strong>: a party, a barbecue. <strong>do</strong>: the housework, the shopping, some sport.</li><li><strong>stay</strong>: at home, in bed, <em>with</em> relatives/friends.</li></ul>
<p><em>do the shopping</em> = belanja kebutuhan rumah; <em>go shopping</em> = jalan-jalan berbelanja. <em>housework</em> = pekerjaan rumah tangga; tugas sekolah adalah <em>homework</em>.</p>`, "Bagian 4"),
  A("Real Life: Saran dan Tawaran", `<p><strong>Saran</strong> (suggestion) mengajak melakukan sesuatu bersama:</p>
<ul><li><em><strong>Let's</strong> stay at home.</em> (Ayo …; negatif: <em>Let's not go out.</em>)</li><li><em><strong>Shall we</strong> watch a film?</em></li><li><em><strong>Why don't we</strong> get a pizza?</em> Ini ajakan, bukan pertanyaan alasan.</li><li><em><strong>How about</strong> a walk? / How about <strong>going</strong> for a walk?</em></li></ul>
<p><strong>Tawaran</strong> (offer) berarti kamu yang melakukannya untuk orang lain:</p>
<ul><li><em><strong>I'll</strong> make some coffee.</em></li><li><em><strong>Shall I</strong> phone for a taxi?</em></li></ul>
<p>Menjawab: <em>That's a good idea. / Yes, great. / OK, then. / I'm not sure. / No, thanks. I'm tired.</em></p>`, "Bagian 5"),
  { type: "say", label: "🔊 Contoh Percakapan", title: "Malam Minggu yang Hujan", lang: "en-GB", cols: 1, items: [
    { en: "What shall we do this evening?", id: "Kita ngapain malam ini?" }, { en: "How about going out for a meal?", id: "Bagaimana kalau makan di luar?" }, { en: "I'm not sure. It's raining, and I'm a bit tired.", id: "Entahlah. Sedang hujan, dan aku agak capek." }, { en: "OK, let's stay at home, then. Why don't we watch a film?", id: "Oke, kita di rumah saja. Bagaimana kalau nonton film?" }, { en: "Good idea. I'll make some popcorn.", id: "Ide bagus. Aku buatkan popcorn." }, { en: "Great. Shall I order a pizza?", id: "Asyik. Mau kupesankan pizza?" }
  ] },
  A("Cuaca dan Musim", `<p>Pertanyaannya <strong>What's the weather like?</strong> Kata <em>like</em> di sini berarti “seperti apa”, bukan “suka”, jadi jangan dijawab dengan <em>like</em>.</p>
<ul><li>Kata sifat memakai <strong>It's</strong>: <em>It's sunny, cloudy, windy, foggy, icy, wet, dry, cold, cool, warm, hot.</em></li><li>Hujan dan salju yang sedang turun memakai present continuous: <em>It's raining. It's snowing.</em> Kebiasaan: <em>It <strong>rains</strong> a lot in January.</em></li><li>Lampau: <em>It <strong>was</strong> hot. It <strong>rained</strong> yesterday.</em></li></ul>
<p>Empat musim: <strong>spring</strong> (semi), <strong>summer</strong> (panas), <strong>autumn</strong> (gugur; AmE <em>fall</em>), <strong>winter</strong> (dingin). Indonesia punya <strong>the wet season / rainy season</strong> dan <strong>the dry season</strong>. Semuanya memakai <em>in</em>: <em>in (the) summer, in the dry season</em>.</p>`, "Bagian 6"),
  T("Tabel Interaktif", "Fakta Cuaca Dunia", ["Rekor", "Data", "Catatan"],
    [["The hottest", "Death Valley, AS: 56.7°C (1913)", "Modul menyebut El Azizia, Libya, 58°C. Rekor itu dibatalkan WMO pada 2012."], ["The coldest", "Vostok, Antarctica: −89.2°C (1983)", "Sama dengan modul (−89°C)."], ["One of the wettest", "Mawsynram, India: sekitar 11,8 meter hujan per tahun", "Modul menulis 1.2 m; angka itu terlalu kecil."], ["The Windy City", "Chicago, AS", "Julukan kota."], ["Wet and dry seasons", "Malaysia, the Philippines, Indonesia", "Dua musim, bukan empat."]],
    [{ label: "Superlative", target: "col", col: 0, title: "Ulangan dari P11", text: "<em>hot → <strong>the hottest</strong>, wet → <strong>the wettest</strong>, cold → <strong>the coldest</strong>.</em>" }, { label: "Kalau soal mengikuti modul", target: "col", col: 2, title: "Data modul dan data terbaru berbeda", text: "Untuk soal yang mengacu pada bacaan modul, jawabannya mengikuti teks modul. Kolom ini menunjukkan data yang berlaku sekarang." }]),
  A("Task: Merencanakan Akhir Pekan", `<p>Bacaan tugasnya menawarkan tiga tujuan: <strong>Isle of Wight</strong> (pulau di selatan Inggris, untuk pantai dan jalan kaki), <strong>Canterbury dan Leeds Castle</strong> (kota tua, katedral, dan kastel), dan <strong>Dublin</strong> (ibu kota Irlandia, untuk museum, musik, dan kehidupan malam).</p>
<p>Kerangka menceritakan rencana: <em>We're going to spend the weekend in … . We're going to travel by … and stay in … . On Saturday morning we'd like to … . In the evening, we want to … . It's going to cost about … .</em></p>`, "Bagian 7"),
  say("🔊 Pelafalan", "to yang Lemah dan Singkatan", [
    ["I'm going to stay at home.", "to → /tə/", "Diucapkan pendek, menyambung."], ["I want to go out.", "want to → /wɒntə/"], ["I'd like to go away.", "'d hampir tidak terdengar"], ["What are you going to do?", "nada turun"], ["Would you like to come?", "nada naik"], ["I'll book the tickets.", "I'll = /aɪl/"], ["Let's go!", "/lets/"], ["Shall we go?", "/ʃəl wi/"], ["cloudy", "KLAU-di"], ["foggy", "FOG-i"], ["autumn", "AW-təm", "n di akhir tidak dibaca."], ["What's the weather like?", "bagaimana cuacanya?"]
  ], 3)
];
