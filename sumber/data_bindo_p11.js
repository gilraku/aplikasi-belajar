// Bahasa Indonesia — Pertemuan 11: Pemahaman Karya Tulis Ilmiah (modul "P11-indo", BAB 8, 25 halaman)
// + "P11-metode indo" (3 halaman: metode penulisan referensi ilmiah: kutipan manual, Word, Mendeley).
// Modul P11 mengulang sebagian besar isi P10; di Sinau P11 difokuskan pada kutipan, catatan kaki, dan daftar pustaka.
const lab = require("./lab_bindo_uas.js");

module.exports = {
  id: "p11", nomor: 11, judul: "Kutipan, Catatan Kaki, dan Daftar Pustaka", ujian: "UAS",
  hero: {
    badge: "Materi 11 • Bahasa Indonesia",
    title: "Mengutip dengan Benar: Bodynote, Footnote, Daftar Pustaka",
    text: "Pahami <strong>kutipan langsung</strong> (pendek dan panjang) dan <strong>tidak langsung</strong>, mengutip dari <strong>sumber kedua</strong>, tiga pola <strong>bodynote</strong>, komponen <strong>footnote</strong> (<em>Ibid.</em>, <em>op. cit.</em>), cara <strong>membalik nama</strong> di daftar pustaka, dan tiga <strong>metode</strong> menulis referensi: manual, Ms Word, Mendeley."
  },
  cheatsheet: [
    { type: "table", label: "Interaktif 1 • Jenis Kutipan", title: "Kutipan Langsung vs Tidak Langsung", headers: ["", "Langsung pendek", "Langsung panjang", "Tidak langsung"],
      rows: [
        ["Isi", "Sama persis dengan sumber", "Sama persis dengan sumber", "Ide pokok, dengan bahasa sendiri (parafrase)"],
        ["Panjang", "Kurang dari 4 baris", "4 baris atau lebih", "Bebas"],
        ["Letak", "Menyatu dengan teks", "Terpisah dari teks, menjorok 5–7 ketukan", "Menyatu dengan teks"],
        ["Tanda petik", "Wajib (“…”)", "Boleh ada, boleh tidak", "Tidak memakai"],
        ["Spasi", "Sama dengan teks (2 atau 1,5)", "➕ Lazimnya 1 spasi", "Sama dengan teks"]
      ],
      modes: [{ label: "Batas 4 baris", target: "row", row: 1, title: "Modul tumpang tindih", text: "Modul menulis kutipan pendek “tidak lebih dari 4 baris” dan kutipan panjang “4 baris atau lebih”, jadi tepat 4 baris masuk keduanya. Pegangan yang aman: <strong>kurang dari 4 baris = pendek</strong>, <strong>4 baris atau lebih = panjang</strong>." },
        { label: "Unsur wajib", target: "none", title: "Setiap kutipan menyebut", text: "(1) nama penulis/editor, cukup <strong>nama belakang</strong>; (2) <strong>tahun</strong> terbit; (3) <strong>halaman</strong> yang dikutip. Contoh: (Keraf, 2004: 121)." }] },
    { type: "table", label: "Interaktif 2 • Bodynote", title: "3 Pola Kutipan dalam Teks (Bodynote)", headers: ["Pola", "Contoh"],
      rows: [
        ["Menurut …", "Menurut Ahmad (2015: 12), …"],
        ["Nama di awal kalimat", "Ahmad (2015: 12) menjelaskan bahwa …"],
        ["Di akhir kalimat", "… penutur asing (Siroj, 2015)."],
        ["Dua penulis", "Chaer dan Agustina (2004: 69); APA/Mendeley: (Widia & Nurramdhani, 2020)"],
        ["Tiga penulis atau lebih", "Suyitno dkk. (2018); APA/Mendeley: (Budiana et al., 2018)"],
        ["Sumber kedua", "King (dalam Pratama, 2013: 29) mendefinisikan …"]
      ],
      defaultNote: "Jebakan di latihan: nama lengkap (“Dedi Supriadi (2000: 47)”), “Menurut (Supriadi …)”, atau “Menurut … menjelaskan” sekaligus. ➕ “Menurut X, bahwa …” juga tidak baku: setelah “menurut X,” langsung isi pendapatnya." },
    { type: "table", label: "Interaktif 3 • Daftar Pustaka", title: "Urutan dan Aturan Nama", headers: ["Aturan", "Contoh dari modul"],
      rows: [
        ["Urutan: nama. tahun. judul (miring). kota: penerbit.", "Abidin, Yunus. 2019. <em>Konsep Dasar Bahasa Indonesia</em>. Jakarta Timur: Bumi Aksara."],
        ["Nama dibalik: nama belakang, nama depan; gelar dibuang", "Prof. Dr. Fathur Rokhman, M.Hum. → Rokhman, Fathur"],
        ["Dua penulis: keduanya dibalik, dihubungkan “dan”", "Anwar, Syaiful dan Purnomo, Puji. 2015. …"],
        ["Lebih dari dua penulis: tetap ditulis semua", "Anwar, Syaiful, Purnomo, Puji, dan Mukhlis. 2015. …"],
        ["Nama satu kata tidak dibalik", "Rokhman, Fathur dan Surahmat. 2020. …"],
        ["Kota dulu, baru penerbit (dipisah titik dua)", "Surabaya: Widyastana (bukan Widyastana: Surabaya)"],
        ["Sumber internet: + diakses dari alamat, tanggal (jam)", "Aisyah, Nyimas. 2016. Pendekatan Keterampilan Proses. Diakses dari http://staff.uny.ac.id pada 28 September 2016"]
      ],
      defaultNote: "Daftar pustaka diurutkan menurut abjad nama belakang. Setiap lembaga punya gaya sendiri; ikuti pedoman dosen." },
    { type: "table", label: "Interaktif 4 • Footnote", title: "Catatan Kaki (Footnote)", headers: ["Hal", "Aturannya"],
      rows: [
        ["Penanda di teks", "Angka kecil di kanan atas, urut sejak kutipan pertama"],
        ["Urutan isi", "Nama lengkap (boleh bergelar, <strong>tidak dibalik</strong>), judul, kota, penerbit, tahun, halaman"],
        ["Contoh buku", "<sup>1</sup> Rudi Susilana, M.Pd., dan Cepi Riyana, <em>Media Pembelajaran</em>, (Bandung: Jurusan Kurikulum dan Teknologi Pendidikan FIP, UPI, 2008), hlm. 46."],
        ["Sumber internet", "Nama, judul tulisan, alamat akses, tahun, waktu akses"],
        ["<em>Ibid.</em>", "Sumber sama dengan catatan <strong>tepat di atasnya</strong>"],
        ["<em>Op. cit.</em>", "Sumber sama dengan catatan sebelumnya yang sudah <strong>diselingi</strong> sumber lain"],
        ["➕ <em>Loc. cit.</em>", "Seperti op. cit., tetapi halamannya juga sama"]
      ] },
    { type: "cards", label: "Interaktif 5 • Metode Penulisan Referensi", title: "3 Cara Menulis Referensi (modul metode)", cols: 3, items: [
      { badge: "1", tone: "slate", title: "Manual", text: "Kutipan dan daftar pustaka diketik sendiri. Paling rawan salah format dan lupa mencantumkan sumber." },
      { badge: "2", tone: "sky", title: "Ms Word", text: "Menu <strong>References</strong> → Insert Citation, lalu Bibliography. Word menyusun kutipan (Siroj, 2015) dan daftar pustaka otomatis." },
      { badge: "3", tone: "emerald", title: "Manajer referensi", text: "<strong>Mendeley</strong>, Zotero, EndNote. Data sumber disimpan sekali, gaya bisa diganti (APA dll.). Tiga penulis atau lebih jadi “et al.”." }
    ] },
    { type: "callout", tone: "warn", heading: "Catatan modul yang perlu diwaspadai", html: "<ul><li>Kalimat “Pengutipan <strong>tidak</strong> dilakukan dengan membuat parafrase” salah ketik: maksudnya pengutipan <strong>tidak langsung</strong> dilakukan dengan parafrase.</li><li>Modul P10 memberi contoh “Suyitno, Imam dkk.” padahal aturannya “lebih dari dua penulis tetap ditulis semua”. Modul P11 sudah menulis semua nama.</li><li>Latihan no. 17: data bukunya “Jurnal <strong>Internasional</strong>”, tetapi semua pilihan menulis “Jurnal Indonesia”. Formatnya yang dinilai: jawaban A.</li><li>Latihan no. 28: pilihan B dan D di modul <strong>sama persis</strong>.</li><li>Modul P11 menyebut sistem daftar pustakanya “khusus Prodi Teknik Mesin UMY” (sisa dari buku sumbernya). Ikuti format yang diminta dosen.</li></ul>" }
  ],
  simulator: [
    lab.pustaka,
    { type: "exercise", label: "Permainan Interaktif 1 • Jenis Kutipan", title: "Ini Kutipan Apa?", desc: "Tentukan jenis kutipannya.", headers: ["Kutipan", "Jenis"],
      rows: [
        ["Tarigan (1986: 81) menyatakan bahwa “Bagaimanapun juga kemampuan pembicara dalam mengeksploitasi kelenturan bahasa akan menimbulkan kekuatan dan keindahan bahasa.”", "Langsung pendek"],
        ["Paragraf lima baris, terpisah dari teks, menjorok ke dalam, diakhiri (Joyce dan Weil, 2000: 3)", "Langsung panjang"],
        ["King (1995: 1) mendefinisikan diskusi sebagai kebiasaan berbicara di depan khalayak dengan mengikuti aturan.", "Tidak langsung"],
        ["King (dalam Pratama, 2013: 29) mendefinisikan diskusi sebagai …", "Dari sumber kedua"],
        ["Hal itu menjadikan bahasa Indonesia banyak dipelajari oleh penutur asing (Siroj, 2015).", "Tidak langsung"]
      ].map(([c, a]) => ({ cells: [c], fields: [{ options: ["Langsung pendek", "Langsung panjang", "Tidak langsung", "Dari sumber kedua"], answer: a }], ok: "✓" })) },
    { type: "exercise", label: "Permainan Interaktif 2 • Benar atau Salah?", title: "Periksa Penulisan Bodynote", desc: "Mana yang sudah benar, mana yang perlu diperbaiki?", headers: ["Bodynote", "Penilaian"],
      rows: [
        ["Supriadi (2000: 47) menjelaskan bahwa …", "Benar"],
        ["Dedi Supriadi (2000: 47) menjelaskan …", "Salah: nama lengkap"],
        ["Menurut (Supriadi, 2000: 47) …", "Salah: kurung salah tempat"],
        ["Menurut Maulana (dalam Budiarto, 2015) …", "Benar"],
        ["… penutur asing (Siroj, 2015).", "Benar"],
        ["Menurut Supriadi (2000: 47) menjelaskan …", "Salah: menurut + menjelaskan"]
      ].map(([c, a]) => ({ cells: [c], fields: [{ options: ["Benar", "Salah: nama lengkap", "Salah: kurung salah tempat", "Salah: menurut + menjelaskan"], answer: a }], ok: "✓" })) },
    { type: "exercise", label: "Permainan Interaktif 3 • Footnote Berulang", title: "Ibid. atau Op. cit.?", desc: "Urutan catatan kaki: (1) Keraf, Komposisi, hlm. 108 → (2) Keraf, Komposisi, hlm. 121 → (3) Chaer, Psikolinguistik, hlm. 44 → (4) Keraf, Komposisi, hlm. 123 → (5) Keraf, Komposisi, hlm. 123.", headers: ["Catatan", "Ditulis"],
      rows: [["Catatan (2)", "Ibid., hlm. 121"], ["Catatan (3)", "Tulis lengkap"], ["Catatan (4)", "Keraf, op. cit., hlm. 123"], ["Catatan (5)", "Ibid."]]
        .map(([c, a]) => ({ cells: [c], fields: [{ options: ["Ibid.", "Ibid., hlm. 121", "Keraf, op. cit., hlm. 123", "Tulis lengkap"], answer: a }], ok: "✓" })) },
    { type: "reveal", label: "Cek Pemahaman", title: "Prinsip Mengutip", items: [
      { prompt: "Naskah asli mengandung salah ketik. Apa yang dilakukan saat mengutip langsung?", answer: "Biarkan apa adanya dan beri tanda (sic!) sesudahnya.", reason: "Contoh modul: … hal itu memiliki makna (sic!) yang ambigu. Kutipan langsung tidak boleh diubah." },
      { prompt: "Sebagian kalimat yang dikutip mau dihilangkan. Boleh?", answer: "Boleh, asalkan makna tidak berubah. Bagian yang dihilangkan diganti titik tiga (…).", reason: "Contoh modul: …kebahasaan memberikan pemahaman yang berbeda pada tiap manusia." },
      { prompt: "Membaca pendapat King di buku Pratama. Siapa yang masuk daftar pustaka?", answer: "Pratama (sumber yang benar-benar dibaca).", reason: "Di teks ditulis King (dalam Pratama, 2013: 29). Ini cara “permisi” saat mengutip dari sumber kedua." },
      { prompt: "Kenapa daftar pustaka di jurnal kadang “Budiana, N., Indrowaty, S. A., & Ambarastuti, R. D. (2018).”?", answer: "Itu gaya APA, keluaran Ms Word atau Mendeley.", reason: "Nama depan disingkat, “&” sebelum nama terakhir, tahun dalam kurung. Bedanya hanya gaya; satu tulisan memakai satu gaya." }
    ] }
  ],
  flashcards: [
    { tag: "P11", q: "Apa itu kutipan?", a: "Pinjaman kalimat atau pendapat/ide orang lain dari sumber tertentu." },
    { tag: "P11", q: "Tiga unsur yang disebut dalam kutipan?", a: "Nama penulis (cukup nama belakang), tahun terbit, halaman yang dikutip." },
    { tag: "P11", q: "Bodynote vs footnote?", a: "Bodynote: sumber ditulis di dalam teks (Keraf, 2004: 121). Footnote: angka kecil di teks, sumber lengkap di bawah halaman." },
    { tag: "P11", q: "Ciri kutipan langsung pendek?", a: "Kurang dari 4 baris, menyatu dengan teks, spasi sama dengan teks, diapit tanda petik." },
    { tag: "P11", q: "Ciri kutipan langsung panjang?", a: "4 baris atau lebih, terpisah dari teks, menjorok 5–7 ketukan, tanda petik boleh ada boleh tidak." },
    { tag: "P11", q: "Kutipan tidak langsung?", a: "Parafrase: ide pokok dengan bahasa sendiri, menyatu dengan teks, tanpa tanda petik." },
    { tag: "P11", q: "Mengutip dari sumber kedua?", a: "Nama penulis asli (dalam penulis buku yang dibaca, tahun: halaman). Contoh: King (dalam Pratama, 2013: 29)." },
    { tag: "P11", q: "(sic!) dan titik tiga?", a: "(sic!) = salah dari naskah asal dibiarkan. Titik tiga (…) = bagian yang dihilangkan tanpa mengubah makna." },
    { tag: "P11", q: "Urutan daftar pustaka?", a: "Nama (dibalik). Tahun. Judul (miring). Kota: Penerbit." },
    { tag: "P11", q: "Urutan footnote?", a: "Nama lengkap (tidak dibalik), judul, kota, penerbit, tahun, halaman." },
    { tag: "P11", q: "Ibid. vs op. cit.?", a: "Ibid.: sama dengan sumber tepat di atasnya. Op. cit.: sama dengan sumber sebelumnya yang sudah diselingi sumber lain." },
    { tag: "P11", q: "Tiga metode menulis referensi?", a: "Manual, otomatis dengan Ms Word (References), dan manajer referensi online (Mendeley/Zotero/EndNote)." },
    { tag: "P11", q: "Ach. Muhib Zainuri di daftar pustaka?", a: "Zainuri, Ach. Muhib." }
  ],
  quiz: [
    { q: "Penulisan daftar pustaka dari sumber internet atas nama Mark Gorkin yang benar adalah…", opts: ["Gorkin, M. 2011. Listening, Learning and Leading Technical Skill and Motivational Art. Diambil 25 Juni 2011, dari http://www.appleseeds.org/PDF files/05_06/Listening Skills.pdf. Pada pukul 20.00", "http://www.appleseeds.org/PDF files/05_06/Listening Skills.pdf", "M. Gorkin. 2011. Listening, Learning and Leading Technical Skill and Motivational Art. Diambil 25 Juni 2011, dari http://www.appleseeds.org/PDF files/05_06/Listening Skills.pdf. Pada pukul 20.00", "Diambil 25 Juni 2011, dari http://www.appleseeds.org/PDF files/05_06/Listening Skills.pdf. Pada 20.00"], ans: 0, exp: "Latihan no. 9. Nama dibalik (Gorkin, M.), lalu tahun, judul, alamat, waktu akses. B dan D tanpa nama dan judul; C nama tidak dibalik." },
    { q: "Teknik pengutipan bodynote yang tepat atas nama Dedi Supriadi adalah…", opts: ["Dedi Supriadi (2000: 47) menjelaskan tingkat kepemilikan peserta didik akan buku dan fasilitas lain berkorelasi positif dengan prestasi belajar peserta didik.", "Supriadi (2000: 47) menjelaskan, tingkat kepemilikan peserta didik akan buku dan fasilitas lain berkorelasi positif dengan prestasi belajar peserta didik.", "Menurut (Dedi Supriadi, 2000: 47) menjelaskan tingkat kepemilikan peserta didik akan buku dan fasilitas lain berkorelasi positif dengan prestasi belajar peserta didik.", "Menurut (Supriadi: 2000, 47) tingkat kepemilikan peserta didik akan buku dan fasilitas lain berkorelasi positif dengan prestasi belajar peserta didik."], ans: 1, exp: "Latihan no. 13 (muncul lagi di no. 27). Cukup nama belakang + (tahun: halaman). A nama lengkap; C “menurut … menjelaskan” dan kurung salah; D urutan tahun-halaman terbalik. ➕ Koma sesudah “menjelaskan” di B sebenarnya tidak perlu; lebih rapi “menjelaskan bahwa …”." },
    { q: "Penulisan bodynote yang diambil dari kutipan atas nama Ansori Maulana tahun 2013 halaman 15 dalam buku Agus Budiarto terbit 2015 yang tepat adalah…", opts: ["Menurut Ansori Maulana 2013 dalam Agus Budiarto 2015", "Menurut Maulana (dalam Budiarto, 2015)", "Menurut Maulana, Ansori (dalam Budiarto, Agus, 2015)", "Menurut (Maulana dalam Budiarto, 2015)"], ans: 1, exp: "Latihan no. 14. Pola sumber kedua: penulis asli (dalam penulis buku yang dibaca, tahun). ➕ Lebih lengkap dengan halaman: Maulana (dalam Budiarto, 2015: 15)." },
    { q: "Penulisan daftar pustaka atas nama Nyimas Aisyah berikut adalah…", opts: ["Aisyah, Nyimas. 2016. Pendekatan Keterampilan Proses. Diakses dari http://staff.uny.ac.id pada 28 September 2016", "http://staff.uny.ac.id/Pendekatan Keterampilan Proses/2016", "Nyimas Aisyah, Pendekatan Keterampilan Proses. Diakses dari http://staff.uny.ac.id. 2016. pada 28 September 2017", "Nyimas Aisyah. 2016. Pendekatan Keterampilan Proses. Diakses dari http://staff.uny.ac.id pada 28 September 2016"], ans: 0, exp: "Latihan no. 16. Nama dibalik, tahun sesudah nama. D nama tidak dibalik; C bentuk footnote dan tahun akses berbeda." },
    { q: "Data buku: Penulis Sarwoko Mangkoediharjo; Judul Strategi Tulis Artikel Jurnal Internasional; Tahun 2009; Kota Surabaya; Penerbit Widyastana. Penulisan daftar pustaka yang benar adalah…", opts: ["Mangkoediharjo, Sarwoko. 2009. Strategi Tulis Artikel Jurnal Indonesia. Surabaya: Widyastana", "Sarwoko Mangkoediharjo. 2009. Strategi Tulis Artikel Jurnal Indonesia. Surabaya: Widyastana", "Mangkoediharjo, Sarwoko. Strategi Tulis Artikel Jurnal Indonesia. Surabaya: Widyastana", "Mangkoediharjo, Sarwoko. 2009. Strategi Tulis Artikel Jurnal Indonesia. Widyastana: Surabaya"], ans: 0, exp: "Latihan no. 17. Format A benar (nama dibalik, tahun, judul, kota: penerbit). Catatan: semua pilihan di modul menulis “Jurnal Indonesia” padahal datanya “Jurnal Internasional”." },
    { q: "Penulisan bodynote dari sumber internet atas nama Mark Gorkin (2011) berikut yang tepat adalah…", opts: ["Menurut Mark Gorkin (2011) bahwa pemanfaatan media pembelajaran sangat penting dalam proses pembelajaran", "Bahwa pemanfaatan media pembelajaran sangat penting dalam proses pembelajaran http://www.appleseeds.org/PDF files/05_06/Listening Skills.pdf", "Menurut Gorkin (2011), bahwa pemanfaatan media pembelajaran sangat penting dalam proses pembelajaran", "Menurut Gorkin (2011), bahwa pemanfaatan media pembelajaran sangat penting dalam proses pembelajaran (http://www.appleseeds.org/PDF files/05_06/Listening Skills.pdf)"], ans: 2, exp: "Latihan no. 18 (kunci disusun dari isi modul). Bodynote cukup nama belakang + tahun; alamat situs tidak ditulis di teks, tetapi di daftar pustaka. ➕ “Menurut …, bahwa” tidak baku, tetapi semua pilihan memakai “bahwa”." },
    { q: "Data buku: Judul Rangkuman Cerita Rakyat Indonesia; Pengarang Irwan Rouf dan Shenia Ananda; Penerbit Anak Kita; Tahun 2004; Kota Jakarta. Penulisan daftar pustaka yang tepat adalah…", opts: ["Irwan, Rouf dan Ananda, Shenia. 2004. Rangkuman Cerita Rakyat Indonesia. Jakarta: Anak Kita.", "Rouf, Irwan dan Ananda, Shenia. 2004. Rangkuman Cerita Rakyat Indonesia. Jakarta: Anak Kita.", "Rouf, Irwan dan Ananda, Shenia, 2004. Rangkuman Cerita Rakyat Indonesia, Jakarta. Anak Kita.", "Rouf, Irwan dan Shenia Ananda. 2004. Rangkuman Cerita Rakyat Indonesia. Jakarta: Anak Kita."], ans: 1, exp: "Latihan no. 28. Kedua nama dibalik, dipisah “dan”. Di modul pilihan B dan D tertulis sama persis; pilihan D di sini diganti supaya tidak kembar." },
    { q: "Penulisan daftar pustaka untuk sumber Ach. Muhib Zainuri yang benar adalah…", opts: ["Zainuri, Muhib Ach. 2009. Mesin Pemindah Bahan. Surabaya:Widyastana.", "Zainuri, Ach. Muhib. 2009. Mesin Pemindah Bahan. Surabaya:Widyastana.", "Zainuri, Ach. Muhib 2009. Mesin Pemindah Bahan. Widyastana:Surabaya.", "Muhib Ach Zainuri. 2009. Mesin Pemindah Bahan. Surabaya:Widyastana."], ans: 1, exp: "Latihan no. 30. Hanya nama terakhir yang dipindah ke depan; sisanya tetap urut (Ach. Muhib). C tanpa titik sesudah nama dan kota-penerbit terbalik." },
    { q: "Kutipan langsung yang panjangnya 4 baris atau lebih ditulis…", opts: ["menyatu dengan teks dan diapit tanda petik", "terpisah dari teks dan menjorok ke dalam", "dengan bahasa sendiri", "di catatan kaki saja"], ans: 1, exp: "Menjorok 5–7 ketukan; tanda petik boleh ada boleh tidak." },
    { q: "Mengutip ide pokok dari sumber dengan bahasa sendiri disebut…", opts: ["kutipan langsung", "parafrase/kutipan tidak langsung", "sitiran langsung", "footnote"], ans: 1, exp: "Modul: cara ini sama dengan menyitir (sitiran). Tanpa tanda petik." },
    { q: "Dalam kutipan, kesalahan dari naskah asal dibiarkan apa adanya lalu diberi tanda…", opts: ["(…)", "(sic!)", "(ibid.)", "[dkk.]"], ans: 1, exp: "Titik tiga (…) untuk bagian yang dihilangkan." },
    { q: "Komponen footnote ditulis berurutan…", opts: ["nama dibalik, tahun, judul, kota, penerbit", "nama lengkap tidak dibalik, judul, kota, penerbit, tahun, halaman", "judul, nama, tahun, halaman", "nama belakang, tahun, halaman"], ans: 1, exp: "Nama dibalik dan tahun sesudah nama adalah urutan daftar pustaka; nama belakang + tahun + halaman adalah bodynote." },
    { q: "Catatan kaki yang sumbernya sama persis dengan catatan tepat di atasnya cukup ditulis…", opts: ["op. cit.", "loc. cit.", "Ibid.", "dkk."], ans: 2, exp: "Op. cit. dipakai jika sudah diselingi sumber lain." },
    { q: "Urutan penulisan daftar pustaka menurut modul adalah…", opts: ["judul, nama, tahun, kota, penerbit", "nama, tahun terbit, judul tulisan, tempat terbit, penerbit", "nama, judul, penerbit, kota, tahun", "tahun, nama, judul, penerbit, kota"], ans: 1, exp: "Contoh: Abidin, Yunus. 2019. Konsep Dasar Bahasa Indonesia. Jakarta Timur: Bumi Aksara." },
    { q: "Penulisan dua penulis di daftar pustaka yang benar menurut modul adalah…", opts: ["Syaiful Anwar dan Puji Purnomo. 2015.", "Anwar, Syaiful dan Purnomo, Puji. 2015.", "Anwar, Syaiful dan Puji Purnomo. 2015.", "Anwar dan Purnomo. 2015."], ans: 1, exp: "Dua penulis: semua nama dibalik. Bentuk D (nama belakang saja) dipakai di bodynote." },
    { q: "Menurut modul metode penulisan referensi, kutipan (Siroj, 2015) dan daftar pustakanya dapat dibuat otomatis lewat…", opts: ["menu References di Ms Word atau manajer referensi seperti Mendeley", "menu Mailings di Ms Word", "fitur Track Changes", "hanya dengan diketik manual"], ans: 0, exp: "Tiga cara: manual, otomatis (Ms Word), online (Mendeley/Zotero/EndNote)." },
    { q: "Dalam gaya APA (keluaran Mendeley), kutipan tiga penulis atau lebih ditulis…", opts: ["(Budiana dkk, 2018: 5)", "(Budiana et al., 2018)", "(Budiana, Indrowaty, Ambarastuti)", "(N. Budiana, 2018)"], ans: 1, exp: "Contoh dari modul metode: (Budiana et al., 2018). Dalam gaya modul berbahasa Indonesia: Budiana dkk." }
  ],
  ringkasan: `*BAHASA INDONESIA — PERTEMUAN 11*
🔖 *Kutipan, Catatan Kaki, Daftar Pustaka*

*Kutipan menyebut:* nama belakang, tahun, halaman → (Keraf, 2004: 121).
*Bodynote 3 pola:* Menurut Ahmad (2015), … • Ahmad (2015) menjelaskan bahwa … • … (Ahmad, 2015).
*Langsung pendek:* < 4 baris, menyatu, bertanda petik. *Langsung panjang:* ≥ 4 baris, terpisah, menjorok 5–7 ketukan.
*Tidak langsung:* parafrase, bahasa sendiri, tanpa petik.
*Sumber kedua:* King (dalam Pratama, 2013: 29).
*(sic!)* salah dari naskah asal; *(…)* bagian dihilangkan.
*Footnote:* nama lengkap tidak dibalik, judul, kota, penerbit, tahun, halaman. Ibid. = sama dengan tepat di atas; op. cit. = sudah diselingi sumber lain.
*Daftar pustaka:* Nama dibalik. Tahun. _Judul_. Kota: Penerbit. Dua penulis: keduanya dibalik. Lebih dari dua: semua ditulis. Gelar dibuang.
*Metode:* manual, Ms Word (References), Mendeley/Zotero/EndNote (gaya APA: “&”, “et al.”).`
};
