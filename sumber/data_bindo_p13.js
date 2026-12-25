// Bahasa Indonesia — Pertemuan 13: merevisi esai argumentasi ilmiah. Tidak ada modul di LMS (hanya presensi).
const lab = require("./lab_bindo_esai.js");
const ex = (label, title, desc, headers, options, rows) => ({ type: "exercise", label, title, desc, headers, rows: rows.map(([c, a, w]) => ({ cells: [c], fields: [{ options, answer: a }], ok: "✓ " + w, wrong: "✗ Jawaban: " + a.replace(/\.$/, "") + ". " + w })) });

module.exports = {
  id: "p13", nomor: 13, judul: "Merevisi Paragraf Ilmiah", ujian: "UAS",
  hero: {
    badge: "Materi 13 • Bahasa Indonesia • Disusun mandiri",
    title: "Merevisi: dari Isi, Baru ke Ejaan",
    text: "Pertemuan 13 di LMS berisi pendampingan tanpa modul. Halaman ini menunjukkan urutan merevisi dalam <strong>empat lapisan</strong> (isi, paragraf, kalimat, ejaan), cara membuat <strong>kerangka terbalik</strong>, dan latihan memperbaiki sepuluh kalimat dari Contoh Tugas 2."
  },
  cheatsheet: [
    { type: "callout", tone: "warn", heading: "📌 Bukan dari modul LMS", html: "P13 di LMS hanya memuat presensi (pendampingan). Isi halaman ini disusun dari Contoh Tugas 2, modul P5 dan P9, catatan dosen untuk Tugas 2, dan EYD V." },
    { type: "flow", label: "Interaktif 1 • Urutan Revisi", title: "Dari Besar ke Kecil", items: ["1. Isi", "2. Paragraf", "3. Kalimat", "4. Ejaan"], highlight: 0, note: "Paragraf yang keluar topik mungkin dihapus, jadi komanya tidak perlu diperbaiki dulu." },
    { type: "table", label: "Interaktif 2 • Lapisan", title: "Pertanyaan untuk Setiap Lapisan", headers: ["Lapisan", "Pertanyaan", "Tindakan"], rows: [
      ["Isi", "Apakah setiap paragraf mendukung tesis?", "Hapus, gabung, pecah, pindahkan"],
      ["Paragraf", "Satu gagasan? Bersambung? Lengkap?", "Buang kalimat sumbang, perjelas rujukan, tambah tafsiran"],
      ["Kalimat", "Siapa subjeknya? Bagaimana predikatnya?", "Pecah, ringkas, pilih satu kata hubung"],
      ["Ejaan", "Kapital, koma, miring, baku?", "Cari pola kesalahan, perbaiki di seluruh tulisan"]
    ], modes: [{ label: "Kerangka terbalik", target: "row", row: 0, title: "Alat untuk lapisan isi", text: "Ringkas setiap paragraf dalam satu kalimat, lalu baca ringkasannya saja. Paragraf kembar, melebar, atau keluar topik langsung terlihat." }] },
    { type: "table", label: "Interaktif 3 • Kalimat", title: "Perlu Diperbaiki → Sudah Baik", headers: ["Masalah", "Sebelum", "Sesudah"], rows: [
      ["Induk kalimat hilang", "Meninjau lebih jauh bahwa komunikasi berdampak …", "Komunikasi berdampak …"],
      ["Kata hubung ganda", "sebab agar; oleh karena itu … maka …", "karena; oleh karena itu, …"],
      ["Antar- berdiri sendiri", "memperkenalkan antarbudaya", "memperkenalkan budaya"],
      ["Berlebihan", "sangat luar biasa", "khas (lalu jelaskan khasnya)"],
      ["Terlalu yakin", "Hal ini membuktikan …", "Hal ini menunjukkan …"]
    ] },
    { type: "table", label: "Interaktif 4 • Ejaan", title: "Empat Cek Cepat", headers: ["Hal", "Aturan", "Contoh"], rows: [
      ["Kapital", "Sesudah titik kapital; kata biasa di tengah kalimat tidak", "Selain itu, komunikasi …"],
      ["Koma", "Sesudah penghubung antarkalimat", "Dengan demikian, …"],
      ["Koma perincian", "Sebelum “dan” jika lebih dari dua unsur", "membaca, menulis, dan berbicara"],
      ["Miring", "Istilah asing", "<em>online</em> → atau pakai “daring”"]
    ], modes: [{ label: "Akan tetapi / tetapi", target: "row", row: 1, title: "Beda tempat", text: "“Akan tetapi,” boleh membuka kalimat (bukan paragraf). “Tetapi” hanya di tengah kalimat dan didahului koma." }] },
    { type: "cards", label: "Interaktif 5 • Tiga Istilah", title: "Jangan Tertukar", cols: 3, items: [
      { badge: "Revisi", tone: "amber", title: "Isi dan susunan", text: "Menambah, menghapus, memindahkan paragraf." },
      { badge: "Penyuntingan", tone: "sky", title: "Kalimat dan kata", text: "Membuat kalimat jelas dan efektif." },
      { badge: "Uji baca", tone: "emerald", title: "Kesalahan kecil", text: "Salah ketik, kapital, tanda baca." }
    ] }
  ],
  simulator: [
    lab.revisi,
    ex("Permainan Interaktif 1 • Lapisan Mana?", "Masalah Ini Dikerjakan di Lapisan Mana?", "Pilih lapisan revisinya.", ["Masalah", "Lapisan"], ["Isi", "Paragraf", "Kalimat", "Ejaan"], [
      ["Tesis baru muncul di paragraf kedua.", "Isi", "Memindahkan tesis mengubah susunan esai."],
      ["Ada kalimat tentang harga ponsel di paragraf tentang budaya.", "Paragraf", "Kalimat sumbang merusak kesatuan paragraf."],
      ["“Dengan demikian tidak dapat …” ditulis tanpa koma.", "Ejaan", "Tanda baca sesudah penghubung antarkalimat."],
      ["“Dalam penelitian ini membahas …”", "Kalimat", "Subjeknya hilang karena didahului “dalam”."],
      ["Alasan kedua di tesis tidak pernah dibahas.", "Isi", "Tambah paragraf, atau ubah tesisnya."],
      ["Kata “onlinse”.", "Ejaan", "Salah ketik."],
      ["Paragraf berisi kutipan tanpa penjelasan.", "Paragraf", "Kelengkapan: tafsirannya belum ada."]
    ]),
    ex("Permainan Interaktif 2 • Penghubung", "Boleh atau Tidak?", "Perhatikan letak dan tanda komanya. Semua kalimat berada di tengah paragraf, kecuali disebutkan lain.", ["Tulisan", "Penilaian"], ["Benar", "Salah"], [
      ["Biayanya murah. Akan tetapi, prosesnya lama.", "Benar", "Penghubung antarkalimat, diikuti koma."],
      ["Biayanya murah. Tetapi, prosesnya lama.", "Salah", "“Tetapi” tidak membuka kalimat."],
      ["Biayanya murah, tetapi prosesnya lama.", "Benar", "“Tetapi” di tengah kalimat, didahului koma."],
      ["Oleh karena itu, maka biayanya perlu dikurangi.", "Salah", "Penanda akibatnya dobel: hapus “maka”."],
      ["(Awal paragraf) Selain itu, biayanya murah.", "Salah", "Penghubung antarkalimat tidak membuka paragraf."],
      ["Biayanya murah karena dikerjakan sendiri.", "Benar", "“Karena” di tengah kalimat tidak didahului koma."]
    ]),
    { type: "steps", label: "Latihan Mandiri • Kerangka Terbalik", title: "Kerjakan dengan Drafmu Sendiri", items: [
      { title: "Beri nomor setiap paragraf", how: "Cukup angka di tepi halaman, dari pembuka sampai penutup." },
      { title: "Tulis satu kalimat ringkas per paragraf", how: "Pakai kata sendiri. Jangan menyalin kalimat pertama paragraf.", fail: "Tidak bisa diringkas dalam satu kalimat? Paragraf itu mungkin memuat dua gagasan." },
      { title: "Tutup esainya, baca ringkasannya saja", how: "Apakah urutannya masuk akal tanpa membaca isinya?", ok: "ringkasan itu terbaca seperti satu argumen yang utuh." },
      { title: "Bandingkan dengan tesis", how: "Tandai setiap ringkasan: mendukung, sebagian, atau tidak." },
      { title: "Putuskan tindakannya", how: "Gabungkan yang kembar, pecah yang melebar, hapus atau hubungkan yang keluar topik. Baru sesudah itu perbaiki kalimat." }
    ] }
  ],
  flashcards: [
    { tag: "P13", q: "Revisi, penyuntingan, uji baca?", a: "Revisi = isi dan susunan. Penyuntingan = kalimat dan kata. Uji baca = kesalahan kecil (salah ketik, tanda baca)." },
    { tag: "P13", q: "Urutan lapisan revisi?", a: "Isi → paragraf → kalimat → ejaan." },
    { tag: "P13", q: "Mengapa isi dikerjakan lebih dulu?", a: "Karena paragraf atau kalimatnya mungkin dihapus atau dipindahkan." },
    { tag: "P13", q: "Apa itu kerangka terbalik?", a: "Kerangka yang dibuat dari tulisan jadi: setiap paragraf diringkas satu kalimat untuk melihat susunannya." },
    { tag: "P13", q: "Apa yang salah pada “sebab agar”?", a: "Dua kata hubung sekaligus. “Sebab” = alasan, “agar” = tujuan. Pilih satu." },
    { tag: "P13", q: "Apa yang salah pada “memperkenalkan antarbudaya”?", a: "“Antar-” bentuk terikat dan perlu kata yang diterangkan. Yang benar: memperkenalkan budaya." },
    { tag: "P13", q: "“Akan tetapi” vs “tetapi”?", a: "“Akan tetapi,” antarkalimat: boleh membuka kalimat. “tetapi” intrakalimat: di tengah kalimat, didahului koma." },
    { tag: "P13", q: "Komentar “kurang fokus” berarti?", a: "Tesis belum jelas atau paragraf melebar. Mulai dari kerangka terbalik." }
  ],
  quiz: [
    { q: "Urutan revisi yang paling efisien adalah…", opts: ["ejaan → kalimat → paragraf → isi", "isi → paragraf → kalimat → ejaan", "kalimat → isi → ejaan → paragraf", "bebas, hasilnya sama"], ans: 1, exp: "Perubahan besar dulu, supaya yang kecil tidak dikerjakan dua kali." },
    { q: "Memindahkan satu paragraf ke bagian lain termasuk kegiatan…", opts: ["uji baca", "penyuntingan ejaan", "revisi", "parafrase"], ans: 2, exp: "Revisi menyangkut isi dan susunan." },
    { q: "Kerangka terbalik dibuat dari…", opts: ["judul yang belum ditulis", "tulisan yang sudah jadi", "daftar pustaka", "instruksi tugas"], ans: 1, exp: "Setiap paragraf diringkas untuk memeriksa susunannya." },
    { q: "Perbaikan yang tepat untuk “Meninjau lebih jauh bahwa komunikasi berdampak besar terhadap kebudayaan.” adalah…", opts: ["Meninjau lebih jauh, bahwa komunikasi berdampak besar terhadap kebudayaan.", "Komunikasi berdampak besar terhadap kebudayaan.", "Bahwa komunikasi berdampak besar terhadap kebudayaan.", "Dengan meninjau bahwa komunikasi berdampak besar terhadap kebudayaan."], ans: 1, exp: "Hanya B yang memiliki induk kalimat: subjek “komunikasi”, predikat “berdampak”." },
    { q: "Kalimat yang memakai kata hubung dengan benar adalah…", opts: ["Banyak orang memilih isyarat sebab agar mudah dipahami.", "Banyak orang memilih isyarat karena mudah dipahami.", "Banyak orang memilih isyarat, karena agar mudah dipahami.", "Oleh karena itu, maka banyak orang memilih isyarat."], ans: 1, exp: "Satu tugas, satu kata hubung, dan tanpa koma sebelum “karena” di tengah kalimat." },
    { q: "Penulisan yang benar adalah…", opts: ["Selain itu, Komunikasi merupakan perilaku.", "Selain itu komunikasi merupakan perilaku.", "Selain itu, komunikasi merupakan perilaku.", "selain itu, komunikasi merupakan perilaku."], ans: 2, exp: "Kapital di awal kalimat, koma sesudah penghubung, dan kata biasa di tengah kalimat tidak kapital." },
    { q: "Pemakaian “antar” yang benar adalah…", opts: ["memperkenalkan antarbudaya", "komunikasi antar budaya", "komunikasi antarbudaya", "komunikasi antar-budaya"], ans: 2, exp: "Bentuk terikat ditulis serangkai dan menerangkan kata di depannya." },
    { q: "Penulisan perincian yang sesuai EYD V adalah…", opts: ["berkomunikasi, berbagi dan membentuk jaringan", "berkomunikasi, berbagi, dan membentuk jaringan", "berkomunikasi berbagi, dan membentuk jaringan", "berkomunikasi; berbagi dan, membentuk jaringan"], ans: 1, exp: "Koma dipakai sebelum “dan” dalam perincian lebih dari dua unsur." },
    { q: "Kata kerja yang paling hati-hati untuk bukti yang belum cukup kuat adalah…", opts: ["membuktikan", "memastikan", "mengisyaratkan", "menetapkan"], ans: 2, exp: "Tangganya: mengisyaratkan → menunjukkan → membuktikan." },
    { q: "Dosen menulis “kembangkan paragraf ini”. Tindakan yang tepat adalah…", opts: ["mengulang klaim dengan kata berbeda", "menambah alasan, bukti, atau tafsiran", "memperbesar ukuran huruf", "menambah kutipan tanpa penjelasan"], ans: 1, exp: "Mengembangkan berarti melengkapi unsur yang kurang." }
  ],
  ringkasan: `*BAHASA INDONESIA — PERTEMUAN 13*
🔧 *Merevisi Paragraf Ilmiah*
_Disusun mandiri; LMS berisi pendampingan tanpa modul._

*Urutan:* isi → paragraf → kalimat → ejaan.
*Kerangka terbalik:* ringkas setiap paragraf satu kalimat, lalu cek: kembar? melebar? mendukung tesis?
*Paragraf:* satu gagasan, bersambung, lengkap.
*Kalimat:* ada subjek dan predikat; hindari “… bahwa …” tanpa induk kalimat; satu kata hubung; hapus kata berlebihan.
*Ejaan:* kapital sesudah titik; koma sesudah “dengan demikian, selain itu, akan tetapi”; koma sebelum “dan” di perincian; istilah asing miring.
*Akan tetapi,* boleh membuka kalimat; *tetapi* tidak.`
};
