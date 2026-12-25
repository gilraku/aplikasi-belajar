// Bahasa Inggris — Pertemuan 12: New Cutting Edge Elementary, Module 10 "Street life" (halaman 86–93)
const { Q, ex, T, F } = require("./bing_uas_util.js");
const LAB = require("./lab_bing_uas.js");
module.exports = {
  id: "p12", nomor: 12, judul: "Module 10: Present Continuous (Progressive) vs Present Simple", ujian: "UAS",
  hero: {
    badge: "New Cutting Edge Elementary • Module 10",
    title: "Sedang Terjadi atau Biasanya Terjadi?",
    text: "<strong>Present continuous</strong> (am/is/are + verb-ing) untuk yang sedang berlangsung, bedanya dengan <strong>present simple</strong>, kosakata <strong>pakaian</strong>, menggambarkan <strong>orang</strong>, dan bertanya sopan <strong>di jalan</strong>."
  },
  cheatsheet: [
    { type: "callout", tone: "tip", heading: "Progressive = continuous", html: "LMS menulis <em>Progressive</em>, modul menulis <em>Present continuous</em>. Keduanya nama untuk bentuk yang sama: <strong>am/is/are + verb-ing</strong>, artinya “sedang …”." },
    T("Interaktif 1 • Bentuk", "Present Continuous", ["Subjek", "Positif", "Negatif", "Pertanyaan"],
      [["I", "I'm working.", "I'm not working.", "Am I working?"], ["He / She / It", "She's working.", "She isn't working.", "Is she working?"], ["You / We / They", "They're working.", "They aren't working.", "Are they working?"], ["Dengan kata tanya", "—", "—", "What is she doing?"]],
      [{ label: "Dua bagian", target: "col", col: 1, title: "be dan -ing harus lengkap", text: "<s>She working</s> (tanpa be) dan <s>She is work</s> (tanpa -ing) sama-sama salah. Yang benar: <em>She <strong>is</strong> work<strong>ing</strong></em>." },
        { label: "Jawaban singkat", target: "row", row: 1, title: "Yes, she is. / No, she isn't.", text: "Tanpa verb-ing: <s>Yes, she is working</s> terlalu panjang untuk jawaban singkat. Untuk I: <em>Yes, I am. / No, I'm not.</em>" }]),
    T("Interaktif 2 • Pilih tense", "Present Simple atau Present Continuous?", ["", "Present simple", "Present continuous"],
      [["Arti", "biasanya, secara umum benar", "sedang terjadi sekarang atau di sekitar sekarang"], ["Contoh", "She <strong>wears</strong> dark colours at work.", "She<strong>'s wearing</strong> a pink top tonight."], ["Penanda waktu", "usually, always, often, normally, every day", "now, today, at the moment, this evening"], ["Pertanyaan", "<strong>Do</strong> you usually <strong>wear</strong> …?", "<strong>Are</strong> you <strong>wearing</strong> … today?"], ["Negatif", "She <strong>doesn't wear</strong> …", "She <strong>isn't wearing</strong> …"]],
      [{ label: "Penanda", target: "row", row: 2, title: "Cari kata waktunya dulu", text: "<em>usually, every day</em> → simple. <em>now, at the moment, today</em> → continuous. Kalau tidak ada, lihat konteks: menggambarkan foto/gambar selalu continuous." },
        { label: "➕ Tidak pernah -ing", target: "row", row: 0, title: "like, love, hate, want, know, need", text: "Kata kerja perasaan dan pikiran hampir selalu present simple, walaupun terjadi sekarang: <em>I <strong>want</strong> a coffee now</em>, bukan <s>I'm wanting</s>. Di modul: <em>I <strong>hate</strong> my legs!</em>" }]),
    T("Interaktif 3 • Ejaan -ing", "Cara Menambah -ing", ["Akhir kata kerja", "Aturan", "Contoh"],
      [["Kebanyakan", "+ ing", "eat → eating, buy → buying, play → playing, clean → cleaning"], ["-e", "buang e, + ing", "drive → driving, ride → riding, write → writing"], ["konsonan + vokal + konsonan", "gandakan + ing", "sit → sitting, get → getting, chat → chatting"], ["-ie", "ie → ying", "lie → lying, die → dying"]],
      [{ label: "Beda dengan -ed", target: "row", row: 0, title: "y tidak berubah", text: "<em>study → study<strong>ing</strong></em> (y tetap), padahal lampaunya <em>stud<strong>ied</strong></em>." }]),
    { type: "list", label: "Ringkas • Kosakata", title: "Pakaian dan Penampilan", groups: [
      { title: "Pakaian (selalu jamak)", tone: "sky", items: ["trousers = celana panjang • jeans • shorts = celana pendek", "tights = stoking • gloves = sarung tangan", "shoes, boots, trainers (sepatu olahraga), sandals, socks"] },
      { title: "Pakaian (a/an)", tone: "emerald", items: ["a shirt = kemeja • a T-shirt • a jumper = sweter", "a suit = setelan jas • a tie = dasi • a jacket • a coat", "a skirt = rok • a dress = gaun • a scarf = syal • a belt • a hat"] },
      { title: "Penampilan: has got", tone: "amber", items: ["She's got long / short / medium-length hair.", "He's got blond / dark hair and blue eyes.", "He's got a beard (janggut) / a moustache (kumis).", "He's got a shaved head = kepala dicukur."] },
      { title: "Penampilan: be", tone: "violet", items: ["She's tall and slim. = tinggi dan langsing", "He's well-built. = berbadan tegap", "He's in his thirties. = berumur 30-an", "She's very good-looking. = berparas menarik"] }
    ] }
  ],
  simulator: [
    LAB.EN_P12,
    ex("Latihan 1 • What do you wear?", "Pilih Tense yang Tepat untuk Pertanyaannya", ["Pertanyaan", "Jawaban"], ["Do you usually wear", "Are you wearing", "Do you normally wear", "Do you wear", "Do you ever wear"], [
      ["___ smart or casual clothes at work, as a rule? (usually)", "Do you usually wear"], ["___ trainers today?", "Are you wearing", "today → continuous."], ["What kind of shoes ___? (normally)", "Do you normally wear"], ["___ socks when the weather's hot?", "Do you wear", "Kebiasaan setiap kali panas."], ["___ any perfume at the moment?", "Are you wearing"],
      ["___ glasses? Yes, sometimes. (ever)", "Do you ever wear", "ever = pernah/kadang → kebiasaan."], ["___ any jewellery today?", "Are you wearing"], ["___ shorts a lot in the summer?", "Do you wear"]
    ]),
    ex("Latihan 2 • Lengkapi Ceritanya", "Present Simple atau Present Continuous?", ["Kalimat", "Jawaban"], ["wear", "'m not wearing", "'m working", "doesn't wear", "'m wearing", "'m going", "don't normally wear", "hate", "go"], [
      ["I usually ___ make-up when I go to work.", "wear"], ["When I ___ out in the evening, I wear make-up too.", "go"], ["I ___ any make-up at the moment.", "'m not wearing"], ["That's because I ___ at home today.", "'m working"], ["In my office, even the boss ___ a suit.", "doesn't wear", "Keadaan umum di kantor itu."],
      ["Today it's really hot, so I ___ shorts and sandals.", "'m wearing"], ["I ___ to the gym now.", "'m going"], ["I ___ shorts.", "don't normally wear"], ["That's because I ___ my legs!", "hate", "Kata kerja perasaan → simple."]
    ]),
    ex("Latihan 3 • Ejaan -ing", "Pilih Ejaan yang Benar", ["Kata kerja", "Bentuk -ing"], ["eating", "buying", "sitting", "driving", "getting", "riding", "cleaning", "reading", "playing", "drinking"], [
      ["eat", "eating"], ["buy", "buying"], ["sit", "sitting", "t digandakan"], ["drive", "driving", "e dibuang"], ["get", "getting", "t digandakan"], ["ride", "riding", "e dibuang"], ["clean", "cleaning", "dua vokal → tidak digandakan"], ["read", "reading"]
    ]),
    ex("Latihan 4 • Di Jalan", "Kalimat Sopan Mana yang Tepat?", ["Situasi", "Yang diucapkan"], ["Excuse me, have you got the time, please?", "Is anyone sitting here?", "Is this bus going to the city centre?", "Is it okay to park here?", "Excuse me, have you got any change, please?", "Is this the way to the station?", "What time do the shops close on Saturdays?"], [
      ["Tidak tahu sekarang jam berapa", "Excuse me, have you got the time, please?", "have got the time = tahu jam berapa sekarang."], ["Mencari tempat duduk di kafe", "Is anyone sitting here?"], ["Ingin tahu apakah bus ini menuju pusat kota", "Is this bus going to the city centre?"], ["Tidak paham rambu parkir", "Is it okay to park here?"], ["Butuh uang receh untuk parkir", "Excuse me, have you got any change, please?", "change = uang receh/kembalian."], ["Mencari stasiun di kota asing", "Is this the way to the station?"], ["Ingin tahu jam tutup toko hari Sabtu", "What time do the shops close on Saturdays?", "Jadwal tetap → present simple."]
    ])
  ],
  flashcards: [
    F("Grammar", "Rumus present continuous?", "S + am/is/are + verb-ing: She's reading."), F("Grammar", "Kapan memakai present continuous?", "Sedang terjadi sekarang atau di sekitar sekarang: now, today, at the moment."), F("Grammar", "Kapan memakai present simple?", "Kebiasaan atau hal umum: usually, always, often, every day."),
    F("Jebakan", "She working now?", "Salah → She is working now. (be tidak boleh hilang)"), F("Jebakan", "I'm wanting a coffee?", "Salah → I want a coffee. want, like, know, hate tidak memakai -ing."), F("Ejaan", "sit, drive, study, lie + ing?", "sitting, driving, studying, lying."), F("Grammar", "What does he do? vs What is he doing?", "Apa pekerjaannya? vs Dia sedang apa?"),
    F("Pakaian", "trousers, jumper, trainers, tights?", "celana panjang; sweter; sepatu olahraga; stoking."), F("Pakaian", "wear vs carry?", "wear = memakai di badan (a suit); carry = membawa (a briefcase, a backpack)."), F("Orang", "He's in his thirties?", "Umurnya 30-an."), F("Orang", "well-built, slim, blond, moustache?", "tegap; langsing; pirang; kumis."),
    F("Ungkapan", "Have you got the time, please?", "Jam berapa sekarang? (bukan “punya waktu?”)"), F("Ungkapan", "Have you got any change?", "Punya uang receh?"), F("Ungkapan", "Is this the way to the station?", "Apakah ini jalan ke stasiun?")
  ],
  quiz: [
    Q("Look! It ___.", ["is raining", "rains", "raining", "is rain"], 0, "Sedang terjadi sekarang."),
    Q("She usually ___ dark colours at work.", ["wears", "is wearing", "wear", "wearing"], 0, "usually → present simple, she → wears."),
    Q("Michelle ___ a pink top this evening.", ["is wearing", "wears", "wear", "is wear"], 0, "this evening = sekarang ini."),
    Q("“What ___?” “He's cleaning windows.”", ["is he doing", "does he do", "he is doing", "is he do"], 0, "Jawabannya continuous → pertanyaannya juga."),
    Q("“What does she do?” Jawabannya…", ["She's a police officer.", "She's reading.", "She's wearing a hat.", "Yes, she does."], 0, "What does she do? menanyakan pekerjaan."),
    Q("Kalimat yang benar…", ["They aren't telling the truth.", "They don't telling the truth.", "They not telling the truth.", "They aren't tell the truth."], 0, "Negatif: aren't + verb-ing."),
    Q("Ejaan -ing untuk <em>sit</em>…", ["sitting", "siting", "sitteing", "sittng"], 0, "t digandakan."),
    Q("Ejaan -ing untuk <em>drive</em>…", ["driving", "driveing", "drivving", "drivng"], 0, "e dibuang."),
    Q("I ___ a coffee, please.", ["want", "am wanting", "wanting", "wants"], 0, "want tidak memakai bentuk -ing."),
    Q("“Are you listening to me?” “Yes, I ___.”", ["am", "listen", "do", "are"], 0, "Jawaban singkat memakai be."),
    Q("Penanda present continuous…", ["at the moment", "every day", "usually", "often"], 0, "at the moment = saat ini."),
    Q("We ___ hard today.", ["are working", "works", "working", "is working"], 0, "today, subjek we."),
    Q("Benda yang selalu jamak dalam bahasa Inggris…", ["trousers", "shirt", "jacket", "tie"], 0, "trousers, jeans, shorts, tights: selalu jamak."),
    Q("Sepatu olahraga disebut…", ["trainers", "sandals", "boots", "tights"], 0, "trainers (BrE); AmE: sneakers."),
    Q("He's ___ thirties.", ["in his", "on his", "at the", "in him"], 0, "in his/her + thirties = umur 30-an."),
    Q("She ___ long dark hair.", ["has got", "is", "is having", "have got"], 0, "Ciri fisik → has got."),
    Q("“Have you got the time, please?” menanyakan…", ["jam berapa sekarang", "apakah kamu sibuk", "berapa lama perjalanannya", "jam tutup toko"], 0, "the time = jam."),
    Q("Untuk menanyakan kursi kosong di kafe…", ["Is anyone sitting here?", "Does anyone sit here?", "Do you want to sit here?", "Who sits here?"], 0, "Sedang ditempati atau tidak → continuous."),
    Q("“What time ___ the shops close on Saturdays?”", ["do", "are", "is", "does"], 0, "Jadwal rutin → present simple; the shops = they."),
    Q("“Are you usually wearing a watch?” Bentuk yang benar…", ["Do you usually wear a watch?", "Are you usually wear a watch?", "Do you usually wearing a watch?", "Is you usually wear a watch?"], 0, "usually → present simple."),
    Q("<em>carry</em> dipakai untuk…", ["a briefcase", "a jumper", "socks", "a suit"], 0, "carry = membawa; pakaian memakai wear.")
  ],
  ringkasan: `*RANGKUMAN P12 BAHASA INGGRIS: PRESENT CONTINUOUS (PROGRESSIVE)*
1️⃣ am/is/are + verb-ing = sedang …: She's working. She isn't working. Is she working?
2️⃣ Simple = biasanya (usually, often, every day). Continuous = sekarang (now, today, at the moment).
3️⃣ Ejaan: eating • driving (e dibuang) • sitting (digandakan) • lying • studying.
4️⃣ want, like, love, hate, know: tidak memakai -ing.
5️⃣ wear = memakai; carry = membawa • trousers, jeans, shorts selalu jamak.
6️⃣ Orang: has got long hair / a beard; is tall / slim / in his thirties.
7️⃣ Di jalan: Have you got the time? • Any change? • Is this the way to …?`
};
