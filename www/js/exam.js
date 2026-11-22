/**
 * js/exam.js
 * Logika Utama Ruang Ujian CBT SSW
 * Versi Optimasi: Waktu Ujian sesuai config bidang & Otomatis Kembali ke Halaman Depan Saat Reload
 * + Terapkan tema/branding per bidang dari config.json
 * + Generic multi-bidang: kategori & label soal dibaca dari config.json bidang aktif (questionConfig / categoryLabels)
 */

// Deteksi awal sebelum konten dimuat: Jika halaman dimuat karena RELOAD, langsung lempar ke depan
(function () {
    const tipeNavigasi = window.performance && window.performance.getEntriesByType && window.performance.getEntriesByType('navigation')[0];
    const isReload = (tipeNavigasi && tipeNavigasi.type === 'reload') ||
                      (window.performance && window.performance.navigation && window.performance.navigation.type === 1);

    if (isReload) {
        // Hapus sesi ujian yang sedang berjalan agar tidak bisa dilanjutkan lagi
        localStorage.removeItem('ssw_current_exam');
        window.location.replace('dashboard.html');
    }
})();

// State default sistem ujian
let sesi = {
    daftarSoal: [],
    indexAktif: 0,
    jawabanUser: {}, // Format: { "KP-001": "A", "SU-002": "B" }
    raguRagu: [],    // Format: ["KP-001", "K3-005"]
    sisaWaktu: 4200  // 70 menit (70 * 60 = 4200 detik)
};

// Config bidang aktif (di-load lewat loadConfig di initUjian) — disimpan global
let configBidangAktif = null;

let isPaused = false;
let timerInterval = null;
let ujianSelesaiMurni = false; // Flag untuk membedakan selesai normal vs exit sengaja
let examGuardAktif = false;    // Flag penjaga tombol Back (lihat initBackGuard)

// =====================================================
// MODAL KONFIRMASI KUSTOM (pengganti confirm()/alert() bawaan browser)
// Dibuat murni lewat JS supaya tidak perlu ubah exam.html, dan supaya
// TIDAK muncul teks chrome bawaan WebView semacam "localhost says".
// =====================================================
function showExamConfirm(opsi) {
    var judul = opsi.title || 'Konfirmasi';
    var pesan = opsi.message || '';
    var labelOk = opsi.confirmLabel || 'Ya';
    var labelBatal = opsi.cancelLabel || 'Batal';
    var onConfirm = opsi.onConfirm;
    var onCancel = opsi.onCancel;
    var singleButton = !!opsi.singleButton; // untuk notifikasi tanpa pilihan (mis. waktu habis)

    var overlay = document.getElementById('exam-confirm-modal');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'exam-confirm-modal';
        overlay.style.cssText =
            'position:fixed;inset:0;z-index:20000;' +
            'background:rgba(15,23,42,.6);' +
            'display:none;align-items:center;justify-content:center;' +
            'padding:20px;box-sizing:border-box;';
        overlay.innerHTML =
            '<div id="exam-confirm-box" style="background:var(--md-surface,#fff);color:var(--md-on-surface,#0f172a);' +
                'max-width:320px;width:100%;border-radius:16px;padding:22px 20px;' +
                'box-shadow:0 12px 30px rgba(0,0,0,.35);text-align:center;font-family:inherit;">' +
                '<h3 id="exam-confirm-title" style="margin:0 0 8px;font-size:16px;font-weight:800;"></h3>' +
                '<p id="exam-confirm-message" style="margin:0 0 18px;font-size:13px;line-height:1.5;' +
                    'color:var(--md-on-surface-variant,#475569);white-space:pre-line;"></p>' +
                '<div style="display:flex;gap:8px;">' +
                    '<button id="exam-confirm-cancel" style="flex:1;padding:10px;border-radius:10px;' +
                        'border:1px solid var(--md-outline,#E2E8F0);background:transparent;' +
                        'color:var(--md-on-surface-variant,#475569);font-weight:700;font-size:13px;cursor:pointer;"></button>' +
                    '<button id="exam-confirm-ok" style="flex:1;padding:10px;border-radius:10px;border:none;' +
                        'background:var(--md-primary,#0F172A);color:var(--md-on-primary,#fff);' +
                        'font-weight:700;font-size:13px;cursor:pointer;"></button>' +
                '</div>' +
            '</div>';
        document.body.appendChild(overlay);
    }

    var btnOk = overlay.querySelector('#exam-confirm-ok');
    var btnCancel = overlay.querySelector('#exam-confirm-cancel');

    overlay.querySelector('#exam-confirm-title').innerText = judul;
    overlay.querySelector('#exam-confirm-message').innerText = pesan;
    btnOk.innerText = labelOk;
    btnCancel.style.display = singleButton ? 'none' : 'block';
    btnCancel.innerText = labelBatal;

    overlay.style.display = 'flex';

    // onclick dipakai (bukan addEventListener) supaya handler lama otomatis
    // tergantikan tiap kali modal dipanggil ulang, tidak menumpuk listener.
    btnOk.onclick = function () {
        overlay.style.display = 'none';
        if (typeof onConfirm === 'function') onConfirm();
    };
    btnCancel.onclick = function () {
        overlay.style.display = 'none';
        if (typeof onCancel === 'function') onCancel();
    };
}

