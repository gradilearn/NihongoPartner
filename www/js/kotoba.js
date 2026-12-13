/*
============================================================
KOTOBA DYNAMIC LOADER (WITH AUTOCAPITALIZE, SORT, NO-RT IN QUIZ, & OFFLINE CACHE)
============================================================
*/

let kotobaData = []; 
let flashIndex = 0;
let latihanData = [];
let currentQuestion = 0;
let benar = 0;
let salah = 0;
let sesi = 1;

// ------------------------------------------------------------
// MODE SESI BERTAHAP (khusus N3)
// 1 sesi = 25 kotoba sesi itu + 5 kotoba review dari sesi sebelumnya.
// Pembagian sesi dibaca dari field "s" di data/n3/kotoba.json.
// Jika field "s" belum ada, otomatis dibagi per 25 kata sesuai urutan file.
// ------------------------------------------------------------
const KOTOBA_SESI_SIZE = 25;
const KOTOBA_SESI_REVIEW = 5;

// Gaya indikator sesi (pojok kanan atas kartu) & bar progres
(function injectKotobaSessionStyles() {
    if (!document.head || document.getElementById("style-kotoba-session-ui")) return;
    const st = document.createElement("style");
    st.id = "style-kotoba-session-ui";
    st.textContent =
        ".kt-head{display:flex;align-items:center;gap:10px;height:24px;margin:-6px 2px 14px;}" +
        ".kt-sesi-label{flex:none;min-width:76px;text-align:right;font-size:11px;font-weight:700;opacity:.75;white-space:nowrap;font-variant-numeric:tabular-nums;}" +
        ".kt-sesi-text{flex:none;font-size:11px;font-weight:700;opacity:.75;margin-right:-4px;}" +
        ".kt-sesi-dd{flex:none;position:relative;width:68px;}" +
        ".kt-sesi-btn{width:100%;height:24px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;font-size:12px;font-weight:700;border-radius:8px;border:1px solid rgba(127,127,127,.4);background:var(--md-surface-variant,rgba(127,127,127,.12));color:var(--md-on-surface,#0F172A);cursor:pointer;}" +
        ".kt-caret{font-size:10px;opacity:.7;margin-left:4px;}" +
        ".kt-sesi-list{position:absolute;top:28px;right:0;width:100%;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;border-radius:8px;border:1px solid rgba(127,127,127,.4);background:var(--md-surface,#ffffff);box-shadow:0 6px 16px rgba(0,0,0,.25);z-index:20;}" +
        ".kt-sesi-item{padding:7px 8px;font-size:12px;font-weight:700;text-align:center;cursor:pointer;color:var(--md-on-surface,#0F172A);}" +
        ".kt-sesi-item.active{background:rgba(96,138,45,.25);}" +
        ".kt-progress{flex:1;height:6px;border-radius:999px;background:rgba(127,127,127,.25);overflow:hidden;}" +
        ".option.kt-correct-pop{animation:ktCorrectPop .5s ease;}" +
        ".option.kt-correct-pop::after{content:' \\2713';font-weight:700;}" +
        "@keyframes ktCorrectPop{0%{transform:scale(1);box-shadow:0 0 0 0 rgba(40,167,69,.55);}35%{transform:scale(1.04);}100%{transform:scale(1);box-shadow:0 0 0 14px rgba(40,167,69,0);}}" +
        "@media (prefers-reduced-motion:reduce){.option.kt-correct-pop{animation:none;}}" +
        ".kt-progress-fill{height:100%;width:0%;border-radius:999px;background:var(--md-primary,#8fce55);transition:width .25s ease;}";
    document.head.appendChild(st);
})();

function isSessionMode() {
    return getCurrentCategory() === "n3";
}

// Kategori yang furigana-nya disembunyikan sampai kartu diklik
function isFuriganaHidden() {
    const c = getCurrentCategory();
    return c === "kaigo" || c === "n3";
}

function parseSessionCode(v) {
    if (v === undefined || v === null || v === "") return 0;
    const n = parseInt(String(v).replace(/\D/g, ""), 10);
    return isNaN(n) ? 0 : n;
}

