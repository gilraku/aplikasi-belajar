# DESIGN.md: Sistem Desain Sinau

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## 1. Identitas & Karakter Produk

**Sinau** adalah aplikasi belajar interaktif untuk mahasiswa PJJ Sistem Informasi. Bahasa visualnya berangkat dari metafora **buku catatan mahasiswa**: permukaan kertas hangat, tulisan tinta gelap yang tenang, aksen tinta hijau tua untuk aksi utama, dan sorotan stabilo kuning untuk menandai hal penting.

- **Motif identitas:** coretan stabilo (`#ffe14d`) di belakang wordmark `sinau`, nomor pertemuan di beranda, hasil pencarian cepat, dan baris kode aktif.
- **Prinsip tata letak:** berbasis kebutuhan konten belajar (Peta Belajar, Materi Lengkap, Visual Cheat Sheet, Simulator, Flashcard 3D, dan Kuis), tanpa bagian dekoratif atau metrik fiktif.

## 2. Palet Warna (Terverifikasi WCAG AA >= 4,5:1)

### Mode Terang (Default: Kertas Catatan)
| Peran | Token / Hex | Rasio Kontras |
|---|---|---|
| Latar utama (`paper`) | `#fbfbf8` | Dasar |
| Permukaan kartu / modal | `#ffffff` | Dasar |
| Teks utama (`ink`) | `#17202a` | 15,87:1 di atas `#fbfbf8` |
| Teks sekunder (`slate-600`) | `#475569` | 7,31:1 di atas `#fbfbf8` |
| Aksi utama (`indigo-600` kustom) | `#1f5c52` | 7,75:1 dengan teks `#ffffff` |
| Aksen stabilo | `#ffe14d` | 12,64:1 dengan teks `#17202a` |
| Sukses / Peringatan / Galat solid | `#047857` / `#b45309` / `#e11d48` | 5,48:1 / 5,02:1 / 4,70:1 dengan teks `#ffffff` |
| Fokus keyboard (`--focus`) | `#1f5c52` | Outline 3px, offset 2px |

### Mode Gelap (Catatan Malam: `html.dark`)
| Peran | Token / Hex | Rasio Kontras |
|---|---|---|
| Latar utama | `#13191f` | Dasar |
| Permukaan kartu / modal | `#1b232b` | Dasar |
| Permukaan sekunder | `#232d37` | Dasar |
| Garis batas | `#334150` | Pemisah struktural |
| Teks utama | `#ecebe4` | 14,81:1 di atas `#13191f`, 13,29:1 di atas `#1b232b` |
| Teks sekunder | `#a3b1be` | 8,08:1 di atas `#13191f`, 7,25:1 di atas `#1b232b` |
| Teks tautan / aksen | `#7fdcd2` | 11,02:1 di atas `#13191f`, 9,89:1 di atas `#1b232b` |
| Stabilo | `#ffe14d` dengan teks `#13191f` | 13,59:1 |
| Fokus keyboard (`--focus`) | `#ffe14d` | 12,20:1 di atas `#1b232b` |

Catatan: diagram SVG dengan warna isian kertas tetap diletakkan di dalam bingkai terang lembut (`#f5f4ee`) saat mode gelap agar label dan garis diagram tetap terbaca jelas.

## 3. Tipografi

- **Teks bacaan:** `Atkinson Hyperlegible`, dipilih karena karakter hurufnya mudah dibedakan (misalnya `I`, `l`, `1`, `0`, `O`) sehingga nyaman untuk sesi belajar panjang.
- **Judul & penanda:** `Bricolage Grotesque`, memberi karakter editorial buku catatan yang hangat tanpa kehilangan ketegasan hierarki.
- **Kode & angka tabel:** `JetBrains Mono` dengan `font-variant-ligatures: none` agar operator pemrograman (`===`, `>=`, `!=`, `<!--`) tampil persis seperti simbol aslinya.
- **Teks Arab (AIK):** `Amiri` dengan `dir="rtl"` dan `lang="ar"`.

## 4. Radius, Elevasi, & Gerak

- **Radius:** `12px` (`rounded-xl`) untuk tombol dan input, `16px` (`rounded-2xl`) untuk kartu konten dan modal, `6px` untuk sel Peta Belajar. Tidak membuat seluruh elemen berbentuk pil.
- **Elevasi:** kartu duduk datar dengan garis batas tipis (`1px`). Bayangan tegas offset (`3px 3px 0`) hanya dipakai pada interaksi dropdown dan kontrol lab; `backdrop-blur` hanya dipakai di header sticky dan backdrop `<dialog>`.
- **Gerak (`MOTION 1`):** transisi halus hanya untuk umpan balik interaksi (hover, flip kartu 3D, sorotan pencarian sesaat). Tidak ada animasi loop tanpa henti; seluruh gerak non-esensial berhenti saat `prefers-reduced-motion: reduce`.

## 5. Responsivitas & Aksesibilitas

- **Breakpoint berbasis konten:** mobile (`< 640px`), tablet (`640px` sampai `1023px`, dropdown header membungkus rapi tanpa overflow), desktop (`>= 1024px`, satu baris header penuh).
- **Target sentuh:** minimal `44x44px` pada kontrol utama mobile.
- **Keyboard & semantik:** tautan lewati navigasi (`Skip link`), urutan heading berjenjang (`H1 -> H2 -> H3`), `cursor: pointer` di layer dasar, label aksesibel pada semua input/select, ikon dekoratif `aria-hidden="true"`, serta kartu flashcard dan modal yang dapat dioperasikan penuh lewat keyboard.
