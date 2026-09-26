(function () {
  "use strict";

  // Inisialisasi variabel global penampung data standar kamus
  window.KAMUS_DATA = [];
  window.KAMUS_LOAD_STATUS = {
    loading: true,
    successSources: [],
    failedSources: []
  };

  // Daftar sumber data kosakata
  var SOURCES = [
    { prefix: "kaigo", path: "data/kaigo/kotoba.json" },
    { prefix: "pm", path: "data/pm/kotoba.json" },
    { prefix: "n4", path: "data/n4/kotoba.json" },
    { prefix: "n3", path: "data/n3/kotoba.json" },
    { prefix: "jft", path: "data/jft/kotoba.json" },
  ];

  // Pemetaan transliterasi Kana ke Romaji
  var ROMAJI_MAP = {
    'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
    'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
    'さ': 'sa', 'し': 'shi', 'す': 'su', 'せ': 'se', 'そ': 'so',
    'た': 'ta', 'ち': 'chi', 'つ': 'tsu', 'て': 'te', 'と': 'to',
    'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
    'は': 'ha', 'ひ': 'hi', 'ふ': 'fu', 'へ': 'he', 'ほ': 'ho',
    'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
    'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
    'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
    'わ': 'wa', 'を': 'wo', 'ん': 'n',
    'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
    'ざ': 'za', 'じ': 'ji', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
    'だ': 'da', 'ぢ': 'ji', 'づ': 'zu', 'で': 'de', 'ど': 'do',
    'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
    'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po',

    'ア': 'a', 'イ': 'i', 'ウ': 'u', 'エ': 'e', 'オ': 'o',
    'カ': 'ka', 'キ': 'ki', 'ク': 'ku', 'ケ': 'ke', 'コ': 'ko',
    'サ': 'sa', 'シ': 'shi', 'ス': 'su', 'セ': 'se', 'ソ': 'so',
    'タ': 'ta', 'チ': 'chi', 'ツ': 'tsu', 'テ': 'te', 'ト': 'to',
    'ナ': 'na', 'ニ': 'ni', 'ヌ': 'nu', 'ネ': 'ne', 'ノ': 'no',
    'ハ': 'ha', 'ヒ': 'hi', 'フ': 'fu', 'ヘ': 'he', 'ホ': 'ho',
    'マ': 'ma', 'ミ': 'mi', 'ム': 'mu', 'メ': 'me', 'モ': 'mo',
    'ヤ': 'ya', 'ユ': 'yu', 'ヨ': 'yo',
    'ラ': 'ra', 'リ': 'ri', 'ル': 'ru', 'レ': 're', 'ロ': 'ro',
    'ワ': 'wa', 'ヲ': 'wo', 'ン': 'n',
    'ガ': 'ga', 'ぎ': 'gi', 'グ': 'gu', 'ゲ': 'ge', 'ゴ': 'go',
    'ザ': 'za', 'ジ': 'ji', 'ズ': 'zu', 'ゼ': 'ze', 'ゾ': 'zo',
    'ダ': 'da', 'ヂ': 'ji', 'ヅ': 'zu', 'デ': 'de', 'ド': 'do',
    'バ': 'ba', 'ビ': 'bi', 'ブ': 'bu', 'ベ': 'be', 'ボ': 'bo',
    'パ': 'pa', 'ピ': 'pi', 'プ': 'pu', 'ペ': 'pe', 'ポ': 'po'
  };

  var ROMAJI_DIGRAPHS = {
    'きゃ': 'kya', 'きゅ': 'kyu', 'きょ': 'kyo',
    'しゃ': 'sha', 'しゅ': 'shu', 'しょ': 'sho',
    'ちゃ': 'cha', 'ちゅ': 'chu', 'ちょ': 'cho',
    'にゃ': 'nya', 'にゅ': 'nyu', 'にょ': 'nyo',
    'ひゃ': 'hya', 'ひゅ': 'hyu', 'ひょ': 'hyo',
    'みゃ': 'mya', 'みゅ': 'myu', 'みょ': 'myo',
    'りゃ': 'rya', 'りゅ': 'ryu', 'りょ': 'ryo',
    'ぎゃ': 'gya', 'ぎゅ': 'gyu', 'ぎょ': 'gyo',
    'じゃ': 'ja', 'じゅ': 'ju', 'じょ': 'jo',
    'びゃ': 'bya', 'びゅ': 'byu', 'びょ': 'byo',
    'ぴゃ': 'pya', 'ぴゅ': 'pyu', 'ぴょ': 'pyo',

    'キャ': 'kya', 'キュ': 'kyu', 'キョ': 'kyo',
    'シャ': 'sha', 'シュ': 'shu', 'ショ': 'sho',
    'チャ': 'cha', 'チュ': 'chu', 'チョ': 'cho',
    'ニャ': 'nya', 'ニュ': 'nyu', 'ニョ': 'nyo',
    'ヒャ': 'hya', 'ヒュ': 'hyu', 'ヒョ': 'hyo',
    'ミャ': 'mya', 'ミュ': 'myu', 'ミョ': 'myo',
    'リャ': 'rya', 'リュ': 'ryu', 'リョ': 'ryo',
    'ギャ': 'gya', 'ギュ': 'gyu', 'ギョ': 'gyo',
    'ジャ': 'ja', 'ジュ': 'ju', 'ジョ': 'jo',
    'ビゃ': 'byo', 'ビョ': 'byo',
    'ピゃ': 'pya', 'ピュ': 'pyu', 'ピョ': 'pyo'
  };

  // Konverter Kana ke Romaji bersih
  function kanaToRomaji(kana) {
    if (!kana) return "";
    var res = "";
    var i = 0;
    while (i < kana.length) {
      var c1 = kana.charAt(i);
      var c2 = i + 1 < kana.length ? kana.charAt(i + 1) : "";
      var digraph = c1 + c2;

      if (ROMAJI_DIGRAPHS[digraph]) {
        res += ROMAJI_DIGRAPHS[digraph];
        i += 2;
      } else if (c1 === 'っ' || c1 === 'ッ') {
        if (c2) {
          var nextRomaji = "";
          var c3 = i + 2 < kana.length ? kana.charAt(i + 2) : "";
          var nextDigraph = c2 + c3;
          if (ROMAJI_DIGRAPHS[nextDigraph]) {
            nextRomaji = ROMAJI_DIGRAPHS[nextDigraph];
          } else if (ROMAJI_MAP[c2]) {
            nextRomaji = ROMAJI_MAP[c2];
          }
          if (nextRomaji) {
            res += nextRomaji.charAt(0);
          }
        }
        i += 1;
      } else if (c1 === 'ー') {
        if (res.length > 0) {
          var lastChar = res.charAt(res.length - 1);
          if (['a','e','i','o','u'].indexOf(lastChar) !== -1) {
            res += lastChar;
          }
        }
        i += 1;
      } else if (ROMAJI_MAP[c1]) {
        res += ROMAJI_MAP[c1];
        i += 1;
      } else {
        res += c1;
        i += 1;
      }
    }
    return res;
  }

  // Pengurai tag HTML ruby
  function parseRuby(t) {
    if (!t) return { kanji: "", reading: "" };
    if (t.indexOf("<ruby>") === -1) {
      return { kanji: t, reading: t };
    }
    var kanjiClean = t.replace(/<rt>[\s\S]*?<\/rt>/gi, "");
    kanjiClean = kanjiClean.replace(/<[^>]+>/g, "");

    var readingClean = t.replace(/<ruby>([\s\S]*?)<rt>([\s\S]*?)<\/rt><\/ruby>/gi, "$2");
    readingClean = readingClean.replace(/<[^>]+>/g, "");

    return {
      kanji: kanjiClean.trim(),
      reading: readingClean.trim()
    };
  }

  function padZero(num, size) {
    var s = num + "";
    while (s.length < size) s = "0" + s;
    return s;
  }

  // Memuat satu sumber JSON
  function loadSource(source) {
    return fetch(source.path)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) {
          throw new Error("Format data bukan array");
        }
        var prefix = source.prefix;
        var jlpt = "";
        if (prefix === "n5") jlpt = "N5";
        else if (prefix === "n4") jlpt = "N4";
        else if (prefix === "n3") jlpt = "N3";
        else if (prefix === "n2") jlpt = "N2";
        else if (prefix === "n1") jlpt = "N1";

        var normalized = data.map(function (entry, index) {
          var parsed = parseRuby(entry.t);
          var id = prefix + "_" + padZero(index + 1, 3);
          var meanings = entry.i ? [entry.i.trim()] : [];
          var romaji = kanaToRomaji(parsed.reading);

          // Mengekstrak properti definisi "d" dari kotoba.json
          var definition = entry.d ? entry.d.trim() : "";

          return {
            id: id,
            kanji: parsed.kanji,
            reading: parsed.reading,
            romaji: romaji,
            meanings: meanings,
            definition: definition, // Menyimpan definisi
            jlpt: jlpt
          };
        });

        window.KAMUS_DATA = window.KAMUS_DATA.concat(normalized);
        window.KAMUS_LOAD_STATUS.successSources.push(prefix);
        console.log("[KAMUS] Loaded: " + prefix + " (" + normalized.length + " entries)");
      })
      .catch(function (error) {
        window.KAMUS_LOAD_STATUS.failedSources.push(source.prefix);
        console.warn("[KAMUS] Gagal memuat " + source.prefix + " dari " + source.path + ":", error.message);
      });
  }

  // ============================================================
  // CACHE (localStorage) -- stale-while-revalidate
  // ============================================================
  // Setiap halaman (index.html, dashboard.html, kotoba.html, kamus.html)
  // adalah full page reload terpisah, jadi tanpa cache, 5 file JSON kamus
  // di-fetch ULANG dari server setiap kali pindah halaman -- inilah kenapa
  // Hafalan/Search kamus terasa lambat dimuat. Dengan cache localStorage:
  //   1) Kalau ada cache valid -> pakai LANGSUNG (instant, tanpa nunggu fetch),
  //      lalu tetap fetch ulang di background buat nyegerin cache untuk
  //      kunjungan berikutnya (stale-while-revalidate).
  //   2) Kalau tidak ada cache / rusak / kadaluarsa -> fetch normal seperti biasa.
  var CACHE_KEY = "ssw_kamus_cache_v1";
  var CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 hari

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.data) || !parsed.cachedAt) return null;
      if (Date.now() - parsed.cachedAt > CACHE_TTL_MS) return null;
      return parsed.data;
    } catch (e) {
      return null;
    }
  }

  function writeCache(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ data: data, cachedAt: Date.now() }));
    } catch (e) {
      console.warn("[KAMUS] Gagal menyimpan cache:", e.message);
    }
  }

  function fetchFresh() {
    window.KAMUS_DATA = [];
    window.KAMUS_LOAD_STATUS.successSources = [];
    window.KAMUS_LOAD_STATUS.failedSources = [];

    var promises = SOURCES.map(function (src) {
      return loadSource(src);
    });

    return Promise.all(promises).then(function () {
      if (window.KAMUS_DATA.length > 0) {
        writeCache(window.KAMUS_DATA);
      }
      return window.KAMUS_DATA;
    });
  }

  function initLoader() {
    var cached = readCache();

    if (cached && cached.length > 0) {
      window.KAMUS_DATA = cached;
      window.KAMUS_LOAD_STATUS.loading = false;
      console.log("[KAMUS] Dipakai dari cache (" + cached.length + " entri). Menyegarkan di background...");

      document.dispatchEvent(new CustomEvent("kamusDataLoaded"));

      fetchFresh().then(function (fresh) {
        if (fresh.length > 0) {
          document.dispatchEvent(new CustomEvent("kamusDataLoaded"));
        }
      });

      return;
    }

    fetchFresh().then(function () {
      window.KAMUS_LOAD_STATUS.loading = false;
      console.log("[KAMUS] Selesai memuat database. Total kosakata: " + window.KAMUS_DATA.length);
      document.dispatchEvent(new CustomEvent("kamusDataLoaded"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLoader);
  } else {
    initLoader();
  }
})();