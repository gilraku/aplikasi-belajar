// Materi Lengkap Bahasa Inggris P13 — Module 11 The world around us
const { box, arrow, svg, text, diagram } = require("./svg.js");
const { free, A, tip, say, T } = require("./bing_uas_util.js");

const susunan = diagram({
  label: "Diagram Interaktif", title: "Isi Kotak-Kotak Pertanyaan", desc: "Contoh: How many hours do you sleep? Klik setiap bagian untuk melihat fungsinya.", minw: 600,
  svg: svg(780, 170,
    box(10, 60, 130, 54, "How many", "amber", "w", { size: 16 }) + box(160, 60, 120, 54, "hours", "rose", "n", { size: 16 }) + box(300, 60, 110, 54, "do", "sky", "a", { size: 16 }) + box(430, 60, 110, 54, "you", "emerald", "s", { size: 16 }) + box(560, 60, 130, 54, "sleep", "violet", "v", { size: 16 }) + text(725, 92, "?", { size: 26, color: "#334155" }) +
    text(75, 40, "kata tanya", { size: 13, color: "#475569" }) + text(220, 40, "+ noun", { size: 13, color: "#475569" }) + text(355, 40, "bantu", { size: 13, color: "#475569" }) + text(485, 40, "subjek", { size: 13, color: "#475569" }) + text(625, 40, "V1", { size: 13, color: "#475569" })
  ),
  parts: [
    { id: "w", label: "How many", title: "Kata tanya selalu paling depan", text: "What, Which, How far, How often, dan seterusnya." },
    { id: "n", label: "hours", title: "Kata benda menempel pada kata tanya", text: "Hanya untuk <em>What / Which / What kind of / How many / How much</em>. <em>How far, How often, How long</em> tidak perlu kata benda." },
    { id: "a", label: "do", title: "Kata bantu", text: "<em>do/does/did</em> untuk kata kerja biasa; <em>can</em> dan <em>am/is/are/was/were</em> maju sendiri tanpa <em>do</em>." },
    { id: "s", label: "you", title: "Subjek", text: "Selalu setelah kata bantu. <s>How many hours you sleep?</s> salah karena kata bantunya hilang." },
    { id: "v", label: "sleep", title: "Kata kerja dasar", text: "Tanpa -s, -ed, atau -ing: <em>How many hours does she <strong>sleep</strong>?</em>" }
  ]
});

