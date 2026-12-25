// Isi UAS (P16) Algoritma dan Pemrograman. Program dan keluarannya dicek dengan g++; jejak lab dibekukan oleh lab_alp.js.
const { A, tip, tbl, brs, kol, rv, ex, det, K, Q } = require("./uas_util.js");
const { diagram, svg, box, text } = require("./svg.js");
const { lab, out } = require("./lab_alp.js");
const { sda, algo } = require("./alp_uas_util.js");
const cpp = (label, title, file, isi, note) => ({ type: "code", lang: "cpp", label, title, file, code: isi, note });

const inti = {
  9: { label: "Array", inti: "Banyak data <strong>bertipe sama</strong> dalam satu nama, dipilih dengan indeks 0 sampai ukuran − 1.", awas: "<code>int a[5]</code> punya indeks terakhir 4, bukan 5." },
  10: { label: "Struct", inti: "Tipe data buatan sendiri yang menyatukan beberapa member. Isinya diakses dengan titik: <code>budi.nilai</code>.", awas: "Titik koma sesudah kurung tutup struct wajib ada." },
  11: { label: "Fungsi dan rekursi", inti: "Fungsi menerima parameter dan mengembalikan nilai dengan <code>return</code>. Fungsi rekursif memanggil dirinya sendiri dan wajib punya base case.", awas: "<code>void</code> tidak mengembalikan nilai. Mencetak (<code>cout</code>) bukan mengembalikan (<code>return</code>)." },
  12: { label: "Pustaka, parameter", inti: "Prototipe ditulis sebelum <code>main</code>, nilai aktual disalin ke parameter formal, dan variabel <code>static</code> menyimpan nilainya antarpanggilan.", awas: "Parameter aktual ada di pemanggilan, parameter formal ada di definisi." },
  13: { label: "Sorting", inti: "Selection sort mencari yang terkecil lalu menukar sekali per putaran. Bubble sort membandingkan tetangga dan menukar berkali-kali.", awas: "Selection menata dari <strong>kiri</strong>, bubble menata dari <strong>kanan</strong>." },
  14: { label: "Sequential search", inti: "Memeriksa elemen satu per satu dari depan sampai ketemu atau habis. Hasilnya indeks, atau −1.", awas: "Yang dikembalikan <strong>indeks</strong>, bukan nilainya." },
  15: { label: "Sentinel", inti: "Kunci ditaruh di <code>A[n]</code> supaya loop pasti berhenti, sehingga syarat <code>i &lt; n</code> tidak perlu dicek tiap putaran.", awas: "Sesudah loop, <code>i &lt; n</code> tetap harus diperiksa. Kalau <code>i == n</code>, yang cocok hanya sentinel." }
};

const PROGRAM = `#include <iostream>
#include <string>
using namespace std;

struct Mahasiswa {            // P10
    string nama;
    int nilai;
};

void urutkan(Mahasiswa kelas[], int n) {      // P11-P13
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (kelas[j].nilai < kelas[min].nilai) min = j;
        Mahasiswa tmp = kelas[i];
        kelas[i] = kelas[min];
        kelas[min] = tmp;
    }
}

int cari(Mahasiswa kelas[], int n, int K) {   // P14
    int i = 0;
    while (i < n && kelas[i].nilai != K)
        i++;
    if (i < n) return i;
    return -1;
}

int main() {
    Mahasiswa kelas[4] = {{"Budi", 75}, {"Ani", 90}, {"Tono", 60}, {"Sari", 82}};   // P9
    urutkan(kelas, 4);
    for (int i = 0; i < 4; i++)
        cout << kelas[i].nama << " " << kelas[i].nilai << endl;

    int posisi = cari(kelas, 4, 82);
    if (posisi != -1)
        cout << "Nilai 82 milik " << kelas[posisi].nama << ", indeks " << posisi << endl;
    else
        cout << "Tidak ditemukan" << endl;
    return 0;
}`;
const KELUARAN = "Tono 60\nBudi 75\nSari 82\nAni 90\nNilai 82 milik Sari, indeks 2\n";