// =====================================================
// PENJAGA TOMBOL BACK (hardware Android & browser)
// Mencegah keluar ruang ujian langsung tanpa konfirmasi.
// Trik: sisipkan 1 history state tambahan saat ujian dimulai. Saat
// tombol back ditekan, browser/WebView memicu 'popstate' TANPA benar-benar
// meninggalkan halaman (karena URL sama) -- di titik itu modal konfirmasi
// ditampilkan sebelum keluar sungguhan.
// =====================================================
function initBackGuard() {
    if (examGuardAktif) return;
    examGuardAktif = true;
    history.pushState({ examGuard: true }, '', location.href);

    window.addEventListener('popstate', function () {
        if (ujianSelesaiMurni) return; // sudah selesai/keluar resmi, biarkan navigasi jalan

        // Kembalikan "penjaga" agar user tetap di ruang ujian sampai memilih di modal
        history.pushState({ examGuard: true }, '', location.href);

        showExamConfirm({
            title: 'Keluar dari Ruang Ujian?',
            message: 'Sesi ujian yang sedang berjalan akan dihentikan jika Anda keluar sekarang. Progres jawaban tersimpan otomatis, namun timer tetap akan berhenti.',
            confirmLabel: 'Ya, Keluar',
            cancelLabel: 'Tetap di Sini',
            onConfirm: function () {
                ujianSelesaiMurni = true;
                clearInterval(timerInterval);
                bersihkanPenjagaHistori(function () {
                    localStorage.removeItem('ssw_current_exam');
                    // PENTING: pakai replace(), bukan href, supaya entry exam.html
                    // yang tersisa DIGANTI, bukan ditumpuk di bawah dashboard.html.
                    // Kalau pakai href, back dari dashboard akan nyangkut balik ke sini.
                    window.location.replace('dashboard.html');
                });
            }
        });
    });
}

/**
 * Membersihkan 1 entry history "penjaga" yang disisipkan initBackGuard,
 * SEBELUM benar-benar berpindah halaman dari exam.html.
 *
 * Kenapa perlu: initBackGuard menyisipkan 1 history state ekstra supaya bisa
 * mencegat tombol back. Kalau kita langsung location.replace()/href tanpa
 * membersihkan ini dulu, entry "exam.html" yang asli (di bawah entry penjaga)
 * akan tetap nyangkut di riwayat browser -- sehingga tombol back dari halaman
 * result/dashboard bisa "kembali" ke ruang ujian yang sudah selesai.
 *
 * history.go(-1) di sini TIDAK memuat ulang halaman (masih exam.html yang
 * sama), jadi aman dipanggil sebelum navigasi sungguhan.
 */