// Daftar kode sesi unik (urut naik). Jumlah sesi = jumlah kode sesi yang dibuat di backend.
function getSesiCodes() {
    const seen = {};
    kotobaData.forEach(k => {
        const n = parseSessionCode(k.s);
        if (n > 0) seen[n] = true;
    });
    return Object.keys(seen).map(Number).sort((x, y) => x - y);
}

function hasSessionCodes() {
    return getSesiCodes().length > 0;
}

function getTotalSesi() {
    const codes = getSesiCodes();
    if (codes.length > 0) return codes.length;
    return Math.max(1, Math.ceil(kotobaData.length / KOTOBA_SESI_SIZE));
}

// Sesi ke-n (1, 2, 3, ...) = kata dengan kode sesi urutan ke-n di backend
function getWordsOfSesi(n) {
    const codes = getSesiCodes();
    if (codes.length > 0) {
        const code = codes[n - 1];
        return kotobaData.filter(k => parseSessionCode(k.s) === code);
    }
    return kotobaData.filter(k => k.idx >= (n - 1) * KOTOBA_SESI_SIZE && k.idx < n * KOTOBA_SESI_SIZE);
}

// Soal/kartu sesi n = semua kata sesi n + 5 kata acak dari sesi n-1, lalu diacak
function buildSesiQuestions(n) {
    const current = getWordsOfSesi(n).slice();
    let review = [];
    if (n > 1) {
        const prev = getWordsOfSesi(n - 1).slice();
        shuffleArray(prev);
        review = prev.slice(0, KOTOBA_SESI_REVIEW);
    }
    const all = current.concat(review);
    shuffleArray(all);
    return all;
}

// ------------------------------------------------------------
// PILIHAN SESI (dropdown) & STATUS LULUS - khusus N3
// Sesi bebas dipilih. Sesi "lulus" jika semua soal latihannya dijawab benar.
// ------------------------------------------------------------
let lastSesiPerfect = false;

function sesiKey(prefix) {
    return prefix + getCurrentCategory();
}

function getLulusList() {
    try {
        const a = JSON.parse(localStorage.getItem(sesiKey("kotobaSesiLulus_")));
        return Array.isArray(a) ? a : [];
    } catch (e) {
        return [];
    }
}

function isSesiLulus(n) {
    return getLulusList().indexOf(n) !== -1;
}

function markSesiLulus(n) {
    const a = getLulusList();
    if (a.indexOf(n) === -1) {
        a.push(n);
        try {
            localStorage.setItem(sesiKey("kotobaSesiLulus_"), JSON.stringify(a));
        } catch (e) {}
    }
}

function saveSesiPilihan(n) {
    try {
        localStorage.setItem(sesiKey("kotobaSesiPilih_"), String(n));
    } catch (e) {}
}

// Sesi terakhir dipilih; jika belum ada, sesi pertama yang belum lulus
function loadSesiPilihan() {
    const total = getTotalSesi();
    let n = 0;
    try {
        n = parseInt(localStorage.getItem(sesiKey("kotobaSesiPilih_")), 10) || 0;
    } catch (e) {}
    if (n < 1 || n > total) {
        n = 1;
        for (let i = 1; i <= total; i++) {
            if (!isSesiLulus(i)) { n = i; break; }
        }
    }
    return n;
}

// ------------------------------------------------------------
// HAFALAN (flashcard) MODE SESI
// ------------------------------------------------------------
let hafalanSesi = 1;
let hafalanDeck = [];

// Daftar kartu yang sedang dipakai: deck sesi (N3) atau seluruh kotoba (kategori lain)
function flashList() {
    return (isSessionMode() && hafalanDeck.length > 0) ? hafalanDeck : kotobaData;
}

function buildHafalanDeck(n) {
    hafalanSesi = n;
    flashIndex = 0;
    hafalanDeck = buildSesiQuestions(n);
}

// Dropdown sesi kustom (daftar angka tidak boleh keluar dari kotak kartu)
let sesiOutsideBound = false;

