/*
  kamus-data.sample.js
  CONTOH struktur data untuk fitur Kamus. Ganti file ini dengan file
  dataset kosakata Anda sendiri -- syaratnya cuma satu: isi variabel
  global `window.KAMUS_DATA` dengan array berisi object seperti di bawah.

  Field per entry:
  - id        : string unik (wajib)
  - kanji     : headword utama yang tampil besar di hasil pencarian &
                halaman detail. Kalau kata tidak punya kanji, isi dengan
                bentuk kana-nya saja (mis. "あく").
  - reading   : cara baca dalam hiragana/katakana (wajib)
  - romaji    : ejaan romaji, dipakai untuk pencarian (opsional tapi disarankan)
  - meanings  : array string arti dalam Bahasa Indonesia, urut dari yang
                paling umum (wajib, minimal 1)
  - tags      : array label kecil, mis. ["common"] untuk kata yang sering
                dipakai (opsional)
  - jlpt      : level JLPT untuk badge kecil di hasil pencarian, mis. "N5"
                (opsional, dikosongkan kalau tidak tahu)
  - definition: penjelasan dalam Bahasa Jepang untuk tab WORD (opsional)
  - kanjiInfo : array breakdown per-karakter kanji untuk tab KANJI,
                masing-masing { char, reading, meaning } (opsional --
                kalau kosong, tab KANJI menampilkan status kosong)
  - phrases   : array contoh kalimat untuk tab PHRASES, masing-masing
                { jp, reading, id } (opsional -- kalau kosong, tab
                PHRASES menampilkan status kosong)
*/

window.KAMUS_DATA = [
  {
    id: "watashi_1",
    kanji: "私",
    reading: "わたし",
    romaji: "watashi",
    meanings: ["saya", "aku", "bahasa Indonesia"],
    tags: ["common"],
    jlpt: "N5",
    definition: "自分自身のことを指す一人称。我。",
    kanjiInfo: [
      { char: "私", reading: "わたくし・わたし", meaning: "saya, pribadi" }
    ],
    phrases: [
      { jp: "私は学生です。", reading: "わたしはがくせいです。", id: "Saya adalah pelajar." }
    ]
  },
  {
    id: "ore_1",
    kanji: "俺",
    reading: "おれ",
    romaji: "ore",
    meanings: ["saya", "aku", "gue", "gua"],
    tags: ["common"],
    jlpt: "N3",
    definition: "男性が使う、くだけた一人称。",
    kanjiInfo: [
      { char: "俺", reading: "おれ", meaning: "aku (kasar/akrab, laki-laki)" }
    ],
    phrases: []
  },
  {
    id: "aku_verb_1",
    kanji: "開く",
    reading: "あく",
    romaji: "aku",
    meanings: ["membuka", "untuk membuka", "terbuka", "buka", "berakhir"],
    tags: ["common"],
    jlpt: "N5",
    definition: "閉じていたものが開いた状態になる。",
    kanjiInfo: [
      { char: "開", reading: "ひら(く)・あ(く)・カイ", meaning: "buka" }
    ],
    phrases: [
      { jp: "ドアが開く。", reading: "ドアがあく。", id: "Pintunya terbuka." }
    ]
  },
  {
    id: "aku_bad_1",
    kanji: "悪",
    reading: "あく",
    romaji: "aku",
    meanings: ["kejahatan", "jahat", "keburukan"],
    tags: ["common"],
    jlpt: "N3",
    definition: "道徳・法律などに反すること。",
    kanjiInfo: [
      { char: "悪", reading: "わる(い)・アク", meaning: "jahat, buruk" }
    ],
    phrases: []
  },
  {
    id: "aku_lye_1",
    kanji: "灰汁",
    reading: "あく",
    romaji: "aku",
    meanings: ["lindi", "kotoran/getah pahit pada sayur"],
    tags: [],
    jlpt: "",
    definition: "植物の煮汁に含まれる渋み・苦味の成分。",
    kanjiInfo: [],
    phrases: []
  },
  {
    id: "aku_tire_1",
    kanji: "飽く",
    reading: "あく",
    romaji: "aku",
    meanings: ["lelah", "bosan", "menikmati sepuasnya"],
    tags: [],
    jlpt: "",
    definition: "十分すぎて嫌になる、満足する。",
    kanjiInfo: [
      { char: "飽", reading: "あ(きる)・ホウ", meaning: "bosan, jenuh" }
    ],
    phrases: []
  },
  {
    id: "boku_1",
    kanji: "僕",
    reading: "ぼく",
    romaji: "boku",
    meanings: ["saya", "aku"],
    tags: ["common"],
    jlpt: "N4",
    definition: "主に男性が使う一人称。",
    kanjiInfo: [
      { char: "僕", reading: "ボク", meaning: "aku (laki-laki, sopan-santai)" }
    ],
    phrases: []
  }
];
