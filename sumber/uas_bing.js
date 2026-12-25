// Isi UAS (P16) Bahasa Inggris. Teks dan kalimat contoh buatan sendiri, bukan salinan buku.
const { tbl, brs, rv, det, K, Q } = require("./uas_util.js");
const { ex, free, A, tip, say } = require("./bing_uas_util.js");
const { diagram, svg, box, arrow, text } = require("./svg.js");
const LAB = require("./lab_bing_uas.js");

const inti = {
  9: { label: "Past simple (+)", inti: "was/were, regular verb (-ed), irregular verb (V2), dan keterangan waktu lampau.", awas: "was/were tidak dipakai bersama V2: <em>She went</em>, bukan <em>She was went</em>." },
  10: { label: "Past simple (−) (?)", inti: "didn’t + V1, Did + S + V1, jawaban singkat, dan ajakan pergi.", awas: "Sesudah did dan didn’t kata kerja kembali ke V1." },
  11: { label: "Comparative, superlative", inti: "-er/more … than untuk dua hal, the -est/the most untuk yang paling, serta percakapan di toko.", awas: "<em>more cheaper</em> salah. Pilih salah satu: -er atau more." },
  12: { label: "Present continuous", inti: "am/is/are + V-ing untuk yang sedang terjadi, dibandingkan dengan present simple untuk kebiasaan.", awas: "want, like, know tidak memakai -ing." },
  13: { label: "WH questions", inti: "Memilih kata tanya, susunan kalimat tanya, artikel a/the, dan membaca angka.", awas: "Kalau menanyakan subjek, tanpa do/does/did: <em>Who wrote it?</em>" },
  14: { label: "Future: rencana", inti: "be going to, want to, would like to, saran, tawaran, dan cuaca.", awas: "How about diikuti V-ing atau noun, yang lain diikuti V1." },
  15: { label: "Purpose, will, might", inti: "to + V1 untuk tujuan, will untuk yang yakin, might untuk yang mungkin.", awas: "Tujuan memakai <em>to study</em>, bukan <em>for study</em>." }
};

const garis = diagram({
  label: "Diagram Interaktif", title: "Garis Waktu Semua Tense", desc: "Klik setiap kotak untuk melihat rumus dan penanda waktunya.", minw: 600,
  svg: svg(720, 240,
    text(100, 24, "Lampau", { size: 14, weight: 700 }) + text(345, 24, "Sekarang", { size: 14, weight: 700 }) + text(610, 24, "Nanti", { size: 14, weight: 700 }) +
    arrow(12, 122, 708, 122, { w: 3 }) +
    box(20, 44, 160, 56, "Past simple|V2 / didn’t + V1", "amber", "past", { size: 13 }) +
    box(265, 44, 160, 56, "Present continuous|am/is/are + V-ing", "emerald", "cont", { size: 13 }) +
    box(265, 144, 160, 56, "Present simple|V1 / V1 + s", "sky", "pres", { size: 13 }) +
    box(530, 40, 160, 34, "be going to", "indigo", "going", { size: 13 }) + box(530, 80, 160, 34, "want to, ’d like to", "violet", "want", { size: 13 }) +
    box(530, 134, 160, 34, "will", "rose", "will", { size: 13 }) + box(530, 174, 160, 34, "might", "slate", "might", { size: 13 })),
  parts: [
    { id: "past", label: "Past simple", title: "Past simple (P9, P10)", text: "Sudah selesai di masa lampau. <em>She studied yesterday. She didn’t study yesterday. Did she study yesterday?</em> Penanda: yesterday, last week, ago, in 1989." },
    { id: "cont", label: "Present continuous", title: "Present continuous (P12)", text: "Sedang terjadi. <em>She is studying now.</em> Penanda: now, at the moment, today." },
    { id: "pres", label: "Present simple", title: "Present simple (dibandingkan di P12)", text: "Kebiasaan atau hal umum. <em>She studies every day.</em> Penanda: usually, always, every day." },
    { id: "going", label: "going to", title: "be going to (P14)", text: "Rencana yang sudah diputuskan. <em>She is going to study tonight.</em>" },
    { id: "want", label: "want / would like", title: "want to, would like to (P14)", text: "Keinginan. <em>She wants to study law. She’d like to study law.</em> Yang kedua lebih halus." },
    { id: "will", label: "will", title: "will (P15)", text: "Perkiraan yang pembicaranya yakin. <em>She will pass.</em> Negatif: won’t." },
    { id: "might", label: "might", title: "might (P15)", text: "Mungkin terjadi, belum pasti. <em>She might pass.</em> Negatif: might not." }
  ]
});