function closeSesiLists() {
    document.querySelectorAll(".kt-sesi-list").forEach(l => { l.style.display = "none"; });
}

function openSesiList(dd) {
    const list = dd.querySelector(".kt-sesi-list");
    const card = dd.closest(".card");
    closeSesiLists();
    list.style.display = "block";

    // Batasi tinggi daftar agar tetap di dalam kartu (scroll di dalam daftar)
    let maxH = 200;
    if (card) {
        const cr = card.getBoundingClientRect();
        const dr = dd.getBoundingClientRect();
        maxH = Math.min(200, cr.bottom - dr.bottom - 4 - 12);
    } else {
        const dr = dd.getBoundingClientRect();
        maxH = Math.min(200, window.innerHeight - dr.bottom - 80);
    }
    list.style.maxHeight = Math.max(72, maxH) + "px";

    const active = list.querySelector(".kt-sesi-item.active");
    if (active) list.scrollTop = Math.max(0, active.offsetTop - 4);
}

// Mengisi/menyamakan dropdown sesi di tab Hafalan dan Latihan (hanya nomor sesi)
function syncSesiSelects(force) {
    const total = getTotalSesi();

    if (!sesiOutsideBound) {
        sesiOutsideBound = true;
        document.addEventListener("click", closeSesiLists);
    }

    ["kotobaSesiDD"].forEach(id => {
        const dd = document.getElementById(id);
        if (!dd) return;

        if (!dd.dataset.bound) {
            dd.dataset.bound = "1";
            dd.innerHTML = '<button type="button" class="kt-sesi-btn" aria-label="Pilih sesi"></button>' +
                           '<div class="kt-sesi-list" style="display:none;"></div>';

            // Cegah klik/sentuh dropdown ikut membalik kartu hafalan atau memicu swipe
            ["click", "mousedown", "touchstart", "touchend"].forEach(ev => {
                dd.addEventListener(ev, e => e.stopPropagation());
            });

            dd.querySelector(".kt-sesi-btn").addEventListener("click", () => {
                const list = dd.querySelector(".kt-sesi-list");
                if (list.style.display === "none") {
                    openSesiList(dd);
                } else {
                    list.style.display = "none";
                }
            });

            dd.querySelector(".kt-sesi-list").addEventListener("click", e => {
                const item = e.target.closest(".kt-sesi-item");
                if (!item) return;
                dd.querySelector(".kt-sesi-list").style.display = "none";
                selectSesi(parseInt(item.dataset.n, 10));
            });
        }

        const btn = dd.querySelector(".kt-sesi-btn");
        const list = dd.querySelector(".kt-sesi-list");

        if (force || list.children.length !== total) {
            list.innerHTML = "";
            for (let i = 1; i <= total; i++) {
                const item = document.createElement("div");
                item.className = "kt-sesi-item";
                item.dataset.n = String(i);
                item.textContent = i + (isSesiLulus(i) ? " \u2713" : "");
                list.appendChild(item);
            }
        }
        Array.from(list.children).forEach(ch => {
            ch.classList.toggle("active", ch.dataset.n === String(sesi));
        });

        btn.innerHTML = "<span>" + sesi + (isSesiLulus(sesi) ? " \u2713" : "") + '</span><span class="kt-caret">\u25BE</span>';
    });
}

// Pindah ke sesi pilihan pengguna
function selectSesi(n) {
    if (!(n >= 1 && n <= getTotalSesi())) return;
    sesi = n;
    saveSesiPilihan(n);
    buildHafalanDeck(n);

    const latihanBox = document.getElementById("latihanBox");
    const latihanAktif = latihanBox && !latihanBox.classList.contains("hidden");
    if (latihanAktif) {
        startLatihan(true, true);
    } else {
        showFlashcard();
    }
    syncSesiSelects();
}

function isShown(id) {
    const el = document.getElementById(id);
    return !!el && !el.classList.contains("hidden");
}

