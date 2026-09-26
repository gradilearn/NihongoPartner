# SSW Test — Integrasi Capacitor (Tahap 2)

Dokumen ini merangkum apa yang ditambahkan ke repository agar bisa di-build
menjadi APK Android menggunakan Capacitor, sesuai prinsip: **tidak mengubah
logika bisnis maupun tampilan yang sudah ada**.

## Cara Build APK (Anda sudah punya Android SDK)

```bash
# 1. Masuk ke folder project (root, sejajar dengan package.json)
cd SSW_TEST

# 2. Install dependency Node (Capacitor core, CLI, plugin)
npm install

# 3. Sinkronkan web assets ke project Android (wajib tiap kali file di www/ berubah)
npx cap sync android

# 4. Build APK debug
cd android
./gradlew assembleDebug
```

APK hasil build ada di:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

Salin file itu ke HP (kabel USB / cloud) lalu install seperti APK biasa
(aktifkan "Install from unknown sources" jika diminta).

> **Build release (untuk distribusi/upload Play Store)** butuh keystore
> signing terpisah — beri tahu saya jika sudah siap ke tahap itu, karena
> perlu keputusan (keystore baru, alias, password) yang sebaiknya dijelaskan
> dulu sebelum saya buatkan konfigurasinya.

## Ringkasan Perubahan (Tahap 2)

| File / Folder | Jenis | Alasan |
|---|---|---|
| `package.json`, `package-lock.json`, `node_modules/` | Baru | Kebutuhan dasar Capacitor (tidak disertakan dalam zip — jalankan `npm install`) |
| `capacitor.config.json` | Baru | Konfigurasi utama: appId `com.gradilearn.sswtest`, nama app "SSW Test", `webDir: www` |
| `www/` | Baru (isi = salinan) | Capacitor mewajibkan folder web terpisah dari `node_modules`/`android`. **Isi HTML/CSS/JS tidak diubah**, hanya lokasi. File asli di root repo tetap ada dan tidak dihapus. |
| `android/` | Baru (generated) | Project native Android hasil `npx cap add android`, termasuk Gradle wrapper, `AndroidManifest.xml`, resource icon & splash |
| `www/js/native.js` | Baru | Jembatan fitur native: sembunyikan splash screen, atur warna status bar, tangani tombol back Android. **Terpisah dari `exam.js`/`kotoba.js`/`storage.js`** — tidak menyentuh logika CBT sama sekali. Jika dibuka di browser biasa, file ini tidak aktif (perilaku website 100% sama seperti sebelumnya). |
| `www/css/native-safe-area.css` | Baru | Padding otomatis mengikuti *safe area* (notch/status bar). Bernilai 0 di browser biasa, tidak berdampak pada tampilan web. |
| 5 file `*.html` | Diubah minor | Ditambahkan 1 baris `<script src="js/native.js">`, 1 baris `<link... native-safe-area.css>`, dan `viewport-fit=cover` pada meta viewport. **Tidak ada elemen/struktur HTML lain yang diubah.** |
| Icon & splash screen (`android/app/src/main/res/mipmap-*`, `drawable-*`) | Baru (generated) | Dibuat otomatis dari `logoSSW.png` dengan latar warna brand `#1e293b` |
| `AndroidManifest.xml` | Diubah minor | Tambah `android:screenOrientation="portrait"` dan izin `ACCESS_NETWORK_STATE` (persiapan fitur cek update materi online) |

**Tidak diikutsertakan ke `www/`** (dan karenanya tidak masuk APK) karena
sudah dikonfirmasi tidak dipakai halaman manapun: `questions.js` (root),
`style.css` (root), `strt.txt`. File-file ini **tetap ada** di root repo,
tidak dihapus — hanya tidak disalin ke build Android.

## Yang Belum Ada (bukan bug, memang belum diimplementasi)

- **Konten JLPT N4 / JFT-Basic A2** — placeholder "Segera Hadir", karena
  belum ada data soal/kosakata untuk modul ini di repository.
- **Fitur cek/download update materi online** — izin sudah disiapkan,
  modul `contentUpdater` belum dibuat (rencana lanjutan).
