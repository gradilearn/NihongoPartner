/**
 * js/offline-handler.js (Diperbarui - Optimasi BFCache & Riwayat Kembali)
 * Utilitas global untuk memantau status jaringan dan memblokir navigasi ke
 * halaman/rute online-only sebelum browser memicu error native.
 */
(function() {
    "use strict";

    // 1. Tentukan rute SPA (menggunakan hash #) yang memerlukan koneksi internet
    const ONLINE_ONLY_SPA_ROUTES = [
        "#profil-sync" // "#obrolan" ditangani langsung secara inline oleh obrolan-view.js
    ];

    // 2. Tentukan nama file HTML eksternal/standalone yang memerlukan koneksi internet
    const ONLINE_ONLY_PAGES = [
        "chatai.html"
    ];

    // Injeksi CSS Overlay Global agar peringatan muncul rapi di layar
    function injectOfflineStyles() {
        if (document.getElementById("offline-warning-style")) return;
        const style = document.createElement("style");
        style.id = "offline-warning-style";
        style.textContent = `
            #offline-warning-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: rgba(15, 23, 42, 0.96);
                z-index: 999999;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 24px;
                box-sizing: border-box;
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                animation: fadeInOffline 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
            }
            .offline-card {
                background: var(--md-surface, #ffffff);
                color: var(--md-on-surface, #0F172A);
                padding: 32px 24px;
                border-radius: 20px;
                max-width: 400px;
                width: 100%;
                text-align: center;
                box-shadow: var(--md-shadow-3, 0 10px 25px -5px rgba(0,0,0,0.3));
                border: 1px solid var(--md-outline, #E2E8F0);
            }
            html[data-theme="dark"] .offline-card {
                background: #1e293b;
                color: #f8fafc;
                border-color: #334155;
            }
            .offline-icon {
                width: 60px;
                height: 60px;
                background: rgba(220, 53, 69, 0.1);
                color: var(--md-danger, #dc3545);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 18px auto;
            }
            .offline-icon svg {
                width: 30px;
                height: 30px;
            }
            .offline-card h2 {
                font-size: 19px;
                font-weight: 700;
                margin-bottom: 10px;
                color: var(--md-on-surface, #0F172A);
            }
            html[data-theme="dark"] .offline-card h2 {
                color: #ffffff;
            }
            .offline-card p {
                font-size: 14px;
                line-height: 1.5;
                color: var(--md-on-surface-variant, #64748b);
                margin-bottom: 24px;
            }
            html[data-theme="dark"] .offline-card p {
                color: #94a3b8;
            }
            .offline-actions {
                display: flex;
                gap: 12px;
                justify-content: center;
            }
            .offline-btn-retry {
                background: var(--md-primary, #608a2d);
                color: white;
                border: none;
                padding: 12px 20px;
                border-radius: var(--md-radius-sm, 12px);
                font-weight: 700;
                cursor: pointer;
                flex: 1;
                font-size: 13px;
                transition: opacity 0.2s;
            }
            .offline-btn-retry:hover {
                opacity: 0.9;
            }
            .offline-btn-back {
                background: var(--md-surface-variant, #F1F5F9);
                color: var(--md-on-surface, #0F172A);
                border: 1px solid var(--md-outline, #E2E8F0);
                padding: 12px 20px;
                border-radius: var(--md-radius-sm, 12px);
                font-weight: 700;
                cursor: pointer;
                flex: 1;
                font-size: 13px;
            }
            html[data-theme="dark"] .offline-btn-back {
                background: #334155;
                color: #f8fafc;
                border-color: #475569;
            }
            .offline-spinner {
                display: inline-block;
                width: 14px;
                height: 14px;
                border: 2.2px solid rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                border-top-color: #ffffff;
                animation: offline-spin-keyframes 0.8s linear infinite;
                margin-right: 8px;
                vertical-align: middle;
            }
            @keyframes offline-spin-keyframes {
                to { transform: rotate(360deg); }
            }
            @keyframes fadeInOffline {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }

    // Fungsi untuk membuat dan menampilkan overlay peringatan offline
    function createOfflineOverlay() {
        if (document.getElementById("offline-warning-overlay")) return;

        injectOfflineStyles(); // Pastikan CSS disuntikkan sebelum overlay ditampilkan

        const overlay = document.createElement("div");
        overlay.id = "offline-warning-overlay";
        overlay.innerHTML = `
            <div class="offline-card">
                <div class="offline-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M1 1l22 22M16.72 11.06A10.94 10.94 0 0 1 19 12.5M5 12.5a10.94 10.94 0 0 1 5.83-2.84M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />
                    </svg>
                </div>
                <h2>Koneksi Terputus</h2>
                <p>Halaman ini memerlukan koneksi internet aktif. Silakan aktifkan data seluler atau Wi-Fi pada perangkat Anda untuk melanjutkan.</p>
                <div class="offline-actions">
                    <button id="offline-btn-retry" class="offline-btn-retry" style="display: flex; align-items: center; justify-content: center;">Coba Lagi</button>
                    <button class="offline-btn-back" onclick="handleOfflineBack()">Kembali</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const btnRetry = overlay.querySelector("#offline-btn-retry");
        btnRetry.onclick = async function () {
            btnRetry.disabled = true;
            btnRetry.innerHTML = '<span class="offline-spinner"></span> Menghubungkan...';

            // Delay kosmetik singkat 1 detik
            await new Promise(function (resolve) { setTimeout(resolve, 1000); });

            // 1. Cek status koneksi fisik dari browser
            if (!navigator.onLine) {
                btnRetry.disabled = false;
                btnRetry.innerHTML = "Coba Lagi";
                return; // Kembali ke status semula secara senyap tanpa memunculkan alert
            }

            // 2. Jika browser mendeteksi ada koneksi, lakukan uji muatan data asinkron
            try {
                const response = await fetch("css/design-tokens.css", { method: "HEAD", cache: "no-store" });
                if (response.ok || response.status) {
                    // Koneksi terverifikasi sukses, bersihkan overlay dan muat ulang halaman penuh secara mulus
                    removeOfflineOverlay();
                    document.body.style.overflow = "";
                    window.location.reload();
                } else {
                    throw new Error();
                }
            } catch (e) {
                btnRetry.disabled = false;
                btnRetry.innerHTML = "Coba Lagi";
            }
        };
    }

    // Fungsi untuk menghapus overlay peringatan
    function removeOfflineOverlay() {
        const overlay = document.getElementById("offline-warning-overlay");
        if (overlay) {
            overlay.remove();
        }
    }

    // ============================================================
    // PERBAIKAN: FUNGSI NAVIGASI KEMBALI MENGGUNAKAN SEJARAH BROWSER (BFCache)
    // ============================================================
    window.handleOfflineBack = function() {
        removeOfflineOverlay();
        document.body.style.overflow = "";

        const currentPath = window.location.pathname.split("/").pop() || "index.html";

        // Kasus A: Jika pengguna berada di halaman standalone (seperti chatai.html)
        if (currentPath !== "index.html" && currentPath !== "") {
            // Gunakan history.back() agar browser merestorasi halaman index.html secara instan dari BFCache
            if (window.history && window.history.length > 1) {
                window.history.back();
            } else {
                // Fallback aman jika tidak ada histori tersimpan
                window.location.href = "index.html#home";
            }
        }
        // Kasus B: Jika berada di index.html (SPA shell)
        // Kita cukup menutup overlay saja secara senyap tanpa berpindah rute hash.
        // Hal ini membuat pengguna tetap berada di tab terakhir yang sedang mereka buka.
    };

    // Memeriksa status jaringan pada halaman aktif saat ini
    function checkNetworkStatus() {
        const isOffline = !navigator.onLine;
        const currentHash = window.location.hash || "";
        const currentPath = window.location.pathname.split("/").pop() || "index.html";

        const isOnlineOnlyRoute = ONLINE_ONLY_SPA_ROUTES.some(route => currentHash.startsWith(route));
        const isOnlineOnlyPage = ONLINE_ONLY_PAGES.includes(currentPath);

        if (isOffline && (isOnlineOnlyRoute || isOnlineOnlyPage)) {
            createOfflineOverlay();
            document.body.style.overflow = "hidden";
        } else {
            removeOfflineOverlay();
            document.body.style.overflow = "";
        }
    }

    // INTERSEPSI KLIK LINK / TOMBOL SEBELUM BERPINDAH
    document.addEventListener("click", function(e) {
        const isOffline = !navigator.onLine;
        if (!isOffline) return;

        const anchor = e.target.closest("a");
        if (!anchor) return;

        const href = anchor.getAttribute("href");
        if (!href) return;

        const isTargetOnlineRoute = ONLINE_ONLY_SPA_ROUTES.some(route => href.startsWith(route));
        const isTargetOnlinePage = ONLINE_ONLY_PAGES.some(page => href.includes(page));

        if (isTargetOnlineRoute || isTargetOnlinePage) {
            e.preventDefault();
            createOfflineOverlay();
            document.body.style.overflow = "hidden";
        }
    }, true);

    window.addEventListener("online", checkNetworkStatus);
    window.addEventListener("offline", checkNetworkStatus);
    window.addEventListener("hashchange", checkNetworkStatus);

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", checkNetworkStatus);
    } else {
        checkNetworkStatus();
    }
})();