const materi = [
  A("Tiga Pertanyaan Sebelum Menjawab", `<p>Sebagian besar soal tata bahasa P9 sampai P15 bisa dikerjakan dengan tiga pertanyaan ini, berurutan:</p>
<ol>
<li><strong>Kapan?</strong> Cari penanda waktu: <em>yesterday</em>, <em>now</em>, <em>every day</em>, <em>tonight</em>.</li>
<li><strong>Bentuk apa?</strong> Positif, negatif, atau pertanyaan.</li>
<li><strong>Kata apa tepat sebelum bagian yang kosong?</strong> Sesudah <em>did</em>, <em>didn’t</em>, <em>will</em>, <em>might</em>, <em>can</em>, dan <em>to</em>, kata kerjanya selalu V1.</li>
</ol>
<p>Pertanyaan ketiga paling cepat menyaring pilihan jawaban. Contoh: <em>She might ___ late.</em> Semua pilihan selain <em>be</em> langsung gugur.</p>`, "Cara Mengerjakan"),
  garis,
  tbl("Satu Kalimat, Semua Bentuk", "study dari Lampau sampai Nanti", ["Tense", "Positif", "Negatif", "Pertanyaan"], [
    ["Past simple", "She studied.", "She didn’t study.", "Did she study?"],
    ["Present simple", "She studies.", "She doesn’t study.", "Does she study?"],
    ["Present continuous", "She is studying.", "She isn’t studying.", "Is she studying?"],
    ["be going to", "She is going to study.", "She isn’t going to study.", "Is she going to study?"],
    ["want to", "She wants to study.", "She doesn’t want to study.", "Does she want to study?"],
    ["would like to", "She’d like to study.", "She wouldn’t like to study.", "Would she like to study?"],
    ["will", "She will study.", "She won’t study.", "Will she study?"],
    ["might", "She might study.", "She might not study.", "(jarang dipakai)"]
  ], [brs("Tanda hanya satu kali", 0, "studied, didn’t study", "Tanda lampau pindah ke did, jadi kata kerjanya kembali ke V1. Hal yang sama terjadi pada does: She studies, She doesn’t study."), brs("Dua kali be?", 3, "is going to + V1", "is mengikuti subjek, going to tetap, sesudahnya V1.")]),
  A("Sesudah Kata Ini, Bentuk Apa?", `<ul>
<li><strong>V1:</strong> did, didn’t, do, does, don’t, doesn’t, can, will, won’t, might, to, let’s, shall we, why don’t we.</li>
<li><strong>V-ing:</strong> am/is/are (sedang), how about, go (kegiatan: <em>go shopping</em>).</li>
<li><strong>Noun:</strong> for (<em>for some milk</em>), how about (<em>How about a coffee?</em>).</li>
<li><strong>than:</strong> sesudah comparative (<em>older than</em>). <strong>the:</strong> sebelum superlative (<em>the oldest</em>).</li>
</ul>
<p>Yang sering tertukar adalah <em>She is going to study</em> (rencana) dengan <em>She is going to Bandung</em> (sedang atau akan pergi ke suatu tempat). Lihat kata sesudah <em>to</em>: kata kerja atau nama tempat.</p>`, "Pola yang Berulang"),
  A("Membaca Teks: Cari Penandanya Dulu", `<p>Baca teks pendek berikut, lalu perhatikan cara mengambil jawabannya.</p>
<p><em>Nadia was born in Solo in 2004. She moved to Jakarta when she was twelve. Now she is studying information systems, and she works in a small shop at weekends. The shop is cheaper than the supermarket, but it is also smaller. Next year she is going to apply for a new job to earn more money. She might study abroad, but she isn’t sure.</em></p>
<ul>
<li><strong>Where was Nadia born?</strong> In Solo. Kata tanya where, jadi cari tempat.</li>
<li><strong>What is she studying now?</strong> Information systems. Penandanya <em>now</em>.</li>
<li><strong>Why is she going to apply for a new job?</strong> To earn more money. Pertanyaan why dijawab dengan to + V1.</li>
<li><strong>Will she definitely study abroad?</strong> No. <em>might</em> dan <em>isn’t sure</em> berarti belum pasti.</li>
</ul>`, "Reading"),
  say("Speaking", "Kalimat untuk Setiap Fungsi", [
    ["Let's go to the cinema tonight.", "Ayo ke bioskop malam ini.", "Mengajak: Let’s + V1"],
    ["Shall I help you?", "Mau saya bantu?", "Menawarkan: Shall I + V1"],
    ["How about going out?", "Bagaimana kalau kita keluar?", "How about + V-ing"],
    ["How much is it?", "Berapa harganya?", "Di toko"],
    ["Have you got this in a medium?", "Ada ukuran M-nya?", "Di toko"],
    ["What's the weather like?", "Bagaimana cuacanya?", "Jawab: It’s sunny."],
    ["I'd like to go home.", "Saya ingin pulang.", "Lebih halus daripada I want"],
    ["I'm here to learn English.", "Saya di sini untuk belajar bahasa Inggris.", "Tujuan: to + V1"]
  ], 2),
  tip("Kebiasaan dari bahasa Indonesia yang terbawa", `<ul><li><strong>Tanpa be:</strong> <em>She beautiful</em>, <em>I born in 2005</em>. Bahasa Inggris memerlukan is atau was.</li><li><strong>Kata kerja tidak berubah:</strong> <em>Yesterday I go</em>. Penanda waktu saja tidak cukup, kata kerjanya harus <em>went</em>.</li><li><strong>“lebih besar dari”:</strong> <em>bigger than</em>, bukan <em>bigger from</em>.</li><li><strong>“untuk belajar”:</strong> <em>to study</em>, bukan <em>for study</em>.</li><li><strong>“kamu mau apa?”:</strong> <em>What do you want?</em>, bukan <em>What you want?</em></li></ul>`, "warn"),
  rv("Cek Pemahaman", "Jawab Dulu, Baru Buka", [
    ["Kata apa yang hilang: <em>I ___ born in 2005.</em>", "was", "Kelahiran selalu lampau."],
    ["<em>Did she went home?</em> Bagian mana yang salah?", "went, seharusnya go", "Sesudah did pakai V1."],
    ["Dua toko dibandingkan. -er atau the -est?", "-er … than", "the -est untuk yang paling di antara semuanya."],
    ["<em>Three hours.</em> Pertanyaannya memakai apa?", "How long", "Menanyakan lama waktu."],
    ["Teman berkata <em>I might come.</em> Pasti datang?", "Belum pasti", "Kalau yakin: I’ll come."],
    ["<em>I went to the shop ___ some milk.</em>", "for", "some milk adalah noun. Kalau kata kerja: to buy some milk."]
  ])
];