// ---------- Jejak ----------
const KELAS = [["Budi", 75], ["Ani", 90], ["Tono", 60], ["Sari", 82]];
const fmt = a => a.map(([n, v]) => `${n} ${v}`).join(", ");
const kecil = (a, i) => a.reduce((m, x, j) => (j > i && x[1] < a[m][1] ? j : m), i);
function urut() {
  const a = KELAS.map(x => x.slice()), n = a.length;
  return {
    title: "urutkan(kelas, 4)", kind: "for", vars: {},
    code: ["void urutkan(Mahasiswa kelas[], int n) {", "    for (int i = 0; i < n - 1; i++) {", "        int min = i;", "        for (int j = i + 1; j < n; j++)", "            if (kelas[j].nilai < kelas[min].nilai) min = j;", "        Mahasiswa tmp = kelas[i];", "        kelas[i] = kelas[min];", "        kelas[min] = tmp;", "    }", "}"],
    before: [
      { line: 0, part: "Mahasiswa kelas[], int n", run: () => ({ set: { kelas: fmt(a), n } }), note: "Array dan banyaknya data diterima sebagai parameter. Ukuran harus dikirim sendiri karena fungsi tidak tahu panjang array-nya." },
      { line: 1, part: "int i = 0", run: () => ({ set: { i: 0 } }), note: "Putaran pertama mengisi posisi 0 dengan nilai terkecil." }
    ],
    cond: { line: 1, part: "i < n - 1", text: v => `${v.i} < ${n - 1}`, test: v => v.i < n - 1 },
    body: [
      { line: 2, part: "int min = i;", run: v => ({ set: { min: v.i } }), note: v => `Untuk sementara, yang dianggap terkecil adalah ${a[v.i][0]} (${a[v.i][1]}).` },
      { line: 4, part: "min = j;", run: v => ({ set: { min: kecil(a, v.i) } }), tag: "min", note: v => { const m = kecil(a, v.i); return m === v.i ? `Loop j selesai. Tidak ada nilai yang lebih kecil daripada ${a[m][1]}, jadi min tetap ${m}.` : `Loop j selesai. Nilai terkecil di sisa data adalah ${a[m][1]} milik ${a[m][0]}, di indeks ${m}.`; } },
      { line: 5, part: "Mahasiswa tmp = kelas[i];", run: v => ({ set: { tmp: a[v.i].join(" ") } }), note: "Satu object utuh disalin, nama dan nilainya sekaligus." },
      { line: 6, part: "kelas[i] = kelas[min];", run: v => { a[v.i] = a[v.min]; return { set: { kelas: fmt(a) } }; }, note: "Untuk sesaat ada dua data yang sama. Itu sebabnya tmp dibutuhkan." },
      { line: 7, part: "kelas[min] = tmp;", run: v => { const [nm, s] = v.tmp.split(" "); a[v.min] = [nm, +s]; return { set: { kelas: fmt(a) } }; }, note: v => `Pertukaran selesai. Indeks 0 sampai ${v.i} sudah tetap.` }
    ],
    step: { line: 1, part: "i++", run: v => { v.i++; } }
  };
}
function cari(K0) {
  const a = KELAS.slice().sort((x, y) => x[1] - y[1]), n = a.length;
  return {
    title: `cari(kelas, 4, ${K0})`, kind: "while", vars: {},
    code: ["int cari(Mahasiswa kelas[], int n, int K) {", "    int i = 0;", "    while (i < n && kelas[i].nilai != K)", "        i++;", "    if (i < n) return i;", "    return -1;", "}"],
    before: [
      { line: 0, part: "Mahasiswa kelas[], int n, int K", run: () => ({ set: { kelas: fmt(a), n, K: K0 } }), note: "Data yang diterima sudah diurutkan oleh fungsi sebelumnya." },
      { line: 1, part: "int i = 0;", run: () => ({ set: { i: 0 } }), note: "Mulai dari elemen pertama." }
    ],
    cond: { line: 2, part: "i < n && kelas[i].nilai != K", text: v => (v.i < n ? `${v.i} < ${n} && ${a[v.i][1]} != ${K0}` : `${v.i} < ${n}`), test: v => v.i < n && a[v.i][1] !== K0 },
    body: [{ line: 3, part: "i++;", run: v => ({ set: { i: v.i + 1 } }), note: (v, b) => `Nilai ${a[b.i][0]} (${a[b.i][1]}) bukan ${K0}. Lanjut ke berikutnya.` }],
    after: [{ line: 4, part: "i < n", if: { text: v => `${v.i} < ${n}`, test: v => v.i < n }, then: [{ line: 4, part: "return i;", run: v => out(String(v.i)), note: v => `Ketemu: ${a[v.i][0]} ada di indeks ${v.i}.` }], else: [{ line: 5, part: "return -1;", run: () => out("-1"), note: "Semua data sudah diperiksa dan tidak ada yang cocok." }] }]
  };
}
function param() {
  return {
    kind: "seq", vars: {},
    code: ["int tambah(int x) { x = x + 10; return x; }", "void nol(int a[], int n) { for (int i = 0; i < n; i++) a[i] = 0; }", "", "int a = 5, b[3] = {1, 2, 3};", "tambah(a);", "cout << a << endl;", "nol(b, 3);", "cout << b[0] << b[1] << b[2];"],
    before: [
      { line: 3, part: "int a = 5, b[3] = {1, 2, 3};", run: () => ({ set: { a: 5, b: "{1, 2, 3}" } }), note: "Dua variabel di main." },
      { line: 4, part: "tambah(a);", run: () => ({ set: { x: 5 } }), note: "Nilai a disalin ke x. x adalah variabel baru." },
      { line: 0, part: "x = x + 10;", run: () => ({ set: { x: 15 } }), note: "Yang berubah hanya salinannya. Nilai baliknya 15, tetapi di main tidak disimpan ke mana pun." },
      { line: 5, part: "cout << a", run: () => out("5\n"), note: "a tetap 5.", tag: "cetak-a" },
      { line: 6, part: "nol(b, 3);", run: () => ({}), note: "➕ Untuk array, yang dikirim adalah alamat elemen pertamanya, bukan salinan isinya.", tag: "nol" },
      { line: 1, part: "a[i] = 0;", run: () => ({ set: { b: "{0, 0, 0}" } }), note: "Fungsi mengisi array yang sama dengan milik main." },
      { line: 7, part: "cout << b[0] << b[1] << b[2];", run: () => out("000"), note: "Perubahannya terlihat di main.", tag: "cetak-b" }
    ],
    summary: () => "Variabel biasa disalin saat dikirim. Isi array bisa diubah fungsi."
  };
}
const LAB = lab([
  { label: "1 • Mengurutkan array of struct", intro: "Data awal: Budi 75, Ani 90, Tono 60, Sari 82. Selection sort membandingkan <code>nilai</code>, tetapi yang ditukar satu object utuh.",
    panes: [urut()], asks: [
      { at: "start", q: "Siapa yang ada di indeks 0 setelah fungsi selesai?", opts: ["Budi", "Tono", "Ani", "Sari"], ans: 1, why: "Diurutkan dari nilai terkecil, dan 60 milik Tono." },
      { at: "min", q: "Loop j putaran pertama selesai. Berapa isi min?", opts: ["0", "1", "2", "3"], ans: 2, why: "Nilai terkecil 60 ada di indeks 2. min menyimpan indeks, bukan nilainya." },
      { at: "cond-last", q: "Kenapa loop berhenti saat i = 3, padahal datanya empat?", opts: ["Elemen terakhir pasti sudah pada tempatnya", "Array hanya punya tiga elemen", "Terjadi kesalahan batas"], ans: 0, why: "Kalau tiga posisi pertama sudah benar, sisanya otomatis yang terbesar. n − 1 putaran cukup." }
    ] },
  { label: "2 • Mencari nilai 82", intro: "Fungsi <code>cari</code> dijalankan pada data yang sudah urut: Tono 60, Budi 75, Sari 82, Ani 90.",
    panes: [cari(82)], asks: [{ at: "start", q: "Tebak nilai baliknya.", opts: ["82", "Sari", "2", "3"], ans: 2, why: "Fungsi mengembalikan indeks. Namanya baru didapat dengan kelas[2].nama." }] },
  { label: "3 • Mencari yang tidak ada", intro: "Kunci 70 tidak ada di data.",
    panes: [cari(70)], asks: [{ at: "cond-last", q: "i = 4. Kenapa kelas[4].nilai tidak dibaca?", opts: ["i < n sudah false, sisanya dilewati", "Karena nilainya 0", "Tetap dibaca, tetapi diabaikan"], ans: 0, why: "Pada &&, kalau syarat kiri false, syarat kanan tidak dicek. Itu sebabnya i < n ditulis di depan." }] },
  { label: "4 • Parameter: disalin atau tidak", intro: "Dua fungsi mengubah parameternya. Lihat mana yang berpengaruh ke main.",
    panes: [param()], asks: [
      { at: "cetak-a", q: "Apa yang dicetak untuk a?", opts: ["5", "15", "10"], ans: 0, why: "x hanya salinan. Supaya a berubah, tulis a = tambah(a);" },
      { at: "cetak-b", q: "Apa yang dicetak untuk b?", opts: ["123", "000", "Galat"], ans: 1, why: "Array tidak disalin, jadi fungsi mengubah array milik main." }
    ] }
]);

