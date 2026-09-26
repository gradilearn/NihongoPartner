/**
 * js/native.js
 * Jembatan integrasi native Android (Capacitor).
 *
 * File ini SENGAJA dipisah dari logika bisnis (exam.js, kotoba.js, storage.js, dll)
 * agar perubahan di sini tidak pernah memengaruhi logika CBT/Kotoba.
 *
 * Saat dijalankan di browser biasa (bukan APK), seluruh isi file ini tidak aktif
 * (isNative() = false), sehingga perilaku website tetap sama persis seperti semula.
 */
(function () {
    "use strict";

    function isNative() {
        return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    }

    document.addEventListener("DOMContentLoaded", function () {

        if (!isNative()) return;

        var Plugins = window.Capacitor.Plugins || {};

        // =========================
        // 1. SPLASH SCREEN
        // =========================
        // Sembunyikan splash begitu konten halaman siap ditampilkan.
        if (Plugins.SplashScreen) {
            Plugins.SplashScreen.hide();
        }

        // =========================
        // 2. STATUS BAR
        // =========================
        // Warna status bar mengikuti brand color aplikasi (#1e293b).
        if (Plugins.StatusBar) {
            Plugins.StatusBar.setStyle({ style: "LIGHT" });
            Plugins.StatusBar.setBackgroundColor({ color: "#0F172A" });
        }

        // =========================
        // 3. TOMBOL BACK ANDROID
        // =========================
        // Perilaku disamakan dengan tombol back browser yang SUDAH ditangani
        // oleh exam.js (pagehide) dan kotoba.js (goBack) agar sesi ujian yang
        // sedang berjalan tetap diperlakukan konsisten.
        //
        // - Jika berada di halaman utama (index.html) atau tidak ada histori
        //   lagi untuk di-back -> tampilkan konfirmasi keluar aplikasi.
        // - Selain itu -> mundur satu langkah di histori navigasi (sama
        //   seperti klik tombol back browser).
        if (Plugins.App) {
            Plugins.App.addListener("backButton", function () {
                var path = window.location.pathname;
                var hash = window.location.hash.replace("#", "");
                var isShell = path.endsWith("index.html") || path.endsWith("/");

                // Di dalam SPA shell: kalau sedang di view selain Beranda,
                // tombol back kembali ke Beranda dulu (bukan langsung keluar app).
                if (isShell && hash && hash !== "home") {
                    window.AppRouter && window.AppRouter.navigate("home");
                    return;
                }

                var isRootPage = isShell && (!hash || hash === "home");
                if (isRootPage || window.history.length <= 1) {
                    if (confirm("Keluar dari aplikasi?")) {
                        Plugins.App.exitApp();
                    }
                } else {
                    window.history.back();
                }
            });
        }
    });
})();
