// ==========================================================================
// 1. config.js
// ==========================================================================
// Menyediakan pemetaan folder dan konfigurasi dasar untuk setiap kategori ujian.
var EXAM_CATEGORIES = {
    "pm": {
        folder: "pm",
        title: "Food Manufacturing",
        jpTitle: "飲食料品製造業技能測定試験"
    },
    "kaigo": {
        folder: "kaigo",
        title: "Caregiver",
        jpTitle: "介護技能評価試験"
    },
    // "kaigo_jp" -- versi ujian Bahasa Jepang khusus bidang Kaigo.
    // Ini kategori TERPISAH dari "kaigo" (folder data sendiri: data/kaigo_jp/),
    // dipilih lewat toggle bendera 🇮🇩/🇯🇵 di dashboard-view.js. Tidak
    // memengaruhi materi/kamus kaigo (activeCategory tetap "kaigo").
    "kaigo_jp": {
        folder: "kaigo_jp",
        title: "Caregiver (JP)",
        jpTitle: "介護技能評価試験（日本語版）"
    },
    "n3": {
        folder: "n3",
        title: "JLPT N3",
        jpTitle: "日本語能力試験 N3"
    },
    "n4": {
        folder: "n4",
        title: "JLPT N4",
        jpTitle: "日本語能力試験 N4"
    },
    "jft": {
        folder: "jft",
        title: "JFT-Basic",
        jpTitle: "国際交流基金日本語基礎テスト"
    }
    // "manufaktur" SENGAJA belum ditambahkan -- lihat catatan di bawah.
};

// ==========================================================================
// CHAT AI -- konfigurasi proxy Gemini (Cloudflare Worker)
// ==========================================================================
// Satu API key Gemini dipakai bersama oleh semua user lewat Worker ini --
// key aslinya TIDAK pernah ada di kode aplikasi/APK, lihat gemini-proxy-worker.js
// untuk kode Worker-nya (disimpan & dijalankan terpisah di Cloudflare).
var CHAT_AI_CONFIG = {
    proxyUrl: "https://gemini-proxy.loadd321.workers.dev/",
    appSharedSecret: "npa-2026-secret",
    model: "gemini-3.5-flash",
    historyRetentionDays: 3
};

// Daftarkan variabel ke objek global window secara eksplisit
window.EXAM_CATEGORIES = EXAM_CATEGORIES;
window.CHAT_AI_CONFIG = CHAT_AI_CONFIG;

function getActiveCategory() {
    const category = localStorage.getItem("examCategory");
    return EXAM_CATEGORIES[category] ? category : null;
}

// =========================
// LOAD CONFIG
// =========================

async function loadConfig(category){

    if(!EXAM_CATEGORIES[category]){
        return null;
    }

    try{

        const response = await fetch(
            `data/${EXAM_CATEGORIES[category].folder}/config.json`
        );

        if(!response.ok){
            throw new Error("Config not found");
        }

        return await response.json();

    }catch(error){

        console.error(error);

        return null;
    }
}

// Tambahkan baris berikut di file js/config.js Anda
window.SUPABASE_URL = "https://yidmhsyvjtgqdqlargue.supabase.co";
window.SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlpZG1oc3l2anRncWRxbGFyZ3VlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYyOTY2MjMsImV4cCI6MjEwMTg3MjYyM30.VpxoP6B8UaCEQStUEVPgZ1nefhSjH-hBDHR1G4pBXBc";