// ---------- Diagram: membaca akses array of struct ----------
const akses = diagram({
  label: "Diagram Interaktif", title: "Membaca kelas[2].nama dari Kiri ke Kanan", desc: "Satu array berisi empat object, tiap object punya dua member. Klik bagian yang ditunjuk.", minw: 600,
  svg: svg(720, 220, KELAS.map(([n, v], i) => text(108 + i * 168, 24, "indeks " + i, { size: 13, color: "#475569" }) + box(30 + i * 168, 40, 156, 130, "", i === 2 ? "amber" : "slate", "o" + i) + box(42 + i * 168, 54, 132, 46, `nama|"${n}"`, i === 2 ? "rose" : "white", i === 2 ? "nama" : "o" + i, { size: 13 }) + box(42 + i * 168, 110, 132, 46, `nilai|${v}`, i === 2 ? "emerald" : "white", i === 2 ? "nilai" : "o" + i, { size: 13 })).join("") + text(360, 198, "Mahasiswa kelas[4];", { size: 14, color: "#0f172a" })),
  parts: [
    { id: "o0", label: "kelas[0]", title: "kelas[0]: elemen pertama", text: "Indeks 0, bukan 1. Isinya satu object utuh, yaitu nama dan nilai Budi." },
    { id: "o2", label: "kelas[2]", title: "kelas[2]: satu object", text: "Kurung siku memilih elemen. Hasilnya bertipe <code>Mahasiswa</code>, jadi boleh disalin utuh: <code>Mahasiswa tmp = kelas[2];</code>" },
    { id: "nama", label: "kelas[2].nama", title: "kelas[2].nama: \"Tono\"", text: "Titik memilih member. Urutannya selalu indeks dulu, baru titik. <code>kelas.nama[2]</code> salah, karena <code>kelas</code> adalah array." },
    { id: "nilai", label: "kelas[2].nilai", title: "kelas[2].nilai: 60", text: "Inilah yang dibandingkan saat mengurutkan atau mencari berdasarkan nilai." },
    { id: "o1", label: "kelas[1]", title: "kelas[1]: elemen kedua", text: "Ani, 90." },
    { id: "o3", label: "kelas[3]", title: "kelas[3]: elemen terakhir", text: "Untuk ukuran 4, indeks terakhir 3. <code>kelas[4]</code> berada di luar array, dan compiler tidak memperingatkan." }
  ]
});