- **Build release + signing** — baru tersedia build *debug*.
- **Reskin visual mendalam** halaman `exam.html` (ruang ujian) dan
  `dashboard.html`/`kotoba.html` masih memakai warna/komponen lama —
  sengaja belum diubah strukturnya untuk menjaga stabilitas logika CBT.
  Bottom nav, tema, dan token warna MD3 SUDAH aktif di halaman ini,
  tapi kartu/tombol detail belum di-reskin total.

---

## Tahap 3 — Navigasi, Tema, dan Halaman Baru

### File Baru
| File | Fungsi |
|---|---|
| `www/index.html` | **Diubah total** menjadi redirect otomatis ke `home.html` (entry point Capacitor selalu memuat `index.html`) |
| `www/home.html` | Halaman **Beranda** baru — statistik ringkas (total ujian, rata-rata nilai dari `getExamHistory()`), lanjutkan belajar, akses cepat |
| `www/belajar.html` | Halaman **Belajar** baru — hub modul: SSW (tersedia) + JLPT N4/JFT-Basic A2 (placeholder) |
| `www/profil.html` | Halaman **Profil** baru — toggle tema, info app, hapus data CBT (pakai ulang `clearAllCBTData()`) |
| `www/pilih-bidang.html` | **Isi index.html lama** (pemilih bidang PM/Kaigo) dipindah ke sini, tidak ada satu baris pun logikanya yang diubah |
| `www/js/theme.js` | Sistem Light/Dark, localStorage key `appTheme` |
| `www/js/bottom-nav.js` | Komponen Bottom Navigation (5 tab), auto-inject, tidak tampil di `exam.html`/`result.html` (immersive) |
| `www/css/design-tokens.css` | Token warna MD3 (light & dark), diturunkan dari brand hijau `#4a7a2d` yang sudah dipakai `main.css`/`home.css` |
| `www/css/bottom-nav.css` | Styling bottom nav + perbaikan posisi tombol "Back" lama agar tidak tertutup |
| `www/css/pages.css` | Komponen kartu/grid untuk 3 halaman baru |

### Halaman Lama yang Disentuh (minor, aman)
`dashboard.html` dan `kotoba.html` hanya ditambah link CSS + script baru
dan 1 baris `<script src="js/bottom-nav.js">` — **tidak ada logika yang
diubah**. 2 baris `location.href="index.html"` di `dashboard.html` diubah
menjadi `"pilih-bidang.html"` mengikuti pemindahan file.

`exam.html` dan `result.html` **sengaja tidak disentuh sama sekali** di
tahap ini (tidak dapat bottom nav) — supaya sesi ujian yang sedang
berjalan tidak berisiko terganggu oleh navigasi baru.

### Struktur Navigasi Baru
```
Beranda (home.html) ⭐ entry point
├── Belajar (belajar.html) → SSW | JLPT N4* | JFT-Basic A2*
├── CBT (pilih-bidang.html) → dashboard.html → exam.html → result.html
├── Kamus (kotoba.html)
└── Profil (profil.html) → toggle tema, hapus data
```
*placeholder, belum ada data materi

---

## Reskin Visual Mendalam — Dark Mode untuk Halaman CBT/Kotoba

Ditambahkan 4 file CSS **lapisan override baru** (bukan menimpa file lama):

| File | Menyasar Halaman |
|---|---|
| `css/reskin-dashboard.css` | `dashboard.html` (main.css) + `pilih-bidang.html` (home.css) |
| `css/reskin-exam.css` | `exam.html` + `result.html` (prometric.css) |
| `css/reskin-kotoba.css` | `kotoba.html` (kotoba.css) |
| `css/reskin-review.css` | `result.html` (review.css) |

**Cara kerja:** semua aturan di 4 file ini dibungkus selector `[data-theme="dark"] ...`,
jadi **hanya aktif saat mode gelap dinyalakan** dari halaman Profil. Saat
mode terang (default), tampilan 100% sama seperti sebelumnya — nol risiko
regresi visual pada mode default.

`exam.html` dan `result.html` sekarang juga memuat `js/theme.js` dan
`css/design-tokens.css` (sebelumnya belum, karena Tahap 3 sengaja tidak
menyentuh halaman immersive ini) — supaya toggle tema dari Profil ikut
berlaku di ruang ujian & halaman hasil juga.

