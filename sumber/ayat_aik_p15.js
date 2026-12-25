// AIK P15: QS. al-Baqarah [2]: 284–286, dipecah menjadi 16 potongan untuk hafalan.
// Teks Arab (Mushaf Standar Indonesia) dan terjemah diambil otomatis dari paket npm quran-kemenag 1.0.12 (data quran.kemenag.go.id),
// tidak diketik ulang. Kata dan tanda bacanya sudah dicocokkan dengan teks Utsmani quran-json 3.1.2 dan @quran.ws/text 0.1.0.
// Potongan mengikuti tanda waqaf (ditambah satu jeda di ayat 285 sesudah "wa atha'na"). Latin memakai gaya Kemenag dan ditulis sesuai bunyi saat berhenti di akhir potongan.
const AYAT = [
 {
  no: 284, sumber: "QS. al-Baqarah [2]: 284",
  arti: "Milik Allah-lah apa yang ada di langit dan apa yang ada di bumi. Jika kamu nyatakan apa yang ada di dalam hatimu atau kamu sembunyikan, niscaya Allah memperhitungkannya (tentang perbuatan itu) bagimu. Dia mengampuni siapa yang Dia kehendaki dan mengazab siapa yang Dia kehendaki. Allah Mahakuasa atas segala sesuatu.",
  potong: [
   { kata: ["لِلّٰهِ","مَا","فِى","السَّمٰوٰتِ","وَمَا","فِى","الْاَرْضِ ۗ"],
     latin: "Lillāhi mā fis-samāwāti wa mā fil-arḍ",
     arti: "Milik Allah-lah apa yang ada di langit dan apa yang ada di bumi." },
   { kata: ["وَاِنْ","تُبْدُوْا","مَا","فِيْٓ","اَنْفُسِكُمْ","اَوْ","تُخْفُوْهُ","يُحَاسِبْكُمْ","بِهِ","اللّٰهُ ۗ"],
     latin: "Wa in tubdū mā fī anfusikum au tukhfūhu yuḥāsibkum bihillāh",
     arti: "Jika kamu nyatakan apa yang ada di dalam hatimu atau kamu sembunyikan, niscaya Allah memperhitungkannya (tentang perbuatan itu) bagimu." },
   { kata: ["فَيَغْفِرُ","لِمَنْ","يَّشَاۤءُ","وَيُعَذِّبُ","مَنْ","يَّشَاۤءُ ۗ"],
     latin: "Fa yagfiru limay yasyā’u wa yu‘ażżibu may yasyā’",
     arti: "Dia mengampuni siapa yang Dia kehendaki dan mengazab siapa yang Dia kehendaki." },
   { kata: ["وَاللّٰهُ","عَلٰى","كُلِّ","شَيْءٍ","قَدِيْرٌ"],
     latin: "Wallāhu ‘alā kulli syai’in qadīr",
     arti: "Allah Mahakuasa atas segala sesuatu." }
  ]
 },
 {
  no: 285, sumber: "QS. al-Baqarah [2]: 285",
  arti: "Rasul (Muhammad) beriman kepada apa yang diturunkan kepadanya (Al-Qur'an) dari Tuhannya, demikian pula orang-orang yang beriman. Semua beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya dan rasul-rasul-Nya. (Mereka berkata), “Kami tidak membeda-bedakan seorang pun dari rasul-rasul-Nya.” Dan mereka berkata, “Kami dengar dan kami taat. Ampunilah kami Ya Tuhan kami, dan kepada-Mu tempat (kami) kembali.”",
  potong: [
   { kata: ["اٰمَنَ","الرَّسُوْلُ","بِمَآ","اُنْزِلَ","اِلَيْهِ","مِنْ","رَّبِّهٖ","وَالْمُؤْمِنُوْنَ ۗ"],
     latin: "Āmanar-rasūlu bimā unzila ilaihi mir rabbihī wal-mu’minūn",
     arti: "Rasul (Muhammad) beriman kepada apa yang diturunkan kepadanya (Al-Qur'an) dari Tuhannya, demikian pula orang-orang yang beriman." },
   { kata: ["كُلٌّ","اٰمَنَ","بِاللّٰهِ","وَمَلٰۤىِٕكَتِهٖ","وَكُتُبِهٖ","وَرُسُلِهٖ ۗ"],
     latin: "Kullun āmana billāhi wa malā’ikatihī wa kutubihī wa rusulih",
     arti: "Semua beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya dan rasul-rasul-Nya." },
   { kata: ["لَا","نُفَرِّقُ","بَيْنَ","اَحَدٍ","مِّنْ","رُّسُلِهٖ ۗ"],
     latin: "Lā nufarriqu baina aḥadim mir rusulih",
     arti: "(Mereka berkata), “Kami tidak membeda-bedakan seorang pun dari rasul-rasul-Nya.”" },
   { kata: ["وَقَالُوْا","سَمِعْنَا","وَاَطَعْنَا"],
     latin: "Wa qālū sami‘nā wa aṭa‘nā",
     arti: "Dan mereka berkata, “Kami dengar dan kami taat." },
   { kata: ["غُفْرَانَكَ","رَبَّنَا","وَاِلَيْكَ","الْمَصِيْرُ"],
     latin: "Gufrānaka rabbanā wa ilaikal-maṣīr",
     arti: "Ampunilah kami Ya Tuhan kami, dan kepada-Mu tempat (kami) kembali.”" }
  ]
 },
 {
  no: 286, sumber: "QS. al-Baqarah [2]: 286",
  arti: "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya. Dia mendapat (pahala) dari (kebajikan) yang dikerjakannya dan dia mendapat (siksa) dari (kejahatan) yang diperbuatnya. (Mereka berdoa), “Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau kami melakukan kesalahan. Ya Tuhan kami, janganlah Engkau bebani kami dengan beban yang berat sebagaimana Engkau bebankan kepada orang-orang sebelum kami. Ya Tuhan kami, janganlah Engkau pikulkan kepada kami apa yang tidak sanggup kami memikulnya. Maafkanlah kami, ampunilah kami, dan rahmatilah kami. Engkaulah pelindung kami, maka tolonglah kami menghadapi orang-orang kafir.”",
  potong: [
   { kata: ["لَا","يُكَلِّفُ","اللّٰهُ","نَفْسًا","اِلَّا","وُسْعَهَا ۗ"],
     latin: "Lā yukallifullāhu nafsan illā wus‘ahā",
     arti: "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya." },
   { kata: ["لَهَا","مَا","كَسَبَتْ","وَعَلَيْهَا","مَا","اكْتَسَبَتْ ۗ"],
     latin: "Lahā mā kasabat wa ‘alaihā maktasabat",
     arti: "Dia mendapat (pahala) dari (kebajikan) yang dikerjakannya dan dia mendapat (siksa) dari (kejahatan) yang diperbuatnya." },
   { kata: ["رَبَّنَا","لَا","تُؤَاخِذْنَآ","اِنْ","نَّسِيْنَآ","اَوْ","اَخْطَأْنَا ۚ"],
     latin: "Rabbanā lā tu’ākhiżnā in nasīnā au akhṭa’nā",
     arti: "(Mereka berdoa), “Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau kami melakukan kesalahan." },
   { kata: ["رَبَّنَا","وَلَا","تَحْمِلْ","عَلَيْنَآ","اِصْرًا","كَمَا","حَمَلْتَهٗ","عَلَى","الَّذِيْنَ","مِنْ","قَبْلِنَا ۚ"],
     latin: "Rabbanā wa lā taḥmil ‘alainā iṣran kamā ḥamaltahū ‘alal-lażīna min qablinā",
     arti: "Ya Tuhan kami, janganlah Engkau bebani kami dengan beban yang berat sebagaimana Engkau bebankan kepada orang-orang sebelum kami." },
   { kata: ["رَبَّنَا","وَلَا","تُحَمِّلْنَا","مَا","لَا","طَاقَةَ","لَنَا","بِهٖ ۚ"],
     latin: "Rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih",
     arti: "Ya Tuhan kami, janganlah Engkau pikulkan kepada kami apa yang tidak sanggup kami memikulnya." },
   { kata: ["وَاعْفُ","عَنَّا ۗ","وَاغْفِرْ","لَنَا ۗ","وَارْحَمْنَا ۗ"],
     latin: "Wa‘fu ‘annā wagfir lanā warḥamnā",
     arti: "Maafkanlah kami, ampunilah kami, dan rahmatilah kami." },
   { kata: ["اَنْتَ","مَوْلٰىنَا","فَانْصُرْنَا","عَلَى","الْقَوْمِ","الْكٰفِرِيْنَ"],
     latin: "Anta maulānā fanṣurnā ‘alal-qaumil-kāfirīn",
     arti: "Engkaulah pelindung kami, maka tolonglah kami menghadapi orang-orang kafir.”" }
  ]
 }
];
module.exports = AYAT;
// Item untuk blok "ayat"
module.exports.item = (no, extra) => { const a = AYAT.find(x => x.no === no); return Object.assign({ sumber: a.sumber, arab: a.potong.map(p => p.kata.join(" ")).join(" "), latin: a.potong.map(p => p.latin).join(" • "), arti: a.arti }, extra || {}); };
