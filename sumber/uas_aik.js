// Isi UAS (P16) AIK. Teks ayat diambil dari ayat_aik_uas.js (quran-json), tidak diketik ulang.
const { A, tip, tbl, brs, rv, ex, det, K, Q } = require("./uas_util.js");
const { diagram, svg, box, arrow, text } = require("./svg.js");
const ayat = require("./ayat_aik_uas.js");
const ay = (label, title, items) => ({ type: "ayat", label, title, items });

const inti = {
  9: { label: "Konsep akhlak", inti: "Beda etika, moral, dan akhlak, definisi al-Ghazali dan Ibrahim Anis, empat ciri perbuatan akhlak, serta ruang lingkupnya.", awas: "Moral itu lokal dan temporal, akhlak itu universal karena bersumber dari al-Qur’an dan Sunnah." },
  10: { label: "Liberalisasi, pluralisme", inti: "Empat bentuk liberalisasi pemikiran, pengertian pluralisme agama, tokoh-tokohnya, dan dampaknya.", awas: "<strong>Pluralitas</strong> adalah kenyataan bahwa agama beragam. <strong>Pluralisme agama</strong> adalah paham bahwa semuanya sama benar." },
  11: { label: "Pribadi muslim (PHIWK)", inti: "Empat aspek kehidupan pribadi: aqidah, akhlak, ibadah, dan mu’amalah duniawiyah.", awas: "PHIWM hasil Muktamar ke-44, PHIWK penyesuaiannya untuk kampus." },
  13: { label: "Akhlak pergaulan", inti: "Habluminannas, lima tingkat ukhuwah, delapan adab sesama muslim, enam batas antar lawan jenis, dan tiga pergaulan terlarang.", awas: "Arti ta’aruf dan tafahum di slide berbeda dari arti yang umum." },
  14: { label: "Keluarga (PHIWM)", inti: "Kedudukan, fungsi, dan aktivitas keluarga menuju sakinah, mawaddah, dan rahmah.", awas: "Kaderisasi dan keteladanan adalah <strong>fungsi</strong>, shalat dan mendidik anak adalah <strong>aktivitas</strong>." },
  // Dipakai begitu P15 ada di daftar pertemuan
  15: { label: "Hafalan al-Baqarah", inti: "Hafalan QS. al-Baqarah [2]: 284–286 beserta tajwid dan arti pokok setiap ayatnya.", awas: "“Kami dengar dan kami taat” ada di ayat 285, sedangkan ayat 286 berisi doa." }
};

