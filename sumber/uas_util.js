// Pembuat blok singkat untuk halaman UAS (P16). Dipakai uas_<matkul>.js dan uas_p16.js.
const A = (title, html, label) => ({ type: "article", label, title, html });
const tip = (heading, html, tone) => ({ type: "callout", tone: tone || "tip", heading, html });
const tbl = (label, title, headers, rows, modes, extra) => ({ type: "table", label, title, headers, rows, modes: modes || [], ...(extra || {}) });
const brs = (label, row, title, text) => ({ label, target: "row", row, title, text });
const kol = (label, col, title, text) => ({ label, target: "col", col, title, text });
const rv = (label, title, items) => ({ type: "reveal", label, title, items: items.map(([prompt, answer, reason]) => ({ prompt, answer, reason })) });
const code = (label, title, isi, note, lang) => ({ type: "code", label, title, lang: lang || "sql", code: isi, note });
// Latihan pilih/isi: baris = [sel, sel, …, [pilihan | null, jawaban], penjelasan]
const ex = (label, title, headers, baris, extra) => ({
  type: "exercise", label, title, headers, ...(extra || {}),
  rows: baris.map(b => ({
    cells: b.filter((x, i) => i < b.length - 1 && !Array.isArray(x)),
    fields: b.filter(Array.isArray).map(([options, answer]) => (options ? { options, answer } : { answer })),
    ok: "✓ " + b[b.length - 1]
  }))
});
const det = (label, title, desc, headers, rows, bugs, rules) => ({ type: "detective", label, title, desc, rules, headers, rows, bugs: bugs.map(([row, col, fixed, explain]) => ({ row, col, fixed, explain })) });
const K = (tag, q, a) => ({ tag, q, a });
const Q = (q, opts, ans, exp) => ({ topic: "Lintas pertemuan", q, opts, ans, exp });
module.exports = { A, tip, tbl, brs, kol, rv, code, ex, det, K, Q };
