// Bahasa Indonesia P7: Pemeriksa Tugas 1 (blok "lab-periksa").
// Aturan diambil dari catatan koreksi dosen untuk Tugas 1 (teks argumentasi). Nomor "no" = nomor catatan.
// Pemeriksa hanya MENANDAI bagian yang perlu dicek; tidak menulis atau melengkapi teks.
// Logika pemeriksaannya ada di web/src/scripts/labs.js (LAB_PERIKSA); di sini hanya daftar kata dan pesannya.
module.exports = {
  type: "lab-periksa", label: "Simulator • Pemeriksa Tugas 1", title: "Tempel Tulisanmu, Lihat Bagian yang Perlu Dicek",
  desc: "Tempel teks argumentasimu (boleh per paragraf). Pemeriksa menandai pelanggaran yang bisa dikenali otomatis dari catatan koreksi dosen. Teks hanya diperiksa di perangkat ini: tidak dikirim ke mana pun dan tidak disimpan. Pemeriksa ini tidak menggantikan membaca ulang: kalimat efektif, kebenaran isi, dan format dokumen tetap perlu dicek sendiri.",
  minKata: 350,
  // no. 3: kata ganti orang
  kataGanti: ["saya", "aku", "kami", "kita", "mereka", "kamu", "anda", "engkau", "kalian", "dia", "beliau", "gue", "gua", "lo", "lu"],
  // no. 4: kata kerja dasar yang sering muncul setelah kata ganti ("kita buat" → "dibuat")
  kerjaDasar: ["buat", "lakukan", "gunakan", "pakai", "ambil", "lihat", "kerjakan", "terapkan", "perhatikan", "simpan", "kirim", "baca", "tulis", "pilih", "ketahui", "rasakan", "butuhkan", "perlukan", "harapkan", "jaga", "cari", "temukan", "dapatkan", "hadapi", "sadari", "akses", "unduh", "unggah", "olah", "catat", "pelajari", "kembangkan", "coba", "ubah", "bangun", "siapkan", "manfaatkan", "jalankan", "pertimbangkan", "lindungi"],
  // no. 8: kata hubung intrakalimat yang tidak boleh membuka kalimat, beserta saran
  awalKalimat: {
    sehingga: "Gabungkan dengan kalimat sebelumnya (… sehingga …), atau ganti dengan “Akibatnya,” / “Oleh karena itu,”.",
    sedangkan: "Gabungkan dengan kalimat sebelumnya (…, sedangkan …), atau ganti dengan “Sementara itu,”.",
    dan: "Gabungkan dengan kalimat sebelumnya, atau ganti dengan “Selain itu,” jika berada di tengah paragraf.",
    yang: "Susun ulang supaya kalimat diawali subjek. Contoh: “Yang menjadi masalah adalah biaya.” → “Masalah utamanya adalah biaya.”",
    maka: "Ganti dengan “Oleh karena itu,” atau gabungkan dengan kalimat sebelumnya.",
    tetapi: "Ganti dengan “Akan tetapi,” atau “Namun,”, atau gabungkan: “…, tetapi …”.",
    tapi: "“Tapi” juga tidak baku. Ganti dengan “Akan tetapi,” atau “Namun,”, atau gabungkan: “…, tetapi …”.",
    bahwa: "Hapus “bahwa” dan mulai dari subjeknya, atau beri induk kalimat: “Perlu disadari bahwa …”."
  },
  // no. 13: konjungsi antarkalimat yang tidak boleh membuka paragraf
  awalParagraf: ["namun", "oleh karena itu", "dengan demikian", "jadi", "selain itu", "akan tetapi", "oleh sebab itu", "meskipun demikian", "di samping itu"],
  // no. 19: kata hubung di tengah kalimat yang tidak didahului koma
  tanpaKoma: ["karena", "dengan", "meskipun", "walaupun", "jika", "kalau", "apabila", "agar", "supaya", "untuk", "sehingga", "maka"],
  // no. 6 dan 14: bentuk tidak baku → baku (dicek per kata, tanpa membedakan huruf besar/kecil)
  tidakBaku: {
    merubah: "mengubah", dirubah: "diubah", analisa: "analisis", menganalisa: "menganalisis", dianalisa: "dianalisis",
    sistim: "sistem", praktek: "praktik", resiko: "risiko", jaman: "zaman", ijin: "izin", nasehat: "nasihat",
    obyek: "objek", subyek: "subjek", tehnik: "teknik", kwalitas: "kualitas", frekwensi: "frekuensi",
    aktifitas: "aktivitas", efektifitas: "efektivitas", kreatifitas: "kreativitas", produktifitas: "produktivitas", sensitifitas: "sensitivitas",
    standarisasi: "standardisasi", silahkan: "silakan", sekedar: "sekadar", meminimalisir: "meminimalkan", memaksimalisir: "memaksimalkan",
    apapun: "apa pun", siapapun: "siapa pun", manapun: "mana pun", kapanpun: "kapan pun",
    dimana: "di mana", disini: "di sini", disana: "di sana", disitu: "di situ", diantara: "di antara", diantaranya: "di antaranya",
    kedepan: "ke depan", kesana: "ke sana", kesini: "ke sini", kebelakang: "ke belakang",
    gak: "tidak", nggak: "tidak", ngga: "tidak", ga: "tidak", enggak: "tidak", bikin: "membuat", udah: "sudah", aja: "saja",
    kayak: "seperti", gimana: "bagaimana", banget: "sangat", tapi: "tetapi", karna: "karena", emang: "memang", gitu: "begitu", gini: "begini",
    pake: "pakai", lagian: "lagi pula", makanya: "oleh karena itu", trus: "lalu",
    yg: "yang", dgn: "dengan", krn: "karena", tdk: "tidak", utk: "untuk", dlm: "dalam", sdh: "sudah", blm: "belum", jg: "juga", tsb: "tersebut"
  },
  // no. 14: kata asing yang punya padanan; kalau tetap dipakai, cetak miring
  asing: {
    online: "daring", offline: "luring", update: "pembaruan / memperbarui", upload: "unggah", download: "unduh", email: "surel / pos-el",
    website: "situs web", smartphone: "ponsel pintar", gadget: "gawai", error: "galat / kesalahan", software: "perangkat lunak", hardware: "perangkat keras",
    user: "pengguna", password: "kata sandi", login: "masuk", feedback: "umpan balik", meeting: "rapat", deadline: "tenggat",
    skill: "keterampilan", review: "ulasan / tinjauan", trend: "tren"
  },
  // no. 16: kata tempat/arah yang ditulis terpisah dari "di"
  diTempat: ["sini", "sana", "situ", "mana", "dalam", "luar", "atas", "bawah", "antara", "samping", "depan", "belakang", "sekitar", "tengah", "rumah", "kampus", "sekolah", "kelas", "kota", "desa", "era", "masa", "ponsel", "internet", "media", "indonesia", "lingkungan", "tempat", "bidang", "dunia"],
  // no. 11: kata tugas yang ditulis kecil di judul (kecuali di awal judul)
  kataTugas: ["di", "ke", "dari", "dan", "yang", "untuk", "pada", "bagi", "dengan", "atau", "dalam", "terhadap", "tentang", "oleh", "sebagai", "antara", "kepada", "daripada", "serta", "tetapi", "karena", "agar", "sejak", "hingga"],
  // Hal yang tidak bisa dicek otomatis
  manual: [
    { no: 1, t: "Dikirim sebagai berkas PDF (bukan .docx)" },
    { no: 2, t: "Ada pernyataan keaslian/orisinalitas karya" },
    { no: 10, t: "Judul memakai satu jenis dan bentuk huruf yang sama" },
    { no: 12, t: "Isi dari pemikiran sendiri, tidak mengambil penjelasan dari sumber pustaka" },
    { no: 21, t: "Tidak diketik dari HP (pakai komputer/laptop, atau tulis tangan di kertas bergaris lalu jadikan PDF)" },
    { no: 22, t: "Rata kanan-kiri, dan baris pertama tiap paragraf menjorok 1 tab / 1 cm" },
    { no: 6, t: "Sudah dibaca ulang: setiap kalimat efektif (ada subjek-predikat, tidak mubazir, logis)" },
    { no: 7, t: "Huruf kapital, huruf miring, dan tanda baca sudah dicek sendiri" }
  ],
  // Teks latihan yang SENGAJA penuh kesalahan, untuk mencoba pemeriksa (bukan contoh tulisan)
  contoh: "Pentingnya Keamanan Data Bagi Mahasiswa.\nMenurut saya keamanan data itu penting banget. Sehingga kita harus menjaganya.\nSelain itu, banyak mahasiswa yg menyimpan kata sandi diponsel. Data yang kita buat juga jarang di cadangkan, karena dianggap merepotkan. Hal ini tidak hanya merugikan diri sendiri, juga orang lain.\n1. Gunakan password yang kuat\n2. Perbarui aplikasi secara berkala\n3 mahasiswa di kelas pernah kehilangan akun. Tapi mereka baru sadar setelah akunnya dipakai orang lain. Baik dosen atau mahasiswa perlu memahami risiko ini. Akun SSO kampus juga perlu dijaga."
};
