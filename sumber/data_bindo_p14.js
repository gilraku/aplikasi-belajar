// Bahasa Indonesia — Pertemuan 14: mengevaluasi argumen dan sumber. Tidak ada modul di LMS (hanya presensi).
const lab = require("./lab_bindo_esai.js");
const ex = (label, title, desc, headers, options, rows) => ({ type: "exercise", label, title, desc, headers, rows: rows.map(([c, a, w]) => ({ cells: [c], fields: [{ options, answer: a }], ok: "✓ " + w, wrong: "✗ Jawaban: " + a.replace(/\.$/, "") + ". " + w })) });

module.exports = {
  id: "p14", nomor: 14, judul: "Mengevaluasi Argumen dan Sumber", ujian: "UAS",
  hero: {
    badge: "Materi 14 • Bahasa Indonesia • Disusun mandiri",
    title: "Apakah Argumennya Kuat dan Sumbernya Cocok?",
    text: "Pertemuan 14 di LMS berisi pendampingan tanpa modul. Halaman ini membahas cara <strong>menilai argumen</strong> (data, penghubung, klaim), mengenali <strong>sesat pikir</strong>, mencocokkan <strong>sitasi dengan daftar pustaka</strong>, dan memahami tiga bentuk <strong>plagiat</strong>."
  },
  cheatsheet: [
    { type: "callout", tone: "warn", heading: "📌 Bukan dari modul LMS", html: "P14 di LMS hanya memuat presensi (pendampingan). Isi halaman ini disusun dari modul P11, model argumen Toulmin, panduan sesat pikir, dan Permendikbudristek Nomor 39 Tahun 2021." },
    { type: "table", label: "Interaktif 1 • Unsur Argumen", title: "Enam Unsur (Model Toulmin)", headers: ["Unsur", "Pertanyaan", "Penanda"], rows: [
      ["Klaim", "Apa yang dibela?", "perlu, sebaiknya, efektif"],
      ["Data", "Apa buktinya?", "Nama (tahun) menemukan …"],
      ["Penghubung", "Mengapa data itu mendukung klaim?", "karena, artinya"],
      ["Penguat", "Apa dasar penghubungnya?", "contoh, teori, aturan"],
      ["Pembatas", "Seberapa jauh berlakunya?", "umumnya, sebagian besar, cenderung"],
      ["Sanggahan", "Kapan tidak berlaku?", "kecuali, akan tetapi"]
    ], modes: [{ label: "Tiga yang utama", target: "none", title: "Klaim, data, penghubung", text: "Tiga unsur ini harus ada di setiap argumen. Tiga lainnya memperkuat." }] },
    { type: "table", label: "Interaktif 2 • Sesat Pikir", title: "Kenali dari Polanya", headers: ["Nama", "Pola"], rows: [
      ["Generalisasi terburu-buru", "Satu dua contoh → semua"], ["Sebab palsu", "Terjadi sesudah → disebabkan oleh"], ["Dilema palsu", "Hanya A atau B"], ["Menyerang orang", "Orangnya dinilai, bukan pendapatnya"], ["Ikut banyak orang", "Banyak yang melakukan → pasti benar"], ["Berputar-putar", "Alasan = klaim dengan kata lain"], ["Lereng licin", "Satu langkah → pasti bencana"]
    ] },
    { type: "list", label: "Interaktif 3 • Bukti", title: "Empat Pertanyaan untuk Setiap Bukti", items: ["<strong>Relevan?</strong> Tentang klaim ini, bukan tentang hal yang mirip", "<strong>Cukup?</strong> Satu contoh belum mewakili semua", "<strong>Terpercaya?</strong> Jelas penulis, penerbit, dan caranya", "<strong>Mutakhir?</strong> Cek tahun datanya"] },
    { type: "table", label: "Interaktif 4 • Sitasi", title: "Cocok Dua Arah", headers: ["Keadaan", "Tindakan"], rows: [
      ["Ada di teks, tidak ada di daftar pustaka", "Lengkapi datanya di daftar pustaka"],
      ["Ada di daftar pustaka, tidak pernah dikutip", "Kutip di teks atau hapus"],
      ["Tahun atau ejaan nama berbeda", "Buka sumbernya, samakan"],
      ["“et al.” dan “dkk.” bercampur", "Pilih satu gaya"]
    ] },
    { type: "callout", tone: "info", heading: "Tiga bentuk plagiat (Permendikbudristek 39/2021 Pasal 10 ayat (3))", html: "<ol><li>Mengambil karya orang lain <strong>tanpa menyebut sumber secara tepat</strong>.</li><li>Menulis ulang <strong>tanpa bahasa sendiri</strong>, <strong>walaupun menyebut sumber</strong>.</li><li>Memakai karya atau gagasan <strong>sendiri yang sudah diterbitkan</strong> tanpa menyebut sumbernya.</li></ol>" }
  ],
  simulator: [
    lab.sitasi,
    ex("Permainan Interaktif 1 • Sesat Pikir", "Penalaran Ini Keliru di Mana?", "Pilih nama sesat pikirnya, atau “Penalaran wajar”.", ["Pernyataan", "Penilaian"], ["Generalisasi terburu-buru", "Sebab palsu", "Dilema palsu", "Menyerang orang", "Ikut banyak orang", "Berputar-putar", "Penalaran wajar"], [
      ["Seorang mahasiswa berhasil tanpa membaca buku, jadi membaca buku tidak diperlukan.", "Generalisasi terburu-buru", "Satu orang tidak mewakili semua mahasiswa."],
      ["Aplikasi ini dipakai jutaan orang, jadi keamanannya terjamin.", "Ikut banyak orang", "Jumlah pengguna bukan bukti keamanan."],
      ["Listrik padam sesudah aplikasi baru dipasang, jadi aplikasi itu penyebabnya.", "Sebab palsu", "Urutan waktu belum berarti hubungan sebab-akibat."],
      ["Literasi digital penting karena merupakan hal yang sangat diperlukan.", "Berputar-putar", "“Diperlukan” hanya mengulang “penting”."],
      ["Kampus harus melarang ponsel atau menerima nilai yang buruk.", "Dilema palsu", "Ada pilihan lain, misalnya aturan pemakaian di kelas."],
      ["Usulan itu lemah karena pengusulnya masih semester satu.", "Menyerang orang", "Nilai usulannya, bukan semesternya."],
      ["Kata sandi yang dipakai ulang berisiko karena satu kebocoran membuka akses ke akun lain.", "Penalaran wajar", "Alasannya menjelaskan mengapa klaimnya benar."]
    ]),
    ex("Permainan Interaktif 2 • Perlu Sitasi?", "Beri Sitasi atau Tidak?", "Anggap semua kalimat ini ada di esaimu.", ["Kalimat", "Keputusan"], ["Perlu sitasi", "Tidak perlu"], [
      ["Sebanyak [angka] persen mahasiswa memakai kata sandi yang sama.", "Perlu sitasi", "Angka harus bisa dilacak."],
      ["Jakarta terletak di Pulau Jawa.", "Tidak perlu", "Pengetahuan umum."],
      ["Budaya membentuk ukuran kepantasan seseorang (hasil parafrase dari Halik).", "Perlu sitasi", "Gagasannya tetap milik Halik walaupun kalimatnya baru."],
      ["Berdasarkan kedua alasan tersebut, verifikasi dua langkah layak diwajibkan.", "Tidak perlu", "Simpulan penulis sendiri."],
      ["Manusia tidak mungkin tidak berkomunikasi.", "Perlu sitasi", "Gagasan yang dikenal berasal dari Watzlawick dkk. (1967)."]
    ]),
    ex("Permainan Interaktif 3 • Plagiat atau Bukan?", "Nilai Cara Memakai Sumbernya", "Gunakan tiga bentuk plagiat dari Permendikbudristek 39/2021.", ["Keadaan", "Penilaian"], ["Plagiat", "Bukan plagiat"], [
      ["Satu paragraf artikel disalin, sumbernya ditulis di akhir, tanpa tanda petik.", "Plagiat", "Bentuk kedua: tanpa bahasa sendiri walaupun menyebut sumber."],
      ["Satu kalimat disalin persis, diapit tanda petik, dan diberi (Halik, 2015: 85).", "Bukan plagiat", "Kutipan langsung yang ditandai dengan benar."],
      ["Gagasan sumber ditulis dengan susunan sendiri, tanpa menyebut siapa pun.", "Plagiat", "Bentuk pertama: sumber tidak disebut."],
      ["Gagasan sumber ditulis dengan susunan sendiri dan diberi sitasi.", "Bukan plagiat", "Parafrase yang benar."],
      ["Artikel sendiri yang sudah terbit dipakai lagi tanpa disebutkan.", "Plagiat", "Bentuk ketiga: karya sendiri yang telah diterbitkan."]
    ])
  ],
  flashcards: [
    { tag: "P14", q: "Evaluasi vs revisi?", a: "Evaluasi menilai dan memberi alasan. Revisi mengubah tulisannya." },
    { tag: "P14", q: "Tiga unsur utama argumen (Toulmin)?", a: "Klaim, data, dan penghubung (warrant)." },
    { tag: "P14", q: "Apa tugas penghubung (warrant)?", a: "Menjelaskan mengapa data mendukung klaim." },
    { tag: "P14", q: "Empat pertanyaan untuk bukti?", a: "Relevan? Cukup? Terpercaya? Mutakhir?" },
    { tag: "P14", q: "Apa itu sesat pikir?", a: "Penalaran yang terlihat meyakinkan, tetapi simpulannya tidak didukung alasannya." },
    { tag: "P14", q: "Generalisasi terburu-buru?", a: "Menyimpulkan tentang semua dari sedikit contoh." },
    { tag: "P14", q: "Sebab palsu?", a: "Menganggap yang terjadi lebih dulu pasti penyebabnya." },
    { tag: "P14", q: "Aturan cocok dua arah?", a: "Setiap sitasi ada di daftar pustaka, dan setiap entri daftar pustaka dikutip di teks." },
    { tag: "P14", q: "Menyalin dengan sitasi tetapi tanpa bahasa sendiri?", a: "Tetap plagiat (Permendikbudristek 39/2021 Pasal 10 ayat (3) huruf b), kecuali ditulis sebagai kutipan langsung." }
  ],
  quiz: [
    { q: "Unsur argumen yang menjelaskan mengapa data mendukung klaim disebut…", opts: ["pembatas", "penghubung (warrant)", "sanggahan", "daftar pustaka"], ans: 1, exp: "Tanpa penghubung, pembaca bertanya “lalu kenapa?”." },
    { q: "“Dua teman saya gagal kuliah daring, jadi kuliah daring tidak efektif.” Sesat pikir ini disebut…", opts: ["dilema palsu", "generalisasi terburu-buru", "menyerang orang", "ikut banyak orang"], ans: 1, exp: "Dua contoh dipakai untuk menyimpulkan semuanya." },
    { q: "“Media sosial penting karena sangat dibutuhkan.” Kelemahannya adalah…", opts: ["sitasinya salah", "alasannya hanya mengulang klaim", "terlalu banyak data", "kata hubungnya dobel"], ans: 1, exp: "Penalaran berputar-putar. Jawab “mengapa dibutuhkan?”." },
    { q: "Kata pembatas yang membuat klaim lebih mudah dipertanggungjawabkan adalah…", opts: ["selalu", "pasti", "umumnya", "tidak pernah"], ans: 2, exp: "“Selalu” dan “pasti” runtuh oleh satu contoh yang berlawanan." },
    { q: "Di teks tertulis (Khatimah, 2019), di daftar pustaka Khatimah, H. (2018). Tindakan yang tepat adalah…", opts: ["membiarkannya karena namanya sama", "membuka sumbernya lalu menyamakan tahunnya", "menghapus tahun di teks", "menambah entri 2019 tanpa mengecek"], ans: 1, exp: "Nama dan tahun harus sama persis." },
    { q: "Sumber yang dibaca tetapi tidak dikutip di teks sebaiknya…", opts: ["tetap ditulis di daftar pustaka", "tidak dimasukkan ke daftar pustaka", "ditulis di judul", "ditulis di pernyataan orisinalitas"], ans: 1, exp: "Daftar pustaka hanya memuat sumber yang dikutip." },
    { q: "Menurut Permendikbudristek 39/2021, menulis ulang karya orang lain tanpa bahasa sendiri tetapi menyebut sumbernya…", opts: ["bukan plagiat karena sumbernya ada", "termasuk plagiat", "hanya kesalahan ejaan", "diperbolehkan untuk tugas kuliah"], ans: 1, exp: "Pasal 10 ayat (3) huruf b: “… walaupun menyebut sumber”." },
    { q: "Pernyataan yang TIDAK memerlukan sitasi adalah…", opts: ["hasil survei", "definisi menurut ahli", "simpulan yang ditarik penulis sendiri", "gagasan sumber yang sudah diparafrase"], ans: 2, exp: "Tiga lainnya berasal dari orang lain." },
    { q: "Skor kemiripan dari aplikasi pemeriksa sebaiknya dipahami sebagai…", opts: ["bukti pasti adanya plagiat", "petunjuk bagian yang perlu dilihat lagi", "nilai akhir esai", "jumlah kesalahan ejaan"], ans: 1, exp: "Daftar pustaka dan kutipan langsung ikut terhitung mirip." },
    { q: "Bukti “jumlah pengguna internet meningkat” tidak cocok untuk klaim “pengguna saling memahami budaya” karena…", opts: ["datanya tidak relevan dengan klaimnya", "datanya terlalu baru", "klaimnya berupa pertanyaan", "tidak memakai footnote"], ans: 0, exp: "Banyaknya pengguna tidak menunjukkan pemahaman budaya." }
  ],
  ringkasan: `*BAHASA INDONESIA — PERTEMUAN 14*
🔍 *Mengevaluasi Argumen dan Sumber*
_Disusun mandiri; LMS berisi pendampingan tanpa modul._

*Argumen:* klaim + data + penghubung; diperkuat pembatas dan sanggahan.
*Bukti:* relevan, cukup, terpercaya, mutakhir.
*Sesat pikir:* generalisasi terburu-buru, sebab palsu, dilema palsu, menyerang orang, ikut banyak orang, berputar-putar, lereng licin.
*Sitasi:* cocok dua arah (teks ↔ daftar pustaka), nama dan tahun sama persis.
*Plagiat (Permendikbudristek 39/2021 Ps. 10 ayat 3):* tanpa sumber; tanpa bahasa sendiri walaupun ada sumber; karya sendiri yang sudah terbit tanpa disebut.`
};
