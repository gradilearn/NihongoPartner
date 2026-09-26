/**
 * js/views/dashboard-view.js
 * View "CBT Dashboard" - Dikembangkan sebagai modul SPA dengan penanganan mode offline.
 */
(function () {
    "use strict";

    var category = null;
    var config = null;

    function cleanJapanese(str) {
        if (!str) return "";
        return str.replace(/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\uff00-\uffef\u4e00-\u9faf]/g, "").trim();
    }

    function injectStyles() {
        if (document.getElementById("style-dashboard-view-dynamic")) return;
        var style = document.createElement("style");
        style.id = "style-dashboard-view-dynamic";
        style.innerHTML = `
            .dash-container {
                padding-top: 14px !important;
                padding-left: 20px !important;
                padding-right: 20px !important;
                margin: 15px auto !important;
                max-width: 480px !important;
                box-sizing: border-box;
            }
            .dash-header {
                display: none !important; /* Disembunyikan karena sudah ada di topbar */
            }
            [data-theme="dark"] .dash-header {
                background: #161b26 !important;
                border: 1px solid rgba(255, 255, 255, 0.05) !important;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
            }
            #exam-title {
                font-size: 16px !important;
                font-weight: 700;
                margin: 0;
                line-height: 1.4;
            }
            [data-theme="dark"] #exam-title {
                color: #ffffff;
            }
            .stats-section {
                display: grid;
                grid-template-columns: repeat(3, 1fr) !important;
                gap: 8px !important;
                margin-bottom: 14px !important;
            }
            .stat-card {
                padding: 12px 6px !important;
                border-radius: 10px !important;
                text-align: center;
                background-color: var(--md-surface, #fff);
                border: 1px solid var(--md-outline, rgba(0,0,0,0.08));
                box-shadow: var(--md-shadow-1, 0 1px 2px rgba(0,0,0,.05));
            }
            [data-theme="dark"] .stat-card {
                background-color: #11141e !important;
                border: 1px solid rgba(255, 255, 255, 0.04) !important;
            }
            .stat-card h3 {
                font-size: 10px !important;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin: 0 0 4px 0 !important;
            }
            [data-theme="dark"] .stat-card h3 {
                color: #888888 !important;
            }
            .stat-card p {
                font-size: 18px !important;
                font-weight: 700;
                margin: 0 !important;
            }
            [data-theme="dark"] .stat-card p {
                color: #3b82f6 !important;
            }
            .btn-start {
                background: #3b82f6 !important; 
                color: #ffffff !important;
                border-radius: 12px;
                padding: 12px;
                font-size: 15px;
                font-weight: 700;
                border: none;
                width: 100%;
                cursor: pointer;
                transition: background-color 0.22s ease, transform 0.22s ease !important;
            }
            .btn-start:hover {
                background: #2563eb !important;
                transform: translateY(-2px);
            }
            .action-section {
                margin-bottom: 4px !important;
            }
            .history-section {
                margin-top: 15px !important;
            }
            .history-section h2 {
                font-size: 15px !important;
                margin-bottom: 10px !important;
                color: var(--md-on-surface, #0F172A);
            }
            .table-responsive {
                width: 100%;
                overflow-x: auto;
                border-radius: 12px !important;
                border: 1px solid var(--md-outline, rgba(0,0,0,0.08));
                background: var(--md-surface, #fff);
            }
            [data-theme="dark"] .table-responsive {
                border: 1px solid rgba(255, 255, 255, 0.05) !important;
                background: #161b26 !important;
            }
            table {
                width: 100%;
                border-collapse: collapse;
                font-size: 12px !important;
                color: var(--md-on-surface, #0F172A);
            }
            th {
                background: var(--md-surface-variant, #f1f5f9);
                font-size: 10px !important;
                text-transform: uppercase;
                letter-spacing: .4px;
            }
            [data-theme="dark"] th {
                background: rgba(255,255,255,.04) !important;
                color: #888888 !important;
            }
            th, td {
                padding: 10px 8px !important;
                text-align: left;
                border-bottom: 1px solid var(--md-outline, rgba(0,0,0,0.08));
            }
            tbody tr:last-child td {
                border-bottom: none;
            }
            .status-pass { color: #10b981; font-weight: 600; }
            .status-fail { color: #ef4444; font-weight: 600; }
            .btn-review {
                background: none;
                border: 1px solid var(--md-primary, #3b82f6);
                color: var(--md-primary, #3b82f6);
                padding: 4px 8px;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 600;
            }
            .btn-remove {
                background: none;
                border: 1px solid #ef4444;
                color: #ef4444;
                padding: 8px 12px;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                margin-top: 12px;
                font-size: 11px;
            }
            .modal-overlay {
                position: fixed;
                top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
            }
            .modal-content {
                background: var(--md-surface, #fff);
                padding: 24px;
                border-radius: 16px;
                width: 85%;
                max-width: 320px;
                text-align: center;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                color: var(--md-on-surface, #0f172a);
            }
            .modal-actions {
                display: flex;
                gap: 8px;
                margin-top: 18px;
                justify-content: center;
            }
            .modal-actions .btn {
                padding: 8px 16px;
                border-radius: 8px;
                border: none;
                font-weight: 600;
                cursor: pointer;
            }
            .modal-actions .btn-primary { background: #3b82f6; color: #fff; }
            .modal-actions .btn-secondary { background: var(--md-surface-variant, #f1f5f9); color: var(--md-on-surface-variant, #475569); }

            /* Khusus toggle versi ujian Kaigo (ID/JP) -- namespaced "kaigo-" */

            .kaigo-mode-toggle {
                margin-bottom: 10px !important;
                text-align: center;
            }

            .kaigo-mode-btn {
                width: 100%;
                background: var(--md-surface-variant, #f1f5f9) !important;
                color: var(--md-on-surface, #0f172a) !important;
                border: 1px solid var(--md-outline, rgba(0,0,0,0.08));
                border-radius: 10px;
                padding: 10px 12px;
                font-size: 13px;
                font-weight: 600;
                cursor: pointer;
            }

            /* Tulisan utama */
            .kaigo-mode-title {
                font-weight: 600;
            }

            /* Tulisan petunjuk di bawah */
            .kaigo-mode-hint {
                display: block;
                font-size: 11px;
                font-weight: 400;
                margin-top: 3px;
                opacity: 0.7;
            }
            [data-theme="dark"] .kaigo-mode-btn {
                background: #11141e !important;
                color: #ffffff !important;
                border: 1px solid rgba(255, 255, 255, 0.06) !important;
            }
            .kaigo-mode-hint {
                font-weight: 400;
                opacity: 0.6;
                font-size: 11px;
                margin-left: 4px;
            }
        `;
        document.head.appendChild(style);
    }

    // Fungsi bantu untuk menampilkan halaman peringatan "Coba Lagi" saat offline
    function renderOfflineState(container) {
        container.innerHTML = `
            <div class="dash-container">
                <div class="stat-card" style="padding: 24px 16px; border-color: var(--md-outline, #E2E8F0);">
                    <div style="font-size: 36px; margin-bottom: 8px;">⚠️</div>
                    <h3 style="font-size: 15px !important; color: var(--md-on-surface, #0f172a); font-weight: 700; margin-bottom: 6px !important;">Gagal Memuat Halaman</h3>
                    <p style="font-size: 13px !important; color: var(--md-on-surface-variant, #64748b); font-weight: normal; line-height: 1.5; margin-bottom: 16px !important;">
                        Perangkat Anda sedang offline atau koneksi internet tidak stabil. Silahkan perbaiki koneksi Anda dan coba lagi.
                    </p>
                    <button id="btn-offline-retry" class="btn-start" style="max-width: 180px; margin: 0 auto; padding: 10px; font-size: 13px; display: flex; align-items: center; justify-content: center;">Coba Lagi</button>
                </div>
            </div>
        `;

        var btnRetry = container.querySelector("#btn-offline-retry");
        btnRetry.onclick = async function () {
            // Kunci tombol dan ubah status menjadi memutar (loading)
            btnRetry.disabled = true;
            btnRetry.innerHTML = '<span class="offline-spinner"></span> Menghubungkan...';

            // Injeksi gaya spinner lokal jika belum ter-render di dokumen
            if (!document.getElementById("offline-spinner-style")) {
                var spinStyle = document.createElement("style");
                spinStyle.id = "offline-spinner-style";
                spinStyle.innerHTML = `
                    .offline-spinner {
                        display: inline-block;
                        width: 14px;
                        height: 14px;
                        border: 2.2px solid rgba(255, 255, 255, 0.3);
                        border-radius: 50%;
                        border-top-color: #ffffff;
                        animation: offline-spin-keyframes 0.8s linear infinite;
                        margin-right: 8px;
                    }
                    @keyframes offline-spin-keyframes {
                        to { transform: rotate(360deg); }
                    }
                `;
                document.head.appendChild(spinStyle);
            }

            // Delay kosmetik singkat
            await new Promise(function (resolve) { setTimeout(resolve, 1000); });

            // 1. Cek status koneksi fisik dari browser
            if (!navigator.onLine) {
                btnRetry.disabled = false;
                btnRetry.innerHTML = "Coba Lagi";
                return;
            }

            // 2. Jika browser mendeteksi ada koneksi, tes mengunduh konfigurasi ujian
            try {
                var testConfig = await loadConfig(category);
                if (testConfig) {
                    localStorage.setItem("cbt_config_cache_" + category, JSON.stringify(testConfig));
                    // Koneksi terverifikasi sukses, muat ulang dashboard
                    render(container);
                } else {
                    throw new Error("Data konfigurasi kosong");
                }
            } catch (e) {
                btnRetry.disabled = false;
                btnRetry.innerHTML = "Coba Lagi";
            }
        };
    }

    async function render(container) {
        injectStyles();
        var baseCategory = localStorage.getItem("activeCategory") || localStorage.getItem("examCategory");

        if (!baseCategory) {
            window.AppRouter.navigate("home");
            return;
        }

        // ============================================================
        // KHUSUS BIDANG KAIGO: dukungan 2 versi ujian (Indonesia & Jepang)
        // lewat toggle bendera. Bidang lain TIDAK terpengaruh sama sekali --
        // isKaigoDualMode akan false untuk pm/n3/n4/jft, sehingga `category`
        // efektif = baseCategory seperti semula (perilaku lama utuh).
        // ============================================================
        var isKaigoDualMode = (baseCategory === "kaigo");
        var kaigoMode = isKaigoDualMode
            ? (localStorage.getItem("kaigo_exam_mode") || "id")
            : null;

        // `category` (variabel modul) dipakai di seluruh sisa file ini untuk:
        // loadConfig, loadQuestions, cache key, getExamHistory/clearExamHistory,
        // dan field category/kategori di state ujian -- jadi cukup dialihkan
        // di satu titik ini ke "kaigo_jp" saat mode JP aktif.
        category = (isKaigoDualMode && kaigoMode === "jp") ? "kaigo_jp" : baseCategory;

        // Guard: pastikan js/loader.js sudah termuat sebelum dipakai.
        if (typeof loadConfig !== "function" || typeof loadQuestions !== "function") {
            container.innerHTML =
                '<div class="dash-container"><h3>Gagal memuat modul soal (loader.js belum termuat). ' +
                'Silakan muat ulang halaman.</h3></div>';
            return;
        }

        // --- PENANGANAN OFFLINE UNTUK MEMUAT KONFIGURASI ---
        config = null;
        try {
            config = await loadConfig(category);
            if (config) {
                // Simpan konfigurasi ke cache lokal untuk backup offline
                localStorage.setItem("cbt_config_cache_" + category, JSON.stringify(config));
            }
        } catch (err) {
            console.warn("[DASHBOARD] Gagal mengunduh config terbaru (Offline). Mencoba membaca cache...", err);
            
            try {
                var cached = localStorage.getItem("cbt_config_cache_" + category);
                if (cached) {
                    config = JSON.parse(cached);
                }
            } catch (cacheErr) {
                console.error("[DASHBOARD] Gagal mengurai cache config lokal:", cacheErr);
            }
        }

        // Jika benar-benar offline dan cache kosong (belum pernah dibuka online sebelumnya)
        if (!config) {
            renderOfflineState(container);
            return;
        }

        var nickname = localStorage.getItem("userNickname") || "Dhepp";

        var titleText = config.title || "";
        var subtitleText = config.subtitle || "";
        var finalTitle = "";
        if (/[a-zA-Z]/g.test(titleText) && !/[\u4e00-\u9faf]/g.test(titleText)) {
            finalTitle = titleText;
        } else if (/[a-zA-Z]/g.test(subtitleText)) {
            finalTitle = cleanJapanese(subtitleText);
        } else {
            finalTitle = cleanJapanese(titleText);
        }

        container.innerHTML = `
            <div class="dash-container">
                <header class="dash-header">
                    <h1 id="exam-title">${finalTitle}</h1>
                </header>

                <section class="stats-section">
                    <div class="stat-card">
                        <h3>Total Exams</h3>
                        <p id="stat-total">0</p>
                    </div>
                    <div class="stat-card">
                        <h3>Avg Score</h3>
                        <p id="stat-rata">0</p>
                    </div>
                    <div class="stat-card">
                        <h3>Pass Rate</h3>
                        <p id="stat-lulus">0%</p>
                    </div>
                </section>

                ${isKaigoDualMode ? `
                <section class="kaigo-mode-toggle">
                    <button id="btn-kaigo-mode-toggle" class="kaigo-mode-btn">
                        <span class="kaigo-mode-title">
                            ${kaigoMode === "jp" ? "🇯🇵 Japanese Version" : "🇮🇩 Indonesian Version"}
                        </span>
                        <span class="kaigo-mode-hint">(tap to switch)</span>
                    </button>
                </section>
                ` : ""}

                <section class="action-section">
                    <button id="btn-mulai" class="btn-start">Start Simulation</button>
                </section>

                <section class="history-section">
                    <h2>Exam History${isKaigoDualMode ? (kaigoMode === "jp" ? " 🇯🇵" : " 🇮🇩") : ""}</h2>
                    <div class="table-responsive">
                        <table>
                            <thead>
                                <tr>
                                    <th>Score</th>
                                    <th>✅/❌</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody id="list-riwayat">
                                <tr><td colspan="4">No exam history available.</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="history-action" style="text-align: center;">
                        <button id="btn-remove-history" class="btn btn-remove">Remove All History</button>
                    </div>
                </section>
            </div>

            <div id="modalStart" class="modal-overlay" style="display:none;">
                <div class="modal-content">
                    <h2>Fighting ${nickname}💗</h2>
                    <p id="modal-info"></p>
                    <div class="modal-actions">
                        <button id="btn-confirm-start" class="btn btn-primary">Start Now</button>
                        <button id="btn-cancel-start" class="btn btn-secondary">Cancel</button>
                    </div>
                </div>
            </div>
        `;

        // Bind Events
        var btnMulai = container.querySelector("#btn-mulai");
        var modalStart = container.querySelector("#modalStart");
        var modalInfo = container.querySelector("#modal-info");
        var btnCancelStart = container.querySelector("#btn-cancel-start");
        var btnConfirmStart = container.querySelector("#btn-confirm-start");
        var btnRemoveHistory = container.querySelector("#btn-remove-history");
        var btnKaigoModeToggle = container.querySelector("#btn-kaigo-mode-toggle");

        if (btnKaigoModeToggle) {
            btnKaigoModeToggle.onclick = function () {
                var nextMode = (kaigoMode === "jp") ? "id" : "jp";
                localStorage.setItem("kaigo_exam_mode", nextMode);
                // Render ulang dashboard -- akan otomatis load config/soal/riwayat
                // versi yang baru dipilih (lihat perhitungan `category` di awal render()).
                render(container);
            };
        }

        btnMulai.onclick = function () {
            modalInfo.innerHTML = `
                <b>${finalTitle}</b><br><br>
                <b>${config.totalQuestions} Questions</b><br>
                <b>${config.durationMinutes} Minutes</b>
            `;
            modalStart.style.display = "flex";
        };

        btnCancelStart.onclick = function () {
            modalStart.style.display = "none";
        };

        btnConfirmStart.onclick = async function () {
            btnConfirmStart.disabled = true;
            btnConfirmStart.innerText = "Preparing...";

            try {
                // Ambil bank soal dari loader
                var rawQuestions = await loadQuestions(category);

                // Normalisasi hasil loadQuestions()
                var questions = [];

                if (Array.isArray(rawQuestions)) {
                    questions = rawQuestions;
                } else if (
                    rawQuestions &&
                    Array.isArray(rawQuestions.questions)
                ) {
                    questions = rawQuestions.questions;
                } else if (
                    rawQuestions &&
                    typeof rawQuestions === "object"
                ) {
                    Object.keys(rawQuestions).forEach(function (key) {
                        if (Array.isArray(rawQuestions[key])) {
                            questions.push.apply(
                                questions,
                                rawQuestions[key]
                            );
                        }
                    });
                }

                // Pastikan bank soal benar-benar ada
                if (questions.length === 0) {
                    throw new Error(
                        "Bank soal kosong atau format hasil loadQuestions() tidak dikenali."
                    );
                }

                // Jumlah soal dari config
                var jumlahSoal = Number(config.totalQuestions) || 40;

                // Acak soal
                var shuffled = questions
                    .slice()
                    .sort(() => Math.random() - 0.5);

                // Ambil sesuai jumlah soal
                var selected = shuffled.slice(
                    0,
                    Math.min(jumlahSoal, shuffled.length)
                );

                if (selected.length === 0) {
                    throw new Error("Tidak ada soal yang dapat dipilih.");
                }

                // Durasi ujian
                var durationMinutes =
                    Number(config.durationMinutes) || 70;

                var durationSeconds =
                    durationMinutes * 60;

                // State ujian
                var state = {
                    category: category,
                    questions: selected,
                    answers: Array(selected.length).fill(null),
                    currentIndex: 0,
                    remainingTime: durationSeconds,
                    theme: config.theme
                };

                // Simpan state baru
                localStorage.setItem(
                    "ssw_active_exam_state",
                    JSON.stringify(state)
                );

                // exam.js menggunakan ssw_current_exam
                localStorage.setItem(
                    "ssw_current_exam",
                    JSON.stringify({
                        daftarSoal: selected,
                        indexAktif: 0,
                        jawabanUser: {},
                        raguRagu: [],
                        sisaWaktu: durationSeconds,
                        kategori: category
                    })
                );

                // Sinkronkan examCategory HANYA saat mode dual-kaigo aktif, supaya
                // exam.js (dipakai bersama semua bidang, tidak diubah) memuat
                // config/tema yang sesuai versi yang dipilih (id/jp).
                if (isKaigoDualMode) {
                    localStorage.setItem("examCategory", category);
                }

                // Masuk ruang ujian
                window.location.href = "exam.html";
            } catch (err) {
                console.error("Gagal memulai simulasi ujian:", err);
                
                // Tutup modal start terlebih dahulu jika ada
                if (modalStart) {
                    modalStart.style.display = "none";
                }

                // Kembalikan tampilan secara senyap ke halaman coba lagi tanpa popup
                renderOfflineState(container);
            } finally {
                btnConfirmStart.disabled = false;
                btnConfirmStart.innerText = "Start Now";
            }
        };

        btnRemoveHistory.onclick = function () {
            if (!confirm("Are you sure you want to remove all exam history?")) return;
            clearExamHistory(category);
            loadHistoryLocal();
        };

        function loadHistoryLocal() {
            var history = getExamHistory(category) || [];
            var tbody = container.querySelector("#list-riwayat");
            container.querySelector("#stat-total").innerText = history.length;

            if (history.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4">No exam history available.</td></tr>';
                container.querySelector("#stat-rata").innerText = "0";
                container.querySelector("#stat-lulus").innerText = "0%";
                return;
            }

            var total = 0;
            var pass = 0;
            tbody.innerHTML = "";

            history.forEach(function (item) {
                total += item.score;
                var isPassed = item.score >= config.passScore;
                if (isPassed) pass++;

                var row = document.createElement("tr");
                row.innerHTML = `
                    <td>${item.score}</td>
                    <td>${item.correct ?? "-"} / ${item.wrong ?? "-"}</td>
                    <td class="${isPassed ? "status-pass" : "status-fail"}">${isPassed ? "Passed" : "Failed"}</td>
                    <td><button class="btn-review">Review</button></td>
                `;

                row.querySelector(".btn-review").onclick = function () {
                    localStorage.setItem("ssw_review_target_id", item.id);
                    window.location.href = "result.html";
                };

                tbody.appendChild(row);
            });

            container.querySelector("#stat-rata").innerText = Math.round(total / history.length);
            container.querySelector("#stat-lulus").innerText = Math.round((pass / history.length) * 100) + "%";
        }

        loadHistoryLocal();
    }

    if (window.AppRouter) {
        window.AppRouter.registerView("cbt", render);
    }
})();