const lingkar = diagram({
  label: "Diagram Interaktif", title: "Dari Pribadi sampai Masyarakat", desc: "Klik setiap kotak untuk melihat bahasannya di modul.", minw: 600,
  svg: svg(720, 270,
    box(180, 10, 360, 52, "Aqidah yang lurus|al-Qur’an dan as-Sunnah", "emerald", "dasar", { size: 13 }) +
    box(10, 104, 150, 66, "P11|Pribadi", "sky", "pri", { size: 14 }) + box(190, 104, 150, 66, "P13|Pergaulan", "indigo", "gaul", { size: 14 }) + box(370, 104, 150, 66, "P14|Keluarga", "violet", "kel", { size: 14 }) + box(550, 104, 150, 66, "Masyarakat|Islam", "amber", "mas", { size: 14 }) +
    arrow(161, 137, 187, 137) + arrow(341, 137, 367, 137) + arrow(521, 137, 547, 137) + arrow(300, 64, 100, 101) + arrow(340, 64, 268, 101) + arrow(400, 64, 445, 101) +
    box(180, 206, 360, 54, "P10: tantangan pemikiran|liberalisasi dan pluralisme agama", "rose", "tantang", { size: 13 }) + arrow(360, 204, 360, 174, { dash: "6 5" })),
  parts: [
    { id: "dasar", label: "Dasar", title: "Sumber ukuran baik dan buruk (P9)", text: "Akhlak = etika + moral + pertanggungjawaban kepada Allah. Karena ukurannya wahyu, kebenarannya universal dan tidak berubah mengikuti kebiasaan setempat." },
    { id: "pri", label: "Pribadi", title: "Pribadi muslim (P11)", text: "Empat aspek: aqidah, akhlak, ibadah, mu’amalah duniawiyah. Kepada diri sendiri, akhlak juga berlaku." },
    { id: "gaul", label: "Pergaulan", title: "Pergaulan (P13)", text: "Habluminannas, hubungan dengan sesama manusia. Untuk sesama muslim ada lima tingkat ukhuwah dan delapan adab." },
    { id: "kel", label: "Keluarga", title: "Keluarga (P14)", text: "Tiang utama kehidupan umat dan bangsa, tempat sosialisasi nilai yang paling intensif dan menentukan." },
    { id: "mas", label: "Masyarakat", title: "Masyarakat Islam yang sebenar-benarnya", text: "Tujuan yang dikaitkan dengan Gerakan Jamaah dan Dakwah Jamaah. Hubungan baik dengan tetangga mewujudkan <em>qaryah thayyibah</em>." },
    { id: "tantang", label: "Tantangan", title: "Tantangan pemikiran (P10)", text: "Kalau semua kebenaran dianggap relatif, ukuran baik dan buruk ikut goyah. Karena itu modul membahasnya sesudah konsep akhlak." }
  ]
});

