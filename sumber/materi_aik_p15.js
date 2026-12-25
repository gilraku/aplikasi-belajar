// Materi Lengkap — AIK P15 (hafalan QS. al-Baqarah 284–286). LMS hanya memuat tugas, tanpa modul.
const { box, arrow, svg, diagram } = require("./svg.js");
const AYAT = require("./ayat_aik_p15.js");
const TAJWID = require("./tajwid_aik_p15.js");
const A = (title, html, label) => ({ type: "article", label, title, html });
const tip = (heading, html, tone) => ({ type: "callout", tone: tone || "tip", heading, html });
const tbl = (title, headers, rows, modes, label) => ({ type: "table", label: label || "Tabel Interaktif", title, headers, rows, modes: modes || [] });
const ar = t => `<span class="ar" dir="rtl" lang="ar">${t}</span>`;

const alur = diagram({
  label: "Diagram Interaktif", title: "Alur Tiga Ayat", desc: "Klik setiap kotak. Memahami alurnya membuat urutan ayat lebih mudah diingat.", minw: 520,
  svg: svg(720, 150,
    box(15, 35, 200, 80, "Ayat 284|Allah tahu isi hati", "rose", "a4") + arrow(215, 75, 255, 75) +
    box(260, 35, 200, 80, "Ayat 285|Beriman dan taat", "emerald", "a5") + arrow(460, 75, 500, 75) +
    box(505, 35, 200, 80, "Ayat 286|Keringanan dan doa", "sky", "a6")),
  parts: [
    { id: "a4", label: "Ayat 284", title: "Allah pemilik segalanya dan mengetahui isi hati", text: "Ada empat pesan berurutan: milik Allah langit dan bumi, isi hati diperhitungkan, Allah mengampuni atau mengazab siapa yang Dia kehendaki, dan Allah Mahakuasa." },
    { id: "a5", label: "Ayat 285", title: "Jawaban orang beriman: kami dengar dan kami taat", text: "Rasul dan orang mukmin beriman kepada Allah, malaikat, kitab, dan rasul tanpa membeda-bedakan rasul, lalu menyatakan taat dan memohon ampun." },
    { id: "a6", label: "Ayat 286", title: "Beban sesuai kesanggupan, lalu rangkaian doa", text: "Allah tidak membebani di luar kesanggupan. Sesudah itu isinya doa: tentang lupa, beban berat, hal yang tidak sanggup dipikul, maaf, ampunan, rahmat, dan pertolongan." }
  ]
});

