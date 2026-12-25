// Data simulator Bahasa Inggris P9–P15. Aturan bahasanya (V2, -ing, comparative, cara baca angka) ada di web/src/scripts/labs.js.
const SUB = ["I", "You", "He", "She", "We", "They", "My sister"];
const V = (label, v, rest) => ({ label, v, rest });

const EN_P9 = {
  type: "lab-kalimat-en", label: "Lab Bahasa Inggris • Perakit Kalimat", title: "Present ke Past: Kata Kerja Mana yang Berubah?",
  desc: "Pilih subjek, kata kerja, dan bentuk kalimat, lalu bandingkan <em>Present simple</em> dengan <em>Past simple</em>. Bagian yang berubah ditandai kuning.",
  subjects: SUB, tenses: ["past", "pres"], waktu: { past: "yesterday", pres: "every day" },
  verbs: [V("go to school", "go", "to school"), V("work at home", "work", "at home"), V("study maths", "study", "maths"), V("take the bus", "take", "the bus"), V("write a letter", "write", "a letter"), V("arrive late", "arrive", "late"), V("stop for lunch", "stop", "for lunch"),
    { label: "be at home", be: true, sg: "at home", pl: "at home" }, { label: "be a student", be: true, sg: "a student", pl: "students" }],
  start: { sub: "She", vb: 0, form: "pos", tense: "past" }
};
const EN_P10 = {
  type: "lab-kalimat-en", label: "Lab Bahasa Inggris • Perakit Kalimat", title: "didn't dan Did …? Kata Kerjanya Kembali ke V1",
  desc: "Mulai dari kalimat positif, lalu ubah ke negatif dan pertanyaan. Perhatikan V2 yang kembali menjadi V1 begitu ada <em>did</em>, dan kalimat <em>be</em> yang tidak memakai <em>did</em>.",
  subjects: SUB, tenses: ["past"], waktu: { past: "last night" },
  verbs: [V("see a film", "see", "a film"), V("watch TV", "watch", "TV"), V("have dinner at home", "have", "dinner at home"), V("read a book", "read", "a book"), V("buy a ticket", "buy", "a ticket"), V("enjoy the concert", "enjoy", "the concert"), V("sleep well", "sleep", "well"),
    { label: "be at the cinema", be: true, sg: "at the cinema", pl: "at the cinema" }],
  start: { sub: "They", vb: 0, form: "neg" }
};
const EN_P12 = {
  type: "lab-kalimat-en", label: "Lab Bahasa Inggris • Perakit Kalimat", title: "Biasanya atau Sekarang?",
  desc: "Kalimat yang sama dalam <em>Present simple</em> (every day) dan <em>Present continuous</em> (now). Perhatikan juga ejaan <em>-ing</em>-nya.",
  subjects: SUB, tenses: ["cont", "pres"], waktu: { cont: "now", pres: "every day" },
  verbs: [V("wear a suit", "wear", "a suit"), V("sit near the door", "sit", "near the door"), V("drive to work", "drive", "to work"), V("read the news", "read", "the news"), V("study English", "study", "English"), V("get the bus", "get", "the bus"), V("listen to music", "listen", "to music")],
  start: { sub: "She", vb: 0, form: "pos", tense: "cont" }
};
const EN_P14 = {
  type: "lab-kalimat-en", label: "Lab Bahasa Inggris • Perakit Kalimat", title: "going to, want to, would like to",
  desc: "Rencana (<em>going to</em>), keinginan (<em>want to</em>), dan keinginan yang sopan (<em>would like to</em>). Coba kata kerja <em>go</em> di pola <em>going to</em>.",
  subjects: SUB, tenses: ["going", "want", "like"], waktu: { going: "this weekend", want: "this weekend", like: "this weekend" },
  verbs: [V("visit my grandparents", "visit", "my grandparents"), V("have a barbecue", "have", "a barbecue"), V("go to the beach", "go", "to the beach"), V("finish the book", "finish", "the book"), V("stay at home", "stay", "at home"), V("buy a new phone", "buy", "a new phone")],
  start: { sub: "She", vb: 0, form: "pos", tense: "going" }
};
const EN_P15 = {
  type: "lab-kalimat-en", label: "Lab Bahasa Inggris • Perakit Kalimat", title: "will atau might? Seberapa Yakin Pembicaranya",
  desc: "Pilih <em>will</em> (yakin) atau <em>might</em> (mungkin), lalu coba negatifnya: <em>won't</em> berarti yakin tidak, <em>might not</em> berarti mungkin tidak.",
  subjects: SUB, tenses: ["will", "might"], waktu: { will: "next year", might: "next year" },
  verbs: [V("get a degree", "get", "a degree"), V("find a new job", "find", "a new job"), V("take an exam", "take", "an exam"), V("study abroad", "study", "abroad"), V("speak English well", "speak", "English well"), { label: "be a teacher", be: true, sg: "a teacher", pl: "teachers" }],
  start: { sub: "She", vb: 0, form: "pos", tense: "might" }
};