const duelParam = {
  type: "duel", label: "Duel", title: "Parameter int vs Parameter Array",
  desc: "Dua fungsi sama-sama mengubah isi parameternya menjadi 0.",
  q: "Pada parameter mana perubahannya terlihat di main?",
  opts: ["Parameter int", "Parameter array", "Dua-duanya"], ans: 1, menang: 1,
  nama: ["void f(int x)", "void g(int a[])"],
  langkah: [
    { a: "Sebelum dipanggil", kiri: "Di main: n = 7", kanan: "Di main: b = {7, 7}", say: "Keduanya berisi 7." },
    { a: "Saat dipanggil", kiri: "Nilai 7 disalin ke x.", kanan: "Alamat b yang dikirim, isinya tidak disalin.", say: "Parameter biasa adalah variabel baru. Parameter array menunjuk array yang sama." },
    { a: "Di dalam fungsi", kiri: "x = 0", kanan: "a[0] = 0; a[1] = 0;", say: "Keduanya diubah menjadi 0." },
    { a: "Kembali ke main", kiri: "n masih 7", kanan: "b menjadi {0, 0}", nada: ["bad", "ok"], say: "Salinan hilang bersama selesainya fungsi. Perubahan pada array tetap tinggal." }
  ],
  why: "Karena itu <code>urutkan(kelas, 4)</code> bertipe <code>void</code> tetapi tetap berhasil mengurutkan. Untuk <code>int</code>, hasilnya harus dikembalikan dengan <code>return</code> lalu disimpan: <code>n = f(n);</code>"
};

