// Materi Lengkap Bahasa Inggris P9 — Module 7 Extraordinary lives
const { box, arrow, svg, text, diagram } = require("./svg.js");
const { free, A, tip, say, T } = require("./bing_uas_util.js");

const garis = diagram({
  label: "Diagram Interaktif", title: "Garis Waktu: Kapan Past Simple Dipakai", desc: "Past simple menunjuk kejadian yang sudah selesai pada waktu tertentu. Klik setiap titik.", minw: 560,
  svg: svg(760, 190,
    arrow(20, 110, 740, 110, { w: 3 }) + text(60, 165, "dulu", { size: 13, color: "#475569" }) + text(690, 165, "sekarang", { size: 13, color: "#475569" }) +
    box(20, 30, 130, 50, "1955|was born", "amber", "a", { size: 13 }) + arrow(85, 80, 85, 104) +
    box(170, 30, 130, 50, "1976|graduated", "amber", "b", { size: 13 }) + arrow(235, 80, 235, 104) +
    box(320, 30, 130, 50, "1989|had an idea", "amber", "c", { size: 13 }) + arrow(385, 80, 385, 104) +
    box(470, 30, 120, 50, "1994|went to the USA", "amber", "d", { size: 12 }) + arrow(530, 80, 530, 104) +
    box(620, 30, 130, 50, "now|lives, works", "sky", "e", { size: 13 }) + arrow(690, 80, 690, 104)
  ),
  parts: [
    { id: "a", label: "was born", title: "Keadaan lampau dengan be", text: "<em>Tim Berners-Lee <strong>was born</strong> in England.</em> <em>be born</em> memakai was/were." },
    { id: "b", label: "graduated", title: "Regular verb", text: "<em>He <strong>graduated</strong> in 1976.</em> graduate berakhiran -e, jadi cukup + d." },
    { id: "c", label: "had", title: "Irregular verb", text: "<em>In 1989 he <strong>had</strong> a very important idea.</em> have → had." },
    { id: "d", label: "went", title: "Irregular verb", text: "<em>In 1994 he <strong>went</strong> to live in the United States.</em> go → went." },
    { id: "e", label: "now", title: "Kembali ke present simple", text: "Yang masih berlaku sekarang memakai present simple: <em>He <strong>lives</strong> in the USA.</em> Dalam satu biografi, kedua tense biasa muncul bergantian." }
  ]
});

