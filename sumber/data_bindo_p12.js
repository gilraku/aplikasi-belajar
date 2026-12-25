// Bahasa Indonesia — Pertemuan 12: menulis esai argumentasi ilmiah (Tugas 2).
// LMS hanya memuat PDF "Contoh Tugas 2"; aturannya dari catatan dosen untuk Tugas 2 (22 butir). Isi halaman ini disusun sendiri (lihat materi_bindo_esai.js). Tanpa contoh esai jadi.
const lab = require("./lab_bindo_esai.js");
const ex = (label, title, desc, headers, options, rows) => ({ type: "exercise", label, title, desc, headers, rows: rows.map(([c, a, w]) => ({ cells: [c], fields: [{ options, answer: a }], ok: "✓ " + w, wrong: "✗ Jawaban: " + a.replace(/\.$/, "") + ". " + w })) });

module.exports = {
  id: "p12", nomor: 12, judul: "Menulis Esai Argumentasi Ilmiah (Tugas 2)", ujian: "UAS",
  hero: {
    badge: "Materi 12 • Bahasa Indonesia • Disusun mandiri",
    title: "Tugas 2: dari Topik Menjadi Esai Ilmiah",
    text: "Halaman ini menguraikan contoh di LMS dan <strong>catatan dosen untuk Tugas 2</strong>: cara mengembangkan Tugas 1, membuat <strong>tesis</strong>, <strong>kerangka</strong>, <strong>paragraf argumentasi</strong> (klaim, alasan, bukti, tafsiran), dan cara <strong>memasukkan sumber</strong>. Tidak ada esai jadi, karena tugasnya ditulis secara mandiri."
  },
  cheatsheet: [
    { type: "callout", tone: "warn", heading: "📌 Bukan dari modul LMS", html: "P12 di LMS hanya memuat PDF <strong>Contoh Tugas 2</strong>. Isi halaman ini disusun dari contoh itu, catatan dosen untuk Tugas 2, modul P9–P11, dan panduan menulis akademik. Panjang dan batas waktu tidak disebut di catatan, jadi cek di LMS." },
    { type: "table", label: "Interaktif 1 • Catatan Dosen", title: "Lima Butir Terpenting Tugas 2", headers: ["No.", "Yang diminta"], rows: [
      ["1", "Berkas <strong>PDF</strong>"], ["2", "<strong>Pernyataan orisinalitas</strong>"], ["11", "Tugas 1 dikembangkan + penjelasan dari <strong>pustaka</strong> (boleh ganti topik)"], ["21", "<strong>Kutipan</strong>: bodynote atau footnote, pilih satu"], ["22", "<strong>Daftar pustaka</strong> sesudah paragraf terakhir"]
    ], modes: [{ label: "Butir lainnya", target: "none", title: "Tetap seperti Tugas 1", text: "Tanpa kata ganti orang, minimal 3 kalimat per paragraf, kata baku, letak kata hubung dan koma. Bentuknya paragraf, bukan poin dan bukan makalah (no. 14)." }] },
    { type: "flow", label: "Interaktif 2 • Kerangka Esai", title: "Susunan Esai Argumentasi Ilmiah", items: ["Pembuka: keadaan → masalah → tesis", "Isi 1: alasan + bukti", "Isi 2: alasan + bukti", "Sanggahan + jawaban (jika perlu)", "Penutup: tesis + rangkuman + saran", "Daftar pustaka"], highlight: 0, note: "Satu alasan untuk satu paragraf. Penutup tidak memuat data baru." },
    { type: "table", label: "Interaktif 3 • Paragraf Isi", title: "Klaim, Alasan, Bukti, Tafsiran, Penegas", headers: ["Unsur", "Pertanyaan", "Penanda"], rows: [
      ["Klaim", "Apa pendapatnya?", "(langsung, tanpa penghubung)"],
      ["Alasan", "Mengapa benar?", "karena, sebab"],
      ["Bukti + sitasi", "Apa dasarnya?", "Nama (tahun) menjelaskan bahwa …"],
      ["Tafsiran", "Apa artinya bagi klaim?", "artinya, hal itu menunjukkan"],
      ["Penegas", "Jadi, apa?", "dengan demikian, oleh karena itu"]
    ], modes: [{ label: "Paling sering hilang", target: "row", row: 3, title: "Tafsiran", text: "Paragraf yang berhenti sesudah kutipan membuat pembaca menebak hubungannya. Tambahkan satu kalimat yang dimulai dengan “Artinya, …”." }] },
    { type: "table", label: "Interaktif 4 • Tesis", title: "Topik, Masalah, Tesis", headers: ["Istilah", "Artinya", "Contoh"], rows: [
      ["Topik", "Pokok pembicaraan (frasa)", "pencadangan data mahasiswa"],
      ["Masalah", "Pertanyaan dari topik", "Mengapa banyak tugas kuliah hilang?"],
      ["Tesis", "Jawaban penulis (pernyataan)", "Pencadangan otomatis perlu diterapkan karena …"]
    ], modes: [{ label: "Uji tesis", target: "row", row: 2, title: "Tiga syarat", text: "Bisa dibantah, bisa dibuktikan dalam beberapa paragraf, dan alasannya terlihat." }] },
    { type: "table", label: "Interaktif 5 • Tugas 1 dan Tugas 2", title: "Yang Berubah", headers: ["Hal", "Tugas 1", "Tugas 2"], rows: [
      ["Topik", "Pilihan sendiri", "Lanjutan Tugas 1 atau topik baru"], ["Sumber pustaka", "Tidak dipakai", "Wajib, sebagai kutipan"], ["Daftar pustaka", "Tidak ada", "Ada"], ["Penalaran", "Milik sendiri", "Milik sendiri, didukung sumber"], ["Bahasa", "23 catatan", "22 catatan, aturannya sama"]
    ] },
    { type: "list", label: "Interaktif 6 • Memasukkan Sumber", title: "Sebut, Isi, Jelaskan", items: ["<strong>Sebut</strong> nama belakang dan tahun: Halik (2015) menjelaskan bahwa …", "<strong>Isi</strong> dengan parafrase: susunan kalimat baru, maksud tetap", "<strong>Jelaskan</strong> hubungannya dengan klaim: Artinya, …", "Jangan menggabungkan “Menurut …” dengan “menjelaskan bahwa”", "Setiap sumber harus benar-benar dibuka dan dibaca"] }
  ],
  simulator: [
    lab.susun,
    ex("Permainan Interaktif 1 • Uji Tesis", "Tesis atau Bukan?", "Tentukan jenis setiap kalimat.", ["Kalimat", "Jenis"], ["Tesis", "Topik saja", "Definisi/fakta", "Pertanyaan"], [
      ["Pembelajaran daring dan mahasiswa yang bekerja", "Topik saja", "Hanya frasa, belum ada sikap."],
      ["Kuliah daring lebih sesuai bagi mahasiswa yang bekerja karena waktunya lentur dan biaya perjalanannya berkurang.", "Tesis", "Ada sikap, batas (mahasiswa yang bekerja), dan dua alasan."],
      ["Apakah kuliah daring efektif?", "Pertanyaan", "Tesis adalah jawabannya, bukan pertanyaannya."],
      ["Kuliah daring adalah perkuliahan melalui internet.", "Definisi/fakta", "Tidak ada yang perlu dibela."],
      ["Kampus perlu menyediakan rekaman kuliah agar mahasiswa yang bekerja dapat mengulang materi.", "Tesis", "Memuat sikap (perlu) dan alasannya."],
      ["Jakarta terletak di Pulau Jawa.", "Definisi/fakta", "Fakta umum, tidak diperdebatkan."]
    ]),
    ex("Permainan Interaktif 2 • Unsur Paragraf", "Kalimat Ini Bertugas sebagai Apa?", "Potongan dari satu paragraf tentang kuliah daring. Kurung siku berarti data yang harus diisi dari sumber nyata.", ["Kalimat", "Unsur"], ["Klaim", "Alasan", "Bukti", "Tafsiran", "Penegas"], [
      ["Rekaman kuliah membantu mahasiswa yang bekerja.", "Klaim", "Pernyataan umum yang akan dibuktikan."],
      ["Bantuan itu muncul karena materi dapat diputar ulang di luar jam kerja.", "Alasan", "Menjawab “mengapa?”."],
      ["Nama (tahun) menemukan bahwa [hasil penelitian].", "Bukti", "Isi dari sumber, lengkap dengan nama dan tahun."],
      ["Temuan itu menunjukkan bahwa kendalanya adalah waktu, bukan kemauan belajar.", "Tafsiran", "Menjelaskan arti bukti bagi klaim."],
      ["Dengan demikian, rekaman kuliah layak disediakan di setiap mata kuliah.", "Penegas", "Menutup gagasan paragraf."]
    ]),
    ex("Permainan Interaktif 3 • Parafrase", "Parafrase atau Hanya Ganti Kata?", "Kalimat asli (Halik, 2015: 85): “Manusia belajar berpikir, merasa, mempercayai dan mengusahakan apa yang patut menurut budayanya.”", ["Tulisan", "Penilaian"], ["Parafrase yang baik", "Hanya ganti kata", "Kurang sitasi", "Maksud berubah"], [
      ["Manusia belajar berpikir, merasakan, meyakini, dan mengusahakan hal yang pantas menurut budayanya (Halik, 2015).", "Hanya ganti kata", "Susunan kalimatnya sama dengan aslinya."],
      ["Budaya tempat seseorang tumbuh membentuk ukurannya tentang tindakan yang pantas.", "Kurang sitasi", "Susunannya sudah baru, tetapi gagasannya tetap milik Halik."],
      ["Menurut Halik (2015), ukuran pantas atau tidaknya suatu tindakan dipelajari dari budaya tempat seseorang tumbuh.", "Parafrase yang baik", "Susunan baru, maksud tetap, sumber disebut."],
      ["Menurut Halik (2015), semua budaya memiliki ukuran kepantasan yang sama.", "Maksud berubah", "Sumber justru menyatakan ukurannya bergantung pada budaya masing-masing."]
    ]),
    { type: "reveal", label: "Perencana Esai (isi sendiri di kertas)", title: "Jawab Pertanyaan Ini Sebelum Menulis", items: [
      { prompt: "1. Melanjutkan topik Tugas 1 atau berganti? Apa persoalan yang diperdebatkan?", answer: "Tips memilih", reason: "Keduanya boleh (catatan no. 11). Jika berganti, pilih yang sempit, dekat dengan bidangmu, dan ada sumbernya. Coba cari dulu 2–3 artikel. Jika tidak ada, ganti topik." },
      { prompt: "2. Apa sikapmu? Tulis dalam satu kalimat dengan “karena”.", answer: "Cek tesis", reason: "Bisa dibantah? Bisa dibuktikan? Alasannya terlihat?" },
      { prompt: "3. Satu alasan untuk satu paragraf. Apa buktinya?", answer: "Cek argumen", reason: "Tulis nama penulis, tahun, dan halaman di samping setiap alasan." },
      { prompt: "4. Apa yang akan dikatakan orang yang tidak setuju?", answer: "Cek sanggahan", reason: "Jawab dengan alasan, bukan dengan menyalahkan orangnya." },
      { prompt: "5. Setelah membaca esaimu, apa yang sebaiknya dilakukan pembaca?", answer: "Cek penutup", reason: "Jadikan saran: siapa melakukan apa." }
    ] }
  ],
  flashcards: [
    { tag: "P12", q: "Apa itu esai argumentasi ilmiah?", a: "Tulisan pendek yang membela satu pendapat dengan penalaran dan sumber yang bisa diperiksa." },
    { tag: "P12", q: "Topik vs tesis?", a: "Topik = pokok pembicaraan (frasa). Tesis = sikap penulis dalam satu kalimat pernyataan." },
    { tag: "P12", q: "Di mana letak tesis?", a: "Di akhir paragraf pembuka." },
    { tag: "P12", q: "Lima unsur paragraf argumentasi?", a: "Klaim, alasan, bukti (dengan sitasi), tafsiran, penegas." },
    { tag: "P12", q: "Apa itu tafsiran?", a: "Kalimat yang menjelaskan arti bukti bagi klaim. Penanda: artinya, hal itu menunjukkan." },
    { tag: "P12", q: "Tiga langkah memasukkan sumber?", a: "Sebut (nama dan tahun), isi (parafrase atau kutipan), jelaskan (hubungannya dengan klaim)." },
    { tag: "P12", q: "Apa itu parafrase?", a: "Menyampaikan gagasan sumber dengan susunan kalimat sendiri, maksud tetap, dan tetap bersitasi." },
    { tag: "P12", q: "Isi paragraf penutup?", a: "Tesis ditegaskan dengan kalimat baru, argumen dirangkum, lalu saran. Tanpa data baru." },
    { tag: "P12", q: "Beda sumber argumen Tugas 1 dan Tugas 2?", a: "Tugas 1: pemikiran sendiri tanpa pustaka. Tugas 2: pemikiran yang sama (atau topik baru) ditambah kutipan dan daftar pustaka." },
    { tag: "P12", q: "Lima catatan terpenting Tugas 2?", a: "No. 1 PDF, no. 2 pernyataan orisinalitas, no. 11 pemikiran sendiri + pustaka, no. 21 kutipan (bodynote/footnote), no. 22 daftar pustaka." }
  ],
  quiz: [
    { q: "Kalimat yang paling tepat menjadi tesis adalah…", opts: ["Media sosial dan budaya daerah", "Media sosial adalah media daring untuk berinteraksi.", "Media sosial efektif mengenalkan budaya daerah karena jangkauannya luas dan biayanya rendah.", "Apakah media sosial mengenalkan budaya daerah?"], ans: 2, exp: "Memuat sikap (efektif) dan dua alasan. Pilihan lain berupa topik, definisi, dan pertanyaan." },
    { q: "Letak tesis yang disarankan dalam esai pendek adalah…", opts: ["di akhir paragraf pembuka", "di tengah paragraf isi kedua", "di daftar pustaka", "hanya di judul"], ans: 0, exp: "Pembaca tahu apa yang dibela sejak paragraf pertama." },
    { q: "Kalimat yang menghubungkan bukti dengan klaim disebut…", opts: ["klaim", "tafsiran", "sitasi", "sanggahan"], ans: 1, exp: "Penandanya antara lain “artinya” dan “hal itu menunjukkan”." },
    { q: "Paragraf berakhir pada kalimat “… (Khatimah, 2018).” Kekurangannya adalah…", opts: ["sitasinya salah letak", "belum ada tafsiran atas bukti", "terlalu banyak klaim", "tidak boleh ada sitasi di paragraf isi"], ans: 1, exp: "Kutipan perlu dijelaskan hubungannya dengan klaim." },
    { q: "Penulisan pengantar kutipan yang benar adalah…", opts: ["Menurut Halik (2015) menjelaskan bahwa budaya memengaruhi komunikasi.", "Menurut Halik (2015), budaya memengaruhi komunikasi.", "Menurut Halik (2015), bahwa budaya memengaruhi komunikasi.", "Halik (2015), menurutnya menjelaskan budaya memengaruhi komunikasi."], ans: 1, exp: "Sesudah “Menurut X (tahun),” langsung isi pendapatnya." },
    { q: "Ciri parafrase yang benar adalah…", opts: ["beberapa kata diganti sinonim, susunan tetap", "susunan kalimat baru, maksud tetap, dan sumber disebut", "kalimat asli disalin tanpa tanda petik", "maksudnya disesuaikan dengan pendapat penulis"], ans: 1, exp: "Mengganti beberapa kata saja masih termasuk menyalin." },
    { q: "Yang TIDAK tepat ditulis di paragraf penutup adalah…", opts: ["penegasan tesis dengan kalimat berbeda", "rangkuman argumen", "saran yang jelas", "data penelitian baru yang belum dibahas"], ans: 3, exp: "Data baru memerlukan pembahasan, jadi tempatnya di paragraf isi." },
    { q: "Perbedaan utama Tugas 2 dengan Tugas 1 adalah Tugas 2…", opts: ["memakai sitasi dan daftar pustaka", "boleh memakai kata ganti orang", "ditulis dalam bentuk poin", "tidak memerlukan pendapat penulis"], ans: 0, exp: "Tugas 1 tidak mengambil penjelasan dari pustaka (no. 12). Tugas 2 menambahkan kutipan dan daftar pustaka (no. 11, 21, 22)." },
    { q: "Menurut catatan Tugas 2, topik yang dipakai…", opts: ["harus sama dengan Contoh Tugas 2", "harus berbeda dari Tugas 1", "melanjutkan Tugas 1, dan boleh juga berganti", "ditentukan dari judul jurnal yang dikutip"], ans: 2, exp: "Catatan no. 11: dikembangkan dari Tugas 1, tetapi berganti topik juga diperbolehkan." },
    { q: "Kata kerja pengantar yang paling tepat untuk hasil penelitian yang berupa data adalah…", opts: ["menemukan", "berharap", "membantah", "merasa"], ans: 0, exp: "“Menemukan” menandakan hasil penelitian; “membantah” untuk pendapat yang berlawanan." },
    { q: "Cara menanggapi pandangan yang berlawanan dengan baik adalah…", opts: ["mengabaikannya supaya pembaca tidak tahu", "menyebutnya dengan adil, mengakui bagian yang benar, lalu menjawab dengan alasan", "menyebut penganutnya kurang paham", "menuliskannya hanya di daftar pustaka"], ans: 1, exp: "Menyerang orangnya termasuk sesat pikir (P14)." }
  ],
  ringkasan: `*BAHASA INDONESIA — PERTEMUAN 12*
✍️ *Menulis Esai Argumentasi Ilmiah (Tugas 2)*
_Disusun mandiri; LMS hanya memuat contoh tugas._

*Tesis:* sikap + karena + 2–3 alasan, di akhir pembuka. Bisa dibantah dan bisa dibuktikan.
*Kerangka:* pembuka (keadaan → masalah → tesis) → isi (satu alasan satu paragraf) → penutup (tesis, rangkuman, saran) → daftar pustaka.
*Paragraf isi:* klaim → alasan → bukti + sitasi → tafsiran → penegas.
*Sumber:* sebut, isi, jelaskan. Parafrase = susunan kalimat baru + sitasi.
*Tugas 2 = Tugas 1 dikembangkan* + kutipan + daftar pustaka (boleh ganti topik).
*5 catatan terpenting dosen:* PDF (1), pernyataan orisinalitas (2), pemikiran sendiri + pustaka (11), kutipan bodynote/footnote (21), daftar pustaka di akhir (22).
*Ingat:* tulis sendiri; contoh dipakai sebagai pola, bukan bahan.`
};