### Kenapa gaya "Prometric" pada ruang ujian dipertahankan
Tampilan `exam.html` sengaja meniru terminal ujian resmi (sidebar nomor
soal, header gelap, warna status pass/fail) — ini bukan gaya "website
lama" yang perlu diganti, tapi desain yang memang menyerupai official CBT
testing center. Reskin di sini fokus ke **dark mode**, bukan mengubah
gaya dasarnya (karena keseriusan/formalitas itu memang sesuai konteks
simulasi ujian resmi).

### Cara Menguji
1. Rebuild APK (`npx cap sync android` sudah dijalankan, tinggal `./gradlew assembleDebug`).
2. Buka Profil → aktifkan Mode Gelap.
3. Cek semua halaman ikut gelap: Beranda, Belajar, Profil (sudah dari
   Tahap 3), lalu masuk ke CBT → pilih bidang → dashboard → mulai ujian →
   selesai → lihat hasil → buka Kamus. Semua harus konsisten gelap.
4. Matikan mode gelap lagi → pastikan semua halaman kembali ke tampilan
   terang seperti semula (tidak ada elemen yang "nyangkut" warna gelap).
5. Pastikan alur CBT tetap 100% berfungsi (timer, navigasi soal, flag
   ragu-ragu, submit, lihat hasil) — logika ini tidak disentuh sama sekali.
1. Build & install APK (lihat bagian atas).
2. App harus terbuka langsung ke **Beranda**, bukan pemilih bidang.
3. Coba semua 5 tab bottom nav — pastikan tab aktif ter-highlight benar.
4. Di Profil, toggle Mode Gelap — pastikan seluruh halaman baru (Beranda,
   Belajar, Profil) berubah tema, dan tema tetap tersimpan setelah app
   ditutup-buka lagi.
5. Dari Beranda, cek statistik total ujian & rata-rata nilai muncul benar
   (harus sama dengan riwayat yang terlihat di Dashboard CBT lama).
6. Pastikan alur SSW lama tetap 100% jalan: CBT tab → pilih bidang →
   dashboard → mulai ujian → selesai → lihat hasil → kembali.
7. Cek tombol Back Android fisik tidak tertutup bottom nav di halaman
   Dashboard & Kotoba.

## Cara Menguji

1. Install `app-debug.apk` di HP.
2. Pastikan semua halaman bisa dibuka: pilih bidang (index) → dashboard →
   mulai CBT (exam) → selesai ujian → lihat hasil (result) → kotoba
   (flashcard/latihan kosakata).
3. Cek: splash screen muncul sekilas saat app dibuka, status bar berwarna
   gelap, tombol back Android berfungsi (mundur antar halaman, dan
   menampilkan konfirmasi keluar saat di halaman utama).
4. Progress/riwayat CBT yang tersimpan harus tetap ada saat app dibuka
   ulang (karena tetap pakai `localStorage`, yang di WebView Android
   bersifat persisten selama app tidak di-uninstall/clear data).

---

## Refactor: Hilangkan Duplikasi Fungsi + Streak & Achievement Nyata

### Refactor (perbaikan bug laten dari hasil audit awal)
`loadConfig()` dan `getActiveCategory()` sebelumnya didefinisikan **dua kali**
(di `config.js` dan `loader.js`) — karena tanpa module system, definisi
yang dimuat terakhir diam-diam menang tanpa Anda sadari. Sekarang:
- Satu-satunya sumber kebenaran: **`config.js`** (versinya lebih aman,
  memvalidasi kategori terhadap `EXAM_CATEGORIES`)
- `loader.js` tidak lagi mendefinisikan ulang keduanya
- `exam.html` (satu-satunya halaman yang sebelumnya TIDAK memuat
  `config.js`) sekarang ikut memuatnya sebelum `loader.js`

Tidak ada perubahan perilaku untuk kategori yang valid (`pm`/`kaigo`) —
hanya lebih aman untuk kasus data korup/tidak valid.

