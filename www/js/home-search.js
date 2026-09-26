/**
 * js/home-search.js
 * Search box di topbar Halaman Depan (index.html). Logika pencocokan kata
 * (normalize/matchesQuery) SENGAJA disalin persis dari js/kamus.js supaya
 * hasil pencarian di sini identik dengan yang di kamus.html -- kalau
 * logika pencarian di kamus.js diubah nanti, salin ulang perubahannya ke sini juga.
 *
 * Data kosakata dipakai bersama dari js/kamus-data-loader.js (window.KAMUS_DATA).
 */
(function () {
    "use strict";

    function normalize(str) {
        return (str || "").toString().toLowerCase().trim();
    }

    function matchesQuery(entry, query) {
        if (normalize(entry.kanji).indexOf(query) !== -1) return true;
        if (normalize(entry.reading).indexOf(query) !== -1) return true;
        if (normalize(entry.romaji).indexOf(query) !== -1) return true;
        return (entry.meanings || []).some(function (meaning) {
            return normalize(meaning).indexOf(query) !== -1;
        });
    }

    function escapeHtml(str) {
        return (str || "").toString()
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function goToDetail(id) {
        localStorage.setItem("kamusPendingId", id);
        window.location.href = "kamus.html";
    }

    var boundInput = null;

    function init() {
        var inputEl = document.getElementById("topbarSearchInput");
        var dropdown = document.getElementById("topbarSearchDropdown");
        if (!inputEl || !dropdown || inputEl === boundInput) return;
        boundInput = inputEl;

        var currentMatches = [];

        function renderDropdown() {
            var rawQuery = inputEl.value;
            var query = normalize(rawQuery);

            if (!query) {
                currentMatches = [];
                dropdown.classList.remove("is-open");
                dropdown.innerHTML = "";
                return;
            }

            var data = Array.isArray(window.KAMUS_DATA) ? window.KAMUS_DATA : [];
            currentMatches = data.filter(function (entry) { return matchesQuery(entry, query); }).slice(0, 8);

            if (currentMatches.length === 0) {
                var msg = (window.KAMUS_LOAD_STATUS && window.KAMUS_LOAD_STATUS.loading)
                    ? "Sedang memuat database kamus..."
                    : 'Tidak ada hasil untuk "' + escapeHtml(rawQuery) + '".';
                dropdown.innerHTML = '<div class="topbar-search-empty">' + msg + '</div>';
                dropdown.classList.add("is-open");
                return;
            }

            dropdown.innerHTML = currentMatches.map(function (entry) {
                var meaningsPreview = escapeHtml((entry.meanings || []).slice(0, 3).join(", "));
                var readingHtml = (entry.reading && entry.reading !== entry.kanji)
                    ? ' <span class="topbar-search-reading">(' + escapeHtml(entry.reading) + ')</span>'
                    : '';
                return '<div class="topbar-search-item" data-id="' + escapeHtml(entry.id) + '">' +
                            '<div class="topbar-search-word">' + escapeHtml(entry.kanji) + readingHtml + '</div>' +
                            '<div class="topbar-search-meaning">' + meaningsPreview + '</div>' +
                       '</div>';
            }).join("");

            dropdown.classList.add("is-open");
        }

        inputEl.addEventListener("input", renderDropdown);
        inputEl.addEventListener("focus", renderDropdown);

        inputEl.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                // Tidak ada lagi halaman "semua hasil" -- Enter langsung buka hasil teratas
                if (currentMatches.length > 0) {
                    goToDetail(currentMatches[0].id);
                }
            }
        });

        dropdown.addEventListener("click", function (e) {
            var item = e.target.closest(".topbar-search-item");
            if (item) {
                goToDetail(item.dataset.id);
            }
        });

        document.addEventListener("click", function (e) {
            if (dropdown.classList.contains("is-open") && !dropdown.contains(e.target) && e.target !== inputEl) {
                dropdown.classList.remove("is-open");
            }
        });
    }

    // Kotak search dibuat SECARA DINAMIS oleh updateTopbarContent() di index.html
    // (bukan ada dari awal di HTML), dan itu dijalankan oleh listener
    // DOMContentLoaded lain yang terdaftar SETELAH script ini -- jadi kalau kita
    // cuma pasang init() langsung di DOMContentLoaded, elemennya belum ada sama
    // sekali saat init() jalan (gagal diam-diam, search jadi tidak pernah
    // ke-bind di load pertama). MutationObserver di sini menjamin init() selalu
    // dicoba ulang persis saat kontainer topbar berubah, apapun urutan script-nya.
    function watchTopbar() {
        // Coba langsung -- ini yang menangani halaman statis (mis. kotoba.html)
        // di mana kotak search sudah ada di HTML sejak awal, bukan dibuat lewat JS.
        init();

        // Untuk index.html (SPA), kotak search dibuat ULANG lewat JS setiap kali
        // rute berganti -- MutationObserver menjamin init() dicoba lagi tiap kali
        // itu terjadi, apapun urutan script-nya.
        var topbarLeft = document.getElementById("topbar-left-content");
        if (topbarLeft && window.MutationObserver) {
            var observer = new MutationObserver(function () { init(); });
            observer.observe(topbarLeft, { childList: true });
        }
    }

    document.addEventListener("DOMContentLoaded", watchTopbar);
    // Tetap dipertahankan sebagai jaring pengaman tambahan
    document.addEventListener("hashchange", function () { setTimeout(init, 0); });

    // Kalau data kamus baru selesai dimuat sementara pengguna sudah mulai mengetik,
    // segarkan hasil dropdown yang sedang tampil.
    document.addEventListener("kamusDataLoaded", function () {
        var inputEl = document.getElementById("topbarSearchInput");
        if (inputEl && document.activeElement === inputEl) {
            inputEl.dispatchEvent(new Event("input"));
        }
    });
})();