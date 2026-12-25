// Pembantu penulisan materi Bahasa Inggris P9–P15 (menuju UAS)
const Q = (q, opts, ans, exp) => ({ q, opts, ans, exp });
// Latihan pilihan: rows = [kalimat, jawaban, penjelasan?]
const ex = (label, title, headers, opts, rows, preview) => ({ type: "exercise", label, title, preview, headers, rows: rows.map(([c, a, h]) => ({ cells: [c], fields: [{ options: opts, answer: a }], ok: "✓ " + (h || "Benar!") })) });
// Latihan ketik: jawaban boleh daftar beberapa bentuk yang sama benarnya
const free = (label, title, preview, rows) => ({ type: "exercise", label, title, preview, headers: ["Soal", "Jawaban"], rows: rows.map(([c, a, ok]) => ({ cells: [c], fields: [{ answer: a, placeholder: "ketik jawaban" }], ok: "✓ " + (ok || "Benar!") })) });
const A = (title, html, label) => ({ type: "article", label, title, html });
const tip = (heading, html, tone) => ({ type: "callout", tone: tone || "tip", heading, html });
const say = (label, title, items, cols) => ({ type: "say", label, title, cols, items: items.map(x => ({ en: x[0], id: x[1], note: x[2] })) });
const T = (label, title, headers, rows, modes) => ({ type: "table", label, title, headers, rows, modes });
const F = (tag, q, a) => ({ tag, q, a });
module.exports = { Q, ex, free, A, tip, say, T, F };