const materi = [
  A("Tujuh Pertemuan dalam Satu Program", `<p>Materi sesudah UTS saling menumpuk: array menyimpan banyak data, struct membuat satu data punya beberapa isian, fungsi membungkus pekerjaannya, lalu sorting dan searching menjadi pekerjaan yang dibungkus itu.</p>
<p>Program di bawah memakai semuanya. Kalau setiap barisnya bisa kamu jelaskan, sebagian besar materi P9–P15 sudah dikuasai.</p>`, "Gambaran Besar"),
  cpp("Program Lengkap", "Nilai Kelas: Simpan, Urutkan, Cari", "nilai.cpp", PROGRAM, "Komentar menunjukkan pertemuan asalnya."),
  { type: "code", lang: "text", label: "Keluaran", title: "Hasil Program", code: KELUARAN.trim(), note: "Dicek dengan g++. Jalannya langkah demi langkah ada di tab Simulator." },
  akses,
  duelParam,
  A("Cara Menelusuri Kode di Kertas", `<p>Soal “apa output program ini” dikerjakan dengan tabel jejak, bukan dengan menebak:</p>
<ol>
<li>Tulis satu kolom untuk setiap variabel, dan satu baris untuk setiap putaran.</li>
<li>Cek kondisi <strong>sebelum</strong> badan loop. Tulis nilainya, termasuk cek terakhir yang false.</li>
<li>Untuk pertukaran, tulis isi array sesudah ketiga baris selesai.</li>
<li>Untuk rekursi, tulis pemanggilan ke bawah sampai base case, lalu hitung kembali ke atas.</li>
</ol>
<p>Contoh rekursi: <code>f(4)</code> dengan <code>return n + f(n-1)</code> dan base case <code>f(0) = 0</code> menjadi 4 + (3 + (2 + (1 + 0))) = 10.</p>`, "Cara Mengerjakan"),
  tbl("Selection atau Bubble", "Jejak pada Data Kecil {5, 2, 9, 1}", ["Sesudah putaran", "Selection sort", "Bubble sort"], jejak([5, 2, 9, 1]), [
    kol("Selection", 1, "Terkunci dari kiri", "Sesudah putaran pertama, nilai terkecil pasti ada di depan. Penukaran paling banyak satu kali per putaran."),
    kol("Bubble", 2, "Terkunci dari kanan", "Sesudah putaran pertama, nilai terbesar pasti ada di belakang. Penukaran bisa terjadi berkali-kali dalam satu putaran.")
  ], { notes: [{ title: "Cara mengenali di soal", text: "Lihat hasil putaran pertama. Yang terkecil sudah di depan: selection. Yang terbesar sudah di belakang: bubble." }] }),
  A("Memilih Cara Mencari", `<p>Tiga bentuk pencarian di modul berbeda pada <strong>syarat while</strong> dan <strong>pemeriksaan sesudahnya</strong>:</p>
<ul>
<li><strong>Biasa:</strong> <code>while (i &lt; n &amp;&amp; A[i] != K)</code>. Dua perbandingan per putaran, array tetap n tempat.</li>
<li><strong>Sentinel:</strong> <code>A[n] = K;</code> lalu <code>while (A[i] != K)</code>. Satu perbandingan per putaran, array butuh n + 1 tempat.</li>
<li><strong>Data sudah urut:</strong> <code>while (i &lt; n &amp;&amp; A[i] &lt; K)</code>. Bisa berhenti lebih awal, lalu periksa apakah <code>A[i] == K</code>.</li>
</ul>
<p>Ketiganya tetap O(n). Untuk data urut yang besar ada pencarian biner, dibahas di ${sda("pencarian-biner", "Pencarian Biner")}.</p>`, "Menggabungkan P13–P15"),
  tip("Kesalahan yang paling sering menghilangkan nilai", `<ul><li><strong>Batas loop.</strong> <code>i &lt;= n</code> membaca satu elemen di luar array.</li><li><strong>return −1 di dalam loop.</strong> Fungsi berhenti di elemen pertama yang tidak cocok.</li><li><strong>Menukar tanpa tmp.</strong> Salah satu data hilang.</li><li><strong>Rekursi tanpa base case.</strong> Program berhenti karena stack overflow.</li><li><strong>Lupa menyimpan nilai balik.</strong> <code>tambah(a);</code> tidak mengubah a.</li></ul>`, "warn"),
  rv("Cek Pemahaman", "Jawab Dulu, Baru Buka", [
    ["Kenapa n ikut dikirim ke fungsi, tidak cukup array-nya saja?", "Fungsi tidak tahu panjang array", "Yang dikirim hanya alamat awalnya, jadi <code>sizeof</code> di dalam fungsi tidak memberi ukuran array."],
    ["Banyaknya perbandingan selection sort untuk 6 data?", "15", "n(n − 1) / 2 = 6 × 5 / 2."],
    ["`int c[5] = {7, 3};` Berapa c[4]?", "0", "Elemen yang tidak diberi nilai diisi 0 kalau array diinisialisasi."],
    ["Object `t = s`, lalu `t.nilai = 95`. Apakah s.nilai berubah?", "Tidak", "Menyalin object berarti menyalin seluruh isinya."],
    ["`{4, 8, 2, 8}` dicari K = 8. Hasilnya?", "1", "Pencarian berhenti di kecocokan pertama."],
    ["Fungsi void tetapi hasilnya terasa di main. Kapan bisa?", "Saat parameternya array", "Atau saat mengubah variabel global."]
  ])
];
function jejak(d) {
  const s = d.slice(), b = d.slice(), n = d.length, r = [["Awal", d.join(" "), d.join(" ")]];
  for (let i = 0; i < n - 1; i++) {
    let m = i; for (let j = i + 1; j < n; j++) if (s[j] < s[m]) m = j;
    [s[i], s[m]] = [s[m], s[i]];
    for (let j = 0; j < n - 1 - i; j++) if (b[j + 1] < b[j]) [b[j], b[j + 1]] = [b[j + 1], b[j]];
    r.push([String(i + 1), `<strong>${s.slice(0, i + 1).join(" ")}</strong> | ${s.slice(i + 1).join(" ")}`, `${b.slice(0, n - 1 - i).join(" ")} | <strong>${b.slice(n - 1 - i).join(" ")}</strong>`]);
  }
  return r;
}

