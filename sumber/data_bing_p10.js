// Bahasa Inggris — Pertemuan 10: New Cutting Edge Elementary, Module 8 "Fact or fiction?" (halaman 68–77)
const { Q, ex, T, F } = require("./bing_uas_util.js");
const LAB = require("./lab_bing_uas.js");
module.exports = {
  id: "p10", nomor: 10, judul: "Module 8: Past Simple Negative & Questions (didn't, Did …?)", ujian: "UAS",
  hero: {
    badge: "New Cutting Edge Elementary • Module 8",
    title: "didn't dan Did …?",
    text: "Mengubah kalimat lampau menjadi <strong>negatif</strong> dan <strong>pertanyaan</strong> dengan <em>did</em>, <strong>jawaban singkat</strong>, kosakata <strong>film</strong>, serta mengajak teman pergi: <em>Why don't we …? How about …?</em>"
  },
  cheatsheet: [
    { type: "callout", tone: "tip", heading: "Satu aturan untuk semuanya", html: "Tanda lampau hanya boleh muncul <strong>satu kali</strong>. Kalau sudah ada <strong>did/didn't</strong>, kata kerjanya kembali ke <strong>V1</strong>: <em>He didn't <strong>live</strong></em>, bukan <s>didn't lived</s>. <em>When did he <strong>die</strong>?</em>, bukan <s>When did he died?</s>" },
    T("Interaktif 1 • Bentuk", "Past Simple: Positif, Negatif, Pertanyaan", ["Bentuk", "Kata kerja biasa", "be (was/were)"],
      [["Positif (+)", "S + <strong>V2</strong>: He lived in Transylvania.", "S + was/were: He was a vampire."], ["Negatif (−)", "S + <strong>didn't + V1</strong>: He didn't live in Poland.", "S + wasn't/weren't: He wasn't Polish."], ["Pertanyaan (?)", "<strong>Did + S + V1</strong>: Did he live in Poland?", "Was/Were + S: Was he Polish?"], ["Jawaban singkat", "Yes, he did. / No, he didn't.", "Yes, he was. / No, he wasn't."], ["Dengan kata tanya", "<strong>Wh- + did + S + V1</strong>: Where did he live?", "Wh- + was/were + S: Where was he?"]],
      [{ label: "Kapan tanpa did", target: "col", col: 2, title: "be tidak memakai did", text: "<em>Was he happy?</em> bukan <s>Did he was happy?</s> • <em>They weren't at home</em> bukan <s>They didn't were at home</s>." },
        { label: "Jebakan V2", target: "row", row: 1, title: "Kembali ke V1", text: "<em>went</em> → didn't <strong>go</strong>; <em>had</em> → didn't <strong>have</strong>; <em>bought</em> → didn't <strong>buy</strong>." },
        { label: "Sama semua subjek", target: "row", row: 2, title: "Tidak ada “dids”", text: "<em>Did I / Did she / Did they …?</em> Satu bentuk untuk semua subjek." }]),
    T("Interaktif 2 • Negatif berbagai tense", "Membuat Negatif: Lihat Kata Kerjanya Dulu", ["Positif", "Negatif", "Alasan"],
      [["He is a doctor.", "He <strong>isn't</strong> a doctor.", "be (present)"], ["He was born in 1960.", "He <strong>wasn't</strong> born in 1960.", "be (past)"], ["He works in Jakarta.", "He <strong>doesn't work</strong> in Jakarta.", "present simple"], ["They got married last year.", "They <strong>didn't get</strong> married last year.", "past simple"], ["He's got three children.", "He <strong>hasn't got</strong> three children.", "have got"]],
      [{ label: "Urutan berpikir", target: "col", col: 2, title: "Dua pertanyaan", text: "(1) Ada <em>be</em>, <em>can</em>, atau <em>have got</em>? Tambahkan <em>not</em> langsung. (2) Kalau tidak ada, pakai <em>don't/doesn't</em> (sekarang) atau <em>didn't</em> (lampau)." }]),
    { type: "list", label: "Ringkas • Film", title: "Jenis Film dan Kata Sifatnya", groups: [
      { title: "Jenis film", tone: "sky", items: ["a cartoon = kartun", "a comedy = komedi", "a love story = kisah cinta", "a horror film = film horor", "a musical = film musikal", "an action film = film laga", "a science fiction film = fiksi ilmiah", "a historical film = film sejarah"] },
      { title: "Kata sifat", tone: "emerald", items: ["sad = sedih • funny = lucu • silly = konyol", "frightening = menakutkan • violent = penuh kekerasan", "exciting = seru • enjoyable = menyenangkan", "romantic = romantis • interesting = menarik • boring = membosankan"] }
    ] },
    { type: "list", label: "Ringkas • Ajakan", title: "Arranging a Night Out", groups: [
      { title: "Mengajak dan mengusulkan", tone: "amber", items: ["Do you want to go out tomorrow night?", "Let's go to the cinema!  (Let's + V1)", "Why don't we go and see that?  (Why don't we + V1)", "How about the new Johnny Depp film?  (How about + noun)", "Let's meet at about eight o'clock."] },
      { title: "Bertanya dan menanggapi", tone: "violet", items: ["What's on? = film apa yang sedang diputar?", "What time is it on? = jam berapa tayangnya?", "Where do you want to meet?", "Yeah, great. / That's a good idea. / Perfect.", "I don't really like that sort of thing. = menolak dengan halus"] }
    ] }
  ],
  simulator: [
    LAB.EN_P10,
    LAB.TANYA_P10,
    ex("Latihan 1 • Betulkan Ceritanya", "Pilih Bentuk Kata Kerja yang Tepat", ["Kalimat", "Jawaban"], ["didn't live", "lived", "didn't drink", "drank", "didn't follow", "followed", "wasn't", "weren't", "didn't love", "gave"], [
      ["Dracula ___ in Poland. (negatif)", "didn't live"], ["He ___ in Transylvania.", "lived"], ["He ___ vodka. (negatif)", "didn't drink"], ["He ___ blood.", "drank", "drink → drank."], ["Alice ___ a white cat. (negatif)", "didn't follow"], ["She ___ a white rabbit.", "followed"],
      ["Robin Hood took money from rich people and ___ it to poor people.", "gave"], ["Frankenstein's monster ___ handsome. (negatif)", "wasn't", "handsome = kata sifat → be."], ["People ___ the monster. (negatif)", "didn't love"], ["Romeo and Juliet ___ forty years old. (negatif)", "weren't"]
    ]),
    ex("Latihan 2 • Negatif yang Tepat", "didn't, doesn't, wasn't, atau weren't?", ["Kalimat", "Jawaban"], ["didn't", "doesn't", "wasn't", "weren't", "hasn't"], [
      ["They ___ at university in 2004.", "weren't", "at university = keterangan tempat, kata kerjanya be."], ["He ___ live in Cairo in 1987.", "didn't"], ["She ___ work here now.", "doesn't", "now → present."], ["I ___ born in 1990.", "wasn't"], ["He ___ got three children.", "hasn't", "have got → hasn't got."], ["We ___ watch TV last night.", "didn't"], ["The film ___ good.", "wasn't"], ["They ___ get married last year.", "didn't"]
    ]),
    { type: "reveal", label: "Latihan 3 • Buat Pertanyaannya", title: "Jawabannya Ada, Apa Pertanyaannya?", cols: 2, items: [
      { prompt: "My last holiday was in August.", answer: "When was your last holiday?", reason: "be → tanpa did" }, { prompt: "I went to Paris.", answer: "Where did you go?", reason: "went → go" }, { prompt: "I went with my sister.", answer: "Who did you go with?", reason: "with tetap di akhir" },
      { prompt: "I got there by plane.", answer: "How did you get there?", reason: "got → get" }, { prompt: "We climbed the Eiffel Tower.", answer: "What did you do there?", reason: "menanyakan kegiatan" }, { prompt: "I thought it was fantastic.", answer: "What did you think of it?", reason: "menanyakan pendapat" }
    ] },
    ex("Latihan 4 • Urutan Percakapan", "Fungsi Kalimat Saat Mengajak Nonton", ["Kalimat", "Fungsinya"], ["membuka ajakan", "mengusulkan", "menolak halus", "menanyakan jadwal", "menyetujui", "menentukan tempat bertemu"], [
      ["Do you want to go out tomorrow night?", "membuka ajakan"], ["Why don't we go and see that?", "mengusulkan"], ["Mmm, I don't really like that sort of thing.", "menolak halus"], ["What time is it on?", "menanyakan jadwal"], ["Okay, that's a good idea.", "menyetujui"], ["Let's meet outside the cinema at eight.", "menentukan tempat bertemu"]
    ])
  ],
  flashcards: [
    F("Grammar", "Rumus negatif past simple?", "S + didn't + V1: He didn't live there."), F("Grammar", "Rumus pertanyaan past simple?", "(Wh-) + did + S + V1? When did he die?"), F("Grammar", "Jawaban singkat “Did they enjoy it?”", "Yes, they did. / No, they didn't."),
    F("Jebakan", "He didn't lived / didn't went?", "Salah → didn't live / didn't go."), F("Jebakan", "Did he was happy?", "Salah → Was he happy? be tidak memakai did."), F("Jebakan", "Who did write this book?", "Kalau menanyakan subjek: Who wrote this book? (tanpa did)."),
    F("Irregular", "V2 sleep, drink, give, find, fall?", "slept, drank, gave, found, fell."), F("Irregular", "V2 cost?", "cost (tidak berubah)."), F("Kosakata", "frightening, violent, silly?", "menakutkan; penuh kekerasan; konyol."), F("Kosakata", "fall in love, get married?", "jatuh cinta; menikah."),
    F("Ungkapan", "What's on?", "Film/acara apa yang sedang diputar?"), F("Ungkapan", "Let's + …?", "V1: Let's go to the cinema."), F("Ungkapan", "Why don't we + …?", "V1: Why don't we go and see that? Artinya ajakan, bukan menanyakan alasan."), F("Ungkapan", "What did you think of it?", "Bagaimana pendapatmu tentang itu?")
  ],
  quiz: [
    Q("Dracula ___ in Poland. He lived in Transylvania.", ["didn't live", "didn't lived", "wasn't live", "don't lived"], 0, "didn't + V1."),
    Q("Kalimat yang benar…", ["When did he die?", "When did he died?", "When he died?", "When was he die?"], 0, "Wh- + did + S + V1."),
    Q("“Did you enjoy the film?” “Yes, I ___.”", ["did", "enjoyed", "do", "was"], 0, "Jawaban singkat mengulang kata bantunya: did."),
    Q("___ they at home last night?", ["Were", "Did", "Was", "Do"], 0, "at home → be, subjek they."),
    Q("Negatif dari “She went to the cinema.”", ["She didn't go to the cinema.", "She didn't went to the cinema.", "She wasn't go to the cinema.", "She doesn't went to the cinema."], 0, "went → didn't go."),
    Q("Negatif dari “They were happy.”", ["They weren't happy.", "They didn't happy.", "They didn't were happy.", "They wasn't happy."], 0, "be → weren't."),
    Q("“Where ___?” “I went to Prague.”", ["did you go", "did you went", "you went", "were you go"], 0, "did + S + V1."),
    Q("“___ did you go with?” “With my friend.”", ["Who", "What", "How", "When"], 0, "Menanyakan orang."),
    Q("“How did you get there?” Jawaban yang cocok…", ["By plane.", "Last weekend.", "It was fantastic.", "With my sister."], 0, "How = cara."),
    Q("“___ did it cost?” “$200 million.”", ["How much", "How many", "What much", "How"], 0, "Harga → How much."),
    Q("People ___ rollerblades 500 years ago.", ["didn't have", "hadn't have", "didn't had", "weren't have"], 0, "didn't + have."),
    Q("Tolkien ___ a professor at Cambridge. He was a professor at Oxford.", ["wasn't", "didn't", "weren't", "didn't was"], 0, "a professor = kata benda → be."),
    Q("V2 dari <em>give, find, drink</em>…", ["gave, found, drank", "gived, finded, drinked", "gave, found, drunk", "given, found, drank"], 0, "Ketiganya irregular."),
    Q("Film yang membuat penonton takut disebut…", ["a horror film", "a comedy", "a musical", "a love story"], 0, "horror film = film horor, biasanya frightening."),
    Q("Lawan kata dari <em>interesting</em>…", ["boring", "exciting", "enjoyable", "funny"], 0, "boring = membosankan."),
    Q("“Why don't we have a drink first?” Maksudnya…", ["mengusulkan minum dulu", "menanyakan alasan tidak minum", "melarang minum", "menolak ajakan"], 0, "Why don't we + V1 = usulan."),
    Q("Let's ___ at eight o'clock.", ["meet", "to meet", "meeting", "met"], 0, "Let's + V1."),
    Q("“What's on at the cinema?” artinya…", ["Film apa yang sedang diputar?", "Apa yang ada di atas bioskop?", "Jam berapa bioskop buka?", "Di mana bioskopnya?"], 0, "be on = diputar/tayang."),
    Q("“I don't really like that sort of thing.” dipakai untuk…", ["menolak usulan dengan halus", "menyetujui usulan", "menanyakan jadwal", "memuji film"], 0, "Lebih halus daripada “I hate it”."),
    Q("Pertanyaan yang tepat untuk jawaban “I thought it was brilliant.”", ["What did you think of it?", "Who was in it?", "When did you see it?", "Who was it by?"], 0, "think of = pendapat tentang."),
    Q("“Who ___ The Lord of the Rings?” “J.R.R. Tolkien.”", ["wrote", "did write", "did wrote", "was write"], 0, "Menanyakan subjek → V2 langsung, tanpa did.")
  ],
  ringkasan: `*RANGKUMAN P10 BAHASA INGGRIS: PAST SIMPLE NEGATIVE & QUESTIONS*
1️⃣ Negatif: didn't + V1 → He didn't live in Poland (bukan didn't lived).
2️⃣ Pertanyaan: Did + S + V1? / Where did he go? / When did he die?
3️⃣ Jawaban singkat: Yes, they did. / No, they didn't.
4️⃣ be tidak memakai did: Was he happy? They weren't at home.
5️⃣ Film: horror, comedy, love story, musical, action, science fiction • frightening, exciting, boring, silly.
6️⃣ Mengajak: Let's + V1 • Why don't we + V1? • How about + noun? • What's on? What time is it on?`
};