const cheatsheet = [
  tbl("Lembar Utama", "Penanda Waktu ke Tense", ["Kalau ada", "Pakai", "Contoh"], [
    ["yesterday, last …, … ago, in 1989", "Past simple", "We met last year."],
    ["usually, always, every day", "Present simple", "He works from home every day."],
    ["now, at the moment, today", "Present continuous", "He is working now."],
    ["tonight, this weekend (rencana)", "be going to", "I’m going to stay at home tonight."],
    ["I’m sure, definitely", "will / won’t", "It’ll be cold."],
    ["maybe, perhaps, not sure", "might", "It might rain."]
  ]),
  tbl("Kata Kerja", "V1 dan V2 yang Sering Muncul", ["V1", "V2", "Arti"], [
    ["go", "went", "pergi"], ["have", "had", "mempunyai"], ["get", "got", "mendapat"], ["make", "made", "membuat"], ["take", "took", "mengambil, membawa"], ["leave", "left", "meninggalkan"], ["write", "wrote", "menulis"], ["become", "became", "menjadi"], ["begin", "began", "mulai"], ["win", "won", "menang"], ["buy", "bought", "membeli"], ["give", "gave", "memberi"], ["find", "found", "menemukan"], ["cost", "cost", "berharga (tetap)"], ["study", "studied", "belajar"], ["stop", "stopped", "berhenti"]
  ]),
  tbl("Adjective", "Comparative dan Superlative", ["Jenis", "Comparative", "Superlative"], [
    ["old", "older than", "the oldest"], ["big (KVK)", "bigger than", "the biggest"], ["busy (-y)", "busier than", "the busiest"], ["expensive (panjang)", "more expensive than", "the most expensive"], ["good", "better than", "the best"], ["bad", "worse than", "the worst"]
  ]),
  tbl("Kata Tanya", "Jawaban Menentukan Kata Tanyanya", ["Jawabannya", "Kata tanya"], [
    ["Ten kilometres.", "How far"], ["Three hours.", "How long"], ["Every day.", "How often"], ["£25. / Two litres.", "How much"], ["Two cats.", "How many"], ["Coffee. (dari dua pilihan)", "Which"], ["To buy some shoes.", "Why"], ["By bus.", "How"]
  ]),
  tbl("Ejaan", "-ed, -ing, -er", ["Akhir kata", "-ed", "-ing", "-er"], [
    ["Huruf e", "live → lived", "drive → driving", "nice → nicer"], ["Konsonan + vokal + konsonan", "stop → stopped", "sit → sitting", "big → bigger"], ["Konsonan + y", "study → studied", "study → studying", "easy → easier"]
  ], [brs("y dan -ing", 2, "y tidak berubah", "studying, bukan studiing. Perubahan y menjadi i hanya pada -ed dan -er/-est.")]),
  tip("Artikel", "<p>Pertama kali disebut: <strong>a/an</strong>. Sudah jelas yang mana: <strong>the</strong>. Membicarakan secara umum: <strong>tanpa artikel</strong> (<em>I love dogs</em>).</p>")
];