const cheatsheet = [
  tbl("Lembar Utama", "Sintaks yang Harus Bisa Ditulis Tanpa Contekan", ["Keperluan", "Kode"], [
    ["Array + isi awal", "`int a[5] = {10, 20, 30, 40, 50};`"],
    ["Kunjungi semua elemen", "`for (int i = 0; i < n; i++) cout << a[i];`"],
    ["Struct", "`struct Mahasiswa { string nama; int nilai; };`"],
    ["Array of struct", "`Mahasiswa kelas[4];` lalu `kelas[2].nilai = 60;`"],
    ["Prototipe", "`int cari(int A[], int n, int K);`"],
    ["Rekursi", "`if (n == 0) return 1; return n * faktorial(n - 1);`"],
    ["Tukar", "`tmp = a[i]; a[i] = a[j]; a[j] = tmp;`"],
    ["Cari", "`while (i < n && A[i] != K) i++;`"],
    ["Cari dengan sentinel", "`A[n] = K; while (A[i] != K) i++;`"]
  ]),
  tbl("Sorting dan Searching", "Empat Algoritma dalam Satu Tabel", ["Algoritma", "Cara kerja", "Perbandingan", "Ciri di soal"], [
    ["Selection sort", "Cari indeks terkecil, tukar sekali", "n(n − 1)/2", "Ada variabel <code>min</code>"],
    ["Bubble sort", "Bandingkan A[j] dan A[j+1]", "n(n − 1)/2", "Ada <code>j + 1</code> dan batas <code>n-2-i</code>"],
    ["Sequential search", "Periksa dari depan", "1 sampai n", "<code>i &lt; n &amp;&amp;</code>"],
    ["Dengan sentinel", "Taruh K di A[n]", "Separuh dari versi biasa per putaran", "<code>A[n] = K</code>"]
  ], [brs("Selection", 0, "Untuk 7 data: 21 perbandingan", "7 × 6 / 2 = 21, sama untuk bubble sort versi modul. Yang berbeda adalah banyaknya penukaran."), brs("Sentinel", 3, "Pemeriksaan terakhir", "i &lt; n berarti ketemu, i == n berarti yang cocok hanya sentinel.")]),
  tbl("Pasangan yang Mirip", "Bedanya dalam Satu Baris", ["Ini", "Itu", "Pembeda"], [
    ["Array", "Struct", "Tipe sama + indeks, atau tipe bebas + nama member"],
    ["Parameter formal", "Parameter aktual", "Di definisi, atau di pemanggilan"],
    ["Prototipe", "Definisi", "Diakhiri titik koma, atau punya tubuh { }"],
    ["Variabel lokal", "Variabel static", "Hilang saat fungsi selesai, atau nilainya dipertahankan"],
    ["return", "cout", "Memberi nilai ke pemanggil, atau mencetak ke layar"],
    ["Iterasi", "Rekursi", "Berhenti karena kondisi loop, atau karena base case"],
    ["Indeks", "Nilai", "Posisi elemen, atau isinya"]
  ]),
  tbl("Header", "Pustaka dan Fungsinya", ["Header", "Fungsi"], [
    ["`iostream`", "cout, cin"], ["`cstring` / `string.h`", "strcpy, strlen, strcat"], ["`cctype` / `ctype.h`", "islower, isupper, isdigit, tolower, toupper"], ["`cmath` / `math.h`", "sqrt, pow"], ["`string`", "Tipe string"]
  ]),
  tip("Kalau waktunya mepet", "<p>Latih tiga hal di kertas: jejak selection sort dan bubble sort untuk 4 atau 5 angka, sequential search yang ketemu dan yang tidak, serta satu fungsi rekursif. Ketiganya paling sering keluar sebagai soal telusur.</p>")
];