### Streak & Achievement (data asli, bukan placeholder lagi)
Setiap hasil ujian ternyata sudah otomatis menyimpan `timestamp` (lihat
`exam.js`), jadi dimanfaatkan untuk:
- **Streak harian** di Beranda & Profil — dihitung dari hari-hari
  berturut-turut yang punya minimal 1 ujian selesai
- **Badge Achievement** di Profil — 🥉 Pemula (1x+), 🥈 Rajin (10x+),
  🏆 Konsisten (20x+), berdasarkan total ujian selesai

**Daily Mission** masih placeholder "Segera" — perlu keputusan desain
lebih lanjut (misi apa saja per hari) sebelum bisa diimplementasi.

### Cara Menguji
1. Selesaikan 1 ujian CBT → buka Beranda & Profil → Streak harus jadi
   "🔥 1" dan Achievement jadi "🥉 Pemula (1x)".
2. Pastikan alur CBT tetap 100% normal setelah refactor `config.js`/`loader.js`
   (bagian paling berisiko karena menyentuh dependency inti seluruh
   halaman) — coba ujian penuh dari pilih bidang sampai lihat hasil.

---

## Restrukturisasi Arsitektur: SPA App-Shell (v1.2.0)

### Masalah yang diperbaiki
Sebelumnya Beranda/Belajar/Profil adalah 3 **dokumen HTML terpisah**
(`home.html`, `belajar.html`, `profil.html`). Tiap kali pindah lewat
bottom nav, WebView melakukan **full page reload** — inilah yang membuat
aplikasi "terasa seperti website di WebView", bukan aplikasi native.

### Solusi: SPA App-Shell
- `index.html` sekarang adalah **satu shell tunggal** yang berisi
  `<main id="view-root">` dan bottom nav yang **dirender sekali, bertahan
  selamanya** (tidak dibuat ulang tiap pindah tab).
- 3 view baru (`js/views/home-view.js`, `belajar-view.js`, `profil-view.js`)
  adalah fungsi JavaScript murni yang me-render konten ke `#view-root`.
- `js/router.js` — router hash-based ringan (`index.html#home`,
  `#belajar`, `#profil`) yang mengganti isi `#view-root` dengan **fade
  transition 120ms**, tanpa reload dokumen sama sekali.
- File lama `home.html`/`belajar.html`/`profil.html` masih ada tapi
  sekarang cuma redirect 1-baris ke `index.html#...` (jaga-jaga ada
  bookmark/link lama).

**Hasil:** berpindah Beranda ↔ Belajar ↔ Profil sekarang **instan, tanpa
kedip putih, tanpa reload** — persis seperti tab switching di aplikasi
native Android.

### Kenapa CBT & Kamus TIDAK Di-SPA-kan
Ini keputusan sadar, bukan keterbatasan. `exam.js` (785 baris) dan
`kotoba.js` adalah logika **teruji dan kompleks**: timer countdown,
status jawaban per soal, auto-save, proteksi reload. Semuanya ditulis
dengan asumsi "1 dokumen HTML = 1 sesi", termasuk mekanisme
perlindungan data saat `pagehide`.

Memaksa migrasi ini ke SPA berarti menulis ulang ratusan baris logika
ujian sekaligus — risiko bug pada sistem yang **menentukan nilai ujian
pengguna** jauh lebih mahal daripada manfaat kosmetiknya. Prioritas #1
proyek ini ("jangan merusak fitur yang sudah ada") menang di sini.

Sebagai gantinya: alur CBT (pilih bidang → dashboard → ujian → hasil)
tetap dokumen terpisah, TAPI:
- Di dalam ruang ujian itu sendiri (`exam.html`), perpindahan **antar
  soal sudah dari dulu tanpa reload** (ditangani `exam.js` via DOM
  manipulation) — jadi bagian yang paling sering dipakai (menjawab soal)
  memang sudah terasa native.
- Transisi masuk/keluar CBT (3 kali per sesi ujian: mulai, submit, lihat
  hasil) diperlakukan seperti native app membuka **layar/Activity baru**
  untuk sesi ujian — pola yang lazim dipakai app CBT sungguhan.

### Cara Menguji
1. Buka app → harus langsung ke Beranda.
2. Tap Belajar → Profil → Beranda berkali-kali cepat → **tidak boleh ada
   kedip putih/reload** sama sekali, harus instan dengan fade halus.