const TS = ["Past simple", "Present simple", "Present continuous", "be going to", "will", "might"];
const simulator = [
  { ...LAB.EN_P9, title: "Satu Kalimat, Delapan Pola", desc: "Pilih kata kerja, lalu pindah dari satu pola ke pola lain. Perhatikan bagian mana yang berubah dan kapan kata kerjanya kembali ke V1.",
    tenses: ["past", "pres", "cont", "going", "want", "like", "will", "might"],
    waktu: { past: "yesterday", pres: "every day", cont: "now", going: "tonight", want: "tonight", like: "tonight", will: "tomorrow", might: "tomorrow" },
    verbs: [{ label: "study English", v: "study", rest: "English" }, { label: "go to the gym", v: "go", rest: "to the gym" }, { label: "write a report", v: "write", rest: "a report" }, { label: "buy some food", v: "buy", rest: "some food" }, { label: "have a meeting", v: "have", rest: "a meeting" }],
    start: { sub: "She", vb: 0, form: "pos", tense: "past" } },
  ex("Latihan 1 • Kenali Tensenya", "Baca Penandanya, Pilih Tense", ["Kalimat", "Tense"], TS, [
    ["They <strong>?</strong> (visit) Bali two years ago.", "Past simple", "ago → visited"],
    ["Look! The baby <strong>?</strong> (sleep).", "Present continuous", "Sedang terjadi → is sleeping"],
    ["Raka usually <strong>?</strong> (drive) to work.", "Present simple", "usually → drives"],
    ["I’ve decided. I <strong>?</strong> (study) law next year.", "be going to", "Sudah diputuskan → am going to study"],
    ["I’m not sure, but we <strong>?</strong> (move) to Medan.", "might", "Belum pasti → might move"],
    ["Don’t worry. I’m sure you <strong>?</strong> (pass).", "will", "Yakin → will pass"]
  ]),
  ex("Latihan 2 • Bentuk Sesudahnya", "V1, V2, V-ing, atau to + V1?", ["Kalimat", "Bentuk"], ["V1", "V2", "V-ing", "to + V1"], [
    ["Did you ___ the film?", "V1", "Did you enjoy the film?"],
    ["She ___ a prize last night.", "V2", "She won a prize last night."],
    ["How about ___ for a walk?", "V-ing", "How about going for a walk?"],
    ["He went to town ___ some shoes.", "to + V1", "He went to town to buy some shoes."],
    ["It might ___ tomorrow.", "V1", "It might rain tomorrow."],
    ["We are ___ lunch at the moment.", "V-ing", "We are having lunch at the moment."],
    ["I’d like ___ home.", "to + V1", "I’d like to go home."]
  ]),
  free("Latihan 3 • Ketik Jawaban", "Ubah Kalimatnya", "Huruf besar dan kecil tidak dibedakan.", [
    ["Negatif: She went to school.", ["She didn't go to school", "She did not go to school"], "didn’t + V1"],
    ["Pertanyaan: He wrote this book. (When)", ["When did he write this book?"], "When + did + S + V1"],
    ["Bandingkan (old): The Deluxe / the Micro. Deluxe 1990, Micro 2010.", ["The Deluxe is older than the Micro"], "older than"],
    ["Superlative (expensive): It’s ___ car in the world.", ["the most expensive"], "the most + adjective panjang"],
    ["Pertanyaan: She is reading. (What)", ["What is she reading?", "What's she reading?"], "What + be + S + V-ing"],
    ["Tujuan (learn): I came here ___ English.", ["to learn"], "to + V1"]
  ]),
  det("Latihan 4 • Koreksi Email", "Tujuh Kalimat dari Sebuah Email", "Baca dulu dan cari kesalahannya sendiri, lalu klik untuk memeriksa.", ["Kalimat", "Tertulis"], [
    ["1", "I born in Semarang in 2005."], ["2", "Last month I was go to Surabaya."], ["3", "Surabaya is more bigger than Semarang."], ["4", "I didn’t liked the traffic."], ["5", "Now I working in a bookshop."], ["6", "I’m saving money for buy a laptop."], ["7", "What you want to do next year?"]
  ], [
    [0, 1, "I was born in Semarang in 2005.", "Memerlukan was."], [1, 1, "Last month I went to Surabaya.", "was tidak dipakai bersama kata kerja lain dalam past simple."], [2, 1, "Surabaya is bigger than Semarang.", "Pilih salah satu: -er atau more."], [3, 1, "I didn’t like the traffic.", "Sesudah didn’t pakai V1."], [4, 1, "Now I’m working in a bookshop.", "be dan -ing harus lengkap."], [5, 1, "I’m saving money to buy a laptop.", "Tujuan dengan kata kerja memakai to + V1."], [6, 1, "What do you want to do next year?", "Kata tanya + do + subjek + V1."]
  ])
];

