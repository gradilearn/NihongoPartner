// js/live-update.js
// Pembaruan isi web (HTML/JS/CSS/JSON) langsung di dalam aplikasi, tanpa instal ulang APK.
// Membutuhkan plugin @capgo/capacitor-updater (mode manual) dan version.json dari GitHub Pages.
(function () {
  "use strict";

  // GANTI dengan alamat GitHub Pages repo Anda
  var VERSION_URL = "https://gradilearn.github.io/NihongoPartner/version.json";
  var CHECK_INTERVAL_MS = 10 * 60 * 1000; // minimal jeda antar cek saat aplikasi dibuka lagi

  var cap = window.Capacitor;
  if (!cap || typeof cap.isNativePlatform !== "function" || !cap.isNativePlatform()) return;

  var U = cap.Plugins && cap.Plugins.CapacitorUpdater;
  if (!U) {
    console.warn("[LiveUpdate] Plugin CapacitorUpdater tidak ditemukan. Pastikan sudah npx cap sync dan APK dibuild ulang.");
    return;
  }

  // WAJIB: tandai versi yang sedang jalan sebagai sehat, kalau tidak plugin akan rollback ke versi sebelumnya
  try { U.notifyAppReady(); } catch (e) {}

  var lastCheck = 0;
  var busy = false;

  function currentVersion() {
    return U.current()
      .then(function (r) { return (r && r.bundle && r.bundle.version) || "builtin"; })
      .catch(function () { return "builtin"; });
  }

  function removeBanner() {
    var old = document.getElementById("liveUpdateBanner");
    if (old) old.remove();
  }

  function showBanner(text, buttons) {
    removeBanner();
    var bar = document.createElement("div");
    bar.id = "liveUpdateBanner";
    bar.style.cssText =
      "position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));" +
      "z-index:99999;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;" +
      "background:#1e293b;color:#fff;font:600 13px/1.4 Inter,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.35);";
    var msg = document.createElement("span");
    msg.style.flex = "1";
    msg.textContent = text;
    bar.appendChild(msg);
    (buttons || []).forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = b.label;
      btn.style.cssText =
        "border:none;border-radius:999px;padding:8px 14px;font:700 12px Inter,sans-serif;cursor:pointer;" +
        (b.primary ? "background:#8fce55;color:#10210a;" : "background:transparent;color:#cbd5e1;");
      btn.addEventListener("click", b.onClick);
      bar.appendChild(btn);
    });
    document.body.appendChild(bar);
  }

  function applyUpdate(info) {
    // Progres unduhan ditampilkan oleh overlay di updater.js (lewat event plugin)
    removeBanner();
    U.download({ url: info.url, version: info.version })
      .then(function (bundle) { return U.set(bundle); }) // aplikasi dimuat ulang dengan versi baru
      .catch(function (err) {
        var detail = "";
        try {
          detail = (err && (err.message || err.error || err.code)) || JSON.stringify(err) || String(err);
        } catch (e) { detail = String(err); }
        console.warn("[LiveUpdate] Gagal:", detail, "| url:", info.url);
        showBanner("Gagal mengunduh: " + detail, [
          { label: "Tutup", onClick: removeBanner }
        ]);
      });
  }

  function check() {
    if (busy || !navigator.onLine) return;
    busy = true;
    lastCheck = Date.now();

    Promise.all([
      fetch(VERSION_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      }),
      currentVersion()
    ])
      .then(function (res) {
        var remote = res[0], current = res[1];
        if (remote && remote.version && remote.url && remote.version !== current) {
          showBanner("Pembaruan baru tersedia.", [
            { label: "Nanti", onClick: removeBanner },
            { label: "Perbarui", primary: true, onClick: function () { applyUpdate(remote); } }
          ]);
        }
      })
      .catch(function (err) { console.warn("[LiveUpdate] Cek versi gagal:", err.message || err); })
      .then(function () { busy = false; });
  }

  document.addEventListener("DOMContentLoaded", function () { setTimeout(check, 2500); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && Date.now() - lastCheck > CHECK_INTERVAL_MS) check();
  });
})();
