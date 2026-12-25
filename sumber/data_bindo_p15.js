// Bahasa Indonesia — Pertemuan 15: evaluasi akhir esai argumentasi ilmiah + rangkuman P9–P15. Rubriknya buatan Sinau, bukan rubrik dosen.
const lab = require("./lab_bindo_esai.js");
const ex = (label, title, desc, headers, options, rows) => ({ type: "exercise", label, title, desc, headers, rows: rows.map(([c, a, w]) => ({ cells: [c], fields: [{ options, answer: a }], ok: "✓ " + w, wrong: "✗ Jawaban: " + a.replace(/\.$/, "") + ". " + w })) });

module.exports = {
  id: "p15", nomor: 15, judul: "Evaluasi Akhir Esai dan Rangkuman P9–P15", ujian: "UAS",
  hero: {
    badge: "Materi 15 • Bahasa Indonesia • Disusun mandiri",
    title: "Pemeriksaan Terakhir Sebelum Dikumpulkan",
    text: "Baca esaimu <strong>empat kali</strong>, masing-masing dengan satu tujuan. Nilai sendiri dengan <strong>rubrik</strong>, tempel di <strong>Pemeriksa Tugas 2</strong>, lalu ulangi inti <strong>P9–P15</strong> sebagai bekal UAS."
  },
  cheatsheet: [
    { type: "callout", tone: "warn", heading: "📌 Bukan dari modul LMS", html: "P15 di LMS berisi evaluasi penulisan teks argumentasi ilmiah, tanpa modul yang ditemukan. Rubrik di halaman ini buatan Sinau untuk menilai diri sendiri, bukan rubrik dosen." },
    { type: "flow", label: "Interaktif 1 • Empat Kali Baca", title: "Satu Putaran, Satu Tujuan", items: ["1. Sebagai pembaca", "2. Argumen dan sumber", "3. Bahasa", "4. Bentuk"], highlight: 0, note: "Putaran 1 tanpa memperbaiki apa pun. Sesudahnya tulis: “Penulis berpendapat bahwa …” dan bandingkan dengan tesis." },
    { type: "table", label: "Interaktif 2 • Rubrik", title: "Ciri Tulisan yang Kuat (➕ buatan Sinau)", headers: ["Aspek", "Cirinya"], rows: [
      ["Tesis", "Jelas di akhir pembuka, memuat sikap dan alasan"], ["Argumen", "Klaim, alasan, bukti, tafsiran lengkap"], ["Sumber", "Relevan, dijelaskan, cocok dua arah"], ["Susunan", "Paragraf bersambung dan kembali ke tesis"], ["Bahasa", "Kalimat efektif, ejaan konsisten"]
    ] },
    { type: "table", label: "Interaktif 3 • Catatan Tugas 2", title: "Lima Butir Terpenting dari Dosen", headers: ["No.", "Cara mengeceknya"], rows: [
      ["1 • PDF", "Buka lagi berkasnya sesudah diekspor"], ["2 • Orisinalitas", "Ada di berkas dan isinya benar"], ["11 • Sendiri + pustaka", "Uji dua warna: kalimat sendiri dan kalimat dari sumber sama-sama ada"], ["21 • Kutipan", "Satu gaya dari awal sampai akhir"], ["22 • Daftar pustaka", "Sesudah paragraf terakhir, cocok dua arah"]
    ], modes: [{ label: "Sisanya", target: "none", title: "17 butir lain mengatur bahasa dan bentuk", text: "Sebagian besar bisa ditandai otomatis oleh Pemeriksa Tugas 2 di tab Simulator." }] },
    { type: "table", label: "Interaktif 4 • Istilah UAS", title: "Pasangan Istilah yang Sering Tertukar", headers: ["Istilah", "Bedanya"], rows: [
      ["Deskriptif / deskripsi", "Tanpa kalimat utama (letak) / menggambarkan benda (isi)"],
      ["Topik / tema / judul", "Pokok pembicaraan / amanat utama / nama karangan"],
      ["Bodynote / footnote", "Sumber di dalam teks / di bawah halaman"],
      ["Ibid. / op. cit.", "Tepat di atasnya / sudah diselingi sumber lain"],
      ["Kesatuan / kepaduan", "Satu gagasan / kalimat saling bersambung"],
      ["Revisi / uji baca", "Isi dan susunan / kesalahan kecil"],
      ["Argumentasi / persuasi", "Meyakinkan dengan bukti / mengajak berbuat"]
    ] },
    { type: "list", label: "Interaktif 5 • Daftar Cek", title: "Sebelum Mengumpulkan", items: ["Tesis ada di pembuka dan ditegaskan di penutup", "Setiap paragraf punya satu gagasan dan minimal tiga kalimat", "Sitasi dan daftar pustaka cocok dua arah", "Daftar pustaka urut abjad dan satu gaya", "Tidak ada kata ganti orang dan kata tidak baku", "Istilah asing dan judul jurnal dicetak miring", "Pernyataan orisinalitas ditulis dan benar", "Berkas PDF sudah dibuka lagi; tenggat dicek di LMS"] }
  ],
  simulator: [
    lab.periksa,
    ex("Permainan Interaktif 1 • Putaran Baca", "Masalah Ini Ditemukan di Putaran Berapa?", "Pilih putaran yang paling tepat.", ["Temuan", "Putaran"], ["1. Sebagai pembaca", "2. Argumen dan sumber", "3. Bahasa", "4. Bentuk"], [
      ["Setelah membaca, pendapat penulis tidak bisa disebutkan.", "1. Sebagai pembaca", "Tesisnya belum sampai ke pembaca."],
      ["(Mulyana, 2010) tidak ada di daftar pustaka.", "2. Argumen dan sumber", "Pencocokan sitasi."],
      ["“Kita dapat melihat bahwa …”", "3. Bahasa", "Kata ganti orang: “Terlihat bahwa …”."],
      ["Judul jurnal belum dicetak miring.", "4. Bentuk", "Tampilan dokumen."],
      ["Klaim kedua tidak punya bukti.", "2. Argumen dan sumber", "Unsur argumennya belum lengkap."],
      ["“Sehingga pengguna perlu berhati-hati.”", "3. Bahasa", "“Sehingga” tidak membuka kalimat."]
    ]),
    ex("Permainan Interaktif 2 • Nilai dengan Rubrik", "Belum, Cukup, atau Kuat?", "Nilai keadaan ini dengan rubrik di tab Materi Lengkap.", ["Keadaan", "Nilai"], ["Belum", "Cukup", "Kuat"], [
      ["Tesis ada, tetapi baru muncul di akhir paragraf kedua.", "Cukup", "Ada, tetapi letaknya terlambat."],
      ["Esai hanya menyebut “tulisan ini membahas internet”.", "Belum", "Itu topik, bukan tesis."],
      ["Setiap kutipan diikuti kalimat “Artinya, …” yang kembali ke klaim.", "Kuat", "Bukti ditafsirkan."],
      ["Ada tiga sitasi, dua di antaranya tidak dijelaskan.", "Cukup", "Sumbernya ada, tetapi sebagian hanya ditempel."],
      ["Data ditulis tanpa sumber sama sekali.", "Belum", "Pembaca tidak bisa memeriksanya."]
    ]),
    ex("Permainan Interaktif 3 • Campuran P9–P15", "Tebak Istilahnya", "Latihan cepat lintas pertemuan.", ["Penjelasan", "Istilah"], ["Induktif", "Kesatuan", "Kutipan tidak langsung", "Op. cit.", "Tesis", "Kerangka terbalik", "Penghubung"], [
      ["Kalimat utama berada di akhir paragraf (P9)", "Induktif", "Khusus ke umum."],
      ["Semua kalimat mendukung satu gagasan (P9)", "Kesatuan", "Salah satu dari tiga syarat paragraf."],
      ["Gagasan sumber ditulis dengan bahasa sendiri (P11)", "Kutipan tidak langsung", "Disebut juga parafrase atau sitiran."],
      ["Sumber sama, tetapi sudah diselingi sumber lain (P11)", "Op. cit.", "Jika tepat di atasnya: ibid."],
      ["Sikap penulis dalam satu kalimat (P12)", "Tesis", "Letaknya di akhir pembuka."],
      ["Ringkasan satu kalimat untuk setiap paragraf yang sudah jadi (P13)", "Kerangka terbalik", "Dipakai di lapisan isi."],
      ["Menjelaskan mengapa data mendukung klaim (P14)", "Penghubung", "Disebut juga warrant."]
    ])
  ],
  flashcards: [
    { tag: "P15", q: "Empat putaran baca sebelum mengumpulkan?", a: "Sebagai pembaca → argumen dan sumber → bahasa → bentuk." },
    { tag: "P15", q: "Apa itu rubrik?", a: "Daftar aspek penilaian beserta ciri setiap tingkatnya, supaya penilaian tidak hanya berdasarkan kesan." },
    { tag: "P15", q: "Uji dua warna untuk catatan no. 11?", a: "Tandai kalimat sendiri dan kalimat dari sumber dengan warna berbeda. Keduanya harus ada di tulisan." },
    { tag: "P15", q: "Arti “asli (orisinal)” dalam pernyataan tugas?", a: "Bukan salinan karya orang lain. Mengutip boleh, asalkan sumbernya disebut." },
    { tag: "P15", q: "Pertanyaan yang baik untuk teman pembaca?", a: "Apa pendapat utama tulisan ini? Bagian mana yang harus dibaca dua kali? Alasan mana yang paling lemah?" },
    { tag: "P15", q: "Argumentasi vs persuasi?", a: "Argumentasi meyakinkan dengan alasan dan bukti; persuasi mengajak pembaca berbuat sesuatu." },
    { tag: "P15", q: "Pengganti “kita dapat melihat bahwa”?", a: "“Terlihat bahwa …” atau langsung nyatakan isinya." }
  ],
  quiz: [
    { q: "Pada putaran baca pertama, yang sebaiknya dilakukan adalah…", opts: ["memperbaiki koma", "membaca tanpa memperbaiki, lalu menyebutkan pendapat utamanya", "mengganti jenis huruf", "mencocokkan daftar pustaka"], ans: 1, exp: "Tujuannya memeriksa apakah tesis sampai ke pembaca." },
    { q: "Rubrik berguna karena…", opts: ["menentukan panjang tulisan", "memberi ukuran yang jelas untuk setiap aspek", "menggantikan instruksi dosen", "menghitung jumlah kata"], ans: 1, exp: "Penilaian memakai ciri, bukan kesan." },
    { q: "Aturan Tugas 1 yang tetap berlaku di Tugas 2 adalah…", opts: ["tidak memakai sumber pustaka", "tidak memakai kata ganti orang", "tidak memakai daftar pustaka", "tidak memakai judul"], ans: 1, exp: "Aturan bahasa tetap; yang berbeda adalah pemakaian sumber." },
    { q: "Tulisan yang mengutip tiga jurnal dengan benar…", opts: ["tidak bisa disebut asli", "tetap asli jika penalaran dan kalimatnya milik penulis", "harus dihapus kutipannya", "termasuk plagiat"], ans: 1, exp: "Asli bukan berarti tanpa sumber." },
    { q: "Pertanyaan yang paling berguna untuk teman pembaca adalah…", opts: ["“Bagus tidak?”", "“Apa pendapat utama tulisan ini menurutmu?”", "“Bisa tuliskan ulang?”", "“Sudah panjang, kan?”"], ans: 1, exp: "Jawabannya menunjukkan apakah tesis terbaca." },
    { q: "Paragraf yang kalimat utamanya di awal dan ditegaskan lagi di akhir disebut…", opts: ["deduktif", "induktif", "campuran", "deskriptif"], ans: 2, exp: "Ulangan P9: variatif atau campuran." },
    { q: "Rumusan masalah ada tiga. Simpulan yang selaras berjumlah…", opts: ["satu", "dua", "tiga", "bebas"], ans: 2, exp: "Ulangan P10: satu rumusan, satu jawaban." },
    { q: "Penulisan nama Husnul Khatimah di daftar pustaka gaya modul adalah…", opts: ["Husnul Khatimah.", "Khatimah, Husnul.", "Khatimah Husnul.", "H. Khatimah."], ans: 1, exp: "Ulangan P11: nama belakang di depan, diikuti koma." },
    { q: "Kalimat yang sudah sesuai untuk esai ilmiah adalah…", opts: ["Kita semua tahu media sosial itu penting banget.", "Sehingga media sosial perlu dipakai dengan bijak.", "Media sosial memperluas jangkauan budaya daerah karena siapa pun dapat mengunggah konten.", "Menurut saya media sosial sangat luar biasa."], ans: 2, exp: "Tanpa kata ganti orang, baku, dan beralasan." },
    { q: "Urutan kerja yang paling masuk akal adalah…", opts: ["menulis → evaluasi → revisi → pemeriksaan akhir", "pemeriksaan akhir → menulis → revisi", "revisi → menulis → evaluasi", "evaluasi → pemeriksaan akhir → menulis"], ans: 0, exp: "P12 menulis, lalu dinilai dan direvisi (P13–P14), dan ditutup pemeriksaan akhir (P15). Evaluasi dan revisi boleh diulang." }
  ],
  ringkasan: `*BAHASA INDONESIA — PERTEMUAN 15*
✅ *Evaluasi Akhir dan Rangkuman P9–P15*
_Disusun mandiri; rubriknya bukan rubrik dosen._

*Empat kali baca:* sebagai pembaca → argumen dan sumber → bahasa → bentuk.
*Rubrik diri:* tesis, argumen, sumber, susunan, bahasa.
*Catatan Tugas 2 terpenting:* 1 PDF, 2 orisinalitas, 11 sendiri + pustaka, 21 kutipan satu gaya, 22 daftar pustaka.
*Asli:* bukan salinan; mengutip boleh asalkan sumber disebut.

*Rangkuman UAS*
P9 paragraf: syarat, letak, isi, teknik.
P10 KTI: kualitatif/kuantitatif, sistematika, judul.
P11 kutipan, footnote, daftar pustaka.
P12 tesis dan paragraf argumentasi.
P13 revisi empat lapisan.
P14 argumen, sesat pikir, sitasi, plagiat.`
};