const materi = [
  A("Benang Merah Lima Pertemuan", `<p>Semua bahasan sesudah UTS menjawab satu pertanyaan: <strong>bagaimana seorang muslim berperilaku, dan apa ukurannya?</strong></p>
<ul>
<li><strong>P9</strong> menetapkan ukurannya: akhlak bersumber dari wahyu, bukan hanya akal atau kebiasaan.</li>
<li><strong>P10</strong> membahas pemikiran yang membuat ukuran itu dianggap relatif.</li>
<li><strong>P11, P13, P14</strong> menerapkannya, mulai dari diri sendiri, pergaulan, sampai keluarga.</li>
</ul>
<p>Dengan urutan ini, daftar poin lebih mudah diingat karena setiap daftar punya tempatnya.</p>`, "Gambaran Besar"),
  lingkar,
  A("Etika, Moral, Akhlak: Cara Membedakan di Soal", `<p>Ketiganya membicarakan perbuatan yang sama. Yang ditanyakan soal biasanya <strong>alasannya</strong>:</p>
<ul>
<li>Seseorang bisa <strong>menjelaskan</strong> kenapa menyontek itu buruk: etika.</li>
<li>Seseorang tidak menyontek karena itu <strong>dianggap memalukan</strong> di lingkungannya: moral.</li>
<li>Seseorang tidak menyontek karena <strong>sadar akan dimintai pertanggungjawaban oleh Allah</strong>, meskipun tidak ada pengawas: akhlak.</li>
</ul>
<p>Pada contoh ketiga terlihat empat ciri akhlak: tertanam dalam jiwa, muncul spontan, tanpa dorongan dari luar, dan tanpa pertimbangan panjang.</p>`, "Sering Ditanya"),
  tbl("Semua Daftar dalam Satu Tabel", "Berapa Jumlahnya dan Apa Isinya", ["Daftar", "Jumlah", "Isinya", "Asal"], [
    ["Ciri perbuatan akhlak", "4", "Tertanam dalam jiwa, spontan, tanpa dorongan luar, tanpa pertimbangan", "P9"],
    ["Ciri umum akhlaqul karimah", "3", "Menyucikan jiwa, memelihara akal, mengendalikan hawa nafsu", "P9"],
    ["Kedudukan akhlaqul karimah", "5", "Misi Rasul, agama itu sendiri, cerminan kualitas di hadapan Allah, dekat dengan Rasul, kualitas iman", "P9"],
    ["Bentuk liberalisasi", "4", "Pluralisme agama, relativisme kebenaran, kritik otentisitas al-Qur’an, dekonstruksi syari’ah", "P10"],
    ["Ciri pandangan pluralisme", "3", "No truth claim, agama sebagai respon manusia, relatif", "P10"],
    ["Implikasi pluralisme", "5", "Relativisme teologis, klaim keselamatan, nikah beda agama, doa antaragama, dialog teologis", "P10"],
    ["Aspek kehidupan pribadi", "4", "Aqidah, akhlak, ibadah, mu’amalah duniawiyah", "P11"],
    ["Tingkat ukhuwah", "5", "Ta’aruf, tafahum, ta’awun, takaful, itsar", "P13"],
    ["Adab sesama muslim", "8", "Salam, jabat tangan, teman baik, minta izin, hormat-sayang, bicara sopan, tidak menghina, saling menasihati", "P13"],
    ["Batas antar lawan jenis", "6", "Menutup aurat, menundukkan pandangan, tidak menyentuh, tidak berduaan, tidak berpacaran, tidak berzina", "P13"],
    ["Pergaulan terlarang", "3", "Khamar, narkoba, tawuran", "P13"],
    ["Bagian kajian keluarga", "3", "Kedudukan (2 poin), fungsi (2), aktivitas (4)", "P14"]
  ], [
    brs("Angka 4", 0, "Tiga daftar berisi empat", "Ciri perbuatan akhlak, bentuk liberalisasi, dan aspek kehidupan pribadi. Perhatikan apa yang ditanyakan, bukan jumlahnya."),
    brs("Angka 5", 2, "Tiga daftar berisi lima", "Kedudukan akhlaqul karimah, implikasi pluralisme, dan tingkat ukhuwah."),
    brs("8 – 6 – 3", 8, "Rumus P13", "Delapan adab sesama muslim, enam batas antar lawan jenis, tiga pergaulan terlarang.")
  ]),
  A("Tegas dalam Aqidah, Baik dalam Pergaulan", `<p>P10 dan P13 kadang terasa berlawanan: yang satu menolak pluralisme agama, yang lain mengajarkan <em>tasamuh</em> kepada muslim maupun nonmuslim. Keduanya membahas hal yang berbeda.</p>
<ul>
<li><strong>Wilayah aqidah dan ibadah:</strong> tidak dicampur dan tidak disamakan (QS. al-Kafirun [109]: 6).</li>
<li><strong>Wilayah mu’amalah:</strong> berbuat baik dan adil tetap diperintahkan (QS. al-Mumtahanah [60]: 8).</li>
</ul>
<p>Jadi menolong tetangga yang berbeda agama adalah akhlak yang baik, sedangkan menganggap semua agama sama benar adalah pluralisme yang ditolak modul.</p>`, "Menggabungkan P10 dan P13"),
  ay("Ayat yang Paling Sering Dirujuk", "Satu Ayat untuk Setiap Pertemuan", [
    ayat("68:4", { title: "P9 dan P11: akhlak Rasulullah saw.", tone: "emerald", note: "Muncul di dua pertemuan: sebagai dalil akhlak Nabi dan sebagai dalil meneladani sifatnya." }),
    ayat("60:8", { title: "P10: adil kepada yang berbeda agama", tone: "amber" }),
    ayat("98:5", { title: "P11: niat ikhlas", tone: "sky" }),
    ayat("49:11", { title: "P13: tidak saling menghina", tone: "indigo" }),
    ayat("30:21", { title: "P14: sakinah, mawaddah, rahmah", tone: "rose", note: "Slide menulis ar-Rum [40]. Nomor surat yang benar 30." })
  ]),
  tip("Catatan untuk ujian: yang berbeda di modul", `<ul><li><strong>Ta’aruf dan tafahum.</strong> Slide mengartikan ta’aruf “saling memahami” dan tafahum “saling menolong”. Umumnya ta’aruf berarti saling mengenal, tafahum saling memahami. Kalau pilihan jawabannya mengikuti slide, pakai arti slide.</li><li><strong>Hadis penyempurnaan akhlak.</strong> Modul menulis HR. Bukhari di satu slide dan HR. Baihaqi di slide lain. ➕ Al-Bukhari meriwayatkannya dalam <em>al-Adab al-Mufrad</em>.</li><li><strong>ar-Rum.</strong> Slide menulis [40], yang benar [30]: 21.</li></ul>`, "rose"),
  rv("Cek Pemahaman", "Jawab Dulu, Baru Buka", [
    ["Siapa yang menyebut akhlak lahir “dengan mudah dan ringan”?", "Imam al-Ghazali", "Definisi Ibrahim Anis menekankan “macam-macam perbuatan, baik atau buruk”."],
    ["Masyarakat Indonesia terdiri atas banyak agama. Pluralitas atau pluralisme?", "Pluralitas", "Itu kenyataan, bukan paham yang menyamakan semua agama."],
    ["Agama sama di batin dan berbeda di lahir. Gagasan siapa?", "Frithjof Schuon", "Transcendent Unity of Religions: esoteris dan eksoteris."],
    ["Mendahulukan saudara yang lebih membutuhkan. Tingkat ukhuwah mana?", "Itsar", "Tingkat paling tinggi."],
    ["Berpikir burhani, bayani, irfani masuk aspek apa di PHIWK?", "Mu’amalah duniawiyah", "Bersama etos kerja islami."],
    ["Menyiapkan anak menjadi penerus dakwah. Fungsi atau aktivitas keluarga?", "Fungsi (kaderisasi)", "Aktivitas berisi kegiatan sehari-hari, misalnya shalat dan mendidik anak di tengah arus media."]
  ])
];

