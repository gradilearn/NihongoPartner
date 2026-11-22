// ============================================================
// updater.js
// Live update (OTA) via @capgo/capacitor-updater
// ============================================================
// PENTING: baris notifyAppReady() WAJIB dipanggil setiap kali app
// dibuka. Kalau tidak dipanggil, Capgo akan menganggap bundle baru
// gagal load dan otomatis ROLLBACK ke versi sebelumnya (safety net
// bawaan plugin ini). Jangan hapus pemanggilan ini.
//
// Karena app ini tidak pakai bundler (semua <script src> biasa),
// plugin diakses lewat window.Capacitor.Plugins, bukan import ES module.
//
// TAMBAHAN: overlay "sedang download pembaruan" yang mengikuti event
// asli dari CapacitorUpdater (bukan animasi buatan) -- jadi overlay
// HANYA muncul kalau memang ada bundle baru yang sedang diunduh, dan
// sama sekali tidak tampil kalau app sudah versi terbaru.
// ============================================================

(function () {
    var overlayEl = null;
    var progressFillEl = null;
    var progressTextEl = null;

    function createOverlay() {
        if (overlayEl) return overlayEl;

        var style = document.createElement("style");
        style.textContent =
            "#ota-update-overlay{position:fixed;inset:0;z-index:999999;" +
            "background:rgba(15,23,42,0.96);display:none;align-items:center;" +
            "justify-content:center;padding:24px;box-sizing:border-box;" +
            "font-family:Inter,system-ui,sans-serif;}" +
            ".ota-update-card{text-align:center;color:#fff;max-width:280px;width:100%;}" +
            ".ota-update-spinner{width:36px;height:36px;margin:0 auto 16px;" +
            "border:3px solid rgba(255,255,255,0.25);border-top-color:#fff;" +
            "border-radius:50%;animation:ota-spin .8s linear infinite;}" +
            "@keyframes ota-spin{to{transform:rotate(360deg);}}" +
            ".ota-update-text{font-size:14px;margin:0 0 16px;opacity:.9;}" +
            ".ota-update-progress-track{width:100%;height:6px;border-radius:999px;" +
            "background:rgba(255,255,255,.15);overflow:hidden;}" +
            ".ota-update-progress-fill{height:100%;width:0%;background:#fff;" +
            "border-radius:999px;transition:width .2s ease;}" +
            ".ota-update-percent{font-size:12px;margin:8px 0 0;opacity:.7;}";
        document.head.appendChild(style);

        overlayEl = document.createElement("div");
        overlayEl.id = "ota-update-overlay";
        overlayEl.innerHTML =
            '<div class="ota-update-card">' +
            '<div class="ota-update-spinner"></div>' +
            '<p class="ota-update-text">Mengunduh pembaruan...</p>' +
            '<div class="ota-update-progress-track">' +
            '<div class="ota-update-progress-fill" id="ota-update-progress-fill"></div>' +
            "</div>" +
            '<p class="ota-update-percent" id="ota-update-percent">0%</p>' +
            "</div>";
        document.body.appendChild(overlayEl);

        progressFillEl = document.getElementById("ota-update-progress-fill");
        progressTextEl = document.getElementById("ota-update-percent");

        return overlayEl;
    }

    function showOverlay() {
        createOverlay();
        overlayEl.style.display = "flex";
    }

    function setProgress(percent) {
        if (!overlayEl) return;
        var clamped = Math.max(0, Math.min(100, Math.round(percent || 0)));
        if (progressFillEl) progressFillEl.style.width = clamped + "%";
        if (progressTextEl) progressTextEl.textContent = clamped + "%";
    }

    function hideOverlay() {
        if (overlayEl) overlayEl.style.display = "none";
    }

    document.addEventListener("DOMContentLoaded", function () {
        if (
            !window.Capacitor ||
            !window.Capacitor.Plugins ||
            !window.Capacitor.Plugins.CapacitorUpdater
        ) {
            return;
        }

        var CapacitorUpdater = window.Capacitor.Plugins.CapacitorUpdater;

        // Bundle baru mulai di-download -- tampilkan overlay.
        CapacitorUpdater.addListener("download", function (info) {
            showOverlay();
            setProgress(info && info.percent);
        });

        // Download selesai -- bundle baru akan dipakai di start berikutnya.
        CapacitorUpdater.addListener("downloadComplete", function () {
            setProgress(100);
            setTimeout(hideOverlay, 500);
        });

        // Sudah versi terbaru -- overlay tidak pernah tampil, tapi tetap
        // ditutup untuk jaga-jaga.
        CapacitorUpdater.addListener("noNeedUpdate", function () {
            hideOverlay();
        });

        // Gagal download -- jangan biarkan user terjebak di layar overlay.
        CapacitorUpdater.addListener("downloadFailed", function () {
            hideOverlay();
        });

        // WAJIB: beri tahu Capgo bundle ini berhasil dimuat -- lihat catatan
        // di atas file ini. JANGAN dihapus.
        CapacitorUpdater.notifyAppReady().catch(function (error) {
            console.error("CapacitorUpdater notifyAppReady error:", error);
        });
    });
})();