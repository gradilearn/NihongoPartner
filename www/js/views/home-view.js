/**
 * js/views/home-view.js
 * View Halaman Depan. Tempat utama untuk memilih bidang belajar saat aplikasi dibuka.
 */
(function () {
    "use strict";

    var categories = [
        { id: "pm", title: "Food & Beverage Manufacturing (PM)", icon: "🍳", desc: "Industri Pengolahan Makanan & Minuman" },
        { id: "kaigo", title: "Care Worker (Kaigo)", icon: "🏥", desc: "Keperawatan & Perawatan Lansia" },
        { id: "n3", title: "JLPT N3", icon: "📚", desc: "Bahasa Jepang Tingkat Menengah" },
        { id: "n4", title: "JLPT N4", icon: "✏️", desc: "Bahasa Jepang Tingkat Dasar Atas" },
        { id: "jft", title: "JFT-Basic A2", icon: "💬", desc: "Bahasa Jepang Komunikasi Sehari-hari" },
        { id: "manufaktur", title: "Industrial Products", icon: "⚙️", desc: "Pembuatan Produk Industri" }
    ];

    function escapeHtml(str) {
        var div = document.createElement("div");
        div.textContent = str || "";
        return div.innerHTML;
    }

    function render(container) {
        var activeCategory = localStorage.getItem("activeCategory");
        
        // Memuat profil pengguna untuk sapaan di halaman depan
        var savedName = localStorage.getItem("userNickname") || "Sachō";
        var savedPic = localStorage.getItem("userProfilePic");

        var categoriesHtml = '';
        categories.forEach(function (cat) {
            var isActive = (cat.id === activeCategory);
            var activeBadge = isActive ? '<span class="md-badge" style="background:#8fce55; color:#0b0e14; margin-left:auto; font-weight:700;">Aktif</span>' : '';
            var borderStyle = isActive ? 'border: 1px solid #8fce55;' : 'border: 1px solid var(--md-outline, rgba(0,0,0,.08));';

            categoriesHtml += 
                '<div class="card-bidang" data-id="' + cat.id + '" style="cursor:pointer; display:flex; align-items:center; background:var(--md-surface, #151d2a); border-radius:12px; padding:12px 14px; margin-bottom: 8px; transition:transform 0.15s, background-color 0.15s; ' + borderStyle + '">' +
                    '<div class="card-icon" style="font-size:1.5rem; margin-right:12px; background:var(--md-surface-variant, rgba(0,0,0,.04)); width:42px; height:42px; display:flex; align-items:center; justify-content:center; border-radius:8px; flex-shrink:0;">' + cat.icon + '</div>' +
                    '<div class="card-content" style="text-align:left;">' +
                        '<h3 style="font-size:0.95rem; font-weight:700; margin:0; color:var(--md-on-surface, #0F172A); line-height:1.3;">' + cat.title + '</h3>' +
                        '<p style="font-size:0.75rem; margin:2px 0 0 0; color:var(--md-on-surface-variant, #475569);">' + cat.desc + '</p>' +
                    '</div>' +
                    activeBadge +
                '</div>';
        });

        // HTML untuk kotak sapaan pengguna
        var greetingHtml = 
             '<div style="text-align:center; margin-bottom:14px;">' + '<div style="font-size:1.8rem; font-weight:700; color:var(--md-on-surface, #0F172A);"><span style="font-size:1rem; color:var(--md-on-surface-variant, #64748B); font-weight:500;">Konnichiwa,</span> ' + escapeHtml(savedName) ;

        container.innerHTML =
            '<div style="padding:30px; font-family:-apple-system, BlinkMacSystemFont, sans-serif; color:var(--md-on-surface, #0F172A);">' +
                // Tampilan Kotak Sapaan Personal di bagian atas
                '<div style="max-width:600px; margin:0 auto;">' +
                    greetingHtml +
                '</div>' +
                
                '<div style="text-align:center; margin-bottom:18px; margin-top:8px;">' +
                    '<p style="font-size:0.82rem; color:var(--md-on-surface-variant, #475569); margin:6px 0 0 0; line-height:1.4;">Silahkan pilih Bidang yang ingin Anda pelajari:</p>' +
                '</div>' +
                '<div class="fields-grid" style="max-width:600px; margin:0 auto;">' +
                    categoriesHtml +
                '</div>' +
            '</div>';

        container.querySelectorAll(".card-bidang").forEach(function (card) {
            card.addEventListener("click", function () {
                var selectedId = card.getAttribute("data-id");
                
                // Menyimpan pilihan bidang secara global di penyimpanan lokal
                localStorage.setItem("activeCategory", selectedId);
                localStorage.setItem("examCategory", selectedId); // Kompatibilitas sistem CBT lama
                localStorage.setItem("kotobaCategory", selectedId); // Kompatibilitas sistem Kotoba lama

                // Me-refresh Bottom Navigation agar mendeteksi bidang aktif dan menampilkan navigasi
                if (window.AppBottomNav && typeof window.AppBottomNav.refresh === "function") {
                    window.AppBottomNav.refresh("belajar");
                }

                // Langsung arahkan ke view Belajar
                window.AppRouter.navigate("belajar");
            });
        });
    }

    if (window.AppRouter) {
        window.AppRouter.registerView("home", render);
    }
})();