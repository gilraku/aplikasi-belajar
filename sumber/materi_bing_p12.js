// Materi Lengkap Bahasa Inggris P12 — Module 10 Street life
const { box, arrow, svg, text, diagram } = require("./svg.js");
const { free, A, tip, say, T } = require("./bing_uas_util.js");

const banding = diagram({
  label: "Diagram Interaktif", title: "Michelle Setiap Hari dan Michelle Malam Ini", desc: "Orangnya sama, tetapi tense-nya berbeda. Klik setiap bagian.", minw: 560,
  svg: svg(760, 210,
    arrow(20, 130, 740, 130, { w: 3 }) + text(60, 185, "dulu", { size: 13, color: "#475569" }) + text(700, 185, "nanti", { size: 13, color: "#475569" }) +
    box(60, 60, 60, 46, "Sen", "sky", "s", { size: 13 }) + box(130, 60, 60, 46, "Sel", "sky", "s", { size: 13 }) + box(200, 60, 60, 46, "Rab", "sky", "s", { size: 13 }) + box(270, 60, 60, 46, "Kam", "sky", "s", { size: 13 }) +
    text(195, 30, "wears a uniform", { size: 15, color: "#0c4a6e" }) +
    box(400, 60, 130, 46, "Jumat malam", "amber", "c", { size: 13 }) + arrow(465, 106, 465, 126) + text(465, 30, "is wearing a pink top", { size: 15, color: "#78350f" }) + text(465, 160, "NOW", { size: 14, color: "#78350f" }) +
    box(590, 60, 130, 46, "usually / now?", "violet", "t", { size: 13 })
  ),
  parts: [
    { id: "s", label: "Hari kerja", title: "Berulang → present simple", text: "<em>At work, Michelle <strong>wears</strong> dark colours.</em> Terjadi berulang kali; bukan tentang saat ini." },
    { id: "c", label: "Jumat malam", title: "Sedang berlangsung → present continuous", text: "<em>This evening she<strong>'s wearing</strong> a new pink top.</em> Hanya untuk saat ini, dan akan berakhir." },
    { id: "t", label: "Penanda waktu", title: "Kata yang membocorkan tense", text: "Simple: <em>usually, always, often, normally, every day</em>. Continuous: <em>now, today, at the moment</em>." }
  ]
});

