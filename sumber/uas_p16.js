// Pertemuan 16 = UAS untuk semua matkul.
// Halaman ini disusun dari pertemuan yang sudah ada di Sinau: judul, peta materi, tabel ringkas, rangkuman WhatsApp,
// dan bank soal mengikuti CAKUPAN di bawah. Pertemuan yang ditambahkan belakangan (mis. P12) ikut masuk sendiri.
// Isi tulisan tangan per matkul (materi, cheat sheet, simulator, flashcard, soal lintas) ada di uas_<matkul>.js.

// Cakupan bawaan: P9 dan seterusnya. Kalau cakupan ujiannya lain, cukup ubah angka ini,
// atau isi khusus satu matkul, mis. { "aik": 1 } untuk seluruh semester.
const CAKUPAN = { dari: 9, khusus: {} };

const { diagram, svg, box, arrow } = require("./svg.js");
const { tip, tbl } = require("./uas_util.js");
const ISI = {
  "sif002-basis-data": require("./uas_bd.js"),
  "pemrograman-web-dinamis": require("./uas_pwd.js"),
  "algoritma-pemrograman": require("./uas_alp.js"),
  "dasar-sistem-informasi": require("./uas_dsi.js"),
  "aik": require("./uas_aik.js"),
  "bahasa-indonesia": require("./uas_bindo.js"),
  "bahasa-inggris": require("./uas_bing.js")
};
const UJIAN = [8, 16];
const polos = s => String(s || "").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const tautan = (c, m, teks) => `<a href="#/c/${c.id}/m/${m.id}">${teks}</a>`;
// 9,10,11,13 → "P9–P11 dan P13"
const rentang = ns => {
  const g = [];
  ns.forEach(n => { const a = g[g.length - 1]; if (a && a[1] === n - 1) a[1] = n; else g.push([n, n]); });
  const t = g.map(([a, b]) => (a === b ? `P${a}` : `P${a}–P${b}`));
  return t.length > 1 ? t.slice(0, -1).join(", ") + " dan " + t[t.length - 1] : t[0] || "";
};
// Judul dipecah menjadi paling banyak tiga baris supaya muat di kotak diagram
const lipat = (s, lebar) => {
  const out = [""];
  polos(s).replace(/\|/g, "/").split(" ").forEach(w => { const a = out[out.length - 1]; if (a && (a + " " + w).length > lebar) out.push(w); else out[out.length - 1] = a ? a + " " + w : w; });
  return (out.length > 3 ? [...out.slice(0, 2), out[2].replace(/[,:]?$/, "…")] : out).join("|");
};