3. Tombol back Android: dari Belajar/Profil → back sekali → kembali ke
   Beranda (bukan langsung keluar app). Dari Beranda → back → konfirmasi
   keluar app.
4. Alur CBT & Kamus harus tetap 100% sama seperti sebelumnya — tidak ada
   perubahan di sana sama sekali.

---

## Redesain Layout Ruang Ujian (exam.html) — v1.3.0

### Instruksi Anda
"Pertahankan logika (acak soal, dll), layout boleh diubah total untuk
praktis dipakai di Android. Hapus deskripsi yang tidak perlu."

### Yang Dilakukan
`exam.html` ditulis ulang total dari gaya desktop "Prometric terminal"
(sidebar permanen di kiri, header 3 baris berisi judul panjang & nama
peserta) menjadi **layar ujian mobile-first**:

| Sebelum | Sesudah |
|---|---|
| Sidebar nomor soal permanen (makan ~30% lebar layar) | Bottom sheet — muncul saat tombol ▦ ditekan, layar penuh untuk soal |
| Header 3 baris (judul besar, subheader nama tes/peserta) | Topbar 1 baris: tombol jeda, timer, progress ringkas, tombol navigasi |
| 2 tombol "Finish Test" terpisah (header + footer) | 1 tombol utama di footer (muncul di soal terakhir) + 1 tombol "Selesaikan Sekarang" di dalam sheet navigasi (sengaja tidak di layar utama, mencegah submit tidak sengaja) |

### Yang TIDAK Diubah (nol risiko terhadap logika)
`js/exam.js` **tidak disentuh satu baris pun**. Semua ID (`countdown-timer`,
`question-text`, `btn-next`, dst) dan class yang dipakai langsung oleh
`exam.js` — termasuk yang **diinjeksi dinamis untuk warna tema per bidang**
(`.btn-nav.btn-primary`, `.grid-item.aktif`, `.category-badge`) —
dipertahankan persis sama. Sudah di-cross-check otomatis: 0 ID/class hilang.

Logika yang dipertahankan 100%: acak/urutan soal, timer & countdown,
status jawaban (belum/sudah/ragu), auto-save 5 detik, proteksi reload,
perhitungan nilai, shortcut keyboard (panah kiri/kanan, spasi).

### File Baru
- `css/exam-mobile.css` — stylesheet mandiri (mendukung light/dark sendiri)
- `exam.html` — struktur HTML baru total

### Cara Menguji (PENTING — ini bagian paling berisiko)
1. Mulai ujian dari CBT.
2. Jawab beberapa soal, tandai beberapa "Ragu", lewati beberapa.
3. Tekan ikon ▦ di topbar → sheet navigasi soal muncul dari bawah,
   warna belum/sudah/ragu harus sesuai.
4. Tap salah satu nomor di sheet → harus pindah ke soal itu & sheet
   otomatis tertutup.
5. Cek warna tombol "Lanjut" & nomor aktif di grid mengikuti warna khas
   bidang (hijau untuk PM, warna lain untuk Kaigo, sesuai `config.json`).
6. Sampai soal terakhir → tombol "Selesai" muncul di footer.
7. Coba juga "Selesaikan Ujian Sekarang" dari dalam sheet → harus muncul
   konfirmasi peringatan soal belum terjawab (logika lama, tidak berubah).
8. Submit → cek halaman hasil tetap normal seperti sebelumnya (halaman
   ini belum saya sentuh).
9. Test jeda (⏸) → layar blur, timer berhenti, lanjutkan → normal lagi.

---

## Bersih-bersih: Hapus `js/data.js` — v1.3.1

`js/data.js` isinya **100% kode mati** (semua baris dikomentari, versi
lama `buatSimulasiUjian()` yang sudah digantikan `loader.js`). Tidak ada
satu pun `<script src="js/data.js">` di halaman manapun. Dihapus dari
`www/js/`, otomatis ikut hilang dari build Android setelah `cap sync`.
Tidak ada dampak fungsional sama sekali.

---

## Revisi: Hafalan & Kartu CBT Ringkas — v1.4.0