const ARTI = {
  Who: "orang", What: "benda atau hal", Where: "tempat", When: "waktu kejadian (kapan)", Why: "alasan atau tujuan", How: "cara", Which: "pilihan dari beberapa yang terbatas", "What kind of": "jenis", "How many": "jumlah benda yang bisa dihitung", "How much": "jumlah yang tidak dihitung satuan, atau harga",
  "How far": "jarak", "How fast": "kecepatan", "How long": "lamanya waktu", "How often": "seberapa sering", "How tall": "tinggi"
};
const K10 = ["Who", "What", "Where", "When", "Why", "How", "How many", "How much"];
const TANYA_P10 = {
  type: "lab-tanya", label: "Lab Bahasa Inggris • Pembuat Pertanyaan", title: "Klik Jawabannya, Temukan Pertanyaannya",
  desc: "Setiap bagian kalimat bisa ditanyakan dengan kata tanya yang berbeda. Perhatikan susunannya: <em>kata tanya + did + subjek + V1</em>.",
  arti: ARTI,
  items: [
    { nama: "Akhir pekan Helena", arti: "Helena pergi ke Praha bersama temannya naik pesawat akhir pekan lalu karena ada yang merekomendasikannya.", kata: K10, kal: [
      { t: "Helena went" },
      { t: "to Prague", tanya: "Where", q: "Where did Helena go?", why: "Menanyakan tempat. <em>went</em> kembali menjadi <em>go</em> karena sudah ada <em>did</em>." },
      { t: "with her friend", tanya: "Who", q: "Who did Helena go with?", why: "Menanyakan orang. Preposisi <em>with</em> tetap di akhir pertanyaan.", salah: { What: "Teman adalah orang, bukan benda." } },
      { t: "by plane", tanya: "How", q: "How did Helena get there?", why: "Menanyakan cara bepergian. <em>get there</em> = sampai di sana.", salah: { What: "Yang ditanyakan caranya pergi, bukan nama bendanya." } },
      { t: "last weekend", tanya: "When", q: "When did Helena go to Prague?", why: "Menanyakan waktu." },
      { t: "because a friend told her about it.", tanya: "Why", q: "Why did Helena go to Prague?", why: "Jawaban yang diawali <em>because</em> selalu menjawab <em>Why</em>." }] },
    { nama: "Tolkien", arti: "Perhatikan bagian pertama: menanyakan pelakunya tidak memakai did.", kata: K10, kal: [
      { t: "J.R.R. Tolkien", tanya: "Who", q: "Who wrote The Lord of the Rings?", why: "Yang ditanyakan <strong>subjeknya</strong>, jadi tidak ada <em>did</em> dan kata kerjanya tetap V2: <em>Who wrote …?</em>, bukan <em>Who did write …?</em> (➕ tambahan; contoh modul: <em>Who wrote War and Peace?</em>)." },
      { t: "wrote" },
      { t: "The Lord of the Rings", tanya: "What", q: "What did Tolkien write?", why: "Menanyakan objek (benda), jadi memakai <em>did + V1</em>." },
      { t: "in Oxford.", tanya: "Where", q: "Where did Tolkien write it?", why: "Menanyakan tempat." }] },
    { nama: "Film Titanic", arti: "Angka di bacaan modul: biaya dan jumlah Oscar.", kata: K10, kal: [
      { t: "The film Titanic appeared" },
      { t: "in 1997,", tanya: "When", q: "When did Titanic appear?", jawab: "In 1997.", why: "Menanyakan waktu. <em>appeared</em> → <em>appear</em>." },
      { t: "cost" },
      { t: "$200 million", tanya: "How much", q: "How much did Titanic cost?", why: "Uang/harga selalu <em>How much</em>. V2 dari <em>cost</em> tetap <em>cost</em>.", salah: { "How many": "Uang dan harga dianggap uncountable." } },
      { t: "and won" },
      { t: "eleven Oscars.", tanya: "How many", q: "How many Oscars did Titanic win?", why: "<em>Oscars</em> bisa dihitung. Kata bendanya langsung mengikuti <em>How many</em>.", salah: { "How much": "Oscars bisa dihitung satu per satu." } }] }
  ]
};
const K13 = ["What", "Which", "What kind of", "Where", "Why", "How far", "How fast", "How long", "How many", "How much", "How often", "How tall"];
const TANYA_P13 = {
  type: "lab-tanya", label: "Lab Bahasa Inggris • Pembuat Pertanyaan", title: "Kata Tanya Apa yang Dijawab Bagian Ini?",
  desc: "Klik satu bagian kalimat, lalu pilih kata tanyanya. Pilihannya lebih banyak daripada P10 karena ada <em>how + adjective</em>, <em>which</em>, dan <em>what kind of</em>.",
  arti: ARTI,
  items: [
    { nama: "Burung Arctic Tern", arti: "Arctic Tern terbang sekitar 40.000 km ke Antartika setiap tahun untuk mencari makan.", kata: K13, kal: [
      { t: "Arctic Terns fly" },
      { t: "about 40,000 kilometres", tanya: "How far", q: "How far do Arctic Terns fly?", why: "Kilometer = jarak → <em>How far</em>.", salah: { "How many": "Bisa kalau kata bendanya ikut: <em>How many kilometres …?</em> Sebagai jarak, yang diminta <em>How far</em>.", "How long": "<em>How long</em> menanyakan lamanya waktu, atau panjang suatu benda." } },
      { t: "to the Antarctic", tanya: "Where", q: "Where do Arctic Terns fly?", why: "Menanyakan tempat tujuan." },
      { t: "every year", tanya: "How often", q: "How often do Arctic Terns fly there?", why: "Frekuensi (every day, twice a week) → <em>How often</em>.", salah: { "How long": "Terbangnya bukan selama satu tahun, tetapi setiap tahun." } },
      { t: "to find food.", tanya: "Why", q: "Why do Arctic Terns fly there?", why: "Tujuan (<em>to + verb</em>) menjawab <em>Why</em>. Pola ini dibahas lagi di P15." }] },
    { nama: "Anjing greyhound", arti: "Anjing balap greyhound: tinggi, kecepatan, dan makanannya.", kata: K13, kal: [
      { t: "A greyhound is" },
      { t: "about 70 centimetres tall.", tanya: "How tall", q: "How tall is a greyhound?", why: "Tinggi badan → <em>How tall</em>. Dengan <em>be</em> tidak ada do/does." },
      { t: "It can run" },
      { t: "at 70 kilometres per hour", tanya: "How fast", q: "How fast can a greyhound run?", why: "<em>kilometres per hour</em> (kph) = kecepatan → <em>How fast</em>. <em>can</em> pindah ke depan subjek.", salah: { "How far": "Satuannya per jam, jadi bukan jarak." } },
      { t: "and it eats" },
      { t: "about 500 grams of food a day.", tanya: "How much", q: "How much food does a greyhound eat a day?", why: "<em>food</em> uncountable → <em>How much food</em>.", salah: { "How many": "<em>food</em> uncountable, jadi tidak memakai many." } }] },
    { nama: "Dewi dan kucingnya", arti: "Bedakan which (pilihan terbatas), what kind of (jenis), dan how many.", kata: K13, kal: [
      { t: "Dewi has got" },
      { t: "two cats,", tanya: "How many", q: "How many cats has Dewi got?", jawab: "Two.", why: "<em>cats</em> bisa dihitung → <em>How many</em>." },
      { t: "a black one and a white one. She likes" },
      { t: "the black one best.", tanya: "Which", q: "Which cat does Dewi like best?", jawab: "The black one.", why: "Pilihannya hanya dua (hitam atau putih) → <em>Which</em>, bukan <em>What</em>.", salah: { What: "<em>What</em> dipakai kalau kemungkinan jawabannya banyak. Di sini hanya ada dua kucing." } },
      { t: "They sleep" },
      { t: "for fourteen hours a day.", tanya: "How long", q: "How long do they sleep every day?", why: "Lamanya waktu → <em>How long</em>.", salah: { "How often": "Empat belas jam adalah lamanya, bukan seberapa sering.", "How many": "Bisa kalau kata bendanya ikut: <em>How many hours do they sleep?</em> Tanpa <em>hours</em>, pakai <em>How long</em>." } },
      { t: "At night Dewi listens to" },
      { t: "jazz.", tanya: "What kind of", q: "What kind of music does Dewi listen to?", why: "Jazz adalah jenis musik → <em>What kind of music</em>." }] }
  ]
};