module.exports = [
  A("Isi Module 11", `<p>Topik LMS <strong>WH Questions</strong> ada di bagian <em>Question words</em> modul <em>The world around us</em>. Selain itu module ini memuat <em>can/can't</em>, <em>article</em> (a, the, tanpa article), nama hewan dan bentang alam, serta cara membaca angka besar.</p>`, "Bagian 1"),
  A("Kata Tanya Dasar", `<p>Disebut “WH” karena hampir semuanya diawali <strong>wh-</strong>: <em>who, what, which, where, when, why</em>. <strong>How</strong> ikut dimasukkan walaupun hurufnya berbeda.</p>
<ul><li><strong>Who</strong> = siapa: <em>Who is your teacher?</em></li><li><strong>What</strong> = apa: <em>What do kangaroos eat?</em></li><li><strong>Which</strong> = yang mana</li><li><strong>Where</strong> = di mana/ke mana: <em>Where do kangaroos come from?</em></li><li><strong>When</strong> = kapan</li><li><strong>Why</strong> = mengapa, dijawab dengan <em>Because …</em></li><li><strong>How</strong> = bagaimana/dengan cara apa: <em>How do you get to work?</em></li></ul>
<p>➕ <strong>Whose</strong> menanyakan kepemilikan: <em>Whose bag is this?</em> Jangan tertukar dengan <em>who's</em> (= who is).</p>`, "Bagian 2"),
  A("Kata Tanya dengan How", `<p>Bahasa Indonesia memakai “berapa” untuk hampir semuanya. Bahasa Inggris memilih kata tanya menurut <strong>apa yang diukur</strong>:</p>
<ul><li><strong>How far</strong>: jarak. <em>How far is it to the station? Ten kilometres.</em></li><li><strong>How long</strong>: lama waktu (atau panjang benda). <em>How long do you sleep? Eight hours.</em></li><li><strong>How often</strong>: seberapa sering. <em>How often do you go swimming? Every day.</em></li><li><strong>How fast</strong>: kecepatan. <em>How fast can a cat run?</em></li><li><strong>How tall</strong>: tinggi orang, bangunan, pohon. ➕ Untuk gunung biasanya <em>How high</em>.</li><li><strong>How old</strong>: umur. <em>How old is your house?</em></li><li><strong>How many</strong> + benda jamak yang bisa dihitung: <em>How many cousins have you got?</em></li><li><strong>How much</strong> + benda yang tidak bisa dihitung: <em>How much water …?</em> Sendirian: harga (<em>How much is it?</em>) atau berat (<em>How much does it weigh?</em>).</li></ul>`, "Bagian 3"),
  tip("Kesalahan yang sering terjadi", "<s>How long is it to Jakarta?</s> untuk jarak → <em>How <strong>far</strong> is it to Jakarta?</em> • <s>How much brothers</s> → <em>How <strong>many</strong> brothers</em>. • <s>How old are your house?</s> → <em>How old <strong>is</strong> your house?</em> • Umur dijawab dengan be: <em>I<strong>'m</strong> twenty</em>, bukan <s>I have twenty years</s>.", "warn"),
  A("What, Which, atau What kind of?", `<p><strong>What</strong> dipakai kalau kemungkinan jawabannya banyak dan bebas: <em>What music do you like?</em></p>
<p><strong>Which</strong> dipakai kalau pilihannya sedikit atau sudah disebutkan: <em>Which do you like best, tea or coffee?</em> <em>Which city do you come from, Solo or Klaten?</em></p>
<p><strong>What kind of / What kinds of</strong> menanyakan jenis: <em>What kind of music do you like? Rock and pop.</em> Jangan lupa <em>of</em>.</p>
<p><em>Which</em> atau <em>what</em> + kata benda juga bisa menjadi subjek kalimat: <em><strong>Which animals</strong> can't jump?</em> Di sini susunannya sama seperti kalimat biasa, tanpa <em>do</em>.</p>`, "Bagian 4"),
  susunan,
  T("Tabel Interaktif", "Pertanyaan Subjek dan Pertanyaan Objek", ["Yang ditanyakan", "Contoh", "Jawaban"],
    [["Objek (pakai do/does/did)", "What <strong>did</strong> Tolstoy <strong>write</strong>?", "War and Peace."], ["Subjek (tanpa do/does/did)", "Who <strong>wrote</strong> War and Peace?", "Tolstoy."], ["Objek", "Which animals <strong>do</strong> you <strong>like</strong>?", "Dogs."], ["Subjek", "Which animals <strong>live</strong> in Africa?", "Lions, elephants …"]],
    [{ label: "➕ Cara mengecek", target: "col", col: 2, title: "Masukkan jawabannya ke kalimat", text: "“Tolstoy wrote …” → jawabannya di depan kata kerja (subjek) → tanpa did. “Tolstoy wrote War and Peace” → jawabannya di belakang (objek) → pakai did." }]),
  free("Latihan • Tulis Kata Tanyanya", "Ketik kata tanya (satu sampai tiga kata)", "Lihat jawabannya: jarak, waktu, jumlah, atau pilihan?", [
    ["___ is the speed limit in your country? 100 kph.", "What"], ["___ does your car go? 180 kph.", "How fast"], ["___ people live in your town? 500,000.", "How many"], ["___ is the tallest building? 240 metres.", "How tall"], ["___ do you weigh? 55 kilos.", "How much"], ["___ is your country from north to south? 1,000 km.", "How far"], ["___ are you? Nineteen.", "How old"], ["___ do you prefer, tea or coffee?", "Which"], ["___ do you study English? Twice a week.", "How often"]
  ]),
  A("can / can't: Bisa dan Tidak Bisa", `<p><strong>can</strong> + V1 menyatakan kemampuan: <em>Chimpanzees <strong>can learn</strong> sign language.</em> Negatifnya <strong>can't</strong> (<em>cannot</em>): <em>Elephants <strong>can't jump</strong>.</em></p>
<p>Bentuknya sama untuk semua subjek (tidak ada <s>she cans</s>), tanpa <em>to</em> (<s>can to swim</s>), dan tanpa <em>do</em>: <em><strong>Can</strong> you play chess?</em> Jawaban: <em>Yes, I can. / No, I can't.</em> atau <em>Yes, but not very well.</em></p>
<p>Dengan kata tanya: <em>How far <strong>can</strong> you swim? How fast <strong>can</strong> you type?</em></p>`, "Bagian 5"),
  A("Kosakata: Hewan dan Alam", `<ul><li><strong>Hewan</strong>: bird (burung), insect (serangga), snail (siput), donkey (keledai), dolphin (lumba-lumba), whale (paus), cow (sapi), ant (semut), bee (lebah), spider (laba-laba), lion (singa).</li><li><strong>Alam</strong>: mountain (gunung), volcano (gunung berapi), lake (danau), river (sungai), sea (laut), the earth (bumi), the moon (bulan).</li><li><strong>human being</strong> = manusia (sebagai makhluk). Jamaknya <em>human beings</em>.</li></ul>
<p><em>the earth, the moon, the sun</em> memakai <strong>the</strong> karena hanya ada satu.</p>`, "Bagian 6"),
  A("Fakta dari Bacaan Module 11", `<p>Teks <em>Amazing facts about the natural world</em> berisi kumpulan fakta, dan satu di antaranya sengaja salah. Ringkasannya:</p>
<ul><li>Sekitar 18 juta orang berulang tahun pada hari yang sama denganmu.</li><li>Kita tidak merasakannya, tetapi bumi berputar sekitar 1.670 kilometer per jam di khatulistiwa.</li><li>Siput bisa tidur sampai tiga tahun.</li><li>Burung <em>Arctic tern</em> terbang puluhan ribu kilometer setiap tahun.</li><li>Sekitar 10% orang kidal (<em>left-handed</em>).</li><li>Simpanse bisa mempelajari ratusan tanda bahasa isyarat.</li></ul>
<p>Yang salah adalah pernyataan bahwa <strong>Afrika tidak punya gunung berapi aktif</strong>. Afrika punya beberapa, misalnya Nyiragongo di Republik Demokratik Kongo.</p>
<p>➕ Pernyataan bahwa anjing tidak bisa melihat warna juga sudah tidak tepat. Penelitian menunjukkan anjing masih membedakan biru dan kuning, tetapi sulit membedakan merah dan hijau.</p>`, "Bagian 7"),
  A("Article: a, the, atau Tanpa Article", `<p>Bahasa Indonesia tidak punya article, jadi bagian ini perlu perhatian. Tanyakan: <strong>apakah pendengar tahu yang mana?</strong></p>
<ul><li><strong>a / an</strong>: pertama kali disebut, atau tidak penting yang mana. <em>We stayed in <strong>a</strong> hotel.</em></li><li><strong>the</strong>: sudah jelas yang mana, karena sudah disebut, hanya ada satu, atau terlihat dari situasinya. <em><strong>The</strong> hotel had a pool. There's a spider in <strong>the</strong> bath!</em></li><li><strong>Tanpa article</strong>: membicarakan semuanya secara umum, dengan bentuk jamak atau uncountable. <em>Dogs don't like cats. I love chocolate.</em></li></ul>
<p>Cerita biasanya mengikuti urutan ini: <em>I've got <strong>a</strong> cat. <strong>The</strong> cat is very old. I love <strong>cats</strong>.</em></p>`, "Bagian 8"),
  tip("Kesalahan yang sering terjadi", "<s>I love the animals</s> (kalau maksudnya semua hewan) → <em>I love animals</em>. • <s>I have dog</s> → <em>I have <strong>a</strong> dog</em> (countable tunggal tidak boleh berdiri sendiri). • <s>a insect</s> → <em><strong>an</strong> insect</em>.", "warn"),
  A("Membaca Angka Besar", `<p>Urutannya: <em>hundred</em> (ratus), <em>thousand</em> (ribu), <em>million</em> (juta), <em>billion</em> (miliar). Tanda bacanya terbalik dari Indonesia: <strong>5,000</strong> = lima ribu, <strong>5.5</strong> = lima koma lima (<em>five point five</em>).</p>
<ul><li><strong>and</strong> dipakai sebelum puluhan/satuan (British): <em>505 = five hundred <strong>and</strong> five</em>; <em>250,000 = two hundred <strong>and</strong> fifty thousand</em>.</li><li>Tanpa -s setelah angka: <em>five <strong>million</strong></em>, <em>three <strong>hundred</strong></em>.</li><li>Desimal dibaca satu per satu: <em>1.25 = one point two five</em>.</li><li>Satuan: <em>kph = kilometres per hour / kilometres an hour</em>, <em>kg = kilos</em>, <em>1 m 55 = one metre fifty-five</em>.</li></ul>
<p>Coba angka lain di simulator <strong>Ketik Angka, Lihat Cara Membacanya</strong> di tab Simulator.</p>`, "Bagian 9"),
  say("🔊 Pelafalan", "the /ðə/ dan /ði/, serta wh-", [
    ["the sun", "/ðə/ sebelum bunyi konsonan"], ["the moon", "/ðə/"], ["the earth", "/ði/ sebelum bunyi vokal"], ["the end", "/ði/"], ["the afternoon", "/ði/"], ["the EU", "/ði iː juː/", "EU diawali bunyi /iː/."],
    ["when", "wh- = /w/"], ["which", "/wɪtʃ/", "Bunyinya sama dengan witch."], ["who", "/huː/", "Perkecualian: wh- dibaca /h/."], ["how", "/haʊ/", "Jangan tertukar dengan who."], ["volcano", "vol-KAY-noh"], ["kilometres per hour", "h pada hour tidak dibaca"]
  ], 3),
  tip("Mencatat kosakata", "Modul menyarankan mencatat lebih dari sekadar arti: <strong>jenis kata</strong> (noun, verb, adjective), <strong>tekanan</strong> (volCAno), <strong>bentuk khusus</strong> (jamak: volcanoes; lampau: swam), dan <strong>satu contoh kalimat</strong>. Kelompokkan menurut topik supaya lebih mudah diingat.", "info")
];