function bersihkanPenjagaHistori(callback) {
    if (!examGuardAktif) {
        callback();
        return;
    }

    let sudahJalan = false;
    function jalankanSekali() {
        if (sudahJalan) return;
        sudahJalan = true;
        window.removeEventListener('popstate', onPopCleanup);
        callback();
    }
    function onPopCleanup() { jalankanSekali(); }

    window.addEventListener('popstate', onPopCleanup, { once: true });
    // Fallback jaga-jaga: jika popstate tidak pernah terpicu (mis. tidak ada
    // history sebelumnya untuk dituju), tetap lanjutkan navigasi setelah jeda singkat
    // supaya user tidak tersangkut diam di halaman ujian.
    setTimeout(jalankanSekali, 400);

    history.go(-1);
}

// =====================================================
// HAPUS SESI JIKA USER KELUAR HALAMAN
// =====================================================
window.addEventListener('pagehide', () => {
    if (!ujianSelesaiMurni) {
        localStorage.removeItem('ssw_current_exam');
    }
});

// =====================================================
// VALIDASI DATA SESSION AGAR TIDAK CRASH
// =====================================================
function perbaikiStrukturSesi() {
    if (!Array.isArray(sesi.daftarSoal)) {
        sesi.daftarSoal = [];
    }

    if (typeof sesi.jawabanUser !== "object" || sesi.jawabanUser === null) {
        sesi.jawabanUser = {};
    }

    if (!Array.isArray(sesi.raguRagu)) {
        if (typeof sesi.raguRagu === "object" && sesi.raguRagu !== null) {
            sesi.raguRagu = Object.keys(sesi.raguRagu);
        }
        else if (typeof sesi.raguRagu === "string") {
            sesi.raguRagu = [sesi.raguRagu];
        }
        else {
            sesi.raguRagu = [];
        }
    }

    if (!Number.isInteger(sesi.indexAktif)) {
        sesi.indexAktif = 0;
    }

    if (!Number.isInteger(sesi.sisaWaktu)) {
        sesi.sisaWaktu = 4200;
    }
}

// =====================================================
// TERAPKAN TEMA & BRANDING SESUAI BIDANG (config.json)
// =====================================================
function applyExamTheme(config, kategoriFolder) {
    if (!config) return;

    const testNameEl = document.getElementById('test-name');
    if (testNameEl) testNameEl.innerHTML = config.examHeader || config.displayName || '';

    // Warna tema (primary color) untuk tombol, grid aktif, badge kategori
    if (config.theme && config.theme.primary) {
        const color = config.theme.primary;
        const styleTag = document.createElement('style');
        styleTag.id = 'exam-theme-style';
        styleTag.innerHTML = `
            .btn-nav.btn-primary {
                background: ${color} !important;
                border-color: ${color} !important;
            }
            .grid-item.aktif {
                background: ${color} !important;
                color: #fff !important;
                border-color: ${color} !important;
            }
            .category-badge {
                background: ${color} !important;
            }
        `;
        document.head.appendChild(styleTag);
    }

    // Judul tab browser (statis untuk semua bidang, tidak mengikuti config.json)
    document.title = 'SSW CBT Exam';
}

// Jalankan inisialisasi saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    initUjian();
    initBackGuard();

    // Sambungkan tombol kontrol ke fungsi yang sudah ada
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnFlag = document.getElementById('btn-flag');
    const btnPause = document.getElementById('btn-pause');
    const btnResume = document.getElementById('btn-resume');
    const btnFinish = document.getElementById('btn-finish');
    const btnSubmit = document.getElementById('btn-submit');

    if (btnPrev) btnPrev.addEventListener('click', soalSebelumnya);
    if (btnNext) btnNext.addEventListener('click', soalBerikutnya);
    if (btnFlag) btnFlag.addEventListener('click', toggleRaguRagu);
    if (btnPause) btnPause.addEventListener('click', togglePauseExam);
    if (btnResume) btnResume.addEventListener('click', togglePauseExam);
    if (btnFinish) btnFinish.addEventListener('click', prosesSelesaiUjian);
    if (btnSubmit) btnSubmit.addEventListener('click', prosesSelesaiUjian);

    window.addEventListener('beforeunload', proteksiReloadBrowser);

    // SHORTCUT KEYBOARD: Panah Kiri/Kanan untuk pindah soal, Space untuk pause/resume
    document.addEventListener('keydown', (e) => {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        const sedangMengetik = (tag === 'INPUT' || tag === 'TEXTAREA');

        if (e.key === ' ' || e.code === 'Space') {
            if (sedangMengetik) return;
            e.preventDefault();
            togglePauseExam();
            return;
        }

        if (isPaused || sedangMengetik) return;

        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            soalSebelumnya();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            soalBerikutnya();
        }
    });
});