const simulator = [
  { type: "trace-lab", label: "Lab Algoritma • Program Lengkap", title: "Telusuri nilai.cpp Langkah demi Langkah", desc: "Fungsi dari program di Materi Lengkap, dengan tebakan di titik yang sering keliru.", tip: "Ini penelusuran yang sudah disiapkan, bukan compiler C++ sungguhan.", cases: LAB },
  algo("selection", [5, 2, 9, 1, 7], null, "Selection Sort dengan Angkamu Sendiri", "Isi angka dari soal latihan, lalu cocokkan dengan jejak yang kamu tulis di kertas."),
  algo("bubble", [5, 2, 9, 1, 7], null, "Bubble Sort dengan Data yang Sama", "Bandingkan isi array sesudah putaran pertama dengan selection sort di atas."),
  ex("Latihan 1 • Tebak Keluaran", "Tulis Hasilnya, Lalu Periksa", ["Kode", "Keluaran"], [
    ["`int a = 5; tambah(a); cout << a;`<br>`tambah(int x) { x = x + 10; return x; }`", [null, 5], "Nilai baliknya tidak disimpan, dan x hanya salinan."],
    ["`int hitung() { static int n = 0; n++; return n; }`<br>Dipanggil tiga kali, nilai balik terakhir?", [null, 3], "static mempertahankan n antarpanggilan."],
    ["`int f(int n) { if (n == 0) return 0; return n + f(n - 1); }`<br>`f(4)`", [null, 10], "4 + 3 + 2 + 1 + 0."],
    ["`int c[5] = {7, 3}; cout << c[1] + c[4];`", [null, 3], "c[1] = 3, c[4] = 0."],
    ["`Siswa s = {\"Ani\", 80}, t = s; t.nilai = 95; cout << s.nilai;`", [null, 80], "t salinan, s tidak ikut berubah."],
    ["`int d[6] = {4, 8, 2, 8, 1, 0}; int i = 0; while (d[i] != 8) i++; cout << i;`", [null, 1], "Berhenti di kecocokan pertama."],
    ["`cout << sizeof(d) / sizeof(d[0]);` untuk d di atas", [null, 6], "24 byte dibagi 4 byte."]
  ], { footer: "Semua keluaran dicek dengan g++ (int 4 byte)." }),
  det("Latihan 2 • Cari Bug", "Enam Baris, Enam Kesalahan", "Baca kodenya dulu, sebutkan akibatnya, baru klik untuk melihat perbaikannya.", ["Bagian", "Kode"], [
    ["Struct", "`struct Siswa { string nama; int nilai; }`"],
    ["Loop array 5 elemen", "`for (int i = 0; i <= 5; i++) cout << a[i];`"],
    ["Menukar", "`a[i] = a[j]; a[j] = a[i];`"],
    ["Akses member", "`kelas.nama[2] = \"Tono\";`"],
    ["Pencarian", "`for (…) { if (A[i] == K) return i; else return -1; }`"],
    ["Rekursi", "`int faktorial(int n) { return n * faktorial(n - 1); }`"]
  ], [
    [0, 1, "`struct Siswa { string nama; int nilai; };`", "Titik koma sesudah kurung tutup wajib. Tanpa itu program tidak bisa dikompilasi."],
    [1, 1, "`for (int i = 0; i < 5; i++) cout << a[i];`", "a[5] di luar array. Compiler menerimanya, tetapi nilai yang terbaca tidak bisa ditebak."],
    [2, 1, "`tmp = a[i]; a[i] = a[j]; a[j] = tmp;`", "Sesudah baris pertama, nilai lama a[i] sudah tertimpa. Kedua elemen menjadi sama."],
    [3, 1, "`kelas[2].nama = \"Tono\";`", "Pilih elemennya dulu dengan indeks, baru member-nya."],
    [4, 1, "`for (…) if (A[i] == K) return i;` lalu `return -1;` sesudah loop", "Yang salah hanya memeriksa A[0]."],
    [5, 1, "`if (n == 0) return 1; return n * faktorial(n - 1);`", "Tanpa base case, pemanggilan tidak pernah berhenti (stack overflow)."]
  ]),
  ex("Latihan 3 • Jejak Sorting", "Isi Array Sesudah Putaran Pertama", ["Data awal", "Algoritma", "Sesudah putaran pertama"], [[6, 8, 3, 1], [4, 9, 2, 7, 5]].flatMap(d => {
    const r = jejak(d)[1].map(x => x.replace(/<[^>]+>|\| /g, "")), tukar = [...d.slice(1), d[0]].join(" ");
    const pil = [...new Set([r[1], r[2], d.slice().sort((a, b) => a - b).join(" "), tukar])].sort();
    return [[d.join(" "), "Selection sort", [pil, r[1]], "Yang terkecil ditukar ke depan, sisanya tetap di tempat."], [d.join(" "), "Bubble sort", [pil, r[2]], "Yang terbesar terdorong ke belakang."]];
  }))
];

const flashcards = [
  K("Array of struct", "Cara membaca member nilai pada elemen ketiga array kelas?", "<code>kelas[2].nilai</code>: indeks dulu, baru titik."),
  K("Fungsi", "Kenapa fungsi pengurut boleh bertipe void?", "Parameter array menunjuk array milik pemanggil, jadi perubahannya langsung terlihat."),
  K("Fungsi", "Supaya nilai int di main berubah lewat fungsi?", "Simpan nilai baliknya: <code>a = tambah(a);</code>"),
  K("Rekursi", "Dua bagian wajib fungsi rekursif?", "Base case yang menghentikan, dan recursive case yang memanggil diri dengan nilai lebih kecil."),
  K("Sorting", "Cara membedakan selection dan bubble dari hasil putaran pertama?", "Terkecil sudah di depan: selection. Terbesar sudah di belakang: bubble."),
  K("Sorting", "Banyaknya perbandingan untuk n data?", "n(n − 1)/2. Untuk 5 data 10, untuk 7 data 21."),
  K("Searching", "Nilai balik sequential search?", "Indeks elemen pertama yang cocok, atau −1."),
  K("Searching", "Sentinel menghemat apa dan butuh apa?", "Menghemat satu perbandingan per putaran, butuh satu tempat cadangan di A[n]."),
  K("Searching", "Mencari di array of struct: apa yang dibandingkan?", "Satu member, misalnya <code>kelas[i].nilai != K</code>."),
  K("Tukar", "Tiga baris pertukaran?", "<code>tmp = a[i]; a[i] = a[j]; a[j] = tmp;</code>"),
  K("Variabel", "Lokal dan static?", "Keduanya ditulis di dalam fungsi, tetapi static mempertahankan nilainya antarpanggilan."),
  K("Batas", "Indeks terakhir array berukuran n?", "n − 1. Loop yang aman memakai <code>i &lt; n</code>.")
];