// Baris bar progres + dropdown sesi (di luar kartu) hanya tampil di tab Hafalan/Latihan
function refreshSesiHead() {
    const head = document.getElementById("kotobaSesiHead");
    if (!head) return;
    const aktif = isSessionMode() && (isShown("hafalanBox") || isShown("latihanBox"));
    head.style.display = aktif ? "flex" : "none";
}

// Pantau perpindahan tab (kelas "hidden") agar baris sesi ikut tampil/sembunyi dan bar menyesuaikan
let sesiObserver = null;
let sesiObservedEl = null;
function bindSesiObserver() {
    const box = document.getElementById("hafalanBox");
    if (!box || box === sesiObservedEl || typeof MutationObserver === "undefined") return;
    if (sesiObserver) sesiObserver.disconnect();
    sesiObservedEl = box;
    sesiObserver = new MutationObserver(() => {
        refreshSesiHead();
        if (isShown("latihanBox")) {
            updateLatihanProgress(currentQuestion);
        } else if (isShown("hafalanBox")) {
            updateHafalanSesiInfo();
        }
    });
    ["hafalanBox", "latihanBox", "kotobaListBox", "resultBox"].forEach(id => {
        const el = document.getElementById(id);
        if (el) sesiObserver.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
}

// Bar progres hafalan = kartu yang sedang dibuka / total kartu sesi
function updateHafalanSesiInfo() {
    bindSesiObserver();
    refreshSesiHead();
    if (!(isSessionMode() && hafalanDeck.length > 0)) return;
    syncSesiSelects();
    const fill = document.getElementById("kotobaProgressFill");
    if (fill && isShown("hafalanBox")) {
        fill.style.width = Math.round(((flashIndex + 1) / hafalanDeck.length) * 100) + "%";
    }
}

// Bar progres latihan = soal yang sudah dijawab / total soal sesi
function updateLatihanProgress(answered) {
    bindSesiObserver();
    refreshSesiHead();
    const latihanBox = document.getElementById("latihanBox");
    const oldInfo = latihanBox ? latihanBox.querySelector(".info") : null;
    if (isSessionMode() && latihanData.length > 0) {
        if (oldInfo) oldInfo.style.display = "none"; // keterangan Sesi/Soal diganti bar progres
        syncSesiSelects();
        const fill = document.getElementById("kotobaProgressFill");
        if (fill && isShown("latihanBox")) {
            fill.style.width = Math.round((answered / latihanData.length) * 100) + "%";
        }
    } else if (oldInfo) {
        oldInfo.style.display = "";
    }
}

// Semua kartu sesi sudah dilihat -> acak ulang dan ulangi sesi yang sama
function finishHafalanSesi() {
    shuffleArray(hafalanDeck);
    flashIndex = 0;
    showFlashcard();
}

// Elemen DOM diambil secara dinamis di dalam fungsi agar aman saat transisi SPA

// Helper untuk kapitalisasi huruf pertama
function capitalizeFirstLetter(string) {
    if (!string) return "";
    string = string.trim();
    return string.charAt(0).toUpperCase() + string.slice(1);
}

/**
 * Mendapatkan kategori aktif dengan memprioritaskan kategori hafalan lokal
 * agar mandiri dari kategori ujian CBT.
 */
function getCurrentCategory() {
    return localStorage.getItem("kotobaCategory") || (typeof getActiveCategory === "function" ? getActiveCategory() : "");
}

// ============================================================
// INISIALISASI DATA DARI BIDANG AKTIF (MENDUKUNG MODE OFFLINE)
// ============================================================
async function initKotoba() {
    // PENGAMAN: Jangan jalankan inisialisasi jika elemen utama belum dirender di layar (kasus SPA Home)
    if (!document.getElementById("kotobaText")) {
        return;
    }

    const kategoriAktif = getCurrentCategory(); 

    if (!kategoriAktif) {
        alert("Silakan pilih bidang ujian terlebih dahulu.");
        const selectionScreen = document.getElementById("selectionScreen");
        if (selectionScreen && selectionScreen.classList.contains("hidden")) {
            if (typeof goBackToSelection === "function") {
                goBackToSelection();
            }
        } else {
            if (window.AppRouter) {
                window.AppRouter.navigate("home");
            } else {
                window.location.href = "dashboard.html";
            }
        }
        return;
    }

    // 1. MEMUAT CONFIG DENGAN FALLBACK OFFLINE CACHE
    let config = null;
    try {
        if (typeof loadConfig === "function") {
            config = await loadConfig(kategoriAktif);
            if (config) {
                // Simpan ke cache jika berhasil mengambil data terbaru
                localStorage.setItem(`kotoba_config_cache_${kategoriAktif}`, JSON.stringify(config));
            }
        }
    } catch (configError) {
        console.warn("[KOTOBA] Gagal mengambil config dari server (Offline). Mencoba memuat dari cache lokal...", configError);
        
        // Coba memuat dari cache localStorage
        try {
            const cachedConfig = localStorage.getItem(`kotoba_config_cache_${kategoriAktif}`);
            if (cachedConfig) {
                config = JSON.parse(cachedConfig);
            }
        } catch (e) {
            console.error("[KOTOBA] Gagal membaca cache config lokal:", e);
        }

        // Jika cache masih kosong, buat fallback nama tampilan standar
        if (!config) {
            const defaultTitles = {
                'pm': 'Food & Beverage',
                'kaigo': 'Care Worker',
                'n3': 'JLPT N3',
                'n4': 'JLPT N4',
                'jft': 'JFT-Basic'
            };
            config = { displayName: defaultTitles[kategoriAktif] || "Belajar Kotoba" };
        }
    }

    // Terapkan judul halaman dari config hasil load / fallback
    if (config && config.displayName) {
        const titleEl = document.getElementById("kotobaTitle");
        if (titleEl) {
            titleEl.innerText = config.displayName;
        }
        document.title = config.displayName;
    }

    // 2. MEMUAT DATA KOTOBA DENGAN FALLBACK OFFLINE CACHE
    let rawData = null;
    try {
        const response = await fetch(`data/${kategoriAktif}/kotoba.json`);
        if (!response.ok) {
            throw new Error(`Gagal memuat data dari server. HTTP Status: ${response.status}`);
        }
        rawData = await response.json();
        
        // Simpan data terbaru ke cache lokal untuk penggunaan offline di masa mendatang
        if (Array.isArray(rawData)) {
            localStorage.setItem(`kotoba_data_cache_${kategoriAktif}`, JSON.stringify(rawData));
        }
    } catch (fetchError) {
        console.warn("[KOTOBA] Gagal mengambil data terbaru dari server (Offline). Mencoba memuat dari cache lokal...", fetchError);
        
        // Membaca data cadangan dari localStorage
        try {
            const cachedData = localStorage.getItem(`kotoba_data_cache_${kategoriAktif}`);
            if (cachedData) {
                rawData = JSON.parse(cachedData);
                console.log(`[KOTOBA] Berhasil memuat ${rawData.length} entri dari cache lokal offline.`);
            }
        } catch (cacheError) {
            console.error("[KOTOBA] Gagal mengurai cache data lokal:", cacheError);
        }
    }

    // 3. RENDER DATA (DARI FETCH MAUPUN CACHE LOKAL)
    if (rawData && Array.isArray(rawData)) {
        kotobaData = rawData.map((item, index) => ({
            t: item.t,
            i: capitalizeFirstLetter(item.i),
            d: capitalizeFirstLetter(item.d),
            s: item.s,          // kode sesi (khusus N3), opsional
            idx: index          // urutan asli di file, untuk pembagian sesi otomatis
        }));
        
        if (isSessionMode()) {
            sesi = loadSesiPilihan();
            buildHafalanDeck(sesi);
        }

        showFlashcard();
    } else {
        // Jika data belum pernah dibuka saat online dan memori cache kosong
        const errorMsg = document.getElementById("kotobaText");
        if (errorMsg) {
            errorMsg.innerHTML = `<span style="font-size: 16px; color: var(--md-danger, #dc3545);">Data belum tersedia secara offline. Harap sambungkan ke internet sekali untuk menyimpan data di perangkat ini.</span>`;
        }
    }
}

// Hanya jalankan otomatis saat DOM load jika elemen penampung sudah tersedia secara fisik di HTML awal (non-SPA)
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("kotobaText")) {
        initKotoba();
    }
});

