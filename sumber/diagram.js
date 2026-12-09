// Section "Diagram & Pemodelan": pelajaran mandiri di luar jadwal pertemuan kuliah.
// Tiap pelajaran = penjelasan notasi + tabel simbol + lab "susun lalu cek" (blok dg-lab) + kekeliruan umum + kuis.
// Flowchart dan ERD dipakai di matkul semester ini (ALP P1, Basis Data P2–P3).
// DFD dan UML (use case, activity, class) belum ada di modul semester ini; ditulis sebagai bekal semester berikutnya.
const A = (title, html, label) => ({ type: 'article', label, title, html });
const tbl = (title, headers, rows, label) => ({ type: 'table', label: label || 'Ringkasan', title, headers, rows });
const salah = html => ({ type: 'callout', tone: 'rose', heading: 'Kekeliruan yang sering terjadi', html });
const info = (heading, html) => ({ type: 'callout', tone: 'sky', heading, html });
const lab = (o) => Object.assign({ type: 'dg-lab', label: 'Lab diagram', title: 'Susun lalu cek', desc: 'Pilih jawaban untuk setiap baris. Gambar di samping ikut tergambar dari pilihanmu. Tekan Cek untuk melihat mana yang tepat beserta alasannya.' }, o);
const L = (nomor, id, bab, judul, ket, materi, quiz) => ({ id, nomor, bab, judul, ket, ujian: 'Latihan', materi, cheatsheet: [], simulator: [], flashcards: [], quiz });
const BUKAN_MODUL = info('Belum ada di modul semester ini', '<p>Topik ini tidak ada di modul semester 1. Biasanya diajarkan di mata kuliah analisis dan perancangan sistem. Notasinya di sini mengikuti bentuk yang paling umum dipakai buku teks. Kalau nanti dosen memakai variasi lain, ikuti versi dosen.</p>');

// ---------- Simbol (gambar kecil 96 × 48 untuk tabel simbol) ----------
const SK = 'stroke="#17202a" stroke-width="2"';
const sym = body => `<svg viewBox="0 0 96 48" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
const st = (x, y, t, ex) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#17202a"${ex || ''}>${t}</text>`;
const arrowHead = (x, y) => `<path d="M${x - 8} ${y - 5}L${x} ${y}L${x - 8} ${y + 5}" fill="none" ${SK}/>`;
const S = {
  term: sym(`<rect x="10" y="10" width="76" height="28" rx="14" fill="#fff" ${SK}/>` + st(48, 24, 'Mulai')),
  io: sym(`<path d="M22 10H88L74 38H8Z" fill="#fff" ${SK}/>` + st(48, 24, 'Baca n')),
  proses: sym(`<rect x="10" y="10" width="76" height="28" fill="#fff" ${SK}/>` + st(48, 24, 'x ← x + 1')),
  keputusan: sym(`<path d="M48 4L90 24L48 44L6 24Z" fill="#fff" ${SK}/>` + st(48, 24, 'x > 0?')),
  garis: sym(`<line x1="8" y1="24" x2="86" y2="24" ${SK}/>` + arrowHead(88, 24)),
  konektor: sym(`<circle cx="48" cy="24" r="14" fill="#fff" ${SK}/>` + st(48, 24, 'A')),
  subproses: sym(`<rect x="10" y="10" width="76" height="28" fill="#fff" ${SK}/><line x1="18" y1="10" x2="18" y2="38" ${SK}/><line x1="78" y1="10" x2="78" y2="38" ${SK}/>` + st(48, 24, 'cetak()')),
  entitas: sym(`<rect x="8" y="10" width="80" height="28" fill="#fff" ${SK}/>` + st(48, 24, 'Mahasiswa')),
  atribut: sym(`<ellipse cx="48" cy="24" rx="40" ry="15" fill="#fff" ${SK}/>` + st(48, 24, 'nama')),
  kunci: sym(`<ellipse cx="48" cy="24" rx="40" ry="15" fill="#fff" ${SK}/>` + st(48, 24, 'nim', ' text-decoration="underline"')),
  relasi: sym(`<polygon points="48,6 88,24 48,42 8,24" fill="#fff" ${SK}/>` + st(48, 24, 'ambil')),
  dfdEntitas: sym(`<rect x="8" y="10" width="80" height="28" fill="#fff" ${SK}/>` + st(48, 24, 'Mahasiswa')),
  dfdProses: sym(`<circle cx="48" cy="24" r="22" fill="#fff" ${SK}/><text x="48" y="19" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="700" fill="#17202a">1.0</text><text x="48" y="30" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="700" fill="#17202a">Isi KRS</text>`),
  dfdProsesGS: sym(`<rect x="18" y="4" width="60" height="40" rx="8" fill="#fff" ${SK}/><line x1="18" y1="16" x2="78" y2="16" ${SK}/>` + st(48, 10, '1.0') + st(48, 30, 'Isi KRS')),
  dfdStore: sym(`<path d="M86 12H10V36H86" fill="none" ${SK}/><line x1="26" y1="12" x2="26" y2="36" ${SK}/>` + st(18, 24, 'D1') + st(56, 24, 'Data KRS')),
  dfdStoreGS: sym(`<path d="M86 12H10V36H86" fill="none" ${SK}/><line x1="26" y1="12" x2="26" y2="36" ${SK}/>` + st(18, 24, 'D1') + st(56, 24, 'KRS')),
  dfdFlow: sym(`<line x1="8" y1="30" x2="86" y2="30" ${SK}/>` + arrowHead(88, 30) + st(48, 16, 'data KRS', ' font-style="italic" font-weight="400"')),
  aktor: sym(`<circle cx="48" cy="9" r="6" fill="none" ${SK}/><path d="M48 15v14M38 21h20M48 29l-8 11M48 29l8 11" fill="none" ${SK}/>`),
  usecase: sym(`<ellipse cx="48" cy="24" rx="42" ry="16" fill="#fff" ${SK}/>` + st(48, 24, 'Pinjam buku')),
  batas: sym(`<rect x="8" y="4" width="80" height="40" rx="4" fill="#fff" ${SK}/>` + st(48, 14, 'Sistem')),
  asosiasi: sym(`<line x1="8" y1="24" x2="88" y2="24" ${SK}/>`),
  include: sym(`<line x1="8" y1="30" x2="86" y2="30" ${SK} stroke-dasharray="5 4"/>` + arrowHead(88, 30) + st(48, 16, '«include»', ' font-weight="400"')),
  generalisasi: sym(`<line x1="8" y1="24" x2="74" y2="24" ${SK}/><path d="M74 14L90 24L74 34Z" fill="#fff" ${SK}/>`),
  mulai: sym(`<circle cx="48" cy="24" r="10" fill="#17202a"/>`),
  akhir: sym(`<circle cx="48" cy="24" r="13" fill="#fff" ${SK}/><circle cx="48" cy="24" r="8" fill="#17202a"/>`),
  aksi: sym(`<rect x="8" y="10" width="80" height="28" rx="12" fill="#fff" ${SK}/>` + st(48, 24, 'Isi formulir')),
  cabang: sym(`<path d="M48 8L70 24L48 40L26 24Z" fill="#fff" ${SK}/>`),
  fork: sym(`<line x1="48" y1="2" x2="48" y2="18" ${SK}/><rect x="14" y="19" width="68" height="6" fill="#17202a"/><line x1="28" y1="26" x2="28" y2="44" ${SK}/><line x1="68" y1="26" x2="68" y2="44" ${SK}/>`),
  lajur: sym(`<rect x="6" y="4" width="42" height="40" fill="#fff" ${SK}/><rect x="48" y="4" width="42" height="40" fill="#fff" ${SK}/>` + st(27, 12, 'User') + st(69, 12, 'Sistem')),
  kelas: sym(`<rect x="20" y="2" width="56" height="44" fill="#fff" ${SK}/><line x1="20" y1="15" x2="76" y2="15" ${SK}/><line x1="20" y1="31" x2="76" y2="31" ${SK}/>` + st(48, 9, 'Buku') + st(48, 23, '- judul') + st(48, 39, '+ pinjam()')),
  agregasi: sym(`<line x1="24" y1="24" x2="88" y2="24" ${SK}/><path d="M8 24L16 18L24 24L16 30Z" fill="#fff" ${SK}/>`),
  komposisi: sym(`<line x1="24" y1="24" x2="88" y2="24" ${SK}/><path d="M8 24L16 18L24 24L16 30Z" fill="#17202a" ${SK}/>`),
  dependensi: sym(`<line x1="8" y1="24" x2="86" y2="24" ${SK} stroke-dasharray="5 4"/>` + arrowHead(88, 24))
};
const row = (svg, name, shape, ...cells) => ({ svg, name, shape, cells });
const symbols = (title, groups, desc) => ({ type: 'symbols', label: 'Tabel simbol', title, desc, groups });