const flashcards = [
  K("Tense", "Tiga pertanyaan sebelum menjawab soal tense?", "Kapan? Positif, negatif, atau pertanyaan? Kata apa sebelum bagian yang kosong?"),
  K("Tense", "Kata yang selalu diikuti V1?", "did, didn’t, do, does, can, will, won’t, might, to, let’s, shall we."),
  K("Tense", "She studied → negatif?", "She didn’t study."),
  K("Tense", "be going to, will, might?", "Rencana yang sudah diputuskan; yakin; mungkin."),
  K("Tense", "She is studying dan She studies?", "Sedang belajar sekarang; biasanya belajar."),
  K("Adjective", "older dan the oldest?", "Dua hal dibandingkan; paling tua di antara semuanya."),
  K("Adjective", "good dan bad?", "better, the best; worse, the worst."),
  K("Question", "Who wrote it? Kenapa tanpa did?", "Who adalah subjeknya, jadi kata kerjanya langsung V2."),
  K("Question", "How long dan How far?", "Lama waktu; jarak."),
  K("Purpose", "to atau for untuk menyatakan tujuan?", "to + kata kerja; for + kata benda."),
  K("Function", "Shall we dan Shall I?", "Saran untuk bersama; tawaran bantuan dari saya."),
  K("Ejaan", "study + ed, study + ing?", "studied; studying.")
];

