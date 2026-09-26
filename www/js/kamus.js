// START OF FILE kamus.js
(function () {
  "use strict";

  var DATA = Array.isArray(window.KAMUS_DATA) ? window.KAMUS_DATA : [];
  var STORAGE_KEY_FAV = "nihongo_partner_kamus_favs";

  // Injeksi CSS status Favorit dan tampilan modal secara dinamis
  var style = document.createElement("style");
  style.textContent =
    "#kamusFavBtn.is-fav svg { fill: var(--md-primary, #6366F1) !important; stroke: var(--md-primary, #6366F1) !important; }\n" +
    "@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }\n" +
    ".fav-item { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--md-surface-variant, #1e293b); border-radius: 10px; cursor: pointer; transition: background 0.2s; border: 1px solid var(--md-outline-variant, #334155); }\n" +
    ".fav-item:hover { background: var(--md-secondary-container, #334155); }\n" +
    ".fav-item-main { display: flex; flex-direction: column; gap: 2px; flex: 1; }\n" +
    ".fav-item-kanji { font-size: 18px; font-weight: bold; color: var(--md-on-surface, #fff); }\n" +
    ".fav-item-reading { font-size: 13px; color: var(--md-on-surface-variant, #94a3b8); }\n" +
    ".fav-item-meaning { font-size: 14px; color: var(--md-on-surface, #e2e8f0); margin-top: 4px; }\n" +
    ".fav-item-remove { background: none; border: none; color: #ef4444; padding: 8px; cursor: pointer; margin-left: 8px; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: background 0.2s; }\n" +
    ".fav-item-remove:hover { background: rgba(239, 68, 68, 0.1); }";
  document.head.appendChild(style);

  document.addEventListener("kamusDataLoaded", function () {
    DATA = Array.isArray(window.KAMUS_DATA) ? window.KAMUS_DATA : [];
    openPendingWord();
  });

  function getFavorites() {
    try {
      var favs = localStorage.getItem(STORAGE_KEY_FAV);
      return favs ? JSON.parse(favs) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites(favs) {
    try {
      localStorage.setItem(STORAGE_KEY_FAV, JSON.stringify(favs));
    } catch (e) {}
  }

  function isFavorite(id) {
    return getFavorites().indexOf(id) !== -1;
  }

  function toggleFavorite(id) {
    var favs = getFavorites();
    var idx = favs.indexOf(id);
    if (idx === -1) {
      favs.push(id);
    } else {
      favs.splice(idx, 1);
    }
    saveFavorites(favs);
    return idx === -1;
  }

  function openDetail(id) {
    var entry = DATA.filter(function (item) {
      return item.id === id;
    })[0];

    if (!entry) {
      return false;
    }

    var detailKanjiText = document.getElementById("kamusDetailKanjiText");
    if (detailKanjiText) {
      detailKanjiText.textContent = entry.kanji || "-";
    }

    var detailReading = document.getElementById("kamusDetailReading");
    var detailRomaji = document.getElementById("kamusDetailRomaji");
    if (detailReading) {
      detailReading.textContent = entry.reading || "-";
    }
    if (detailRomaji) {
      detailRomaji.textContent = entry.romaji || "";
    }

    var meaningsEl = document.getElementById("kamusDetailMeanings");
    if (meaningsEl) {
      meaningsEl.innerHTML = (entry.meanings || [])
        .map(function (meaning) {
          return (
            '<div class="kamus-meaning-row">' +
              '<span class="kamus-meaning-flag"></span>' +
              escapeHtml(meaning) +
            "</div>"
          );
        })
        .join("");
    }

    var detailDefinition = document.getElementById("kamusDetailDefinition");
    var detailDefinitionSec = document.getElementById("kamusDefinitionSection");
    if (detailDefinition) {
      if (entry.definition) {
        detailDefinition.textContent = entry.definition;
        if (detailDefinitionSec) detailDefinitionSec.style.display = "block";
      } else {
        detailDefinition.textContent = "-";
        if (detailDefinitionSec) detailDefinitionSec.style.display = "none";
      }
    }

    var detailJlpt = document.getElementById("kamusDetailJlpt");
    if (detailJlpt) {
      if (entry.jlpt) {
        detailJlpt.textContent = entry.jlpt;
        detailJlpt.style.display = "flex";
      } else {
        detailJlpt.style.display = "none";
      }
    }

    var detailWord = document.getElementById("kamusDetailWord");
    if (detailWord) {
      detailWord.textContent = "Detail Kata";
    }

    var favBtn = document.getElementById("kamusFavBtn");
    if (favBtn) {
      favBtn.dataset.id = entry.id;
      favBtn.classList.toggle("is-fav", isFavorite(entry.id));
    }

    window.scrollTo(0, 0);
    return true;
  }

  function escapeHtml(str) {
    return (str || "")
      .toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function openPendingWord() {
    var pendingId = localStorage.getItem("kamusPendingId");
    if (!pendingId) {
      if (DATA.length > 0) {
        window.location.href = "index.html#home";
      }
      return;
    }

    if (openDetail(pendingId)) {
      localStorage.removeItem("kamusPendingId");
    } else if (DATA.length > 0) {
      localStorage.removeItem("kamusPendingId");
      window.location.href = "index.html#home";
    }
  }

  // Event Listener tombol Favorit di Halaman Detail
  var favBtn = document.getElementById("kamusFavBtn");
  if (favBtn) {
    favBtn.addEventListener("click", function (e) {
      var id = e.currentTarget.dataset.id;
      if (id) {
        var added = toggleFavorite(id);
        e.currentTarget.classList.toggle("is-fav", added);
      }
    });
  }

  // LOGIKA DAFTAR FAVORIT (MODAL)
  var btnOpenFavorites = document.getElementById("btnOpenFavorites");
  var favModal = document.getElementById("favModal");
  var btnCloseFavModal = document.getElementById("btnCloseFavModal");
  var favModalList = document.getElementById("favModalList");

  if (btnOpenFavorites && favModal && btnCloseFavModal && favModalList) {
    btnOpenFavorites.addEventListener("click", function () {
      renderFavoritesList();
      favModal.style.display = "flex";
    });

    btnCloseFavModal.addEventListener("click", function () {
      favModal.style.display = "none";
    });

    favModal.addEventListener("click", function (e) {
      if (e.target === favModal) {
        favModal.style.display = "none";
      }
    });
  }

  function renderFavoritesList() {
    if (!favModalList) return;
    favModalList.innerHTML = "";

    var favIds = getFavorites();
    var favEntries = DATA.filter(function (item) {
      return favIds.indexOf(item.id) !== -1;
    });

    if (favEntries.length === 0) {
      favModalList.innerHTML = '<div style="text-align: center; color: var(--md-on-surface-variant, #94a3b8); padding: 40px 20px;">Belum ada kosakata favorit.</div>';
      return;
    }

    favEntries.forEach(function (entry) {
      var itemDiv = document.createElement("div");
      itemDiv.className = "fav-item";

      var mainDiv = document.createElement("div");
      mainDiv.className = "fav-item-main";

      var kanjiReadingDiv = document.createElement("div");
      kanjiReadingDiv.style.display = "flex";
      kanjiReadingDiv.style.alignItems = "baseline";
      kanjiReadingDiv.style.gap = "8px";

      var kanjiEl = document.createElement("span");
      kanjiEl.className = "fav-item-kanji";
      kanjiEl.textContent = entry.kanji || entry.reading || "";

      var readingEl = document.createElement("span");
      readingEl.className = "fav-item-reading";
      readingEl.textContent = entry.kanji ? "(" + (entry.reading || "") + ")" : "";

      kanjiReadingDiv.appendChild(kanjiEl);
      if (entry.kanji && entry.reading) {
        kanjiReadingDiv.appendChild(readingEl);
      }

      var meaningEl = document.createElement("div");
      meaningEl.className = "fav-item-meaning";
      var cleanMeanings = (entry.meanings || []).map(escapeHtml).join(", ");
      meaningEl.textContent = cleanMeanings || "-";

      mainDiv.appendChild(kanjiReadingDiv);
      mainDiv.appendChild(meaningEl);

      var removeBtn = document.createElement("button");
      removeBtn.className = "fav-item-remove";
      removeBtn.setAttribute("aria-label", "Hapus dari favorit");
      removeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>';

      mainDiv.addEventListener("click", function () {
        openDetail(entry.id);
        favModal.style.display = "none";
      });

      removeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleFavorite(entry.id);
        renderFavoritesList();

        var currentDetailFavBtn = document.getElementById("kamusFavBtn");
        if (currentDetailFavBtn && currentDetailFavBtn.dataset.id === entry.id) {
          currentDetailFavBtn.classList.remove("is-fav");
        }
      });

      itemDiv.appendChild(mainDiv);
      itemDiv.appendChild(removeBtn);
      favModalList.appendChild(itemDiv);
    });
  }

  openPendingWord();
})();