// ============================================================
// FUNGSI FLASHCARD & NAVIGASI (HAFALAN)
// ============================================================
function showFlashcard() {
  const list = flashList();
  if (list.length === 0) return;

  const kotobaText = document.getElementById("kotobaText");
  const artiText = document.getElementById("artiText");
  const penjelasanText = document.getElementById("penjelasanText");

  // Pengaman jika elemen belum ter-render di dalam view
  if (!kotobaText || !artiText || !penjelasanText) return;

  kotobaText.innerHTML = list[flashIndex].t;
  artiText.innerHTML = list[flashIndex].i;
  penjelasanText.innerHTML = list[flashIndex].d || "";
  updateHafalanSesiInfo();

  artiText.style.display = "none";
  penjelasanText.style.display = "none";

  if (isFuriganaHidden()) {
    const rtElements = kotobaText.querySelectorAll("rt");
    rtElements.forEach(rt => {
      rt.style.visibility = "hidden";
    });
  }

  const flashBtn = document.getElementById("flashBtn");
  if (flashBtn) {
    flashBtn.innerText = "Lihat Arti";
  }
}

function showArti() {
  const kotobaText = document.getElementById("kotobaText");
  const artiText = document.getElementById("artiText");
  const penjelasanText = document.getElementById("penjelasanText");

  if (!kotobaText || !artiText || !penjelasanText) return;

  artiText.style.display = "block";
  penjelasanText.style.display = "block";

  if (isFuriganaHidden()) {
    const rtElements = kotobaText.querySelectorAll("rt");
    rtElements.forEach(rt => {
      rt.style.visibility = "visible";
    });
  }

  const flashBtn = document.getElementById("flashBtn");
  if (flashBtn) {
    flashBtn.innerText = "Next";
  }
}