function proteksiReloadBrowser(e) {
    if (ujianSelesaiMurni) return;
    e.preventDefault();
    e.returnValue = 'Peringatan: Jika Anda mereload halaman ini, Anda akan dikeluarkan dari ruang ujian!';
    return e.returnValue;
}

/**
 * 1. FUNGSI INISIALISASI & LOAD DATA
 */
async function initUjian() {
    try {
        const kategoriAktif = getActiveCategory();

        if (!kategoriAktif) {
            alert("Pilih bidang ujian terlebih dahulu.");
            window.location.replace('dashboard.html');
            return;
        }

        const configBidang = await loadConfig(kategoriAktif);
        configBidangAktif = configBidang;

        applyExamTheme(configBidang, kategoriAktif);

        const sesiLokal = localStorage.getItem('ssw_current_exam');

        if (sesiLokal) {
            sesi = JSON.parse(sesiLokal);

            perbaikiStrukturSesi();
            simpanSesiLokal();

            mulaiTimer();
            renderGridNomor();
            renderSoal();
            updateProgressInfo();
        } else {
            const response = await fetch(`data/${kategoriAktif}/questions.json`);
            if (!response.ok) throw new Error("Gagal memuat database bank soal.");

            const dataSoalSemua = await response.json();

            sesi.daftarSoal = racikSoalSesuaiKuota(
                dataSoalSemua,
                configBidang?.questionConfig
            );
            sesi.indexAktif = 0;
            sesi.jawabanUser = {};
            sesi.raguRagu = [];
            sesi.sisaWaktu = (configBidang?.durationMinutes || 70) * 60;
            sesi.kategori = kategoriAktif;

            simpanSesiLokal();

            mulaiTimer();
            renderGridNomor();
            renderSoal();
            updateProgressInfo();
        }
    } catch (error) {
        console.error("Error Init:", error);
        alert("Terjadi kesalahan saat memuat sistem ujian.");
    }
}

/**
 * 2. RACIK SOAL SESUAI KUOTA BLUEPRINT
 */
function racikSoalSesuaiKuota(semuaKategori, kuotaDariConfig) {
    const kuotaKategori = kuotaDariConfig || {
        "keamanan_pangan_haccp": 18,
        "sanitasi_umum": 10,
        "pengendalian_mutu": 5,
        "hitungan": 2,
        "k3": 5
    };

    let kumpulanSoalTerpilih = [];

    for (const [kategori, jumlahKuota] of Object.entries(kuotaKategori)) {
        if (!jumlahKuota || jumlahKuota <= 0) continue;

        const listSoalKategori = semuaKategori[kategori] || [];
        const soalDiacak = [...listSoalKategori].sort(() => Math.random() - 0.5);
        const diambil = soalDiacak.slice(0, jumlahKuota);

        diambil.forEach(soal => { soal.kategori = kategori; });
        kumpulanSoalTerpilih.push(...diambil);
    }

    return kumpulanSoalTerpilih;
}

/**
 * 3. RENDER KONTEN PERTANYAAN & JAWABAN (Dinamis)
 */