module.exports = {
  p15: [
    tip("Tugas pertemuan ini", "<p>Di LMS, pertemuan 15 hanya berisi tugas <strong>video hafalan QS. al-Baqarah [2]: 284–286</strong>, tanpa modul. Tenggatnya <strong>Minggu, 10 Januari 2027 pukul 23.59</strong>. Ketentuan rekamannya ada di Bagian 8.</p>", "warn"),
    { type: "lab-hafalan", label: "Bagian 1 • Dengar dan Tajwid", title: "Dengarkan, Tirukan, dan Periksa Tajwidnya",
      desc: "Putar satu ayat, tirukan per potongan, lalu klik bagian berwarna untuk melihat hukum tajwid dan cara membacanya.", mode: ["baca"], ayat: AYAT, tajwid: TAJWID },
    tbl("Cara Membaca Huruf Latinnya", ["Tulisan Latin", "Huruf Arab", "Cara mengucapkan", "Contoh di ayat"], [
      ["‘", ar("ع"), "Dari tengah tenggorokan, ditekan. Bukan k dan bukan huruf hidup biasa.", "<em>sami‘nā</em>, <em>wus‘ahā</em>, <em>wa‘fu</em>"],
      ["’", ar("ء"), "Hentakan di pangkal tenggorokan, seperti jeda di tengah kata “Jum’at”.", "<em>syai’in</em>, <em>akhṭa’nā</em>, <em>mu’minūn</em>"],
      ["ḥ", ar("ح"), "h dari tengah tenggorokan, berdesis bersih, lebih dalam daripada h biasa.", "<em>yuḥāsibkum</em>, <em>taḥmil</em>, <em>warḥamnā</em>"],
      ["kh", ar("خ"), "Dari ujung tenggorokan dekat mulut, berdesir kasar.", "<em>tukhfūhu</em>, <em>akhṭa’nā</em>"],
      ["g", ar("غ"), "Tempatnya sama dengan kh, tetapi bersuara. Bukan g pada “gula”.", "<em>yagfiru</em>, <em>gufrānaka</em>, <em>wagfir</em>"],
      ["ż", ar("ذ"), "Ujung lidah menyentuh ujung gigi seri atas, seperti th pada kata Inggris “this”.", "<em>yu‘ażżibu</em>, <em>tu’ākhiżnā</em>, <em>allażīna</em>"],
      ["ṣ", ar("ص"), "s tebal, pangkal lidah terangkat.", "<em>maṣīr</em>, <em>iṣran</em>, <em>fanṣurnā</em>"],
      ["ḍ", ar("ض"), "Sisi lidah menekan geraham atas, suaranya tebal.", "<em>al-arḍ</em>"],
      ["ṭ", ar("ط"), "t tebal, pangkal lidah terangkat.", "<em>aṭa‘nā</em>, <em>ṭāqata</em>, <em>akhṭa’nā</em>"],
      ["q", ar("ق"), "Dari pangkal lidah paling belakang, lebih dalam daripada k.", "<em>qadīr</em>, <em>nufarriqu</em>, <em>qablinā</em>"],
      ["ā, ī, ū", "huruf mad", "Vokal panjang 2 harakat, kecuali ada hukum mad lain.", "<em>qālū</em>, <em>nasīnā</em>"]
    ], [{ label: "Pasangan yang sering tertukar", target: "row", row: 0, title: "‘ain, hamzah, dan k", text: "<em>sami‘nā</em> sering terucap “samiknā” atau “saminā”. Coba tahan suara di tengah tenggorokan sebelum melanjutkan ke <em>nā</em>." }], "Bagian 2 • Cara Baca"),
    A("Di Mana Boleh Berhenti", `<p>Ayat-ayat ini panjang, jadi atur napas di tempat yang tepat. Di teks di atas ada dua tanda berhenti. Letaknya di atas akhir kata:</p>
<ul><li>${ar("الْاَرْضِ ۗ")} (tanda kecil qaf-lam-ya): boleh disambung, tetapi <strong>berhenti lebih utama</strong>.</li>
<li>${ar("اَخْطَأْنَا ۚ")} (tanda kecil jim): <strong>boleh berhenti, boleh disambung</strong>.</li></ul>
<p>Saat berhenti, huruf terakhir dibaca <strong>sukun</strong>: <em>rusulihī</em> menjadi <em>rusulih</em>, <em>qadīrun</em> menjadi <em>qadīr</em>. Tulisan Latin di halaman ini sudah mengikuti bunyi saat berhenti di akhir potongan.</p>
<p>Kalau napas habis di tengah potongan, berhentilah, lalu <strong>ulangi dari satu atau dua kata sebelumnya</strong> supaya maknanya tetap tersambung. Jangan langsung melanjutkan dari kata berikutnya.</p>`, "Bagian 3"),
    alur,
    A("Kenapa Ketiga Ayat Ini Berurutan", `<p>➕ Hadis riwayat Muslim (no. 125) menceritakan bahwa ketika ayat <strong>284</strong> turun, para sahabat merasa berat karena isi hati pun diperhitungkan. Nabi menyuruh mereka mengucapkan <em>“sami‘nā wa aṭa‘nā”</em>, kami dengar dan kami taat. Sesudah mereka mengucapkannya, turunlah ayat <strong>285</strong> yang memuji iman mereka, lalu ayat <strong>286</strong> yang menegaskan bahwa Allah tidak membebani di luar kesanggupan. Dalam hadis itu, setiap doa di ayat 286 dijawab Allah dengan “ya”.</p>
<p>➕ Tentang keutamaannya, Nabi bersabda bahwa siapa yang membaca <strong>dua ayat terakhir</strong> surah al-Baqarah pada malam hari, keduanya mencukupinya (HR. al-Bukhari no. 5009 dan Muslim no. 807). Dua ayat terakhir berarti ayat 285 dan 286.</p>`, "Bagian 4"),
    { type: "lab-hafalan", label: "Bagian 5 • Mulai Menghafal", title: "Tutup Katanya Sedikit demi Sedikit",
      desc: "Mulai dari “Lihat semua”, lalu naikkan tingkatnya. Kata yang ditutup bisa diklik kalau lupa.", mode: ["tutup"], ayat: AYAT },
    tbl("Bagian yang Sering Tertukar", ["Bagian", "Yang benar", "Cara mengingat"], [
      ["Ayat 284: ampunan dan azab", "<em>fa yagfiru</em> dulu, baru <em>wa yu‘ażżibu</em>", "Ampunan disebut lebih dulu"],
      ["Ayat 285: yang diimani", "<em>billāhi, malā’ikatihī, kutubihī, rusulih</em>", "Sama dengan empat rukun iman yang pertama"],
      ["Ayat 285 dan 286: permohonan ampun", "285: <em>gufrānaka rabbanā</em>. 286: <em>wagfir lanā</em>", "<em>Gufrānaka</em> menutup ayat 285, <em>wagfir</em> diapit <em>wa‘fu</em> dan <em>warḥamnā</em>"],
      ["Ayat 286: kasabat dan iktasabat", "<em>lahā mā kasabat</em>, <em>‘alaihā maktasabat</em>", "<em>Lahā</em> untuk pahala, <em>‘alaihā</em> untuk siksa"],
      ["Ayat 286: tiga doa rabbanā", "<em>lā tu’ākhiżnā</em>, <em>wa lā taḥmil</em>, <em>wa lā tuḥammilnā</em>", "Hanya doa pertama yang tanpa <em>wa</em>. Yang bertasydid (<em>tuḥammilnā</em>) terakhir"]
    ], [], "Bagian 6"),
    tbl("Contoh Jadwal Lima Hari", ["Hari", "Target", "Yang dilakukan"], [
      ["1", "Ayat 284 (4 potongan)", "Dengar 5 kali, tirukan, lalu naikkan tingkat “Tutup kata” sampai semuanya tertutup"],
      ["2", "Ayat 285 (5 potongan)", "Ulangi 284 tanpa melihat, lalu cara yang sama untuk 285"],
      ["3", "Ayat 286 potongan 1–4", "Ulangi 284–285, lalu fokus pada doa <em>rabbanā</em> yang pertama dan kedua"],
      ["4", "Ayat 286 potongan 5–7", "Sambungkan seluruh ayat 286, lalu kerjakan latihan Sambung dan Susun di tab Simulator"],
      ["5", "Ketiga ayat", "Baca dari awal sampai akhir tanpa berhenti, lalu buat rekaman percobaan"]
    ], [{ label: "Satu putaran latihan", target: "col", col: 2, title: "Urutan yang bisa dipakai setiap hari", text: "Dengar → tirukan sambil melihat → baca tanpa melihat → cek lagi yang salah → sambungkan dengan potongan sebelumnya." }], "Bagian 7 • Contoh jadwal"),
    tbl("Menyiapkan Video", ["Ketentuan di LMS", "Cara menyiapkannya", "Yang perlu dicek"], [
      ["Rekam mandiri di depan cermin", "Sandarkan atau pegang HP menghadap cermin, wajah terlihat di pantulan", "Ruangan terang dan tidak bising"],
      ["Kamera belakang diarahkan ke cermin", "Buka kamera belakang, bukan kamera selfie", "Suara terekam jelas. Tes 10 detik dulu"],
      ["Tanpa bantuan teks al-Qur’an dalam bentuk apa pun", "Jauhkan mushaf, catatan, dan layar lain", "Tidak ada tulisan ayat di sekitar cermin"],
      ["Maksimal 10 MB (dikompres dulu)", "Rekam di resolusi rendah (480p atau 720p) kalau kameranya bisa diatur, lalu kompres", "Lihat ukuran file sesudah dikompres"],
      ["Nama file: nama lengkap beserta NIM", "Ganti nama file sebelum diunggah", "Contoh: <code>Nama Lengkap_NIM.mp4</code>"]
    ], [], "Bagian 8 • Rekaman"),
    tbl("Berapa Bitrate Supaya Muat 10 MB?", ["Durasi video", "Total bitrate paling besar", "Arti praktisnya"], [
      ["1 menit", "1.200 kbps", "480p masih nyaman dilihat"],
      ["1,5 menit", "800 kbps", "480p cukup"],
      ["2 menit", "600 kbps", "480p, gambar sedikit lebih lembut"],
      ["3 menit", "400 kbps", "Turunkan ke 360p"]
    ], [{ label: "Dari mana angkanya?", target: "col", col: 1, title: "Hitungan dengan sisa ruang 1 MB", text: "Targetnya 9 MB supaya aman. 9 MB = 72.000 kilobit, dibagi durasi dalam detik. Contoh 2 menit: 72.000 ÷ 120 = 600 kbps, sudah termasuk suara." }], "Ukuran file"),
    tip("Mengompres di laptop", "<p>➕ Salah satu aplikasi gratis adalah <strong>HandBrake</strong>: buka videonya, pilih preset <strong>Fast 480p30</strong>, lalu Start Encode. Kalau hasilnya masih di atas 10 MB, buka tab Video, pilih <strong>Avg Bitrate</strong>, dan isi angka sekitar 100 kbps di bawah tabel di atas (sisanya untuk suara).</p>", "info"),
    { type: "reveal", label: "Cek Pemahaman", title: "Sebelum Merekam, Jawab Tanpa Melihat", items: [
      { prompt: "Sesudah “fa yagfiru limay yasyā’u” …", answer: "wa yu‘ażżibu may yasyā’", reason: "Mengampuni disebut lebih dulu daripada mengazab." },
      { prompt: "Kata pertama ayat 285", answer: "Āmana (āmanar-rasūlu)", reason: "Rasul beriman kepada apa yang diturunkan kepadanya." },
      { prompt: "Doa rabbanā yang memakai kata iṣran", answer: "Yang kedua: wa lā taḥmil ‘alainā iṣran", reason: "Iṣran = beban yang berat." },
      { prompt: "Kalimat sesudah warḥamnā", answer: "Anta maulānā fanṣurnā ‘alal-qaumil-kāfirīn", reason: "Penutup ayat 286." }
    ] }
  ]
};
