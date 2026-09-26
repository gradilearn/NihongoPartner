/**
 * js/theme.js
 * Sistem tema Light/Dark, terpisah dari logika bisnis aplikasi.
 * Disimpan di localStorage key "appTheme" ("light" | "dark").
 * Default mengikuti preferensi sistem OS jika belum pernah diatur user.
 */
(function () {
    "use strict";

    var THEME_KEY = "appTheme";

    function getStoredTheme() {
        return localStorage.getItem(THEME_KEY);
    }

    function getSystemPreferredTheme() {
        return (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)
            ? "dark"
            : "light";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
    }

    function getCurrentTheme() {
        return document.documentElement.getAttribute("data-theme") || "light";
    }

    function setTheme(theme) {
        localStorage.setItem(THEME_KEY, theme);
        applyTheme(theme);
        document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: theme } }));
    }

    function toggleTheme() {
        var next = getCurrentTheme() === "dark" ? "light" : "dark";
        setTheme(next);
        return next;
    }

    // Terapkan tema secepat mungkin (sebelum DOMContentLoaded) agar tidak
    // terjadi "flash" warna salah saat halaman baru dimuat.
    applyTheme(getStoredTheme() || getSystemPreferredTheme());

    // Ekspor agar bisa dipakai komponen lain (mis. tombol toggle di halaman Profil)
    window.AppTheme = {
        get: getCurrentTheme,
        set: setTheme,
        toggle: toggleTheme
    };
})();
