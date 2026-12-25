// AIK — Pertemuan 15: Hafalan QS. al-Baqarah [2]: 284–286
// Sumber: halaman tugas LMS (Pertemuan 15, tanpa modul). Aturan rekaman dan tenggat disalin dari sana; penjelasan ayat disusun sendiri.
const AYAT = require("./ayat_aik_p15.js");
const NO = [{ value: "284", label: "284" }, { value: "285", label: "285" }, { value: "286", label: "286" }];
const BOLEH = [{ value: "ya", label: "Sesuai ketentuan ✅" }, { value: "tidak", label: "Tidak sesuai ❌" }];

module.exports = {
  id: "p15",
  nomor: 15,
  judul: "Hafalan QS. al-Baqarah 284–286",
  ujian: "UAS",
  hero: {
    badge: "Tugas hafalan • AIK",
    title: "Hafalan Tiga Ayat Terakhir al-Baqarah",
    text: "Pertemuan ini berisi <strong>tugas hafalan</strong> yang direkam dalam video dan diunggah ke LMS paling lambat <strong>Minggu, 10 Januari 2027 pukul 23.59</strong>. Di sini ada murattal per ayat, tajwid yang bisa diklik, latihan hafalan, arti ayat, dan cara menyiapkan videonya."
  },
  cheatsheet: [
    {
      type: "callout",
      label: "Ketentuan Tugas",
      tone: "warn",
      heading: "Tenggat: Minggu, 10 Januari 2027, 23.59",
      html: "<ol><li>Rekam <strong>sendiri di depan cermin</strong>.</li><li>Arahkan <strong>kamera belakang</strong> HP ke cermin.</li><li>Hafalan <strong>tanpa bantuan teks</strong> al-Qur’an dalam bentuk apa pun.</li><li>Ukuran video <strong>maksimal 10 MB</strong>, jadi kompres dulu.</li><li>Nama file: <strong>nama lengkap beserta NIM</strong>.</li></ol>"
    },
    {
      type: "table",
      label: "Peta Hafalan",
      title: "16 Potongan dalam Tiga Ayat",
      headers: ["Ayat", "Potongan", "Awal potongan", "Kata kunci arti"],
      rows: AYAT.flatMap((a, ai) => a.potong.map((p, i) => [i ? "" : `<strong>${a.no}</strong>`, String(i + 1), `<span class="ar" dir="rtl" lang="ar">${p.kata.slice(0, 3).join(" ").replace(/\u00a0[\u06D6-\u06DC]/g, "")}</span>`, [
        ["Milik Allah langit dan bumi", "Isi hati dinyatakan atau disembunyikan", "Mengampuni, lalu mengazab", "Allah Mahakuasa"],
        ["Rasul dan orang mukmin beriman", "Allah, malaikat, kitab, rasul", "Tidak membeda-bedakan rasul", "Kami dengar dan kami taat", "Mohon ampun, tempat kembali"],
        ["Tidak dibebani di luar kesanggupan", "Pahala dan siksa atas perbuatannya", "Doa 1: lupa atau keliru", "Doa 2: beban berat seperti umat terdahulu", "Doa 3: yang tidak sanggup dipikul", "Maafkan, ampuni, rahmati", "Engkau pelindung kami, tolonglah kami"]
      ][ai][i]])),
      modes: [
        { label: "Alur ayat 284", target: "row", row: 0, title: "Milik, tahu, putuskan, kuasa", text: "Allah pemilik segalanya, mengetahui isi hati, lalu memutuskan ampunan atau azab, karena Dia Mahakuasa." },
        { label: "Alur ayat 285", target: "row", row: 4, title: "Beriman, lalu taat", text: "Dimulai dari iman Rasul dan orang mukmin, dirinci kepada siapa saja, lalu ucapan “kami dengar dan kami taat”." },
        { label: "Alur ayat 286", target: "row", row: 9, title: "Janji, lalu doa", text: "Dua potongan pertama berisi ketetapan Allah. Lima potongan berikutnya doa: tiga dimulai dengan <em>rabbanā</em>, lalu <em>wa‘fu ‘annā</em>, lalu <em>anta maulānā</em>." }
      ]
    },
    {
      type: "table",
      label: "Ringkas Tajwid",
      title: "Hukum yang Paling Sering Muncul di Tiga Ayat Ini",
      headers: ["Hukum", "Cara baca", "Contoh di ayat"],
      rows: [
        ["Ikhfa", "Samarkan nun, dengung ± 2 harakat", "<em>añfusikum</em>, <em>uñzila</em>, <em>miñ qablinā</em>, <em>añta</em>, <em>fañṣurnā</em>"],
        ["Idgham bighunnah", "Lebur dengan dengung", "<em>limay yasyā’u</em>, <em>aḥadim mir</em>, <em>in nasīnā</em>"],
        ["Idgham bilaghunnah", "Lebur tanpa dengung", "<em>mir rabbihī</em>, <em>mir rusulih</em>"],
        ["Ikhfa syafawi", "Mim bertemu ba, dengung ± 2 harakat", "<em>yuḥāsibkum bihillāh</em>"],
        ["Mad wajib muttasil", "4 atau 5 harakat", "<em>yasyā’</em>, <em>malā’ikatihī</em>"],
        ["Mad jaiz munfasil", "Umumnya 4 atau 5 harakat, harus konsisten", "<em>fī añfusikum</em>, <em>bimā uñzila</em>, <em>‘alainā iṣrañ</em>"],
        ["Mad ‘aridh lissukun", "2, 4, atau 6 harakat saat berhenti", "<em>qadīr</em>, <em>mu’minūn</em>, <em>maṣīr</em>, <em>kāfirīn</em>"],
        ["Qalqalah sughra", "Pantulkan ringan", "<em>tubdū</em>, <em>yuḥāsibkum</em>, <em>qablinā</em>"]
      ]
    },
    {
      type: "table",
      label: "Yang Sering Tertukar",
      title: "Tiga Doa yang Sama-sama Diawali Rabbanā",
      headers: ["Urutan", "Sesudah rabbanā", "Isi doa"],
      rows: [
        ["1", "<em>lā tu’ākhiżnā</em> (tanpa <em>wa</em>)", "Jangan hukum kami jika lupa atau keliru"],
        ["2", "<em>wa lā taḥmil ‘alainā</em>", "Jangan bebani kami seperti umat sebelum kami"],
        ["3", "<em>wa lā tuḥammilnā</em>", "Jangan pikulkan yang tidak sanggup kami pikul"]
      ]
    }
  ],
  simulator: [
    {
      type: "lab-hafalan",
      label: "Latihan 1 • Sambung dan Susun",
      title: "Uji Sambungan Antarpotongan",
      desc: "Hafalan paling sering macet di sambungan antarpotongan. Pilih lanjutan yang benar, lalu susun potongan setiap ayat.",
      mode: ["sambung", "susun"],
      ayat: AYAT
    },
    {
      type: "exercise",
      label: "Latihan 2 • Ayat Berapa?",
      title: "Cocokkan Arti dengan Nomor Ayat",
      headers: ["Arti", "Ayat"],
      rows: [
        { cells: ["Milik Allah-lah apa yang ada di langit dan apa yang ada di bumi"], fields: [{ options: NO, answer: "284" }], ok: "✓ Pembuka ayat 284." },
        { cells: ["Kami dengar dan kami taat"], fields: [{ options: NO, answer: "285" }], ok: "✓ Potongan keempat ayat 285: <em>sami‘nā wa aṭa‘nā</em>." },
        { cells: ["Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya"], fields: [{ options: NO, answer: "286" }], ok: "✓ Pembuka ayat 286." },
        { cells: ["Allah Mahakuasa atas segala sesuatu"], fields: [{ options: NO, answer: "284" }], ok: "✓ Penutup ayat 284." },
        { cells: ["Kami tidak membeda-bedakan seorang pun dari rasul-rasul-Nya"], fields: [{ options: NO, answer: "285" }], ok: "✓ Potongan ketiga ayat 285." },
        { cells: ["Ampunilah kami Ya Tuhan kami, dan kepada-Mu tempat (kami) kembali"], fields: [{ options: NO, answer: "285" }], ok: "✓ Penutup ayat 285: <em>gufrānaka rabbanā</em>. Jangan tertukar dengan <em>wagfir lanā</em> di ayat 286." },
        { cells: ["Engkaulah pelindung kami"], fields: [{ options: NO, answer: "286" }], ok: "✓ Potongan terakhir ayat 286: <em>anta maulānā</em>." }
      ]
    },
    {
      type: "exercise",
      label: "Latihan 3 • Cek Rekaman",
      title: "Sesuai Ketentuan Tugas atau Tidak?",
      headers: ["Rekaman", "Penilaian"],
      rows: [
        { cells: ["Merekam lewat cermin dengan kamera belakang, sendirian"], fields: [{ options: BOLEH, answer: "ya" }], ok: "✓ Ketentuan 1 dan 2." },
        { cells: ["Memakai kamera depan karena lebih mudah melihat layar"], fields: [{ options: BOLEH, answer: "tidak" }], ok: "✓ Ketentuan 2 meminta kamera belakang yang diarahkan ke cermin." },
        { cells: ["Menempelkan tulisan Latin ayat di pinggir cermin"], fields: [{ options: BOLEH, answer: "tidak" }], ok: "✓ Ketentuan 3: tanpa bantuan teks dalam bentuk apa pun, termasuk Latin." },
        { cells: ["Mengunggah video 24 MB karena gambarnya lebih jernih"], fields: [{ options: BOLEH, answer: "tidak" }], ok: "✓ Ketentuan 4: maksimal 10 MB." },
        { cells: ["Nama file berisi nama lengkap dan NIM"], fields: [{ options: BOLEH, answer: "ya" }], ok: "✓ Ketentuan 5." },
        { cells: ["Nama file dibiarkan VID_20270105.mp4"], fields: [{ options: BOLEH, answer: "tidak" }], ok: "✓ Harus diganti menjadi nama lengkap beserta NIM." }
      ]
    }
  ],
  flashcards: [
    { tag: "Ayat 284", q: "Bagaimana ayat 284 dimulai?", a: "Lillāhi mā fis-samāwāti wa mā fil-arḍ: milik Allah apa yang ada di langit dan di bumi." },
    { tag: "Ayat 284", q: "Mana yang disebut lebih dulu di ayat 284: mengampuni atau mengazab?", a: "Mengampuni: fa yagfiru limay yasyā’u, baru wa yu‘ażżibu may yasyā’." },
    { tag: "Ayat 284", q: "Penutup ayat 284?", a: "Wallāhu ‘alā kulli syai’in qadīr: Allah Mahakuasa atas segala sesuatu." },
    { tag: "Ayat 285", q: "Empat hal yang diimani di ayat 285, sesuai urutan?", a: "Allah, malaikat-malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya." },
    { tag: "Ayat 285", q: "Sesudah “lā nufarriqu baina aḥadim mir rusulih”, apa lanjutannya?", a: "Wa qālū sami‘nā wa aṭa‘nā: dan mereka berkata, kami dengar dan kami taat." },
    { tag: "Ayat 285", q: "Arti gufrānaka rabbanā wa ilaikal-maṣīr?", a: "Ampunilah kami Ya Tuhan kami, dan kepada-Mu tempat (kami) kembali." },
    { tag: "Ayat 286", q: "Urutan tiga doa rabbanā di ayat 286?", a: "Lā tu’ākhiżnā (lupa atau keliru) • wa lā taḥmil ‘alainā (beban berat) • wa lā tuḥammilnā (yang tidak sanggup dipikul)." },
    { tag: "Ayat 286", q: "Tiga permohonan sesudah doa rabbanā yang ketiga?", a: "Wa‘fu ‘annā (maafkan), wagfir lanā (ampuni), warḥamnā (rahmati)." },
    { tag: "Ayat 286", q: "Beda kasabat dan iktasabat di ayat 286?", a: "Kasabat dipasangkan dengan lahā (pahala dari kebajikan), iktasabat dengan ‘alaihā (siksa dari kejahatan)." },
    { tag: "Tajwid", q: "Hukum bacaan “limay yasyā’u”?", a: "Idgham bighunnah (nun sukun bertemu ya) dan mad wajib muttasil pada syā." },
    { tag: "Tajwid", q: "Hukum bacaan “mir rabbihī”?", a: "Idgham bilaghunnah: nun sukun bertemu ra, lebur tanpa dengung." },
    { tag: "Tajwid", q: "Kenapa lam pada “wallāhu” tebal, tetapi pada “lillāhi” tipis?", a: "Wallāhu didahului fathah, lillāhi didahului kasrah." },
    { tag: "Tugas", q: "Batas ukuran dan nama file video hafalan?", a: "Maksimal 10 MB; nama file berisi nama lengkap beserta NIM." }
  ],
  quiz: [
    { q: "Lanjutan dari “wa in tubdū mā fī anfusikum au tukhfūhu” adalah …", opts: ["yuḥāsibkum bihillāh", "fa yagfiru limay yasyā’", "wallāhu ‘alā kulli syai’in qadīr", "sami‘nā wa aṭa‘nā"], ans: 0, exp: "Artinya: niscaya Allah memperhitungkannya bagimu.", optExp: ["Benar.", "Itu potongan sesudahnya.", "Itu penutup ayat 284.", "Itu ayat 285."] },
    { q: "Ayat 285 menyebut hal yang diimani dengan urutan …", opts: ["Allah, kitab, malaikat, rasul", "Allah, malaikat, kitab, rasul", "Rasul, kitab, malaikat, Allah", "Allah, rasul, kitab, malaikat"], ans: 1, exp: "Billāhi wa malā’ikatihī wa kutubihī wa rusulih.", optExp: ["Malaikat disebut sebelum kitab.", "Benar.", "Terbalik.", "Rasul disebut terakhir."] },
    { q: "Ucapan “kami dengar dan kami taat” terdapat pada ayat …", opts: ["284", "285", "286", "255"], ans: 1, exp: "Wa qālū sami‘nā wa aṭa‘nā.", optExp: ["Bukan.", "Benar.", "Bukan.", "Itu ayat Kursi."] },
    { q: "Potongan “lā yukallifullāhu nafsan illā wus‘ahā” berarti …", opts: ["Allah Mahakuasa atas segala sesuatu", "Allah mengampuni siapa yang Dia kehendaki", "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya", "Kepada-Mu tempat kami kembali"], ans: 2, exp: "Pembuka ayat 286.", optExp: ["Penutup ayat 284.", "Ayat 284.", "Benar.", "Penutup ayat 285."] },
    { q: "Doa rabbanā yang PERTAMA di ayat 286 memohon agar …", opts: ["tidak dibebani seperti umat terdahulu", "tidak dipikulkan yang tidak sanggup dipikul", "ditolong menghadapi orang kafir", "tidak dihukum jika lupa atau melakukan kesalahan"], ans: 3, exp: "Rabbanā lā tu’ākhiżnā in nasīnā au akhṭa’nā.", optExp: ["Doa kedua.", "Doa ketiga.", "Penutup ayat.", "Benar."] },
    { q: "Sesudah “rabbanā wa lā tuḥammilnā”, lanjutannya adalah …", opts: ["mā lā ṭāqata lanā bih", "‘alainā iṣran", "in nasīnā au akhṭa’nā", "wagfir lanā"], ans: 0, exp: "Tuḥammilnā diikuti mā lā ṭāqata lanā bih; taḥmil diikuti ‘alainā iṣran.", optExp: ["Benar.", "Itu sesudah wa lā taḥmil.", "Itu sesudah lā tu’ākhiżnā.", "Itu sesudah wa‘fu ‘annā."] },
    { q: "Urutan yang benar di akhir ayat 286 adalah …", opts: ["wagfir lanā, wa‘fu ‘annā, warḥamnā", "warḥamnā, wagfir lanā, wa‘fu ‘annā", "wa‘fu ‘annā, wagfir lanā, warḥamnā", "wa‘fu ‘annā, warḥamnā, wagfir lanā"], ans: 2, exp: "Maafkan, ampuni, rahmati.", optExp: ["Tertukar.", "Terbalik.", "Benar.", "Dua yang terakhir tertukar."] },
    { q: "Hukum bacaan pada “مَنْ يَّشَاۤءُ” (pertemuan nun sukun dan ya) adalah …", opts: ["Ikhfa haqiqi", "Idgham bighunnah", "Izhar halqi", "Idgham bilaghunnah"], ans: 1, exp: "Ya termasuk huruf idgham bighunnah: may yasyā’.", optExp: ["Ya bukan huruf ikhfa.", "Benar.", "Ya bukan huruf tenggorokan.", "Bilaghunnah hanya untuk lam dan ra."] },
    { q: "Pada “بِمَآ اُنْزِلَ”, mā dipanjangkan karena …", opts: ["bertemu hamzah di kata berikutnya (mad jaiz munfasil)", "bertemu hamzah dalam satu kata (mad wajib muttasil)", "berhenti di akhir ayat (mad ‘aridh)", "bertemu tasydid"], ans: 0, exp: "Huruf mad di akhir kata, hamzah di awal kata berikutnya.", optExp: ["Benar.", "Contohnya yasyā’u.", "Contohnya qadīr saat berhenti.", "Tidak ada tasydid di sini."] },
    { q: "Bacaan yang tepat saat berhenti di akhir “مِّنْ رُّسُلِهٖ” adalah …", opts: ["min rusulihī", "min rusulihi", "mir rusulih", "mir rusula"], ans: 2, exp: "Nun lebur ke ra, dan kata ganti -hī dibaca sukun saat berhenti.", optExp: ["Nun harus lebur, -hī tidak dipanjangkan saat berhenti.", "Nun harus lebur.", "Benar.", "Harakatnya keliru."] },
    { q: "Berikut yang TIDAK sesuai ketentuan rekaman hafalan adalah …", opts: ["Merekam mandiri di depan cermin", "Memakai kamera belakang", "Melihat teks Latin sesekali", "Mengompres video sebelum diunggah"], ans: 2, exp: "Hafalan dilakukan tanpa bantuan teks dalam bentuk apa pun.", optExp: ["Sesuai.", "Sesuai.", "Benar, ini melanggar.", "Sesuai, supaya di bawah 10 MB."] },
    { q: "Menurut hadis riwayat Muslim, sesudah para sahabat merasa berat dengan ayat 284, Nabi menyuruh mereka mengucapkan …", opts: ["Kami dengar dan kami taat", "Kami dengar dan kami durhaka", "Allah Mahakuasa atas segala sesuatu", "Engkaulah pelindung kami"], ans: 0, exp: "HR. Muslim no. 125. Sesudah itu turun ayat 285 dan 286.", optExp: ["Benar.", "Itu yang Nabi larang untuk ditiru.", "Itu penutup ayat 284.", "Itu bagian ayat 286."] }
  ],
  ringkasan: `*RANGKUMAN AIK — PERTEMUAN 15*
📚 *Hafalan QS. al-Baqarah 284–286*

⏰ Tenggat: Minggu, 10 Januari 2027, 23.59.
🎥 Rekam sendiri di depan cermin, kamera belakang, tanpa bantuan teks, maksimal 10 MB, nama file = nama lengkap + NIM.

1️⃣ Ayat 284 (4 potongan): milik Allah langit dan bumi → isi hati diperhitungkan → mengampuni lalu mengazab → Mahakuasa.
2️⃣ Ayat 285 (5 potongan): Rasul dan mukmin beriman → Allah, malaikat, kitab, rasul → tidak membeda-bedakan → sami‘nā wa aṭa‘nā → gufrānaka.
3️⃣ Ayat 286 (7 potongan): sesuai kesanggupan → kasabat / iktasabat → lā tu’ākhiżnā → wa lā taḥmil → wa lā tuḥammilnā → wa‘fu, wagfir, warḥamnā → anta maulānā.
4️⃣ Tajwid: ikhfa (anfusikum, unzila, anta), idgham bighunnah (may yasyā’), bilaghunnah (mir rabbihī), mad wajib (yasyā’), mad jaiz (bimā unzila), qalqalah (tubdū).`
};
