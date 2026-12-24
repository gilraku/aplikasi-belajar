// Kerjakan setiap item dengan beberapa halaman browser sekaligus, supaya tes tidak menunggu satu per satu.
// buka() menyiapkan satu halaman, kerja(halaman, item, indeks) memeriksa satu item, tutup(halaman) membereskannya.
// Galat di kerja() tetap dilempar, jadi tes gagal seperti kalau dikerjakan berurutan.
export const PEKERJA = Math.max(1, +process.env.PEKERJA || 4);
export async function paralel(items, { buka, kerja, tutup = async () => {}, n = PEKERJA }) {
  let i = 0;
  const pekerja = async () => {
    const h = await buka();
    try { while (i < items.length) { const k = i++; await kerja(h, items[k], k); } } finally { await tutup(h); }
  };
  const hasil = await Promise.allSettled(Array.from({ length: Math.min(n, items.length) }, pekerja));
  const gagal = hasil.find(h => h.status === 'rejected');
  if (gagal) throw gagal.reason;
}