const lintas = [
  Q("Fungsi <code>void urutkan(int A[], int n)</code> tidak mengembalikan apa pun, tetapi array di main menjadi urut. Alasannya…", ["Parameter array merujuk array milik main", "void otomatis mengembalikan array", "A adalah variabel global", "n menyimpan hasilnya"], 0, "Isi array tidak disalin saat dikirim ke fungsi."),
  Q("Untuk <code>Mahasiswa kelas[30];</code>, penulisan yang benar untuk nama mahasiswa kelima adalah…", ["kelas[4].nama", "kelas[5].nama", "kelas.nama[4]", "kelas.nama[5]"], 0, "Elemen kelima berindeks 4, dan indeks ditulis sebelum titik."),
  Q("Data 6 4 9 2 menjadi 4 6 2 9 sesudah satu putaran. Algoritmanya…", ["Bubble sort", "Selection sort", "Sequential search", "Sentinel"], 0, "Nilai terbesar 9 terdorong ke belakang. Selection sort akan menghasilkan 2 4 9 6."),
  Q("Data 6 4 9 2 sesudah satu putaran selection sort (dari kecil ke besar) menjadi…", ["2 4 9 6", "4 6 2 9", "2 4 6 9", "4 6 9 2"], 0, "Terkecil (2) ditukar dengan elemen pertama (6)."),
  Q("Array sudah diurutkan, lalu dicari dengan sequential search. Indeks hasilnya bisa berbeda dari sebelum diurutkan karena…", ["Posisi elemen berubah saat diurutkan", "Nilai elemennya berubah", "Sentinel ikut dihitung", "Sequential search mulai dari belakang"], 0, "Yang dikembalikan adalah posisi pada tabel yang sedang dicari."),
  Q("<code>int f(int n) { if (n &lt;= 1) return 1; return n * f(n - 2); }</code> Nilai f(5) adalah…", ["15", "120", "10", "5"], 0, "5 × f(3) = 5 × 3 × f(1) = 15."),
  Q("Fungsi sentinel dipanggil dengan <code>int A[5]</code> yang kelima tempatnya sudah berisi data. Yang terjadi…", ["A[5] = K menulis di luar array", "Pencarian menjadi lebih cepat dan aman", "Compiler menolak programnya", "Nilai A[4] tertimpa"], 0, "Sentinel butuh satu tempat cadangan, jadi ukurannya minimal n + 1."),
  Q("Saat mengurutkan array of struct berdasarkan nilai, yang ditukar adalah…", ["Seluruh object", "Member nilai saja", "Member nama saja", "Indeksnya saja"], 0, "Kalau hanya nilainya yang ditukar, nama dan nilai tidak cocok lagi."),
  Q("Fungsi <code>rataRata(int A[], int n)</code> menghasilkan 82 untuk data 80 dan 85. Perbaikannya…", ["Bagi dengan 2.0 atau ubah jumlahnya ke float", "Tambahkan static", "Ganti A[] menjadi A", "Pakai rekursi"], 0, "165 / 2 dengan dua bilangan int membuang angka di belakang koma. Tipe pengembaliannya juga harus float atau double."),
  Q("Pernyataan yang benar tentang prototipe adalah…", ["Ditulis sebelum main dan diakhiri titik koma", "Berisi tubuh fungsi", "Hanya untuk fungsi void", "Menggantikan pemanggilan fungsi"], 0, "Dengan prototipe, definisi fungsinya boleh ditulis di bawah main.")
];

module.exports = {
  inti, LAB, PROGRAM, KELUARAN,
  hero: { title: "Simpan, Urutkan, lalu Cari", text: "Dari <strong>array</strong> dan <strong>struct</strong>, dibungkus dalam <strong>fungsi</strong>, sampai <strong>sorting</strong> dan <strong>sequential search</strong>." },
  materi, cheatsheet, simulator, flashcards, lintas,
  ringkasan: `🧩 SATU PROGRAM: array of struct → fungsi urutkan() → fungsi cari()
📍 kelas[2].nama = indeks dulu, baru titik • indeks terakhir n-1
📦 int disalin saat dikirim, array tidak • simpan nilai balik: a = tambah(a)
🔁 Selection: terkecil ke depan • Bubble: terbesar ke belakang • n(n-1)/2 perbandingan
🔎 Cari: hasilnya indeks atau -1 • sentinel butuh n+1 tempat, cek i < n sesudah loop
🐞 Bug langganan: i <= n, tukar tanpa tmp, return -1 di dalam loop, rekursi tanpa base case`
};