function flashAction() {
  const artiText = document.getElementById("artiText");
  if (!artiText) return;

  if (artiText.style.display === "none") {
    showArti();
  } else {
    nextFlashcard();
  }
}

function nextFlashcard() {
  flashIndex++;
  if (flashIndex >= flashList().length) {
    if (isSessionMode() && hafalanDeck.length > 0) {
      finishHafalanSesi();
      return;
    }
    flashIndex = 0;
  }
  showFlashcard();
}

function showHafalan() {
  const hafalanBox = document.getElementById("hafalanBox");
  if (!hafalanBox) return;

  const dariTabLain = hafalanBox.classList.contains("hidden");

  const kotobaListBox = document.getElementById("kotobaListBox");
  const latihanBox = document.getElementById("latihanBox");
  const resultBox = document.getElementById("resultBox");

  if (kotobaListBox) kotobaListBox.classList.add("hidden");
  hafalanBox.classList.remove("hidden");
  if (latihanBox) latihanBox.classList.add("hidden");
  if (resultBox) resultBox.classList.add("hidden");

  if (dariTabLain && kotobaData.length > 0) {
    shuffleArray(flashList());
    flashIndex = 0;
    showFlashcard();
  }
}

// ====================
// ACAK DATA (HAFALAN & LATIHAN)
// ====================
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function acakData() {
  if (kotobaData.length === 0) return;

  shuffleArray(flashList());
  flashIndex = 0;
  showFlashcard();

  currentQuestion = 0;
  benar = 0;
  salah = 0;
  latihanData = [...kotobaData];
  shuffleArray(latihanData);
  latihanData = latihanData.slice(0, 20);
  if (isSessionMode()) {
    const sq = buildSesiQuestions(sesi);
    if (sq.length > 0) latihanData = sq;
  }

  const latihanBox = document.getElementById("latihanBox");
  const isLatihanActive = latihanBox && !latihanBox.classList.contains("hidden");
  if (isLatihanActive) {
    loadQuestion();
  }
}