module.exports = [
  A("Isi Module 10", `<p>Judul di LMS memakai kata <strong>Progressive</strong>, sedangkan modul <em>Street life</em> menyebutnya <strong>Present continuous</strong>. Maksudnya sama. Isinya: bentuk dan pemakaian present continuous, bedanya dengan present simple, kosakata pakaian, menggambarkan orang, dan bertanya dengan sopan di jalan.</p>`, "Bagian 1"),
  A("Present Continuous: Sedang Terjadi", `<p><strong>Present continuous</strong> dipakai untuk tindakan yang <strong>sedang berlangsung sekarang</strong>, atau di sekitar sekarang. Dalam bahasa Indonesia kita menambahkan kata “sedang”; dalam bahasa Inggris yang berubah kata kerjanya:</p>
<p><strong>subjek + am / is / are + verb-ing</strong></p>
<ul><li><em>I<strong>'m waiting</strong> for a bus.</em> Saya sedang menunggu bus.</li><li><em>It<strong>'s raining</strong>.</em> Sedang hujan.</li><li><em>They <strong>aren't telling</strong> the truth.</em> Mereka tidak berkata jujur (saat ini).</li><li><em>What <strong>are</strong> you <strong>doing</strong>?</em> Kamu sedang apa?</li></ul>
<p>“Di sekitar sekarang” berarti tidak harus tepat pada detik ini: <em>I'm reading a good book</em> (sedang dalam proses membaca buku itu minggu ini).</p>
<p>Dipakai juga saat menggambarkan foto atau gambar: <em>He's cleaning windows. They're playing football.</em></p>`, "Bagian 2"),
  tip("Kesalahan yang sering terjadi", "<s>She reading</s> → <em>She <strong>is</strong> reading</em> (be hilang). • <s>She is read</s> → <em>She is read<strong>ing</strong></em>. • <s>He don't working</s> → <em>He <strong>isn't</strong> working</em>. • <s>What you are doing?</s> → <em>What <strong>are you</strong> doing?</em>", "warn"),
  T("Tabel Interaktif", "Ejaan -ing", ["Akhir kata kerja", "Aturan", "Contoh"],
    [["Kebanyakan, termasuk -y", "+ ing", "eat → eating, play → playing, study → studying"], ["-e", "e dibuang", "ride → riding, write → writing, have → having"], ["Konsonan + satu vokal + konsonan", "digandakan", "sit → sitting, get → getting, stop → stopping, run → running"], ["-ie", "→ ying", "lie → lying, die → dying"]],
    [{ label: "Tidak digandakan", target: "row", row: 2, title: "read, clean, wear, play", text: "<em>read, clean</em>: dua vokal. <em>wear</em>: dua vokal. <em>play, buy, draw</em>: berakhiran y atau w, tidak pernah digandakan." }, { label: "-ee tetap", target: "row", row: 1, title: "see → seeing", text: "Yang dibuang hanya -e tunggal. <em>see → seeing</em>, <em>be → being</em>." }]),
  free("Latihan • Sedang Apa?", "Ketik am/is/are + verb-ing (singkatan juga boleh untuk am/is/are)", "Contoh: He (clean) ___ windows. → is cleaning", [
    ["I (wait) ___ for a bus.", ["am waiting", "'m waiting"]], ["She (eat) ___ a sandwich.", ["is eating", "'s eating"]], ["They (play) ___ football.", ["are playing", "'re playing"]], ["He (ride) ___ a bicycle.", ["is riding", "'s riding"]], ["We (sit) ___ near the board.", ["are sitting", "'re sitting"]], ["The girls (laugh) ___.", ["are laughing", "'re laughing"]], ["It (not rain) ___ now.", ["isn't raining", "is not raining", "'s not raining"]]
  ]),
  banding,
  A("Present Simple atau Present Continuous?", `<p>Pertanyaan yang menentukan: <strong>biasanya begitu, atau sedang terjadi sekarang?</strong></p>
<ul><li><strong>Present simple</strong>: kebiasaan dan hal yang umumnya benar. <em>She <strong>wears</strong> a uniform at work.</em></li><li><strong>Present continuous</strong>: sekarang, dan bersifat sementara. <em>She<strong>'s wearing</strong> a blue skirt tonight.</em></li></ul>
<p>Sepasang pertanyaan yang sering tertukar:</p>
<ul><li><em>What <strong>do</strong> you <strong>do</strong>?</em> = Apa pekerjaanmu? → <em>I'm a student.</em></li><li><em>What <strong>are</strong> you <strong>doing</strong>?</em> = Kamu sedang apa? → <em>I'm studying.</em></li></ul>`, "Bagian 3"),
  T("Tabel Interaktif", "Pasangan Kalimat: Simple dan Continuous", ["Biasanya (simple)", "Sekarang (continuous)", "Bedanya"],
    [["I drive to work.", "I'm driving to work.", "kebiasaan / sedang di jalan"], ["Do you wear glasses?", "Are you wearing glasses?", "orang berkacamata atau bukan / sekarang dipakai atau tidak"], ["It rains a lot here.", "It's raining.", "iklim / cuaca saat ini"], ["He doesn't work on Saturdays.", "He isn't working today.", "jadwal tetap / hanya hari ini"], ["I like this song.", "— (tetap: I like this song.)", "perasaan: tidak ada bentuk -ing"]],
    [{ label: "➕ Stative verbs", target: "row", row: 4, title: "Kata kerja tanpa bentuk -ing", text: "<em>like, love, hate, want, need, know, understand, remember</em>. <em>I <strong>know</strong> him</em>, bukan <s>I'm knowing him</s>. <em>have got</em> juga tidak: <em>She<strong>'s got</strong> blue eyes</em>." },
      { label: "Kata tanya", target: "row", row: 1, title: "do/does atau am/is/are?", text: "Bentuk V1 berpasangan dengan <em>do/does</em>. Bentuk -ing berpasangan dengan <em>am/is/are</em>. Campuran seperti <s>Do you wearing</s> selalu salah." }]),
  free("Latihan • Simple atau Continuous", "Ketik kata kerjanya dalam bentuk yang tepat", "Cari penanda waktunya dulu. Singkatan boleh.", [
    ["People normally (wear) ___ jeans in my office.", "wear"], ["The boss (not wear) ___ a suit, as a rule.", ["doesn't wear", "does not wear"]], ["Today I (wear) ___ shorts because it's hot.", ["am wearing", "'m wearing"]], ["Our teacher (write) ___ on the board at the moment.", ["is writing", "'s writing"]], ["She often (go) ___ to the gym.", "goes"], ["Where's Tom? He (have) ___ a shower.", ["is having", "'s having"]], ["I (hate) ___ this jumper.", "hate"]
  ]),
  A("Kosakata: Pakaian", `<p><strong>wear</strong> berarti memakai di badan: <em>wear a suit, wear glasses, wear make-up</em>. <strong>carry</strong> berarti membawa: <em>carry a briefcase</em> (tas kerja), <em>a handbag, a backpack</em>. ➕ Proses memakainya memakai <strong>put on</strong>: <em>He's putting on his shoes</em> (sedang mengenakan sepatu).</p>
<p>Benda yang punya dua kaki/bagian selalu <strong>jamak</strong>: <em>trousers, jeans, shorts, tights</em>. Tidak ada <s>a trouser</s>. Untuk menghitungnya: <em>a pair of trousers</em>. Kata kerjanya juga jamak: <em>These jeans <strong>are</strong> expensive.</em></p>
<p>Gaya: <em>smart clothes</em> = pakaian rapi/formal, <em>casual clothes</em> = pakaian santai. Hati-hati: <em>smart</em> di sini bukan “pintar”.</p>`, "Bagian 4"),
  A("Menggambarkan Orang", `<p>Bahasa Indonesia memakai satu pola (“dia tinggi, rambutnya panjang”), sedangkan bahasa Inggris memakai tiga kata kerja yang berbeda:</p>
<ul><li><strong>be</strong> + sifat: <em>She<strong>'s</strong> tall and slim. He<strong>'s</strong> well-built. He<strong>'s</strong> in his forties.</em></li><li><strong>have got</strong> + bagian tubuh: <em>She<strong>'s got</strong> long blond hair. He<strong>'s got</strong> a beard. She<strong>'s got</strong> blue eyes.</em></li><li><strong>wear</strong> + pakaian/aksesori: <em>He<strong>'s wearing</strong> a suit. She <strong>wears</strong> glasses.</em></li></ul>
<p><em>hair</em> uncountable: <em>She's got long <strong>hair</strong></em>, bukan <s>long hairs</s>. Urutannya: panjang dulu, baru warna: <em>short dark hair</em>.</p>
<p><em>'s</em> bisa berarti <em>is</em> atau <em>has</em>: <em>She<strong>'s</strong> tall</em> (is), <em>She<strong>'s</strong> got long hair</em> (has).</p>`, "Bagian 5"),
  tip("Kerangka menggambarkan diri sendiri", "<em>I'm (not very tall). I've got (short black hair and brown eyes). I'm in my (twenties). I wear (glasses). I usually wear (jeans and T-shirts). Today I'm wearing (a blue shirt).</em> Dua kalimat terakhir sengaja berbeda tense: kebiasaan, lalu hari ini.", "info"),
  A("Real Life: Bertanya di Jalan", `<p>Awali dengan <strong>Excuse me</strong> dan tutup dengan <strong>please</strong>. Kalimat perintah seperti <em>Tell me the time, please</em> atau <em>Give me some change</em> benar secara grammar, tetapi terdengar kasar kepada orang yang tidak dikenal. Ganti dengan pertanyaan.</p>
<ul><li>Jam: <em>Have you got <strong>the time</strong>, please?</em> Dengan <em>the</em> artinya “jam berapa”. ➕ <em>Have you got <strong>time</strong>?</em> tanpa <em>the</em> artinya “ada waktu luang?”.</li><li>Uang receh: <em>Have you got any <strong>change</strong>, please?</em></li><li>Kursi: <em>Is anyone sitting here?</em></li><li>Bus: <em>Is this bus going to the city centre?</em></li><li>Parkir: <em>Is it okay to park here?</em></li><li>Arah: <em>Is this the way to the station?</em></li></ul>`, "Bagian 6"),
  say("🔊 Pelafalan", "Akhiran -ing, Pakaian, dan Pertanyaan Sopan", [
    ["laughing", "LAAF-ing", "gh dibaca /f/."], ["It's raining.", "-ing = /ɪŋ/, tanpa bunyi g yang jelas"], ["She's wearing a suit.", "suit dibaca /suːt/", "Bukan “su-it”."], ["clothes", "/kləʊðz/", "Satu suku kata, bukan “klo-thes”."], ["trousers", "TRAU-zəz"], ["tie", "sama vokalnya dengan tights"], ["jumper", "JUM-pə"], ["moustache", "mə-STAASH"],
    ["Have you got the time, please?", "nada naik di akhir"], ["Is anyone sitting here?", "kursi ini kosong?"], ["Have you got any change, please?", "ada uang receh?"], ["Is this the way to the station?", "arah ke stasiun"]
  ], 3),
  { type: "reveal", label: "Latihan Bunyi", title: "Vokal yang Digarisbawahi: Sama atau Berbeda?", cols: 3, items: [
    { prompt: "t<u>ie</u> / t<u>igh</u>ts", answer: "Sama", reason: "/aɪ/ dan /aɪ/" }, { prompt: "c<u>oa</u>t / sc<u>ar</u>f", answer: "Berbeda", reason: "/əʊ/ dan /ɑː/" }, { prompt: "sh<u>oe</u>s / b<u>oo</u>ts", answer: "Sama", reason: "/uː/ dan /uː/" }, { prompt: "b<u>e</u>lt / dr<u>e</u>ss", answer: "Sama", reason: "/e/ dan /e/" }, { prompt: "s<u>o</u>cks / gl<u>o</u>ves", answer: "Berbeda", reason: "/ɒ/ dan /ʌ/" }, { prompt: "sh<u>ir</u>t / sh<u>or</u>ts", answer: "Berbeda", reason: "/ɜː/ dan /ɔː/" }, { prompt: "sk<u>ir</u>t / s<u>ui</u>t", answer: "Berbeda", reason: "/ɜː/ dan /uː/" }, { prompt: "s<u>a</u>ndals / h<u>a</u>ndbag", answer: "Sama", reason: "/æ/ dan /æ/" }, { prompt: "j<u>u</u>mper / j<u>a</u>cket", answer: "Berbeda", reason: "/ʌ/ dan /æ/" }
  ] }
];
