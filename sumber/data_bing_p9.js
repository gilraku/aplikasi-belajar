// Bahasa Inggris — Pertemuan 9: New Cutting Edge Elementary, Module 7 "Extraordinary lives" (halaman 60–67)
const { Q, ex, T, F } = require("./bing_uas_util.js");
const LAB = require("./lab_bing_uas.js");
module.exports = {
  id: "p9", nomor: 9, judul: "Module 7: Past Tense (was/were, Regular & Irregular Verbs)", ujian: "UAS",
  hero: {
    badge: "New Cutting Edge Elementary • Module 7",
    title: "Bercerita tentang Masa Lalu",
    text: "<strong>was / were</strong> untuk keadaan di masa lampau, <strong>V2 regular dan irregular</strong> untuk kejadian yang sudah selesai, cara membaca <strong>tahun, dekade, abad, dan tanggal</strong>, serta keterangan waktu seperti <em>last year</em> dan <em>ten years ago</em>."
  },
  cheatsheet: [
    { type: "callout", tone: "tip", heading: "Dua pola, jangan dicampur", html: "<strong>be</strong> → <strong>was / were</strong>: <em>He <strong>was</strong> a student.</em><br><strong>Kata kerja lain</strong> → <strong>V2</strong>: <em>He <strong>studied</strong> physics.</em><br>Keduanya tidak dipakai bersamaan: <s>He was studied physics</s>, <s>He was go to school</s>." },
    T("Interaktif 1 • was / were", "Bentuk Lampau dari be", ["Subjek", "Positif", "Negatif", "Pertanyaan"],
      [["I / he / she / it", "was", "wasn't", "Was he …?"], ["you / we / they", "were", "weren't", "Were they …?"]],
      [{ label: "Asalnya", target: "col", col: 1, title: "am, is → was; are → were", text: "Kalau di present memakai <em>am</em> atau <em>is</em>, lampaunya <strong>was</strong>. Kalau <em>are</em>, lampaunya <strong>were</strong>." },
        { label: "Jebakan born", target: "row", row: 0, title: "Lahir selalu lampau", text: "<em>I <strong>was</strong> born in 2005.</em> Bukan <s>I born</s> dan bukan <s>I am born</s>. Bertanya: <em>Where <strong>were</strong> you born?</em>" }]),
    T("Interaktif 2 • Ejaan -ed", "Regular Verb: Cara Menambah -ed", ["Akhir kata kerja", "Aturan", "Contoh"],
      [["Kebanyakan", "+ ed", "open → opened, work → worked, watch → watched"], ["-e", "+ d", "live → lived, decide → decided, die → died"], ["konsonan + vokal + konsonan", "gandakan huruf akhir + ed", "stop → stopped, plan → planned"], ["vokal + y", "+ ed", "play → played, stay → stayed"], ["konsonan + y", "y → ied", "study → studied, try → tried"]],
      [{ label: "Jebakan y", target: "row", row: 4, title: "Lihat huruf sebelum y", text: "<em>stu<strong>d</strong>y</em>: huruf sebelum y konsonan → <em>studied</em>. <em>pl<strong>a</strong>y</em>: vokal → <em>played</em>, bukan <s>plaied</s>." },
        { label: "Bunyi -ed", target: "row", row: 0, title: "Kapan -ed menambah suku kata?", text: "Hanya kalau kata kerjanya berakhir bunyi /t/ atau /d/: <em>want-ed, need-ed, decid-ed</em>. Selain itu tidak: <em>worked</em> satu suku kata." }]),
    T("Interaktif 3 • Irregular", "Irregular Verb di Module 7", ["V1", "V2", "Arti", "Contoh"],
      [["go", "went", "pergi", "He went to school in London."], ["have", "had", "mempunyai", "He had an idea."], ["get", "got", "mendapat", "She got a job."], ["make", "made", "membuat", "He made a computer."], ["leave", "left", "meninggalkan", "I left school at 18."], ["become", "became", "menjadi", "She became a singer."], ["write", "wrote", "menulis", "He wrote an article."], ["take", "took", "membawa/mengambil", "They took her for a walk."], ["begin", "began", "mulai", "He began to sell it."], ["win", "won", "menang", "He won a prize."], ["steal", "stole", "mencuri", "He stole the idea."], ["come", "came", "datang", "They came back."], ["meet", "met", "bertemu", "They met in Moscow."], ["find", "found", "menemukan", "Some people found her."], ["speak", "spoke", "berbicara", "She spoke Russian."], ["buy", "bought", "membeli", "I bought some jeans."], ["can", "could", "bisa", "She could call him."]],
      [{ label: "Polanya", target: "col", col: 1, title: "Tidak ada -ed", text: "Irregular harus dihafal. Kesalahan umum: <s>goed, writed, taked, buyed</s>." }, { label: "V2 sama untuk semua", target: "col", col: 3, title: "Tanpa -s", text: "<em>I went, she went, they went.</em> Tidak ada <s>she wents</s>." }]),
    T("Interaktif 4 • Keterangan waktu", "in, on, last, ago, when", ["Pakai", "Untuk", "Contoh"],
      [["in", "tahun, bulan, dekade, abad", "in 1989, in August, in the 1960s, in the twentieth century"], ["on", "tanggal dan hari", "on May 16th, on Tuesday"], ["from … to …", "rentang", "from 1939 to 1945"], ["last (tanpa preposisi)", "waktu terakhir yang lewat", "last night, last week, last August"], ["… ago", "sekian waktu yang lalu", "ten minutes ago, two weeks ago"], ["yesterday", "kemarin", "yesterday, yesterday morning"], ["when + kalimat", "ketika", "when I was twelve"]],
      [{ label: "Jebakan last", target: "row", row: 3, title: "Bukan “in last year”", text: "<em>last</em> dan <em>yesterday</em> tidak memakai preposisi: <em>We met last year</em>, bukan <s>in last year</s>. Juga <s>yesterday night</s> → <em>last night</em>." },
        { label: "Letak ago", target: "row", row: 4, title: "ago di belakang", text: "<em>two weeks <strong>ago</strong></em>, bukan <s>ago two weeks</s>." }])
  ],
  simulator: [
    LAB.EN_P9,
    LAB.ANGKA_P9,
    ex("Latihan 1 • was / were", "Lengkapi dengan was atau were", ["Kalimat", "Jawaban"], ["was", "were", "wasn't", "weren't"], [
      ["Where ___ your parents born?", "were", "your parents = they."], ["What ___ the name of your first teacher?", "was", "the name = it."], ["How old were you when your sister ___ born?", "was"], ["The Beatles ___ from Liverpool.", "were", "The Beatles = they."],
      ["Beethoven ___ born deaf. He became deaf later.", "wasn't", "Ia tuli belakangan, bukan sejak lahir."], ["Marie Curie ___ French. She was Polish.", "wasn't"], ["Laurel and Hardy ___ singers. They were comedians.", "weren't"], ["___ you frightened of dogs when you were small?", "were", "you → were."]
    ]),
    ex("Latihan 2 • Ejaan -ed", "Kelompokkan Kata Kerja Menurut Aturannya", ["Kata kerja", "Aturan"], ["+ ed", "+ d", "gandakan + ed", "y → ied"], [
      ["watch", "+ ed", "watched"], ["try", "y → ied", "tried"], ["hate", "+ d", "hated"], ["cook", "+ ed", "cooked"], ["stop", "gandakan + ed", "stopped"], ["close", "+ d", "closed"], ["finish", "+ ed", "finished"], ["stay", "+ ed", "stayed: huruf sebelum y adalah vokal"], ["study", "y → ied", "studied"], ["plan", "gandakan + ed", "planned"]
    ]),
    ex("Latihan 3 • Satu Kata yang Hilang", "Pilih Kata yang Melengkapi", ["Kalimat", "Jawaban"], ["when", "ago", "last", "yesterday", "in", "on", "were"], [
      ["The concert started half an hour ___.", "ago"], ["I telephoned Jim ___ morning.", "yesterday", "yesterday morning = kemarin pagi."], ["We were in class together ___ year.", "last"], ["She came to Spain ___ 2003.", "in", "Tahun → in."],
      ["My birthday is ___ May 16th.", "on", "Tanggal → on."], ["I went to Bali ___ I was twenty.", "when"], ["We took the photograph when we ___ on holiday.", "were"]
    ]),
    { type: "reveal", label: "Latihan 4 • Urutan Waktu", title: "Dari yang Paling Dekat dengan Sekarang (anggap kamu berumur 20 tahun)", cols: 2, items: [
      { prompt: "1. paling dekat", answer: "ten minutes ago", reason: "sepuluh menit yang lalu" }, { prompt: "2.", answer: "last night", reason: "tadi malam" }, { prompt: "3.", answer: "yesterday morning", reason: "kemarin pagi, sebelum tadi malam" }, { prompt: "4.", answer: "two weeks ago", reason: "dua minggu yang lalu" },
      { prompt: "5.", answer: "last month", reason: "bulan lalu" }, { prompt: "6.", answer: "last year", reason: "tahun lalu" }, { prompt: "7.", answer: "when I was twelve", reason: "waktu berumur 12: delapan tahun yang lalu" }, { prompt: "8. paling jauh", answer: "when I was born", reason: "waktu lahir: dua puluh tahun yang lalu" }
    ] }
  ],
  flashcards: [
    F("Grammar", "Bentuk lampau am, is, are?", "am/is → was; are → were."), F("Grammar", "Kapan memakai past simple?", "Kejadian atau keadaan yang sudah selesai di masa lampau: yesterday, last year, in 1989."),
    F("Jebakan", "I born in 2005?", "Salah → I was born in 2005."), F("Jebakan", "She was went to school?", "Salah → She went to school. was/were tidak dipakai bersama V2."),
    F("Ejaan", "V2 study, play, stop, live?", "studied, played, stopped, lived."), F("Irregular", "V2 go, have, get, make?", "went, had, got, made."), F("Irregular", "V2 leave, become, write, take?", "left, became, wrote, took."), F("Irregular", "V2 begin, win, steal, buy?", "began, won, stole, bought."),
    F("Pelafalan", "Kapan -ed menambah satu suku kata?", "Setelah bunyi /t/ atau /d/: wanted, needed, decided."), F("Waktu", "in, on, atau tanpa preposisi: ___ last week?", "Tanpa preposisi: last week."), F("Waktu", "Dua minggu yang lalu?", "two weeks ago (ago di belakang)."),
    F("Tahun", "Cara membaca 1985 dan 2006?", "nineteen eighty-five; two thousand and six."), F("Abad", "Tahun 1756 termasuk abad ke berapa?", "the eighteenth century (17 + 1 = 18)."), F("Tanggal", "Membaca 7 May?", "the seventh of May, atau May the seventh."), F("Kosakata", "graduate, decide, become?", "lulus (kuliah); memutuskan; menjadi.")
  ],
  quiz: [
    Q("The Beatles ___ school friends.", ["were", "was", "are", "did"], 0, "The Beatles = they → were."),
    Q("Kalimat yang benar…", ["I was born in Solo.", "I born in Solo.", "I am born in Solo.", "I did born in Solo."], 0, "Lahir = be born, selalu bentuk lampau: was/were born."),
    Q("“___ your parents born in Jakarta?”", ["Were", "Was", "Did", "Are"], 0, "your parents = they → Were."),
    Q("Beethoven ___ born deaf. He became deaf later.", ["wasn't", "weren't", "didn't", "isn't"], 0, "Beethoven = he → wasn't. be tidak memakai didn't."),
    Q("V2 dari <em>study</em>…", ["studied", "studyed", "studed", "studyied"], 0, "Konsonan + y → ied."),
    Q("V2 dari <em>stay</em>…", ["stayed", "staied", "stayied", "staid"], 0, "Vokal + y → tambah ed."),
    Q("V2 dari <em>stop</em>…", ["stopped", "stoped", "stopt", "stopied"], 0, "Konsonan + vokal + konsonan → huruf akhir digandakan."),
    Q("When he was eighteen, he ___ school and went to university.", ["left", "leaved", "leave", "was left"], 0, "leave → left."),
    Q("In 1995 he ___ an article for a newspaper.", ["wrote", "writed", "written", "write"], 0, "write → wrote (V2)."),
    Q("Kelompok yang semuanya irregular…", ["go, take, win", "arrive, need, die", "want, share, begin", "love, work, get"], 0, "went, took, won."),
    Q("Kata yang <em>-ed</em>-nya menambah satu suku kata…", ["decided", "worked", "loved", "watched"], 0, "Berakhir bunyi /d/ → decid-ed. Yang lain tidak menambah suku kata."),
    Q("She ___ a job with a large company in 2002.", ["got", "getted", "was got", "gets"], 0, "get → got."),
    Q("I met my best friend ten years ___.", ["ago", "last", "before now", "in"], 0, "Lama waktu + ago."),
    Q("Kalimat lampau yang benar…", ["We went to Bali last year.", "We went to Bali in last year.", "We went to Bali on last year.", "We went to Bali ago year."], 0, "last tidak memakai preposisi."),
    Q("The first landing on the moon was ___ 1969.", ["in", "on", "at", "from"], 0, "Tahun → in."),
    Q("Her birthday is ___ 7th July.", ["on", "in", "at", "from"], 0, "Tanggal → on."),
    Q("“1804” dibaca…", ["eighteen oh four", "eighteen four", "one eight zero four", "eighteen hundred four"], 0, "Dipecah 18 | 04, angka nol dibaca oh."),
    Q("Tahun 1564 termasuk…", ["the sixteenth century", "the fifteenth century", "the fifteen-sixties century", "the fourteenth century"], 0, "15 + 1 = 16."),
    Q("“1970–1979” sama dengan…", ["the nineteen-seventies", "the seventeenth century", "the nineteen-seventy", "the nineteenth century"], 0, "Dekade: the + tahun + s (the 1970s)."),
    Q("“3rd September” diucapkan…", ["the third of September", "three September", "the three of September", "September three of"], 0, "Bilangan urut, the dan of diucapkan."),
    Q("Yesterday I ___ very tired, so I ___ to bed early.", ["was / went", "were / went", "was / go", "did / went"], 0, "Keadaan → was; kejadian → V2 went."),
    Q("Arti <em>graduate</em> dalam “He graduated in 1976”…", ["lulus kuliah", "mendaftar", "pindah", "mengajar"], 0, "graduate = lulus dari universitas.")
  ],
  ringkasan: `*RANGKUMAN P9 BAHASA INGGRIS: PAST TENSE*
1️⃣ be → was (I/he/she/it), were (you/we/they). I was born in …
2️⃣ Kata kerja lain → V2. Sama untuk semua subjek.
3️⃣ Regular: +ed, +d (live), gandakan (stopped), y→ied (studied), tetapi played.
4️⃣ Irregular: went, had, got, made, left, became, wrote, took, began, won, bought.
5️⃣ in 1989 / in May / in the 1960s • on 7th May • last year (tanpa in) • two weeks ago.
6️⃣ 1985 = nineteen eighty-five • 7 May = the seventh of May • 1756 = the 18th century.`
};