const cheatsheet = [
  tbl("Lembar Utama", "Etika, Moral, Akhlak", ["", "Etika", "Moral", "Akhlak"], [
    ["Asal kata", "Yunani <em>ethos</em>", "Latin <em>mores</em> (<em>mos</em>)", "Arab <em>khuluq</em>"],
    ["Ukurannya", "Akal", "Norma masyarakat", "Al-Qur’an dan Sunnah"],
    ["Sifatnya", "Teoretis", "Lokal dan temporal", "Universal"],
    ["Kata kunci", "Mengapa baik atau buruk", "Diwujudkan di komunitas", "Bertanggung jawab kepada Allah"]
  ]),
  tbl("Dalil", "Topik dan Rujukannya di Modul", ["Topik", "Rujukan", "Pertemuan"], [
    ["Akhlak Rasulullah", "al-Qalam [68]: 4", "P9, P11"],
    ["Menyucikan jiwa", "asy-Syams [91]: 7–10", "P9"],
    ["Mengendalikan hawa nafsu", "an-Nazi‘at [79]: 40–41", "P9"],
    ["Batas toleransi", "al-Kafirun [109]: 6", "P10"],
    ["Berbuat baik kepada nonmuslim", "al-Mumtahanah [60]: 8", "P10"],
    ["‘Ibad ar-Rahman", "al-Furqan [25]: 63–77", "P11"],
    ["Uswah hasanah", "al-Ahzab [33]: 21", "P11"],
    ["Niat ikhlas", "al-Bayyinah [98]: 5", "P11"],
    ["Minta izin dan salam", "an-Nur [24]: 27", "P13"],
    ["Menundukkan pandangan", "an-Nur [24]: 30", "P13"],
    ["Menutup aurat", "al-Ahzab [33]: 59", "P13"],
    ["Tidak saling menghina", "al-Hujurat [49]: 11–12", "P13"],
    ["Jangan mendekati zina", "al-Isra’ [17]: 32", "P13"],
    ["Khamar", "al-Baqarah [2]: 219", "P13"],
    ["Sakinah, mawaddah, rahmah", "ar-Rum [30]: 21", "P14"],
    ["Menyeru kebajikan", "Ali ‘Imran [3]: 104", "P14"],
    ["Menjaga keluarga dari api neraka", "at-Tahrim [66]: 6", "P14"]
  ], [brs("al-Ahzab", 6, "Dua ayat, dua topik", "Ayat 21 tentang teladan Rasulullah, ayat 59 tentang menutup aurat."), brs("an-Nur", 8, "Dua ayat, dua adab", "Ayat 27 tentang izin dan salam, ayat 30 tentang pandangan.")]),
  tbl("Tokoh", "Nama dan Gagasannya", ["Tokoh", "Gagasan", "Pertemuan"], [
    ["Imam al-Ghazali", "Akhlak: sifat dalam jiwa yang melahirkan perbuatan dengan mudah dan ringan", "P9"],
    ["Ibrahim Anis", "Akhlak: sifat dalam jiwa yang melahirkan macam-macam perbuatan, baik atau buruk", "P9"],
    ["John Hick", "God Has Many Names, Global Teologi", "P10"],
    ["Frithjof Schuon", "Transcendent Unity of Religions", "P10"],
    ["Samuel Zwemer", "Konferensi Misionaris 1935: memisahkan muslim dari Islam", "P10"],
    ["Henry Martyn", "Mendatangi umat Islam dengan kata-kata, akal sehat, dan cinta", "P10"]
  ]),
  tbl("Pasangan yang Mirip", "Bedanya dalam Satu Baris", ["Ini", "Itu", "Pembeda"], [
    ["Pluralitas", "Pluralisme agama", "Kenyataan beragam, atau paham semua sama benar"],
    ["Esoteris", "Eksoteris", "Batin, atau lahir"],
    ["Karimah", "Madzmumah", "Penghambaan kepada Allah, atau kepada hawa nafsu"],
    ["PHIWM", "PHIWK", "Warga Muhammadiyah (Muktamar ke-44), atau warga kampus"],
    ["Takhayul", "Khurafat", "Percaya hal gaib tanpa dasar, atau cerita mistis yang tidak bersumber dari wahyu"],
    ["Ta’awun", "Takaful", "Saling membantu, atau empati (arti slide)"],
    ["Fungsi keluarga", "Aktivitas keluarga", "Peran jangka panjang, atau kegiatan sehari-hari"]
  ]),
  tip("Angka sejarah", "<p>PHIWM: Muktamar Muhammadiyah ke-<strong>44</strong>, <strong>Jakarta</strong>, 8–11 Juli <strong>2000</strong> M, 6–9 Rabi’ul Akhir 1421 H.</p>")
];

