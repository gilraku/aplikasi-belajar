// AIK P15: hukum tajwid pada QS. al-Baqarah 284–286.
// k = [kata awal, kata akhir] di potongan itu (mulai dari 0), h = hukum yang dibahas, bunyi = cara membacanya dalam Latin.
// Letak setiap hukum sudah dicocokkan dengan data @quran.ws/tajweed-annotations 0.3.0 (lihat web/tests/aik-hafalan.mjs).
const T = (k, h, bunyi, ket) => ({ k, h, bunyi, ket });
const HUKUM = {
  ikhfa: { nama: "Ikhfa haqiqi", grup: "nun", cara: "Nun sukun atau tanwin disamarkan sambil berdengung sekitar 2 harakat. Ujung lidah belum menempel, mulut sudah bersiap ke huruf berikutnya." },
  bighunnah: { nama: "Idgham bighunnah", grup: "nun", cara: "Nun sukun atau tanwin dilebur ke huruf ي, ن, م, atau و sambil berdengung sekitar 2 harakat." },
  bilaghunnah: { nama: "Idgham bilaghunnah", grup: "nun", cara: "Nun sukun atau tanwin dilebur penuh ke huruf ل atau ر, tanpa dengung." },
  izhar: { nama: "Izhar halqi", grup: "nun", cara: "Nun sukun atau tanwin dibaca jelas tanpa dengung tambahan karena bertemu huruf tenggorokan." },
  ikhfasyafawi: { nama: "Ikhfa syafawi", grup: "mim", cara: "Mim sukun bertemu ب: bibir ditutup ringan sambil berdengung sekitar 2 harakat." },
  izharsyafawi: { nama: "Izhar syafawi", grup: "mim", cara: "Mim sukun dibaca jelas, bibir tertutup sebentar, tanpa ditahan." },
  ghunnah: { nama: "Ghunnah musyaddadah", grup: "mim", cara: "Nun atau mim bertasydid ditahan sambil berdengung sekitar 2 harakat." },
  qalqalah: { nama: "Qalqalah sughra", grup: "qalqalah", cara: "Huruf ب, ج, د, ط, ق yang sukun di tengah kata dipantulkan ringan. Jangan sampai terdengar ada tambahan vokal penuh." },
  wajib: { nama: "Mad wajib muttasil", grup: "mad", cara: "Huruf mad bertemu hamzah dalam satu kata: panjangkan 4 atau 5 harakat." },
  jaiz: { nama: "Mad jaiz munfasil", grup: "mad", cara: "Huruf mad di akhir kata bertemu hamzah di awal kata berikutnya: umumnya 4 atau 5 harakat. Samakan panjangnya dari awal sampai akhir bacaan." },
  aridh: { nama: "Mad ‘aridh lissukun", grup: "mad", cara: "Huruf mad sebelum huruf terakhir yang disukunkan karena berhenti: boleh 2, 4, atau 6 harakat. Pilih satu dan samakan." },
  badal: { nama: "Mad badal", grup: "mad", cara: "Hamzah bertemu huruf mad (آ): panjangnya 2 harakat." },
  shilah: { nama: "Mad shilah qashirah", grup: "mad", cara: "Kata ganti -hu atau -hi di antara dua huruf hidup dipanjangkan 2 harakat saat bacaan disambung. Kalau berhenti di situ, dibaca sukun." },
  lamtipis: { nama: "Lam jalalah tipis (tarqiq)", grup: "lam", cara: "Lafal Allah didahului kasrah, jadi lam dibaca tipis." },
  lamtebal: { nama: "Lam jalalah tebal (tafkhim)", grup: "lam", cara: "Lafal Allah didahului fathah atau dhammah, jadi lam dibaca tebal." },
  syamsiyah: { nama: "Alif lam syamsiyah", grup: "lam", cara: "Lam pada ال tidak dibunyikan, langsung masuk ke huruf berikutnya yang bertasydid." },
  qamariyah: { nama: "Alif lam qamariyah", grup: "lam", cara: "Lam pada ال dibaca jelas." },
  washal: { nama: "Hamzah washal", grup: "huruf", cara: "Alif di awal kata tidak dibunyikan saat disambung dari kata sebelumnya. Kalau kata sebelumnya berakhir dengan huruf mad, mad itu dipendekkan." },
  ra: { nama: "Tebal-tipis huruf ra", grup: "huruf", cara: "Ra dibaca tebal kalau berharakat fathah atau dhammah, dan tipis kalau berharakat kasrah. Ra sukun mengikuti huruf sebelumnya." },
  jelas: { nama: "Huruf yang perlu dijaga", grup: "huruf", cara: "Bukan hukum tajwid khusus, tetapi bagian ini sering terucap keliru." }
};
const GRUP = { nun: "Nun sukun dan tanwin", mim: "Mim sukun dan ghunnah", mad: "Mad (panjang)", qalqalah: "Qalqalah", lam: "Lam", huruf: "Ra dan pelafalan huruf" };

