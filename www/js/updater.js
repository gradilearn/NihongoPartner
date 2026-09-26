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
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
    if (
        window.Capacitor &&
        window.Capacitor.Plugins &&
        window.Capacitor.Plugins.CapacitorUpdater
    ) {
        window.Capacitor.Plugins.CapacitorUpdater.notifyAppReady()
            .catch(function (error) {
                console.error("CapacitorUpdater notifyAppReady error:", error);
            });
    }
});