const DG = {
  id: 'diagram-pemodelan', nama: 'Diagram & Pemodelan', jalur: true,
  ket: 'Pelajaran mandiri di luar jadwal kuliah: flowchart, ERD, DFD, dan UML. Setiap pelajaran punya lab "susun lalu cek": pilih simbol atau peran untuk tiap bagian, lihat diagramnya tergambar, lalu cek mana yang keliru dan alasannya.',
  meetings: [
    // ======================= ALGORITMA =======================
    L(0, 'flowchart', 'Algoritma', 'Flowchart dan Pseudocode', 'Simbol flowchart, percabangan, perulangan, dan pseudocode', [
      A('Dua cara menulis algoritma sebelum ngoding', `<p><b>Flowchart</b> (diagram alir) menggambar langkah algoritma sebagai simbol yang dihubungkan panah. <b>Pseudocode</b> menulis langkah yang sama sebagai teks yang mirip kode, tetapi tidak terikat aturan bahasa pemrograman mana pun. Keduanya dipakai untuk merancang <b>sebelum</b> mengetik kode, supaya logikanya benar dulu.</p>
<ul><li><b>Kapan memakai flowchart:</b> saat alurnya bercabang atau berulang dan perlu dilihat sekilas, misalnya untuk dijelaskan ke orang lain atau dikumpulkan sebagai tugas.</li>
<li><b>Kapan memakai pseudocode:</b> saat algoritmanya panjang. Teks lebih cepat ditulis dan diubah daripada gambar, dan baris pseudocode hampir selalu punya pasangan satu baris kode.</li></ul>
<p>Pengenalan flowchart, contoh kelulusan, dan empat cara menulis algoritma ada di <a href="#/c/algoritma-pemrograman/m/p1">Algoritma P1</a>. Pelajaran ini melanjutkan ke aturan menggambar yang sering membuat nilai tugas berkurang: simbol yang tertukar, cabang yang tidak berlabel, dan perulangan yang tidak kembali ke kondisi.</p>`, 'Pengertian'),
      symbols('Simbol flowchart', [{ headers: ['Simbol', 'Nama', 'Dipakai untuk', 'Contoh isi'], rows: [
        row(S.term, 'Terminal', 'Persegi panjang bersudut bulat', 'Awal dan akhir algoritma. Satu Mulai, minimal satu Selesai.', 'Mulai, Selesai'),
        row(S.io, 'Input / Output', 'Jajar genjang', 'Membaca data dari pengguna atau menampilkan hasil.', 'Baca n, Tulis jumlah'),
        row(S.proses, 'Proses', 'Persegi panjang', 'Perhitungan atau mengisi variabel.', 'jumlah ← jumlah + i'),
        row(S.keputusan, 'Keputusan', 'Belah ketupat', 'Pertanyaan ya/tidak. Wajib punya dua panah keluar berlabel Ya dan Tidak.', 'i ≤ n?'),
        row(S.garis, 'Garis alir', 'Panah', 'Urutan langkah. Arahnya dari atas ke bawah atau kiri ke kanan.', ''),
        row(S.konektor, 'Konektor', 'Lingkaran kecil', 'Menyambung garis yang terputus, misalnya ke halaman lain.', 'A'),
        row(S.subproses, 'Proses terdefinisi', 'Persegi panjang bergaris dobel di sisi', 'Memanggil fungsi atau prosedur yang digambar terpisah.', 'hitungRata()')
      ] }], 'Tujuh simbol yang paling sering dipakai.'),
      A('Percabangan dan perulangan di flowchart', `<p><b>Percabangan</b> digambar dengan belah ketupat. Dari belah ketupat keluar dua panah, masing-masing diberi label <b>Ya</b> dan <b>Tidak</b>. Kedua jalur nantinya bertemu lagi sebelum langkah berikutnya atau sebelum Selesai.</p>
<p><b>Perulangan</b> tidak punya simbol khusus. Ia terbentuk dari belah ketupat ditambah panah yang <b>kembali ke atas</b>, ke kondisi itu lagi. Selama kondisinya Ya, badan perulangan dikerjakan, lalu panah membawa alur kembali ke kondisi. Saat kondisinya Tidak, alur keluar dari perulangan. Bentuk ini sama dengan <code>while</code> di C++.</p>
<p>Pseudocode untuk algoritma di lab di bawah ditulis dengan gaya yang dipakai di Algoritma P1, yaitu PROGRAM, DEKLARASI, lalu ALGORITMA.</p>`, 'Cabang dan ulang'),
      { type: 'code', lang: 'pseudo', label: 'Pseudocode', title: 'Menjumlah 1 sampai n', file: 'jumlah_sampai_n.txt', code: `PROGRAM JumlahSampaiN
DEKLARASI
  n, i, jumlah : integer
ALGORITMA
  BACA(n)
  jumlah ← 0
  i ← 1
  WHILE i ≤ n DO
    jumlah ← jumlah + i
    i ← i + 1
  ENDWHILE
  TULIS(jumlah)
SELESAI`, note: 'Tanda ← berarti "diisi dengan". Di C++ ditulis =, sedangkan = di pseudocode biasanya berarti membandingkan, sama seperti == di C++.' },
      lab({ kind: 'flowchart', task: 'Algoritma menjumlah 1 sampai n. Langkahnya sudah urut dan panahnya sudah ada. Pilih simbol yang tepat untuk setiap langkah.',
        opts: [{ k: 'T', t: 'Terminal' }, { k: 'IO', t: 'Input/Output' }, { k: 'P', t: 'Proses' }, { k: 'D', t: 'Keputusan' }],
        items: [
          { t: 'Mulai', a: 'T', w: 'Awal algoritma selalu terminal.' },
          { t: 'Baca n', a: 'IO', w: 'Membaca data dari pengguna adalah input, jadi jajar genjang.' },
          { t: 'jumlah ← 0, i ← 1', a: 'P', w: 'Mengisi variabel adalah proses. Beberapa pengisian boleh digabung dalam satu kotak proses.' },
          { t: 'i ≤ n ?', a: 'D', no: 6, w: 'Pertanyaan yang jawabannya ya/tidak memakai belah ketupat. Inilah kondisi perulangan.' },
          { t: 'jumlah ← jumlah + i', a: 'P', w: 'Perhitungan adalah proses.' },
          { t: 'i ← i + 1', a: 'P', loop: 3, w: 'Menaikkan penghitung adalah proses. Setelah ini panah kembali ke kondisi, dan itulah yang membuat perulangan.' },
          { t: 'Tulis jumlah', a: 'IO', skipIn: true, w: 'Menampilkan hasil adalah output, jadi jajar genjang juga, bukan kotak proses.' },
          { t: 'Selesai', a: 'T', w: 'Akhir algoritma juga terminal.' }
        ],
        afterTitle: 'Coba telusuri',
        after: 'Dengan n = 3, kondisi <code>i ≤ n</code> dicek 4 kali: tiga kali Ya (i = 1, 2, 3) dan sekali Tidak (i = 4). Badan perulangan dikerjakan 3 kali, dan yang ditulis adalah 6. Cara menghitung putaran seperti ini dibahas di <a href="#/c/struktur-data-algoritma/m/perulangan">Perulangan</a>.' }),
      tbl('Satu langkah, tiga bentuk', ['Flowchart', 'Pseudocode', 'C++'], [
        ['Terminal "Mulai"', '<code>PROGRAM Nama</code>', '<code>int main() {</code>'],
        ['Jajar genjang "Baca n"', '<code>BACA(n)</code>', '<code>cin &gt;&gt; n;</code>'],
        ['Kotak "jumlah ← 0"', '<code>jumlah ← 0</code>', '<code>jumlah = 0;</code>'],
        ['Belah ketupat "nilai ≥ 60?" + dua cabang', '<code>IF nilai ≥ 60 THEN … ELSE … ENDIF</code>', '<code>if (nilai &gt;= 60) { … } else { … }</code>'],
        ['Belah ketupat + panah kembali ke atas', '<code>WHILE i ≤ n DO … ENDWHILE</code>', '<code>while (i &lt;= n) { … }</code>'],
        ['Jajar genjang "Tulis jumlah"', '<code>TULIS(jumlah)</code>', '<code>cout &lt;&lt; jumlah;</code>'],
        ['Terminal "Selesai"', '<code>SELESAI</code>', '<code>return 0; }</code>']
      ], 'Terjemahan'),
      salah(`<ul><li><b>Output digambar sebagai kotak proses.</b> "Tulis hasil" dan "Tampilkan nilai" adalah output, jadi jajar genjang. Kotak proses hanya untuk perhitungan dan pengisian variabel.</li>
<li><b>Cabang keputusan tanpa label.</b> Dua panah yang keluar dari belah ketupat harus ditulisi Ya dan Tidak. Tanpa label, pembaca tidak tahu jalur mana yang diambil.</li>
<li><b>Belah ketupat dengan satu panah keluar.</b> Keputusan selalu punya dua jalan. Kalau hanya satu, itu bukan keputusan.</li>
<li><b>Panah perulangan kembali ke tempat yang salah.</b> Panah harus kembali ke <b>kondisi</b>, bukan ke langkah pengisian awal. Kalau kembali ke <code>i ← 1</code>, nilai i direset terus dan perulangannya tidak pernah berhenti.</li>
<li><b>Menulis kode C++ lengkap di dalam simbol.</b> Isi simbol cukup langkahnya, misalnya "Baca n", bukan <code>cin &gt;&gt; n;</code>. Flowchart tidak terikat bahasa pemrograman.</li></ul>`)
    ], [
      { q: 'Simbol flowchart untuk "Tampilkan total bayar" adalah…', opts: ['Jajar genjang (input/output)', 'Persegi panjang (proses)', 'Belah ketupat (keputusan)', 'Terminal'], ans: 0, exp: 'Menampilkan hasil adalah output, sama dengan membaca input: jajar genjang.' },
      { q: 'Perulangan di flowchart dibentuk dari…', opts: ['Belah ketupat dan panah yang kembali ke kondisi', 'Simbol lingkaran khusus perulangan', 'Dua terminal', 'Kotak proses bergaris dobel'], ans: 0, exp: 'Flowchart tidak punya simbol khusus perulangan. Perulangan muncul dari keputusan ditambah panah balik.' },
      { q: 'Di pseudocode, jumlah ← jumlah + i artinya…', opts: ['jumlah diisi dengan jumlah + i', 'jumlah dibandingkan dengan jumlah + i', 'jumlah dicetak bersama i', 'i diisi dengan jumlah'], ans: 0, exp: 'Tanda ← berarti pengisian (assignment), sama dengan = di C++.' },
      { q: 'Berapa panah yang keluar dari simbol keputusan?', opts: ['Dua, berlabel Ya dan Tidak', 'Satu', 'Tiga', 'Bebas, tidak ada aturannya'], ans: 0, exp: 'Keputusan menjawab pertanyaan ya/tidak, jadi selalu ada dua jalur keluar.' },
      { q: 'Simbol untuk memanggil fungsi yang flowchart-nya digambar terpisah adalah…', opts: ['Proses terdefinisi (kotak bergaris dobel di sisi)', 'Konektor', 'Terminal', 'Jajar genjang'], ans: 0, exp: 'Proses terdefinisi (predefined process) menandai langkah yang rinciannya ada di flowchart lain.' }
    ]),

    // ======================= BASIS DATA =======================
    L(0, 'erd', 'Basis data', 'ERD: Dari Soal Cerita ke Diagram', 'Menemukan entitas, atribut, relasi, dan kardinalitas', [
      A('Membaca soal cerita', `<p><b>ERD</b> (Entity Relationship Diagram) menggambar data apa yang disimpan dan bagaimana data itu saling berhubungan. Simbol dan istilah lengkapnya ada di <a href="#/c/sif002-basis-data/m/p3">Basis Data P3</a>. Di soal ujian dan tugas, ERD biasanya harus dibuat dari <b>soal cerita</b>. Cara yang paling aman adalah memilah kata-katanya:</p>
<ul><li><b>Kata benda yang datanya dicatat</b> → <b>entitas</b> (persegi panjang). Contoh: mahasiswa, mata kuliah, buku. Tulis dalam bentuk tunggal.</li>
<li><b>Keterangan milik kata benda itu</b> → <b>atribut</b> (elips). Contoh: nama, sks. Atribut yang pasti berbeda untuk setiap baris, seperti NIM, adalah <b>atribut kunci</b> dan digaris bawah.</li>
<li><b>Kata kerja yang menghubungkan dua kata benda</b> → <b>relasi</b> (belah ketupat). Contoh: mengambil, meminjam.</li>
<li><b>Keterangan yang baru ada karena hubungannya terjadi</b> → <b>atribut relasi</b>, ditempel ke belah ketupat. Contoh: nilai baru ada ketika mahasiswa mengambil mata kuliah.</li>
<li><b>Kata benda yang tidak dicatat datanya</b>, misalnya nama tempat atau organisasi pemilik sistem → <b>tidak digambar</b>.</li></ul>`, 'Memilah kata'),
      lab({ kind: 'pos', w: 640, h: 400, keyOpt: 'K',
        task: 'Soal: "Kampus mencatat data mahasiswa (NIM, nama) dan mata kuliah (kode_mk, nama_mk, sks). Mahasiswa mengambil banyak mata kuliah, dan setiap mata kuliah diambil banyak mahasiswa. Nilai dicatat untuk setiap pengambilan." Tentukan peran setiap kata di ERD notasi Chen.',
        opts: [{ k: 'E', t: 'Entitas' }, { k: 'K', t: 'Atribut kunci' }, { k: 'A', t: 'Atribut' }, { k: 'R', t: 'Relasi' }, { k: 'X', t: 'Tidak digambar' }],
        shapes: { E: 'rect', K: 'ellipse', A: 'ellipse', R: 'diamond', X: 'none' },
        items: [
          { t: 'Mahasiswa', a: 'E', x: 120, y: 200, w: 'Kata benda yang datanya dicatat (NIM, nama), jadi entitas.' },
          { t: 'mengambil', a: 'R', x: 320, y: 200, w: 'Kata kerja yang menghubungkan mahasiswa dengan mata kuliah, jadi relasi.' },
          { t: 'Mata kuliah', a: 'E', x: 520, y: 200, w: 'Kata benda yang punya data sendiri (kode, nama, sks), jadi entitas.' },
          { t: 'NIM', a: 'K', x: 72, y: 82, w: 'NIM berbeda untuk setiap mahasiswa, jadi atribut kunci (digaris bawah).' },
          { t: 'nama', a: 'A', x: 200, y: 82, w: 'Keterangan milik mahasiswa yang bisa kembar, jadi atribut biasa.' },
          { t: 'kode_mk', a: 'K', x: 440, y: 82, w: 'Kode mata kuliah unik, jadi atribut kunci entitas mata kuliah.' },
          { t: 'nama_mk', a: 'A', x: 568, y: 82, w: 'Keterangan milik mata kuliah, atribut biasa.' },
          { t: 'sks', a: 'A', x: 520, y: 322, w: 'Keterangan milik mata kuliah, atribut biasa.' },
          { t: 'nilai', a: 'A', x: 320, y: 322, w: 'Nilai baru ada ketika mahasiswa mengambil mata kuliah. Ia bukan milik mahasiswa saja atau mata kuliah saja, jadi ditempel ke relasi mengambil.' },
          { t: 'Kampus', a: 'X', w: 'Kampus hanya pemilik sistem. Tidak ada data kampus yang dicatat di soal, jadi tidak digambar.' }
        ],
        edges: [[0, 1], [1, 2], [0, 3], [0, 4], [2, 5], [2, 6], [2, 7], [1, 8]],
        labels: [{ t: 'M', x: 210, y: 190 }, { t: 'N', x: 430, y: 190 }],
        afterTitle: 'Kardinalitas dan tabelnya',
        after: 'Satu mahasiswa mengambil banyak mata kuliah, dan satu mata kuliah diambil banyak mahasiswa, jadi kardinalitasnya <b>M:N</b>. Saat diubah menjadi tabel, relasi M:N menjadi tabel sendiri berisi kunci kedua entitas ditambah atribut relasinya: <code>krs(nim, kode_mk, nilai)</code>. Hasil akhirnya tiga tabel: mahasiswa, mata_kuliah, dan krs.' }),
      A('Menentukan kardinalitas', `<p><b>Kardinalitas</b> menjawab: satu data di entitas A boleh terhubung dengan berapa data di entitas B? Tanyakan dua arah, lalu gabungkan.</p>
<ol><li>Satu mahasiswa mengambil berapa mata kuliah? <b>Banyak.</b></li>
<li>Satu mata kuliah diambil berapa mahasiswa? <b>Banyak.</b></li>
<li>Banyak dan banyak → <b>M:N</b>.</li></ol>
<p>Contoh lain: satu dosen menjadi wali banyak mahasiswa, tetapi satu mahasiswa hanya punya satu dosen wali → <b>1:N</b>. Satu mahasiswa punya satu kartu mahasiswa, dan satu kartu milik satu mahasiswa → <b>1:1</b>.</p>
<p>Kardinalitas menentukan bentuk tabelnya. Pada 1:N, kunci sisi "1" ditaruh sebagai kunci tamu di tabel sisi "N", misalnya <code>id_dosen</code> di tabel mahasiswa. Pada M:N, dibuat tabel penghubung. Pada 1:1, kunci tamu boleh di salah satu sisi.</p>`, 'Kardinalitas'),
      tbl('Chen vs Crow\'s Foot', ['Bagian', 'Notasi Chen (modul)', 'Notasi Crow\'s Foot (slide)'], [
        ['Entitas', 'Persegi panjang berisi nama', 'Kotak berisi nama dan daftar atribut di dalamnya'],
        ['Atribut', 'Elips yang disambung garis ke entitas', 'Ditulis berderet di dalam kotak entitas'],
        ['Atribut kunci', 'Elips dengan nama bergaris bawah', 'Ditandai PK di depan nama'],
        ['Relasi', 'Belah ketupat berisi kata kerja', 'Hanya garis, kata kerjanya ditulis di atas garis'],
        ['Kardinalitas', 'Angka 1, N, atau M di ujung garis', 'Simbol di ujung garis: garis tegak (satu), kaki gagak (banyak), lingkaran (boleh nol)'],
        ['Cocok untuk', 'Belajar konsep dan soal modul', 'Rancangan yang langsung menjadi tabel di phpMyAdmin']
      ], 'Dua notasi'),
      salah(`<ul><li><b>Pemilik sistem dijadikan entitas.</b> "Kampus", "perpustakaan", atau "toko" biasanya hanya latar soal. Jadikan entitas hanya kalau ada data miliknya yang dicatat.</li>
<li><b>Atribut relasi ditempel ke salah satu entitas.</b> Nilai, tanggal pinjam, atau jumlah beli bergantung pada pasangan dua entitas. Tempel ke belah ketupat relasinya.</li>
<li><b>Relasi ditulis sebagai kata benda.</b> Relasi adalah kata kerja: "mengambil", bukan "pengambilan". Kalau yang muncul kata benda, mungkin itu entitas.</li>
<li><b>Lupa atribut kunci.</b> Setiap entitas kuat butuh satu atribut kunci yang digaris bawah.</li>
<li><b>Kardinalitas hanya ditanya satu arah.</b> "Satu mahasiswa mengambil banyak mata kuliah" saja belum cukup. Tanyakan juga arah sebaliknya, karena jawabannya menentukan 1:N atau M:N.</li></ul>`)
    ], [
      { q: 'Pada soal "Anggota meminjam buku; tanggal pinjam dicatat", tanggal pinjam adalah…', opts: ['Atribut milik relasi meminjam', 'Atribut milik anggota', 'Atribut milik buku', 'Entitas'], ans: 0, exp: 'Tanggal pinjam baru ada saat terjadi peminjaman, jadi milik relasinya.' },
      { q: 'Satu dosen menjadi wali banyak mahasiswa, satu mahasiswa punya satu dosen wali. Kardinalitasnya…', opts: ['1:N', 'M:N', '1:1', 'N:1:N'], ans: 0, exp: 'Satu di sisi dosen, banyak di sisi mahasiswa.' },
      { q: 'Relasi M:N saat diubah menjadi tabel menjadi…', opts: ['Tabel penghubung berisi kunci kedua entitas', 'Kunci tamu di salah satu tabel', 'Atribut multivalue', 'Tidak perlu tabel'], ans: 0, exp: 'M:N tidak bisa diwakili satu kunci tamu, jadi dibuat tabel penghubung.' },
      { q: 'Di notasi Chen, relasi digambar sebagai…', opts: ['Belah ketupat', 'Elips', 'Persegi panjang', 'Garis saja'], ans: 0, exp: 'Belah ketupat untuk relasi. Di Crow\'s Foot relasi hanya berupa garis.' },
      { q: 'Simbol kaki gagak di ujung garis notasi Crow\'s Foot berarti…', opts: ['Banyak', 'Tepat satu', 'Boleh nol', 'Atribut kunci'], ans: 0, exp: 'Kaki gagak = banyak. Garis tegak = satu, lingkaran = boleh nol.' }
    ]),

    // ======================= ANALISIS SISTEM =======================
    L(0, 'dfd', 'Analisis sistem', 'DFD: Aliran Data dalam Sistem', 'Entitas luar, proses, data store, aliran data', [
      BUKAN_MODUL,
      A('Apa itu DFD?', `<p><b>DFD</b> (Data Flow Diagram, diagram aliran data) menggambar <b>dari mana data datang, diolah oleh proses apa, disimpan di mana, dan keluar ke siapa</b>. DFD tidak menggambar urutan langkah atau percabangan. Itu tugas flowchart. Yang digambar DFD hanya perpindahan data.</p>
<p>Empat bagian DFD:</p>
<ul><li><b>Entitas luar</b> (external entity): orang, bagian, atau sistem lain di luar sistem yang memberi atau menerima data. Contoh: Mahasiswa, Dosen wali, Bank.</li>
<li><b>Proses</b>: kegiatan yang <b>mengubah</b> data masuk menjadi data keluar. Namanya kata kerja + objek, misalnya "Isi KRS", dan diberi nomor 1.0, 2.0, dan seterusnya.</li>
<li><b>Data store</b> (penyimpanan data): tempat data disimpan untuk dipakai lagi nanti. Diberi kode D1, D2. Isinya nanti biasanya menjadi tabel di basis data.</li>
<li><b>Aliran data</b>: panah berlabel nama datanya (kata benda), misalnya "pilihan mata kuliah".</li></ul>`, 'Pengertian'),
      symbols('Simbol DFD', [
        { label: 'Yourdon / DeMarco', headers: ['Simbol', 'Nama', 'Artinya'], rows: [
          row(S.dfdEntitas, 'Entitas luar', 'Persegi panjang', 'Sumber atau tujuan data di luar sistem.'),
          row(S.dfdProses, 'Proses', 'Lingkaran bernomor', 'Mengolah data masuk menjadi data keluar.'),
          row(S.dfdStore, 'Data store', 'Dua garis sejajar (terbuka di satu sisi)', 'Data yang disimpan.'),
          row(S.dfdFlow, 'Aliran data', 'Panah berlabel', 'Data yang berpindah.')
        ] },
        { label: 'Gane & Sarson', headers: ['Simbol', 'Nama', 'Artinya'], note: 'Isinya sama, hanya bentuk proses yang berbeda: persegi panjang bersudut bulat dengan nomor di bagian atas. Pakai salah satu notasi saja dalam satu diagram.', rows: [
          row(S.dfdEntitas, 'Entitas luar', 'Persegi panjang', 'Sama dengan Yourdon.'),
          row(S.dfdProsesGS, 'Proses', 'Persegi panjang bersudut bulat, nomor di atas', 'Mengolah data.'),
          row(S.dfdStoreGS, 'Data store', 'Persegi panjang terbuka di kanan, kode di kiri', 'Data yang disimpan.'),
          row(S.dfdFlow, 'Aliran data', 'Panah berlabel', 'Sama dengan Yourdon.')
        ] }
      ], 'Dua gaya yang paling sering dipakai.'),
      A('Diagram konteks, level 0, dan level 1', `<p>DFD digambar bertingkat, dari yang paling ringkas ke yang paling rinci:</p>
<ul><li><b>Diagram konteks</b>: seluruh sistem digambar sebagai <b>satu proses</b> (nomor 0), dikelilingi entitas luar. Belum ada data store. Tujuannya menunjukkan batas sistem: siapa saja yang berhubungan dengannya dan data apa yang keluar-masuk.</li>
<li><b>DFD level 0</b>: proses 0 dipecah menjadi proses-proses utama (1.0, 2.0, 3.0), dan data store mulai muncul.</li>
<li><b>DFD level 1</b>: satu proses dari level 0 dipecah lagi, misalnya 1.0 menjadi 1.1, 1.2, 1.3.</li></ul>
<p><b>Balancing</b>: aliran data yang masuk dan keluar sebuah proses harus sama dengan aliran pada pecahannya di level berikutnya. Kalau di diagram konteks Mahasiswa mengirim "pilihan mata kuliah", di level 0 aliran itu harus tetap ada, tidak boleh hilang atau berganti nama.</p>`, 'Tingkatan'),
      lab({ kind: 'pos', w: 640, h: 430,
        task: 'DFD level 0 sistem KRS online: mahasiswa mengisi KRS, KRS disimpan, lalu dosen wali menyetujuinya. Tentukan peran setiap bagian. Aliran data akan tergambar sebagai panah.',
        opts: [{ k: 'E', t: 'Entitas luar' }, { k: 'P', t: 'Proses' }, { k: 'S', t: 'Data store' }, { k: 'F', t: 'Aliran data' }, { k: 'X', t: 'Bukan bagian DFD' }],
        shapes: { E: 'rect', P: 'circle', S: 'store', F: 'flow', X: 'none' },
        items: [
          { t: 'Mahasiswa', a: 'E', x: 90, y: 110, w: 'Orang di luar sistem yang memberi data, jadi entitas luar.' },
          { t: 'Dosen wali', a: 'E', x: 90, y: 340, w: 'Orang di luar sistem yang memberi keputusan, jadi entitas luar.' },
          { t: '1.0 Isi KRS', a: 'P', x: 330, y: 110, w: 'Kata kerja + objek yang mengolah data, dan bernomor. Ini proses.' },
          { t: '2.0 Setujui KRS', a: 'P', x: 330, y: 340, w: 'Mengolah KRS menjadi KRS yang sudah disetujui, jadi proses.' },
          { t: 'D1 Data KRS', a: 'S', x: 545, y: 225, w: 'Tempat KRS disimpan untuk dipakai proses lain, jadi data store.' },
          { t: 'pilihan mata kuliah', a: 'F', edge: [0, 2], lx: 210, ly: 98, w: 'Data yang dikirim Mahasiswa ke proses Isi KRS, jadi aliran data.' },
          { t: 'KRS baru', a: 'F', edge: [2, 4], lx: 470, ly: 150, w: 'Hasil proses 1.0 yang disimpan ke D1, aliran data.' },
          { t: 'KRS yang diajukan', a: 'F', edge: [4, 3], lx: 482, ly: 304, w: 'Data yang dibaca proses 2.0 dari D1, aliran data.' },
          { t: 'keputusan dosen', a: 'F', edge: [1, 3], lx: 210, ly: 328, w: 'Data dari Dosen wali ke proses Setujui KRS, aliran data.' },
          { t: 'Server MySQL', a: 'X', w: 'DFD menggambar data secara logis, bukan teknologinya. Penyimpanannya cukup ditulis D1 Data KRS.' }
        ],
        afterTitle: 'Cek aturannya',
        after: 'Setiap proses punya data masuk dan data keluar. Tidak ada panah langsung dari entitas luar ke data store, dan tidak ada panah dari data store ke data store: data selalu melewati proses. Kalau diagram ini dijadikan diagram konteks, kedua proses dan D1 diringkas menjadi satu proses "0 Sistem KRS".' }),
      tbl('Aturan yang sering diperiksa dosen', ['Aturan', 'Contoh yang salah', 'Seharusnya'], [
        ['Data selalu melewati proses', 'Mahasiswa → D1 Data KRS', 'Mahasiswa → 1.0 Isi KRS → D1'],
        ['Proses punya masuk dan keluar', 'Proses hanya menerima data (lubang hitam)', 'Tambahkan aliran keluar, misalnya ke data store'],
        ['Proses tidak membuat data dari nol', 'Proses hanya mengeluarkan data (keajaiban)', 'Tambahkan data masuk yang diolah'],
        ['Nama proses kata kerja + objek', '"KRS"', '"Isi KRS"'],
        ['Nama aliran kata benda', '"mengirim data"', '"pilihan mata kuliah"'],
        ['Diagram konteks tanpa data store', 'D1 muncul di diagram konteks', 'Data store baru muncul mulai level 0']
      ], 'Aturan'),
      salah(`<ul><li><b>DFD diisi percabangan dan urutan.</b> "Jika valid lanjut, jika tidak kembali" adalah isi flowchart atau activity diagram. DFD tidak punya belah ketupat.</li>
<li><b>Entitas luar disambung langsung ke data store.</b> Orang tidak menulis ke tabel secara langsung, ia selalu lewat proses.</li>
<li><b>Panah tanpa label.</b> Setiap aliran data harus diberi nama datanya.</li>
<li><b>Nama teknologi dijadikan simbol.</b> "MySQL", "server", atau "aplikasi web" tidak digambar. DFD menggambar data, bukan perangkatnya.</li>
<li><b>Tidak balance.</b> Aliran yang ada di diagram konteks hilang di level 0, atau muncul aliran baru dari entitas luar yang tidak ada di diagram konteks.</li></ul>`)
    ], [
      { q: 'Di DFD, simbol yang menggambar tempat data disimpan adalah…', opts: ['Data store', 'Entitas luar', 'Proses', 'Terminal'], ans: 0, exp: 'Data store (D1, D2, …) adalah penyimpanan data.' },
      { q: 'Diagram konteks menggambar seluruh sistem sebagai…', opts: ['Satu proses', 'Beberapa data store', 'Satu entitas luar', 'Satu tabel'], ans: 0, exp: 'Diagram konteks hanya punya satu proses (0) yang mewakili seluruh sistem.' },
      { q: 'Panah dari entitas luar langsung ke data store…', opts: ['Tidak boleh, data harus melewati proses', 'Boleh kalau datanya sedikit', 'Wajib ada di setiap DFD', 'Hanya boleh di diagram konteks'], ans: 0, exp: 'Perpindahan data ke penyimpanan selalu lewat proses.' },
      { q: 'Aliran data pada diagram konteks harus tetap ada pada level 0. Aturan ini disebut…', opts: ['Balancing', 'Normalisasi', 'Dekomposisi kardinalitas', 'Generalisasi'], ans: 0, exp: 'Balancing menjaga aliran masuk dan keluar tetap sama antartingkat.' },
      { q: 'Nama proses yang tepat di DFD adalah…', opts: ['Hitung nilai akhir', 'Nilai akhir', 'Data nilai', 'Tabel nilai'], ans: 0, exp: 'Proses dinamai kata kerja + objek. Kata benda dipakai untuk aliran data dan data store.' }
    ]),

    // ======================= UML =======================
    L(0, 'use-case', 'UML', 'Use Case Diagram', 'Aktor, use case, batas sistem, include dan extend', [
      BUKAN_MODUL,
      A('Siapa melakukan apa dengan sistem', `<p><b>Use case diagram</b> menjawab satu pertanyaan: <b>apa saja yang bisa dilakukan setiap pengguna dengan sistem</b>. Diagram ini biasanya dibuat paling awal, untuk menyepakati fitur apa saja yang dibangun.</p>
<ul><li><b>Aktor</b>: peran yang memakai sistem, digambar sebagai orang lidi di <b>luar</b> kotak. Aktor adalah peran, bukan nama orang: "Petugas", bukan "Bu Sari". Sistem lain yang berhubungan, misalnya layanan pembayaran, juga bisa menjadi aktor.</li>
<li><b>Use case</b>: satu tujuan yang ingin dicapai aktor, digambar sebagai elips di <b>dalam</b> kotak. Ditulis kata kerja + objek: "Meminjam buku".</li>
<li><b>Batas sistem</b>: kotak bernama sistem. Yang di dalam kotak adalah fitur sistem, yang di luar adalah penggunanya.</li>
<li><b>Asosiasi</b>: garis dari aktor ke use case yang ia lakukan.</li></ul>
<p>Ukuran sebuah use case adalah <b>satu tujuan yang selesai</b>. "Klik tombol Simpan" terlalu kecil karena hanya satu langkah di layar. "Mengelola perpustakaan" terlalu besar karena berisi banyak tujuan.</p>`, 'Pengertian'),
      symbols('Simbol use case diagram', [{ headers: ['Simbol', 'Nama', 'Artinya'], rows: [
        row(S.aktor, 'Aktor', 'Orang lidi', 'Peran yang memakai sistem, di luar kotak.'),
        row(S.usecase, 'Use case', 'Elips', 'Satu tujuan aktor, di dalam kotak.'),
        row(S.batas, 'Batas sistem', 'Kotak bernama', 'Memisahkan fitur sistem dari penggunanya.'),
        row(S.asosiasi, 'Asosiasi', 'Garis', 'Aktor melakukan use case itu.'),
        row(S.include, 'Include', 'Panah putus-putus «include»', 'Use case dasar <b>selalu</b> memakai use case lain. Panah menunjuk ke yang dipakai.'),
        row(S.include.replace('«include»', '«extend»'), 'Extend', 'Panah putus-putus «extend»', 'Tambahan yang <b>kadang</b> terjadi. Panah menunjuk ke use case dasar.'),
        row(S.generalisasi, 'Generalisasi', 'Panah segitiga kosong', 'Pewarisan: aktor atau use case khusus menunjuk ke yang umum.')
      ] }], ''),
      lab({ kind: 'usecase', sys: 'Sistem Perpustakaan Kampus',
        task: 'Sistem perpustakaan kampus. Untuk tiap kalimat, pilih aktornya. Kalau kalimat itu sebenarnya bukan use case, pilih Bukan use case.',
        opts: [{ k: 'A', t: 'Anggota' }, { k: 'P', t: 'Petugas' }, { k: 'X', t: 'Bukan use case' }],
        actors: [{ k: 'A', t: 'Anggota' }, { k: 'P', t: 'Petugas' }],
        items: [
          { t: 'Mencari katalog buku', a: 'A', w: 'Anggota mencari buku sebelum meminjam. Ini satu tujuan yang jelas.' },
          { t: 'Meminjam buku', a: 'A', w: 'Tujuan utama anggota datang ke perpustakaan.' },
          { t: 'Mengembalikan buku', a: 'A', w: 'Tujuan anggota dengan hasil yang jelas: buku tercatat kembali.' },
          { t: 'Bayar denda', a: 'A', w: 'Dilakukan anggota, tetapi hanya kalau terlambat. Lihat catatan «extend» setelah semuanya benar.' },
          { t: 'Mencatat peminjaman', a: 'P', w: 'Petugas yang mencatat. Anggota tidak mengisi data peminjaman sendiri.' },
          { t: 'Mengelola data buku', a: 'P', w: 'Menambah, mengubah, dan menghapus data buku adalah tugas petugas.' },
          { t: 'Klik tombol Simpan', a: 'X', w: 'Ini satu langkah di layar, bukan tujuan. Use case ditulis sebagai tujuan, misalnya "Mengelola data buku".' },
          { t: 'Tabel peminjaman', a: 'X', w: 'Ini data (benda), bukan kegiatan. Use case selalu diawali kata kerja.' }
        ],
        rel: [3, 2, 'extend'],
        afterTitle: 'Langkah berikutnya: «extend»',
        after: '<i>Bayar denda</i> tidak selalu terjadi. Ia hanya muncul saat buku <i>dikembalikan</i> terlambat. Hubungan seperti ini digambar dengan garis putus-putus berlabel «extend», dan panahnya menunjuk ke use case dasar. Kalau kegiatan itu <b>selalu</b> ikut terjadi, misalnya setiap peminjaman pasti mengecek status anggota, labelnya «include» dan panahnya menunjuk ke use case yang dipakai.' }),
      tbl('Include atau extend?', ['Pertanyaan', 'Include', 'Extend'], [
        ['Seberapa sering terjadi?', 'Selalu, setiap kali use case dasar jalan', 'Kadang, hanya pada kondisi tertentu'],
        ['Arah panah', 'Dari use case dasar ke use case yang dipakai', 'Dari use case tambahan ke use case dasar'],
        ['Contoh', 'Meminjam buku «include» Cek status anggota', 'Bayar denda «extend» Mengembalikan buku'],
        ['Pertanyaan bantu', '"Apakah use case dasar bisa selesai tanpa ini?" Tidak bisa → include', 'Bisa, dan ini hanya tambahan → extend']
      ], 'Bedakan'),
      salah(`<ul><li><b>Langkah layar dijadikan use case.</b> "Isi form", "Klik login", dan "Tekan simpan" adalah langkah. Gabungkan ke tujuannya.</li>
<li><b>Aktor ditulis nama orang atau nama jabatan yang terlalu khusus.</b> Tulis perannya: Anggota, Petugas, Admin.</li>
<li><b>Aktor diletakkan di dalam kotak sistem.</b> Aktor selalu di luar batas sistem.</li>
<li><b>Panah include dan extend terbalik.</b> Include menunjuk ke yang dipakai, extend menunjuk ke use case dasar.</li>
<li><b>Use case diagram dipakai untuk menunjukkan urutan.</b> Diagram ini tidak punya urutan. Urutan langkah digambar di activity diagram.</li></ul>`)
    ], [
      { q: 'Di use case diagram, aktor digambar…', opts: ['Di luar batas sistem', 'Di dalam batas sistem', 'Di dalam elips', 'Sebagai belah ketupat'], ans: 0, exp: 'Aktor adalah pengguna sistem, jadi di luar kotak.' },
      { q: 'Mana yang paling tepat sebagai nama use case?', opts: ['Mendaftar sebagai anggota', 'Tombol daftar', 'Tabel anggota', 'Klik OK'], ans: 0, exp: 'Use case = kata kerja + objek yang menyatakan satu tujuan.' },
      { q: 'Setiap kali "Checkout" dijalankan, sistem pasti menjalankan "Hitung ongkir". Hubungannya…', opts: ['Checkout «include» Hitung ongkir', 'Hitung ongkir «extend» Checkout', 'Generalisasi', 'Asosiasi biasa'], ans: 0, exp: 'Selalu terjadi berarti include, dengan panah dari use case dasar ke yang dipakai.' },
      { q: '"Pakai kode promo" hanya terjadi kalau pembeli punya kode, saat Checkout. Hubungannya…', opts: ['Pakai kode promo «extend» Checkout', 'Checkout «include» Pakai kode promo', 'Pakai kode promo adalah aktor', 'Tidak perlu digambar'], ans: 0, exp: 'Kadang terjadi berarti extend, dan panahnya menunjuk ke use case dasar.' },
      { q: 'Layanan pembayaran pihak ketiga yang dipanggil sistem toko online di use case diagram digambar sebagai…', opts: ['Aktor', 'Use case', 'Batas sistem', 'Tidak digambar'], ans: 0, exp: 'Sistem lain di luar sistem yang dirancang juga bisa menjadi aktor.' }
    ]),
    L(0, 'activity', 'UML', 'Activity Diagram', 'Alur kegiatan, keputusan, fork/join, swimlane', [
      BUKAN_MODUL,
      A('Alur kegiatan antara pengguna dan sistem', `<p><b>Activity diagram</b> menggambar <b>urutan kegiatan</b> dalam satu proses, lengkap dengan percabangan dan kegiatan yang berjalan bersamaan. Biasanya satu activity diagram menjelaskan satu use case, misalnya "Login".</p>
<p>Bentuknya mirip flowchart, tetapi ada dua perbedaan penting:</p>
<ul><li><b>Swimlane (lajur)</b> membagi diagram menjadi kolom per pelaku, misalnya Mahasiswa dan Sistem. Dengan begitu terlihat siapa yang mengerjakan setiap kegiatan.</li>
<li><b>Fork dan join</b> (garis tebal) menggambar kegiatan yang berjalan <b>bersamaan</b>, misalnya sistem mengirim email sekaligus mencetak bukti. Flowchart tidak punya simbol ini.</li></ul>
<p>Mulai digambar sebagai bulatan hitam penuh, dan akhir sebagai bulatan hitam di dalam lingkaran. Kegiatan (action) berupa persegi panjang bersudut bulat, ditulis kata kerja: "Isi NIM dan kata sandi".</p>`, 'Pengertian'),
      symbols('Simbol activity diagram', [{ headers: ['Simbol', 'Nama', 'Artinya'], rows: [
        row(S.mulai, 'Mulai (initial node)', 'Bulatan hitam', 'Titik awal alur. Satu per diagram.'),
        row(S.aksi, 'Aksi', 'Persegi panjang bersudut bulat', 'Satu kegiatan, ditulis kata kerja.'),
        row(S.cabang, 'Keputusan / penggabungan', 'Belah ketupat', 'Memecah alur sesuai kondisi (label di panah, misalnya [cocok]), atau menyatukan kembali cabang.'),
        row(S.fork, 'Fork / join', 'Garis tebal', 'Fork memecah alur menjadi kegiatan yang berjalan bersamaan. Join menunggu semuanya selesai.'),
        row(S.lajur, 'Swimlane', 'Kolom berjudul', 'Memisahkan kegiatan per pelaku.'),
        row(S.akhir, 'Akhir (final node)', 'Bulatan hitam di dalam lingkaran', 'Titik akhir alur.')
      ] }], ''),
      lab({ kind: 'activity',
        task: 'Alur login mahasiswa ke SIAKAD. Urutannya sudah benar. Tentukan lajur setiap kegiatan: dikerjakan Mahasiswa atau Sistem?',
        opts: [{ k: 'M', t: 'Mahasiswa' }, { k: 'S', t: 'Sistem' }],
        items: [
          { t: 'Buka halaman login', a: 'M', w: 'Mahasiswa yang membuka halaman.' },
          { t: 'Isi NIM dan kata sandi', a: 'M', w: 'Data diketik oleh mahasiswa.' },
          { t: 'Cocokkan dengan data akun', a: 'S', w: 'Pencocokan dikerjakan sistem, bukan pengguna.' },
          { t: 'Data cocok?', a: 'S', dec: true, back: 1, ya: '[cocok]', tidak: '[tidak cocok]', w: 'Keputusan diambil sistem berdasarkan hasil pencocokan. Cabang [tidak cocok] kembali ke pengisian.' },
          { t: 'Tampilkan dasbor', a: 'S', w: 'Sistem yang menampilkan halaman.' },
          { t: 'Lihat jadwal kuliah', a: 'M', w: 'Setelah masuk, mahasiswa memakai dasbor.' }
        ],
        afterTitle: 'Dari sini ke diagram lain',
        after: 'Activity diagram ini merinci satu use case, yaitu Login. Kegiatan di lajur Sistem, seperti "Cocokkan dengan data akun", nanti menjadi method di class diagram, misalnya <code>cekLogin()</code>.' }),
      tbl('Flowchart atau activity diagram?', ['', 'Flowchart', 'Activity diagram'], [
        ['Dipakai untuk', 'Langkah algoritma di dalam program', 'Alur kegiatan bisnis atau satu use case'],
        ['Siapa yang mengerjakan', 'Tidak digambar', 'Swimlane per pelaku'],
        ['Kegiatan bersamaan', 'Tidak ada simbolnya', 'Fork dan join'],
        ['Mulai dan selesai', 'Terminal bersudut bulat', 'Bulatan hitam, bulatan dalam lingkaran'],
        ['Input / output', 'Jajar genjang', 'Tidak dibedakan, semuanya aksi']
      ], 'Bandingkan'),
      salah(`<ul><li><b>Semua kegiatan ditaruh di satu lajur.</b> Kalau ada lebih dari satu pelaku, pisahkan lajurnya supaya jelas siapa mengerjakan apa.</li>
<li><b>Kegiatan sistem dimasukkan ke lajur pengguna.</b> "Validasi data" dan "Simpan ke basis data" dikerjakan sistem.</li>
<li><b>Cabang keputusan tanpa kondisi.</b> Tulis kondisi di setiap panah keluar, misalnya [cocok] dan [tidak cocok].</li>
<li><b>Fork tanpa join.</b> Kegiatan yang dipecah agar berjalan bersamaan harus disatukan lagi dengan join sebelum alur berlanjut.</li>
<li><b>Memakai jajar genjang untuk input.</b> Activity diagram tidak memakai simbol flowchart. Semua kegiatan berupa aksi bersudut bulat.</li></ul>`)
    ], [
      { q: 'Bagian activity diagram yang menunjukkan siapa yang mengerjakan kegiatan adalah…', opts: ['Swimlane', 'Fork', 'Initial node', 'Guard'], ans: 0, exp: 'Swimlane membagi diagram per pelaku.' },
      { q: 'Kegiatan "kirim email" dan "cetak bukti" berjalan bersamaan. Simbolnya…', opts: ['Fork lalu join', 'Dua belah ketupat', 'Dua initial node', 'Extend'], ans: 0, exp: 'Fork memecah menjadi kegiatan paralel, join menyatukannya.' },
      { q: 'Titik akhir activity diagram digambar sebagai…', opts: ['Bulatan hitam di dalam lingkaran', 'Bulatan hitam penuh', 'Persegi panjang bersudut bulat', 'Belah ketupat'], ans: 0, exp: 'Bulatan hitam penuh adalah titik mulai.' },
      { q: 'Satu activity diagram biasanya merinci…', opts: ['Satu use case', 'Seluruh basis data', 'Satu tabel', 'Satu atribut'], ans: 0, exp: 'Activity diagram menjelaskan alur satu use case atau satu proses bisnis.' },
      { q: 'Tulisan [stok cukup] di panah keluar belah ketupat disebut…', opts: ['Guard (kondisi)', 'Swimlane', 'Stereotype', 'Multiplicity'], ans: 0, exp: 'Guard adalah kondisi di dalam kurung siku yang harus benar agar jalur itu diambil.' }
    ]),
    L(0, 'class-diagram', 'UML', 'Class Diagram', 'Atribut, method, visibilitas, multiplicity, relasi antarkelas', [
      BUKAN_MODUL,
      A('Kerangka data dan perilaku program', `<p><b>Class diagram</b> menggambar <b>kelas-kelas</b> dalam program: data apa yang dimiliki setiap kelas (atribut) dan apa yang bisa dilakukannya (method), serta hubungan antarkelas. Diagram ini menjadi rancangan langsung untuk kode berorientasi objek.</p>
<p>Satu kelas digambar sebagai kotak dengan tiga bagian:</p>
<ol><li><b>Nama kelas</b>, kata benda tunggal berawalan huruf besar: <code>Mahasiswa</code>.</li>
<li><b>Atribut</b>, data milik kelas: <code>- nim : String</code>. Formatnya visibilitas, nama, titik dua, tipe.</li>
<li><b>Method</b> (operasi), yang bisa dilakukan kelas: <code>+ hitungIPK() : float</code>. Ada tanda kurung, dan tipe hasilnya ditulis setelah titik dua.</li></ol>
<p><b>Visibilitas</b> menentukan siapa yang boleh mengakses: <code>+</code> public (semua kelas), <code>-</code> private (hanya kelas itu sendiri), <code>#</code> protected (kelas itu dan turunannya). Atribut biasanya private dan method public, supaya data hanya diubah lewat method.</p>
<p>Class diagram mirip ERD karena sama-sama menggambar data. Bedanya, kelas juga punya method, dan relasinya bisa berupa pewarisan.</p>`, 'Pengertian'),
      symbols('Simbol class diagram', [{ headers: ['Simbol', 'Nama', 'Artinya', 'Contoh'], rows: [
        row(S.kelas, 'Kelas', 'Kotak tiga bagian', 'Nama, atribut, method.', 'Buku'),
        row(S.asosiasi, 'Asosiasi', 'Garis', 'Dua kelas saling berhubungan.', 'Mahasiswa — MataKuliah'),
        row(S.generalisasi, 'Pewarisan (generalisasi)', 'Panah segitiga kosong', 'Kelas turunan menunjuk ke kelas induk.', 'Dosen → Pegawai'),
        row(S.agregasi, 'Agregasi', 'Belah ketupat kosong di sisi "keseluruhan"', 'Bagian bisa hidup tanpa keseluruhan.', 'Prodi ◇— Dosen'),
        row(S.komposisi, 'Komposisi', 'Belah ketupat penuh di sisi "keseluruhan"', 'Bagian ikut terhapus bersama keseluruhan.', 'Pesanan ◆— DetailPesanan'),
        row(S.dependensi, 'Dependensi', 'Panah putus-putus', 'Satu kelas memakai kelas lain sebentar, misalnya sebagai parameter.', 'Laporan ⇢ Printer')
      ] }], ''),
      lab({ kind: 'class',
        task: 'Dua kelas: Mahasiswa dan MataKuliah. Tempatkan setiap baris ke bagian yang tepat. Ingat: method punya tanda kurung, dan tidak semua hal adalah anggota kelas.',
        classes: [{ k: 'M', t: 'Mahasiswa' }, { k: 'K', t: 'MataKuliah' }],
        opts: [{ k: 'M.a', t: 'Atribut Mahasiswa' }, { k: 'M.m', t: 'Method Mahasiswa' }, { k: 'K.a', t: 'Atribut MataKuliah' }, { k: 'K.m', t: 'Method MataKuliah' }, { k: 'X', t: 'Bukan anggota' }],
        items: [
          { t: '- nim : String', a: 'M.a', w: 'Data identitas mahasiswa, tanpa kurung, jadi atribut Mahasiswa.' },
          { t: '- angkatan : int', a: 'M.a', w: 'Tahun masuk adalah data milik mahasiswa.' },
          { t: '+ hitungIPK() : float', a: 'M.m', w: 'Ada kurung dan IPK dihitung dari nilai mahasiswa, jadi method Mahasiswa.' },
          { t: '+ ambilMK(kode) : void', a: 'M.m', w: 'Mahasiswa yang mengambil mata kuliah, jadi method di kelas Mahasiswa.' },
          { t: '- kode : String', a: 'K.a', w: 'Kode adalah identitas mata kuliah.' },
          { t: '- sks : int', a: 'K.a', w: 'Bobot SKS milik mata kuliah.' },
          { t: '+ cekKuota() : bool', a: 'K.m', w: 'Kuota kelas adalah urusan mata kuliah, jadi method MataKuliah.' },
          { t: 'Tombol Simpan', a: 'X', w: 'Bagian tampilan, bukan data atau perilaku kelas Mahasiswa maupun MataKuliah.' }
        ],
        link: { mult: ['0..*', '1..*'], label: 'mengambil' },
        afterTitle: 'Membaca multiplicity',
        after: 'Angka di ujung garis disebut <b>multiplicity</b>. Bacanya dari kelas di seberang: setiap Mahasiswa mengambil <b>1..*</b> MataKuliah (minimal satu), dan setiap MataKuliah diambil <b>0..*</b> Mahasiswa (boleh belum ada peminatnya). Ini sama dengan kardinalitas M:N di ERD, tetapi batas bawahnya ikut ditulis.' }),
      tbl('Dari class diagram ke C++', ['Class diagram', 'C++'], [
        ['Kelas <code>Mahasiswa</code>', '<code>class Mahasiswa { … };</code>'],
        ['<code>- nim : String</code>', '<code>private: string nim;</code>'],
        ['<code>+ hitungIPK() : float</code>', '<code>public: float hitungIPK();</code>'],
        ['Pewarisan <code>Dosen → Pegawai</code>', '<code>class Dosen : public Pegawai { … };</code>'],
        ['Multiplicity <code>1..*</code> ke MataKuliah', '<code>vector&lt;MataKuliah*&gt; ambil;</code> (minimal satu isi)']
      ], 'Ke kode'),
      salah(`<ul><li><b>Method ditaruh di bagian atribut.</b> Baris dengan tanda kurung, misalnya <code>hitungIPK()</code>, adalah method dan masuk bagian ketiga.</li>
<li><b>Method ditaruh di kelas yang salah.</b> Tanyakan data siapa yang diolah. <code>hitungIPK()</code> mengolah nilai milik mahasiswa, jadi di kelas Mahasiswa.</li>
<li><b>Visibilitas tertukar.</b> <code>-</code> adalah private dan <code>+</code> adalah public, bukan sebaliknya.</li>
<li><b>Agregasi dan komposisi tertukar.</b> Komposisi (belah ketupat penuh): bagian tidak bisa berdiri sendiri, misalnya detail pesanan. Agregasi (kosong): bagian tetap ada walau keseluruhannya hilang, misalnya dosen di prodi.</li>
<li><b>Elemen tampilan dijadikan anggota kelas data.</b> Tombol, form, dan halaman bukan bagian kelas Mahasiswa.</li></ul>`)
    ], [
      { q: 'Tanda - di depan atribut class diagram berarti…', opts: ['Private', 'Public', 'Protected', 'Static'], ans: 0, exp: '- private, + public, # protected.' },
      { q: 'Bagian ketiga kotak kelas berisi…', opts: ['Method', 'Atribut', 'Nama kelas', 'Multiplicity'], ans: 0, exp: 'Urutannya: nama, atribut, method.' },
      { q: 'Pesanan dan DetailPesanan: detail ikut terhapus kalau pesanannya dihapus. Relasinya…', opts: ['Komposisi', 'Agregasi', 'Pewarisan', 'Dependensi'], ans: 0, exp: 'Bagian yang tidak bisa berdiri sendiri = komposisi (belah ketupat penuh).' },
      { q: 'Dosen dan Staf sama-sama turunan Pegawai. Relasinya digambar dengan…', opts: ['Panah segitiga kosong ke Pegawai', 'Belah ketupat penuh', 'Garis putus-putus', 'Angka 1..*'], ans: 0, exp: 'Pewarisan (generalisasi) memakai panah segitiga kosong yang menunjuk ke kelas induk.' },
      { q: 'Multiplicity 0..1 berarti…', opts: ['Boleh tidak ada, paling banyak satu', 'Tepat satu', 'Minimal satu', 'Banyak'], ans: 0, exp: 'Batas bawah 0 (boleh tidak ada), batas atas 1.' }
    ])
  ]
};
DG.meetings.forEach((m, i) => { m.nomor = i + 1; });
module.exports = DG;
