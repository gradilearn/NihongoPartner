/**
 * js/views/kotoba-view.js
 * View "Hafalan Kotoba" - Berjalan penuh dalam arsitektur SPA.
 * Dioptimalkan untuk memanggil fungsi pemroses data dari kotoba.js tanpa konflik.
 */
(function () {
    "use strict";

    function injectStyles() {
        if (document.getElementById("style-kotoba-view-dynamic")) return;
        var style = document.createElement("style");
        style.id = "style-kotoba-view-dynamic";
        style.innerHTML = `
            .kotoba-container {
                padding-left: 20px !important;
                padding-right: 20px !important;
                margin-top: 30px !important;
                margin-left: auto !important;
                margin-right: auto !important;
                max-width: 480px !important;
                box-sizing: border-box;
            }
            .kotoba-header {
                display: none !important; /* Disembunyikan karena sudah ada di topbar */
            }
            [data-theme="dark"] .kotoba-header {
                background: #161b26 !important;
                border: 1px solid rgba(255, 255, 255, 0.05) !important;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
            }
            .kotoba-header h1 {
                margin: 0;
                font-size: 16px !important;
                font-weight: 700;
                text-align: center;
                color: var(--md-on-surface, #0F172A);
                line-height: 1.4;
            }
            [data-theme="dark"] .kotoba-header h1 {
                color: #ffffff;
            }
            .acak-container {
                margin-top: 14px;
                display: flex;
                justify-content: center;
                width: 100%;
            }
            .btn-acak-bawah {
                background: rgba(96, 138, 45, 0.12);
                color: var(--md-primary, #8fce55);
                border: 1px solid rgba(143, 206, 85, 0.15);
                padding: 8px 16px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 700;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                transition: background-color 0.18s ease, transform 0.1s ease;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .btn-acak-bawah:hover {
                background: rgba(96, 138, 45, 0.22);
            }
            .btn-acak-bawah:active {
                transform: scale(0.95);
            }
        `;
        document.head.appendChild(style);
    }

    function render(container) {
        injectStyles();
        var activeCategory = localStorage.getItem("activeCategory") || localStorage.getItem("kotobaCategory");

        if (!activeCategory) {
            window.AppRouter.navigate("home");
            return;
        }

        var titles = {
            'pm': 'Food & Beverage',
            'kaigo': 'Care Worker',
            'n3': 'JLPT N3',
            'n4': 'JLPT N4',
            'jft': 'JFT-Basic'
        };

        var displayTitle = titles[activeCategory] || "Belajar Kotoba";

        container.innerHTML = `
            <div class="kotoba-container">
                <header class="kotoba-header">
                    <h1 id="kotobaTitle">${displayTitle}</h1>
                </header>

                <div class="menu">
                    <button type="button" id="btnHafalanMenu">HAFALAN</button>
                    <button type="button" id="btnLatihanMenu">LATIHAN</button>
                    <button type="button" id="btnListMenu">LIST</button>
                </div>

                <div id="hafalanBox" class="card" style="cursor:pointer;">
                    <div class="kt-head" id="hafalanHead" style="display:none;"><div class="kt-progress"><div class="kt-progress-fill" id="hafalanProgressFill"></div></div><span class="kt-sesi-text">Sesi</span><div class="kt-sesi-dd" id="hafalanSesiDD"></div></div>
                    <div class="kotoba" id="kotobaText"></div>
                    <div class="arti" id="artiText"></div>
                    <div class="penjelasan" id="penjelasanText"></div>
                </div>

                <div class="acak-container">
                    <button id="btnAcakKata" class="btn-acak-bawah" aria-label="Acak Kosakata">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="16 3 21 3 21 8"></polyline>
                            <line x1="4" y1="20" x2="21" y2="3"></line>
                            <polyline points="21 16 21 21 16 21"></polyline>
                            <line x1="15" y1="15" x2="21" y2="21"></line>
                            <line x1="4" y1="4" x2="9" y2="9"></line>
                        </svg>
                        Acak Kata
                    </button>
                </div>

                <div id="latihanBox" class="card hidden">
                    <div class="info">
                        <b>Sesi:</b> <span id="sessionText">1</span>/<span id="sessionTotal">5</span>
                        |
                        <b>Soal:</b> <span id="questionNumber">1</span>/<span id="questionTotal">20</span>
                    </div>
                    <div class="kt-head" id="latihanHead" style="display:none;"><div class="kt-progress"><div class="kt-progress-fill" id="latihanProgressFill"></div></div><span class="kt-sesi-text">Sesi</span><div class="kt-sesi-dd" id="latihanSesiDD"></div></div>
                    <div class="question" id="questionText"></div>
                    <div id="optionsBox"></div>
                </div>

                <div id="kotobaListBox" class="hidden">
                    <div class="search-box" style="margin-bottom: 20px;">
                        <input type="text" id="searchInput" placeholder="Cari kata atau arti..." style="width: 100%; padding: 12px; border-radius: 15px; border: none; box-sizing: border-box;">
                    </div>
                    <div id="listContainer" style="max-height: 500px; overflow-y: auto; display: grid; gap: 10px;"></div>
                </div>

                <div id="resultBox" class="card hidden">
                    <h2>Hasil Sesi</h2>
                    <p>Nilai: <span id="nilaiText"></span></p>
                    <p>Benar: <span id="benarText"></span></p>
                    <p>Salah: <span id="salahText"></span></p>
                    <button type="button" id="btnNextSession">Lanjut</button>
                </div>
            </div>
        `;

        // Event Listeners Menu - Memanggil fungsi pemroses data dari kotoba.js secara aman
        container.querySelector("#btnHafalanMenu").onclick = function() {
            if (typeof window.showHafalan === "function") {
                window.showHafalan();
            }
        };
        
        container.querySelector("#btnLatihanMenu").onclick = function() {
            if (typeof window.startLatihan === "function") {
                window.startLatihan(true);
            }
        };
        
        container.querySelector("#btnListMenu").onclick = function() {
            if (typeof window.showKotobaList === "function") {
                window.showKotobaList();
            }
        };

        container.querySelector("#hafalanBox").onclick = function() {
            if (typeof window.flashAction === "function") {
                window.flashAction();
            }
        };

        container.querySelector("#btnAcakKata").onclick = function() {
            if (typeof window.acakData === "function") {
                window.acakData();
            }
        };

        var searchInput = container.querySelector("#searchInput");
        searchInput.onkeyup = function() {
            if (typeof window.filterKotoba === "function") {
                window.filterKotoba();
            }
        };

        container.querySelector("#btnNextSession").onclick = function() {
            if (typeof window.nextSession === "function") {
                window.nextSession();
            }
        };

        // Inisialisasi logika pengisian data
        if (typeof window.initKotoba === "function") {
            window.initKotoba();
        }
    }

    if (window.AppRouter) {
        window.AppRouter.registerView("kamus", render);
    }
})();