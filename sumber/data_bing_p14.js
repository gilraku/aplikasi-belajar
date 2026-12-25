// Bahasa Inggris — Pertemuan 14: New Cutting Edge Elementary, Module 12 "A weekend away" (halaman 104–111)
const { Q, ex, T, F } = require("./bing_uas_util.js");
const LAB = require("./lab_bing_uas.js");
module.exports = {
  id: "p14", nomor: 14, judul: "Module 12: Future Tense (be going to, want to, would like to)", ujian: "UAS",
  hero: {
    badge: "New Cutting Edge Elementary • Module 12",
    title: "Rencana dan Keinginan",
    text: "Membicarakan masa depan dengan <strong>be going to</strong> (rencana), <strong>want to</strong> (ingin), dan <strong>would like to</strong> (ingin, lebih halus). Ditambah <strong>saran dan tawaran</strong>, kegiatan akhir pekan, serta <strong>cuaca</strong>."
  },
  cheatsheet: [
    { type: "callout", tone: "tip", heading: "Tiga tingkat kepastian", html: "<em>I<strong>'m going to</strong> study tonight</em> = sudah diputuskan. <em>I <strong>want to</strong> study tonight</em> = ingin. <em>I<strong>'d like to</strong> study tonight</em> = ingin, lebih halus. Ketiganya diikuti <strong>V1</strong>." },
    T("Interaktif 1 • Future", "be going to, want to, would like to", ["", "Positif", "Negatif", "Pertanyaan"],
      [["be going to (rencana)", "I'm going to stay at home.<br>She's going to stay at home.", "I'm not going to stay …<br>She isn't going to stay …", "Are you going to stay …?<br>What are you going to do?"], ["want to (ingin)", "I want to go out.<br>She wants to go out.", "I don't want to go out.<br>She doesn't want to …", "Do you want to go out?<br>What does she want to do?"], ["would like to (ingin, sopan)", "I'd like to go away.<br>She'd like to go away.", "I wouldn't like to go away.", "Would you like to go away?<br>Where would you like to go?"]],
      [{ label: "Yang berubah", target: "row", row: 0, title: "Hanya bagian be yang berubah", text: "am/is/are mengikuti subjek; <em>going to</em> tetap. Pada <em>want</em> yang berubah <em>want/wants</em>. Pada <em>would like</em> tidak ada yang berubah." },
        { label: "Dengan go", target: "row", row: 0, title: "going to go → going", text: "<em>I'm going to go out</em> benar, tetapi biasanya dipendekkan: <em>I'm <strong>going</strong> out this weekend.</em>" },
        { label: "Dengan kata benda", target: "row", row: 2, title: "Tanpa to", text: "<em>I'd like <strong>a coffee</strong>. I want <strong>a new bike</strong>.</em> <em>to</em> hanya dipakai sebelum kata kerja." }]),
    T("Interaktif 2 • Real life", "Saran dan Tawaran", ["Fungsi", "Pola", "Contoh"],
      [["Saran", "Let's + V1", "Let's have another drink."], ["Saran", "Shall we + V1 …?", "Shall we ask for the bill?"], ["Saran", "Why don't we + V1 …?", "Why don't we go to the cinema?"], ["Saran", "How about + noun / V-ing …?", "How about a coffee? How about going out?"], ["Tawaran", "I'll + V1", "I'll book the tickets."], ["Tawaran", "Shall I + V1 …?", "Shall I take your jacket?"]],
      [{ label: "we vs I", target: "col", col: 1, title: "Kita bersama atau saya untukmu?", text: "<em>Shall <strong>we</strong> …?</em> = saran, dilakukan bersama. <em>Shall <strong>I</strong> …?</em> = tawaran, saya yang melakukan." }, { label: "How about", target: "row", row: 3, title: "Satu-satunya dengan -ing", text: "<s>How about go out?</s> → <em>How about <strong>going</strong> out?</em> Yang lain diikuti V1." }]),
    T("Interaktif 3 • Cuaca", "What's the weather like?", ["Kata sifat", "Arti", "Bentuk lain"],
      [["sunny", "cerah", "the sun"], ["cloudy", "berawan", "clouds"], ["windy", "berangin", "the wind"], ["foggy", "berkabut", "fog"], ["icy", "ada es/licin", "ice"], ["wet / dry", "basah / kering", "It's raining. (rain)"], ["cold / cool / warm / hot", "dingin / sejuk / hangat / panas", "It's snowing. (snow)"]],
      [{ label: "Dua pola", target: "col", col: 0, title: "It's sunny vs It's raining", text: "Kata sifat: <em>It's <strong>sunny</strong>.</em> Kata kerja: <em>It's <strong>raining / snowing</strong>.</em> Lampau: <em>It <strong>was</strong> sunny. It <strong>rained</strong>.</em>" }]),
    { type: "list", label: "Ringkas • Kolokasi", title: "Kegiatan Akhir Pekan", groups: [
      { title: "go", tone: "sky", items: ["go swimming / shopping (go + -ing)", "go for a walk / a meal", "go to the gym / the country / a concert", "go out with friends", "go away for the weekend"] },
      { title: "have", tone: "amber", items: ["have a party", "have a barbecue", "have a good time"] },
      { title: "do", tone: "emerald", items: ["do the housework = pekerjaan rumah tangga", "do the shopping = belanja kebutuhan", "do some sport"] },
      { title: "stay / play", tone: "violet", items: ["stay at home / in bed", "stay with relatives (pakai with)", "play tennis / football", "play computer games"] }
    ] }
  ],
  simulator: [
    LAB.EN_P14,
    ex("Latihan 1 • Lengkapi Pertanyaannya", "Kata Bantu Mana yang Tepat?", ["Pertanyaan", "Kata bantu"], ["Are", "are", "Do", "do", "Would", "would"], [
      ["___ you going to go away this weekend?", "Are"], ["Where ___ you going to stay?", "are"], ["___ you want to go shopping?", "Do"], ["What ___ you want to buy?", "do"], ["___ you like to go to the cinema?", "Would", "would like to."], ["What film ___ you like to see?", "would"], ["___ you going to do any housework?", "Are"], ["Who ___ you like to invite to your party?", "would"]
    ]),
    ex("Latihan 2 • Yang Tidak Cocok", "Kolokasi Mana yang Salah?", ["Kelompok", "Yang salah"], ["play sport", "do a party", "stay relatives", "have the gym", "go school"], [
      ["play tennis / play football / play sport", "play sport", "Yang benar: do some sport."], ["do the housework / do the shopping / do a party", "do a party", "Yang benar: have a party."], ["stay in bed / stay at home / stay relatives", "stay relatives", "Yang benar: stay with relatives."], ["have a barbecue / have a party / have the gym", "have the gym", "Yang benar: go to the gym."], ["go swimming / go for a walk / go school", "go school", "Yang benar: go to school."]
    ]),
    ex("Latihan 3 • Saran atau Tawaran?", "Lengkapi Kalimatnya", ["Kalimat", "Jawaban"], ["Let's", "How about", "Shall I", "Shall we", "Why don't we", "I'll"], [
      ["___ a coffee? (saran + kata benda)", "How about"], ["___ take your jacket? (menawarkan bantuan, bertanya)", "Shall I"], ["___ ask for the bill? (kita, 2 kata)", "Shall we"], ["___ take you home. (tawaran, pernyataan)", "I'll"], ["___ go to the cinema? (Mengapa kita tidak …)", "Why don't we"], ["___ have another drink. (Ayo …)", "Let's", "Let's tidak diakhiri tanda tanya."], ["___ call you tomorrow? (saya, bertanya)", "Shall I"], ["___ going for a walk? (diikuti -ing)", "How about"]
    ]),
    ex("Latihan 4 • Cuaca", "Pilih Kata Cuaca yang Tepat", ["Situasi", "Kata"], ["sunny", "cloudy", "windy", "foggy", "snowing", "raining", "icy", "hot"], [
      ["Langit penuh awan.", "cloudy"], ["You can't see very far.", "foggy", "Kabut membuat jarak pandang pendek."], ["Take your umbrella. It's ___.", "raining"], ["The streets are white. It's ___.", "snowing"], ["Be careful, the road is ___.", "icy", "Jalan licin karena es."], ["The sun is shining. It's ___.", "sunny"], ["Hold your hat! It's very ___.", "windy"], ["It's 38°C. It's very ___.", "hot"]
    ])
  ],
  flashcards: [
    F("Grammar", "be going to dipakai untuk?", "Rencana atau niat yang sudah diputuskan: I'm going to study law."), F("Grammar", "want to vs would like to?", "Sama-sama ingin; would like to lebih halus dan sopan."), F("Grammar", "She ___ to visit us. (want)", "wants. Subjek she → -s."), F("Grammar", "Mengapa I'm going out this weekend, bukan going to go out?", "Dua-duanya benar; dengan go biasanya dipendekkan."), F("Grammar", "'d dalam I'd like?", "would. Negatif: wouldn't."),
    F("Jebakan", "What you want to do?", "What do you want to do?"), F("Jebakan", "I'd like go home?", "I'd like to go home."), F("Ungkapan", "Shall we …? vs Shall I …?", "we = saran bersama; I = menawarkan bantuan."), F("Ungkapan", "How about + ?", "Kata benda atau V-ing: How about a coffee? How about going out?"), F("Ungkapan", "Let's + ?", "V1: Let's go."),
    F("Kolokasi", "party, housework, walk: kata kerjanya?", "have a party; do the housework; go for a walk."), F("Cuaca", "foggy, icy, cloudy, windy?", "berkabut; licin karena es; berawan; berangin."), F("Cuaca", "What's the weather like?", "Bagaimana cuacanya? Jawab: It's sunny. / It's raining."), F("Kosakata", "season; spring, summer, autumn, winter?", "musim; semi, panas, gugur, dingin.")
  ],
  quiz: [
    Q("I ___ to stay at home tonight.", ["'m going", "going", "go", "'m go"], 0, "be + going to + V1."),
    Q("Lena ___ study law at university.", ["is going to", "going to", "is going", "goes to"], 0, "be + going to + V1."),
    Q("What ___ you want to do tonight?", ["do", "are", "would", "does"], 0, "want → do/does."),
    Q("What ___ you like for your birthday?", ["would", "do", "are", "will"], 0, "Menawarkan: would you like …?"),
    Q("Miko ___ visit us this weekend.", ["wants to", "want to", "wants", "is want to"], 0, "he/she → wants to."),
    Q("I'd like ___ for a long walk tomorrow.", ["to go", "go", "going", "to going"], 0, "would like + to + V1."),
    Q("We ___ go away this weekend. We haven't got any money.", ["aren't going to", "don't going to", "not going to", "aren't going"], 0, "Negatif be: aren't going to + V1."),
    Q("Makna <em>I'm going to buy a bike</em>…", ["sudah berencana membeli", "sedang membeli", "sudah membeli", "tidak mau membeli"], 0, "Rencana masa depan."),
    Q("Paling sopan…", ["I'd like a coffee, please.", "I want a coffee.", "Give me a coffee.", "I'm wanting a coffee."], 0, "would like lebih halus."),
    Q("How about ___ to the cinema?", ["going", "go", "to go", "we go"], 0, "How about + V-ing."),
    Q("“___ I carry your bag?” (menawarkan)", ["Shall", "Do", "Am", "Let's"], 0, "Shall I …? = tawaran."),
    Q("Let's ___ another drink.", ["have", "having", "to have", "has"], 0, "Let's + V1."),
    Q("Why ___ we meet at the station?", ["don't", "not", "aren't", "doesn't"], 0, "Why don't we + V1?"),
    Q("“It's raining.” “___ get an umbrella.”", ["I'll", "I'd", "I'm", "I"], 0, "Tawaran spontan → I'll."),
    Q("We're going to ___ a barbecue.", ["have", "do", "make", "go"], 0, "have a barbecue."),
    Q("I need to ___ the housework.", ["do", "make", "have", "go"], 0, "do the housework."),
    Q("We're going to ___ relatives.", ["stay with", "stay", "stay at", "stay in"], 0, "stay with + orang."),
    Q("“What's the weather like?” Jawaban yang tepat…", ["It's cloudy.", "I like it.", "It's cloud.", "It likes rain."], 0, "is … like? = bagaimana keadaannya."),
    Q("You can't see anything. It's very ___.", ["foggy", "icy", "sunny", "dry"], 0, "Kabut."),
    Q("Kepanjangan 'd pada <em>I'd like to go</em>…", ["would", "had", "did", "do"], 0, "I would like."),
    Q("Kalimat yang benar…", ["Where are you going on holiday?", "Where you are going on holiday?", "Where do you going on holiday?", "Where you going on holiday?"], 0, "be sebelum subjek.")
  ],
  ringkasan: `*RANGKUMAN P14 BAHASA INGGRIS: FUTURE*
1️⃣ be going to + V1 = rencana: I'm going to study. / Are you going to study?
2️⃣ want to + V1 = ingin (she wants to). would like to + V1 = ingin, lebih sopan (I'd like to).
3️⃣ Dengan go biasanya cukup: I'm going out tonight.
4️⃣ Saran: Let's / Shall we / Why don't we + V1 • How about + noun/V-ing.
5️⃣ Tawaran: I'll + V1 • Shall I + V1?
6️⃣ have a party • do the housework • go for a walk • stay with relatives.
7️⃣ Cuaca: It's sunny / foggy / icy • It's raining / snowing.
📌 will untuk prediksi ada di P15.`
};
