// Bahasa Inggris — Pertemuan 15: New Cutting Edge Elementary, Module 13 "Learning for the future" (halaman 112–119)
const { Q, ex, T, F } = require("./bing_uas_util.js");
const LAB = require("./lab_bing_uas.js");
module.exports = {
  id: "p15", nomor: 15, judul: "Module 13: Infinitive of Purpose (+ will / might)", ujian: "UAS",
  hero: {
    badge: "New Cutting Edge Elementary • Module 13",
    title: "Untuk Apa? Menjawab dengan to + Verb",
    text: "<strong>Infinitive of purpose</strong> menjelaskan tujuan (<em>I went to the library <strong>to study</strong></em>). Lalu <strong>will, won't, might</strong> untuk perkiraan, kosakata <strong>pendidikan dan karier</strong>, serta <strong>formulir pendaftaran</strong>."
  },
  cheatsheet: [
    { type: "callout", tone: "tip", heading: "Why …? → To + verb", html: "<em>Why did you go to town?</em> → <em><strong>To buy</strong> some shoes.</em> Kata “untuk” sebelum kata kerja = <strong>to</strong>, bukan <em>for</em>." },
    T("Interaktif 1 • Tujuan", "Infinitive of Purpose", ["Pola", "Contoh", "Arti"],
      [["to + V1 ✔", "She's going to Lisbon <strong>to study</strong> Portuguese.", "untuk belajar bahasa Portugis"], ["for + kata benda ✔", "I went to the shop <strong>for some milk</strong>.", "untuk (membeli) susu"], ["for + V1 / V-ing ✘", "<s>She's going to Lisbon for study.</s>", "for tidak dipakai sebelum kata kerja tujuan"], ["for to + V1 ✘", "<s>for to study</s>", "pilih salah satu"], ["because + kalimat ✔", "She's going <strong>because she wants</strong> to study.", "alasan dengan subjek dan kata kerja"]],
      [{ label: "V1 selalu", target: "row", row: 0, title: "Tidak ikut tense", text: "<em>He went back to college <strong>to get</strong> some qualifications.</em> Kalimatnya lampau, tetapi setelah <em>to</em> tetap V1." }, { label: "for + noun", target: "row", row: 1, title: "Lihat kata setelahnya", text: "Kata kerja → <em>to</em>. Kata benda → <em>for</em>." }]),
    T("Interaktif 2 • Perkiraan", "Seberapa Yakin?", ["Bentuk", "Arti", "Contoh"],
      [["will ('ll) + V1", "yakin terjadi", "It'll be cold tonight."], ["might + V1", "mungkin terjadi", "I might go out."], ["might not + V1", "mungkin tidak terjadi", "She might not pass."], ["won't + V1", "yakin tidak terjadi", "It won't rain."]],
      [{ label: "Bentuk sama", target: "col", col: 0, title: "Tanpa -s dan tanpa to", text: "<em>She <strong>will pass</strong></em>, bukan <s>she wills</s> atau <s>will to pass</s>. <em>She <strong>might go</strong></em>, bukan <s>mights</s>." }, { label: "won't", target: "row", row: 3, title: "Singkatan will not", text: "Dibaca /wəʊnt/. Jangan tertukar dengan <em>want</em> /wɒnt/." }]),
    { type: "list", label: "Ringkas • Kolokasi", title: "Pendidikan dan Karier", groups: [
      { title: "Sekolah dan kuliah", tone: "sky", items: ["go to primary / secondary school", "get into university = diterima di universitas", "do a course", "get a degree = meraih gelar", "get a qualification = memperoleh kualifikasi"] },
      { title: "Ujian", tone: "amber", items: ["take an exam = mengikuti ujian", "pass an exam = lulus", "fail an exam = tidak lulus"] },
      { title: "Kerja", tone: "emerald", items: ["choose a career = memilih karier", "apply for a job / a course = melamar/mendaftar", "have an interview = wawancara", "train to be a (nurse) / train as a (nurse)", "earn money = memperoleh uang", "be unemployed = menganggur"] },
      { title: "Mata pelajaran", tone: "violet", items: ["maths, science, engineering, medicine", "economics, business studies, management", "history, geography, politics, law", "literature, languages, design, information technology (IT)"] }
    ] },
    T("Interaktif 3 • Formulir", "Kata pada Formulir Pendaftaran", ["Istilah", "Arti", "Contoh isi"],
      [["surname", "nama belakang/keluarga", "PRATAMA"], ["first name(s)", "nama depan", "DEWI"], ["date of birth", "tanggal lahir", "14/03/2006"], ["nationality", "kewarganegaraan", "Indonesian"], ["block letters / capitals", "huruf besar semua", "DEWI PRATAMA"], ["n/a (not applicable)", "tidak berlaku untuk saya", "n/a"], ["date of expiry", "tanggal habis berlaku", "31/12/2029"], ["full-time / part-time", "waktu penuh / paruh waktu", "part-time"], ["term", "masa belajar (semester/triwulan)", "autumn term"], ["level", "tingkat", "elementary"]],
      [{ label: "Tanggal", target: "row", row: 2, title: "British: hari dulu", text: "14/03/2006 = 14 March 2006. Di Amerika bulan ditulis lebih dulu: 03/14/2006." }, { label: "Nationality", target: "row", row: 3, title: "Indonesian, bukan Indonesia", text: "Isi dengan kata sifatnya." }])
  ],
  simulator: [
    LAB.EN_P15,
    ex("Latihan 1 • Untuk Apa?", "Pasangkan Tindakan dengan Tujuannya", ["Tindakan", "Tujuan"], ["to study Portuguese", "to get some qualifications", "to look after her children", "to get some experience", "to earn some money", "to buy some bread", "to pass the exam"], [
      ["She's going to Lisbon …", "to study Portuguese"], ["He went back to college because he left school early …", "to get some qualifications"], ["She stopped work when her baby was born …", "to look after her children"], ["He wants to be a journalist, so he writes for the school magazine …", "to get some experience"], ["I got a weekend job …", "to earn some money"], ["I went to the baker's …", "to buy some bread"], ["We're studying hard …", "to pass the exam"]
    ]),
    ex("Latihan 2 • to atau for?", "Pilih to atau for", ["Kalimat", "Jawaban"], ["to", "for"], [
      ["I went to the library ___ study.", "to", "study di sini kata kerja."], ["We stopped ___ a coffee.", "for", "a coffee = kata benda."], ["She's saving money ___ buy a laptop.", "to"], ["He phoned ___ some information.", "for"], ["I'm learning English ___ get a better job.", "to"], ["They went out ___ a meal.", "for"], ["I need a dictionary ___ check the spelling.", "to"]
    ]),
    ex("Latihan 3 • Seberapa Yakin?", "will, won't, might, atau might not?", ["Situasi", "Jawaban"], ["will", "won't", "might", "might not"], [
      ["I'm sure she ___ pass. She studied every day.", "will"], ["Take an umbrella. It ___ rain; I'm not sure.", "might"], ["Don't wait for me. I ___ be late, but I don't know yet.", "might"], ["He has no money, so he definitely ___ buy a car.", "won't"], ["I'm not sure about the party. I ___ go because I'm tired.", "might not"], ["Tomorrow is Sunday, so the bank ___ be open.", "won't"], ["The sun ___ rise tomorrow.", "will"]
    ]),
    ex("Latihan 4 • Kolokasi", "Kata Kerja Mana?", ["Frasa", "Kata kerja"], ["do", "take", "get", "apply for", "have", "earn", "choose", "train"], [
      ["___ a course in design", "do"], ["___ an exam (mengikuti)", "take"], ["___ a degree", "get"], ["___ a job (melamar)", "apply for"], ["___ an interview", "have"], ["___ money", "earn"], ["___ a career", "choose"], ["___ to be a doctor", "train"]
    ])
  ],
  flashcards: [
    F("Grammar", "Infinitive of purpose?", "to + V1 untuk menyatakan tujuan: I came here to learn."), F("Grammar", "Why are you studying English? (jawab singkat)", "To get a better job."), F("Jebakan", "I went there for buy a book?", "Salah → I went there to buy a book."), F("Grammar", "for boleh dipakai sebelum…?", "Kata benda: for a walk, for some milk."),
    F("Grammar", "will vs might?", "will = yakin; might = mungkin."), F("Grammar", "won't vs might not?", "won't = yakin tidak; might not = mungkin tidak."), F("Jebakan", "She might goes?", "She might go. Setelah might selalu V1."), F("Kosakata", "pass, fail, take an exam?", "lulus; tidak lulus; mengikuti ujian."), F("Kosakata", "apply for, train to be?", "melamar/mendaftar; berlatih/belajar untuk menjadi."),
    F("Kosakata", "unemployed, qualification, degree?", "menganggur; kualifikasi/ijazah; gelar."), F("Kosakata", "law, medicine, engineering, economics?", "hukum; kedokteran; teknik; ekonomi."), F("Formulir", "surname, date of expiry, n/a?", "nama keluarga; tanggal habis berlaku; tidak berlaku."), F("Formulir", "block letters?", "Huruf besar semua."), F("Ungkapan", "Menyatakan tidak setuju?", "I don't agree because … (bukan I'm not agree)")
  ],
  quiz: [
    Q("I went to the library ___ a book.", ["to borrow", "for borrow", "for to borrow", "borrowing"], 0, "Tujuan → to + V1."),
    Q("She's going to Lisbon ___ Portuguese.", ["to study", "for study", "to studying", "for to study"], 0, "to + V1."),
    Q("“Why did he go back to college?” “___ some qualifications.”", ["To get", "For get", "Getting", "He get"], 0, "Jawaban singkat untuk Why: To + V1."),
    Q("We went out ___ a pizza.", ["for", "to", "for to", "because"], 0, "a pizza kata benda → for."),
    Q("He stopped work ___ after his children.", ["to look", "for look", "to looked", "for looking to"], 0, "Setelah to tetap V1 walaupun kalimatnya lampau."),
    Q("Kalimat yang benar…", ["I'm saving money to buy a car.", "I'm saving money for buy a car.", "I'm saving money for to buy a car.", "I'm saving money to buying a car."], 0, "to + V1."),
    Q("I'm not sure, but it ___ rain.", ["might", "will", "won't", "is"], 0, "Tidak yakin → might."),
    Q("I'm sure you ___ pass. You work very hard.", ["'ll", "might", "won't", "might not"], 0, "Yakin → will."),
    Q("She ___ go to university. She hasn't decided.", ["might", "wills", "might to", "is might"], 0, "Belum memutuskan → might + V1."),
    Q("Singkatan <em>will not</em>…", ["won't", "willn't", "want", "wouldn't"], 0, "will not → won't."),
    Q("He might ___ a new job.", ["find", "finds", "to find", "finding"], 0, "might + V1."),
    Q("<em>She might not come</em> berarti…", ["mungkin dia tidak datang", "dia pasti tidak datang", "dia tidak boleh datang", "dia pasti datang"], 0, "might not = mungkin tidak."),
    Q("<em>fail an exam</em> artinya…", ["tidak lulus ujian", "mengikuti ujian", "lulus ujian", "membuat soal ujian"], 0, "Lawannya pass."),
    Q("I'd like to ___ a course in fashion design.", ["do", "make", "have to", "go"], 0, "do a course."),
    Q("She wants to apply ___ a job in a bank.", ["for", "to", "at", "with"], 0, "apply for + pekerjaan."),
    Q("My brother is ___. He's looking for a job.", ["unemployed", "full-time", "a career", "qualified for"], 0, "unemployed = menganggur."),
    Q("Orang yang ingin menjadi dokter belajar…", ["medicine", "law", "politics", "literature"], 0, "medicine = kedokteran."),
    Q("Pada formulir, <em>surname</em> diisi dengan…", ["nama belakang/keluarga", "nama depan", "nama panggilan", "nama sekolah"], 0, "surname = family name."),
    Q("<em>n/a</em> pada formulir berarti…", ["not applicable", "no answer yet", "new address", "name and age"], 0, "Bagian itu tidak berlaku."),
    Q("Kursus dua malam per minggu disebut…", ["part-time", "full-time", "overtime", "last time"], 0, "part-time = paruh waktu."),
    Q("Tidak setuju dengan pendapat teman…", ["I don't agree because …", "I'm not agree because …", "I not agree because …", "I no agree because …"], 0, "agree kata kerja → don't agree.")
  ],
  ringkasan: `*RANGKUMAN P15 BAHASA INGGRIS: INFINITIVE OF PURPOSE*
1️⃣ Tujuan = to + V1: I went to the library to study. Jawab Why …? dengan To …
2️⃣ for hanya sebelum kata benda: for a meal. Salah: for study, for to study.
3️⃣ will = yakin • might = mungkin • might not = mungkin tidak • won't = yakin tidak. Semuanya + V1.
4️⃣ take / pass / fail an exam • do a course • get a degree • apply for a job • train to be a nurse.
5️⃣ Formulir: surname, date of birth, nationality, block letters, n/a, date of expiry.
6️⃣ I agree / I don't agree because … (bukan I'm not agree).`
};