// ====================
// MODE LATIHAN
// ====================
function startLatihan(forceNew = true, keepSesi = false) {
  if (kotobaData.length === 0) return;

  const kotobaListBox = document.getElementById("kotobaListBox");
  const hafalanBox = document.getElementById("hafalanBox");
  const latihanBox = document.getElementById("latihanBox");
  const resultBox = document.getElementById("resultBox");

  if (kotobaListBox) kotobaListBox.classList.add("hidden");
  if (hafalanBox) hafalanBox.classList.add("hidden");
  if (latihanBox) latihanBox.classList.remove("hidden");
  if (resultBox) resultBox.classList.add("hidden");
  
  if (forceNew || latihanData.length === 0) {
    currentQuestion = 0;
    benar = 0;
    salah = 0;

    latihanData = [...kotobaData];
    shuffleArray(latihanData);
    latihanData = latihanData.slice(0, 20);

    if (isSessionMode()) {
      // Sesi mengikuti pilihan di dropdown (variabel sesi)
      const sq = buildSesiQuestions(sesi);
      if (sq.length > 0) latihanData = sq;
    }
  }

  loadQuestion();
}

function loadQuestion() {
  const questionNumber = document.getElementById("questionNumber");
  const sessionText = document.getElementById("sessionText");
  const questionText = document.getElementById("questionText");
  const optionsBox = document.getElementById("optionsBox");

  if (questionNumber) questionNumber.innerText = currentQuestion + 1;
  if (sessionText) sessionText.innerText = sesi;

  const sessionTotal = document.getElementById("sessionTotal");
  const questionTotal = document.getElementById("questionTotal");
  if (sessionTotal) sessionTotal.innerText = isSessionMode() ? getTotalSesi() : 5;
  if (questionTotal) questionTotal.innerText = latihanData.length;
  updateLatihanProgress(currentQuestion);

  const soal = latihanData[currentQuestion];
  if (!soal) return;

  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = soal.t;
  // N3: furigana tetap tampil di latihan; kategori lain tetap disembunyikan
  if (!isSessionMode()) {
    const rtElements = tempDiv.querySelectorAll("rt");
    rtElements.forEach(rt => rt.remove());
  } 
  
  if (questionText) questionText.innerHTML = tempDiv.innerHTML;

  if (optionsBox) {
    optionsBox.innerHTML = "";

    let pilihan = [soal.i];
    const maxOptions = Math.min(3, kotobaData.length);
    while (pilihan.length < maxOptions) {
      let random = kotobaData[Math.floor(Math.random() * kotobaData.length)].i;
      if (!pilihan.includes(random)) {
        pilihan.push(random);
      }
    }

    shuffleArray(pilihan);

    pilihan.forEach(p => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerHTML = p;
      btn.onclick = () => checkAnswer(btn, p, soal.i);
      optionsBox.appendChild(btn);
    });
  }
}

function checkAnswer(button, selected, correct) {
  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach(btn => {
    btn.disabled = true;
    if (btn.innerHTML === correct) {
      btn.classList.add("correct");
    }
  });

  if (selected === correct) {
    benar++;
    button.classList.add("correct", "kt-correct-pop");
  } else {
    salah++;
    button.classList.add("wrong");
  }

  updateLatihanProgress(currentQuestion + 1);

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion >= latihanData.length) {
      showResult();
    } else {
      loadQuestion();
    }
  }, 1200);
}

