// Dasar-dasar Sistem Informasi — Pertemuan 9: Internet, Intranet, & Extranet (sumber: modul BAB 8)
const NET = ["LAN", "MAN", "WAN"];
const LAY = ["E-Mail", "Telnet", "FTP", "Usenet / Newsgroup", "Chatroom", "Video conferencing", "Content Streaming", "Internet Telephony (VoIP)", "VPN"];
const JRG = ["Internet", "Intranet", "Extranet"];

const Q = [
  ["ARPANET adalah singkatan dari …", ["Advanced Research Project Agency Network", "Advanced Research Project Agen Network", "Admission Research Project Agency Network", "Administration Reconciliation Project Agency Network", "Advanced Research Program Agency Network"], 0, "Cikal bakal internet oleh pemerintah AS. <em>(Latihan 2 modul no. 1)</em>", ["Benar.", "Kurang huruf y pada Agency.", "Bukan Admission.", "Bukan Administration Reconciliation.", "Bukan Program."]],
  ["Berikut ini adalah contoh dari layanan internet menurut modul, KECUALI …", ["E-Mail", "Telnet", "FTP (File Transfer Protocol)", "Usenet", "Newschat"], 4, "Layanan di modul: E-Mail, Telnet, FTP, Usenet & Newsgroup, Chatroom, Video conferencing, Content Streaming, Internet Telephony, VPN. <em>(Latihan 2 modul no. 2)</em>", ["Ada.", "Ada.", "Ada.", "Ada.", "Benar, pengecoh gabungan Newsgroup + Chatroom."]],
  ["Internal corporate network yang dibangun dengan menggunakan standar dan fasilitas Internet dan World Wide Web sering disebut dengan …", ["Internet", "Intranet", "Externet", "Extranet", "Telnet"], 1, "Khusus untuk internal karyawan perusahaan. <em>(Latihan 2 modul no. 3)</em>", ["Jaringan publik global.", "Benar.", "Istilah pengecoh.", "Intranet yang memakai fasilitas komunikasi publik.", "Layanan log-on jarak jauh."]],
  ["Intranet yang menggunakan fasilitas komunikasi publik (public communication facilities) atau public internet disebut …", ["Internet", "Intranet", "Externet", "Extranet", "Telnet"], 3, "Umumnya memakai VPN dengan tunneling, firewall, dan encoding data. <em>(Latihan 2 modul no. 4)</em>", ["Jaringan publik umum.", "Hanya internal perusahaan.", "Istilah pengecoh.", "Benar.", "Layanan log-on jarak jauh."]],
  ["Kepanjangan dari HTML adalah …", ["HyperText Markup Language", "HyperText Marshup Language", "Hyper Markup Language", "HyperText Markup License", "HyperText Mining Language"], 0, "Bahasa markup penyusun dokumen hypertext Web. <em>(Latihan 2 modul no. 5; modul menulis typo “Langguage”)</em>", ["Benar.", "Bukan Marshup.", "Kurang kata Text.", "Bukan License.", "Bukan Mining."]],
  ["Saat ARPANET dipecah menjadi dua tugas pokok, jaringan yang menangani keperluan militer disebut …", ["MILNET", "DARPA", "USENET", "INTRANET", "EXTRANET"], 0, "MILNET untuk militer; ARPANET baru (lebih kecil) untuk non-militer seperti universitas.", ["Benar.", "Gabungannya disebut DARPA Internet.", "Layanan diskusi daring.", "Jaringan internal perusahaan.", "Intranet lewat jaringan publik."]],
  ["Jaringan yang memiliki cakupan lokal (antar ruangan/gedung), cepat, serta biaya pemasangan dan perawatan terjangkau adalah …", ["LAN (Local Area Network)", "MAN (Metropolitan Area Network)", "WAN (Wide Area Network)", "Extranet", "VPN"], 0, "Kelemahan LAN: cakupan wilayah terbatas (sempit).", ["Benar.", "Cakupan antar kota, butuh operator.", "Cakupan antar negara, kabel fiber optic.", "Intranet via jaringan publik.", "Layanan koneksi aman."]],
  ["Jaringan dengan cakupan paling luas hingga antar negara yang umumnya memakai kabel fiber optic adalah …", ["WAN (Wide Area Network)", "LAN (Local Area Network)", "MAN (Metropolitan Area Network)", "Intranet", "Telnet"], 0, "Kelemahan WAN: biaya mahal dan lebih rentan pencurian data.", ["Benar.", "Cakupan ruangan/gedung.", "Cakupan antar kota.", "Internal perusahaan.", "Layanan log-on."]],
  ["Layanan internet untuk menyalin atau memindahkan data/berkas dari satu komputer ke komputer lain secara elektronik adalah …", ["FTP (File Transfer Protocol)", "Telnet", "Usenet", "Content Streaming", "VoIP"], 0, "", ["Benar.", "Log-on komputer lain.", "Diskusi berkelompok.", "Multimedia real-time.", "Telepon lewat internet."]],
  ["Layanan transmisi percakapan telepon melalui internet yang lebih populer disebut VoIP (Voice over IP) adalah …", ["Internet Telephony", "Chatroom", "Content Streaming", "Video conferencing", "Telnet"], 0, "", ["Benar.", "Percakapan teks/suara di ruang chat.", "Siaran multimedia continuous.", "Komunikasi visual dan suara simultan.", "Log-on jarak jauh."]],
  ["World Wide Web (WWW) awalnya dikembangkan oleh Tim Berners-Lee di …", ["CERN (dekat Geneva)", "Stanford Research Institute", "University of Utah", "Departemen Pertahanan AS", "Microsoft"], 0, "CERN = The European Organization for Nuclear Research.", ["Benar.", "Salah satu dari 4 situs awal ARPANET.", "Salah satu dari 4 situs awal ARPANET.", "Penggagas ARPANET.", "Pengembang ASP."]],
  ["Protokol yang digunakan sebagai bentuk komunikasi antara Web dan Browser adalah …", ["HTTP (HyperText Transfer/Transport Protocol)", "FTP", "PPTP", "WAP", "UTP"], 0, "", ["Benar.", "Transfer berkas.", "Protokol VPN di modul.", "Protokol ponsel untuk WML.", "Jenis kabel di LAN."]],
  ["Standar dokumen Web yang memungkinkan pembuatnya membuat tag sendiri (tidak harus predefined) adalah …", ["XML (Extensible Markup Language)", "CSS", "WML", "ASP", "HTML"], 0, "Dikembangkan karena HTML dinilai kurang fleksibel.", ["Benar.", "Memperbaiki presentasi halaman web.", "Web untuk mobile phone dengan WAP.", "Bahasa server-side Microsoft.", "Tag-nya predefined."]],
  ["Teknologi pengamanan yang biasanya dipakai pada Extranet untuk melindungi pengiriman data di jaringan publik adalah …", ["VPN dengan tunneling, firewall, serta pengkodean (encoded & decoded)", "Kabel UTP dan hub tanpa kata sandi", "Telnet pada area publik", "Usenet dan Newsgroup", "WML dan WAP"], 0, "", ["Benar.", "Perangkat LAN lokal.", "Akses publik tanpa enkripsi.", "Forum diskusi.", "Teknologi web ponsel lama."]]
];

