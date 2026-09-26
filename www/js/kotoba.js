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
        kotobaData = rawData.map(item => ({
            t: item.t,
            i: capitalizeFirstLetter(item.i),
            d: capitalizeFirstLetter(item.d)
        }));
        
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
  if (kotobaData.length === 0) return;

  const kotobaText = document.getElementById("kotobaText");
  const artiText = document.getElementById("artiText");
  const penjelasanText = document.getElementById("penjelasanText");

  // Pengaman jika elemen belum ter-render di dalam view
  if (!kotobaText || !artiText || !penjelasanText) return;

  kotobaText.innerHTML = kotobaData[flashIndex].t;
  artiText.innerHTML = kotobaData[flashIndex].i;
  penjelasanText.innerHTML = kotobaData[flashIndex].d || "";

  artiText.style.display = "none";
  penjelasanText.style.display = "none";

  if (getCurrentCategory() === "kaigo") {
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

  if (getCurrentCategory() === "kaigo") {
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
  if (flashIndex >= kotobaData.length) {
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
    shuffleArray(kotobaData);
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

  shuffleArray(kotobaData);
  flashIndex = 0;
  showFlashcard();

  currentQuestion = 0;
  benar = 0;
  salah = 0;
  latihanData = [...kotobaData];
  shuffleArray(latihanData);
  latihanData = latihanData.slice(0, 20);

  const latihanBox = document.getElementById("latihanBox");
  const isLatihanActive = latihanBox && !latihanBox.classList.contains("hidden");
  if (isLatihanActive) {
    loadQuestion();
  }
}

// ====================
// MODE LATIHAN
// ====================
function startLatihan(forceNew = true) {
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

  const soal = latihanData[currentQuestion];
  if (!soal) return;

  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = soal.t;
  const rtElements = tempDiv.querySelectorAll("rt");
  rtElements.forEach(rt => rt.remove()); 
  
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
    button.classList.add("correct");
  } else {
    salah++;
    button.classList.add("wrong");
  }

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
}

function nextSession() {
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