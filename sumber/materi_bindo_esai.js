// Materi Lengkap Bahasa Indonesia P12–P15: menulis, merevisi, dan mengevaluasi esai argumentasi ilmiah (Tugas 2).
// LMS tidak menyediakan modul untuk pertemuan ini: P12 hanya memuat PDF "Contoh Tugas 2", P13–P15 berupa pendampingan.
// Disusun sendiri dari contoh itu, catatan dosen untuk Tugas 2 (22 butir), modul P9–P11, EYD V, Permendikbudristek 39/2021,
// dan panduan menulis Purdue OWL serta UNC Writing Center. Tidak memuat esai jadi, hanya panduan dan potongan pola.
const { box, arrow, svg, text, diagram } = require("./svg.js");
const A = (title, html, label) => ({ type: "article", label, title, html });
const tip = (heading, html, tone) => ({ type: "callout", tone: tone || "tip", heading, html });
const tbl = (title, headers, rows, modes, label, note) => ({ type: "table", label: label || "Tabel Interaktif", title, headers, rows, modes: modes || [], defaultNote: note });
const rv = (label, title, items) => ({ type: "reveal", label, title, items });
const bukanModul = (isi) => tip("📌 Bukan dari modul LMS", isi + " Jika dosen nanti memberi modul atau instruksi yang berbeda, ikuti yang dari dosen.", "warn");

// ================= P12 =================
const rantai = diagram({
  label: "Diagram Interaktif", title: "Rantai Paragraf Argumentasi", desc: "Setiap paragraf isi berjalan dari kiri ke kanan. Klik setiap kotak untuk melihat arti, pertanyaan yang dijawab, dan kekeliruannya.", minw: 620,
  svg: svg(780, 190,
    [["klaim", "Klaim", "amber"], ["alasan", "Alasan", "sky"], ["bukti", "Bukti|+ sitasi", "violet"], ["tafsir", "Tafsiran", "emerald"], ["tegas", "Penegas", "slate"]].map(([id, t, tone], i) => box(10 + i * 155, 20, 125, 66, t, tone, id, { size: 15 }) + (i < 4 ? arrow(135 + i * 155, 53, 163 + i * 155, 53) : "")).join("") +
    ["Apa pendapatnya?", "Mengapa benar?", "Apa dasarnya?", "Apa artinya?", "Jadi, apa?"].map((t, i) => text(72 + i * 155, 108, t, { size: 13, color: "#475569", weight: 600 })).join("") +
    box(243, 132, 294, 46, "Sanggahan dan jawabannya (jika ada)", "rose", "sanggah", { size: 13 })
  ),
  parts: [
    { id: "klaim", label: "Klaim", title: "Klaim: satu pendapat yang akan dibuktikan", text: "Biasanya kalimat pertama, dan sekaligus kalimat utama (P9). Satu paragraf cukup satu klaim. <strong>Kekeliruan:</strong> membuka paragraf dengan definisi atau fakta umum, sehingga pembaca tidak tahu apa yang sedang dibela." },
    { id: "alasan", label: "Alasan", title: "Alasan: mengapa klaim itu benar", text: "Penalaran penulis sendiri. Penanda: <em>karena, sebab, hal itu terjadi karena</em>. <strong>Kekeliruan:</strong> alasan hanya mengulang klaim dengan kata lain (“penting karena sangat dibutuhkan”)." },
    { id: "bukti", label: "Bukti + sitasi", title: "Bukti: dasar yang bisa diperiksa pembaca", text: "Data, hasil penelitian, atau pendapat ahli, ditulis bersama sumbernya: Halik (2015) atau (Halik, 2015). <strong>Kekeliruan:</strong> sumber disebut tetapi tidak jelas apa isinya, atau data tanpa sumber." },
    { id: "tafsir", label: "Tafsiran", title: "Tafsiran: hubungan bukti dengan klaim", text: "Menjelaskan apa arti bukti itu bagi klaim. Penanda: <em>artinya, hal itu menunjukkan, dari data tersebut terlihat</em>. Ini bagian yang <strong>paling sering hilang</strong>: paragraf berhenti sesudah kutipan, jadi pembaca menebak sendiri hubungannya." },
    { id: "tegas", label: "Penegas", title: "Penegas: penutup paragraf", text: "Simpulan kecil, atau jembatan ke paragraf berikutnya. Penanda: <em>dengan demikian, oleh karena itu</em>. <strong>Kekeliruan:</strong> menyimpulkan hal yang belum dibahas di paragraf itu." },
    { id: "sanggah", label: "Sanggahan", title: "Sanggahan: pendapat yang berlawanan", text: "Tidak wajib di setiap paragraf. Sebutkan pandangan lain dengan adil, akui bagian yang benar, lalu jawab dengan alasan atau bukti. Cukup satu paragraf dalam esai pendek." }
  ]
});

// ================= P13 =================
const lapisan = diagram({
  label: "Diagram Interaktif", title: "Empat Lapisan Revisi, dari Besar ke Kecil", desc: "Kerjakan dari atas ke bawah. Klik setiap lapisan.", minw: 520,
  svg: svg(660, 260,
    [["isi", "1. Isi: tesis, argumen, bukti", "amber", 640], ["par", "2. Paragraf: kesatuan, urutan, kelengkapan", "sky", 540], ["kal", "3. Kalimat: efektif, subjek jelas, ringkas", "violet", 440], ["eja", "4. Ejaan: kapital, koma, salah ketik", "emerald", 340]].map(([id, t, tone, w], i) => box(330 - w / 2, 8 + i * 63, w, 50, t, tone, id, { size: 14 })).join("")
  ),
  parts: [
    { id: "isi", label: "1. Isi", title: "Lapisan 1: apakah yang disampaikan sudah tepat?", text: "Periksa tesis, jumlah dan kekuatan argumen, serta buktinya. Perubahan di sini bisa menghapus atau memindahkan satu paragraf penuh. Karena itu, lapisan ini dikerjakan pertama." },
    { id: "par", label: "2. Paragraf", title: "Lapisan 2: apakah setiap paragraf padu?", text: "Satu paragraf satu gagasan, minimal tiga kalimat, dan urut logis. Pakai tiga syarat paragraf dari P9: kepaduan, kesatuan, kelengkapan." },
    { id: "kal", label: "3. Kalimat", title: "Lapisan 3: apakah setiap kalimat efektif?", text: "Cari subjek dan predikatnya (P5), pecah kalimat yang menumpuk, dan hapus kata yang tidak menambah arti." },
    { id: "eja", label: "4. Ejaan", title: "Lapisan 4: apakah penulisannya benar?", text: "Huruf kapital, tanda koma, huruf miring, kata baku, dan salah ketik. Dikerjakan terakhir karena kalimatnya mungkin masih berubah di lapisan sebelumnya." }
  ]
});