function renderSoal() {
    if (sesi.daftarSoal.length === 0) return;

    const soalAktif = sesi.daftarSoal[sesi.indexAktif];

    document.getElementById('question-number-title').innerText = `Question No. ${sesi.indexAktif + 1}`;
    
    // Teks kategori tetap ditulis ke elemen tersembunyi agar tidak memicu error JS
    const categoryEl = document.getElementById('question-category');
    if (categoryEl) {
        categoryEl.innerText = formatNamaKategori(soalAktif);
    }

    const questionElement = document.getElementById('question-text');
    let isiSoal = (soalAktif.question || "").replace(/\n/g, "<br>");

    if (soalAktif.img) {
        isiSoal += `
            <div style="margin-top:10px;text-align:center;">
                <img
                    src="${soalAktif.img}"
                    alt="Gambar Soal"
                    style="max-width:100%; max-height:220px; border-radius:6px;"
                    onerror="this.style.display='none'"
                >
            </div>
        `;
    }

    questionElement.innerHTML = isiSoal;

    const containerOpsi = document.querySelector('.options-container');
    if (!containerOpsi) return;
    containerOpsi.innerHTML = "";

    // Label huruf ditentukan dari URUTAN tampil opsi, bukan dari key data
    // mentah (yang bisa saja berupa angka "1","2","3"...). Key asli tetap
    // dipakai untuk pilihJawaban()/penyimpanan, jadi logika skor tidak berubah.
    const HURUF_OPSI = ['A', 'B', 'C', 'D', 'E', 'F'];

    Object.entries(soalAktif.options).forEach(([kunciOpsi, teksOpsi], idx) => {
        const labelHuruf = HURUF_OPSI[idx] || kunciOpsi;
        // FIX: bandingkan & simpan pakai labelHuruf (A/B/C/D), bukan kunciOpsi
        // mentah dari data ("0","1","2"...) — correct_answer di data soal
        // formatnya huruf, jadi jawaban user juga harus disimpan sebagai huruf
        // supaya bisa match saat penilaian di eksekusiHitungHasilAkhir().
        const isSelected = sesi.jawabanUser[soalAktif.id] === labelHuruf;

        const buttonOpsi = document.createElement('button');
        buttonOpsi.className = `option-row ${isSelected ? 'selected' : ''}`;
        buttonOpsi.dataset.optionKey = labelHuruf;
        buttonOpsi.onclick = () => pilihJawaban(labelHuruf);

        buttonOpsi.innerHTML = `
            <span class="option-badge">${labelHuruf}</span>
            <span class="option-text">${teksOpsi}</span>
        `;

        containerOpsi.appendChild(buttonOpsi);
    });

    // Menghapus icon bintang secara penuh sesuai perintah baru (Hanya UNSURE bersih)
    const btnFlag = document.getElementById('btn-flag');
    if (btnFlag) {
        if (sesi.raguRagu.includes(soalAktif.id)) {
            btnFlag.classList.add('flagged');
            btnFlag.innerHTML = `UNSURE`;
        } else {
            btnFlag.classList.remove('flagged');
            btnFlag.innerHTML = `UNSURE`;
        }
    }

    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnSubmit = document.getElementById('btn-submit');

    if (btnPrev) btnPrev.style.visibility = (sesi.indexAktif === 0) ? 'hidden' : 'visible';

    if (sesi.indexAktif === sesi.daftarSoal.length - 1) {
        if (btnNext) btnNext.style.display = 'none';
        if (btnSubmit) btnSubmit.style.display = 'block';
    } else {
        if (btnNext) btnNext.style.display = 'block';
        if (btnSubmit) btnSubmit.style.display = 'none';
    }

    updateHighlightGrid();
}

/**
 * 4. RENDER GRID NAVIGASI NOMOR
 */
function renderGridNomor() {
    const gridContainer = document.getElementById('number-grid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    sesi.daftarSoal.forEach((soal, index) => {
        const itemGrid = document.createElement('div');
        itemGrid.className = 'grid-item';
        itemGrid.id = `grid-no-${index}`;
        itemGrid.innerText = index + 1;
        itemGrid.onclick = () => lompatKeSoal(index);

        if (sesi.raguRagu.includes(soal.id)) {
            itemGrid.classList.add('ragu');
        } else if (sesi.jawabanUser[soal.id]) {
            itemGrid.classList.add('sudah');
        }

        gridContainer.appendChild(itemGrid);
    });
}

function updateHighlightGrid() {
    document.querySelectorAll('.grid-item').forEach(el => el.classList.remove('aktif'));
    const itemAktif = document.getElementById(`grid-no-${sesi.indexAktif}`);
    if (itemAktif) itemAktif.classList.add('aktif');
}