function showResult() {
  const latihanBox = document.getElementById("latihanBox");
  const resultBox = document.getElementById("resultBox");
  const nilaiText = document.getElementById("nilaiText");
  const benarText = document.getElementById("benarText");
  const salahText = document.getElementById("salahText");

  if (latihanBox) latihanBox.classList.add("hidden");
  if (resultBox) resultBox.classList.remove("hidden");

  let nilai = Math.round((benar / latihanData.length) * 100);
  if (nilaiText) nilaiText.innerText = nilai;
  if (benarText) benarText.innerText = benar;
  if (salahText) salahText.innerText = salah;

  if (isSessionMode()) {
    const total = getTotalSesi();
    lastSesiPerfect = (latihanData.length > 0 && benar === latihanData.length);
    if (lastSesiPerfect) {
      markSesiLulus(sesi);
      syncSesiSelects(true);
    }
    const heading = resultBox ? resultBox.querySelector("h2") : null;
    if (heading) {
      heading.innerText = lastSesiPerfect ? "Sesi " + sesi + " Lulus \u2713" : "Hasil Sesi";
    }
    const nextBtn = resultBox ? resultBox.querySelector("button") : null;
    if (nextBtn) {
      if (!lastSesiPerfect) {
        nextBtn.innerText = "Ulangi Sesi " + sesi;
      } else {
        nextBtn.innerText = sesi >= total ? "Ulangi dari Sesi 1" : "Lanjut ke Sesi " + (sesi + 1);
      }
    }
  }
}

function nextSession() {
  if (isSessionMode()) {
    // Lulus (semua benar) -> sesi berikutnya; belum lulus -> ulangi sesi yang sama
    if (lastSesiPerfect) {
      sesi = sesi >= getTotalSesi() ? 1 : sesi + 1;
    }
    saveSesiPilihan(sesi);
    buildHafalanDeck(sesi);
    startLatihan(true, true);
    return;
  }

  if (sesi >= 5) {
    sesi = 1;
  } else {
    sesi++;
  }
  startLatihan();
}

// ====================
// LIST VIEW (Urut Abjad Arti ID - Dioptimalkan Tanpa Deskripsi)
// ====================
function showKotobaList() {
    const hafalanBox = document.getElementById('hafalanBox');
    const latihanBox = document.getElementById('latihanBox');
    const resultBox = document.getElementById('resultBox');
    const listBox = document.getElementById('kotobaListBox');
    const container = document.getElementById('listContainer');

    if (hafalanBox) hafalanBox.classList.add('hidden');
    if (latihanBox) latihanBox.classList.add('hidden');
    if (resultBox) resultBox.classList.add('hidden');
    if (listBox) listBox.classList.remove('hidden');

    if (!container) return;
    container.innerHTML = ""; 

    const sortedData = [...kotobaData].sort((a, b) => {
        return a.i.localeCompare(b.i, 'id', { sensitivity: 'base' });
    });

    sortedData.forEach((data) => {
        const item = document.createElement('div');
        item.className = 'kotoba-item';
        
        item.innerHTML = `
            <ruby>${data.t}</ruby>
            <div class="item-arti">${data.i}</div>
        `;
        container.appendChild(item);
    });
}

function filterKotoba() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    let input = searchInput.value.toLowerCase();
    let items = document.getElementsByClassName('kotoba-item');
    
    for (let i = 0; i < items.length; i++) {
        if (items[i].innerText.toLowerCase().includes(input)) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
}

// ============================================================
// NAVIGASI KEMBALI (BACK)
// ============================================================
function goBack() {
    const kotobaScreen = document.getElementById("kotobaScreen");
    const selectionScreen = document.getElementById("selectionScreen");

    if (kotobaScreen && !kotobaScreen.classList.contains("hidden")) {
        if (typeof goBackToSelection === "function") {
            goBackToSelection();
        } else {
            localStorage.removeItem("kotobaCategory");
            kotobaScreen.classList.add("hidden");
            if (selectionScreen) {
                selectionScreen.classList.remove("hidden");
            }
        }
    } else {
        if (window.AppRouter) {
            window.AppRouter.navigate("home");
        } else {
            location.href = "dashboard.html";
        }
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {
        const tag = (document.activeElement && document.activeElement.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA") return;

        e.preventDefault();
        goBack();
    }
});

// Mengekspos fungsi secara eksplisit ke scope global agar dapat diakses oleh SPA Router
window.showHafalan = showHafalan;
window.showKotobaList = showKotobaList;
window.startLatihan = startLatihan;
window.initKotoba = initKotoba;
window.flashAction = flashAction;
window.acakData = acakData;
window.filterKotoba = filterKotoba;
window.nextSession = nextSession;