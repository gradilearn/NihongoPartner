/**
 * js/views/profil-view.js
 * View Profil. Berisi konfigurasi mode, pencapaian belajar,
 * serta kontrol penggantian bidang aktif.
 *
 * (Redesign visual — logika/ID/localStorage TIDAK diubah dari versi sebelumnya)
 */
(function () {
    "use strict";

    function toDateKey(ts) {
        var d = new Date(ts);
        return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
    }

    function escapeHtml(str) {
        var div = document.createElement("div");
        div.textContent = str || "";
        return div.innerHTML;
    }

    var categoryLabels = {
        'pm': 'PM (Food & Beverage)',
        'kaigo': 'Caregiver (Kaigo)',
        'n3': 'JLPT N3',
        'n4': 'JLPT N4',
        'jft': 'JFT-Basic',
        'manufaktur': 'Industrial Products'
    };

    var ICON_PENCIL = '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zm.146 1.354L10.5 3.207 12.793 5.5l1.793-1.793zM9.793 3.914 3 10.707V11h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.793-6.793z"/></svg>';

    function render(container) {
        // Load data profil dari localStorage dengan nilai default
        var savedPic = localStorage.getItem("userProfilePic");
        var savedName = localStorage.getItem("userNickname") || "Aibō";
        var savedMotto = localStorage.getItem("userMotto") || "Terus semangat belajar 頑張って！";

        var avatarHtml = savedPic
            ? '<img src="' + savedPic + '" id="profile-avatar-img">'
            : '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" id="profile-avatar-svg"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-4 5-6 8-6s6.4 2 8 6"/></svg>';

        container.innerHTML =
            // HEADER PROFIL YANG DAPAT DIEDIT
            '<div class="profil-header">' +
                '<input type="file" id="profile-pic-uploader" accept="image/*" style="display:none;">' +
                '<div class="profil-avatar-wrap">' +
                    '<div class="profil-avatar" id="btn-change-pic" title="Ganti Foto Profil">' +
                        avatarHtml +
                    '</div>' +
                    '<span class="profil-avatar-badge">' + ICON_PENCIL + ' EDIT</span>' +
                '</div>' +

                // Tampilan Biasa
                '<div id="profile-view-mode">' +
                    '<div class="profil-name" id="profile-name-display">' + escapeHtml(savedName) + '</div>' +
                    '<div class="profil-motto" id="profile-motto-display">' + escapeHtml(savedMotto) + '</div>' +
                    '<button type="button" id="btn-edit-profile" class="profil-edit-btn">' + ICON_PENCIL + ' Edit Profil</button>' +
                '</div>' +

                // Form Edit (Tersembunyi)
                '<div id="profile-edit-mode" class="profil-edit-form" style="display:none;">' +
                    '<div class="profil-field">' +
                        '<label>Nickname</label>' +
                        '<input type="text" id="input-profile-name" class="profil-input" value="' + escapeHtml(savedName) + '">' +
                    '</div>' +
                    '<div class="profil-field">' +
                        '<label>Motto</label>' +
                        '<input type="text" id="input-profile-motto" class="profil-input" value="' + escapeHtml(savedMotto) + '">' +
                    '</div>' +
                    '<div class="profil-form-actions">' +
                        '<button type="button" id="btn-save-profile" class="profil-btn-save">Simpan</button>' +
                        '<button type="button" id="btn-cancel-profile" class="profil-btn-cancel">Batal</button>' +
                    '</div>' +
                '</div>' +
            '</div>' +

            '<h2 class="profil-section-title">Tampilan</h2>' +
            '<div class="profil-card">' +
                '<div class="profil-row"><span class="profil-row-label">Mode Gelap</span>' +
                '<button type="button" id="theme-switch" class="profil-switch" aria-label="Toggle dark mode"></button></div>' +
            '</div>' +

            '<h2 class="profil-section-title">Progress Belajar</h2>' +
            '<div class="profil-card">' +
                '<div class="profil-row"><span class="profil-row-label">Statistik Detail</span><span class="profil-chip profil-chip--muted">Segera</span></div>' +
                '<div class="profil-row"><span class="profil-row-label">Achievement</span><span class="profil-chip profil-chip--accent" id="achievement-badge">-</span></div>' +
                '<div class="profil-row"><span class="profil-row-label">Streak Harian</span><span class="profil-chip profil-chip--fire" id="streak-badge">🔥 0</span></div>' +
                '<div class="profil-row"><span class="profil-row-label">Daily Mission</span><span class="profil-chip profil-chip--muted">Segera</span></div>' +
            '</div>' +

            '<h2 class="profil-section-title">Tentang</h2>' +
            '<div class="profil-card">' +
                '<div class="profil-row"><span class="profil-row-label">Versi Aplikasi</span><span class="profil-chip profil-chip--muted">1.5.0</span></div>' +
            '</div>';

        // Event listener penggantian tema
        var switchBtn = container.querySelector("#theme-switch");
        function syncSwitchUI() {
            var isDark = window.AppTheme.get() === "dark";
            switchBtn.classList.toggle("is-on", isDark);
        }
        syncSwitchUI();
        switchBtn.addEventListener("click", function () {
            window.AppTheme.toggle();
            syncSwitchUI();
        });

        // Event listener ganti foto profil via Base64 FileReader
        var btnChangePic = container.querySelector("#btn-change-pic");
        var picUploader = container.querySelector("#profile-pic-uploader");
        if (btnChangePic && picUploader) {
            btnChangePic.addEventListener("click", function () {
                picUploader.click();
            });
            picUploader.addEventListener("change", function () {
                var file = picUploader.files[0];
                if (file) {
                    var reader = new FileReader();
                    reader.onload = function (e) {
                        var base64 = e.target.result;
                        localStorage.setItem("userProfilePic", base64);
                        var img = btnChangePic.querySelector("#profile-avatar-img");
                        if (!img) {
                            btnChangePic.innerHTML = '<img src="' + base64 + '" id="profile-avatar-img">';
                        } else {
                            img.src = base64;
                        }
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        // Toggle dan pengelolaan Form Edit Profil
        var viewMode = container.querySelector("#profile-view-mode");
        var editMode = container.querySelector("#profile-edit-mode");
        var btnEdit = container.querySelector("#btn-edit-profile");
        var btnCancel = container.querySelector("#btn-cancel-profile");
        var btnSave = container.querySelector("#btn-save-profile");

        if (btnEdit) {
            btnEdit.addEventListener("click", function () {
                viewMode.style.display = "none";
                editMode.style.display = "block";
            });
        }
        if (btnCancel) {
            btnCancel.addEventListener("click", function () {
                editMode.style.display = "none";
                viewMode.style.display = "block";
                // Reset nilai input ke semula
                container.querySelector("#input-profile-name").value = localStorage.getItem("userNickname") || "Aibō";
                container.querySelector("#input-profile-motto").value = localStorage.getItem("userMotto") || "Terus semangat belajar 頑張って！";
            });
        }
        if (btnSave) {
            btnSave.addEventListener("click", function () {
                var newName = container.querySelector("#input-profile-name").value.trim() || "Aibō";
                var newMotto = container.querySelector("#input-profile-motto").value.trim() || "Terus semangat belajar 頑張って！";

                localStorage.setItem("userNickname", newName);
                localStorage.setItem("userMotto", newMotto);

                container.querySelector("#profile-name-display").innerText = newName;
                container.querySelector("#profile-motto-display").innerText = newMotto;

                editMode.style.display = "none";
                viewMode.style.display = "block";
            });
        }

        // Tampilkan bidang aktif dari database terpadu
        var activeCategory = localStorage.getItem("activeCategory");
        var activeCategoryLabel = container.querySelector("#active-category-label");
        if (activeCategoryLabel) {
            activeCategoryLabel.innerText =
                activeCategory ? (categoryLabels[activeCategory] || activeCategory.toUpperCase()) : "Belum dipilih";
        }

        // Tambahkan fungsi klik tombol "Ganti" untuk mengarahkan pengguna kembali ke halaman depan
        var btnChangeField = container.querySelector("#btn-change-field");
        if (btnChangeField) {
            btnChangeField.addEventListener("click", function () {
                window.AppRouter.navigate("home");
            });
        }

        var categories = ["pm", "kaigo"];
        var totalExam = 0;
        var allTimestamps = [];
        categories.forEach(function (cat) {
            var history = (typeof getExamHistory === "function") ? getExamHistory(cat) : [];
            totalExam += history.length;
            history.forEach(function (h) { if (h.timestamp) allTimestamps.push(h.timestamp); });
        });

        var achievementLabel = "Belum ada";
        if (totalExam >= 20) achievementLabel = "🏆 Konsisten (20x+)";
        else if (totalExam >= 10) achievementLabel = "🥈 Rajin (10x+)";
        else if (totalExam >= 1) achievementLabel = "🥉 Pemula (1x)";

        var achievementBadge = container.querySelector("#achievement-badge");
        if (achievementBadge) {
            achievementBadge.innerText = achievementLabel;
        }

        var dayTimestamps = {};
        allTimestamps.forEach(function (ts) { dayTimestamps[toDateKey(ts)] = true; });

        var streak = 0;
        var cursor = new Date();
        cursor.setHours(0, 0, 0, 0);
        if (!dayTimestamps[toDateKey(cursor.getTime())]) {
            cursor.setDate(cursor.getDate() - 1);
        }
        while (dayTimestamps[toDateKey(cursor.getTime())]) {
            streak++;
            cursor.setDate(cursor.getDate() - 1);
        }

        var streakBadge = container.querySelector("#streak-badge");
        if (streakBadge) {
            streakBadge.innerText = "🔥 " + streak;
        }

        var btnClearData = container.querySelector("#btn-clear-data");
        if (btnClearData) {
            btnClearData.addEventListener("click", function () {
                if (!confirm("Hapus seluruh riwayat & progress CBT? Tindakan ini tidak bisa dibatalkan.")) return;
                if (typeof clearAllCBTData === "function") {
                    clearAllCBTData();
                    alert("Data CBT berhasil dihapus.");
                    location.reload();
                }
            });
        }
    }

    if (window.AppRouter) {
        window.AppRouter.registerView("profil", render);
    }
})();