function updateStatusWarnaGrid(index, idSoal) {
    const itemGrid = document.getElementById(`grid-no-${index}`);
    if (!itemGrid) return;

    itemGrid.classList.remove('sudah', 'ragu');

    if (sesi.raguRagu.includes(idSoal)) {
        itemGrid.classList.add('ragu');
    } else if (sesi.jawabanUser[idSoal]) {
        itemGrid.classList.add('sudah');
    }
}

/**
 * 5. FUNGSI KONTROL NAVIGASI & JAWABAN
 */
function pilihJawaban(hurufOpsi) {
    if (isPaused) return;

    const soalAktif = sesi.daftarSoal[sesi.indexAktif];
    sesi.jawabanUser[soalAktif.id] = hurufOpsi;

    if (sesi.raguRagu.includes(soalAktif.id)) {
        sesi.raguRagu = sesi.raguRagu.filter(id => id !== soalAktif.id);
        const btnFlag = document.getElementById('btn-flag');
        if (btnFlag) {
            btnFlag.classList.remove('flagged');
            btnFlag.innerHTML = `UNSURE`;
        }
    }

    document.querySelectorAll('.option-row').forEach((row) => {
        if (row.dataset.optionKey === hurufOpsi) {
            row.classList.add('selected');
        } else {
            row.classList.remove('selected');
        }
    });

    updateStatusWarnaGrid(sesi.indexAktif, soalAktif.id);
    updateProgressInfo();
    simpanSesiLokal();
}

function toggleRaguRagu() {
    if (isPaused) return;

    const soalAktif = sesi.daftarSoal[sesi.indexAktif];

    if (sesi.raguRagu.includes(soalAktif.id)) {
        sesi.raguRagu = sesi.raguRagu.filter(id => id !== soalAktif.id);
    } else {
        sesi.raguRagu.push(soalAktif.id);
    }

    renderSoal();
    updateStatusWarnaGrid(sesi.indexAktif, soalAktif.id);
    simpanSesiLokal();
}

// Navigasi soal berikutnya
function soalBerikutnya() {
    if (sesi.indexAktif < sesi.daftarSoal.length - 1) {
        sesi.indexAktif++;
        renderSoal();
        simpanSesiLokal();
    }
}

// Navigasi soal sebelumnya
function soalSebelumnya() {
    if (sesi.indexAktif > 0) {
        sesi.indexAktif--;
        renderSoal();
        simpanSesiLokal();
    }
}

// Lompat ke soal tertentu dari grid nomor
function lompatKeSoal(indexTujuan) {
    if (isPaused) return;
    sesi.indexAktif = indexTujuan;
    renderSoal();
    simpanSesiLokal();
}

// Menampilkan info kemajuan secara ringkas (format X/Y) di header
function updateProgressInfo() {
    const totalSoal = sesi.daftarSoal.length;
    const jumlahTerjawab = Object.keys(sesi.jawabanUser).length;
    const elProgress = document.getElementById('progress-text');
    if (elProgress) {
        elProgress.innerText = `${jumlahTerjawab}/${totalSoal}`;
    }
}

/**
 * 6. MEKANISME TIMEOUT TIMER & PAUSE OVERLAY
 */
function mulaiTimer() {
    clearInterval(timerInterval);

    function updateVisualTimer() {
        const menit = Math.floor(sesi.sisaWaktu / 60);
        const detik = sesi.sisaWaktu % 60;

        const elTimer = document.getElementById('countdown-timer');
        if (elTimer) {
            elTimer.innerText = `${menit.toString().padStart(2, '0')}:${detik.toString().padStart(2, '0')}`;

            if (sesi.sisaWaktu <= 300) {
                elTimer.style.color = '#ef4444';
            } else {
                elTimer.style.color = '';
            }
        }
    }

    updateVisualTimer();

    timerInterval = setInterval(() => {
        if (isPaused) return;

        sesi.sisaWaktu--;
        updateVisualTimer();

        if (sesi.sisaWaktu <= 0) {
            clearInterval(timerInterval);
            ujianSelesaiMurni = true;
            showExamConfirm({
                title: 'Waktu Habis!',
                message: 'Waktu pengerjaan simulasi telah habis. Sistem akan otomatis menghitung nilai Anda.',
                confirmLabel: 'Lihat Hasil',
                singleButton: true,
                onConfirm: function () {
                    bersihkanPenjagaHistori(function () {
                        eksekusiHitungHasilAkhir();
                    });
                }
            });
            return;
        }

        if (sesi.sisaWaktu % 5 === 0) {
            simpanSesiLokal();
        }
    }, 1000);
}