const BANDING_P11 = {
  type: "lab-banding", label: "Lab Bahasa Inggris • Pembanding", title: "Bandingkan Mobil, Kalimatnya Mengikuti Data",
  desc: "Pilih adjective dan dua mobil. Kalimat <em>comparative</em> dan <em>superlative</em>-nya disusun dari angka di tabel, lengkap dengan aturan ejaannya.",
  kolom: [{ k: "harga", t: "Harga" }, { k: "tahun", t: "Tahun" }, { k: "laju", t: "Kecepatan" }, { k: "panjang", t: "Panjang" }, { k: "nyaman", t: "Kenyamanan" }, { k: "kondisi", t: "Kondisi" }],
  barang: [
    { nama: "the Micro", v: { harga: 650, tahun: 1996, laju: 140, panjang: 3.6, nyaman: 2, kondisi: 2 }, t: { harga: "€650", tahun: "1996", laju: "140 kph", panjang: "3.6 m", nyaman: "2 / 5", kondisi: "2 / 5" } },
    { nama: "the Deluxe", v: { harga: 1100, tahun: 1991, laju: 180, panjang: 4.3, nyaman: 4, kondisi: 4 }, t: { harga: "€1,100", tahun: "1991", laju: "180 kph", panjang: "4.3 m", nyaman: "4 / 5", kondisi: "4 / 5" } },
    { nama: "the Family", v: { harga: 2400, tahun: 2003, laju: 165, panjang: 4.8, nyaman: 5, kondisi: 3 }, t: { harga: "€2,400", tahun: "2003", laju: "165 kph", panjang: "4.8 m", nyaman: "5 / 5", kondisi: "3 / 5" } }
  ],
  sifat: [
    { adj: "expensive", k: "harga", arah: 1 }, { adj: "cheap", k: "harga", arah: -1 }, { adj: "old", k: "tahun", arah: -1 }, { adj: "new", k: "tahun", arah: 1 }, { adj: "modern", k: "tahun", arah: 1 },
    { adj: "fast", k: "laju", arah: 1 }, { adj: "slow", k: "laju", arah: -1 }, { adj: "big", k: "panjang", arah: 1 }, { adj: "small", k: "panjang", arah: -1 },
    { adj: "easy", ekor: "to park", k: "panjang", arah: -1 }, { adj: "difficult", ekor: "to park", k: "panjang", arah: 1 }, { adj: "comfortable", k: "nyaman", arah: 1 }, { adj: "good", k: "kondisi", arah: 1 }, { adj: "bad", k: "kondisi", arah: -1 }
  ],
  catatan: "Harga dan tahun Micro serta Deluxe dari iklan di modul. Mobil ketiga (Family), kecepatan, panjang, kenyamanan, dan nilai kondisi adalah ➕ angka contoh untuk latihan. Untuk <em>easy/difficult to park</em>, yang dibandingkan panjang mobilnya."
};