// ================= P14 =================
const toulmin = diagram({
  label: "Diagram Interaktif", title: "Membongkar Sebuah Argumen", desc: "Model Toulmin: enam unsur untuk memeriksa apakah sebuah argumen kuat. Contohnya tentang verifikasi dua langkah. Klik setiap kotak.", minw: 600,
  svg: svg(740, 280,
    box(10, 20, 200, 70, "Data (bukti)", "violet", "data", { size: 15 }) + arrow(210, 55, 298, 55) +
    box(300, 20, 150, 70, "Pembatas", "slate", "batas", { size: 15 }) + arrow(450, 55, 528, 55) +
    box(530, 20, 200, 70, "Klaim", "amber", "klaim", { size: 15 }) +
    arrow(255, 128, 255, 62) + box(130, 130, 250, 56, "Penghubung (warrant)", "sky", "hub", { size: 14 }) +
    arrow(255, 218, 255, 190) + box(130, 220, 250, 50, "Penguat penghubung", "emerald", "kuat", { size: 14 }) +
    arrow(630, 128, 630, 94) + box(530, 130, 200, 56, "Sanggahan", "rose", "sanggah", { size: 14 })
  ),
  parts: [
    { id: "klaim", label: "Klaim", title: "Klaim: apa yang ingin dibuktikan", text: "Contoh: “Kampus perlu mewajibkan verifikasi dua langkah.” <strong>Uji:</strong> adakah orang yang mungkin tidak setuju? Jika tidak ada, itu fakta, bukan klaim." },
    { id: "data", label: "Data", title: "Data: fakta yang mendukung klaim", text: "Contoh: “Banyak mahasiswa memakai kata sandi yang sama di beberapa layanan (sumber).” <strong>Uji:</strong> dari mana datanya, dan apakah sumbernya bisa dibuka pembaca?" },
    { id: "hub", label: "Penghubung", title: "Penghubung: mengapa data itu mendukung klaim", text: "Contoh: “Kata sandi yang dipakai ulang membuat satu kebocoran berdampak ke akun lain.” Sering tidak ditulis karena dianggap jelas. <strong>Uji:</strong> jika pembaca bertanya “lalu kenapa?”, apakah sudah terjawab?" },
    { id: "kuat", label: "Penguat", title: "Penguat: dasar bagi penghubung", text: "Contoh tambahan, teori, atau aturan yang membuat penghubung bisa diterima. Diperlukan jika penghubungnya sendiri mungkin diragukan." },
    { id: "batas", label: "Pembatas", title: "Pembatas: seberapa jauh klaim berlaku", text: "Kata seperti <em>sebagian besar, umumnya, cenderung, dalam kondisi tertentu</em>. Klaim “semua” dan “selalu” mudah dipatahkan dengan satu contoh yang berlawanan." },
    { id: "sanggah", label: "Sanggahan", title: "Sanggahan: kapan klaim tidak berlaku", text: "Contoh: “Mahasiswa tanpa ponsel sendiri akan kesulitan.” Menyebut dan menjawabnya membuat argumen lebih kuat daripada menyembunyikannya." }
  ]
});