// Menjalankan pause simulasi
function togglePauseExam() {
    const modal = document.getElementById('pause-modal');
    const btn = document.getElementById('btn-pause');

    isPaused = !isPaused;
    if (isPaused) {
        if (modal) modal.classList.add('active');
        document.body.classList.add('paused');
        if (btn) btn.innerHTML = "▶"; // Berubah ke icon Play polos
    } else {
        if (modal) modal.classList.remove('active');
        document.body.classList.remove('paused');
        if (btn) btn.innerHTML = "⏸"; // Berubah ke icon Pause polos
    }
    simpanSesiLokal();
}

/**
 * 7. SELESAI UJIAN & ANALISIS SKOR
 */
function prosesSelesaiUjian() {
    const totalSoal = sesi.daftarSoal.length;
    const jumlahTerjawab = Object.keys(sesi.jawabanUser).length;
    const sisaSoal = totalSoal - jumlahTerjawab;

    let pesanKonfirmasi = `Are you sure you want to finish the test?`;
    if (sisaSoal > 0) {
        pesanKonfirmasi = `WARNING: There are still ${sisaSoal} question(s) you have NOT answered.\n\n${pesanKonfirmasi}`;
    }
    if (sesi.raguRagu.length > 0) {
        pesanKonfirmasi = `INFO: There are ${sesi.raguRagu.length} question(s) you have marked as Uncertain.\n\n${pesanKonfirmasi}`;
    }

    showExamConfirm({
        title: 'Finish Exam?',
        message: pesanKonfirmasi,
        confirmLabel: 'Yes, Finish',
        cancelLabel: 'Cancel',
        onConfirm: function () {
            ujianSelesaiMurni = true;
            clearInterval(timerInterval);
            bersihkanPenjagaHistori(function () {
                eksekusiHitungHasilAkhir();
            });
        }
    });
}

