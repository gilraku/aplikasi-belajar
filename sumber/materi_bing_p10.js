// Materi Lengkap Bahasa Inggris P10 — Module 8 Fact or fiction?
const { box, arrow, svg, text, diagram } = require("./svg.js");
const { free, A, tip, say, T } = require("./bing_uas_util.js");

const alur = diagram({
  label: "Diagram Interaktif", title: "Dari Kalimat Positif ke Negatif dan Pertanyaan", desc: "Mulai dari kiri: apakah kata kerjanya be (was/were)? Klik setiap kotak.", minw: 580,
  svg: svg(760, 280,
    box(20, 105, 150, 60, "Ada was / were?", "violet", "q", { size: 14 }) +
    arrow(170, 120, 218, 62) + text(180, 78, "ya", { size: 13, color: "#475569" }) + arrow(170, 150, 218, 212) + text(178, 198, "tidak", { size: 13, color: "#475569" }) +
    box(220, 30, 170, 60, "They were happy.", "sky", "b", { size: 14 }) + arrow(390, 45, 428, 32) + arrow(390, 75, 428, 90) +
    box(430, 8, 310, 48, "They weren't happy.", "sky", "bn", { size: 14 }) + box(430, 66, 310, 48, "Were they happy?", "sky", "bq", { size: 14 }) +
    box(220, 185, 170, 60, "They went home.", "emerald", "v", { size: 14 }) + arrow(390, 200, 428, 187) + arrow(390, 230, 428, 245) +
    box(430, 163, 310, 48, "They didn't go home.", "emerald", "vn", { size: 14 }) + box(430, 221, 310, 48, "Did they go home?", "emerald", "vq", { size: 14 })
  ),
  parts: [
    { id: "q", label: "Tes awal", title: "Cari kata kerjanya dulu", text: "Lihat kata kerja di kalimat positif. <em>was/were</em> mengikuti jalur atas; semua kata kerja lain mengikuti jalur bawah." },
    { id: "b", label: "be", title: "Jalur be", text: "<em>was/were</em> bisa berdiri sendiri: tidak membutuhkan <em>did</em>." },
    { id: "bn", label: "be (−)", title: "Tambah not", text: "wasn't / weren't. <s>They didn't were happy.</s>" }, { id: "bq", label: "be (?)", title: "Tukar tempat", text: "Was/were maju ke depan subjek. <s>Did they were happy?</s>" },
    { id: "v", label: "kata kerja lain", title: "Jalur did", text: "<em>went</em> sebenarnya = <em>did + go</em>. Di kalimat positif keduanya menyatu; di negatif dan pertanyaan keduanya terpisah lagi." },
    { id: "vn", label: "did (−)", title: "didn't + V1", text: "<em>go</em>, bukan <em>went</em>, karena tanda lampau sudah ada di <em>didn't</em>." }, { id: "vq", label: "did (?)", title: "Did + S + V1", text: "Dengan kata tanya: <em><strong>Where</strong> did they go?</em>" }
  ]
});