module.exports = {
  p12: [
    bukanModul("Di LMS, Pertemuan 12 hanya memuat satu berkas: PDF <strong>Contoh Tugas 2</strong>, dengan kegiatan “pendampingan dan pengembangan paragraf argumentasi ilmiah”. Penjelasan di halaman ini disusun sendiri dari contoh tersebut, <strong>catatan dosen untuk Tugas 2</strong>, modul P9–P11, dan panduan menulis akademik. Panjang tulisan dan batas waktu tidak disebut di catatan itu, jadi cek di LMS."),
    tbl("Apa yang Dikerjakan di P12–P15?", ["Pertemuan", "Kegiatan di LMS", "Yang dipelajari di Sinau"], [
      ["<a href=\"#/c/bahasa-indonesia/m/p12\">P12</a>", "Pendampingan dan pengembangan paragraf argumentasi ilmiah + Contoh Tugas 2", "<strong>Menulis</strong>: tesis, kerangka, paragraf argumentasi, memasukkan sumber"],
      ["<a href=\"#/c/bahasa-indonesia/m/p13\">P13</a>", "Evaluasi dan pendampingan penyusunan teks argumentasi ilmiah (judul: Revisi)", "<strong>Merevisi</strong>: empat lapisan, dari isi sampai ejaan"],
      ["<a href=\"#/c/bahasa-indonesia/m/p14\">P14</a>", "Evaluasi dan pendampingan teks argumentasi ilmiah", "<strong>Mengevaluasi argumen dan sumber</strong>: kekuatan bukti, sesat pikir, sitasi, plagiat"],
      ["<a href=\"#/c/bahasa-indonesia/m/p15\">P15</a>", "Evaluasi penulisan teks argumentasi ilmiah", "<strong>Evaluasi akhir</strong>: menilai utuh, memeriksa bahasa dan format, rangkuman P9–P15"]
    ]),
    tbl("Catatan Dosen untuk Tugas 2 (22 Butir)", ["Kelompok", "No.", "Yang diminta"], [
      ["Paling penting", "1", "Kirim berkas dalam bentuk <strong>PDF</strong> supaya bisa langsung dibaca di LMS"],
      ["Paling penting", "2", "Sertakan <strong>pernyataan keaslian/orisinalitas</strong> karya"],
      ["Paling penting", "11", "Kembangkan <strong>Tugas 1</strong> (pemikiran sendiri), lalu tambahkan penjelasan dari pustaka. <strong>Berganti topik juga boleh</strong>"],
      ["Paling penting", "21", "Kutipan boleh memakai gaya apa pun: pilih <strong>bodynote</strong> atau <strong>footnote</strong>"],
      ["Paling penting", "22", "<strong>Daftar pustaka</strong> di bagian akhir, sesudah paragraf terakhir"],
      ["Bentuk tulisan", "14, 20", "Berbentuk paragraf, bukan poin bernomor dan bukan makalah. Boleh ditulis tangan. Jika diketik: rata kanan-kiri, awal paragraf menjorok 1 tab (7–8 ketukan)"],
      ["Paragraf", "5, 12", "Minimal 3 kalimat (utama, penjelas, penegas). <em>Namun, oleh karena itu, dengan demikian, jadi, selain itu</em> tidak membuka paragraf"],
      ["Kata ganti", "3, 4", "Tanpa <em>saya, aku, kami, kita, mereka</em>. “Kita buat” menjadi “dibuat”"],
      ["Kata hubung", "8, 16, 17, 18", "<em>Sehingga, sedangkan, dan, yang, maka, tetapi, bahwa</em> tidak membuka kalimat. Baik … maupun …; tidak hanya … tetapi (juga) …. Tanpa koma sebelum <em>karena, dengan, meskipun, jika, agar, untuk, sehingga, maka</em> di tengah kalimat"],
      ["Kata dan ejaan", "6, 7, 13, 15, 19", "Kata baku, kalimat efektif, ejaan benar. Kata yang tidak ada di kamus dicetak miring. “Di jalan” dipisah, “dijalankan” digabung. Singkatan didahului kepanjangannya"],
      ["Judul", "9, 10", "Satu bentuk huruf. Kata hubung di judul ditulis kecil, kecuali jika seluruh judul memakai huruf kapital"]
    ], [
      { label: "5 terpenting", target: "none", title: "Nomor 1, 2, 11, 21, dan 22", text: "Dosen menulisnya di bagian bawah catatan: “Catatan paling penting Tugas 2 ada di poin 1, 2, 11, 21, dan 22”." },
      { label: "Nomor bergeser", target: "none", title: "Jangan memakai nomor dari catatan Tugas 1", text: "Mulai butir ke-9, nomornya berbeda dengan 23 catatan Tugas 1 (P7). Contoh: larangan koma sebelum “karena” adalah no. 19 di Tugas 1 dan no. 18 di Tugas 2." }
    ]),
    A("Apa Itu Esai Argumentasi Ilmiah?", `<p><strong>Esai argumentasi ilmiah</strong> adalah tulisan pendek yang membela satu pendapat dengan <strong>penalaran</strong> dan <strong>sumber yang bisa diperiksa</strong>. Ada tiga kata kunci:</p>
<ul>
<li><strong>Esai</strong>: karangan prosa yang membahas satu masalah dari sudut pandang penulis. Tidak memakai Bab I, II, III seperti makalah (P10). Catatan Tugas 2 no. 14 juga meminta bentuk paragraf, bukan makalah.</li>
<li><strong>Argumentasi</strong>: tujuannya meyakinkan pembaca dengan alasan dan bukti. Bukan sekadar menjelaskan (eksposisi) dan bukan mengajak (persuasi).</li>
<li><strong>Ilmiah</strong>: bahasanya baku dan objektif, dan setiap data atau pendapat orang lain diberi sitasi serta masuk daftar pustaka (P11).</li>
</ul>
<p><strong>Kapan dipakai:</strong> saat ada persoalan yang punya lebih dari satu pandangan dan penulis perlu mengambil sikap. Jika topiknya hanya bisa dijelaskan (“Apa itu media sosial?”), yang cocok adalah teks eksposisi.</p>`, "Bagian 1"),
    tbl("Tugas 1 dan Tugas 2: Apa Bedanya?", ["Hal", "Tugas 1 (P7)", "Tugas 2"], [
      ["Topik", "Dipilih saat Tugas 1", "Melanjutkan Tugas 1, atau berganti topik (no. 11)"],
      ["Dasar argumen", "Pemikiran dan pengamatan sendiri", "Pemikiran sendiri <strong>ditambah penjelasan dari pustaka</strong> (no. 11)"],
      ["Sumber pustaka", "Tidak mengambil penjelasan dari pustaka (no. 12)", "Wajib ada kutipan, gaya bebas: bodynote atau footnote (no. 21)"],
      ["Daftar pustaka", "Tidak ada", "Ada, sesudah paragraf terakhir (no. 22)"],
      ["Struktur", "Tesis → argumen → penegasan ulang", "Sama: pembuka → isi → penutup, lalu daftar pustaka"],
      ["Pernyataan orisinalitas", "Ada (no. 2)", "Ada (no. 2). Bentuk di contoh: “Tugas ini asli (orisinal) dan ditulis secara mandiri”"],
      ["Cara menulis", "Tidak dari HP; diketik atau tulis tangan, minimal 1 halaman (no. 21–23)", "Diketik rapi atau tulis tangan (no. 20). Panjang minimal tidak disebut"],
      ["Aturan bahasa", "Tanpa kata ganti orang, paragraf minimal 3 kalimat, kata baku, dan seterusnya", "Sama. Hanya nomor butirnya yang bergeser"]
    ], [{ label: "Yang berubah", target: "row", row: 2, title: "Aturan sumber berbalik", text: "Di Tugas 1, menjelaskan memakai pustaka justru dikoreksi. Di Tugas 2, kutipan dan daftar pustaka termasuk butir yang paling penting." },
      { label: "Yang tetap", target: "row", row: 7, title: "Aturan bahasanya sama", text: "Kesalahan yang sudah dikoreksi di Tugas 1 sebaiknya tidak muncul lagi. Pemeriksa di P15 menandainya dengan nomor catatan Tugas 2." }]),
    { type: "steps", label: "Langkah demi Langkah", title: "Mengembangkan Tugas 1 Menjadi Tugas 2", items: [
      { title: "Perbaiki Tugas 1 lebih dulu", how: "Buka hasil koreksinya dan benahi kesalahan bahasanya. Catatan yang sama masih dipakai di Tugas 2." },
      { title: "Ringkas setiap paragraf menjadi satu klaim", how: "Tulis satu kalimat untuk setiap paragraf. Dari sini terlihat pendapat mana yang sudah ada.", fail: "Paragraf yang tidak bisa diringkas belum punya klaim. Perjelas dulu sebelum mencari sumber." },
      { title: "Tandai klaim yang perlu dukungan", how: "Beri tanda pada pernyataan yang akan ditanya “dari mana tahunya?”: sebab-akibat, kecenderungan umum, pengertian istilah, dan angka." },
      { title: "Cari sumber untuk klaim yang ditandai", how: "Satu sumber yang tepat untuk satu klaim lebih berguna daripada banyak sumber yang hanya mirip topiknya. Catat nama, tahun, judul, dan halamannya." },
      { title: "Sisipkan sesudah alasan, lalu jelaskan", how: "Urutannya: klaim → alasan (dari Tugas 1) → kutipan → tafsiran. Penalaran lama tetap dipakai, sumber menguatkannya.", ok: "paragraf masih bisa dipahami sebagai pendapat penulis ketika kutipannya ditutup." },
      { title: "Susun daftar pustaka dan baca ulang", how: "Tulis daftar pustaka sesudah paragraf terakhir. Periksa juga tesisnya: mungkin perlu dipersempit setelah membaca sumber." }
    ] },
    tip("Kapan lebih baik berganti topik?", "Catatan no. 11 membolehkannya. Pertimbangkan jika isi Tugas 1 hanya bisa didukung pengalaman pribadi, sumbernya tidak ditemukan sesudah dicari dengan beberapa kata kunci, atau pendapatnya sudah berubah. Jika topik lama masih punya sumber, melanjutkannya menghemat waktu karena klaim dan alasannya sudah ada."),
    A("Dari Topik ke Tesis", `<p>Tiga istilah ini sering tertukar:</p>
<ul>
<li><strong>Topik</strong>: pokok pembicaraan. Berupa kata atau frasa. Contoh: <em>media sosial dan budaya</em>.</li>
<li><strong>Masalah</strong>: pertanyaan yang muncul dari topik. Contoh: <em>bagaimana media sosial berperan dalam komunikasi antarbudaya?</em></li>
<li><strong>Tesis</strong>: <strong>jawaban penulis</strong> atas pertanyaan itu, dalam satu kalimat pernyataan. Seluruh esai bertugas membuktikan kalimat ini.</li>
</ul>
<p>Pola tesis yang mudah diikuti: <strong>sikap + karena + dua atau tiga alasan</strong>. Setiap alasan nantinya menjadi satu paragraf isi, jadi tesis sekaligus menjadi peta esai.</p>
<p><strong>Letaknya</strong>: akhir paragraf pembuka. Pembaca yang hanya membaca paragraf pertama harus sudah tahu apa yang dibela penulis.</p>`, "Bagian 2"),
    tbl("Uji Tesis: Lemah dan Lebih Kuat", ["Tesis lemah", "Mengapa lemah", "Arah perbaikannya"], [
      ["“Esai ini membahas media sosial.”", "Hanya menyebut topik, belum ada sikap", "Jawab pertanyaan “lalu apa pendapatmu tentangnya?”"],
      ["“Media sosial adalah media daring untuk berinteraksi.”", "Definisi. Tidak ada yang akan membantah", "Ubah menjadi penilaian: berperan, efektif, perlu, belum cukup"],
      ["“Media sosial sangat penting bagi semua orang.”", "Terlalu luas; “semua” mudah dipatahkan", "Batasi: siapa, dalam hal apa, dalam keadaan bagaimana"],
      ["“Apakah media sosial bermanfaat?”", "Pertanyaan, bukan pernyataan", "Tulis jawabannya sebagai kalimat berita"],
      ["“Pencadangan otomatis perlu diterapkan kampus karena mengurangi kehilangan data dan menghemat waktu.”", "Sudah baik: ada sikap, batas, dan dua alasan", "Lanjutkan ke kerangka: satu paragraf untuk setiap alasan"]
    ], [{ label: "3 pertanyaan uji", target: "none", title: "Tesis siap dipakai jika ketiganya dijawab ya", text: "1) Adakah orang yang mungkin tidak setuju? 2) Bisakah dibuktikan dalam beberapa paragraf? 3) Apakah alasannya sudah terlihat?" }]),
    A("Kerangka Esai: Pembuka, Isi, Penutup", `<p>Kerangka dibuat <strong>sebelum</strong> menulis kalimat. Cukup satu baris untuk setiap paragraf.</p>
<ul>
<li><strong>Pembuka (1 paragraf)</strong>: keadaan nyata → masalah → tesis. Bergerak dari yang dikenal pembaca ke sikap penulis.</li>
<li><strong>Isi (2–3 paragraf)</strong>: satu alasan per paragraf. Alasan terkuat diletakkan di awal atau di akhir, bukan disembunyikan di tengah. Jika ada sanggahan, letakkan sebelum penutup.</li>
<li><strong>Penutup (1 paragraf)</strong>: tesis ditegaskan dengan kalimat baru, argumen dirangkum, lalu saran. Tanpa data baru.</li>
<li><strong>Daftar pustaka</strong>: semua sumber yang dikutip, dan hanya itu.</li>
</ul>
<p><strong>Kekeliruan yang sering terjadi:</strong> langsung menulis dari paragraf pertama tanpa kerangka. Akibatnya dua paragraf membahas hal yang sama, atau tesis baru ditemukan penulis di tengah tulisan.</p>`, "Bagian 3"),
    rantai,
    tbl("Paragraf Isi: Pola, Penanda, Contoh Potongan", ["Unsur", "Tugasnya", "Penanda", "Contoh potongan (topik pencadangan data)"], [
      ["Klaim", "Menyatakan satu pendapat", "(tanpa penghubung)", "Pencadangan otomatis mengurangi risiko kehilangan tugas kuliah."],
      ["Alasan", "Menjelaskan mengapa", "karena, sebab", "Risiko itu berkurang karena salinan dibuat tanpa menunggu pemilik berkas mengingatnya."],
      ["Bukti", "Memberi dasar yang bisa diperiksa", "Nama (tahun) menjelaskan bahwa …", "Nama (tahun) menemukan bahwa … <em>(isi dengan sumber yang benar-benar dibaca)</em>"],
      ["Tafsiran", "Menghubungkan bukti ke klaim", "artinya, temuan itu menunjukkan", "Temuan itu menunjukkan bahwa kelalaian, bukan kerusakan alat, yang perlu diatasi lebih dulu."],
      ["Penegas", "Menutup gagasan", "dengan demikian, oleh karena itu", "Dengan demikian, pengaturan otomatis lebih dapat diandalkan daripada imbauan."]
    ], [{ label: "Urutan boleh berubah?", target: "none", title: "Boleh, asalkan unsurnya lengkap", text: "Pola di atas deduktif (klaim di awal). Bukti juga boleh didahulukan lalu ditutup klaim (induktif, P9). Untuk esai pendek, pola deduktif lebih mudah diikuti pembaca." }], "Tabel Interaktif", "Contoh di kolom terakhir hanya untuk menunjukkan pola, bukan untuk disalin."),
    A("Memasukkan Sumber: Sebut, Isi, Jelaskan", `<p>Kutipan tidak bisa berdiri sendiri. Setiap kali memakai sumber, lakukan tiga hal:</p>
<ol>
<li><strong>Sebut</strong> siapa yang mengatakan dan tahunnya: <em>Halik (2015) menjelaskan bahwa …</em> Jika memilih footnote, tahun dan data lengkapnya pindah ke bawah halaman (<a href="#/c/bahasa-indonesia/m/p11">P11</a>).</li>
<li><strong>Isi</strong>: sampaikan gagasannya, sebaiknya dengan parafrase. Kutipan langsung dipakai jika susunan katanya memang penting, misalnya definisi atau bunyi aturan.</li>
<li><strong>Jelaskan</strong> hubungannya dengan klaim: <em>Artinya, …</em></li>
</ol>
<p>Sumber <strong>mendukung</strong> argumen, tidak menggantikannya. Tanda sumber sudah mengambil alih: paragraf berisi tiga kutipan berurutan tanpa satu kalimat pun dari penulis.</p>`, "Bagian 4"),
    tbl("Kata Kerja Pengantar Kutipan", ["Kata kerja", "Artinya", "Kapan dipakai"], [
      ["menjelaskan, menguraikan", "Memberi keterangan", "Sumber berisi penjelasan konsep"],
      ["menemukan, menunjukkan", "Menyampaikan hasil penelitian", "Sumber punya data atau hasil pengamatan"],
      ["berpendapat, menilai", "Menyampaikan sikap", "Isinya penilaian, bukan data"],
      ["menegaskan", "Menguatkan hal yang sudah ada", "Sumber menguatkan pendapat sebelumnya"],
      ["membantah, mengkritik", "Tidak setuju", "Sumber berlawanan dengan pendapat lain"]
    ], [{ label: "Jebakan", target: "none", title: "“Menurut … menjelaskan” dobel", text: "Pilih salah satu: “<strong>Menurut</strong> Halik (2015), budaya …” atau “Halik (2015) <strong>menjelaskan bahwa</strong> budaya …”. Digabung, kalimatnya kehilangan subjek." }]),
    A("Parafrase yang Benar", `<p><strong>Parafrase</strong> adalah menyampaikan gagasan sumber dengan <strong>susunan kalimat dan kata sendiri</strong>, tanpa mengubah maksudnya, dan tetap memakai sitasi. Cara mengerjakannya:</p>
<ol><li>Baca bagian itu sampai paham.</li><li>Tutup sumbernya.</li><li>Tulis gagasannya seolah menjelaskan kepada teman sekelas.</li><li>Buka lagi sumbernya: cocokkan maknanya, dan pastikan susunannya tidak sama.</li><li>Tambahkan sitasi.</li></ol>
<p>Contoh dari Halik (2015: 85):</p>
<p>Asli: “Manusia belajar berpikir, merasa, mempercayai dan mengusahakan apa yang patut menurut budayanya.”</p>
<ul>
<li><strong>Bukan parafrase</strong>: Manusia belajar berpikir, merasakan, meyakini, dan mengusahakan hal yang pantas menurut budayanya (Halik, 2015). <em>Hanya beberapa kata yang diganti, susunannya sama.</em></li>
<li><strong>Parafrase</strong>: Halik (2015) menjelaskan bahwa ukuran pantas atau tidaknya suatu tindakan dipelajari seseorang dari budaya tempatnya tumbuh. <em>Susunannya baru, gagasannya tetap.</em></li>
</ul>`, "Bagian 5"),
    A("Mencari dan Memilih Sumber", `<p>Contoh Tugas 2 memakai tiga artikel jurnal. Tempat mencari yang gratis: <strong>Google Scholar</strong> (Google Cendekia), <strong>Garuda</strong> (portal jurnal Indonesia dari kementerian), dan <strong>DOAJ</strong> (jurnal akses terbuka).</p>
<p>Sebelum dipakai, periksa empat hal:</p>
<ul>
<li><strong>Siapa</strong> penulis dan penerbitnya? Jurnal, buku, dan lembaga resmi lebih kuat daripada blog tanpa nama.</li>
<li><strong>Kapan</strong> terbit? Untuk topik teknologi, sumber lama mungkin sudah tidak sesuai keadaan.</li>
<li><strong>Apa</strong> yang benar-benar dikatakannya? Baca bagian yang dikutip, jangan hanya judul atau abstraknya.</li>
<li><strong>Bisakah dilacak?</strong> Catat nama jurnal, volume, nomor, halaman, dan DOI atau alamatnya sejak awal.</li>
</ul>
<p><strong>Jangan memakai sumber yang tidak ditemukan wujudnya.</strong> Daftar pustaka dari alat AI kadang berisi judul atau penulis yang tidak ada, jadi setiap entri harus dibuka sendiri.</p>`, "Bagian 6"),
    tbl("Bedah Contoh Tugas 2: “Peran Media Sosial sebagai Media Komunikasi Antarbudaya”", ["Paragraf", "Isinya", "Yang bisa ditiru", "Yang bisa diperkuat"], [
      ["1", "Komunikasi sebagai kebutuhan; verbal dan nonverbal", "Berangkat dari hal yang umum dan dikenal", "Media sosial (inti judul) belum disebut dan tesis belum ada. Pernyataan “banyak manusia … nonverbal” belum bersumber"],
      ["2", "Pengertian media sosial dan perannya", "Dua sumber dikutip dengan benar: (Khatimah, 2018), (Liedfray et al., 2022)", "Dua definisi berurutan. Kalimat tesis baru muncul di akhir paragraf ini"],
      ["3", "Budaya memengaruhi cara berkomunikasi", "Rinciannya runtut dan ditutup sitasi (Halik, 2015)", "Media sosial tidak disebut sama sekali, dan simpulannya tidak ditarik dari isi paragraf"],
      ["4", "Kesempatan memperkenalkan budaya", "Mengarah ke manfaat nyata", "Belum menegaskan tesis atau merangkum argumen; ditutup dengan gagasan baru"],
      ["Daftar pustaka", "Tiga artikel jurnal", "Urut abjad, satu gaya (APA), dan ketiganya memang dikutip di teks", "Entri terakhir belum memuat nomor halaman"]
    ], [
      { label: "Tesis", target: "row", row: 1, title: "Pindahkan tesis ke pembuka", text: "Kalimat “peran media sosial sebagai media komunikasi antarbudaya sangat penting” adalah tesisnya. Di akhir paragraf 1, kalimat itu langsung menghubungkan judul dengan isi." },
      { label: "Benang merah", target: "row", row: 2, title: "Setiap paragraf menyebut kata kunci judul", text: "Judulnya memuat <em>media sosial</em> dan <em>komunikasi antarbudaya</em>. Paragraf 3 hanya membahas yang kedua. Satu kalimat tafsiran tentang media sosial sudah cukup untuk menyambungkannya." },
      { label: "Sitasi", target: "row", row: 4, title: "Bagian terkuat dari contoh ini", text: "Tiga sitasi di teks, tiga entri di daftar pustaka, tidak ada yang tertinggal. Pola ini yang paling perlu ditiru. Cara mengeceknya ada di simulator P14." }
    ]),
    tip("Pakai contoh sebagai pola, bukan sebagai bahan", "Contoh dari LMS menunjukkan <strong>bentuk</strong> yang diharapkan: judul, pernyataan orisinalitas, empat paragraf, dan daftar pustaka. Isinya milik penulis contoh. Lanjutkan topik Tugas 1 milik sendiri, atau pilih topik baru. Sinau sengaja tidak menyediakan esai jadi: pernyataan “asli dan ditulis secara mandiri” hanya benar jika tulisannya memang buatan sendiri.", "info"),
    rv("Cek Pemahaman", "Jawab Dulu, Lalu Buka", [
      { prompt: "“Komunikasi antarbudaya di era digital.” Ini topik atau tesis?", answer: "Topik.", reason: "Berupa frasa, belum ada sikap yang bisa dibela atau dibantah." },
      { prompt: "Paragraf berhenti tepat sesudah “… (Halik, 2015).” Unsur apa yang hilang?", answer: "Tafsiran (dan penegas).", reason: "Pembaca belum diberi tahu apa arti kutipan itu bagi klaim." },
      { prompt: "Boleh menambahkan data baru di paragraf penutup?", answer: "Tidak.", reason: "Penutup menyimpulkan. Data baru membutuhkan pembahasan, jadi tempatnya di paragraf isi." },
      { prompt: "Tugas 1 sudah selesai dikoreksi. Apa yang ditambahkan supaya menjadi Tugas 2?", answer: "Penjelasan dari pustaka berupa kutipan, dan daftar pustaka di akhir.", reason: "Catatan no. 11, 21, dan 22. Penalarannya tetap milik penulis." }
    ])
  ],

  p13: [
    bukanModul("Di LMS, Pertemuan 13 (<strong>Revisi Pengembangan Paragraf Ilmiah</strong>) hanya memuat presensi, dengan kegiatan “evaluasi dan pendampingan penyusunan teks argumentasi ilmiah”. Halaman ini menjelaskan cara merevisi dengan bahan dari Contoh Tugas 2, modul P5 dan P9, catatan dosen untuk Tugas 2, dan EYD V."),
    A("Revisi, Penyuntingan, dan Uji Baca", `<p>Ketiganya sering disebut “mengedit”, padahal pekerjaannya berbeda:</p>
<ul>
<li><strong>Revisi</strong> = melihat ulang <strong>isi dan susunan</strong>. Bisa menambah, menghapus, atau memindahkan paragraf.</li>
<li><strong>Penyuntingan</strong> = memperbaiki <strong>kalimat dan pilihan kata</strong> supaya jelas dan efektif.</li>
<li><strong>Uji baca</strong> (<em>proofreading</em>) = mencari <strong>kesalahan kecil</strong> yang tersisa: salah ketik, kapital, tanda baca.</li>
</ul>
<p>Urutannya dari besar ke kecil. Memperbaiki koma di paragraf yang nanti dihapus hanya membuang waktu.</p>
<p><strong>Beri jeda.</strong> Baca ulang beberapa jam atau sehari sesudah menulis. Sesaat setelah menulis, penulis cenderung membaca apa yang <em>dimaksud</em>, bukan apa yang <em>tertulis</em>.</p>`, "Bagian 1"),
    lapisan,
    A("Lapisan 1: Isi, dengan Kerangka Terbalik", `<p><strong>Kerangka terbalik</strong> (<em>reverse outline</em>) adalah kerangka yang dibuat <strong>dari tulisan yang sudah jadi</strong>. Caranya: baca setiap paragraf, lalu tulis satu kalimat ringkas tentang isinya di samping. Setelah itu baca ringkasannya saja, tanpa esainya.</p>
<p>Yang dicari:</p>
<ul>
<li>Dua paragraf dengan ringkasan yang sama → <strong>gabungkan</strong>.</li>
<li>Paragraf yang ringkasannya butuh kata “dan” (membahas A dan B) → <strong>pecah</strong>.</li>
<li>Paragraf yang tidak mendukung tesis → <strong>hapus</strong> atau tambahkan kalimat penghubung.</li>
<li>Alasan di tesis yang tidak punya paragraf → <strong>tulis</strong>, atau ubah tesisnya.</li>
</ul>`, "Bagian 2"),
    tbl("Kerangka Terbalik untuk Contoh Tugas 2", ["Paragraf", "Ringkasan satu kalimat", "Mendukung judul?", "Tindakan"], [
      ["1", "Komunikasi adalah kebutuhan, bisa verbal atau nonverbal", "Belum: media sosial tidak disebut", "Persempit ke komunikasi antarbudaya, lalu tutup dengan tesis"],
      ["2", "Media sosial adalah media daring, dan perannya penting", "Ya", "Kurangi definisi, tambah bagaimana perannya"],
      ["3", "Budaya menentukan cara berkomunikasi", "Sebagian", "Tambah tafsiran: apa akibatnya di media sosial?"],
      ["4", "Ada kesempatan memperkenalkan budaya", "Ya, tetapi belum menyimpulkan", "Jadikan penutup: tegaskan tesis, rangkum, beri saran"]
    ], [{ label: "Pola masalahnya", target: "col", col: 2, title: "Terlihat hanya dari kerangka", text: "Kalimat-kalimatnya bisa benar satu per satu, tetapi hubungan paragraf dengan judul baru terlihat setelah diringkas. Karena itu lapisan isi dikerjakan dulu." }]),
    A("Lapisan 2: Paragraf", `<p>Pakai tiga syarat dari P9 sebagai pertanyaan:</p>
<ul>
<li><strong>Kesatuan</strong>: adakah kalimat yang tidak mendukung kalimat utama? Coba hapus. Jika paragraf tidak kehilangan apa-apa, kalimat itu memang tidak perlu.</li>
<li><strong>Kepaduan</strong>: apakah setiap kalimat menyambung kalimat sebelumnya? Periksa kata rujukan. “Hal ini” harus jelas merujuk ke mana. Jika ragu, sebut lagi bendanya: “Perbedaan makna ini …”.</li>
<li><strong>Kelengkapan</strong>: adakah klaim tanpa alasan, atau bukti tanpa tafsiran? Paragraf minimal tiga kalimat.</li>
</ul>
<p>Periksa juga <strong>simpulan paragraf</strong>. Di paragraf 3 Contoh Tugas 2, isinya tentang budaya yang menentukan cara berkomunikasi, tetapi simpulannya “komunikasi antarbudaya memiliki nilai tersendiri dalam memperkenalkan budaya Nusantara”. Simpulan itu tidak dapat ditarik dari kalimat-kalimat sebelumnya. Dua pilihan: ganti simpulannya, atau tambahkan kalimat tentang memperkenalkan budaya.</p>`, "Bagian 3"),
    A("Lapisan 3: Kalimat", `<p>Uji setiap kalimat dengan dua pertanyaan: <strong>siapa atau apa yang dibicarakan</strong> (subjek) dan <strong>bagaimana atau sedang apa</strong> (predikat). Jika salah satunya tidak terjawab, kalimatnya belum lengkap.</p>
<p>Membaca nyaring membantu. Bagian yang membuat napas habis biasanya terlalu panjang, dan bagian yang harus diulang biasanya tidak jelas.</p>`, "Bagian 4"),
    tbl("Lima Masalah Kalimat di Contoh Tugas 2", ["Masalah", "Artinya", "Contoh", "Cara memperbaiki"], [
      ["Induk kalimat hilang", "Semua bagian menjadi anak kalimat karena kata <em>bahwa</em>", "Meninjau lebih jauh <strong>bahwa</strong> komunikasi memiliki dampak …", "Mulai dari subjeknya: Komunikasi berdampak …"],
      ["Kata hubung ganda", "Dua kata hubung mengerjakan satu tugas", "… <strong>sebab agar</strong> mudah dipahami; oleh karena itu … <strong>maka</strong> …", "Pilih satu"],
      ["Kalimat menumpuk", "Beberapa gagasan disambung dengan koma", "Selain itu, Komunikasi juga merupakan …, dari perilaku itulah …, dan …", "Pecah menjadi dua atau tiga kalimat"],
      ["Bentuk terikat berdiri sendiri", "Unsur <em>antar-</em> dipakai tanpa kata yang diterangkan", "memperkenalkan <strong>antarbudaya</strong>", "memperkenalkan <strong>budaya</strong>; komunikasi <strong>antarbudaya</strong>"],
      ["Kata berlebihan", "Penguat yang tidak menambah informasi", "<strong>sangat luar biasa</strong>; <strong>tidak dapat dipungkiri lagi bahwasanya</strong>", "Hapus, atau ganti dengan keterangan yang bisa diperiksa"]
    ], [{ label: "Bahwasanya", target: "none", title: "Baku, tetapi panjang", text: "“Bahwasanya” tercatat di KBBI, jadi tidak salah. Di tulisan ilmiah, “bahwa” sudah cukup." }]),
    A("Lapisan 4: Ejaan", `<p>Lima hal yang paling sering muncul di contoh dan di catatan koreksi:</p>
<ul>
<li><strong>Kapital di awal kalimat</strong>: sesudah titik selalu kapital (“… nonverbal. <u>A</u>kan tetapi, …”). Sebaliknya, kata biasa di tengah kalimat tidak kapital (“Selain itu, <u>k</u>omunikasi …”).</li>
<li><strong>Koma sesudah penghubung antarkalimat</strong>: <em>dengan demikian, oleh karena itu, selain itu, akan tetapi</em> diikuti koma.</li>
<li><strong>Koma dalam perincian</strong>: lebih dari dua unsur memakai koma sebelum “dan” (“berkomunikasi, berpartisipasi, saling berbagi, dan membentuk jaringan”).</li>
<li><strong>Huruf miring untuk istilah asing</strong>: <em>online, feedback</em>. Lebih baik pakai padanannya: daring, umpan balik.</li>
<li><strong>Nama merek</strong> mengikuti penulisan resminya: WhatsApp, bukan Whatsapp.</li>
</ul>`, "Bagian 5"),
    tip("“Akan tetapi” dan “tetapi” tidak sama", "<ul><li><strong>Akan tetapi,</strong> adalah penghubung <em>antarkalimat</em>. Boleh membuka kalimat di tengah paragraf, dan diikuti koma. Yang salah di contoh hanya huruf kecilnya.</li><li><strong>tetapi</strong> adalah penghubung <em>di dalam kalimat</em>. Tidak membuka kalimat, dan didahului koma: “murah, tetapi lambat”.</li><li>Keduanya tidak dipakai untuk membuka <strong>paragraf</strong> (catatan Tugas 2 no. 12).</li></ul>", "warn"),
    tbl("Membaca Komentar Dosen: Artinya dan Tindakannya", ["Komentar", "Biasanya berarti", "Yang dikerjakan"], [
      ["“Kurang fokus”", "Tesis belum jelas atau paragraf melebar", "Kerangka terbalik; hapus yang tidak mendukung tesis"],
      ["“Perdalam” atau “kembangkan”", "Klaim belum dijelaskan", "Tambah alasan, contoh, atau tafsiran, bukan mengulang kalimat"],
      ["“Sumbernya mana?”", "Ada data atau pendapat tanpa sitasi", "Tambah sitasi, atau hapus pernyataannya"],
      ["“Kalimat tidak efektif”", "Subjek hilang, menumpuk, atau berlebihan", "Uji subjek-predikat; pecah atau ringkas"],
      ["“Tidak padu”", "Kalimat atau paragraf tidak bersambung", "Perbaiki urutan dan kata rujukan; tambah penghubung"],
      ["“Perhatikan EYD”", "Kesalahan ejaan berulang", "Cari polanya, lalu perbaiki di seluruh tulisan, bukan hanya yang dilingkari"]
    ], [{ label: "Cara kerja", target: "none", title: "Satu komentar, satu catatan", text: "Buat daftar: komentar → lokasi → perubahan yang dibuat. Simpan versi lama dengan nama berbeda (Tugas2_v1, Tugas2_v2) supaya bagian yang terhapus bisa dikembalikan. Jika komentarnya tidak dipahami, tanyakan saat pendampingan." }]),
    rv("Cek Pemahaman", "Jawab Dulu, Lalu Buka", [
      { prompt: "Kamu menemukan salah ketik dan paragraf yang keluar topik. Mana yang dikerjakan dulu?", answer: "Paragraf yang keluar topik.", reason: "Paragraf itu mungkin dihapus, jadi salah ketik di dalamnya tidak perlu diperbaiki." },
      { prompt: "“Tanpa disadari bahwa media sosial sangat penting.” Apa masalahnya?", answer: "Tidak ada induk kalimat.", reason: "“Tanpa disadari” dan “bahwa …” sama-sama bukan inti. Perbaikan: “Media sosial berperan penting.”" },
      { prompt: "Ringkasan paragraf 2 dan 3 sama. Apa tindakannya?", answer: "Gabungkan, atau bedakan gagasannya.", reason: "Satu gagasan cukup satu paragraf." },
      { prompt: "“Biayanya murah. Akan tetapi, prosesnya lama.” Benar atau salah?", answer: "Benar.", reason: "“Akan tetapi” boleh membuka kalimat di tengah paragraf dan diikuti koma." }
    ])
  ],

  p14: [
    bukanModul("Di LMS, Pertemuan 14 (<strong>Evaluasi Pengembangan Paragraf Ilmiah</strong>) hanya memuat presensi, dengan kegiatan “evaluasi dan pendampingan teks argumentasi ilmiah”. Halaman ini membahas cara menilai <strong>argumen dan sumber</strong>. Rujukannya: model argumen Toulmin, panduan sesat pikir UNC Writing Center, modul P11, dan Permendikbudristek Nomor 39 Tahun 2021 tentang integritas akademik."),
    A("Evaluasi: Menilai Sebelum Dinilai", `<p><strong>Evaluasi</strong> adalah menilai tulisan dengan ukuran yang jelas. Bedanya dengan revisi: evaluasi <strong>menemukan dan memberi alasan</strong> (“bukti di paragraf 2 tidak mendukung klaim”), revisi <strong>mengubah</strong> tulisannya.</p>
<p>Di P14 yang dinilai adalah isi: apakah argumennya kuat dan sumbernya jujur. Bahasa dan format dinilai di P15.</p>`, "Bagian 1"),
    toulmin,
    A("Menilai Bukti: Empat Pertanyaan", `<ul>
<li><strong>Relevan?</strong> Bukti harus tentang klaimnya. Data jumlah pengguna internet tidak membuktikan bahwa mereka saling memahami budaya.</li>
<li><strong>Cukup?</strong> Satu pengalaman hanya menunjukkan bahwa sesuatu <em>bisa</em> terjadi, belum bahwa hal itu <em>umum</em> terjadi.</li>
<li><strong>Terpercaya?</strong> Siapa yang menghasilkan datanya, dan bagaimana caranya?</li>
<li><strong>Mutakhir?</strong> Untuk topik yang cepat berubah, cek tahun datanya, bukan hanya tahun terbit artikelnya.</li>
</ul>
<p>Sesuaikan <strong>kekuatan kata</strong> dengan buktinya: <em>mengisyaratkan</em> untuk petunjuk awal, <em>menunjukkan</em> untuk bukti yang cukup, <em>membuktikan</em> hanya jika kemungkinan lain sudah tertutup.</p>`, "Bagian 2"),
    A("Sesat Pikir", `<p><strong>Sesat pikir</strong> (<em>logical fallacy</em>) adalah penalaran yang <strong>terlihat</strong> meyakinkan, tetapi simpulannya tidak didukung alasannya. Klaimnya bisa saja benar; yang salah adalah cara membuktikannya.</p>`, "Bagian 3"),
    tbl("Tujuh Sesat Pikir yang Sering Muncul di Esai", ["Nama", "Artinya", "Contoh", "Perbaikannya"], [
      ["Generalisasi terburu-buru", "Menyimpulkan tentang semua dari sedikit contoh", "Dua teman gagal kuliah daring, jadi kuliah daring tidak efektif.", "Batasi klaim, atau pakai data yang lebih luas"],
      ["Sebab palsu", "Menganggap yang terjadi lebih dulu pasti penyebabnya", "Nilai naik setelah kampus membagikan jaket, jadi jaket meningkatkan nilai.", "Cari penyebab lain; jelaskan hubungannya"],
      ["Dilema palsu", "Hanya memberi dua pilihan, padahal ada yang lain", "Pakai media sosial atau tertinggal selamanya.", "Sebutkan pilihan tengah"],
      ["Menyerang orang", "Menilai orangnya, bukan pendapatnya", "Ia belum lulus, jadi pendapatnya tentang kurikulum salah.", "Tanggapi isi pendapatnya"],
      ["Ikut banyak orang", "Benar karena banyak yang melakukannya", "Jutaan orang memakainya, jadi aplikasinya aman.", "Beri bukti tentang keamanannya"],
      ["Berputar-putar", "Alasan hanya mengulang klaim", "Media sosial penting karena sangat dibutuhkan.", "Jawab “mengapa dibutuhkan?”"],
      ["Lereng licin", "Satu langkah dianggap pasti berujung bencana", "Jika tugas boleh diketik, mahasiswa akan lupa cara menulis.", "Buktikan setiap langkahnya, atau hapus"]
    ], [{ label: "Cara mengenali", target: "none", title: "Beri tanda pada kata berisiko", text: "Cari kata <em>semua, selalu, tidak pernah, pasti, semua orang tahu</em>. Kata-kata itu tidak selalu salah, tetapi hampir selalu butuh bukti yang lebih kuat." }]),
    A("Mencocokkan Sitasi dengan Daftar Pustaka", `<p>Aturannya dua arah:</p>
<ul>
<li><strong>Setiap sitasi di teks</strong> harus punya entri di daftar pustaka.</li>
<li><strong>Setiap entri di daftar pustaka</strong> harus dikutip di teks. Sumber yang dibaca tetapi tidak dikutip tidak dimasukkan.</li>
</ul>
<p>Nama dan tahunnya harus <strong>sama persis</strong>. (Khatimah, 2019) dan <em>Khatimah, H. (2018)</em> dianggap dua sumber yang berbeda.</p>
<p>Cara manual: cetak daftar pustaka, lalu centang satu entri setiap kali menemukannya di teks. Entri tanpa centang dihapus atau dikutip; sitasi tanpa entri dilengkapi. Simulator <strong>Pencocok Sitasi</strong> mengerjakan pencarian yang sama secara otomatis.</p>
<p>Yang tidak bisa dicek otomatis: apakah sumber itu <strong>memang mengatakan</strong> hal yang ditulis. Buka lagi halamannya.</p>`, "Bagian 4"),
    tbl("Perlu Sitasi atau Tidak?", ["Pernyataan", "Perlu?", "Alasannya"], [
      ["Angka, statistik, hasil penelitian", "Ya", "Pembaca harus bisa memeriksa asalnya"],
      ["Definisi atau teori milik ahli", "Ya", "Gagasan milik orang lain, walaupun sudah diparafrase"],
      ["Pendapat yang diparafrase", "Ya", "Yang berubah hanya kalimatnya, bukan pemilik gagasannya"],
      ["Pengetahuan umum (Jakarta berada di Pulau Jawa)", "Tidak", "Diketahui luas dan tidak diperdebatkan"],
      ["Penalaran atau simpulan sendiri", "Tidak", "Milik penulis; cukup tunjukkan alasannya"],
      ["Ragu-ragu", "Beri sitasi", "Sitasi berlebih lebih mudah diperbaiki daripada plagiat"]
    ]),
    A("Plagiat: Tiga Bentuk Menurut Peraturan", `<p>Permendikbudristek Nomor 39 Tahun 2021 Pasal 10 ayat (3) menyebut plagiat sebagai perbuatan:</p>
<ol>
<li>mengambil sebagian atau seluruh karya milik orang lain <strong>tanpa menyebut sumber secara tepat</strong>;</li>
<li>menulis ulang <strong>tanpa menggunakan bahasa sendiri</strong> sebagian atau seluruh karya milik orang lain <strong>walaupun menyebut sumber</strong>; dan</li>
<li>mengambil sebagian atau seluruh karya atau gagasan <strong>milik sendiri yang telah diterbitkan</strong> tanpa menyebut sumber secara tepat.</li>
</ol>
<p>Bentuk kedua paling sering tidak disadari: sitasinya ada, tetapi kalimatnya hampir sama dengan sumber dan tidak diberi tanda petik. Pilihannya hanya dua: <strong>kutip langsung dengan tanda petik</strong>, atau <strong>parafrase sungguhan</strong> (P12).</p>`, "Bagian 5"),
    tip("Tentang skor kemiripan", "Aplikasi pemeriksa kemiripan membandingkan teks dengan tulisan lain dan menampilkan persentase. Angka itu <strong>bukan ukuran plagiat</strong>: daftar pustaka dan kutipan langsung ikut terhitung mirip, sedangkan gagasan yang diambil tanpa sitasi bisa lolos. Lihat bagian mana yang ditandai, lalu nilai sendiri. Batas angkanya, jika ada, mengikuti ketentuan dosen.", "info"),
    rv("Cek Pemahaman", "Jawab Dulu, Lalu Buka", [
      { prompt: "Kalimat sumber disalin dengan mengganti tiga kata, lalu diberi (Halik, 2015). Apakah sudah aman?", answer: "Belum.", reason: "Termasuk bentuk kedua: tidak memakai bahasa sendiri walaupun menyebut sumber." },
      { prompt: "“Semua remaja kecanduan media sosial karena adik saya selalu bermain ponsel.” Sesat pikir apa?", answer: "Generalisasi terburu-buru.", reason: "Satu contoh dipakai untuk menyimpulkan semua remaja." },
      { prompt: "Buku dibaca untuk menambah wawasan, tetapi tidak dikutip. Masuk daftar pustaka?", answer: "Tidak.", reason: "Daftar pustaka hanya memuat sumber yang dikutip di teks." },
      { prompt: "Apa tugas penghubung (warrant) dalam sebuah argumen?", answer: "Menjelaskan mengapa data itu mendukung klaim.", reason: "Tanpa penghubung, pembaca bertanya “lalu kenapa?”." }
    ])
  ],

  p15: [
    bukanModul("Di LMS, Pertemuan 15 (<strong>Evaluasi Pengembangan Paragraf Ilmiah</strong>) berisi evaluasi penulisan teks argumentasi ilmiah. Tidak ada modul yang ditemukan saat halaman ini disusun. Halaman ini membahas <strong>evaluasi akhir</strong> dan merangkum P9–P15 sebagai bekal UAS. Rubriknya buatan Sinau untuk menilai diri sendiri, <strong>bukan rubrik resmi dosen</strong>."),
    A("Evaluasi Akhir: Empat Kali Baca", `<p>Memeriksa semuanya dalam sekali baca membuat banyak hal terlewat. Bagi menjadi empat putaran, masing-masing dengan satu tujuan:</p>
<ol>
<li><strong>Baca sebagai pembaca.</strong> Tanpa memperbaiki apa pun. Setelah selesai, tulis satu kalimat: “Penulis berpendapat bahwa …”. Jika kalimat itu tidak sama dengan tesismu, kembali ke lapisan isi (P13).</li>
<li><strong>Baca argumen dan sumber.</strong> Setiap klaim punya alasan dan bukti? Sitasi cocok dengan daftar pustaka? (P14)</li>
<li><strong>Baca bahasanya.</strong> Nyaring, kalimat demi kalimat. Pakai Pemeriksa Tugas 2 di tab Simulator.</li>
<li><strong>Baca bentuknya.</strong> Judul, spasi, huruf miring, nomor halaman, nama berkas.</li>
</ol>`, "Bagian 1"),
    tbl("Rubrik Penilaian Diri (➕ buatan Sinau, bukan rubrik dosen)", ["Aspek", "Belum", "Cukup", "Kuat"], [
      ["Tesis", "Tidak ditemukan, atau hanya topik", "Ada, tetapi luas atau baru muncul di tengah", "Jelas di akhir pembuka, memuat sikap dan alasan"],
      ["Argumen", "Pernyataan tanpa alasan", "Ada alasan, tafsirannya sering hilang", "Klaim, alasan, bukti, dan tafsiran lengkap di setiap paragraf"],
      ["Sumber", "Tanpa sitasi, atau tidak cocok", "Ada sitasi, sebagian hanya ditempel", "Relevan, dijelaskan, dan cocok dengan daftar pustaka"],
      ["Susunan", "Paragraf melompat-lompat", "Urut, tetapi penghubungnya kurang", "Setiap paragraf menyambung dan kembali ke tesis"],
      ["Bahasa", "Banyak kalimat tanpa subjek, kata tidak baku", "Beberapa kesalahan ejaan", "Kalimat efektif, ejaan konsisten"]
    ], [
      { label: "Contoh Tugas 2", target: "col", col: 2, title: "Jika contoh di LMS dinilai dengan rubrik ini", text: "Tesis: cukup (muncul di akhir paragraf 2). Argumen: cukup (tafsiran sering hilang). Sumber: cukup mendekati kuat (cocok dua arah). Susunan: cukup. Bahasa: cukup (kapital, salah ketik, beberapa kalimat tanpa induk). Ini pembacaan Sinau, bukan nilai dari dosen." },
      { label: "Cara memakai", target: "none", title: "Perbaiki yang “belum” dulu", text: "Satu aspek yang “belum” lebih merugikan daripada dua aspek yang “cukup”. Tulis bukti penilaiannya: paragraf berapa dan kalimat mana." }
    ]),
    A("Daftar Cek dari Catatan Dosen", `<p>Catatan Tugas 2 ada 22 butir, dan dosen menandai <strong>nomor 1, 2, 11, 21, dan 22</strong> sebagai yang paling penting. Jadikan lima butir itu pemeriksaan pertama, baru sesudahnya bahasa dan format. Isi lengkapnya ada di <a href="#/c/bahasa-indonesia/m/p12">P12</a>.</p>`, "Bagian 2"),
    tbl("Lima Butir Terpenting: Sudah atau Belum?", ["No.", "Yang diminta", "Cara mengeceknya", "Kekeliruan yang mungkin terjadi"], [
      ["1", "Berkas PDF", "Buka lagi PDF-nya sesudah diekspor, lihat setiap halaman", "Mengirim .docx, atau spasi dan huruf berubah saat diekspor"],
      ["2", "Pernyataan orisinalitas", "Ada di berkas yang sama, dan isinya memang benar", "Ditulis sebagai formalitas, padahal ada bagian yang disalin"],
      ["11", "Pemikiran sendiri + penjelasan dari pustaka", "Tandai dua warna: kalimat sendiri dan kalimat dari sumber. Keduanya harus ada", "Isi Tugas 1 dikirim ulang tanpa sumber, atau sebaliknya hanya rangkaian kutipan"],
      ["21", "Kutipan dengan gaya yang dipilih", "Semua kutipan memakai satu gaya: bodynote saja atau footnote saja", "Paragraf 1 memakai (Halik, 2015), paragraf 3 memakai angka footnote"],
      ["22", "Daftar pustaka sesudah paragraf terakhir", "Cocokkan dua arah dengan simulator di <a href=\"#/c/bahasa-indonesia/m/p14\">P14</a>", "Sumber dikutip tetapi tidak ada di daftar, atau sebaliknya"]
    ], [{ label: "Uji dua warna", target: "row", row: 2, title: "Cara cepat memeriksa no. 11", text: "Paragraf yang seluruhnya berwarna “sumber” berarti pendapat penulis hilang. Paragraf isi yang seluruhnya berwarna “sendiri” belum punya pendukung." }]),
    A("Pernyataan Orisinalitas", `<p>Di atas judul Contoh Tugas 2 tertulis: “Pernyataan (klaim): Tugas ini asli (orisinal) dan ditulis secara mandiri.”</p>
<ul>
<li><strong>Asli</strong> berarti bukan salinan karya orang lain. Mengutip tetap boleh karena sumbernya disebut.</li>
<li><strong>Ditulis secara mandiri</strong> berarti kalimat dan susunannya buatan penulis sendiri, bukan dibuatkan.</li>
</ul>
<p>Pernyataan ini diminta di catatan Tugas 2 no. 2 dan termasuk butir terpenting. Tugas 1 melarang teks buatan AI. Catatan Tugas 2 tidak menyebut AI, tetapi tetap meminta “hasil pemikiran sendiri (orisinal)”. Memakai alat untuk memeriksa ejaan berbeda dengan meminta alat menuliskan esainya.</p>`, "Bagian 3"),
    A("Meminta Teman Membaca", `<p>Penulis sulit melihat kekurangan tulisannya sendiri karena sudah tahu maksudnya. Pembaca lain tidak. Supaya masukannya berguna, ajukan pertanyaan yang spesifik, bukan “bagus tidak?”:</p>
<ul>
<li>Apa pendapat utama tulisan ini menurutmu?</li>
<li>Di bagian mana kamu harus membaca dua kali?</li>
<li>Alasan mana yang paling lemah?</li>
<li>Apa yang akan ditanyakan orang yang tidak setuju?</li>
</ul>
<p>Yang diminta adalah <strong>pertanyaan dan tanda</strong>, bukan tulisan ulang. Perbaikannya tetap dikerjakan sendiri.</p>`, "Bagian 4"),
    tbl("Rangkuman P9–P15 untuk UAS", ["Pertemuan", "Inti yang perlu diingat", "Istilah kunci"], [
      ["<a href=\"#/c/bahasa-indonesia/m/p9\">P9 Paragraf</a>", "Syarat, letak kalimat utama, jenis isi, 12 teknik pengembangan", "kepaduan, kesatuan, kelengkapan; deduktif, induktif, ineratif, campuran, deskriptif"],
      ["<a href=\"#/c/bahasa-indonesia/m/p10\">P10 Karya tulis ilmiah</a>", "Kualitatif dan kuantitatif, sistematika, judul", "topik, tema, judul; rumusan masalah, tujuan, simpulan"],
      ["<a href=\"#/c/bahasa-indonesia/m/p11\">P11 Kutipan</a>", "Langsung, tidak langsung, sumber kedua, daftar pustaka", "bodynote, footnote, ibid., op. cit., (sic!)"],
      ["<a href=\"#/c/bahasa-indonesia/m/p12\">P12 Menulis esai</a>", "Tesis dan paragraf argumentasi", "klaim, alasan, bukti, tafsiran, penegas; parafrase"],
      ["<a href=\"#/c/bahasa-indonesia/m/p13\">P13 Merevisi</a>", "Dari isi ke ejaan", "revisi, penyuntingan, uji baca; kerangka terbalik"],
      ["<a href=\"#/c/bahasa-indonesia/m/p14\">P14 Menilai argumen</a>", "Kekuatan bukti dan kejujuran sumber", "penghubung, sesat pikir, plagiat"],
      ["<a href=\"#/c/bahasa-indonesia/m/p15\">P15 Evaluasi akhir</a>", "Empat kali baca, rubrik, pernyataan", "orisinalitas, rubrik"]
    ], [{ label: "Prioritas belajar", target: "row", row: 0, title: "Mulai dari yang ada modulnya", text: "P9–P11 punya modul dan latihan soal, jadi paling aman dipelajari lebih dulu. P12–P15 di LMS berupa praktik; kisi-kisi UAS-nya belum diketahui." }]),
    rv("Cek Pemahaman", "Jawab Dulu, Lalu Buka", [
      { prompt: "Mengapa putaran baca pertama tidak boleh sambil memperbaiki?", answer: "Supaya terlihat apakah pesan utamanya sampai.", reason: "Begitu berhenti memperbaiki koma, perhatian pindah dari isi ke detail." },
      { prompt: "Lima butir mana yang paling penting menurut dosen?", answer: "No. 1, 2, 11, 21, dan 22.", reason: "PDF, pernyataan orisinalitas, pemikiran sendiri ditambah pustaka, kutipan, dan daftar pustaka." },
      { prompt: "Apakah mengutip membuat tulisan tidak asli?", answer: "Tidak, selama sumbernya disebut dan penalarannya milik penulis.", reason: "Asli berarti bukan salinan, bukan berarti tanpa sumber." },
      { prompt: "Teman menulis ulang satu paragrafmu agar lebih baik. Boleh dipakai?", answer: "Sebaiknya tidak.", reason: "Paragraf itu menjadi tulisan orang lain. Minta tanda atau pertanyaan, lalu tulis ulang sendiri." }
    ])
  ]
};