function eksekusiHitungHasilAkhir() {
    clearInterval(timerInterval);

    let totalBenar = 0;
    let totalSalah = 0;

    const kuotaKategoriUntukAnalisis =
        (configBidangAktif && configBidangAktif.questionConfig) || {
            "keamanan_pangan_haccp": 0,
            "sanitasi_umum": 0,
            "pengendalian_mutu": 0,
            "hitungan": 0,
            "k3": 0
        };

    let analisisKategori = {};
    Object.keys(kuotaKategoriUntukAnalisis).forEach(kategori => {
        analisisKategori[kategori] = { benar: 0, total: 0 };
    });

    sesi.daftarSoal.forEach((soal) => {
        const kodeKategori = dapatkanKodeKategori(soal);

        // Pengaman: sebagian data soal di questions.json ternyata ada yang
        // field correct_answer-nya kosong/undefined. Sebelumnya ini bikin
        // seluruh proses penilaian crash (TypeError toUpperCase of undefined).
        // Sekarang soal seperti ini dihitung SALAH (bukan match apa pun) dan
        // dicatat ke console supaya mudah dilacak & dibetulkan di data JSON-nya.
        if (soal.correct_answer === undefined || soal.correct_answer === null) {
            console.warn('Soal tanpa correct_answer terdeteksi, dihitung salah:', soal.id);
        }
        const jawabanBenar = String(soal.correct_answer || '').toUpperCase().trim();
        const jawabanUser = (sesi.jawabanUser[soal.id] || '').toUpperCase().trim();

        if (!analisisKategori[kodeKategori]) {
            analisisKategori[kodeKategori] = { benar: 0, total: 0 };
        }

        analisisKategori[kodeKategori].total++;

        // FIX: sebelumnya '' === '' (soal tanpa correct_answer + user tidak
        // menjawab) ikut lolos sebagai "benar", bikin skor bisa 100 padahal
        // tidak ada satupun jawaban diisi. Sekarang jawabanBenar & jawabanUser
        // harus sama-sama terisi (bukan string kosong) baru dihitung benar.
        const isCorrect = jawabanBenar !== '' && jawabanUser !== '' && jawabanUser === jawabanBenar;

        if (isCorrect) {
            totalBenar++;
            analisisKategori[kodeKategori].benar++;
        } else {
            totalSalah++;
        }
    });

    const skorAkhir = Math.round((totalBenar / sesi.daftarSoal.length) * 100);

    const hasilUjian = {
        id: (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`),
        category: sesi.kategori || getActiveCategory(),
        score: skorAkhir,
        correct: totalBenar,
        wrong: totalSalah,
        timestamp: Date.now(),
        analisis: analisisKategori,
        daftarSoal: sesi.daftarSoal,
        jawabanUser: sesi.jawabanUser
    };

    if (typeof saveResultToHistory === "function") {
        saveResultToHistory(hasilUjian);
    } else {
        let riwayatSsw = JSON.parse(localStorage.getItem('ssw_exam_history') || '[]');
        riwayatSsw.unshift(hasilUjian);
        localStorage.setItem('ssw_exam_history', JSON.stringify(riwayatSsw));
    }

    localStorage.setItem('ssw_review_target_id', hasilUjian.id);
    localStorage.removeItem('ssw_current_exam');

    window.location.replace('result.html');
}

/**
 * 8. UTILITY HELPER FUNCTIONS
 */
function simpanSesiLokal() {
    perbaikiStrukturSesi();
    localStorage.setItem('ssw_current_exam', JSON.stringify(sesi));
}

function dapatkanKodeKategori(soal) {
    if (soal && soal.kategori) return soal.kategori; // Diperbaiki dari soared.kategori menjadi soal.kategori

    const idSoal = (soal && soal.id) || '';

    if (idSoal.startsWith('KP-')) return 'keamanan_pangan_haccp';
    if (idSoal.startsWith('SU-')) return 'sanitasi_umum';
    if (idSoal.startsWith('PM-')) return 'pengendalian_mutu';
    if (idSoal.startsWith('HT-')) return 'hitungan';
    if (idSoal.startsWith('K3-')) return 'k3';

    if (idSoal.startsWith('DPL-')) return 'dasar_perawatan_lansia';
    if (idSoal.startsWith('MMT-')) return 'mekanisme_mental_dan_tubuh';
    if (idSoal.startsWith('KK-'))  return 'keterampilan_komunikasi';
    if (idSoal.startsWith('KDK-')) return 'keterampilan_dukungan_kehidupan';

    return 'keamanan_pangan_haccp';
}

function formatNamaKategori(soal) {
    const kodeKategori = dapatkanKodeKategori(soal);

    if (configBidangAktif && configBidangAktif.categoryLabels && configBidangAktif.categoryLabels[kodeKategori]) {
        return configBidangAktif.categoryLabels[kodeKategori];
    }

    const idSoal = (soal && soal.id) || '';

    if (idSoal.startsWith('KP-')) return 'HACCP & Keamanan Pangan';
    if (idSoal.startsWith('SU-')) return 'Sanitasi Umum & Pekerja';
    if (idSoal.startsWith('PM-')) return 'Pengendalian Mutu Proses';
    if (idSoal.startsWith('HT-')) return 'Hitungan';
    if (idSoal.startsWith('K3-')) return 'Keselamatan & Kesehatan Kerja (K3)';

    if (idSoal.startsWith('DPL-')) return 'Dasar Perawatan Lansia';
    if (idSoal.startsWith('MMT-')) return 'Mekanisme Mental & Tubuh';
    if (idSoal.startsWith('KK-'))  return 'Keterampilan Komunikasi';
    if (idSoal.startsWith('KDK-')) return 'Keterampilan Dukungan Kehidupan';

    return 'Kompetensi Umum';
}