module.exports = [
  A("Isi Module 8", `<p>Judul di LMS terpotong (<em>Negative/In…</em>); modulnya bernama <em>Fact or fiction?</em> dan membahas <strong>past simple bentuk negatif dan interogatif (pertanyaan)</strong>. Isi lainnya: kosakata film, bacaan <em>Film facts!</em>, listening tentang J.R.R. Tolkien, wawancara tentang seni dan hiburan, dan cara mengajak teman nonton.</p>
<p>Pertemuan ini kelanjutan langsung dari P9. Pastikan V2 di P9 sudah dikenali, karena di sini V2 itu harus dikembalikan ke V1.</p>`, "Bagian 1"),
  alur,
  A("Negatif: didn't + V1", `<p>Untuk menyatakan sesuatu yang <strong>tidak</strong> terjadi di masa lampau, pakai <strong>didn't</strong> (= did not) lalu kata kerja bentuk dasar. Bentuknya sama untuk semua subjek.</p>
<p><em>Dracula <strong>didn't live</strong> in Poland. He lived in Transylvania.</em></p>
<p>Pola “tidak A, tetapi B” seperti contoh itu sering muncul di latihan modul untuk membetulkan kesalahan: kalimat pertama negatif (didn't + V1), kalimat kedua positif (V2).</p>
<ul><li><em>Alice <strong>didn't follow</strong> a cat. She <strong>followed</strong> a white rabbit.</em></li><li><em>Robin Hood <strong>didn't give</strong> the money to his girlfriend. He <strong>gave</strong> it to poor people.</em></li><li><em>The monster <strong>wasn't</strong> handsome. It <strong>was</strong> ugly.</em> (kata sifat → be)</li></ul>`, "Bagian 2"),
  tip("Kesalahan yang sering terjadi", "<s>He didn't lived</s> → <em>He didn't <strong>live</strong></em>. • <s>I not went</s> → <em>I <strong>didn't go</strong></em>. • <s>She didn't happy</s> → <em>She <strong>wasn't</strong> happy</em>. • <s>I don't went</s> → <em>I <strong>didn't go</strong></em> (don't untuk present).", "warn"),
  free("Latihan • Ubah ke Negatif", "Tulis bagian negatifnya: didn't + V1, wasn't, atau weren't", "Contoh: I (went) → didn't go", [
    ["I went to the cinema last weekend. → I ___ to the cinema.", ["didn't go", "did not go"]], ["I saw the news yesterday. → I ___ the news.", ["didn't see", "did not see"]], ["I bought a newspaper. → I ___ a newspaper.", ["didn't buy", "did not buy"]], ["They were at university. → They ___ at university.", ["weren't", "were not"]],
    ["He read in bed last night. → He ___ in bed.", ["didn't read", "did not read"]], ["She was born in 1960. → She ___ born in 1960.", ["wasn't", "was not"]], ["People had cars 200 years ago. → People ___ cars.", ["didn't have", "did not have"]]
  ]),
  A("Pertanyaan: Did + Subjek + V1", `<p>Untuk pertanyaan ya/tidak, taruh <strong>Did</strong> di depan: <em><strong>Did</strong> Tolkien <strong>have</strong> a happy childhood?</em> Jawabannya cukup mengulang <em>did</em>: <em>Yes, he did. / No, he didn't.</em> Jangan mengulang kata kerjanya: <s>Yes, he had.</s></p>
<p>Untuk meminta informasi, tambahkan kata tanya di paling depan. Urutannya selalu sama:</p>
<p><strong>kata tanya + did + subjek + V1 + sisanya</strong></p>
<ul><li><em>When <strong>did</strong> he <strong>die</strong>?</em></li><li><em>How <strong>did</strong> he <strong>become</strong> a famous writer?</em></li><li><em>Where <strong>did</strong> you <strong>go</strong> last weekend?</em></li></ul>`, "Bagian 3"),
  T("Tabel Interaktif", "Bertanya tentang Akhir Pekan Teman", ["Pertanyaan", "Yang ditanyakan", "Contoh jawaban"],
    [["Where did you go?", "tempat", "We went to Prague."], ["Who did you go with?", "orang", "With my friend."], ["How did you get there?", "cara bepergian", "By plane."], ["Why did you go there?", "alasan", "Because someone told us about it."], ["What did you do there?", "kegiatan", "We went to the old town."], ["What did you think of it?", "pendapat", "It was fantastic."], ["When did you come back?", "waktu pulang", "Early this morning!"]],
    [{ label: "Preposisi di akhir", target: "row", row: 1, title: "Who … with?", text: "Dalam percakapan, preposisi ditinggal di akhir: <em>Who did you go <strong>with</strong>?</em> Kalau <em>with</em> hilang, artinya berubah atau kalimatnya janggal." },
      { label: "Dua kali do", target: "row", row: 4, title: "What did you do?", text: "<em>did</em> adalah kata bantu, <em>do</em> kata kerja utamanya (melakukan). Keduanya memang muncul bersama." },
      { label: "think of", target: "row", row: 5, title: "Pendapat", text: "<em>What did you think <strong>of</strong> it?</em> = menurutmu bagaimana? Jawabannya: <em>It was brilliant / okay / boring. I hated it.</em>" }]),
  tip("➕ Kalau yang ditanyakan pelakunya", "<em>Who <strong>wrote</strong> this book?</em> (siapa yang menulis) tidak memakai <em>did</em>, karena <em>who</em> sendiri adalah subjeknya. Bandingkan: <em>What <strong>did</strong> Tolkien <strong>write</strong>?</em> (Tolkien subjeknya, jadi memakai did).", "info"),
  free("Latihan • Susun Pertanyaan", "Ketik seluruh kalimat tanyanya", "Kata acak → pertanyaan. Tanda tanya boleh tidak ditulis.", [
    ["have / did / a happy childhood / he", "Did he have a happy childhood?"], ["start writing / did / at a young age / he", "Did he start writing at a young age?"], ["a famous writer / how / become / he / did", "How did he become a famous writer?"], ["Tolkien / die / did / when", "When did Tolkien die?"], ["he / did / the films of his books / see", "Did he see the films of his books?"], ["make / did / a lot of money / his family", "Did his family make a lot of money?"]
  ]),
  A("Kosakata: Menggambarkan Film", `<p>Jenis film di modul: <em>a cartoon, a love story, a comedy, a horror film, a musical, a science fiction film, an action film, a historical film</em>. Perhatikan <strong>an</strong> action film (bunyi vokal).</p>
<p>Kata sifatnya menggambarkan <strong>filmnya</strong>, jadi berakhiran <strong>-ing</strong>: <em>The film was <strong>boring</strong> / <strong>exciting</strong> / <strong>frightening</strong> / <strong>interesting</strong>.</em> ➕ Untuk perasaan penontonnya memakai <strong>-ed</strong>: <em>I was <strong>bored</strong>.</em> Kesalahan umum: <s>I am boring</s> (artinya “saya orang yang membosankan”).</p>`, "Bagian 4"),
  T("Tabel Interaktif", "Tekanan Kata pada Adjective Film", ["Pola tekanan", "Kata", "Bagian yang ditekan"],
    [["Satu suku kata", "sad", "SAD"], ["● •", "boring, funny, silly", "BO-ring, FUN-ny, SIL-ly"], ["● • •", "violent, interesting, frightening", "VI-o-lent, IN-trest-ing, FRIGHT-en-ing"], ["• ● •", "romantic, exciting", "ro-MAN-tic, ex-CI-ting"], ["• ● • •", "enjoyable", "en-JOY-a-ble"]],
    [{ label: "Kamus", target: "row", row: 2, title: "Tanda ˈ di kamus", text: "Di kamus, tanda ˈ diletakkan <strong>sebelum</strong> suku kata yang ditekan: /ˈɪntrəstɪŋ/. Kata <em>interesting</em> umumnya diucapkan tiga suku kata, bukan empat." }]),
  A("Bacaan: Film Facts! (ringkasan)", `<p>Bacaan ini berisi angka dan tahun; latihannya mencari informasi secepat mungkin. Yang perlu dikenali: Lumière bersaudara memutar film pertama di sebuah kafe di Paris (1895); film bersuara pertama muncul pada 1927; Walt Disney membuat kartun panjang pertama pada 1937; <em>Toy Story</em> menjadi film panjang pertama yang dibuat dengan komputer; <em>Titanic</em> menghabiskan 200 juta dolar dan memenangkan sebelas Oscar; Charlie Chaplin adalah bintang film bisu yang paling terkenal; dan Bollywood membuat lebih banyak film daripada Hollywood.</p>
<p>Kosakata kunci: <em>cost</em> (berbiaya; V2 tetap <em>cost</em>), <em>win → won</em> (memenangkan), <em>earn</em> (memperoleh penghasilan), <em>appear</em> (muncul), <em>average</em> (rata-rata), <em>times every year</em> (kali setiap tahun). Data gaji aktor dan film termahal di modul adalah data waktu buku ditulis, jadi sekarang sudah berubah.</p>`, "Bagian 5"),
  A("Listening: J.R.R. Tolkien", `<p>Listening modul berisi 12 pernyataan benar/salah tentang penulis <em>The Lord of the Rings</em>. Rekamannya tidak ada di PDF. ➕ Fakta umum yang membantu: orang tua Tolkien meninggal ketika ia masih kecil; ia <strong>profesor di Oxford</strong> (bukan Cambridge); ia tertarik pada bahasa-bahasa kuno dan menciptakan bahasanya sendiri; bukunya terbit pada <strong>1954–1955</strong>; dan ia meninggal pada 1973, jauh sebelum film-filmnya dibuat (2001–2003).</p>
<p>Cara menjawabnya memakai pola Bagian 2: <em>He <strong>wasn't</strong> a professor at Cambridge. He <strong>was</strong> a professor at Oxford. He <strong>didn't see</strong> the films.</em></p>`, "Bagian 6"),
  A("Wawancara tentang Seni dan Hiburan", `<p>Pertanyaan di modul mencampur present dan past. Bedakan dari apa yang ditanyakan:</p>
<ul><li>Selera (present): <em>What kind of music <strong>do</strong> you like? Who<strong>'s</strong> your favourite actor?</em></li><li>Kejadian terakhir (past): <em>When <strong>did</strong> you last go to a concert? What <strong>was</strong> the last book you read? <strong>Did</strong> you enjoy it?</em></li><li>Tentang karyanya: <em>Who was <strong>in</strong> it?</em> (siapa pemainnya) dan <em>Who was it <strong>by</strong>?</em> (karya siapa).</li></ul>
<p>Jawaban: <em>It was brilliant. • It was okay. • I really enjoyed it. • I didn't really enjoy it. • I hated it.</em></p>`, "Bagian 7"),
  A("Real Life: Mengajak Teman Pergi", `<p>Alur percakapan modul: membuka ajakan → mengusulkan film → menolak halus dan mengusulkan yang lain → menanyakan jam → mengusulkan minum dulu → menentukan tempat dan jam bertemu → sepakat.</p>
<p>Tiga pola usulan yang wajib dikuasai:</p>
<ul><li><strong>Let's + V1</strong>: <em>Let's <strong>go</strong> to the cinema!</em></li><li><strong>Why don't we + V1?</strong> <em>Why don't we <strong>have</strong> a drink first?</em> Ini ajakan, bukan menanyakan alasan.</li><li><strong>How about + noun / verb-ing?</strong> <em>How about the new Johnny Depp <strong>film</strong>?</em></li></ul>
<p>Pola ini diperdalam di P14 (suggestions and offers).</p>`, "Bagian 8"),
  { type: "reveal", label: "Contoh Percakapan", title: "Apa Balasan yang Cocok?", cols: 2, items: [
    { prompt: "Rina: Do you want to go out on Saturday?", answer: "That's a good idea! What's on?", reason: "Setuju, lalu menanyakan acara." }, { prompt: "Rina: There's a new horror film.", answer: "I don't really like that sort of thing. How about a comedy?", reason: "Menolak halus dan memberi usulan lain." }, { prompt: "Rina: Yeah, great. What time is it on?", answer: "It's on at either seven or nine thirty.", reason: "either … or … = antara … atau …" },
    { prompt: "Rina: Why don't we eat first, then go at nine thirty?", answer: "Okay. Where do you want to meet?", reason: "Menyetujui dan menanyakan tempat." }, { prompt: "Rina: Let's meet outside the cinema at eight. Is that okay for you?", answer: "Eight o'clock. Yeah, perfect.", reason: "Mengulang jamnya supaya tidak salah paham." }
  ] },
  say("🔊 Pelafalan", "Negatif, Pertanyaan, dan Kosakata Film", [
    ["They didn't have rollerblades.", "tekanan pada didn't, have, rollerblades"], ["He didn't drink vodka.", "didn't: bunyi t hampir hilang"], ["When did he die?", "kapan ia meninggal?"], ["Did you enjoy it?", "did you sering terdengar /dɪdʒə/"], ["What did you think of it?", "bagaimana pendapatmu?"], ["frightening", "FRAIT-ning", "Biasanya terdengar dua sampai tiga suku kata."],
    ["interesting", "IN-trest-ing"], ["enjoyable", "en-JOY-ə-bəl"], ["cartoon", "car-TOON", "Tekanan di belakang."], ["comedy", "COM-e-dy"], ["historical", "his-TOR-i-cal"], ["That's a good idea!", "ide bagus!"]
  ], 3)
];