### 1. Menu "Kamus" → "Hafalan"
- Label di bottom nav diganti dari "Kamus" jadi "Hafalan"
- Tetap pakai `kotoba.html`/`kotoba.css`/`kotoba.js` yang sudah ada,
  **tidak dibangun ulang dari nol** — logika hafalan/latihan/acak/list
  sepenuhnya sama seperti sebelumnya
- Tombol "Back" mengambang di halaman ini **dihapus** — karena sekarang
  ini menu mandiri di bottom nav (terpisah dari alur CBT), navigasi
  cukup lewat bottom nav

### 2. Kartu bidang di menu CBT disederhanakan
Dihapus dari tiap kartu: icon (🍱/⚕️/🏭), badge status (Available/Coming
Soon), dan teks deskripsi.

Disisakan hanya: **judul, jumlah soal, waktu, dan NAB** (passing grade
dari `config.json` field `passScore` — sebelumnya tidak ditampilkan
sama sekali di kartu ini).

### File yang Diubah
- `js/bottom-nav.js` — label "Kamus" → "Hafalan"
- `kotoba.html` — hapus tombol Back
- `pilih-bidang.html` — kartu disederhanakan, tambah info NAB
- `js/views/home-view.js` — selaraskan label shortcut Beranda

### Cara Menguji
1. Tab bottom nav sekarang bertuliskan "Hafalan", bukan "Kamus"
2. Buka Hafalan → tidak ada tombol Back mengambang lagi
3. Buka menu CBT → tiap kartu bidang cuma tampil judul + 3 angka
   (Soal/Waktu/NAB), tanpa icon/status/deskripsi
4. NAB harus muncul angka (70 untuk PM & Kaigo saat ini), bukan "Loading..."

---

## Adopsi Palet & Model dari NihongoPartner (native app) — v1.5.0

### Konteks
User mengirim project native Kotlin/Compose terpisah ("NihongoPartner",
hasil AI Studio) dan minta palet warna + model desainnya dicontoh untuk
project Capacitor ini, karena dirasa lebih "terasa app" dibanding gaya
sebelumnya.

### Warna: Slate + Indigo (ganti dari Hijau)
`css/design-tokens.css` diganti total:
- Primary: `#0F172A` (Slate gelap) — sebelumnya hijau `#4a7a2d`
- Secondary/aksen: Indigo `#4F46E5`
- Tambahan: Amber `#F59E0B`, Teal `#0D9488`, Green `#10B981`
- Dark mode: background `#0B0F19`, surface `#151D2A` (persis skema
  `Color.kt` project native)

Ikut diselaraskan: warna splash screen, status bar, app icon
(`capacitor.config.json`, `js/native.js`, icon/splash generated ulang).

### Model: Hero Banner + Stat Card Icon-Badge + Category Pill
Meniru pola dari `HomeScreen.kt`, `CustomCards.kt`, `BottomNavBar.kt`:
- **Hero banner** di Beranda: gradient Slate → `#1E293B`, badge streak
  pil Indigo, logo bulat di kanan (sebelumnya cuma teks polos)
- **Stat card** gaya icon-badge: ikon dalam kotak warna + angka/label
  di sampingnya (sebelumnya angka besar di tengah tanpa ikon)
- **Category pill** warna per bidang di kartu pilih-bidang: Indigo
  untuk PM, Teal untuk Kaigo (meniru `CategoryBadge` composable)

### File yang Diubah
`css/design-tokens.css`, `css/pages.css` (komponen baru), `css/bottom-nav.css`
(fallback warna), `capacitor.config.json`, `js/native.js`, `js/views/home-view.js`,
`pilih-bidang.html`, icon & splash di `android/app/src/main/res/`.

### Cara Menguji
1. Buka app → warna dominan sekarang Slate gelap + aksen Indigo (bukan
   hijau lagi), termasuk splash screen & status bar
2. Beranda → hero banner gradient dengan badge "🔥 X Hari Beruntun" dan
   logo bulat
3. Stat card di Beranda sekarang ada ikon berwarna di kiri angka
4. Kartu pilih bidang → ada badge kecil "SSW PM" (indigo) / "SSW Kaigo"
   (teal) di atas judul
5. Cek dark mode tetap konsisten di semua halaman