const lintas = [
  Q("Yesterday she ___ to the market ___ some fruit.", ["went … to buy", "go … for buy", "was go … to buy", "went … for to buy"], 0, "yesterday → V2 went. Tujuan → to + V1."),
  Q("“___ did you stay in Bandung?” “Three days. It was ___ holiday of my life.”", ["How long … the best", "How far … the best", "How long … better", "How often … the most good"], 0, "Three days = lama waktu. Paling baik = the best."),
  Q("She usually ___ a uniform, but today she ___ jeans.", ["wears … is wearing", "is wearing … wears", "wear … wearing", "wears … wore"], 0, "usually → present simple, today → present continuous."),
  Q("Pasangan kalimat yang keduanya benar adalah…", ["He didn’t win. / Did he win?", "He didn’t won. / Did he win?", "He didn’t win. / Did he won?", "He not win. / Did he winning?"], 0, "Sesudah didn’t dan Did pakai V1."),
  Q("“I’ve bought the tickets. We ___ see a film tonight.”", ["are going to", "might", "didn’t", "would"], 0, "Tiket sudah dibeli, jadi rencananya sudah pasti."),
  Q("Kalimat yang <strong>salah</strong> adalah…", ["The red bag is more cheaper than the blue one.", "The red bag is cheaper than the blue one.", "The red bag is the cheapest in the shop.", "The red bag is more expensive than the blue one."], 0, "more dan -er tidak dipakai bersamaan."),
  Q("“Why did he go back to college?” Jawaban yang tepat adalah…", ["To get a better job.", "For get a better job.", "He gets a better job.", "To got a better job."], 0, "Why dijawab dengan to + V1."),
  Q("“It’s cold in here.” “___ close the window?”", ["Shall I", "How about", "Let’s", "Why don’t"], 0, "Menawarkan bantuan: Shall I + V1."),
  Q("“There’s ___ cat in the garden.” “Oh, that’s ___ cat from next door.”", ["a … the", "the … a", "a … a", "the … (tanpa artikel)"], 0, "Pertama kali disebut: a. Sudah jelas yang mana: the."),
  Q("“Are you coming to the party?” “I’m not sure. I ___.”", ["might", "will", "am going to", "do"], 0, "Belum pasti → might.")
];

module.exports = {
  inti,
  hero: { title: "Past, Present, Future dalam Satu Peta", text: "Memilih <strong>tense</strong> dari penandanya, menyusun <strong>pertanyaan</strong>, <strong>membandingkan</strong>, dan menyatakan <strong>rencana serta tujuan</strong>." },
  materi, cheatsheet, simulator, flashcards, lintas,
  ringkasan: `⏱️ Kapan? yesterday → V2 • every day → V1(+s) • now → be + V-ing • rencana → be going to
🔧 Sesudah did, didn’t, will, might, can, to → V1
⚖️ Dua hal: -er / more … than • Paling: the -est / the most
❓ Wh- + do/does/did + S + V1 • menanyakan subjek: Who wrote it?
🎯 Tujuan: to + V1 • for + noun
🤝 Shall we (bersama) • Shall I (tawaran) • How about + V-ing`
};