const EMA = ["Etika", "Moral", "Akhlak"], UKH = ["Ta’aruf", "Tafahum", "Ta’awun", "Takaful", "Itsar"], ASP = ["Aqidah", "Akhlak", "Ibadah", "Mu’amalah duniawiyah"];
const simulator = [
  ex("Latihan 1 • Alasan di Balik Perbuatan", "Etika, Moral, atau Akhlak?", ["Kejadian", "Istilah"], [
    ["Rani mengembalikan dompet yang ditemukannya karena sadar Allah melihatnya", [EMA, "Akhlak"], "Tidak bergantung pada orang yang mengawasi."],
    ["Buku itu menjelaskan alasan berbohong merusak kepercayaan", [EMA, "Etika"], "Kajian teoretis tentang baik dan buruk."],
    ["Warga desa melepas alas kaki di balai karena begitulah kebiasaan setempat", [EMA, "Moral"], "Norma komunitas tertentu, di tempat lain bisa berbeda."],
    ["Danu bersedekah diam-diam dan sudah terbiasa melakukannya", [EMA, "Akhlak"], "Spontan, tertanam, dan tanpa mencari pujian."],
    ["Dosen membandingkan pendapat para filsuf tentang keadilan", [EMA, "Etika"], "Ukurannya akal."]
  ]),
  ex("Latihan 2 • Kasus Pluralisme", "Boleh dalam Pergaulan, atau Pluralisme yang Ditolak Modul?", ["Kejadian", "Jawaban"], [
    ["Ikut kerja bakti bersama tetangga yang berbeda agama", [["Tasamuh (mu’amalah)", "Pluralisme agama"], "Tasamuh (mu’amalah)"], "Kerja sama dalam urusan dunia."],
    ["Menyatakan semua agama sama-sama jalan keselamatan", [["Tasamuh (mu’amalah)", "Pluralisme agama"], "Pluralisme agama"], "Klaim keselamatan agama lain."],
    ["Bersikap adil kepada rekan kerja nonmuslim", [["Tasamuh (mu’amalah)", "Pluralisme agama"], "Tasamuh (mu’amalah)"], "QS. al-Mumtahanah [60]: 8."],
    ["Doa bersama antaragama karena Tuhannya dianggap sama", [["Tasamuh (mu’amalah)", "Pluralisme agama"], "Pluralisme agama"], "Salah satu dari lima implikasi di modul."],
    ["Membiarkan pemeluk agama lain beribadah dengan tenang", [["Tasamuh (mu’amalah)", "Pluralisme agama"], "Tasamuh (mu’amalah)"], "QS. al-Kafirun [109]: 6."],
    ["Menganggap tidak ada agama yang boleh mengaku paling benar", [["Tasamuh (mu’amalah)", "Pluralisme agama"], "Pluralisme agama"], "Ciri <em>no truth claim</em>."]
  ]),
  ex("Latihan 3 • Tingkat Ukhuwah (Arti Slide)", "Pilih Istilahnya", ["Arti menurut slide", "Tingkat"], [
    ["Saling memahami", [UKH, "Ta’aruf"], "➕ Umumnya diartikan saling mengenal."],
    ["Saling menolong", [UKH, "Tafahum"], "➕ Umumnya diartikan saling memahami."],
    ["Saling membantu", [UKH, "Ta’awun"], "Tingkat ketiga."],
    ["Empati", [UKH, "Takaful"], "➕ Umumnya diartikan saling menanggung."],
    ["Mendahulukan muslim lain yang lebih membutuhkan", [UKH, "Itsar"], "Tingkat tertinggi."]
  ]),
  ex("Latihan 4 • Aspek Kehidupan Pribadi", "Masuk Aspek PHIWK yang Mana?", ["Sikap", "Aspek"], [
    ["Tidak percaya angka sial", [ASP, "Aqidah"], "Menjauhi takhayul."],
    ["Menolak suap di tempat kerja", [ASP, "Akhlak"], "Poin akhlak 4: jauhi korupsi dan kolusi."],
    ["Menghidupkan puasa dan shalat sunnah", [ASP, "Ibadah"], "Amal nawafil."],
    ["Disiplin dan tidak menyia-nyiakan waktu kerja", [ASP, "Mu’amalah duniawiyah"], "Etos kerja islami."],
    ["Meniatkan amal dengan ikhlas, tidak riya", [ASP, "Akhlak"], "Poin akhlak 2, dalilnya al-Bayyinah 5."],
    ["Berpikir burhani, bayani, dan irfani", [ASP, "Mu’amalah duniawiyah"], "Cara berpikir islami."]
  ]),
  det("Latihan 5 • Periksa Rangkuman", "Rangkuman dengan Enam Kekeliruan", "Baca satu baris, tentukan salahnya, baru klik.", ["Topik", "Yang tertulis"], [
    ["Asal kata moral", "Bahasa Yunani <em>ethos</em>"],
    ["Hasil Muktamar ke-44", "PHIWK"],
    ["Dalil meminta izin", "al-Isra’ [17]: 32"],
    ["God Has Many Names", "Frithjof Schuon"],
    ["Ruang lingkup akhlak kepada alam", "Diri sendiri dan orang tua"],
    ["Fungsi keluarga", "Menjadikan shalat prioritas utama"]
  ], [
    [0, 1, "Bahasa Latin <em>mores</em>, dari <em>mos</em>", "<em>Ethos</em> adalah asal kata etika."],
    [1, 1, "PHIWM", "PHIWK adalah penyesuaian PHIWM untuk warga kampus."],
    [2, 1, "an-Nur [24]: 27", "al-Isra’ 32 adalah larangan mendekati zina."],
    [3, 1, "John Hick", "Schuon dikenal dengan Transcendent Unity of Religions."],
    [4, 1, "Flora dan fauna", "Diri sendiri dan orang tua termasuk akhlak kepada manusia."],
    [5, 1, "Sosialisasi nilai, kaderisasi, dan keteladanan", "Shalat sebagai prioritas termasuk <strong>aktivitas</strong> keluarga."]
  ])
];