const ANGKA_P9 = {
  type: "lab-angka", label: "Lab Bahasa Inggris • Tahun dan Tanggal", title: "Ketik Tahun atau Tanggal, Lihat Cara Membacanya",
  desc: "Untuk tahun, dekade dan abadnya ikut muncul. Untuk tanggal, urutannya hari/bulan/tahun.",
  mode: ["tahun", "tanggal"], contoh: { tahun: ["1985", "1804", "1990", "2006", "2020", "1900"], tanggal: ["7/5/1943", "3/9/1993", "31/12/1963", "13/9/2002", "22/11/2004", "25/12"] }
};
const ANGKA_P13 = {
  type: "lab-angka", label: "Lab Bahasa Inggris • Angka Besar", title: "Ketik Angka, Lihat Cara Membacanya",
  desc: "Ingat: koma = pemisah ribuan, titik = desimal. Satuan boleh ikut ditulis (kph, kg, km, m, cm, %, °C).",
  mode: ["angka"], contoh: { angka: ["5,000,000", "505", "250,000", "5.5", "50 kph", "500 kg", "99.9", "8,000,000,000"] }
};

module.exports = { EN_P9, EN_P10, EN_P12, EN_P14, EN_P15, TANYA_P10, TANYA_P13, BANDING_P11, ANGKA_P9, ANGKA_P13 };