function buat(c) {
  const isi = ISI[c.id], dari = CAKUPAN.khusus[c.id] || CAKUPAN.dari;
  const ms = c.meetings.filter(m => m.nomor >= dari && !UJIAN.includes(m.nomor)).sort((a, b) => a.nomor - b.nomor);
  const ada = ms.map(m => m.nomor), kosong = [];
  for (let n = dari; n < 16; n++) if (!UJIAN.includes(n) && !ada.includes(n)) kosong.push(n);
  const inti = m => (isi.inti && isi.inti[m.nomor]) || {};
  const ringkas = m => inti(m).inti || (m.hero && (m.hero.text || m.hero.title)) || m.judul;
  const p8 = c.meetings.find(m => m.nomor === 8);
  const teksRentang = rentang(ada);

  const cakupan = tip("Yang diulas di halaman ini", `<p>Halaman ini mengulas <strong>${teksRentang}</strong>, yaitu materi sesudah UTS. Cakupan resminya mengikuti pengumuman dosen.${p8 ? ` Kalau UAS juga mencakup materi sebelum UTS, buka ${tautan(c, p8, "ulasan P8")}.` : ""}</p>${kosong.length ? `<p>${rentang(kosong)} belum ada materinya di sini, jadi belum ikut diulas.</p>` : ""}`, "info");

  const kolom = 4, w = 154, h = 78, gx = 26, gy = 14, tones = ["indigo", "sky", "emerald", "amber", "rose", "violet", "slate"];
  const baris = Math.ceil(ms.length / kolom), pos = i => [6 + (i % kolom) * (w + gx), 6 + Math.floor(i / kolom) * (h + gy)];
  const peta = diagram({
    label: "Peta Materi", title: "Urutan Materi Menuju UAS", desc: "Klik satu kotak untuk melihat intinya, lalu buka pertemuannya kalau masih ragu.", minw: 620,
    svg: svg(6 * 2 + kolom * w + (kolom - 1) * gx, 12 + baris * h + (baris - 1) * gy,
      ms.map((m, i) => { const [x, y] = pos(i); return box(x, y, w, h, `P${m.nomor}|${lipat(inti(m).label || m.judul, 19)}`, tones[i % tones.length], m.id, { size: 12.5 }); }).join("") +
      ms.slice(1).map((m, i) => { const [x1, y1] = pos(i), [x2, y2] = pos(i + 1); return y1 === y2 ? arrow(x1 + w + 1, y1 + h / 2, x2 - 3, y2 + h / 2) : ""; }).join("")),
    parts: ms.map(m => ({ id: m.id, label: `P${m.nomor}`, title: m.judul, text: `${ringkas(m)}${inti(m).awas ? `<br><strong>Sering tertukar:</strong> ${inti(m).awas}` : ""}<br>${tautan(c, m, `Buka P${m.nomor}`)}` }))
  });
  const tabel = tbl("Ringkasan per Pertemuan", "Inti dan Jebakan Tiap Pertemuan", ["Pertemuan", "Yang harus bisa dijelaskan", "Sering tertukar"],
    ms.map(m => [`${tautan(c, m, `P${m.nomor}`)}<br>${polos(inti(m).label || m.judul)}`, ringkas(m), inti(m).awas || "Lihat cheat sheet pertemuannya."]));

  // Bank soal: soal tiap pertemuan apa adanya (diberi awalan [Pn]), ditambah soal yang menggabungkan beberapa pertemuan
  const kunci = q => polos(q.q).replace(/^\[P\d+\]\s*/, "").toLowerCase() + "|" + q.opts.map(polos).sort().join("|");
  const lihat = new Set(), bank = [];
  ms.forEach(m => m.quiz.forEach(q => {
    const k = kunci(q); if (lihat.has(k)) return; lihat.add(k);
    const s = JSON.parse(JSON.stringify(q)); delete s.topic;
    if (!/^\[P\d+\]/.test(s.q)) s.q = `[P${m.nomor}] ${s.q}`;
    bank.push(s);
  }));

  return {
    lintas: isi.lintas,
    meeting: {
      id: "p16", nomor: 16, judul: `UAS: Ulasan Materi P${ada[0]}–P${ada[ada.length - 1]}`, ujian: "UAS",
      hero: { badge: `Ujian Akhir Semester • ${c.nama}`, title: isi.hero.title, text: `${isi.hero.text} Mengulas <strong>${teksRentang}</strong> dengan ${bank.length + isi.lintas.length} soal latihan.` },
      materi: [cakupan, peta, tabel, ...isi.materi],
      cheatsheet: isi.cheatsheet,
      simulator: isi.simulator,
      flashcards: isi.flashcards,
      quiz: bank,
      ringkasan: `*RANGKUMAN UAS ${polos(c.nama).toUpperCase()} (${teksRentang})*\n${ms.map(m => `📌 P${m.nomor} ${polos(inti(m).label || m.judul)}: ${polos(inti(m).wa || ringkas(m))}`).join("\n")}\n\n${isi.ringkasan}`
    }
  };
}

// Dipanggil build.js setelah semua pertemuan dan materinya terpasang
module.exports = (lib, spread) => Object.keys(ISI).forEach((id, i) => {
  const c = lib.find(x => x.id === id);
  if (!c) throw new Error("uas_p16: matkul " + id + " tidak ditemukan");
  const { meeting, lintas } = buat(c);
  // Hanya soal lintas yang diacak posisinya; soal per pertemuan sudah diacak di pertemuan asalnya
  meeting.quiz = spread({ quiz: JSON.parse(JSON.stringify(lintas)) }, i * 3 % 10).quiz.concat(meeting.quiz);
  c.meetings.push(meeting);
});
module.exports.CAKUPAN = CAKUPAN;