const flashcards = [
  K("Akhlak", "Rumus akhlak menurut modul?", "Etika + moral + pertanggungjawaban kepada Allah."),
  K("Akhlak", "Empat ciri perbuatan akhlak?", "Tertanam dalam jiwa, muncul spontan, tanpa dorongan dari luar, tanpa pertimbangan."),
  K("Pemikiran", "Empat bentuk liberalisasi pemikiran?", "Pluralisme agama, relativisme kebenaran, kritik otentisitas al-Qur’an, dekonstruksi syari’ah."),
  K("Pemikiran", "Pluralitas dan pluralisme?", "Pluralitas: kenyataan beragam, diterima. Pluralisme agama: paham semua agama sama benar, ditolak."),
  K("PHIWM/PHIWK", "Muktamar ke berapa, di mana, tahun berapa?", "Ke-44, Jakarta, 2000 M (1421 H)."),
  K("Pribadi", "Empat aspek kehidupan pribadi?", "Aqidah, akhlak, ibadah, mu’amalah duniawiyah."),
  K("Pergaulan", "Urutan lima tingkat ukhuwah?", "Ta’aruf, tafahum, ta’awun, takaful, itsar."),
  K("Pergaulan", "Rumus 8 – 6 – 3?", "Delapan adab sesama muslim, enam batas antar lawan jenis, tiga pergaulan terlarang."),
  K("Keluarga", "Tiga bagian kajian keluarga?", "Kedudukan, fungsi, aktivitas."),
  K("Keluarga", "Dua fungsi keluarga?", "Sosialisasi nilai dan kaderisasi, serta keteladanan (uswah hasanah)."),
  K("Dalil", "Ayat yang dipakai di P9 dan P11?", "QS. al-Qalam [68]: 4, akhlak Rasulullah saw."),
  K("Dalil", "Dalil keluarga sakinah?", "QS. ar-Rum [30]: 21.")
];