const TANDA = {
  284: [
    [T([0, 0], ["lamtipis"], "lillāhi", "Didahului kasrah pada li."),
      T([2, 3], ["syamsiyah", "washal"], "fis-samāwāti", "Bukan “fī as-samāwāti”: fī dipendekkan, lam hilang, sin bertasydid."),
      T([5, 6], ["qamariyah", "washal", "ra"], "fil-arḍ", "Berhenti di huruf ض yang sukun. Huruf ini tidak dipantulkan.")],
    [T([0, 1], ["ikhfa", "qalqalah"], "wa iñ tubdū", "Nun sukun bertemu ت, lalu ب sukun dipantulkan ringan."),
      T([3, 5], ["jaiz", "ikhfa", "izharsyafawi"], "fī añfusikum au", "Fī dipanjangkan karena bertemu hamzah. Nun sukun bertemu ف. Mim pada kum jelas karena bertemu hamzah."),
      T([7, 9], ["qalqalah", "ikhfasyafawi", "lamtipis"], "yuḥāsibkum bihillāh", "Ba sukun dipantulkan, mim bertemu ب didengungkan, lalu lam tipis karena didahului kasrah.")],
    [T([1, 2], ["bighunnah", "wajib"], "limay yasyā’u", "Nun melebur ke ي, lalu syā dipanjangkan."),
      T([4, 5], ["bighunnah", "wajib"], "may yasyā’", "Sama seperti sebelumnya, tetapi berhenti di hamzah sukun.")],
    [T([0, 0], ["lamtebal"], "wallāhu", "Didahului fathah pada wa."),
      T([3, 4], ["ikhfa", "aridh", "ra"], "syai’iñ qadīr", "Tanwin bertemu ق. Saat berhenti, ra dibaca tipis karena sebelumnya ada ya sukun.")]
  ],
  285: [
    [T([0, 1], ["badal", "syamsiyah", "washal"], "āmanar-rasūlu", "Ā panjang 2 harakat, lam hilang, ra bertasydid."),
      T([2, 3], ["jaiz", "ikhfa"], "bimā uñzila", "Mā dipanjangkan karena bertemu hamzah. Nun sukun bertemu ز."),
      T([5, 6], ["bilaghunnah", "shilah"], "mir rabbihī", "Nun hilang masuk ke ر, tanpa dengung. Hī panjang 2 harakat karena disambung."),
      T([7, 7], ["qamariyah", "washal", "aridh"], "wal-mu’minūn", "Hamzah sukun pada mu’ dibaca jelas.")],
    [T([0, 1], ["izhar", "badal"], "kullun āmana", "Tanwin bertemu hamzah: “n” jelas, tidak didengungkan."),
      T([2, 2], ["lamtipis"], "billāhi", "Didahului kasrah pada bi."),
      T([3, 3], ["wajib", "shilah"], "wa malā’ikatihī", "Lā dipanjangkan 4 atau 5 harakat, hī 2 harakat."),
      T([5, 5], ["jelas"], "wa rusulih", "Karena berhenti, hī menjadi h sukun. Kalau disambung: wa rusulihī.")],
    [T([3, 5], ["bighunnah", "bilaghunnah"], "aḥadim mir rusulih", "Tanwin melebur ke م dengan dengung, lalu nun melebur ke ر tanpa dengung.")],
    [T([1, 2], ["jelas"], "sami‘nā wa aṭa‘nā", "Huruf ع sukun ditekan jelas di tengah tenggorokan, jangan menjadi “samiknā” atau “saminā”.")],
    [T([0, 0], ["ra"], "gufrānaka", "Ra berharakat fathah, jadi tebal. Huruf غ keluar dari ujung tenggorokan, bukan “g” biasa."),
      T([2, 3], ["qamariyah", "washal", "aridh", "ra"], "ilaikal-maṣīr", "Huruf ص tebal. Saat berhenti, ra tipis karena sebelumnya ada ya sukun.")]
  ],
  286: [
    [T([1, 2], ["lamtebal"], "yukallifullāhu", "Didahului dhammah pada fu, jadi tebal."),
      T([3, 4], ["izhar"], "nafsan illā", "Tanwin bertemu hamzah, jadi “n” jelas."),
      T([5, 5], ["jelas"], "wus‘ahā", "Sin sukun lalu ع: jangan dibaca “wusahā”.")],
    [T([2, 3], ["jelas"], "kasabat wa", "Huruf ت sukun dibaca jelas tanpa dipantulkan."),
      T([4, 5], ["washal"], "maktasabat", "Alif pada iktasabat hilang, jadi mā iktasabat terdengar maktasabat.")],
    [T([2, 5], ["jaiz", "bighunnah"], "lā tu’ākhiżnā in nasīnā au", "Ada dua mad jaiz: żnā bertemu in, dan sīnā bertemu au. Nun bertemu nun didengungkan."),
      T([6, 6], ["jelas"], "akhṭa’nā", "Huruf ط tebal, lalu hamzah sukun berhenti sebentar sebelum nā.")],
    [T([3, 5], ["jaiz", "ikhfa"], "‘alainā iṣrañ kamā", "Nā dipanjangkan karena bertemu hamzah. Tanwin bertemu ك."),
      T([6, 6], ["shilah"], "ḥamaltahū", "Hū panjang 2 harakat."),
      T([7, 8], ["washal"], "‘alal-lażīna", "Bukan “‘alā al-lażīna”: ‘alā dipendekkan."),
      T([9, 10], ["ikhfa", "qalqalah"], "miñ qablinā", "Nun sukun bertemu ق, lalu ب sukun dipantulkan ringan.")],
    [T([2, 2], ["ghunnah"], "tuḥammilnā", "Mim bertasydid. Ini pembeda dengan taḥmil di potongan sebelumnya."),
      T([5, 5], ["jelas"], "ṭāqata", "Huruf ط tebal, ṭā 2 harakat."),
      T([7, 7], ["jelas"], "bih", "Karena berhenti, hī menjadi h sukun. Kalau disambung: bihī.")],
    [T([0, 1], ["ghunnah"], "wa‘fu ‘annā", "Huruf ع sukun jelas, lalu nun bertasydid didengungkan."),
      T([2, 3], ["ra"], "wagfir lanā", "Ra sukun sesudah kasrah: tipis dan tetap berbunyi, jangan melebur menjadi “wagfil lanā”."),
      T([4, 4], ["ra", "izharsyafawi"], "warḥamnā", "Ra sukun sesudah fathah: tebal. Mim sukun bertemu ن dibaca jelas.")],
    [T([0, 0], ["ikhfa"], "añta", "Nun sukun bertemu ت."),
      T([2, 2], ["ikhfa", "washal", "ra"], "fañṣurnā", "Nun sukun bertemu ص. Ra sukun sesudah dhammah: tebal."),
      T([3, 5], ["qamariyah", "washal", "aridh"], "‘alal-qaumil-kāfirīn", "Dua kali alif lam dibaca jelas, lalu berhenti dengan rīn yang dipanjangkan.")]
  ]
};
module.exports = { HUKUM, GRUP, TANDA };
