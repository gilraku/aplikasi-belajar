// Bahasa Inggris — Pertemuan 13: New Cutting Edge Elementary, Module 11 "The world around us" (halaman 96–103)
const { Q, ex, T, F } = require("./bing_uas_util.js");
const LAB = require("./lab_bing_uas.js");
module.exports = {
  id: "p13", nomor: 13, judul: "Module 11: WH Questions (Question Words, can/can't, Articles)", ujian: "UAS",
  hero: {
    badge: "New Cutting Edge Elementary • Module 11",
    title: "Kata Tanya untuk Segala Hal",
    text: "Kata tanya dua kata seperti <strong>How far, How often, What kind of, Which</strong>; <strong>can/can't</strong> untuk kemampuan; <strong>a, the, atau tanpa article</strong>; nama hewan dan alam; serta membaca <strong>angka besar</strong>."
  },
  cheatsheet: [
    { type: "callout", tone: "tip", heading: "Lihat jawabannya, tentukan kata tanyanya", html: "Kalau jawabannya jarak → <em>How far</em>. Lama waktu → <em>How long</em>. Frekuensi → <em>How often</em>. Kecepatan → <em>How fast</em>. Pilihan terbatas → <em>Which</em>." },
    T("Interaktif 1 • Kata tanya", "Question Words dan Jawabannya", ["Kata tanya", "Menanyakan", "Contoh jawaban"],
      [["Who", "orang", "My brother."], ["What", "benda/hal (kemungkinan banyak)", "Grass and leaves."], ["Which + noun", "pilihan (kemungkinan sedikit)", "Coffee."], ["What kind of + noun", "jenis", "Rock and pop."], ["Where / When / Why", "tempat / waktu / alasan", "In Asia. / In 1998. / Because it's hot."], ["How", "cara", "By bus."], ["How far", "jarak", "Ten kilometres."], ["How long", "lama waktu", "Three hours."], ["How often", "frekuensi", "Every day."], ["How fast", "kecepatan", "Forty kilometres an hour."], ["How tall / How old", "tinggi / umur", "Ten metres. / Six years old."], ["How many + jamak", "jumlah (countable)", "Two cats."], ["How much (+ uncountable)", "jumlah (uncountable), harga, berat", "Two litres. / £25."]],
      [{ label: "What vs Which", target: "row", row: 2, title: "Banyak atau sedikit kemungkinan?", text: "<em><strong>What</strong> is your dog's name?</em> (bebas) • <em><strong>Which</strong> do you like best, dogs or cats?</em> (hanya dua)." },
        { label: "Jebakan long/often", target: "row", row: 8, title: "How long atau How often", text: "<em>for two hours</em> → How long. <em>twice a week</em> → How often." }, { label: "How far", target: "row", row: 6, title: "Jarak dengan it", text: "<em>How far is <strong>it</strong> from the earth to the sun?</em>" }]),
    T("Interaktif 2 • Susunan", "Setelah Kata Tanya, Lalu Apa?", ["Jenis", "Susunan", "Contoh"],
      [["be", "Wh- + am/is/are/was/were + S", "How old is your house?"], ["Kata kerja lain (present)", "Wh- + do/does + S + V1", "How often do you go swimming?"], ["Kata kerja lain (past)", "Wh- + did + S + V1", "When did France win the World Cup?"], ["can", "Wh- + can + S + V1", "How fast can you type?"], ["Menanyakan subjek", "Wh- + kata kerja langsung", "Which animals can't jump? Who wrote it?"]],
      [{ label: "Noun ikut di depan", target: "row", row: 1, title: "How many cups of coffee do you drink?", text: "Kata benda menempel pada kata tanya, baru <em>do/does</em>: <em>How many <strong>cups</strong> do you drink?</em>, bukan <s>How many do you drink cups?</s>" }]),
    T("Interaktif 3 • Article", "a, the, atau Tanpa Article?", ["Pakai", "Kapan", "Contoh"],
      [["a / an", "disebut pertama kali, atau tidak tertentu yang mana", "We've got <strong>a</strong> dog and <strong>a</strong> cat."], ["the", "tertentu; pendengar tahu yang mana", "<strong>The</strong> dog next door is unhappy."], ["— (tanpa)", "membicarakan sesuatu secara umum (jamak/uncountable)", "Dogs don't like cats."]],
      [{ label: "Umum = tanpa the", target: "row", row: 2, title: "Kesalahan paling sering", text: "<em>I love dogs</em> = saya suka anjing (semua anjing). <em>I love <strong>the</strong> dogs</em> = saya suka anjing-anjing tertentu itu." }]),
    T("Interaktif 4 • Angka", "Membaca Angka dan Satuan", ["Ditulis", "Dibaca"],
      [["505", "five hundred <strong>and</strong> five"], ["5,000", "five thousand"], ["500,000", "five hundred thousand"], ["5,000,000", "five million"], ["5,000,000,000", "five billion"], ["5.5", "five <strong>point</strong> five"], ["50 kph", "fifty kilometres per hour"], ["500 kg", "five hundred kilos"], ["1 m 55 cm", "one metre fifty-five centimetres"], ["10%", "ten per cent"]],
      [{ label: "Tanpa -s", target: "row", row: 3, title: "five million, bukan five millions", text: "<em>hundred, thousand, million</em> tidak memakai -s setelah angka. Dengan <em>of</em> tanpa angka, memakai -s: <em>millions of people</em>." }])
  ],
  simulator: [
    LAB.TANYA_P13,
    LAB.ANGKA_P13,
    ex("Latihan 1 • Pilih Kata Tanya", "Kata Tanya Mana yang Tepat?", ["Pertanyaan", "Kata tanya"], ["What", "Which", "How much", "How many", "How long", "How often", "How fast", "How far"], [
      ["___ do kangaroos eat?", "What", "Kemungkinan jawabannya banyak."], ["___ water do people need to drink every day?", "How much", "water uncountable."], ["___ do you like best, dogs or cats?", "Which", "Hanya dua pilihan."], ["___ pets have you got?", "How many"], ["___ do elephants usually live?", "How long", "Lama hidup."], ["___ do you need to feed a baby?", "How often"], ["___ does the average person walk?", "How fast", "Kecepatan berjalan."], ["___ can you swim? Two kilometres.", "How far"], ["___ do you go swimming? Once a week.", "How often"], ["___ is your dog's name?", "What"]
    ]),
    ex("Latihan 2 • Kuis Pengetahuan Umum", "Lengkapi Kata Tanyanya", ["Pertanyaan", "Kata tanya"], ["How many", "What", "How far", "Where", "When"], [
      ["___ planets are there in our solar system? (eight)", "How many"], ["___ is chow mein? (a Chinese food)", "What"], ["___ litres of blood are there in the average body? (five to six)", "How many", "litres bisa dihitung, walaupun blood tidak."], ["___ is it from the earth to the sun? (150 million kilometres)", "How far"], ["___ is the holy city of Mecca? (Saudi Arabia)", "Where"], ["___ did France first win the football World Cup? (1998)", "When"], ["___ kilometres are there in one mile? (1.6)", "How many"], ["___ was Arnold Schwarzenegger born? (Austria)", "Where"], ["___ official languages does Switzerland have? (four)", "How many"]
    ]),
    ex("Latihan 3 • Article", "a, the, atau tanpa article?", ["Kalimat", "Article"], ["a", "the", "— (tanpa)"], [
      ["I haven't got ___ pet.", "a"], ["___ rabbits are popular pets in my country.", "— (tanpa)", "Kelinci secara umum."], ["I learnt to ride ___ horse when I was young.", "a"], ["I was frightened of ___ dogs when I was a small child.", "— (tanpa)"], ["We stayed in ___ brilliant hotel.", "a", "Pertama kali disebut."], ["Well, ___ hotel had a swimming pool.", "the", "Hotel yang tadi disebut."], ["___ children loved it. (anak-anak kami)", "the", "Tertentu: anak-anak si pembicara."], ["There's a spider in ___ bath!", "the", "Bak mandi di rumah itu, sudah jelas."], ["I hate ___ spiders.", "— (tanpa)"], ["I'm allergic to ___ cats.", "— (tanpa)"]
    ]),
    ex("Latihan 4 • can / can't", "Apa yang Bisa Dilakukan?", ["Kalimat", "Jawaban"], ["can", "can't"], [
      ["Elephants ___ jump.", "can't"], ["Chimpanzees ___ learn sign language.", "can"], ["Snails ___ sleep for a very long time.", "can"], ["Kangaroos ___ walk backwards.", "can't"], ["Newborn babies ___ walk.", "can't"], ["Dolphins ___ swim very fast.", "can"]
    ])
  ],
  flashcards: [
    F("Kata tanya", "How far, How long, How often, How fast?", "Jarak; lama waktu; seberapa sering; kecepatan."), F("Kata tanya", "What vs Which?", "What: kemungkinan jawaban banyak. Which: pilihan sedikit/terbatas."), F("Kata tanya", "What kind of music do you like?", "Jenis musik apa: rock, jazz, pop."), F("Kata tanya", "How much vs How many?", "How much: uncountable (water, money). How many: countable jamak (pets)."),
    F("Susunan", "Kata acak: often / you / how / do / swim?", "How often do you swim?"), F("Susunan", "Who wrote War and Peace? Mengapa tanpa did?", "Who adalah subjeknya, jadi kata kerjanya langsung V2."), F("Article", "I love dogs atau I love the dogs?", "Umum: I love dogs."), F("Article", "a hotel … ___ hotel?", "the hotel: penyebutan kedua."), F("Pelafalan", "the sebelum bunyi vokal?", "Dibaca /ði/: the earth, the end, the afternoon."),
    F("Angka", "250,000?", "two hundred and fifty thousand."), F("Angka", "99.9?", "ninety-nine point nine."), F("Kosakata", "snail, donkey, ant, whale?", "siput; keledai; semut; paus."), F("Kosakata", "volcano, lake, river, the earth?", "gunung berapi; danau; sungai; bumi."), F("Ungkapan", "I've got no idea.", "Saya sama sekali tidak tahu.")
  ],
  quiz: [
    Q("“___ is it from Solo to Jakarta?” “About 530 kilometres.”", ["How far", "How long", "How much", "How fast"], 0, "Jarak → How far."),
    Q("“___ do you go to the dentist?” “Twice a year.”", ["How often", "How long", "How many", "When"], 0, "Frekuensi → How often."),
    Q("“___ does the journey take?” “Three hours.”", ["How long", "How far", "How often", "How fast"], 0, "Lama waktu → How long."),
    Q("“___ can a cheetah run?” “100 kilometres an hour.”", ["How fast", "How far", "How long", "How tall"], 0, "Kecepatan → How fast."),
    Q("___ do you like best, coffee or tea?", ["Which", "What kind", "How", "Who"], 0, "Pilihan terbatas → Which."),
    Q("___ music do you listen to?", ["What kind of", "What kind", "Which kind is", "How many"], 0, "What kind of + noun."),
    Q("___ sugar do you take in your coffee?", ["How much", "How many", "How often", "What many"], 0, "sugar uncountable."),
    Q("___ cousins have you got?", ["How many", "How much", "How old", "What"], 0, "cousins countable."),
    Q("Susunan yang benar…", ["How many hours do you sleep?", "How many do you sleep hours?", "How many hours you sleep?", "How many hours sleep you?"], 0, "Noun menempel pada How many, lalu do + S + V1."),
    Q("“___ is the Eiffel Tower?” “330 metres.”", ["How tall", "How long", "How far", "How old"], 0, "Tinggi → How tall."),
    Q("Kalimat yang berarti “Saya suka kucing (secara umum)”…", ["I love cats.", "I love the cats.", "I love a cats.", "I love cat."], 0, "Umum → jamak tanpa article."),
    Q("We've got a dog and a cat. ___ dog is very friendly.", ["The", "A", "—", "An"], 0, "Sudah disebut → the."),
    Q("Elephants ___ jump.", ["can't", "don't can", "aren't can", "can't to"], 0, "can't + V1."),
    Q("“Can you play chess?” Jawaban yang benar…", ["Yes, but not very well.", "Yes, I play can.", "Yes, I do can.", "No, I don't can."], 0, "Contoh jawaban dari modul."),
    Q("“5,000,000” dibaca…", ["five million", "five millions", "five billion", "five thousand"], 0, "Tanpa -s setelah angka."),
    Q("“505” dibaca (British)…", ["five hundred and five", "five hundreds five", "fifty five", "five oh hundred five"], 0, "and sebelum satuan."),
    Q("“5.5” dibaca…", ["five point five", "five comma five", "five dot five", "fifty-five"], 0, "Titik desimal = point."),
    Q("“40 kph” dibaca…", ["forty kilometres per hour", "forty kilos per hour", "fourteen kilometres per hour", "forty kilometres for hour"], 0, "kph = kilometres per hour."),
    Q("Kata <em>the</em> dibaca /ði/ pada…", ["the end", "the beginning", "the left", "the sun"], 0, "Sebelum bunyi vokal."),
    Q("Yang bukan <em>geographical feature</em>…", ["a donkey", "a river", "a lake", "a mountain"], 0, "donkey = keledai, hewan."),
    Q("“Who ___ this book?” “Leo Tolstoy.”", ["wrote", "did write", "did wrote", "writes did"], 0, "Menanyakan subjek → tanpa did.")
  ],
  ringkasan: `*RANGKUMAN P13 BAHASA INGGRIS: WH QUESTIONS*
1️⃣ How far = jarak • How long = lama • How often = frekuensi • How fast = kecepatan • How tall = tinggi.
2️⃣ What = banyak kemungkinan • Which = pilihan terbatas • What kind of = jenis.
3️⃣ How many + jamak • How much + uncountable/harga.
4️⃣ Susunan: Wh- (+ noun) + do/does/did/can/be + S + V1.
5️⃣ Article: a = pertama disebut • the = tertentu • tanpa article = umum (I love dogs).
6️⃣ Angka: 505 five hundred and five • 5.5 five point five • five million (tanpa -s).`
};
