// Bahasa Inggris — Pertemuan 11: New Cutting Edge Elementary, Module 9 "Buying and selling" (halaman 78–85)
const { Q, ex, T, F } = require("./bing_uas_util.js");
const LAB = require("./lab_bing_uas.js");
module.exports = {
  id: "p11", nomor: 11, judul: "Module 9: Comparative & Superlative Adjectives", ujian: "UAS",
  hero: {
    badge: "New Cutting Edge Elementary • Module 9",
    title: "Lebih … dan Paling …",
    text: "<strong>Comparative</strong> (older than, more expensive than) untuk membandingkan dua hal, <strong>superlative</strong> (the oldest, the most expensive) untuk yang paling, ditambah nama <strong>toko</strong> dan percakapan <strong>berbelanja</strong>."
  },
  cheatsheet: [
    { type: "callout", tone: "tip", heading: "Dua orang atau lebih dari dua?", html: "<strong>Dua</strong> hal → <strong>-er / more … than</strong>: <em>A Ferrari is fast<strong>er than</strong> a Rolls Royce.</em><br><strong>Paling</strong> di antara semuanya → <strong>the -est / the most</strong>: <em>It's <strong>the</strong> fast<strong>est</strong> car in the world.</em>" },
    T("Interaktif 1 • Rumus", "Comparative dan Superlative: Hitung Suku Katanya", ["Jenis adjective", "Comparative", "Superlative", "Contoh"],
      [["Satu suku kata", "+ er", "the + est", "old → older → the oldest"], ["Berakhiran -e", "+ r", "the + st", "nice → nicer → the nicest"], ["Konsonan + vokal + konsonan", "gandakan + er", "the + gandakan + est", "big → bigger → the biggest; hot → hotter → the hottest"], ["Berakhiran -y", "y → ier", "the y → iest", "easy → easier → the easiest; busy → busier → the busiest"], ["Dua suku kata lain dan tiga ke atas", "more + adj", "the most + adj", "expensive → more expensive → the most expensive"], ["Tidak beraturan", "—", "—", "good → better → the best; bad → worse → the worst"]],
      [{ label: "Jebakan dobel", target: "row", row: 0, title: "Jangan pakai dua-duanya", text: "<s>more older</s>, <s>more better</s>, <s>the most cheapest</s>. Pilih salah satu: <em>older, better, the cheapest</em>." },
        { label: "Jebakan good", target: "row", row: 5, title: "good dan bad", text: "<s>gooder, goodest, badder</s> tidak ada. ➕ Juga <em>far → further → the furthest</em>." },
        { label: "Wajib the", target: "col", col: 2, title: "Superlative selalu dengan the", text: "<em>She's <strong>the</strong> tallest student in the class.</em> ➕ Kecuali ada kata milik: <em>my best friend</em>." }]),
    T("Interaktif 2 • Kata penghubung", "than, in, of", ["Pakai", "Untuk", "Contoh"],
      [["than", "daripada (comparative)", "The Deluxe is older <strong>than</strong> the Micro."], ["in + tempat/kelompok", "superlative dalam suatu tempat", "the biggest diamond <strong>in</strong> the world"], ["of + jumlah/waktu", "superlative dari sejumlah hal", "the busiest month <strong>of</strong> the year"], ["one of + superlative + jamak", "salah satu yang paling", "one of the fastest <strong>cars</strong>"]],
      [{ label: "Jebakan then", target: "row", row: 0, title: "than, bukan then atau from", text: "<em>than</em> = daripada; <em>then</em> = kemudian. <s>bigger from</s> adalah terjemahan harfiah “lebih besar dari”, dan salah." }, { label: "one of", target: "row", row: 3, title: "Kata bendanya jamak", text: "<em>one of the oldest <strong>cities</strong></em>, bukan <s>one of the oldest city</s>." }]),
    T("Interaktif 3 • Toko", "Beli atau Lakukan Apa, di Mana?", ["Toko", "Arti", "Yang bisa dilakukan"],
      [["a bakery", "toko roti", "buy bread and cakes"], ["a butcher's", "toko daging", "buy meat, sausages, chicken"], ["a pharmacy", "apotek", "buy medicine and toothpaste"], ["a dry-cleaner's", "binatu", "take dirty clothes"], ["a hairdresser's", "salon/pangkas rambut", "have a haircut"], ["a post office", "kantor pos", "post letters and parcels"], ["a clothes shop", "toko pakaian", "buy jeans"], ["a gift shop", "toko hadiah", "get a present"], ["a local shop", "toko kelontong dekat rumah", "buy food, drink, newspapers"]],
      [{ label: "Kenapa 's", target: "row", row: 1, title: "butcher's = butcher's shop", text: "Akhiran <em>'s</em> berarti “toko milik si tukang daging”. Kata <em>shop</em>-nya dihilangkan. Sama dengan <em>hairdresser's, dry-cleaner's</em>." }]),
    { type: "list", label: "Ringkas • Berbelanja", title: "Asking in Shops", groups: [
      { title: "Pembeli bertanya", tone: "sky", items: ["Do you sell diaries?", "How much is it?", "Have you got this in a medium?", "Can I have one of those, please?", "Do you take credit cards?", "What time do you close?", "Which floor is that?"] },
      { title: "Penjual menjawab", tone: "emerald", items: ["No, we don't. Try the stationery department.", "It's £25.", "Let me check for you.", "This one?", "Yes, Visa or Mastercard.", "At eight o'clock.", "It's on the ground floor."] }
    ] }
  ],
  simulator: [
    LAB.BANDING_P11,
    ex("Latihan 1 • Comparative", "Pilih Bentuk Comparative yang Benar", ["Kalimat", "Jawaban"], ["slower", "cheaper", "more comfortable", "smaller", "more difficult", "better", "worse", "easier", "hotter"], [
      ["The Micro is (slow) ___ than the Deluxe.", "slower"], ["The Micro is (cheap) ___ than the Deluxe.", "cheaper"], ["The Deluxe is (comfortable) ___ than the Micro.", "more comfortable"], ["The Micro is (small) ___ than the Deluxe.", "smaller"], ["The Deluxe is (difficult) ___ to park than the Micro.", "more difficult"],
      ["The Deluxe is in (good) ___ condition than the Micro.", "better"], ["The Micro is in (bad) ___ condition than the Deluxe.", "worse"], ["Speaking is (easy) ___ for me than writing.", "easier"], ["September is (hot) ___ than January here.", "hotter"]
    ]),
    ex("Latihan 2 • Superlative", "Pilih Bentuk Superlative yang Benar", ["Kalimat", "Jawaban"], ["the tallest", "the richest", "the most expensive", "the oldest", "the most successful", "the highest", "the most common", "the busiest", "the best", "the worst"], [
      ["Where is (tall) ___ hotel in the world?", "the tallest"], ["Who is (rich) ___ person in the world?", "the richest"], ["Which is (expensive) ___ city to buy a house?", "the most expensive"], ["Where is (old) ___ university in the world?", "the oldest"], ["What was (successful) ___ club in the twentieth century?", "the most successful"],
      ["Where is (high) ___ city in the world?", "the highest"], ["What is (common) ___ word in English?", "the most common"], ["(busy) ___ month of the year is December.", "the busiest"], ["(good) ___ day of the week is Friday.", "the best"], ["(bad) ___ day of the week is Monday.", "the worst"]
    ]),
    ex("Latihan 3 • Toko", "Di Mana Kamu Bisa …?", ["Pertanyaan", "Toko"], ["a dry-cleaner's", "a hairdresser's", "a bakery", "a clothes shop", "a gift shop", "a post office", "a butcher's", "a local shop", "a pharmacy"], [
      ["take your dirty clothes", "a dry-cleaner's"], ["have a haircut", "a hairdresser's"], ["buy cakes and bread", "a bakery"], ["buy new jeans", "a clothes shop"], ["get a present for a friend", "a gift shop"], ["post letters and parcels", "a post office"], ["buy sausages", "a butcher's"], ["find food, drink, and newspapers in one small shop", "a local shop"], ["buy toothpaste and medicine", "a pharmacy"]
    ]),
    ex("Latihan 4 • Tanya Jawab di Toko", "Cocokkan Pertanyaan dengan Jawabannya", ["Pertanyaan", "Jawaban"], ["Yes, Visa or Mastercard.", "Let me check for you.", "No, we don't. Try the stationery department.", "It's on the ground floor.", "It's £25.", "This one?", "At eight o'clock.", "Yes, there's a restaurant on the fourth floor."], [
      ["Do you take credit cards?", "Yes, Visa or Mastercard."], ["Have you got this in a medium?", "Let me check for you.", "medium = ukuran M."], ["Do you sell diaries?", "No, we don't. Try the stationery department.", "stationery = alat tulis."], ["Which floor is that?", "It's on the ground floor."], ["How much is it?", "It's £25."], ["Can I have one of those, please?", "This one?"], ["What time does the store close?", "At eight o'clock."], ["Is there a restaurant or café here?", "Yes, there's a restaurant on the fourth floor."]
    ])
  ],
  flashcards: [
    F("Grammar", "Kapan comparative, kapan superlative?", "Comparative: dua hal (older than). Superlative: paling di antara semua (the oldest)."), F("Ejaan", "big → ? → ?", "bigger → the biggest (g digandakan)."), F("Ejaan", "busy → ? → ?", "busier → the busiest."), F("Ejaan", "nice → ? → ?", "nicer → the nicest."),
    F("Irregular", "good dan bad?", "good → better → the best; bad → worse → the worst."), F("Grammar", "Kapan memakai more/the most?", "Adjective dua suku kata (bukan akhiran -y) dan tiga suku kata ke atas: more modern, the most expensive."), F("Jebakan", "more cheaper?", "Salah → cheaper."), F("Jebakan", "bigger from / bigger then?", "Salah → bigger than."),
    F("Grammar", "one of the fastest ___ (car)?", "cars (jamak)."), F("Toko", "Tempat membeli obat?", "a pharmacy (AmE juga: drugstore ➕)."), F("Toko", "Tempat membeli daging?", "a butcher's."), F("Lantai", "ground floor, first floor, basement?", "Lantai dasar; satu lantai di atasnya; lantai bawah tanah."), F("Ungkapan", "Have you got this in a medium?", "Ada ukuran M-nya?"), F("Ungkapan", "Do you take credit cards?", "Bisa bayar dengan kartu kredit?"),
    F("Lawan kata", "expensive, comfortable, easy, ugly?", "cheap, uncomfortable, difficult, attractive.")
  ],
  quiz: [
    Q("The Deluxe is ___ than the Micro.", ["older", "more old", "oldest", "more older"], 0, "Satu suku kata → -er."),
    Q("This watch is ___ than that one.", ["more expensive", "expensiver", "most expensive", "more expensiver"], 0, "Tiga suku kata → more."),
    Q("Comparative dari <em>big</em>…", ["bigger", "biger", "more big", "biggest"], 0, "Huruf akhir digandakan."),
    Q("Comparative dari <em>easy</em>…", ["easier", "easyer", "more easy", "easiest"], 0, "y → ier."),
    Q("Comparative dari <em>bad</em>…", ["worse", "badder", "worst", "more bad"], 0, "Tidak beraturan: bad → worse → the worst."),
    Q("Kalimat yang benar…", ["A Vespa is slower than a Ferrari.", "A Vespa is slower then a Ferrari.", "A Vespa is slower from a Ferrari.", "A Vespa is more slower than a Ferrari."], 0, "comparative + than."),
    Q("It's ___ car in the world.", ["the most expensive", "the more expensive", "most expensive", "the expensivest"], 0, "Superlative kata panjang: the most + adj."),
    Q("December is ___ month of the year for shops.", ["the busiest", "the busyest", "busiest", "the most busy"], 0, "busy → the busiest."),
    Q("My brother is ___ person I know.", ["the most untidy", "more untidy", "the untidy", "most untidier"], 0, "Superlative; modul memakai the most untidy."),
    Q("She's my ___ friend.", ["best", "the best", "better than", "goodest"], 0, "Setelah my, tidak memakai the."),
    Q("Macy's is one of the biggest ___ in the world.", ["stores", "store", "a store", "the store"], 0, "one of + the superlative + jamak."),
    Q("Which is ___ for you, speaking or writing English?", ["easier", "easiest", "the easiest", "more easier"], 0, "Dua pilihan → comparative."),
    Q("the tallest student ___ the class", ["in", "of", "than", "from"], 0, "in + tempat/kelompok."),
    Q("Superlative dari <em>hot</em>…", ["the hottest", "the hotest", "the most hot", "the hotter"], 0, "Konsonan + vokal + konsonan → digandakan."),
    Q("Tempat untuk <em>have a haircut</em>…", ["a hairdresser's", "a butcher's", "a dry-cleaner's", "a pharmacy"], 0, "haircut = potong rambut."),
    Q("Kamu membeli obat dan pasta gigi di…", ["a pharmacy", "a bakery", "a post office", "a gift shop"], 0, "pharmacy = apotek."),
    Q("“Have you got this in a medium?” menanyakan…", ["ukuran", "harga", "warna", "lantai"], 0, "medium = ukuran sedang (M)."),
    Q("Jawaban yang cocok untuk “Do you take credit cards?”", ["Yes, Visa or Mastercard.", "It's £25.", "At eight o'clock.", "It's on the second floor."], 0, "Menanyakan cara membayar."),
    Q("Di gedung British, <em>first floor</em> adalah…", ["satu lantai di atas ground floor", "lantai dasar", "lantai bawah tanah", "lantai teratas"], 0, "ground floor = lantai dasar."),
    Q("Lawan kata dari <em>uncomfortable</em>…", ["comfortable", "expensive", "attractive", "difficult"], 0, "Awalan un- berarti tidak."),
    Q("The Grand Bazaar in Istanbul is ___ 500 years old.", ["more than", "more from", "the most", "most than"], 0, "more than = lebih dari (jumlah).")
  ],
  ringkasan: `*RANGKUMAN P11 BAHASA INGGRIS: COMPARATIVE & SUPERLATIVE*
1️⃣ Dua hal: -er than / more … than. Paling: the -est / the most ….
2️⃣ Ejaan: old-older-the oldest • nice-nicer • big-bigger • busy-busier • expensive-more expensive.
3️⃣ Irregular: good-better-the best • bad-worse-the worst.
4️⃣ Jangan dobel (more older) dan jangan “bigger from”.
5️⃣ in the world • of the year • one of the fastest cars (jamak).
6️⃣ Toko: bakery, butcher's, pharmacy, dry-cleaner's, hairdresser's, post office.
7️⃣ Belanja: How much is it? • Have you got this in a medium? • Do you take credit cards?`
};