module.exports = {
  id: "p9",
  nomor: 9,
  judul: "Internet, Intranet, & Extranet",
  ujian: "UAS",
  hero: {
    badge: "Materi 9 • Dasar-dasar SI (BAB 8)",
    title: "Dari ARPANET ke Internet, Intranet, dan Extranet",
    text: "Pahami <strong>sejarah ARPANET</strong>, perbandingan <strong>LAN, MAN, WAN</strong>, <strong>9 layanan internet</strong>, <strong>World Wide Web &amp; standar teknologi Web</strong>, serta beda <strong>Intranet vs Extranet</strong>."
  },
  cheatsheet: [
    {
      type: "flow",
      label: "Interaktif 1 • Sejarah Singkat Internet",
      title: "Dari Proyek Militer ke Internet Global",
      items: [
        "1969: ARPANET hubungkan 4 situs AS (UCSB, SRI, UCLA, Utah)",
        "Dipecah: MILNET (militer) + ARPANET baru (universitas/non-militer)",
        "Gabungan keduanya: DARPA Internet → disederhanakan jadi Internet",
        "1970-an: interkoneksi jaringan & software antarjaringan",
        "Awal 1980-an: perusahaan bisnis mulai memakai Internet"
      ],
      highlight: 1,
      note: "➕ Koreksi modul: kalimat awal modul menulis 1979 (typo), lalu menyebut 1969 di kalimat berikutnya. Tahun beroperasinya ARPANET yang tepat adalah <strong>1969</strong>."
    },
    {
      type: "table",
      label: "Interaktif 2 • LAN, MAN, WAN",
      title: "Perbandingan Jaringan Berdasarkan Sebaran Wilayah",
      headers: ["Jenis", "Cakupan & Teknologi", "Kelebihan", "Kekurangan"],
      rows: [
        ["LAN (Local Area Network)", "Lokal (antar ruangan/gedung); kabel UTP, hub, router", "Akses cepat; biaya pasang & rawat terjangkau (tak perlu ahli)", "Cakupan wilayah sempit/terbatas"],
        ["MAN (Metropolitan Area Network)", "Antar kota; butuh operator penghubung", "Cakupan lebih luas; keamanan (<em>security</em>) cukup baik", "Biaya operasi mahal; perbaikan rumit & lama"],
        ["WAN (Wide Area Network)", "Antar negara; teknologi canggih (<em>fiber optic</em>)", "Tukar informasi sangat luas; mudah kembangkan bisnis", "Biaya pasang & rawat mahal; rentan pencurian data"]
      ],
      modes: [
        { label: "Kata kunci soal", target: "none", title: "Bedakan cepat", text: "Ruangan/gedung + UTP → <strong>LAN</strong> • Antar kota + butuh operator → <strong>MAN</strong> • Antar negara + fiber optic → <strong>WAN</strong>." }
      ]
    },
    {
      type: "cards",
      label: "Interaktif 3 • 9 Layanan Internet",
      title: "Layanan di Modul BAB 8",
      cols: 3,
      items: [
        { badge: "E-Mail", tone: "sky", title: "Electronic Mail", text: "Kirim teks, suara, gambar ke pengguna lain." },
        { badge: "Telnet", tone: "slate", title: "Remote Log-on", text: "Log-on komputer lain & akses data area publik." },
        { badge: "FTP", tone: "indigo", title: "File Transfer Protocol", text: "Copy/pindah data antar komputer secara elektronik." },
        { badge: "Usenet", tone: "violet", title: "Usenet & Newsgroup", text: "Diskusi online berkelompok per topik." },
        { badge: "Chatroom", tone: "emerald", title: "Percakapan Real-time", text: "2+ user bercakap teks/suara online & real-time." },
        { badge: "Video Conf.", tone: "amber", title: "Video Conferencing", text: "Komunikasi visual & suara secara simultan." },
        { badge: "Streaming", tone: "rose", title: "Content Streaming", text: "Transfer multimedia real-time & continuous." },
        { badge: "VoIP", tone: "sky", title: "Internet Telephony", text: "Transmisi percakapan telepon lewat internet." },
        { badge: "VPN", tone: "indigo", title: "Virtual Private Network", text: "Koneksi aman 2 node lewat internet (protokol PPTP)." }
      ]
    },
    {
      type: "table",
      label: "Interaktif 4 • World Wide Web",
      title: "HTML dan 8 Standar/Teknologi Web di Modul",
      headers: ["Teknologi", "Kepanjangan / Pembuat", "Fungsi Utama"],
      rows: [
        ["HTML", "HyperText Markup Language", "Membuat dokumen hypertext memakai instruksi <em>tags</em>"],
        ["XML", "Extensible Markup Language", "Tag tidak harus predefined (bisa buat tag sendiri); lebih fleksibel"],
        ["XHTML", "Extensible HTML", "Gabungan HTML dan XML"],
        ["CSS", "Cascading Style Sheets", "Memperbaiki presentasi/tampilan halaman web"],
        ["DHTML", "Dynamic HTML", "Mempresentasikan isi web secara dinamis"],
        ["WML", "Wireless Markup Language", "Web untuk ponsel memakai protokol WAP"],
        ["PHP", "Hypertext Preprocessor (The PHP Group)", "<em>Server-side</em>, open source & gratis, membuat Dynamic Web Pages"],
        ["ASP", "Active Server Pages (Microsoft)", "Serupa PHP, umumnya dikembangkan dengan VBScript"],
        ["Java", "Applet & JavaScript", "Program/skrip yang dijalankan di browser (➕ JS bukan bagian dari bahasa Java)"]
      ],
      modes: [
        { label: "Penemu Web", target: "none", title: "Tim Berners-Lee di CERN", text: "Web berarsitektur <strong>client-server</strong> (definisi Laudon). Browser menampilkan dokumen hypertext; komunikasi Web–Browser memakai protokol <strong>HTTP</strong>." }
      ]
    },
    {
      type: "choices",
      label: "Interaktif 5 • Intranet vs Extranet",
      title: "Klik untuk Membandingkan",
      style: "pills",
      options: [
        { label: "Intranet", tone: "indigo", badge: "Internal Perusahaan", title: "Internal Corporate Network",
          text: "Dibangun dengan standar & fasilitas Internet + WWW agar <strong>karyawan</strong> mudah mengakses <em>corporate information</em> lewat browser.",
          note: "Memudahkan pengembangan lanjutan seperti Workgroup Computing dan Knowledge Management System." },
        { label: "Extranet", tone: "amber", badge: "Intranet + Jaringan Publik", title: "Intranet Memakai Fasilitas Komunikasi Publik",
          text: "Intranet yang melintasi fasilitas komunikasi publik / <em>public internet</em> untuk terhubung dengan pihak luar tertentu (mitra/cabang).",
          note: "Memakai <strong>VPN (tunneling)</strong>, wajib diperkuat <strong>firewall</strong> dan pengkodean (<em>encoded &amp; decoded</em>)." }
      ]
    }
  ],
  simulator: [
    {
      type: "exercise",
      label: "Permainan 1 • Sebaran Wilayah",
      title: "LAN, MAN, atau WAN?",
      headers: ["Kasus", "Jenis Jaringan"],
      rows: [
        { cells: ["30 komputer di laboratorium kampus dihubungkan dengan kabel UTP dan router"], fields: [{ options: NET, answer: "LAN" }], ok: "✓ Cakupan ruangan/gedung." },
        { cells: ["Jaringan antar kantor cabang bank di beberapa kota yang membutuhkan operator"], fields: [{ options: NET, answer: "MAN" }], ok: "✓ Cakupan antar kota." },
        { cells: ["Koneksi kantor pusat Jakarta dengan cabang Tokyo dan London memakai kabel fiber optic"], fields: [{ options: NET, answer: "WAN" }], ok: "✓ Cakupan antar negara." },
        { cells: ["Jaringan biaya perawatan terjangkau tanpa perlu tenaga profesional khusus"], fields: [{ options: NET, answer: "LAN" }], ok: "✓ Kelebihan LAN di modul." }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 2 • Layanan Internet",
      title: "Cocokkan Kebutuhan dengan Layanannya",
      headers: ["Aktivitas", "Layanan"],
      rows: [
        { cells: ["Mengunggah file situs web dari laptop ke komputer server secara elektronik"], fields: [{ options: LAY, answer: "FTP" }], ok: "✓ File Transfer Protocol." },
        { cells: ["Menonton siaran langsung seminar di internet secara real-time dan berkelanjutan"], fields: [{ options: LAY, answer: "Content Streaming" }], ok: "✓" },
        { cells: ["Menghubungkan 2 node kantor dengan jalur aman (PPTP) melewati internet"], fields: [{ options: LAY, answer: "VPN" }], ok: "✓ Virtual Private Network." },
        { cells: ["Melakukan panggilan telepon suara lewat jaringan internet"], fields: [{ options: LAY, answer: "Internet Telephony (VoIP)" }], ok: "✓" },
        { cells: ["Berdiskusi daring berkelompok pada topik tertentu di forum berita"], fields: [{ options: LAY, answer: "Usenet / Newsgroup" }], ok: "✓" },
        { cells: ["Log-on ke komputer lain dari jarak jauh untuk mengakses data area publik"], fields: [{ options: LAY, answer: "Telnet" }], ok: "✓" }
      ]
    },
    {
      type: "exercise",
      label: "Permainan 3 • Jaringan Organisasi",
      title: "Internet, Intranet, atau Extranet?",
      headers: ["Skenario", "Jenis"],
      rows: [
        { cells: ["Portal internal perusahaan tempat karyawan mengakses SOP dan info SDM lewat browser"], fields: [{ options: JRG, answer: "Intranet" }], ok: "✓ Internal corporate network." },
        { cells: ["Sistem pemesanan yang menghubungkan intranet pabrik dengan pemasok luar lewat internet publik + VPN + firewall"], fields: [{ options: JRG, answer: "Extranet" }], ok: "✓" },
        { cells: ["Situs informasi pendaftaran mahasiswa yang terbuka untuk seluruh masyarakat umum"], fields: [{ options: JRG, answer: "Internet" }], ok: "✓" },
        { cells: ["Jaringan internal kantor yang menjadi dasar pembangunan Knowledge Management System internal"], fields: [{ options: JRG, answer: "Intranet" }], ok: "✓" }
      ]
    }
  ],
  flashcards: [
    { tag: "Sejarah", q: "Kepanjangan ARPANET dan 4 situs awalnya?", a: "Advanced Research Project Agency Network. 4 situs: Santa Barbara, Stanford Research Institute, University of California, University of Utah." },
    { tag: "Sejarah", q: "Dua pecahan ARPANET?", a: "MILNET (keperluan militer) dan ARPANET baru (non-militer/universitas). Gabungannya: DARPA Internet → Internet." },
    { tag: "Wilayah", q: "Ciri LAN (Local Area Network)?", a: "Cakupan lokal (ruangan/gedung), UTP/hub/router. Cepat & murah, tetapi cakupan sempit." },
    { tag: "Wilayah", q: "Ciri MAN (Metropolitan Area Network)?", a: "Antar kota, butuh operator, keamanan cukup baik; tetapi biaya mahal & perbaikan rumit/lama." },
    { tag: "Wilayah", q: "Ciri WAN (Wide Area Network)?", a: "Antar negara, kabel fiber optic; pertukaran sangat luas, tetapi mahal & rentan pencurian data." },
    { tag: "Layanan", q: "9 layanan internet di modul?", a: "E-Mail, Telnet, FTP, Usenet & Newsgroup, Chatroom, Video conferencing, Content Streaming, Internet Telephony (VoIP), VPN." },
    { tag: "Layanan", q: "Beda FTP dan Telnet?", a: "FTP: copy/pindah data antar komputer. Telnet: log-on ke komputer lain untuk akses data area publik." },
    { tag: "Web", q: "Penemu WWW dan tempatnya?", a: "Tim Berners-Lee di CERN (dekat Geneva). Protokol komunikasi Web–Browser: HTTP." },
    { tag: "Web", q: "Beda HTML, XML, dan CSS?", a: "HTML: dokumen hypertext dengan tags. XML: tag tidak predefined (bisa buat sendiri). CSS: memperbaiki tampilan/presentasi halaman web." },
    { tag: "Web", q: "Beda PHP dan ASP?", a: "Keduanya server-side untuk Dynamic Web Pages. PHP open source (The PHP Group); ASP buatan Microsoft (umumnya VBScript)." },
    { tag: "Jaringan", q: "Pengertian Intranet?", a: "Internal corporate network memakai standar & fasilitas Internet dan WWW agar karyawan mudah mengakses corporate information." },
    { tag: "Jaringan", q: "Pengertian Extranet & pengamanannya?", a: "Intranet yang memakai fasilitas komunikasi publik/public internet. Pakai VPN (tunneling), firewall, dan pengkodean (encoded & decoded)." }
  ],
  quiz: Q.map(([q, opts, ans, exp, optExp]) => ({ q, opts, ans, exp, optExp })),
  ringkasan: `*RANGKUMAN KILAT UAS — DASAR-DASAR SI P9 (BAB 8)*
📚 *Internet, Intranet, & Extranet*

1️⃣ Sejarah: ARPANET (1969; 4 situs AS) → dipecah MILNET (militer) + ARPANET baru (universitas) → DARPA Internet → Internet.
2️⃣ Sebaran wilayah: LAN (ruang/gedung, UTP, cepat & murah, sempit) • MAN (antar kota, operator, aman, mahal & rumit) • WAN (antar negara, fiber optic, luas, mahal & rentan curi data).
3️⃣ 9 Layanan: E-Mail, Telnet, FTP, Usenet & Newsgroup, Chatroom, Video conferencing, Content Streaming, Internet Telephony (VoIP), VPN (PPTP). (Newschat ✗)
4️⃣ WWW: Tim Berners-Lee (CERN), arsitektur client-server, HTML (tags), Browser, HTTP. Lainnya: XML, XHTML, CSS, DHTML, WML (WAP), PHP, ASP, Java.
5️⃣ Intranet = internal corporate network (karyawan). Extranet = intranet via fasilitas komunikasi publik (VPN tunneling, firewall, encoded & decoded).`
};