module.exports = [
  A("Isi Module 7", `<p>Judul pertemuan di LMS <em>Past Tense</em> dan modulnya <em>Extraordinary lives</em> (kehidupan yang luar biasa). Isinya: <em>past simple</em> untuk <strong>was/were</strong>, <strong>regular verb</strong>, dan <strong>irregular verb</strong>; membaca tahun, dekade, dan abad; bacaan tentang Tim Berners-Lee; tanggal dan keterangan waktu lampau; lalu tugas menceritakan riwayat hidup.</p>
<p>Kalimat negatif dan pertanyaan dengan <em>did</em> belum dibahas di sini. Itu bagian P10.</p>`, "Bagian 1"),
  garis,
  A("was dan were", `<p><strong>was</strong> dan <strong>were</strong> adalah bentuk lampau dari <em>am, is, are</em>. Pakai untuk menyatakan siapa, apa, di mana, atau bagaimana <strong>keadaan</strong> sesuatu di masa lampau.</p>
<ul><li><strong>I / he / she / it → was</strong>: <em>Kennedy was President of the USA in the 1960s.</em></li>
<li><strong>you / we / they → were</strong>: <em>The Beatles were from Liverpool.</em></li>
<li>Negatif: <strong>wasn't / weren't</strong>: <em>Marie Curie wasn't French. She was Polish.</em></li>
<li>Pertanyaan: pindahkan ke depan: <em>Were you born at home or in hospital?</em> Jawaban singkat: <em>Yes, I was. / No, I wasn't.</em></li></ul>
<p>Bahasa Indonesia tidak mengubah kata kerja (“saya <em>sedang/dulu</em> di rumah”), jadi yang sering terjadi adalah kalimat tanpa <em>be</em> sama sekali: <s>I at home yesterday</s>. Yang benar: <em>I <strong>was</strong> at home yesterday.</em></p>`, "Bagian 2"),
  tip("Kesalahan yang sering terjadi", "<s>I born in 2005</s> → <em>I <strong>was born</strong> in 2005</em>. • <s>They was late</s> → <em>They <strong>were</strong> late</em>. • <s>She didn't was at home</s> → <em>She <strong>wasn't</strong> at home</em>. • <s>He was work in a bank</s> → <em>He <strong>worked</strong> in a bank</em> (kalau sudah ada kata kerja lain, was tidak dipakai).", "warn"),
  free("Latihan • was/were", "Isi was, were, wasn't, atau weren't", "Subjeknya I/he/she/it atau you/we/they?", [
    ["Mozart ___ born in 1756.", "was"], ["Tolstoy and Chekhov ___ Russian writers.", "were"], ["Galileo ___ a footballer. He was a scientist. (negatif)", ["wasn't", "was not"]], ["How old ___ your parents when you were born?", "were"],
    ["What ___ your favourite food when you were little?", "was"], ["We ___ in class yesterday. It was Sunday. (negatif)", ["weren't", "were not"]]
  ]),
  A("Past Simple: Regular Verb", `<p><strong>Regular verb</strong> adalah kata kerja yang bentuk lampaunya (V2) dibuat dengan <strong>-ed</strong>. Pakai V2 untuk kejadian yang <strong>sudah selesai</strong> dan waktunya jelas: <em>He studied physics at Oxford. She graduated in 2002.</em></p>
<p>V2 sama untuk semua subjek. Tidak ada <em>-s</em> untuk he/she/it: <em>I worked, she worked, they worked.</em></p>`, "Bagian 3"),
  T("Tabel Interaktif", "Ejaan -ed: Lihat Huruf Terakhirnya", ["Pola", "Cara", "Contoh"],
    [["Kebanyakan kata kerja", "+ <strong>ed</strong>", "work → worked, invent → invented"], ["Berakhiran <strong>e</strong>", "+ <strong>d</strong>", "love → loved, arrive → arrived"], ["Satu suku kata: konsonan + vokal + konsonan", "huruf akhir digandakan + <strong>ed</strong>", "stop → stopped, plan → planned"], ["Konsonan + <strong>y</strong>", "y diganti <strong>ied</strong>", "study → studied, carry → carried"], ["Vokal + <strong>y</strong>", "+ <strong>ed</strong>", "play → played, enjoy → enjoyed"]],
    [{ label: "Kapan digandakan", target: "row", row: 2, title: "Tidak untuk w, x, y dan dua vokal", text: "<em>stop</em> digandakan karena vokalnya satu. <em>cook</em> tidak (dua vokal: oo), <em>work</em> tidak (dua konsonan: rk), <em>fix</em> tidak (x). ➕ British juga menggandakan <em>travel → travelled</em>." },
      { label: "Bunyi", target: "row", row: 0, title: "Tiga bunyi -ed", text: "/t/ setelah bunyi tak bersuara: <em>worked</em>. /d/ setelah bunyi bersuara: <em>loved</em>. /ɪd/ (tambah satu suku kata) hanya setelah t atau d: <em>wanted, needed</em>." }]),
  A("Past Simple: Irregular Verb", `<p><strong>Irregular verb</strong> tidak memakai <em>-ed</em>; bentuknya berubah sendiri dan harus dihafal. Justru kata kerja yang paling sering dipakai kebanyakan irregular: <em>go, have, get, make, take, come</em>.</p>
<p>Supaya lebih mudah, hafalkan per kelompok bunyi, bukan urut abjad.</p>`, "Bagian 4"),
  { type: "cards", label: "Kelompok Bunyi", title: "Hafalkan Irregular per Pola", cols: 3, items: [
    { badge: "i → a", tone: "sky", title: "begin, swim, sit, give", text: "began, swam, sat, gave" }, { badge: "→ o", tone: "emerald", title: "write, ride, speak, steal, win", text: "wrote, rode, spoke, stole, won" }, { badge: "→ -ought / -aught", tone: "amber", title: "buy, think, teach", text: "bought, thought, taught" },
    { badge: "→ -t", tone: "violet", title: "leave, sleep, spend, lose", text: "left, slept, spent, lost" }, { badge: "e → o / e", tone: "rose", title: "get, forget, meet, read", text: "got, forgot, met, read (dibaca /red/)" }, { badge: "sendiri", tone: "slate", title: "go, have, make, take, come, find", text: "went, had, made, took, came, found" }
  ] },
  free("Latihan • V2", "Tulis bentuk lampaunya", "Regular → ejaan -ed. Irregular → bentuk hafalan.", [
    ["He (go) ___ to school in London.", "went"], ["She (become) ___ interested in computers.", "became"], ["They (decide) ___ to stay.", "decided"], ["I (take) ___ the bus yesterday.", "took"], ["He (die) ___ in 1943.", "died"], ["We (arrive) ___ two hours late.", "arrived"],
    ["She (begin) ___ work in 1995.", "began"], ["He (write) ___ an article about it.", "wrote"], ["They (get) ___ married in 1999.", "got"], ["I (study) ___ maths at university.", "studied"]
  ]),
  A("Bacaan: Penemu World Wide Web (ringkasan)", `<p>Bacaan modul menceritakan <strong>Tim Berners-Lee</strong>. Ia lahir di Inggris, kedua orang tuanya bekerja dengan komputer, lalu ia belajar fisika di Oxford University. Di sana ia membuat komputer pertamanya dari televisi bekas. Setelah lulus pada 1976 ia bekerja di perusahaan komputer di Inggris, dan pada 1989 di Swiss muncul gagasan jaringan informasi internasional yang saling terhubung: <strong>world wide web</strong>. Ia memutuskan gagasan itu gratis untuk semua orang.</p>
<p>Kosakata kunci: <em>ordinary</em> (biasa), <em>surprising</em> (mengejutkan), <em>to become</em> (menjadi), <em>to be interested in</em> (tertarik pada), <em>to graduate</em> (lulus kuliah), <em>a network</em> (jaringan), <em>to decide</em> (memutuskan), <em>to be linked</em> (terhubung).</p>
<p>Perhatikan pembagian tense-nya: yang sudah lewat memakai past (<em>was born, went, made</em>), yang masih benar sampai sekarang memakai present (<em>He lives in the USA</em>).</p>`, "Bagian 5"),
  A("Bacaan: Siapa Penemu Telepon dan Radio? (ringkasan)", `<p>Teks kedua dipakai untuk latihan V2. Isinya: Alexander Graham Bell terkenal sebagai penemu telepon, padahal <strong>Antonio Meucci</strong> lebih dulu membuat alat serupa untuk istrinya yang sakit, tetapi ia terlalu miskin untuk mengurus paten. Untuk radio, <strong>Marconi</strong> terkenal sebagai penemunya, sedangkan <strong>Nikola Tesla</strong> sudah menulis tentang temuannya lebih dulu.</p>
<p>V2 yang diuji: <em>invented, was, shared, made, could, wanted, took, needed, arrived, believed, described, decided, stole, wrote, began, won, died</em>.</p>`, "Bagian 6"),
  A("Tahun, Dekade, dan Abad", `<p><strong>Tahun</strong> dibaca dua angka-dua angka: 1985 = <em>nineteen | eighty-five</em>. Tahun 2000–2009 dibaca sebagai bilangan: <em>two thousand and six</em>. Tahun 2010 ke atas biasanya <em>twenty ten, twenty twenty</em>.</p>
<p><strong>Dekade</strong> (rentang sepuluh tahun) ditulis dengan <em>the</em> dan <em>-s</em>: <em>the 1960s</em>, dibaca <em>the nineteen-sixties</em>. Singkatnya <em>the 60s</em>.</p>
<p><strong>Abad</strong> memakai bilangan urut: <em>the eighteenth century</em>. Karena abad pertama dimulai dari tahun 1, abad selalu lebih satu daripada angka depan tahunnya: 1756 ada di abad ke-<strong>18</strong>. Sama seperti di bahasa Indonesia (tahun 2026 = abad ke-21).</p>
<p>Preposisinya semua <strong>in</strong>: <em>in 1917, in the 80s, in the sixteenth century</em>. Untuk rentang: <em>from 1939 to 1945</em>.</p>`, "Bagian 7"),
  A("Tanggal: Ditulis dan Diucapkan", `<p>Tanggal memakai bilangan <strong>urut</strong> (<em>ordinal numbers</em>). Ada dua cara mengucapkannya, dan keduanya benar:</p>
<ul><li><em><strong>the</strong> seventh <strong>of</strong> May</em></li><li><em>May <strong>the</strong> seventh</em></li></ul>
<p>Ditulis cukup <em>7th May</em> atau <em>May 7th</em>; kata <em>the</em> dan <em>of</em> hanya diucapkan. Preposisi untuk tanggal adalah <strong>on</strong>: <em>on 7th May</em>. Kalau hanya bulan, <strong>in</strong>: <em>in May</em>.</p>`, "Bagian 8"),
  T("Tabel Interaktif", "Bilangan Urut yang Tidak Mengikuti Pola -th", ["Angka", "Ditulis", "Dibaca"],
    [["1", "1st", "first"], ["2", "2nd", "second"], ["3", "3rd", "third"], ["5", "5th", "fifth"], ["8", "8th", "eighth"], ["9", "9th", "ninth"], ["12", "12th", "twelfth"], ["20", "20th", "twentieth"], ["21", "21st", "twenty-first"], ["22", "22nd", "twenty-second"], ["31", "31st", "thirty-first"]],
    [{ label: "Puluhan", target: "row", row: 7, title: "-y menjadi -ieth", text: "twenty → twen<strong>tieth</strong>, thirty → thir<strong>tieth</strong>." }, { label: "Gabungan", target: "row", row: 8, title: "Hanya kata terakhir yang berubah", text: "twenty-<strong>first</strong>, twenty-<strong>second</strong>, thirty-<strong>first</strong>. Bukan <s>twentieth-first</s>." }]),
  A("Keterangan Waktu Lampau", `<p>Kata-kata ini memberi tahu bahwa kalimatnya past simple. Kalau di soal ada salah satunya, kata kerjanya pasti V2 atau was/were.</p>
<ul><li><strong>last</strong> + night / week / month / year / Tuesday / August: yang terakhir lewat, <strong>tanpa preposisi</strong>.</li>
<li>lama waktu + <strong>ago</strong>: dihitung mundur dari sekarang: <em>ten minutes ago, two weeks ago</em>.</li>
<li><strong>yesterday</strong> (+ morning / afternoon / evening): kemarin. Untuk malam: <em>last night</em>, bukan <s>yesterday night</s>.</li>
<li><strong>when</strong> + kalimat lampau: <em>when I was eight, when I was born</em>.</li></ul>
<p>Pertanyaan permainan di modul: <em>When was the last time you went to the cinema?</em> Jawab dengan <em>ago</em> atau <em>last</em>: <em>About a month ago. / Last weekend.</em></p>`, "Bagian 9"),
  A("Tugas: Menceritakan Riwayat Hidup", `<p>Kerangka kalimat dari modul yang bisa langsung diisi dengan datamu sendiri:</p>
<ul><li><em>I <strong>was born</strong> in (tahun/kota).</em></li><li><em>I <strong>went</strong> to school in (kota).</em></li><li><em>As a child I <strong>loved</strong> (verb-ing).</em> Sebagai anak kecil saya suka …</li><li><em>When I was (umur), I <strong>became</strong> interested in (hal).</em></li><li><em>I <strong>left</strong> school when I was (umur).</em> <em>leave school</em> = lulus/keluar dari sekolah.</li><li><em>I <strong>studied</strong> (jurusan) at university.</em></li><li><em>In (tahun) I <strong>started</strong> work as a (pekerjaan).</em></li></ul>`, "Bagian 10"),
  tip("Contoh singkat", "<em>I <strong>was</strong> born in Solo in 2005. As a child I <strong>loved</strong> drawing. When I <strong>was</strong> fifteen, I <strong>became</strong> interested in computers. I <strong>left</strong> school in 2023 and <strong>got</strong> a job in a small shop. Now I <strong>work</strong> in the morning and <strong>study</strong> information systems in the evening.</em> Kalimat terakhir kembali ke present simple karena masih berlaku sekarang.", "info"),
  say("🔊 Pelafalan", "was/were, -ed, Tahun, dan Tanggal", [
    ["He was born in New York.", "was lemah /wəz/"], ["Where were you born?", "were lemah /wə/"], ["He wasn't French.", "wasn't kuat /ˈwɒznt/"], ["They weren't from London.", "weren't /wɜːnt/"], ["worked", "satu suku kata /wɜːkt/", "Bukan “wor-ked”."], ["studied", "dua suku kata"], ["wanted", "dua suku kata", "Berakhir /t/, jadi -ed dibaca /ɪd/."], ["decided", "tiga suku kata"],
    ["nineteen eighty-five", "1985"], ["two thousand and six", "2006"], ["the seventh of May", "7 Mei"], ["the thirty-first of December", "31 Desember"]
  ], 3),
  tip("Bunyi /ɔː/ dan /ɜː/", "Modul melatih dua vokal panjang: /ɔː/ di <em>walk, born, August, daughter, morning, law, quarter</em> dan /ɜː/ di <em>first, birthday, work, girl, learn, third, Turkey</em>. Pasangan yang sering tertukar: <em>walk</em> /wɔːk/ (berjalan) dan <em>work</em> /wɜːk/ (bekerja).", "info")
];