const lintas = [
  Q("Seseorang tetap jujur ketika tidak ada yang mengawasi karena merasa bertanggung jawab kepada Allah, dan hal itu sudah menjadi kebiasaannya. Ini menunjukkan…", ["Akhlak", "Etika", "Moral", "Adat"], 0, "Ada pertanggungjawaban kepada Allah, dan perbuatannya spontan."),
  Q("Sikap yang sesuai dengan P10 dan P13 sekaligus adalah…", ["Meyakini kebenaran Islam dan tetap berlaku adil kepada nonmuslim", "Menganggap semua agama sama benar supaya rukun", "Menjauhi semua orang yang berbeda agama", "Mengikuti ibadah agama lain sebagai bentuk toleransi"], 0, "Tegas dalam aqidah, baik dalam mu’amalah."),
  Q("QS. al-Qalam [68]: 4 dipakai modul pada pembahasan…", ["Akhlak Rasulullah dan meneladani sifatnya", "Larangan khamar", "Keluarga sakinah", "Batas toleransi"], 0, "Muncul di P9 dan P11."),
  Q("Urutan dari lingkup yang paling kecil ke yang lebih luas menurut susunan materi adalah…", ["Pribadi, pergaulan dan keluarga, masyarakat", "Masyarakat, keluarga, pribadi", "Keluarga, masyarakat, pribadi", "Pergaulan, masyarakat, pribadi"], 0, "PHIWK mulai dari pribadi, lalu adab pergaulan dan keluarga menuju masyarakat Islam."),
  Q("Relativisme kebenaran bertentangan dengan konsep akhlak karena…", ["Akhlak punya ukuran tetap dari al-Qur’an dan Sunnah", "Akhlak hanya berlaku di satu daerah", "Akhlak ditentukan oleh suara terbanyak", "Akhlak sama dengan adat"], 0, "Kalau semua kebenaran relatif, ukuran yang universal tidak diakui."),
  Q("“Menjauhi riya” dalam PHIWK dan “tanpa dorongan dari luar” dalam ciri akhlak sama-sama menekankan…", ["Keikhlasan", "Kecerdasan", "Kekayaan", "Kedudukan sosial"], 0, "Perbuatan tidak dilakukan demi pujian."),
  Q("Pasangan yang tepat adalah…", ["PHIWM: Muktamar ke-44 di Jakarta; PHIWK: penyesuaian untuk kampus", "PHIWK: Muktamar ke-44 di Jakarta; PHIWM: penyesuaian untuk kampus", "PHIWM dan PHIWK dirumuskan di Yogyakarta tahun 1912", "PHIWM khusus keluarga; PHIWK khusus pergaulan"], 0, "PHIWK diturunkan dari PHIWM."),
  Q("Hubungan baik dengan tetangga lewat ihsan, ishlah, dan makruf akan mewujudkan…", ["Qaryah thayyibah", "Dekonstruksi syari’ah", "Taqlid a’ma", "Global Teologi"], 0, "Bagian dari aktivitas keluarga di P14."),
  Q("Yang <strong>bukan</strong> termasuk problematika internal umat menurut modul adalah…", ["Sekularisme", "Taqlid a’ma", "Kejumudan berpikir", "Bid’ah dan khurafat"], 0, "Sekularisme termasuk tantangan eksternal."),
  Q("Melarang kekerasan kepada anak dan perempuan dalam keluarga termasuk…", ["Aktivitas keluarga", "Kedudukan keluarga", "Tingkatan ukhuwah", "Bentuk liberalisasi"], 0, "Aktivitas berisi hal yang dilakukan sehari-hari di keluarga.")
];

module.exports = {
  inti,
  hero: { title: "Akhlak: dari Ukurannya sampai Penerapannya", text: "Merangkai <strong>konsep akhlak</strong>, <strong>tantangan pemikiran</strong>, serta penerapannya pada <strong>pribadi, pergaulan, dan keluarga</strong>, lengkap dengan dalilnya." },
  materi, cheatsheet, simulator, flashcards, lintas,
  ringkasan: `🧭 Ukuran (P9) → tantangan (P10) → pribadi (P11) → pergaulan (P13) → keluarga (P14)
⚖️ Etika = akal • Moral = norma setempat • Akhlak = wahyu, universal
🌏 Pluralitas = kenyataan (diterima) • Pluralisme agama = semua sama benar (ditolak)
📜 PHIWM: Muktamar ke-44, Jakarta, 2000 • PHIWK = versi kampus, 4 aspek
🤝 Ukhuwah 5 tingkat • adab 8 – 6 – 3
🏠 Keluarga: kedudukan 2, fungsi 2, aktivitas 4 • ar-Rum [30]: 21`
};
