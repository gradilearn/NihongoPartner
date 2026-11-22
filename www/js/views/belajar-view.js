/**
 * js/views/belajar-view.js
 * View Belajar (hub modul pembelajaran). Konten terintegrasi dengan
 * sistem SPA router bawaan aplikasi tanpa tombol kembali redundan.
 * Optimasi: Menyembunyikan Bottom Nav secara otomatis saat membaca materi.
 */
(function () {
    "use strict";

    // Menyimpan state navigasi internal di dalam menu Belajar
    var state = {
        currentView: 'materi-list',
        selectedField: null,
        selectedChapter: null
    };

    // Basis data materi
    var materiData = {
        pm: {
            title: "Food and Beverage Manufacturing Industry",
            icon: "🍳",
            chapters: [
                {
                    id: "pm-1",
                    title: "Bab 1: Keterampilan Industri Pengolahan Makanan & Minuman",
                    description: "Gambaran umum industri pengolahan makanan di Jepang serta pilar keterampilan dasar (keamanan pangan dan keselamatan kerja) sesuai standar OTAFF.",
                    content: '<div class="materi-body">' +
                        '<h3>Berbagai Jenis Industri Pengolahan Makanan dan Minuman</h3>' +
                        '<p>Industri pengolahan makanan (<strong>食品製造業 - Shokuhin Seizougyou</strong>) adalah kegiatan memproduksi makanan dan minuman di pabrik [7]. Industri ini sangat luas dan mencakup berbagai macam pengolahan [7]:</p>' +
                        '<ul>' +
                            '<li><strong>Produk Hasil Peternakan:</strong> Daging, ham, sosis, bacon [8].</li>' +
                            '<li><strong>Produk Hasil Laut:</strong> Ikan kaleng, makanan laut segar/beku [8].</li>' +
                            '<li><strong>Makanan Siap Saji:</strong> Lauk-pauk (sozai), bento (makanan bekal), sushi [7].</li>' +
                            '<li><strong>Produk Olahan Lainnya:</strong> Roti, camilan, mi, makanan beku, minuman (jus, teh, kopi), dan bahan penyedap (gula, garam, miso, kecap, saus, cuka) [7, 34].</li>' +
                        '</ul>' +
                        '<p>Menurut statistik Kementerian Pertanian, Kehutanan dan Perikanan Jepang, nilai produksi dalam negeri industri pengolahan makanan Jepang berjumlah sekitar <strong>37 triliun yen</strong> dalam beberapa tahun terakhir [7].</p>' +
                        '<h3>Keterampilan Dasar Pekerja (Tokutei Ginou 1)</h3>' +
                        '<p>Setiap pekerja wajib memiliki pengetahuan dan keterampilan dasar pada dua pilar utama [8]:</p>' +
                        '<ol>' +
                            '<li><strong>Keamanan Pangan (食品衛生 - Shokuhin Eisei):</strong> Upaya memastikan semua makanan tidak membuat orang sakit atau terluka [8]. Kegagalan dalam manajemen ini akan menyebabkan makanan tidak aman dan membuat perusahaan kehilangan kredibilitas atau kepercayaan masyarakat [8].</li>' +
                            '<li><strong>Keselamatan Kerja (労働安全 - Roudou Anzen):</strong> Melindungi keselamatan dan kesehatan diri sendiri serta rekan kerja selama berada di area pabrik dan menghindari kecelakaan kerja [8].</li>' +
                        '</ol>' +
                        '<h3>Poin-Poin Penting</h3>' +
                        '<ul>' +
                            '<li>Makanan dan minuman sangat penting bagi kehidupan kita, sehingga proses produksinya harus dikelola dengan sangat ketat [7].</li>' +
                            '<li>Pekerja harus selalu mengenakan pakaian kerja, helm, dan perlengkapan keselamatan dengan benar serta mengikuti <strong>Sagyou Tejyun Sho</strong> (Prosedur Kerja/Manual) yang ditetapkan pabrik [8].</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata Jepang</th>' +
                                    '<th>Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>食品製造業</strong></td>' +
                                    '<td>Shokuhin Seizougyou</td>' +
                                    '<td>Industri pengolahan makanan [7]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>食品衛生</strong></td>' +
                                    '<td>Shokuhin Eisei</td>' +
                                    '<td>Keamanan pangan [8]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>労働安全</strong></td>' +
                                    '<td>Roudou Anzen</td>' +
                                    '<td>Keselamatan kerja [8]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>作業手順書</strong></td>' +
                                    '<td>Sagyou Tejyun Sho</td>' +
                                    '<td>Prosedur kerja / Manual [8]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>特定技能</strong></td>' +
                                    '<td>Tokutei Ginou</td>' +
                                    '<td>Pekerja Berketerampilan Spesifik [8]</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h3>Contoh Penerapan</h3>' +
                        '<p>Saat bekerja di lini produksi, pekerja harus memakai seragam higienis lengkap dan membaca manual langkah demi langkah sebelum memulai kerja untuk mencegah kelalaian yang bisa berujung pada keracunan makanan [8, 31].</p>' +
                        '<h3>⭐ Poin Penting untuk Ujian</h3>' +
                        '<ul>' +
                            '<li>Pahami perbedaan tujuan utama antara <strong>Keamanan Pangan</strong> (melindungi konsumen dari sakit/terluka) dan <strong>Keselamatan Kerja</strong> (melindungi keselamatan pekerja) [8].</li>' +
                            '<li>Hafalkan kategori produk utama yang masuk dalam cakupan industri pengolahan makanan di Jepang [7, 8].</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "pm-2",
                    title: "Bab 2: Keamanan Pangan (Shokuhin Eisei)",
                    description: "Faktor bahaya fisik, kimia, biologis, mikroorganisme penyebab keracunan makanan, prinsip pencegahan, 5S/5R, zonasi, higiene pekerja, penanganan bahan baku, dan HACCP.",
                    content: '<div class="materi-body">' +
                        '<h3>1. Faktor Bahaya (Kigai Youin)</h3>' +
                        '<p>Faktor bahaya adalah penyebab orang menjadi sakit atau terluka akibat makanan [11]. Terdiri dari tiga jenis [12]:</p>' +
                        '<ul>' +
                            '<li><strong>Bahaya Fisik (物理的危害要因 - Butsuriteki Kigai Youin):</strong> Benda asing keras seperti potongan logam, kaca, plastik, atau batu yang dapat melukai mulut atau membuat gigi terkelupas [12]. Benda asing tidak keras (serangga, rambut, kertas) tidak melukai mulut secara medis, namun membuat produk dianggap tidak higienis dan merusak kredibilitas perusahaan [13].</li>' +
                            '<li><strong>Bahaya Kimia (化学的危害要因 - Kagakuteki Kigai Youin):</strong> Zat kimia seperti alergen, histamin (pada ikan daging merah yang disimpan buruk), solanin (pada kecambah/kulit hijau kentang), dan sisa bahan disinfektan/pembersih yang tidak dibilas bersih [13-15].</li>' +
                            '<li><strong>Bahaya Biologis (生物的危害要因 - Seibutsuteki Kigai Youin):</strong> Bakteri, virus, parasit, dan kapang (jamur) [15].</li>' +
                        '</ul>' +
                        '<h3>2. Mikroorganisme dan Keracunan Makanan</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Nama Bakteri / Virus</th>' +
                                    '<th>Karakteristik & Jenis Makanan</th>' +
                                    '<th>Gejala Utama</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>Campylobacter</strong></td>' +
                                    '<td>Berkembang biak di dalam tubuh. Daging (terutama daging ayam) [16].</td>' +
                                    '<td>Diare, sakit perut, demam [16].</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>Salmonella</strong></td>' +
                                    '<td>Berkembang biak di dalam tubuh. Telur ayam, daging ayam [16].</td>' +
                                    '<td>Diare, sakit perut, demam [16].</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>Vibrio parahaemolyticus</strong></td>' +
                                    '<td>Berkembang biak di dalam tubuh dan menghasilkan toksin. Makanan laut [16].</td>' +
                                    '<td>Sakit perut, diare parah [16].</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>Enterohemorrhagic E. coli</strong></td>' +
                                    '<td>Berkembang biak di tubuh (O157, O111). Daging sapi, sayuran, air sumur [16].</td>' +
                                    '<td>Sakit perut, diare parah, tinja berdarah [16].</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>Staphylococcus aureus</strong></td>' +
                                    '<td>Ditemukan pada kulit/luka manusia. Menghasilkan toksin tahan panas pada makanan (onigiri, sandwich) [16].</td>' +
                                    '<td>Mual, muntah, sakit perut [16].</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>Bacillus cereus</strong></td>' +
                                    '<td>Bakteri pembentuk endospora tahan panas. Produk olahan biji-bijian, nasi goreng [16].</td>' +
                                    '<td>Mual, muntah, sakit perut, diare [16].</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>Clostridium perfringens</strong></td>' +
                                    '<td>Bakteri pembentuk endospora. Tercampur tanah, masakan massal panas (kari, stew) [16].</td>' +
                                    '<td>Sakit perut, diare [16].</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>Clostridium botulinum</strong></td>' +
                                    '<td>Bakteri pembentuk endospora. Sangat beracun. Makanan kaleng, kemasan siap saji [16].</td>' +
                                    '<td>Mual, muntah, sakit perut, sulit bernapas [16].</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<p><strong>(*) Endospora:</strong> Semacam benih bakteri bercangkang keras yang tahan panas dan kekeringan [17]. Endospora *Bacillus cereus* dan *Clostridium perfringens* dapat tumbuh kembali ketika suhu makanan mendingin perlahan setelah dimasak [18].</p>' +
                        '<h3>3. Tiga Prinsip Pencegahan Keracunan Makanan (Bakteri)</h3>' +
                        '<ul>' +
                            '<li><strong>A. MENJAUHKAN:</strong> Cuci tangan, bersihkan dan sterilkan mesin serta peralatan masak [17].</li>' +
                            '<li><strong>B. MENCEGAH:</strong> Bakteri menyukai suhu tinggi (20&deg;C - 50&deg;C), berkembang paling cepat pada 30&deg;C - 40&deg;C [17]. Di bawah 10&deg;C lambat, di bawah 4&deg;C hampir tidak ada perkembangan, di bawah -15&deg;C tidak berkembang [17]. Simpan makanan di suhu rendah [17].</li>' +
                            '<li><strong>C. MEMBERANTAS:</strong> Pemanasan suhu inti minimal <strong>75&deg;C selama 1 menit</strong> atau lebih [18]. Untuk endospora butuh sterilisasi ekstrim (suhu inti 120&deg;C selama 4 menit atau lebih) [38]. Segera dinginkan makanan setelah dimasak (suhu inti turun ke 20&deg;C dalam waktu 30 menit, atau 10&deg;C dalam waktu 60 menit) [39].</li>' +
                        '</ul>' +
                        '<h3>4. Virus (Norovirus), Kapang & Parasit</h3>' +
                        '<ul>' +
                            '<li><strong>Norovirus:</strong> Sering mengontaminasi kerang (tiram) [18]. Tidak berkembang biak di makanan, melainkan di dalam usus manusia [18]. Sangat menular melalui kotoran/muntahan [18]. Mati dengan pemanasan <strong>suhu inti 85&deg;C - 90&deg;C selama minimal 90 detik</strong> [18]. Tidak mati oleh disinfektan alkohol; gunakan larutan natrium hipoklorit 200 ppm [18]. 4 Prinsip Norovirus: 1) tidak membawa masuk, 2) jauhkan dari makanan, 3) berantas, 4) tidak menyebarkan [19].</li>' +
                            '<li><strong>Kapang (Jamur):</strong> Dapat dilihat mata. Menghasilkan spora di mana-mana. Jangan gunakan makanan yang ditumbuhi kapang [19].</li>' +
                            '<li><strong>Parasit (Anisakis):</strong> Terdapat pada ikan mentah (makarel, sarden, salmon) [19]. Dapat dimatikan dengan pemanasan 70&deg;C ke atas (atau 60&deg;C selama 1 menit), atau dibekukan pada suhu -20&deg;C selama minimal 24 jam [19].</li>' +
                        '</ul>' +
                        '<h3>5. Manajemen Keamanan Umum (5S/5R)</h3>' +
                        '<p>Dasar kebersihan tempat kerja terdiri dari 5 kegiatan [20]:</p>' +
                        '<ol>' +
                            '<li><strong>Seiri (Ringkas):</strong> Menyingkirkan barang yang tidak diperlukan dari tempat kerja [20].</li>' +
                            '<li><strong>Seiton (Rapi):</strong> Mengatur barang di lokasi yang ditentukan agar mudah diakses [20].</li>' +
                            '<li><strong>Seiso (Resik):</strong> Mencuci dan membersihkan kotoran [20].</li>' +
                            '<li><strong>Seiketsu (Rawat):</strong> Menjaga agar fasilitas tetap bersih dan bebas dari kuman patogen [20].</li>' +
                            '<li><strong>Shitsuke/Shūkanzuke (Rajin/Rutinitas):</strong> Disiplin mengikuti aturan yang ditetapkan [20].</li>' +
                        '</ol>' +
                        '<h3>6. Kebersihan Gedung, Fasilitas, dan Zonasi</h3>' +
                        '<ul>' +
                            '<li><strong>Zonasi (Pembagian Area):</strong> Membagi pabrik menjadi <strong>Area Kerja Bersih</strong> (topping, plating, pengemasan produk steril), <strong>Area Kerja Semi-Bersih</strong> (persiapan bahan, pemanasan sebelum steril), dan <strong>Area Kerja Terkontaminasi</strong> (penerimaan bahan baku, pengemasan kardus luar) [21]. Pekerja area terkontaminasi dilarang memasuki area semi-bersih/bersih [22].</li>' +
                            '<li><strong>Kebersihan Fasilitas:</strong> Bersihkan saluran pembuangan dan bawah mesin besar (tempat bersarang serangga) [22]. Lantai tidak boleh dibiarkan basah [22]. Bersihkan mesin (mixer, slicer) setelah selesai kerja dan setiap kali mengganti bahan baku [22].</li>' +
                            '<li><strong>Kebersihan Pekerja:</strong> Cek kesehatan sebelum bekerja (laporkan jika mengalami diare, demam, mual, luka di jari) [23]. Kenakan pakaian kerja higienis secara berurutan: sikat rambut &rarr; hairnet &rarr; topi &rarr; pakaian kerja tanpa saku/kancing &rarr; rapikan dalaman &rarr; alas kaki bersih [25, 27]. Gunakan lint roller/air shower sebelum masuk [26]. Kuku pendek, tanpa perhiasan, aksesoris, parfum, staples, atau klip kertas [24, 31, 32].</li>' +
                            '<li><strong>Langkah Cuci Tangan:</strong> Bilas air mengalir &rarr; sabun sela jari, ujung jari, kuku (30 detik) &rarr; bilas air mengalir (20 detik) &rarr; keringkan tisu/hand dryer &rarr; semprot alkohol disinfektan [30].</li>' +
                        '</ul>' +
                        '<h3>7. Manajemen Bahan Baku (FIFO dan Suhu)</h3>' +
                        '<ul>' +
                            '<li><strong>Prinsip FIFO (Sakiire Sakidashi):</strong> Masuk pertama, keluar pertama [31, 36].</li>' +
                            '<li><strong>Suhu Penyimpanan (Sesuai Standar):</strong>' +
                                '<ul>' +
                                    '<li>Daging, produk olahan daging, telur, susu, keju: &le; 10&deg;C [34].</li>' +
                                    '<li>Makanan laut segar: &le; 5&deg;C [34].</li>' +
                                    '<li>Daging beku: &le; -15&deg;C [34].</li>' +
                                    '<li>Makanan beku, telur beku, makanan laut beku: &le; -18&deg;C [34].</li>' +
                                    '<li>Sayuran potong / buah segar: Sekitar 10&deg;C [34].</li>' +
                                    '<li>Beras & biji-bijian: &le; 15&deg;C [34].</li>' +
                                '</ul>' +
                            '</li>' +
                            '<li>*Catatan:* Pengisian freezer disarankan 80-90% kapasitas agar sirkulasi udara dingin optimal [35]. Undang-undang menetapkan freezer harus berada pada suhu &le; -15&deg;C dan lemari es &le; 10&deg;C [35].</li>' +
                            '<li><strong>Label Tanggal:</strong> <em>Use by Date</em> (Shouhi kigen - batas aman) dan <em>Best Before Date</em> (Shoumi kigen - kualitas terbaik) [35].</li>' +
                            '<li><strong>Pencairan Daging/Ikan Beku:</strong> Lakukan dalam wadah untuk mencegah cairan (drip/tetesan) mencemari bahan baku lain [36].</li>' +
                        '</ul>' +
                        '<h3>8. Manajemen Keamanan dengan HACCP</h3>' +
                        '<p>HACCP adalah analisis bahaya dan pengendalian titik kritis untuk menjamin keamanan pangan [10, 42]. Terdiri dari <strong>7 Prinsip HACCP</strong> [42, 43]:</p>' +
                        '<ol>' +
                            '<li>Prinsip 1: Analisis faktor bahaya [42].</li>' +
                            '<li>Prinsip 2: Menetapkan titik kendali kritis (CCP) [43].</li>' +
                            '<li>Prinsip 3: Menetapkan standar manajemen [43].</li>' +
                            '<li>Prinsip 4: Mengatur metode pemantauan [43].</li>' +
                            '<li>Prinsip 5: Menetapkan tindakan perbaikan [43].</li>' +
                            '<li>Prinsip 6: Mengatur metode verifikasi [43].</li>' +
                            '<li>Prinsip 7: Pencatatan [43].</li>' +
                        '</ol>' +
                        '<p><strong>5 CCP Umum:</strong> 1) Sterilisasi panas, 2) Pendinginan cepat setelah sterilisasi, 3) Sterilisasi kimia, 4) Detektor logam (benda uji/test piece wajib digunakan), 5) Detektor benda asing sinar-X (batu, kaca) [44, 45].</p>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata Jepang</th>' +
                                    '<th>Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>危害要因</strong></td>' +
                                    '<td>Kigai Youin</td>' +
                                    '<td>Faktor bahaya [11]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>アレルゲン</strong></td>' +
                                    '<td>Arerugen</td>' +
                                    '<td>Alergen (Zat penyebab alergi) [13]</td>' +
                                	'</tr>' +
                                '<tr>' +
                                    '<td><strong>交差汚染</strong></td>' +
                                    '<td>Kousa Osen</td>' +
                                    '<td>Kontaminasi silang [21]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>ゾーニング</strong></td>' +
                                    '<td>Zo-ningu</td>' +
                                    '<td>Zonasi (Pembagian area) [21]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>重要管理点</strong></td>' +
                                    '<td>Jyuuyou Kanri Ten</td>' +
                                    '<td>Titik Kendali Kritis (CCP) [10]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>先入れ先出し</strong></td>' +
                                    '<td>Sakiire Sakidashi</td>' +
                                    '<td>Masuk pertama, keluar pertama (FIFO) [36]</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h3>⭐ Poin Penting untuk Ujian</h3>' +
                        '<ul>' +
                            '<li><strong>8 Alergen Wajib Label:</strong> Udang, kepiting, gandum, soba, telur, susu, kacang tanah, dan *kenari* (kenari wajib diberi label sejak 9 Maret 2023) [14].</li>' +
                            '<li><strong>Histamin:</strong> Diproduksi oleh ikan daging merah (tuna, makarel, sarden) jika penyimpanannya buruk [14]. Menyebabkan gejala mirip alergi [14].</li>' +
                            '<li><strong>Pencatatan HACCP:</strong> Harus segera dicatat saat pengukuran, dilarang menunda, dilarang menebak/mengubah catatan sendiri [45].</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "pm-3",
                    title: "Bab 3: Keselamatan Kerja (Roudou Anzen)",
                    description: "Pencegahan kecelakaan kerja di pabrik makanan, perlengkapan APD lengkap, penanganan kondisi darurat, analisis kecelakaan umum, serta metode KYT dan Hiyari-hatto.",
                    content: '<div class="materi-body">' +
                        '<h3>1. Kecelakaan Kerja yang Sering Terjadi</h3>' +
                        '<p>Di industri manufaktur makanan, kecelakaan bagi pekerja tidak terampil (&lt; 3 tahun pengalaman) menyumbang setengah dari seluruh total kecelakaan kerja [47]. Tiga jenis kecelakaan utama menyumbang sekitar <strong>60%</strong> dari total kecelakaan [47]:</p>' +
                        '<ol>' +
                            '<li><strong>Terpeleset/Tersandung (転倒 - Tentou):</strong> Paling banyak terjadi (31.3%) karena lantai licin, basah, berminyak, atau barang di koridor [47, 48].</li>' +
                            '<li><strong>Terjepit/Terjerat (はさまれ・巻き込まれ - Hasamare/Makikomare):</strong> Terjadi pada mesin berputar atau konveyor (19.2%) [47, 48].</li>' +
                            '<li><strong>Terpotong/Teriris (切れ・こすれ - Kire/Kosure):</strong> Akibat penggunaan pisau atau alat pemotong (10.8%) [47, 48].</li>' +
                        '</ol>' +
                        '<p>Kecelakaan lain: Jatuh/menggelinding (8.4%), luka bakar, sakit pinggang, sengatan panas (*heatstroke*), dan benturan forklift [47-49].</p>' +
                        '<h3>2. Alat Pelindung Diri (Anzen Hogogu)</h3>' +
                        '<ul>' +
                            '<li><strong>Helm:</strong> Mencegah cedera kepala saat bekerja di ketinggian (&ge; 2 meter) atau area berisiko kejatuhan benda [51].</li>' +
                            '<li><strong>Kacamata Pelindung:</strong> Melindungi mata saat mencuci dengan tekanan tinggi atau saat menangani deterjen/bahan kimia [51].</li>' +
                            '<li><strong>Sarung Tangan Mitten & Celemek Tahan Panas:</strong> Dipakai saat menyentuh benda panas seperti oven [51].</li>' +
                            '<li><strong>Sarung Tangan Mexel & Besi:</strong> Sarung tangan stainless steel tahan luka potong untuk memotong daging atau sayuran keras [51].</li>' +
                            '<li><strong>Sepatu Keselamatan (Anzen-gutsu):</strong> Memiliki pelat baja untuk melindungi jari kaki dari benturan benda berat [51].</li>' +
                            '<li><strong>Sepatu Bot Penutup:</strong> Sol anti licin dan tahan minyak, memiliki penutup di bagian atas agar air tidak masuk [51].</li>' +
                        '</ul>' +
                        '<h3>3. Aturan Dasar & Keamanan Mesin</h3>' +
                        '<ul>' +
                            '<li><strong>Aturan Jalan:</strong> Jangan berlari, gunakan rute khusus, lakukan kontak mata dengan forklift, jangan berjalan di bawah konveyor [52].</li>' +
                            '<li><strong>Tunjuk Sebut (指差呼称 - Shisa Koshou):</strong> Menunjuk objek dan berteriak "Suhu Oke!" atau "Daya Mati!" sebelum mulai bekerja guna memastikan kondisi aman [52, 53].</li>' +
                            '<li><strong>Keamanan Mesin:</strong> Lakukan inspeksi pra-operasional (suara/getaran tidak biasa, bilah rusak, baut hilang) [53]. <strong>Dilarang keras menyentuh mesin yang hidup/tersumbat</strong> sebelum mematikan tombol daya. Mesin bisa berputar tiba-tiba saat sumbatan ditarik [54]. Gunakan tombol stop darurat (Kinkyuu Teishi Botan) segera jika terjadi kelainan [54].</li>' +
                            '<li><strong>Sistem Pengaman:</strong> <em>Fail-safe</em> (menghentikan mesin otomatis bila pintu dibuka/ada kerusakan) [55] dan <em>Foolproof</em> (mekanisme pengaman fisik seperti penutup rantai konveyor) [55].</li>' +
                            '<li><strong>Deterjen:</strong> Mencampur deterjen berbahan dasar klorin dengan deterjen asam dapat menghasilkan <strong>gas klorin beracun</strong> (Sangat Bahaya!) [56]. Jangan letakkan alkohol dekat oven/alat penggorengan [56].</li>' +
                        '</ul>' +
                        '<h3>4. Penanganan Situasi Darurat</h3>' +
                        '<ul>' +
                            '<li><strong>Situasi Abnormal:</strong> Periksa apa yang terjadi, beritahu penanggung jawab dengan suara lantang, matikan mesin jika perlu [56].</li>' +
                            '<li><strong>Kecelakaan Kerja:</strong> Jika menemukan orang terluka, <strong>jangan buru-buru mendekat</strong> untuk menghindari kecelakaan sekunder (*niji saigai*), lapor penanggung jawab dengan segera [56].</li>' +
                        '</ul>' +
                        '<h3>5. Prediksi Bahaya (KYT dan Hiyari-hatto)</h3>' +
                        '<ul>' +
                            '<li><strong>Hiyari-hatto (Kejadian Nyaris Celaka):</strong> Melaporkan kejadian di mana Anda "hampir" terluka [58]. Berdasarkan <strong>Piramida Heinrich</strong>, perbandingannya adalah 1 Kecelakaan Besar : 29 Kecelakaan Ringan : 300 Kejadian Nyaris Celaka [58].</li>' +
                            '<li><strong>KYT (Kiken Yochi Training):</strong> Pelatihan memprediksi bahaya dari foto atau ilustrasi sebelum bekerja agar pekerja selalu waspada [59].</li>' +
                        '</ul>' +
                        '<h3>6. Contoh Kasus & Solusi</h3>' +
                        '<ul>' +
                            '<li><strong>Terpeleset:</strong> Terpeleset saat membawa nampan di lantai basah [60]. <em>Solusi:</em> Selalu bersihkan air di lantai secara menyeluruh [60].</li>' +
                            '<li><strong>Tersandung:</strong> Tersandung kotak kosong di lorong karena pandangan tertutup boks roti yang bertumpuk tinggi [61]. <em>Solusi:</em> Jangan tinggalkan barang di lorong, bawa boks roti secukupnya agar pandangan tidak terhalang [61].</li>' +
                            '<li><strong>Terjepit:</strong> Membersihkan sabuk konveyor yang sedang bergerak [62]. <em>Solusi:</em> Tekan tombol stop dan pastikan mesin mati total sebelum dibersihkan [62].</li>' +
                            '<li><strong>Terpotong:</strong> Mengiris roti dengan menekan tangan kosong langsung ke alat pengiris [63]. <em>Solusi:</em> Selalu gunakan papan dorong untuk mendorong roti [63].</li>' +
                            '<li><strong>Sakit Pinggang (Youtsuu):</strong> Mengangkat panci berat dengan membungkukkan punggung [64, 65]. <em>Solusi:</em> Dekatkan badan ke beban, tekuk lutut, turunkan pinggang, berdiri perlahan menggunakan kekuatan otot paha [65]. Gunakan troli bila memungkinkan [65].</li>' +
                            '<li><strong>Sengatan Panas (Necchuu shou):</strong> Bekerja di area panas/lembap tanpa istirahat & hidrasi [65]. <em>Solusi:</em> Istirahat berkala, minum air & oralit, pakai baju menyerap keringat [65, 66]. Jika terkena sengatan panas: lapor supervisor, pindah ke tempat dingin, istirahat, longgarkan pakaian, dinginkan leher/ketiak/selangkangan, minum air garam/sports drink [66].</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata Jepang</th>' +
                                    '<th>Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>労働災害</strong></td>' +
                                    '<td>Roudou Saigai</td>' +
                                    '<td>Kecelakaan kerja [77]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>安全靴</strong></td>' +
                                    '<td>Anzen-gutsu</td>' +
                                    '<td>Sepatu keselamatan [70]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>指差呼称</strong></td>' +
                                    '<td>Shisa Koshou</td>' +
                                    '<td>Tunjuk sebut [73]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>ヒヤリ・ハット</strong></td>' +
                                    '<td>Hiyari-hatto</td>' +
                                    '<td>Kejadian nyaris celaka [76]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>危険予知訓練</strong></td>' +
                                    '<td>Kiken Yochi Kunren</td>' +
                                    '<td>Latihan Prediksi Bahaya (KYT) [71]</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>緊急停止ボタン</strong></td>' +
                                    '<td>Kinkyuu Teishi Botan</td>' +
                                    '<td>Tombol stop darurat [71]</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h3>⭐ Poin Penting untuk Ujian</h3>' +
                        '<ul>' +
                            '<li><strong>Piramida Heinrich:</strong> Berdasarkan rasio 1 kecelakaan besar diawali oleh 29 kecelakaan ringan dan 300 kejadian nyaris celaka [58].</li>' +
                            '<li><strong>Kecelakaan Sekunder:</strong> Bahaya susulan saat menolong korban di tempat kejadian secara sembarangan [56].</li>' +
                            '<li><strong>Rambu Keselamatan Umum:</strong> Hafalkan bentuk rambu Larangan Masuk (merah/disilang) [67], Waspada Terpeleset (kuning/orang tergelincir) [68], Bahaya Sengatan Listrik (kuning/petir) [68], dan Pintu Darurat (hijau/orang berlari) [69].</li>' +
                        '</ul>' +
                    '</div>'
                }
            ]
        },
        kaigo: {
            title: "Care Worker (Kaigo)",
            icon: "🏥",
            chapters: [
                {
                    id: "kaigo-1",
                    title: "Bab 1: Martabat dan Kemandirian Manusia",
                    description: "Filosofi perawatan lansia di Jepang, kualitas hidup (QOL), dan normalisasi.",
                    content: '<div class="materi-body">' +
                        '<h3>Perawatan yang Mendukung Martabat dan Kemandirian</h3>' +
                        '<p>Perawatan lansia bukan hanya sekadar membantu aktivitas fisik, tetapi menjaga agar pengguna tetap memiliki harga diri. Staf perawat lansia adalah tenaga profesional yang mendukung orang dengan keterbatasan agar tetap bisa menjalani hidup sesuai keinginan mereka.</p>' +
                        '<h4>1. Konsep Utama:</h4>' +
                        '<ul>' +
                            '<li><strong>Martabat Manusia (尊厳 - Songen):</strong> Menghormati setiap pengguna sebagai individu yang berharga dan melindungi hak asasi mereka.</li>' +
                            '<li><strong>Pengguna sebagai Pelaku Utama:</strong> Dasar perawatan adalah menghormati cara hidup dan pola pikir pengguna, bukan memaksakan nilai-nilai staf perawat.</li>' +
                            '<li><strong>QOL (Quality of Life):</strong> Kualitas hidup yang mencakup kepuasan spiritual, kebahagiaan, dan alasan hidup.</li>' +
                            '<li><strong>Normalisasi (ノーマライゼーション - Noomaraizeeshon):</strong> Prinsip di mana penyandang disabilitas dapat hidup normal di tengah masyarakat tanpa prasangka, sama seperti orang lain.</li>' +
                        '</ul>' +
                        '<h4>2. Dukungan Kemandirian (自立支援 - Jiritsu Shien):</h4>' +
                        '<p>Kemandirian berarti pengguna memilih sendiri cara hidup mereka dan membuat keputusan sendiri (kemandirian mental), serta melakukan apa yang mereka bisa (kemandirian fisik). Staf membantu meningkatkan apa yang bisa dilakukan pengguna dengan kekuatan mereka sendiri.</p>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>介護 (Kaigo)</strong></td>' +
                                    '<td>Perawatan lansia</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>尊厳 (Songen)</strong></td>' +
                                    '<td>Martabat</td>' +
                                	'</tr>' +
                                '<tr>' +
                                    '<td><strong>利用者 (Riyousha)</strong></td>' +
                                    '<td>Pengguna (layanan)</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>自立支援 (Jiritsu shien)</strong></td>' +
                                    '<td>Dukungan kemandirian</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>生活 (Seikatsu)</strong></td>' +
                                    '<td>Kehidupan / Keseharian</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>Contoh Situasi</h4>' +
                        '<p>Saat membantu pengguna memilih pakaian, staf perawat tidak langsung mengambilkan baju. Staf bertanya, "Hari ini Anda ingin memakai baju yang mana?" untuk mendukung kemandirian mental dalam pengambilan keputusan.</p>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Martabat manusia</strong> adalah konsep dasar dalam memberikan dukungan.</li>' +
                            '<li><strong>QOL</strong> berkaitan dengan kekayaan spiritual dan rasa puas terhadap hidup.</li>' +
                            '<li><strong>Kemandirian</strong> dalam kaigo mencakup aspek fisik dan mental (memilih dan memutuskan sendiri).</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-2",
                    title: "Bab 2: Peran Staf Perawat Lansia dan Etika Profesi",
                    description: "Tanggung jawab profesi, privasi, larangan pembatasan fisik, dan pencegahan kekerasan.",
                    content: '<div class="materi-body">' +
                        '<h3>Etika Profesi dan Kerja Sama Tim</h3>' +
                        '<h4>1. Privasi dan Kerahasiaan (守秘義務 - Shuhi Gimu):</h4>' +
                        '<p>Staf wajib menjaga informasi pribadi pengguna (alamat, riwayat penyakit) dan tidak boleh menyebarkannya ke internet/SNS tanpa izin. Saat membantu mandi atau buang air, privasi pengguna harus sangat diperhatikan agar mereka tidak merasa malu.</p>' +
                        '<h4>2. Larangan Pembatasan Fisik (身体拘束の禁止 - Shintai Kousoku no Kinshi):</h4>' +
                        '<p>Tindakan yang merampas kebebasan gerak pengguna dilarang karena dapat menurunkan kemampuan fisik dan memperburuk demensia. Contoh: mengikat tangan/kaki, memagari tempat tidur agar tidak bisa turun, atau mengunci kamar.</p>' +
                        '<h4>3. Pencegahan Kekerasan (虐待 - Gyakutai):</h4>' +
                        '<p>Ada 5 jenis kekerasan yang harus dihindari:</p>' +
                        '<ol>' +
                            '<li><strong>Fisik:</strong> Memukul atau melukai tubuh.</li>' +
                            '<li><strong>Psikis:</strong> Ucapan yang menyakiti atau mengancam.</li>' +
                            '<li><strong>Pengabaian (Neglect):</strong> Tidak memberi makan atau perawatan.</li>' +
                            '<li><strong>Ekonomi:</strong> Mengambil harta pengguna secara semena-mena.</li>' +
                            '<li><strong>Seksual:</strong> Tindakan tidak senonoh.</li>' +
                        '</ol>' +
                        '<h4>4. Pendekatan Tim (チームケア - Chiimu Kea):</h4>' +
                        '<p>Perawatan dilakukan bersama profesi lain:</p>' +
                        '<ul>' +
                            '<li><strong>Dokter/Perawat:</strong> Tindakan medis dan diagnosis.</li>' +
                            '<li><strong>Terapis Fisik (PT):</strong> Melatih gerak seperti berjalan.</li>' +
                            '<li><strong>Terapis Okupasi (OT):</strong> Melatih aktivitas keseharian.</li>' +
                            '<li><strong>Terapis Wicara (ST):</strong> Melatih bicara dan menelan.</li>' +
                            '<li><strong>Manajer Perawatan (Care Manager):</strong> Membuat rencana perawatan.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>専門職 (Senmonshoku)</strong></td>' +
                                    '<td>Tenaga profesional</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>身体拘束 (Shintai kousoku)</strong></td>' +
                                    '<td>Pembatasan fisik</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>虐待 (Gyakutai)</strong></td>' +
                                    '<td>Kekerasan / Penyiksaan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>守秘義務 (Shuhi gimu)</strong></td>' +
                                    '<td>Kewajiban menjaga kerahasiaan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>介護計画 (Kaigo keikaku)</strong></td>' +
                                    '<td>Rencana perawatan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Pembatasan fisik</strong> berdampak buruk pada mental dan fisik pengguna.</li>' +
                            '<li><strong>Staf perawat</strong> secara umum tidak diperbolehkan melakukan tindakan medis.</li>' +
                            '<li><strong>Alur Proses Perawatan:</strong> (1) Penilaian/Assessment &rarr; (2) Penyusunan Rencana &rarr; (3) Pelaksanaan &rarr; (4) Evaluasi.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-3",
                    title: "Bab 3: Menjamin Keselamatan dan Manajemen Risiko",
                    description: "Pencegahan infeksi, mekanika tubuh untuk cegah sakit pinggang, dan manajemen risiko.",
                    content: '<div class="materi-body">' +
                        '<h3>Keselamatan dan Pencegahan Infeksi</h3>' +
                        '<h4>1. Observasi (観察 - Kansatsu):</h4>' +
                        '<p>Penting untuk menyadari perubahan kondisi pengguna melalui interaksi langsung atau pengukuran suhu/tekanan darah.</p>' +
                        '<h4>2. Manajemen Risiko (リスクマネジメント - Risuku Manejimento):</h4>' +
                        '<p>Memprediksi bahaya sebelum terjadi kecelakaan. Contoh: memastikan rem kursi roda sudah aktif sebelum memindahkan pengguna.</p>' +
                        '<h4>3. Penyakit Menular dan Kewaspadaan Standar (Standard Precautions):</h4>' +
                        '<p>Anggap semua darah, cairan tubuh, dan ekskreta berisiko infeksi.</p>' +
                        '<ul>' +
                            '<li><strong>3 Elemen Infeksi:</strong> Sumber infeksi, jalur infeksi, dan inang.</li>' +
                            '<li><strong>Jalur Infeksi:</strong> Kontak, droplet (percikan), dan udara.</li>' +
                            '<li><strong>Cuci Tangan:</strong> Gunakan sabun cair dan air mengalir. Bagian yang sering lupa dicuci: ujung jari, sela jari, dan ibu jari.</li>' +
                        '</ul>' +
                        '<h4>4. Mekanika Tubuh (ボディメカニクス - Bodimekanikusu):</h4>' +
                        '<p>Prinsip untuk bergerak dengan sedikit tenaga dan mencegah sakit pinggang:</p>' +
                        '<ul>' +
                            '<li>Perlebar landasan penopang (buka kaki).</li>' +
                            '<li>Rendahkan pusat berat badan.</li>' +
                            '<li>Dekatkan pusat berat tubuh dengan pengguna.</li>' +
                            '<li>Gunakan grup otot besar (paha/bokong) bukannya otot punggung.</li>' +
                            '<li>Tarik pengguna (memperkecil gesekan) bukannya didorong.</li>' +
                            '<li>Jangan memuntir tubuh, arahkan kaki ke arah tujuan.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>安全 (Anzen)</strong></td>' +
                                    '<td>Keselamatan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>感染症 (Kansenshou)</strong></td>' +
                                    '<td>Penyakit menular</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>ボディメカニクス (Bodimekanikusu)</strong></td>' +
                                    '<td>Mekanika tubuh</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>手洗い (Tearai)</strong></td>' +
                                    '<td>Cuci tangan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>記録 (Kiroku)</strong></td>' +
                                    '<td>Catatan / Rekaman</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Prinsip pencegahan infeksi:</strong> Jangan membawa masuk, jangan membawa keluar, jangan menyebarkan.</li>' +
                            '<li><strong>Mekanika tubuh:</strong> Memperlebar landasan penopang akan membuat posisi lebih stabil.</li>' +
                            '<li><strong>Gunakan prinsip tuas</strong> untuk mengubah tenaga kecil menjadi besar saat memindahkan pengguna.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-4",
                    title: "Bab 4: Pemahaman atas Mekanisme Mental dan Tubuh",
                    description: "Hierarki Maslow, jenis memori, tanda vital, organ tubuh, dan siklus tidur.",
                    content: '<div class="materi-body">' +
                        '<h3>Mekanisme Mental dan Fisik</h3>' +
                        '<h4>1. Mental dan Kebutuhan:</h4>' +
                        '<ul>' +
                            '<li><strong>Hierarki Maslow:</strong> Kebutuhan manusia ada 5 tingkat, mulai dari fisiologis (makan/tidur), rasa aman, kasih sayang, penghargaan, hingga aktualisasi diri.</li>' +
                            '<li><strong>Memori:</strong> Terdiri dari memori jangka pendek (sementara) dan jangka panjang (episodik, semantik, prosedur/tubuh).</li>' +
                        '</ul>' +
                        '<h4>2. Tanda-Tanda Vital (バイタルサイン - Baitaru Sain):</h4>' +
                        '<p>Indikator kesehatan seseorang meliputi:</p>' +
                        '<ul>' +
                            '<li><strong>Suhu Tubuh:</strong> Normalnya sekitar 36-37&deg;C. Diukur di ketiak.</li>' +
                            '<li><strong>Pernapasan:</strong> Memasukkan oksigen dan mengeluarkan CO2.</li>' +
                            '<li><strong>Denyut Nadi:</strong> Diukur di arteri radialis (pergelangan tangan).</li>' +
                            '<li><strong>Tekanan Darah:</strong> Kekuatan pompa jantung. Fase sistolik (tinggi) dan diastolik (rendah).</li>' +
                        '</ul>' +
                        '<h4>3. Struktur dan Organ Tubuh:</h4>' +
                        '<ul>' +
                            '<li><strong>Sistem Rangka:</strong> Tulang belakang berbentuk S untuk menopang tubuh.</li>' +
                            '<li><strong>Sistem Pencernaan:</strong> Makanan masuk dari esofagus &rarr; lambung (gerak peristaltik) &rarr; usus halus (serap nutrisi) &rarr; usus besar (serap air) &rarr; rektum &rarr; anus.</li>' +
                            '<li><strong>Sistem Kekebalan:</strong> Dapat meningkat dengan olahraga, makan seimbang, dan sering tertawa.</li>' +
                        '</ul>' +
                        '<h4>4. Istirahat dan Tidur:</h4>' +
                        '<ul>' +
                            '<li><strong>Tidur Non-REM:</strong> Tidur nyenyak, otak sedang istirahat.</li>' +
                            '<li><strong>Tidur REM:</strong> Tidur ringan, otak aktif, sering bermimpi.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>記憶 (Kioku)</strong></td>' +
                                    '<td>Memori / Ingatan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>欲求 (Yokkyuu)</strong></td>' +
                                    '<td>Kebutuhan / Keinginan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>体温 (Taion)</strong></td>' +
                                    '<td>Suhu tubuh</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>血圧 (Ketsuatsu)</strong></td>' +
                                    '<td>Tekanan darah</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>脈拍 (Myakuhaku)</strong></td>' +
                                    '<td>Denyut nadi</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Homeostasis:</strong> Mekanisme tubuh untuk menjaga kondisi tetap konstan meski lingkungan berubah (misal: berkeringat saat panas).</li>' +
                            '<li><strong>Memori Prosedural:</strong> Memori yang diingat oleh tubuh (seperti cara naik sepeda).</li>' +
                            '<li><strong>Ritme Sirkadian:</strong> Jam biologis manusia yang mengatur ritme harian (tidur-bangun).</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-5",
                    title: "Bab 5: Pemahaman atas Orang yang Membutuhkan Perawatan",
                    description: "Karakteristik penuaan, osteoporosis, dehidrasi, disabilitas (ICF), dan tipe demensia.",
                    content: '<div class="materi-body">' +
                        '<h3>Penuaan dan Penyakit Umum</h3>' +
                        '<h4>1. Karakteristik Penuaan (加齢 - Karei):</h4>' +
                        '<p>Penuaan terjadi pada semua orang, namun berbeda setiap individu. Lansia menjadi lebih mudah sakit, gejalanya sulit terlihat (atipikal), dan sering menderita banyak penyakit sekaligus.</p>' +
                        '<h4>2. Penyakit yang Sering Ditemukan:</h4>' +
                        '<ul>' +
                            '<li><strong>Dehidrasi:</strong> Kurang asupan cairan. Kulit jadi kering, kesadaran menurun.</li>' +
                            '<li><strong>Konstipasi:</strong> Sembelit. Dibantu dengan pijatan searah jarum jam pada perut.</li>' +
                            '<li><strong>Osteoporosis:</strong> Tulang rapuh. Sering terjadi pada wanita karena penurunan hormon. Bagian yang sering patah: leher femur, pergelangan tangan, tulang punggung.</li>' +
                            '<li><strong>Penyakit Serebrovaskular:</strong> Penyakit pembuluh darah otak (infark/penyumbatan dan perdarahan).</li>' +
                            '<li><strong>Diabetes:</strong> Gula darah tinggi. Komplikasinya: gangguan mata (retinopati), gagal ginjal, dan gangguan saraf.</li>' +
                        '</ul>' +
                        '<h3>Disabilitas dan Demensia</h3>' +
                        '<h4>1. Disabilitas (障害 - Shougain):</h4>' +
                        '<p>Menggunakan konsep <strong>ICF</strong> untuk melihat disabilitas secara positif dengan mempertimbangkan faktor lingkungan dan individu, bukan hanya penyakitnya.</p>' +
                        '<h4>2. Demensia (認知症 - Ninchishou):</h4>' +
                        '<p>Penurunan fungsi kognitif otak yang menghambat aktivitas sosial.</p>' +
                        '<ul>' +
                            '<li><strong>Gejala Inti:</strong> Gangguan memori, disorientasi (lupa waktu/tempat), disfungsi eksekutif (tidak tahu prosedur memasak).</li>' +
                            '<li><strong>BPSD (Gejala Perilaku):</strong> Halusinasi, delusi, berkeliaran, dan perilaku agresif karena rasa cemas.</li>' +
                            '<li><strong>Jenis Utama:</strong> Alzheimer (perkembangan lambat), Vaskular (akibat stroke, ada hal yang bisa dan tidak bisa dilakukan/demensia bercak), Badan Lewy (halusinasi visual, jalan langkah kecil).</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>認知症 (Ninchishou)</strong></td>' +
                                    '<td>Demensia</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>脱水 (Dassui)</strong></td>' +
                                    '<td>Dehidrasi</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>便秘 (Benpi)</strong></td>' +
                                    '<td>Konstipasi / Sembelit</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>骨粗鬆症 (Kotsusoshoushou)</strong></td>' +
                                    '<td>Osteoporosis</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>幻視 (Genshi)</strong></td>' +
                                    '<td>Halusinasi visual</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Perbedaan Lupa:</strong> Lupa penuaan (lupa sebagian, sadar kalau lupa). Lupa demensia (lupa seluruh kejadian, tidak sadar kalau lupa).</li>' +
                            '<li><strong>Pneumonia Aspirasi:</strong> Masuknya makanan/cairan ke trakea (paru-paru), sering terjadi pada lansia. Perlu perawatan rongga mulut dan pengaturan posisi makan.</li>' +
                            '<li><strong>ICF:</strong> Memandang manusia dari sisi kemampuan (aktivitas dan partisipasi) serta lingkungan.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-6",
                    title: "Bab 6: Dasar Komunikasi",
                    description: "Bentuk komunikasi verbal/non-verbal, serta tiga sikap dasar caregiver.",
                    content: '<div class="materi-body">' +
                        '<h3>Bentuk-Bentuk Komunikasi</h3>' +
                        '<p>Komunikasi dibagi menjadi dua metode utama untuk menyampaikan informasi:</p>' +
                        '<ol>' +
                            '<li><strong>Komunikasi Verbal (言語コミュニケーション - Gengo Komyunikeeshon):</strong> Komunikasi yang menggunakan bahasa, baik melalui ucapan (artikulasi), tulisan, maupun bahasa isyarat.</li>' +
                            '<li><strong>Komunikasi Non-Verbal (非言語コミュニケーション - Higengo Komyunikeeshon):</strong> Komunikasi menggunakan sarana selain bahasa, seperti ekspresi wajah, gerakan tubuh, dan gerak-gerik tangan.</li>' +
                        '</ol>' +
                        '<h3>Sikap Dasar dalam Berkomunikasi</h3>' +
                        '<p>Untuk membangun hubungan yang baik dengan pengguna, staf perawat harus memiliki tiga sikap dasar:</p>' +
                        '<ul>' +
                            '<li><strong>Menyimak (傾聴 - Keichou):</strong> Mendengarkan pembicaraan dengan penuh perhatian, akurat, dan antusias.</li>' +
                            '<li><strong>Berempati (共感 - Kyoukan):</strong> Merasakan apa yang dirasakan pengguna dengan menempatkan diri pada posisi mereka.</li>' +
                            '<li><strong>Menerima (受容 - Juyou):</strong> Menerima perasaan dan pendapat pengguna apa adanya tanpa menghakimi.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>言語 (Gengo)</strong></td>' +
                                    '<td>Bahasa / Verbal</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>非言語 (Higengo)</strong></td>' +
                                    '<td>Non-verbal</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>傾聴 (Keichou)</strong></td>' +
                                    '<td>Menyimak / Mendengarkan dengan saksama</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>共感 (Kyoukan)</strong></td>' +
                                    '<td>Empati</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>受容 (Juyou)</strong></td>' +
                                    '<td>Penerimaan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li>Komunikasi bertujuan untuk membangun <strong>hubungan kepercayaan (信頼関係 - Shinrai Kankei)</strong>.</li>' +
                            '<li><strong>Komunikasi non-verbal</strong> sering kali menyampaikan perasaan lebih kuat daripada kata-kata.</li>' +
                            '<li>Staf harus menghormati <strong>nilai-nilai (価値観 - Kachikan)</strong> yang dianut pengguna berdasarkan latar belakang kehidupan mereka.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-7",
                    title: "Bab 7: Komunikasi dengan Pengguna",
                    description: "Pertanyaan terbuka/tertutup, komunikasi non-verbal yang baik, serta pendekatan berdasarkan disabilitas.",
                    content: '<div class="materi-body">' +
                        '<h3>Teknik Berkomunikasi secara Aktif</h3>' +
                        '<h4>1. Teknik Bertanya:</h4>' +
                        '<ul>' +
                            '<li><strong>Pertanyaan Tertutup (Closed Questions):</strong> Pertanyaan yang dijawab dengan "Ya/Tidak" atau pilihan "A/B". Berguna untuk pengguna yang sulit bicara, namun jika berlebihan bisa membuat komunikasi searah.</li>' +
                            '<li><strong>Pertanyaan Terbuka (Open Questions):</strong> Pertanyaan yang membiarkan pengguna menjawab dengan bebas (contoh: "Bagaimana perasaan Anda?"). Memberikan informasi lebih banyak, namun jangan sampai membuat pengguna merasa tertekan.</li>' +
                        '</ul>' +
                        '<h4>2. Teknik Pengulangan (Refleksi):</h4>' +
                        '<p>Mengulangi kata-kata pengguna untuk menunjukkan bahwa staf benar-benar mendengarkan dan memahami pembicaraan mereka.</p>' +
                        '<h4>3. Komunikasi Non-Verbal yang Baik:</h4>' +
                        '<ul>' +
                            '<li><strong>Kontak Mata:</strong> Menatap mata pengguna dengan posisi sejajar.</li>' +
                            '<li><strong>Postur:</strong> Menghadap lawan bicara, tidak menyilangkan tangan atau kaki, dan tidak melihat pengguna dari posisi atas (intimidasi).</li>' +
                            '<li><strong>Jarak dan Sentuhan:</strong> Menjaga jarak yang nyaman (di Jepang, jarak tetap dijaga meski sudah akrab) dan memberikan sentuhan lembut pada tangan jika diperlukan.</li>' +
                        '</ul>' +
                        '<h3>Komunikasi Berdasarkan Disabilitas</h3>' +
                        '<ol>' +
                            '<li><strong>Gangguan Penglihatan:</strong> Panggil nama sebelum menyentuh, jelaskan arah dengan <strong>metode posisi jam (Kurokku mazu)</strong>, dan gunakan informasi suara atau rabaan (Braille).</li>' +
                            '<li><strong>Gangguan Pendengaran:</strong> Berbicara dari depan agar gerakan mulut terlihat (oralism), bicara perlahan/jelas, gunakan tulisan, bahasa isyarat, atau alat bantu dengar.</li>' +
                            '<li><strong>Afasia (Gangguan Bicara):</strong> Gunakan kalimat pendek, gambar/foto, dan pertanyaan tertutup yang cukup dijawab dengan "Ya/Tidak".</li>' +
                            '<li><strong>Demensia:</strong> Tetap menerima dan berempati meskipun pembicaraan pengguna tidak sesuai kenyataan, jangan menyangkal mereka.</li>' +
                        '</ol>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>視覚障害 (Shikaku shougai)</strong></td>' +
                                    '<td>Gangguan penglihatan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>聴覚障害 (Choukaku shougai)</strong></td>' +
                                    '<td>Gangguan pendengaran</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>失語症 (Shitsugoshou)</strong></td>' +
                                    '<td>Afasia (gangguan bahasa)</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>復唱 (Fukushou)</strong></td>' +
                                    '<td>Mengulang kembali (pengulangan)</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>点字 (Tenji)</strong></td>' +
                                    '<td>Huruf Braille</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>Contoh Situasi</h4>' +
                        '<p>Saat menyajikan makanan kepada pengguna tunanetra, staf berkata: "Lauk ikan ada di arah jam 3, dan nasi ada di arah jam 9".</p>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Informed Consent:</strong> Memberikan pilihan, menjelaskan poin baik/buruk, dan membiarkan pengguna memutuskan sendiri.</li>' +
                            '<li>Jangan pernah <strong>menyilangkan tangan</strong> saat mendengarkan karena memberikan kesan buruk.</li>' +
                            '<li>Bagi pengidap demensia, kenyamanan mental lebih penting daripada mengoreksi kesalahan informasi mereka.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-8",
                    title: "Bab 8: Komunikasi Tim",
                    description: "Pencatatan asuhan, pembedaan fakta subjektif & objektif, serta komunikasi Hou-Ren-So.",
                    content: '<div class="materi-body">' +
                        '<h3>Berbagi Informasi melalui Catatan</h3>' +
                        '<p>Catatan perawatan (seperti rencana perawatan atau buku serah-terima) berfungsi untuk menjamin kualitas layanan dan kesinambungan perawatan tim.</p>' +
                        '<h4>Prinsip Penulisan Catatan:</h4>' +
                        '<ol>' +
                            '<li><strong>Segera:</strong> Tulis pada hari yang sama agar tidak lupa.</li>' +
                            '<li><strong>Akurat:</strong> Catat tanggal dan waktu dengan jelas.</li>' +
                            '<li><strong>Fakta:</strong> Bedakan antara <strong>Fakta Subjektif</strong> (keluhan/ucapan pengguna) dan <strong>Fakta Objektif</strong> (hasil pengamatan staf, angka suhu/tekanan darah).</li>' +
                            '<li><strong>6W1H:</strong> Kapan, Di mana, Siapa, Apa, Mengapa, Bagaimana.</li>' +
                        '</ol>' +
                        '<h3>Laporan, Informasi, dan Konsultasi (Hou-Ren-So)</h3>' +
                        '<ul>' +
                            '<li><strong>Laporan (Houkoku):</strong> Segera melapor jika terjadi keadaan darurat atau kecelakaan.</li>' +
                            '<li><strong>Konsultasi (Soudan):</strong> Jangan menilai sendiri jika bingung; mintalah saran dari senior atau spesialis.</li>' +
                            '<li><strong>Etika Informasi:</strong> Dilarang membicarakan pengguna di luar tempat kerja atau mengunggah foto/informasi ke media sosial karena melanggar <strong>kerahasiaan pribadi</strong>.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>記録 (Kiroku)</strong></td>' +
                                    '<td>Catatan / Rekaman</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>報告 (Houkoku)</strong></td>' +
                                    '<td>Laporan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>相談 (Soudan)</strong></td>' +
                                    '<td>Konsultasi</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>秘密保持 (Himitsu hoji)</strong></td>' +
                                    '<td>Menjaga kerahasiaan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>主観的 (Shukanteki)</strong></td>' +
                                    '<td>Subjektif (menurut pengguna)</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>客観的 (Kyakkanteki)</strong></td>' +
                                    '<td>Objektif (berdasarkan fakta)</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Fakta Objektif</strong> meliputi data angka seperti suhu tubuh dan tekanan darah.</li>' +
                            '<li>Saat menerima laporan, staf harus <strong>mencatat</strong> dan <strong>mengulangi</strong> isinya untuk memastikan tidak ada kesalahan informasi.</li>' +
                            '<li>Informasi pribadi meliputi nama, alamat, nomor telepon, hingga foto pengguna.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-9",
                    title: "Bab 9: Perawatan Lansia untuk Berpindah",
                    description: "Teknik mobilitas (Ido), klasifikasi posisi tidur (Taii), pencegahan dekubitus, dan aturan tongkat.",
                    content: '<div class="materi-body">' +
                        '<h3>Makna Berpindah dan Mekanisme Tubuh</h3>' +
                        '<p>Berpindah atau <strong>移動 (Ido)</strong> sangat penting karena memperluas jangkauan aktivitas lansia yang memengaruhi kondisi fisik dan mental. Aktivitas ini terbagi menjadi <strong>ADL</strong> (gerakan dasar seperti makan/mandi) dan <strong>IADL</strong> (kemampuan hidup di masyarakat seperti mengelola uang/belanja).</p>' +
                        '<p>Dalam berpindah, posisi tubuh (<strong>体位 - Taii</strong>) sangat penting:</p>' +
                        '<ul>' +
                            '<li><strong>Supinasi (仰臥位 - Gyogai):</strong> Posisi telentang.</li>' +
                            '<li><strong>Lateral (側臥位 - Sokugai):</strong> Posisi miring.</li>' +
                            '<li><strong>Pronasi (伏臥位 - Fukugai):</strong> Posisi telungkup.</li>' +
                            '<li><strong>Posisi Fowler (半坐位 - Hanzai):</strong> Posisi setengah duduk.</li>' +
                        '</ul>' +
                        '<h3>Sindrom Disuse and Dekubitus</h3>' +
                        '<p>Beristirahat terlalu lama dapat menyebabkan <strong>Sindrom Disuse (廃用症候群 - Haiyō shōkōgun)</strong>, yaitu penurunan fungsi mental dan fisik (seperti atrofi otot atau kontraktur). Selain itu, tekanan lama pada kulit dapat menyebabkan <strong>Dekubitus (褥瘡 - Jokusō)</strong> atau luka tekan.</p>' +
                        '<h3>Teknik Berjalan dan Tangga</h3>' +
                        '<ul>' +
                            '<li><strong>Berjalan dengan tongkat:</strong> Caregiver berada di sisi yang sakit (<strong>患側 - Kansoku</strong>).</li>' +
                            '<li><strong>Urutan 3 Gerakan:</strong> 1) Tongkat &rarr; 2) Kaki sisi sakit &rarr; 3) Kaki sisi sehat.</li>' +
                            '<li><strong>Naik Tangga:</strong> 1) Tongkat &rarr; 2) Kaki sehat &rarr; 3) Kaki sakit.</li>' +
                            '<li><strong>Turun Tangga:</strong> 1) Tongkat &rarr; 2) Kaki sakit &rarr; 3) Kaki sehat.</li>' +
                        '</ul>' +
                        '<h4>Poin-Poin Penting</h4>' +
                        '<ul>' +
                            '<li>Selalu periksa kondisi fisik pengguna dan dapatkan persetujuan sebelum membantu.</li>' +
                            '<li>Atur ketinggian tempat tidur untuk mengurangi beban pinggang staf.</li>' +
                            '<li>Saat menuruni lereng dengan kursi roda, posisi harus menghadap ke belakang untuk mencegah pengguna merosot jatuh.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>移動 (Ido)</strong></td>' +
                                    '<td>Berpindah</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>褥瘡 (Jokusō)</strong></td>' +
                                    '<td>Dekubitus/Luka tekan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>患側 (Kansoku)</strong></td>' +
                                    '<td>Sisi tubuh yang sakit</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>健側 (Kensoku)</strong></td>' +
                                    '<td>Sisi tubuh yang sehat</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>廃用症候群 (Haiyō shōkōgun)</strong></td>' +
                                    '<td>Sindrom disuse</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>Contoh Situasi</h4>' +
                        '<p>Saat membantu pengguna dengan hemiplegia (lumpuh sebelah) berpindah dari tempat tidur ke kursi roda, caregiver harus menempatkan kursi roda di sisi yang sehat (<strong>健側 - Kensoku</strong>) pengguna.</p>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Dukungan Kemandirian:</strong> Meminta pengguna melakukan hal yang masih bisa ia lakukan sendiri.</li>' +
                            '<li><strong>Prinsip Berpindah:</strong> Bergerak dari sisi sehat terlebih dahulu.</li>' +
                            '<li><strong>Pencegahan Dekubitus:</strong> Mengubah posisi secara periodik dan asupan gizi yang cukup.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-10",
                    title: "Bab 10: Perawatan Lansia untuk Makan",
                    description: "Fase menelan (Enge), penyesuaian tekstur makanan, postur aman, dan pencegahan aspirasi.",
                    content: '<div class="materi-body">' +
                        '<h3>Mekanisme Makan dan Menelan</h3>' +
                        '<p>Proses makan terdiri dari 5 fase: <strong>Pendahuluan</strong> (mengenali makanan), <strong>Persiapan</strong> (mengunyah), <strong>Rongga mulut</strong> (lidah membawa makanan), <strong>Faring</strong> (refleks menelan), dan <strong>Esofagus</strong> (menuju lambung). Gangguan pada alur ini disebut gangguan menelan atau <strong>嚥下障害 (Enge shōgai)</strong>.</p>' +
                        '<h3>Tekstur Makanan dan Postur</h3>' +
                        '<p>Bentuk makanan disesuaikan dengan kemampuan pengguna:</p>' +
                        '<ul>' +
                            '<li><strong>Makanan Cincang:</strong> Agar mudah dimakan.</li>' +
                            '<li><strong>Makanan Kental:</strong> Menggunakan pengental agar tidak tersedak (mencegah aspirasi).</li>' +
                        '</ul>' +
                        '<p><strong>Postur Makan yang Benar:</strong> Duduk tegak, telapak kaki di lantai, tubuh condong ke depan, dan <strong>dagu ditarik ke bawah</strong>. Postur menaikkan dagu sangat berbahaya karena mempermudah salah telan (<strong>誤嚥 - Goen</strong>).</p>' +
                        '<h4>Poin-Poin Penting</h4>' +
                        '<ul>' +
                            '<li>Staf harus duduk saat menyuapi agar sejajar dengan mata pengguna.</li>' +
                            '<li>Jangan mengajak bicara saat pengguna sedang mengunyah.</li>' +
                            '<li>Tetap duduk sekitar 30 menit setelah makan untuk mencegah pneumonia aspirasi.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>誤嚥 (Goen)</strong></td>' +
                                    '<td>Salah telan/Aspirasi</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>嚥下 (Enge)</strong></td>' +
                                    '<td>Menelan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>咀嚼 (Soshaku)</strong></td>' +
                                    '<td>Mengunyah</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>嚥下障害 (Enge shōgai)</strong></td>' +
                                    '<td>Gangguan menelan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Posisi Jam:</strong> Metode menjelaskan letak makanan menggunakan arah jarum jam untuk pengguna gangguan penglihatan.</li>' +
                            '<li><strong>Pencegahan Aspirasi:</strong> Menarik sendok secara mendatar dan memastikan dagu tidak terangkat.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-11",
                    title: "Bab 11: Perawatan Lansia untuk Ekskresi",
                    description: "Mekanisme urine & feses, ragam tipe inkontinensia, peralatan penunjang, dan sanitasi uretra.",
                    content: '<div class="materi-body">' +
                        '<h3>Mekanisme dan Kondisi Ekskresi</h3>' +
                        '<ul>' +
                            '<li><strong>Urine:</strong> Normal berjumlah 1000-1500 ml/hari dengan frekuensi 4-6 kali.</li>' +
                            '<li><strong>Feses:</strong> Normal berwarna kecokelatan, frekuensi 1-2 kali/hari.</li>' +
                            '<li><strong>Inkontinensia Urine (尿失禁 - Nyōshikkin):</strong> Ekskresi urine tidak terkontrol. Terdiri dari tipe stres (saat batuk), urgensi (tidak sempat ke toilet), dan fungsional (tidak keburu karena demensia/fisik).</li>' +
                        '</ul>' +
                        '<h3>Alat Bantu Ekskresi</h3>' +
                        '<ul>' +
                            '<li><strong>Toilet Portabel:</strong> Untuk yang tidak bisa ke toilet jauh.</li>' +
                            '<li><strong>Pispot:</strong> Untuk yang terbaring di tempat tidur.</li>' +
                            '<li><strong>Popok/Pembalut:</strong> Untuk pengguna inkontinensia.</li>' +
                        '</ul>' +
                        '<h4>Poin-Poin Penting</h4>' +
                        '<ul>' +
                            '<li>Ekskresi adalah hal yang memicu rasa malu, jaga privasi dan martabat pengguna.</li>' +
                            '<li>Saat membersihkan genital wanita, seka dari arah <strong>uretra ke anus</strong> untuk mencegah infeksi.</li>' +
                            '<li>Gunakan sarung tangan sekali pakai untuk mencegah infeksi.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>排泄 (Haigetsu)</strong></td>' +
                                    '<td>Ekskresi</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>尿失禁 (Nyōshikkin)</strong></td>' +
                                    '<td>Inkontinensia urine</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>便秘 (Benpi)</strong></td>' +
                                    '<td>Konstipasi/Sembelit</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>下痢 (Geri)</strong></td>' +
                                    '<td>Diare</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Postur Defekasi:</strong> Tubuh condong ke depan membantu feses keluar lebih mudah.</li>' +
                            '<li><strong>Konstipasi:</strong> Diatasi dengan hidrasi, serat, dan olahraga.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-12",
                    title: "Bab 12: Perawatan Lansia untuk Merapikan Diri",
                    description: "Prinsip Chakukan Dattsuken saat berpakaian, pembersihan gigi palsu, dan kebersihan kuku.",
                    content: '<div class="materi-body">' +
                        '<h3>Teknik Berganti Pakaian</h3>' +
                        '<p>Prinsip utama bagi pengguna lumpuh adalah <strong>着患脱健 (Chakukan Dattsuken)</strong>:</p>' +
                        '<ul>' +
                            '<li><strong>Mengenakan pakaian:</strong> Mulai dari sisi yang sakit (<strong>患側 - Kansoku</strong>).</li>' +
                            '<li><strong>Melepaskan pakaian:</strong> Mulai dari sisi yang sehat (<strong>健側 - Kensoku</strong>).</li>' +
                        '</ul>' +
                        '<h3>Perawatan Mulut dan Gigi Palsu</h3>' +
                        '<ul>' +
                            '<li><strong>Manfaat:</strong> Mencegah pneumonia aspirasi dan meningkatkan nafsu makan.</li>' +
                            '<li><strong>Gigi Palsu:</strong> Bersihkan dengan air mengalir dan simpan dalam wadah berisi air agar tidak retak/kering.</li>' +
                        '</ul>' +
                        '<h4>Poin-Poin Penting</h4>' +
                        '<ul>' +
                            '<li>Potong kuku saat kondisi melunak setelah mandi.</li>' +
                            '<li>Gunakan alat cukur listrik dengan sudut tegak lurus terhadap kulit.</li>' +
                            '<li>Pegang sikat gigi seperti memegang pensil agar tenaga tidak berlebihan.</li>' +
                        '</ul>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>Pakaian:</strong> Memilih pakaian sesuai preferensi pengguna untuk menghormati jati diri.</li>' +
                            '<li><strong>Pneumonia Aspirasi:</strong> Dapat dicegah melalui perawatan rongga mulut yang rutin.</li>' +
                        '</ul>' +
                    '</div>'
                },
                {
                    id: "kaigo-13",
                    title: "Bab 13: Perawatan Mandi dan Menjaga Kebersihan Tubuh",
                    description: "Pencegahan kejutan panas (heat shock) dan tata cara memandikan seka (Seishiki).",
                    content: '<div class="materi-body">' +
                        '<h3>Keamanan Mandi</h3>' +
                        '<p>Bahaya utama saat mandi adalah <strong>Kejutan Panas (ヒートショック - Hīto shokku)</strong>, yaitu efek buruk akibat perbedaan suhu mendadak antara ruang ganti dan kamar mandi.</p>' +
                        '<h3>Mandi Seka (清拭 - Seishiki)</h3>' +
                        '<p>Dilakukan jika pengguna tidak bisa masuk ke bak mandi. Urutannya:</p>' +
                        '<ol>' +
                            '<li>Wajah</li>' +
                            '<li>Lengan</li>' +
                            '<li>Dada</li>' +
                            '<li>Punggung</li>' +
                            '<li>Kaki</li>' +
                            '<li>Genital</li>' +
                        '</ol>' +
                        '<h4>Poin-Poin Penting</h4>' +
                        '<ul>' +
                            '<li>Periksa suhu air dengan tangan caregiver terlebih dahulu sebelum ke pengguna.</li>' +
                            '<li>Gunakan handuk kering segera setelah mandi/seka agar suhu tubuh tidak turun.</li>' +
                            '<li>Mandi sebaiknya dihindari segera setelah makan atau saat perut kosong.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>入浴 (Nyūyoku)</strong></td>' +
                                    '<td>Mandi</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>清拭 (Seishiki)</strong></td>' +
                                    '<td>Mandi seka</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>ヒートショック (Hīto shokku)</strong></td>' +
                                    '<td>Heat shock/Kejutan panas</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                    '</div>'
                },
                {
                    id: "kaigo-14",
                    title: "Bab 14: Perawatan Lansia untuk Pekerjaan Rumah Tangga",
                    description: "Bantuan IADL (memasak, mencuci, membersihkan) dan optimalisasi keamanan lingkungan tinggal.",
                    content: '<div class="materi-body">' +
                        '<h3>Memasak dan Membersihkan</h3>' +
                        '<ul>' +
                            '<li><strong>Memasak:</strong> Sesuaikan tekstur dan bahan makanan dengan penyakit atau alergi pengguna.</li>' +
                            '<li><strong>Membersihkan:</strong> Selalu tanyakan dan dapatkan persetujuan pengguna sebelum membuang barang miliknya.</li>' +
                        '</ul>' +
                        '<h3>Penataan Lingkungan</h3>' +
                        '<p>Lingkungan harus aman: gunakan bahan anti selip di koridor, pasang susuran tangan (<strong>手すり - Tesuri</strong>), dan pastikan ventilasi udara baik.</p>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata & Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>家事 (Kaji)</strong></td>' +
                                    '<td>Pekerjaan rumah tangga</td>' +
                                	'</tr>' +
                                '<tr>' +
                                    '<td><strong>手すり (Tesuri)</strong></td>' +
                                    '<td>Susuran tangan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                        '<h4>⭐ Poin Penting untuk Ujian</h4>' +
                        '<ul>' +
                            '<li><strong>IADL:</strong> Pekerjaan rumah tangga bersifat sangat individual karena terkait gaya hidup pribadi pengguna.</li>' +
                            '<li><strong>Keamanan:</strong> Penataan lingkungan bertujuan bukan hanya kebersihan, tetapi juga pencegahan kecelakaan dan perlindungan privasi.</li>' +
                        '</ul>' +
                    '</div>'
                }
            ]
        },
        n3: {
            title: "JLPT N3 (Intermediate Japanese)",
            icon: "📚",
            chapters: [
                {
                    id: "n3-01",
                    title: "Pelajaran 1: Dugaan & Perbandingan dengan 〜ようだ / 〜みたいだ",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Dugaan / Sepertinya (〜ようだ)</h3>' +
                        '<p><strong>〜ようだ</strong> digunakan untuk menyatakan dugaan atau kesimpulan berdasarkan keadaan, informasi, atau sesuatu yang diamati. Nuansanya adalah "sepertinya", "tampaknya", atau "kelihatannya".</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + ようです</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + ようです</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Bentuk Biasa + な + ようです</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + ようです</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 田中さんはまだ来ていません。何かあったようです。</p>' +
                        '<p><em>Tanaka-san wa mada kite imasen. Nanika atta you desu.</em></p>' +
                        '<p>Tanaka belum datang. Sepertinya terjadi sesuatu.</p>' +

                        '<p><strong>Contoh:</strong> 外が静かです。もうみんな帰ったようです。</p>' +
                        '<p><em>Soto ga shizuka desu. Mou minna kaetta you desu.</em></p>' +
                        '<p>Di luar sepi. Sepertinya semua orang sudah pulang.</p>' +

                        '<h3>2. Menyatakan Dugaan dengan 〜みたいだ</h3>' +
                        '<p><strong>〜みたいだ</strong> mempunyai arti yang hampir sama dengan <strong>〜ようだ</strong>, yaitu "sepertinya", "kelihatannya", atau "tampaknya". Namun, <strong>〜みたいだ</strong> lebih sering digunakan dalam percakapan sehari-hari dan terasa lebih santai.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + みたいです</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + みたいです</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + みたいです</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + みたいです</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> あの人は日本人みたいです。</p>' +
                        '<p><em>Ano hito wa Nihonjin mitai desu.</em></p>' +
                        '<p>Orang itu sepertinya orang Jepang.</p>' +

                        '<p><strong>Contoh:</strong> 外は雨みたいです。</p>' +
                        '<p><em>Soto wa ame mitai desu.</em></p>' +
                        '<p>Sepertinya di luar hujan.</p>' +

                        '<h3>3. Perbedaan 〜ようだ dan 〜みたいだ</h3>' +
                        '<ul>' +
                            '<li><strong>〜ようだ:</strong> lebih formal dan sering digunakan dalam tulisan atau situasi yang lebih resmi.</li>' +
                            '<li><strong>〜みたいだ:</strong> lebih santai dan sering digunakan dalam percakapan.</li>' +
                            '<li>Keduanya dapat digunakan untuk menyatakan dugaan berdasarkan keadaan atau informasi yang diamati.</li>' +
                        '</ul>' +

                        '<h3>4. Catatan Penting JLPT N3</h3>' +
                        '<p>Jangan menganggap <strong>〜ようだ</strong> hanya berarti "terlihat". Pola ini dapat digunakan untuk membuat kesimpulan berdasarkan berbagai petunjuk.</p>' +

                        '<p><strong>Ringkas:</strong></p>' +
                        '<ul>' +
                            '<li>ようだ = sepertinya / tampaknya → lebih formal</li>' +
                            '<li>みたいだ = sepertinya / kayaknya → lebih percakapan</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-02",
                    title: "Pelajaran 2: Katanya / Kelihatannya Menurut Ciri Khas (〜らしい)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Ciri Khas atau Sifat yang Lazim (〜らしい)</h3>' +
                        '<p><strong>〜らしい</strong> digunakan untuk menyatakan bahwa sesuatu memiliki ciri khas atau sifat yang dianggap sesuai dengan sesuatu tersebut. Dalam konteks tertentu dapat diterjemahkan sebagai "khas", "seperti layaknya", atau "memang seperti".</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + らしい</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + らしい</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Bentuk Biasa + らしい</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + らしい</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 今日は春らしい暖かい日です。</p>' +
                        '<p><em>Kyou wa haru rashii atatakai hi desu.</em></p>' +
                        '<p>Hari ini adalah hari yang hangat khas musim semi.</p>' +

                        '<p><strong>Contoh:</strong> 彼は男らしい人です。</p>' +
                        '<p><em>Kare wa otoko rashii hito desu.</em></p>' +
                        '<p>Dia adalah orang yang bersikap seperti laki-laki pada umumnya.</p>' +

                        '<h3>2. Menyampaikan Informasi yang Didengar (〜らしい)</h3>' +
                        '<p><strong>〜らしい</strong> juga dapat digunakan untuk menyampaikan informasi yang diperoleh dari sumber lain. Dalam penggunaan ini artinya mendekati "katanya" atau "menurut informasi yang saya dengar".</p>' +

                        '<p><strong>Contoh:</strong> 来週は試験があるらしいです。</p>' +
                        '<p><em>Raishuu wa shiken ga aru rashii desu.</em></p>' +
                        '<p>Katanya minggu depan ada ujian.</p>' +

                        '<p><strong>Contoh:</strong> 山田さんは会社を辞めるらしいです。</p>' +
                        '<p><em>Yamada-san wa kaisha o yameru rashii desu.</em></p>' +
                        '<p>Katanya Yamada akan berhenti dari perusahaan.</p>' +

                        '<h3>3. Perbedaan 〜らしい dengan 〜そうです</h3>' +
                        '<ul>' +
                            '<li><strong>〜そうです:</strong> informasi yang didengar atau disampaikan dari sumber tertentu.</li>' +
                            '<li><strong>〜らしい:</strong> informasi yang didapat dari sumber atau petunjuk, dengan nuansa "katanya / tampaknya memang begitu".</li>' +
                            '<li><strong>〜らしい:</strong> juga dapat menunjukkan ciri khas, sedangkan penggunaan 〜そうです tidak memiliki fungsi tersebut.</li>' +
                        '</ul>' +

                        '<h3>4. Perbedaan dengan 〜ようだ / 〜みたいだ</h3>' +
                        '<ul>' +
                            '<li><strong>〜ようだ:</strong> dugaan berdasarkan keadaan atau pengamatan.</li>' +
                            '<li><strong>〜みたいだ:</strong> dugaan dengan gaya percakapan yang lebih santai.</li>' +
                            '<li><strong>〜らしい:</strong> dapat menunjukkan informasi yang didengar atau ciri khas.</li>' +
                        '</ul>' +

                        '<h3>5. Catatan Penting JLPT N3</h3>' +
                        '<p>Perhatikan konteks. <strong>らしい</strong> setelah kata benda juga dapat berarti "khas / seperti layaknya".</p>' +

                        '<p><strong>Contoh:</strong> 子供らしい笑顔</p>' +
                        '<p><em>Kodomo rashii egao</em></p>' +
                        '<p>Senyum yang khas seperti anak-anak.</p>' +

                    '</div>'
                },

                {
                    id: "n3-03",
                    title: "Pelajaran 3: Kabar / Informasi yang Didengar (〜そうです)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyampaikan Informasi yang Didengar</h3>' +
                        '<p>Pola <strong>〜そうです</strong> digunakan untuk menyampaikan informasi yang diperoleh dari orang lain, berita, pengumuman, ramalan, atau sumber informasi lainnya.</p>' +

                        '<p>Pada pola ini, <strong>〜そうです</strong> berbeda dengan pola dugaan visual yang dipelajari pada N4. Informasi sebelum そうです tetap dalam <strong>bentuk biasa</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + そうです</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + そうです</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Bentuk Biasa + だ + そうです</li>' +
                            '<li><strong>Kata Benda:</strong> Bentuk Biasa + だ + そうです</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 明日は雨が降るそうです。</p>' +
                        '<p><em>Ashita wa ame ga furu sou desu.</em></p>' +
                        '<p>Katanya besok akan turun hujan.</p>' +

                        '<p><strong>Contoh:</strong> 山田さんは来ないそうです。</p>' +
                        '<p><em>Yamada-san wa konai sou desu.</em></p>' +
                        '<p>Katanya Yamada tidak datang.</p>' +

                        '<p><strong>Contoh:</strong> あの店は有名だそうです。</p>' +
                        '<p><em>Ano mise wa yuumei da sou desu.</em></p>' +
                        '<p>Katanya toko itu terkenal.</p>' +

                        '<h3>2. Menyebutkan Sumber Informasi</h3>' +
                        '<p>Jika ingin menjelaskan sumber informasi, dapat digunakan pola <strong>〜によると</strong> yang berarti "menurut..." atau "berdasarkan...".</p>' +

                        '<p><strong>Formula:</strong></p>' +
                        '<p>Informasi + によると、〜そうです。</p>' +

                        '<p><strong>Contoh:</strong> 天気予報によると、明日は暑くなるそうです。</p>' +
                        '<p><em>Tenki yohou ni yoru to, ashita wa atsuku naru sou desu.</em></p>' +
                        '<p>Menurut prakiraan cuaca, katanya besok akan menjadi panas.</p>' +

                        '<h3>3. Jangan Tertukar dengan 〜そうです (Dugaan Visual)</h3>' +
                        '<ul>' +
                            '<li><strong>雨が降りそうです。</strong> → Kelihatannya akan turun hujan. <strong>(dugaan berdasarkan keadaan yang terlihat)</strong></li>' +
                            '<li><strong>雨が降るそうです。</strong> → Katanya akan turun hujan. <strong>(informasi yang didengar)</strong></li>' +
                        '</ul>' +

                        '<h3>4. Perbandingan Penting</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                    '<th>Sumber</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜そうです</td>' +
                                    '<td>Katanya</td>' +
                                    '<td>Informasi yang didengar</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ようです</td>' +
                                    '<td>Sepertinya</td>' +
                                    '<td>Pengamatan / analisis</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜みたいです</td>' +
                                    '<td>Kayaknya</td>' +
                                    '<td>Pengamatan / kesan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜らしいです</td>' +
                                    '<td>Katanya / tampaknya</td>' +
                                    '<td>Informasi / petunjuk</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                    '</div>'
                },

                {
                    id: "n3-04",
                    title: "Pelajaran 4: Agar / Supaya & Seperti (〜ように / 〜ような)",
                    infografis: {
                        pola: "〜ように",
                        level: "N3",
                        subtitle: "Agar / Supaya / Sehingga",
                        arti: [
                            "Digunakan untuk menyatakan tujuan atau harapan agar sesuatu terjadi.",
                            "Berarti \"agar, supaya, sehingga\".",
                            "Bisa digunakan untuk tindakan seseorang maupun keadaan.",
                            "Sering digunakan dalam kehidupan sehari-hari, ujian JLPT, tulisan formal, maupun percakapan."
                        ],
                        pattern: [
                            { pola: "V (bentuk kamus) + ように", ket: "Agar melakukan sesuatu" },
                            { pola: "ない + ように", ket: "Agar tidak melakukan sesuatu" },
                            { pola: "い + ように", ket: "Agar suatu keadaan menjadi ..." },
                            { pola: "な + ように", ket: "Agar suatu keadaan menjadi ... (untuk kata sifat な)" },
                            { pola: "N + の + ように", ket: "Agar suatu benda/hal menjadi ..." }
                        ],
                        contoh: [
                            { jp: "合格できるように頑張ります。", romaji: "goukaku dekiru you ni ganbarimasu.", id: "Saya akan berusaha agar bisa lulus." },
                            { jp: "健康でいられるように運動しています。", romaji: "kenkou de irareru you ni undou shite imasu.", id: "Saya berolahraga agar tetap sehat." },
                            { jp: "忘れないようにメモを取りました。", romaji: "wasurenai you ni memo o torimashita.", id: "Saya mencatat agar tidak lupa." },
                            { jp: "早く着けるように、朝早く出発します。", romaji: "hayaku tsukeru you ni, asa hayaku shuppatsu shimasu.", id: "Saya berangkat lebih pagi agar bisa sampai lebih cepat." },
                            { jp: "失敗しないように気をつけてください。", romaji: "shippai shinai you ni ki o tsukete kudasai.", id: "Tolong berhati-hati agar tidak gagal." },
                            { jp: "日本語が上手になるように毎日勉強します。", romaji: "nihongo ga jouzu ni naru you ni mainichi benkyou shimasu.", id: "Saya belajar setiap hari agar mahir bahasa Jepang." },
                            { jp: "静かな環境になるように努力しています。", romaji: "shizuka na kankyou ni naru you ni doryoku shite imasu.", id: "Saya berusaha agar menjadi lingkungan yang tenang." },
                            { jp: "雨が降らないように祈ります。", romaji: "ame ga furanai you ni inorimasu.", id: "Saya berdoa agar hujan tidak turun." },
                            { jp: "みんなが理解できるように説明します。", romaji: "minna ga rikai dekiru you ni setsumei shimasu.", id: "Saya akan menjelaskan agar semua bisa memahami." },
                            { jp: "将来の夢を叶えられるように頑張りたいです。", romaji: "shourai no yume o kanaerareru you ni ganbaritai desu.", id: "Saya ingin berusaha agar dapat mewujudkan cita-cita saya." }
                        ],
                        catatan: [
                            "〜ように menyatakan tujuan atau harapan.",
                            "Untuk bentuk negatif, gunakan ない + ように.",
                            "Untuk kata sifat い dan な, gunakan い/な + ように.",
                            "Sering muncul di JLPT N3 dalam bacaan dan tata bahasa.",
                            "Bisa diikuti kata kerja lain seperti する, します, しています."
                        ],
                        negatif: [
                            { jp: "遅れないようにします。", romaji: "okurenai you ni shimasu.", id: "Saya akan berusaha agar tidak terlambat." },
                            { jp: "風邪をひかないように気をつけます。", romaji: "kaze o hikanai you ni ki o tsukemasu.", id: "Saya akan berhati-hati agar tidak masuk angin." }
                        ]
                    },
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Tujuan atau Hasil yang Diinginkan (〜ように)</h3>' +
                        '<p><strong>〜ように</strong> digunakan untuk menyatakan tujuan yang ingin dicapai, terutama ketika hasil tersebut tidak sepenuhnya berada dalam kendali pembicara.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Potensial:</strong> Bentuk Biasa + ように</li>' +
                            '<li><strong>Kata Kerja Negatif:</strong> ない + ように</li>' +
                            '<li><strong>Kata Kerja tertentu yang menunjukkan keadaan:</strong> Bentuk Biasa + ように</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 日本語が上手に話せるように、毎日練習しています。</p>' +
                        '<p><em>Nihongo ga jouzu ni hanaseru you ni, mainichi renshuu shiteimasu.</em></p>' +
                        '<p>Saya berlatih setiap hari agar dapat berbicara bahasa Jepang dengan baik.</p>' +

                        '<p><strong>Contoh:</strong> 忘れないように、メモしてください。</p>' +
                        '<p><em>Wasurenai you ni, memo shite kudasai.</em></p>' +
                        '<p>Tolong catat agar tidak lupa.</p>' +

                        '<h3>2. Menyatakan "Seperti..." dengan 〜ような</h3>' +
                        '<p>Ketika <strong>よう</strong> digunakan untuk menerangkan kata benda, bentuknya menjadi <strong>〜ような + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 夢のような話です。</p>' +
                        '<p><em>Yume no you na hanashi desu.</em></p>' +
                        '<p>Ini adalah cerita seperti mimpi.</p>' +

                        '<p><strong>Contoh:</strong> 彼のような人になりたいです。</p>' +
                        '<p><em>Kare no you na hito ni naritai desu.</em></p>' +
                        '<p>Saya ingin menjadi orang seperti dia.</p>' +

                        '<h3>3. 〜ように sebagai "sebagaimana / seperti"</h3>' +
                        '<p>Pola ini juga dapat digunakan untuk menunjukkan cara melakukan sesuatu dengan mencontoh keadaan atau tindakan tertentu.</p>' +

                        '<p><strong>Contoh:</strong> 私が言ったようにしてください。</p>' +
                        '<p><em>Watashi ga itta you ni shite kudasai.</em></p>' +
                        '<p>Tolong lakukan seperti yang saya katakan.</p>' +

                        '<h3>4. Perbedaan 〜ために dan 〜ように</h3>' +
                        '<ul>' +
                            '<li><strong>〜ために:</strong> digunakan untuk tujuan yang lebih langsung dan berada dalam kendali pelaku.</li>' +
                            '<li><strong>〜ように:</strong> sering digunakan untuk hasil atau keadaan yang diharapkan, terutama dengan bentuk potensial atau negatif.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong></p>' +
                        '<ul>' +
                            '<li>日本へ行くために、お金を貯めています。<br>Menabung untuk pergi ke Jepang.</li>' +
                            '<li>日本語が話せるように、勉強しています。<br>Belajar agar bisa berbicara bahasa Jepang.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-05",
                    title: "Pelajaran 5: Karena / Akibat / Berkat (〜ために・〜おかげで・〜せいで)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Sebab atau Alasan (〜ために)</h3>' +
                        '<p><strong>〜ために</strong> tidak hanya digunakan untuk menyatakan tujuan. Pada tingkat N3, pola ini juga digunakan untuk menyatakan <strong>sebab atau akibat</strong>, terutama dalam konteks yang lebih formal.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + ために</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + ために</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + ために</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + ために</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 大雨のために、電車が止まりました。</p>' +
                        '<p><em>Ooame no tame ni, densha ga tomarimashita.</em></p>' +
                        '<p>Karena hujan deras, kereta berhenti.</p>' +

                        '<p><strong>Contoh:</strong> 病気のために、学校を休みました。</p>' +
                        '<p><em>Byouki no tame ni, gakkou o yasumimashita.</em></p>' +
                        '<p>Karena sakit, saya tidak masuk sekolah.</p>' +

                        '<h3>2. Menyatakan Hasil Positif / Berkat (〜おかげで)</h3>' +
                        '<p><strong>〜おかげで</strong> digunakan ketika suatu sebab menghasilkan akibat yang positif atau menguntungkan. Artinya adalah <strong>"berkat..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + おかげで</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + おかげで</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + おかげで</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + おかげで</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 先生のおかげで、日本語が上手になりました。</p>' +
                        '<p><em>Sensei no okage de, Nihongo ga jouzu ni narimashita.</em></p>' +
                        '<p>Berkat guru, kemampuan bahasa Jepang saya menjadi lebih baik.</p>' +

                        '<p><strong>Contoh:</strong> 友達が手伝ってくれたおかげで、早く終わりました。</p>' +
                        '<p><em>Tomodachi ga tetsudatte kureta okage de, hayaku owarimashita.</em></p>' +
                        '<p>Berkat teman membantu saya, pekerjaan selesai lebih cepat.</p>' +

                        '<h3>3. Menyatakan Hasil Negatif / Gara-gara (〜せいで)</h3>' +
                        '<p><strong>〜せいで</strong> digunakan untuk menyatakan penyebab yang menghasilkan akibat negatif atau tidak diinginkan. Artinya dapat diterjemahkan sebagai <strong>"gara-gara..."</strong> atau <strong>"disebabkan oleh..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + せいで</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + せいで</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + せいで</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + せいで</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 雨のせいで、試合が中止になりました。</p>' +
                        '<p><em>Ame no sei de, shiai ga chuushi ni narimashita.</em></p>' +
                        '<p>Gara-gara hujan, pertandingan dibatalkan.</p>' +

                        '<p><strong>Contoh:</strong> 寝不足のせいで、今日は眠いです。</p>' +
                        '<p><em>Nebusoku no sei de, kyou wa nemui desu.</em></p>' +
                        '<p>Gara-gara kurang tidur, hari ini saya mengantuk.</p>' +

                        '<h3>4. Perbandingan 〜ために・〜おかげで・〜せいで</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ために</td>' +
                                    '<td>karena / akibat</td>' +
                                    '<td>Netral / formal</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜おかげで</td>' +
                                    '<td>berkat</td>' +
                                    '<td>Hasil positif</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜せいで</td>' +
                                    '<td>gara-gara</td>' +
                                    '<td>Hasil negatif</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan Penting JLPT N3</h3>' +
                        '<p>Soal JLPT sering menguji perbedaan nuansa ketiga pola ini. Perhatikan apakah hasil pada klausa utama bersifat <strong>positif, negatif, atau netral</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-06",
                    title: "Pelajaran 6: Alasan / Sebab Berdasarkan Fakta (〜ので・〜ことから)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Alasan dengan 〜ので</h3>' +
                        '<p><strong>〜ので</strong> digunakan untuk menyatakan alasan atau sebab suatu keadaan. Dibandingkan dengan <strong>〜から</strong>, pola ini terdengar lebih lembut dan objektif.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + ので</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + ので</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + ので</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + な + ので</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 明日は試験があるので、今日は早く寝ます。</p>' +
                        '<p><em>Ashita wa shiken ga aru node, kyou wa hayaku nemasu.</em></p>' +
                        '<p>Karena besok ada ujian, hari ini saya akan tidur lebih awal.</p>' +

                        '<p><strong>Contoh:</strong> 今日は忙しいので、後で電話します。</p>' +
                        '<p><em>Kyou wa isogashii node, ato de denwa shimasu.</em></p>' +
                        '<p>Karena hari ini sibuk, saya akan menelepon nanti.</p>' +

                        '<h3>2. Menyatakan Sebab Berdasarkan Fakta dengan 〜ことから</h3>' +
                        '<p><strong>〜ことから</strong> digunakan ketika suatu fakta atau keadaan menjadi dasar untuk menarik kesimpulan atau memberikan alasan. Pola ini sering ditemukan dalam tulisan, berita, penjelasan, dan situasi formal.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Bentuk Biasa + ことから</strong></p>' +

                        '<p><strong>Contoh:</strong> この町は自然が多いことから、観光客に人気があります。</p>' +
                        '<p><em>Kono machi wa shizen ga ooi koto kara, kankoukyaku ni ninki ga arimasu.</em></p>' +
                        '<p>Kota ini populer di kalangan wisatawan karena memiliki banyak alam.</p>' +

                        '<p><strong>Contoh:</strong> 名前が同じことから、兄弟だと思われました。</p>' +
                        '<p><em>Namae ga onaji koto kara, kyoudai da to omowaremashita.</em></p>' +
                        '<p>Karena namanya sama, mereka dianggap bersaudara.</p>' +

                        '<h3>3. Perbedaan 〜ので dan 〜ことから</h3>' +
                        '<ul>' +
                            '<li><strong>〜ので:</strong> alasan langsung untuk suatu tindakan atau keadaan.</li>' +
                            '<li><strong>〜ことから:</strong> fakta atau keadaan yang menjadi dasar kesimpulan atau penilaian.</li>' +
                            '<li><strong>〜ことから</strong> lebih sering muncul dalam penjelasan formal atau tulisan.</li>' +
                        '</ul>' +

                        '<h3>4. Catatan JLPT N3</h3>' +
                        '<p>Jika kalimat menunjukkan bahwa suatu fakta digunakan sebagai <strong>dasar untuk menyimpulkan sesuatu</strong>, perhatikan kemungkinan penggunaan <strong>〜ことから</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-07",
                    title: "Pelajaran 7: Akibat / Berdasarkan Hal Bahwa (〜ことから・〜ため)",
                    content: '<div class="materi-body">' +

                        '<h3>1. 〜ことから sebagai Dasar Kesimpulan</h3>' +
                        '<p>Pada tingkat N3, <strong>〜ことから</strong> penting dipahami bukan hanya sebagai "karena", tetapi juga sebagai pola yang menunjukkan bahwa suatu fakta menjadi dasar untuk menentukan atau menyimpulkan sesuatu.</p>' +

                        '<p><strong>Contoh:</strong> この地域は雨が多いことから、農業が盛んです。</p>' +
                        '<p><em>Kono chiiki wa ame ga ooi koto kara, nougyou ga sakan desu.</em></p>' +
                        '<p>Karena daerah ini banyak hujan, pertaniannya berkembang.</p>' +

                        '<h3>2. 〜ため sebagai Sebab yang Lebih Formal</h3>' +
                        '<p><strong>〜ため</strong> digunakan untuk menunjukkan sebab atau alasan dan sering digunakan dalam pengumuman, berita, dokumen, dan tulisan formal.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + ため</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + ため</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + ため</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + ため</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 大雪のため、電車が遅れています。</p>' +
                        '<p><em>Ooyuki no tame, densha ga okureteimasu.</em></p>' +
                        '<p>Karena salju lebat, kereta mengalami keterlambatan.</p>' +

                        '<p><strong>Contoh:</strong> 工事のため、この道は通れません。</p>' +
                        '<p><em>Kouji no tame, kono michi wa tooremasen.</em></p>' +
                        '<p>Karena ada pekerjaan konstruksi, jalan ini tidak dapat dilewati.</p>' +

                        '<h3>3. Perbedaan 〜ため dan 〜ので</h3>' +
                        '<ul>' +
                            '<li><strong>〜ので:</strong> lebih umum digunakan dalam percakapan.</li>' +
                            '<li><strong>〜ため:</strong> lebih formal dan objektif.</li>' +
                            '<li><strong>〜ため</strong> sering digunakan ketika menjelaskan penyebab suatu keadaan atau masalah.</li>' +
                        '</ul>' +

                        '<h3>4. 〜ため untuk Tujuan</h3>' +
                        '<p>Selain menunjukkan sebab, <strong>〜ため</strong> juga dapat digunakan untuk menyatakan tujuan, terutama dalam gaya formal.</p>' +

                        '<p><strong>Contoh:</strong> 将来のために、今から貯金しています。</p>' +
                        '<p><em>Shourai no tame ni, ima kara chokin shiteimasu.</em></p>' +
                        '<p>Saya mulai menabung dari sekarang demi masa depan.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan apakah <strong>ため</strong> menunjukkan <strong>sebab</strong> atau <strong>tujuan</strong>. Kehadiran <strong>に</strong> sering membantu menentukan fungsi pola.</p>' +

                    '</div>'
                },

                {
                    id: "n3-08",
                    title: "Pelajaran 8: Ternyata / Jadi Memang Begitu (〜わけです)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Kesimpulan Logis (〜わけです)</h3>' +
                        '<p><strong>〜わけです</strong> digunakan ketika pembicara memahami atau menjelaskan suatu kesimpulan yang masuk akal berdasarkan informasi sebelumnya. Nuansanya dapat diterjemahkan sebagai <strong>"jadi...", "berarti...", "pantas saja...", atau "ternyata memang..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + わけです</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + わけです</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + わけです</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + な + わけです</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 日本に10年住んでいるんですか。それなら、日本語が上手なわけですね。</p>' +
                        '<p><em>Nihon ni juu-nen sundeirun desu ka. Sore nara, Nihongo ga jouzu na wake desu ne.</em></p>' +
                        '<p>Anda sudah tinggal di Jepang selama 10 tahun? Kalau begitu, pantas bahasa Jepang Anda bagus.</p>' +

                        '<p><strong>Contoh:</strong> 今日は休日です。会社が休みなわけです。</p>' +
                        '<p><em>Kyou wa kyuujitsu desu. Kaisha ga yasumi na wake desu.</em></p>' +
                        '<p>Hari ini hari libur. Jadi, perusahaan memang libur.</p>' +

                        '<h3>2. Menjelaskan Alasan yang Dapat Dipahami</h3>' +
                        '<p>Pola ini sering muncul ketika informasi pertama menyebabkan pembicara memahami alasan atau situasi yang sebelumnya belum jelas.</p>' +

                        '<p><strong>Contoh:</strong> 電車が動いていません。事故があったわけですね。</p>' +
                        '<p><em>Densha ga ugoiteimasen. Jiko ga atta wake desu ne.</em></p>' +
                        '<p>Kereta tidak bergerak. Berarti memang terjadi kecelakaan, ya.</p>' +

                        '<h3>3. Pola 〜というわけです</h3>' +
                        '<p><strong>〜というわけです</strong> digunakan untuk merangkum atau menjelaskan kesimpulan dengan arti "jadi maksudnya adalah..." atau "dengan kata lain...".</p>' +

                        '<p><strong>Contoh:</strong> 明日は休みです。つまり、学校へ行かなくてもいいというわけです。</p>' +
                        '<p><em>Ashita wa yasumi desu. Tsumari, gakkou e ikanakute mo ii to iu wake desu.</em></p>' +
                        '<p>Besok libur. Dengan kata lain, berarti tidak perlu pergi ke sekolah.</p>' +

                        '<h3>4. Catatan Penting</h3>' +
                        '<p><strong>わけ</strong> secara harfiah berkaitan dengan "alasan, keadaan, atau kesimpulan". Dalam pola N3, jangan menerjemahkannya secara harfiah setiap kali muncul.</p>' +

                        '<p><strong>Ringkas:</strong></p>' +
                        '<ul>' +
                            '<li>〜わけです = jadi / berarti / pantas saja</li>' +
                            '<li>〜というわけです = dengan kata lain / jadi maksudnya</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-09",
                    title: "Pelajaran 9: Bukan Berarti / Tidak Selalu (〜わけではありません)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Tidak Sepenuhnya Benar (〜わけではない)</h3>' +
                        '<p><strong>〜わけではない</strong> digunakan untuk menyangkal suatu kesimpulan secara keseluruhan. Artinya bukan "tidak sama sekali", tetapi <strong>"bukan berarti...", "tidak selalu...", atau "bukan berarti bahwa semuanya..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + わけではありません</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + わけではありません</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + わけではありません</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + な + わけではありません</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 日本語が嫌いなわけではありません。</p>' +
                        '<p><em>Nihongo ga kirai na wake dewa arimasen.</em></p>' +
                        '<p>Bukan berarti saya tidak suka bahasa Jepang.</p>' +

                        '<p><strong>Contoh:</strong> 毎日忙しいわけではありません。</p>' +
                        '<p><em>Mainichi isogashii wake dewa arimasen.</em></p>' +
                        '<p>Bukan berarti saya sibuk setiap hari.</p>' +

                        '<h3>2. Menyatakan "Tidak Selalu"</h3>' +
                        '<p>Pola ini sering digunakan untuk menyatakan bahwa suatu hal tidak selalu berlaku dalam semua keadaan.</p>' +

                        '<p><strong>Contoh:</strong> 高い物が必ずいい物というわけではありません。</p>' +
                        '<p><em>Takai mono ga kanarazu ii mono to iu wake dewa arimasen.</em></p>' +
                        '<p>Bukan berarti barang yang mahal selalu merupakan barang yang bagus.</p>' +

                        '<h3>3. 〜というわけではない</h3>' +
                        '<p>Bentuk <strong>〜というわけではない</strong> digunakan ketika pembicara menyangkal suatu pemahaman atau anggapan tertentu.</p>' +

                        '<p><strong>Contoh:</strong> 仕事が嫌いというわけではありません。</p>' +
                        '<p><em>Shigoto ga kirai to iu wake dewa arimasen.</em></p>' +
                        '<p>Bukan berarti saya tidak suka pekerjaan saya.</p>' +

                        '<h3>4. Perbedaan dengan 〜わけがない</h3>' +
                        '<ul>' +
                            '<li><strong>〜わけではない:</strong> bukan berarti / tidak selalu benar.</li>' +
                            '<li><strong>〜わけがない:</strong> tidak mungkin / mustahil.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong></p>' +
                        '<ul>' +
                            '<li>嫌いなわけではありません。<br>Bukan berarti saya membencinya.</li>' +
                            '<li>嫌いなわけがありません。<br>Tidak mungkin saya membencinya.</li>' +
                        '</ul>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Ini adalah salah satu pola yang sering membingungkan. Perhatikan perbedaan antara <strong>わけではない</strong> dan <strong>わけがない</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-10",
                    title: "Pelajaran 10: Tidak Mungkin / Mustahil (〜わけがない)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Sesuatu Tidak Mungkin (〜わけがない)</h3>' +
                        '<p><strong>〜わけがない</strong> digunakan ketika pembicara sangat yakin bahwa sesuatu <strong>tidak mungkin terjadi</strong> atau mustahil berdasarkan alasan atau pengetahuan yang dimiliki.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + わけがない</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + わけがない</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + わけがない</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + わけがない</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 彼がそんなことをするわけがありません。</p>' +
                        '<p><em>Kare ga sonna koto o suru wake ga arimasen.</em></p>' +
                        '<p>Tidak mungkin dia melakukan hal seperti itu.</p>' +

                        '<p><strong>Contoh:</strong> こんなに安いわけがありません。</p>' +
                        '<p><em>Konna ni yasui wake ga arimasen.</em></p>' +
                        '<p>Tidak mungkin semurah ini.</p>' +

                        '<h3>2. Bentuk 〜わけがない dan 〜わけはない</h3>' +
                        '<p>Bentuk <strong>〜わけはない</strong> juga dapat digunakan dengan makna yang hampir sama. Partikel <strong>は</strong> memberikan penekanan pada penyangkalan.</p>' +

                        '<p><strong>Contoh:</strong> 彼が忘れるわけはありません。</p>' +
                        '<p><em>Kare ga wasureru wake wa arimasen.</em></p>' +
                        '<p>Tidak mungkin dia lupa.</p>' +

                        '<h3>3. Menyatakan Keyakinan yang Sangat Kuat</h3>' +
                        '<p>Pola ini bukan sekadar mengatakan "mungkin tidak". Pembicara mempunyai keyakinan kuat bahwa sesuatu tidak mungkin benar.</p>' +

                        '<p><strong>Contoh:</strong> 田中さんは日本にいるから、ここにいるわけがない。</p>' +
                        '<p><em>Tanaka-san wa Nihon ni iru kara, koko ni iru wake ga nai.</em></p>' +
                        '<p>Tanaka sedang berada di Jepang, jadi tidak mungkin dia ada di sini.</p>' +

                        '<h3>4. Perbandingan 〜わけではない dan 〜わけがない</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                    '<th>Tingkat Penyangkalan</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜わけではない</td>' +
                                    '<td>Bukan berarti / tidak selalu</td>' +
                                    '<td>Tidak sepenuhnya</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜わけがない</td>' +
                                    '<td>Tidak mungkin / mustahil</td>' +
                                    '<td>Sangat kuat</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Contoh Perbandingan</h3>' +
                        '<p><strong>日本語ができないわけではありません。</strong></p>' +
                        '<p><em>Nihongo ga dekinai wake dewa arimasen.</em></p>' +
                        '<p>Bukan berarti saya tidak bisa bahasa Jepang. → Saya sebenarnya bisa, tetapi mungkin tidak terlalu lancar.</p>' +

                        '<p><strong>日本語ができないわけがありません。</strong></p>' +
                        '<p><em>Nihongo ga dekinai wake ga arimasen.</em></p>' +
                        '<p>Tidak mungkin saya tidak bisa bahasa Jepang. → Pembicara sangat yakin bahwa dirinya bisa.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jika pilihan jawaban memiliki <strong>わけではない</strong> dan <strong>わけがない</strong>, tentukan terlebih dahulu apakah kalimat bermaksud mengatakan <strong>"tidak sepenuhnya benar"</strong> atau <strong>"mustahil"</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-11",
                    title: "Pelajaran 11: Meskipun Tidak Sesuai Harapan (〜わりに・〜のに)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Ketidaksesuaian dengan Harapan (〜わりに)</h3>' +
                        '<p><strong>〜わりに</strong> digunakan ketika hasil atau keadaan ternyata berbeda dari apa yang biasanya diharapkan berdasarkan suatu standar, ukuran, atau informasi tertentu.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + わりに</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + わりに</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + わりに</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + わりに</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> このレストランは値段が高いわりに、あまりおいしくありません。</p>' +
                        '<p><em>Kono resutoran wa nedan ga takai wari ni, amari oishiku arimasen.</em></p>' +
                        '<p>Restoran ini kurang enak dibandingkan dengan harganya yang mahal.</p>' +

                        '<p><strong>Contoh:</strong> 彼は若いわりに、経験が豊富です。</p>' +
                        '<p><em>Kare wa wakai wari ni, keiken ga houfu desu.</em></p>' +
                        '<p>Meskipun masih muda, pengalamannya banyak.</p>' +

                        '<h3>2. Nuansa 〜わりに</h3>' +
                        '<p>Pola ini membandingkan <strong>standar yang diharapkan</strong> dengan <strong>kenyataan yang terjadi</strong>.</p>' +

                        '<ul>' +
                            '<li>高いわりに、まずい。→ Mahal, tetapi ternyata tidak enak.</li>' +
                            '<li>若いわりに、しっかりしている。→ Meskipun muda, ternyata cukup dewasa/bertanggung jawab.</li>' +
                            '<li>勉強したわりに、点数が低かった。→ Meskipun sudah belajar, nilainya ternyata rendah.</li>' +
                        '</ul>' +

                        '<h3>3. Perbedaan dengan 〜のに</h3>' +
                        '<ul>' +
                            '<li><strong>〜わりに:</strong> menekankan ketidaksesuaian dengan suatu standar atau ekspektasi.</li>' +
                            '<li><strong>〜のに:</strong> menekankan pertentangan atau hasil yang berlawanan dengan harapan pembicara.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> たくさん勉強したのに、試験に落ちました。</p>' +
                        '<p><em>Takusan benkyou shita noni, shiken ni ochimashita.</em></p>' +
                        '<p>Padahal sudah banyak belajar, tetapi gagal ujian.</p>' +

                        '<h3>4. Catatan JLPT N3</h3>' +
                        '<p>Jika terdapat standar atau kondisi tertentu yang digunakan untuk menilai apakah hasilnya sesuai atau tidak, <strong>〜わりに</strong> sering menjadi pilihan yang tepat.</p>' +

                    '</div>'
                },

                {
                    id: "n3-12",
                    title: "Pelajaran 12: Padahal / Meskipun Seharusnya (〜くせに)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Ketidaksesuaian dengan Nuansa Kritik (〜くせに)</h3>' +
                        '<p><strong>〜くせに</strong> digunakan untuk menunjukkan bahwa seseorang atau sesuatu berada dalam kondisi tertentu, tetapi melakukan atau menunjukkan sesuatu yang bertentangan dengan keadaan tersebut.</p>' +

                        '<p>Pola ini biasanya mengandung <strong>kritik, ketidakpuasan, celaan, atau rasa kesal</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja:</strong> Bentuk Biasa + くせに</li>' +
                            '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + くせに</li>' +
                            '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + くせに</li>' +
                            '<li><strong>Kata Benda:</strong> Kata Benda + の + くせに</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 何も知らないくせに、偉そうに話しています。</p>' +
                        '<p><em>Nani mo shiranai kuse ni, erasou ni hanashiteimasu.</em></p>' +
                        '<p>Padahal tidak tahu apa-apa, tetapi berbicara seolah-olah hebat.</p>' +

                        '<p><strong>Contoh:</strong> 子供のくせに、大人のような話し方をします。</p>' +
                        '<p><em>Kodomo no kuse ni, otona no you na hanashikata o shimasu.</em></p>' +
                        '<p>Padahal masih anak-anak, tetapi berbicara seperti orang dewasa.</p>' +

                        '<h3>2. Nuansa Emosional</h3>' +
                        '<p>Dibandingkan dengan <strong>〜のに</strong>, <strong>〜くせに</strong> terdengar lebih keras dan lebih negatif.</p>' +

                        '<p><strong>Contoh:</strong></p>' +
                        '<ul>' +
                            '<li>知っているのに、教えてくれません。<br>Padahal tahu, tetapi tidak mau memberitahu saya.</li>' +
                            '<li>知っているくせに、教えてくれません。<br>Padahal tahu, tetapi sengaja tidak mau memberitahu saya. <strong>(lebih bernuansa kesal)</strong></li>' +
                        '</ul>' +

                        '<h3>3. 〜くせに Tidak Selalu Ditujukan kepada Orang Lain</h3>' +
                        '<p>Pola ini juga dapat digunakan untuk mengkritik diri sendiri, meskipun nuansanya tetap menunjukkan ketidaksesuaian.</p>' +

                        '<p><strong>Contoh:</strong> 自分で言ったくせに、忘れてしまいました。</p>' +
                        '<p><em>Jibun de itta kuse ni, wasurete shimaimashita.</em></p>' +
                        '<p>Padahal saya sendiri yang mengatakannya, tetapi saya malah lupa.</p>' +

                        '<h3>4. Perbedaan 〜のに dan 〜くせに</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜のに</td>' +
                                    '<td>Pertentangan / kecewa / heran</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜くせに</td>' +
                                    '<td>Pertentangan + kritik / kesal / menyalahkan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika kalimat mempunyai nuansa <strong>menyalahkan atau mengkritik seseorang</strong>, perhatikan penggunaan <strong>〜くせに</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-13",
                    title: "Pelajaran 13: Hanya / Tidak Ada Pilihan Selain (〜しかない・〜ほかない)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Hanya Ada Satu Pilihan (〜しかない)</h3>' +
                        '<p><strong>〜しかない</strong> digunakan ketika pembicara menyatakan bahwa tidak ada pilihan lain selain melakukan sesuatu.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk Kamus + しかない</strong></p>' +

                        '<p><strong>Contoh:</strong> 電車がないので、歩いて行くしかありません。</p>' +
                        '<p><em>Densha ga nai node, aruite iku shika arimasen.</em></p>' +
                        '<p>Karena tidak ada kereta, tidak ada pilihan selain pergi berjalan kaki.</p>' +

                        '<p><strong>Contoh:</strong> もう時間がありません。急ぐしかないです。</p>' +
                        '<p><em>Mou jikan ga arimasen. Isogu shika nai desu.</em></p>' +
                        '<p>Sudah tidak ada waktu. Tidak ada pilihan selain bergegas.</p>' +

                        '<h3>2. Nuansa "Tidak Ada Pilihan Lain"</h3>' +
                        '<p>Pola ini sering digunakan ketika seseorang berada dalam keadaan terpaksa karena pilihan lain tidak tersedia.</p>' +

                        '<p><strong>Contoh:</strong> お金がないから、今は我慢するしかない。</p>' +
                        '<p><em>Okane ga nai kara, ima wa gaman suru shika nai.</em></p>' +
                        '<p>Karena tidak punya uang, sekarang tidak ada pilihan selain bersabar.</p>' +

                        '<h3>3. 〜ほかない</h3>' +
                        '<p><strong>〜ほかない</strong> mempunyai arti yang hampir sama dengan <strong>〜しかない</strong>, yaitu "tidak ada pilihan selain...". Pola ini terdengar lebih formal.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk Kamus + ほかない</strong></p>' +

                        '<p><strong>Contoh:</strong> この問題は自分で解決するほかありません。</p>' +
                        '<p><em>Kono mondai wa jibun de kaiketsu suru hoka arimasen.</em></p>' +
                        '<p>Tidak ada pilihan selain menyelesaikan masalah ini sendiri.</p>' +

                        '<h3>4. Perbedaan 〜しかない dan 〜ほかない</h3>' +
                        '<ul>' +
                            '<li><strong>〜しかない:</strong> umum digunakan dalam percakapan.</li>' +
                            '<li><strong>〜ほかない:</strong> lebih formal dan sering muncul dalam tulisan.</li>' +
                            '<li>Keduanya menunjukkan bahwa <strong>pilihan lain tidak tersedia</strong>.</li>' +
                        '</ul>' +

                        '<h3>5. Jangan Tertukar dengan 〜だけ</h3>' +
                        '<p><strong>〜だけ</strong> berarti "hanya", sedangkan <strong>〜しか〜ない</strong> memberikan penekanan bahwa jumlah atau pilihan tersebut terbatas.</p>' +

                        '<p><strong>Contoh:</strong></p>' +
                        '<ul>' +
                            '<li>水だけ飲みます。<br>Saya hanya minum air.</li>' +
                            '<li>水しか飲みません。<br>Saya tidak minum apa pun selain air.</li>' +
                        '</ul>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jika konteksnya adalah <strong>terpaksa memilih satu tindakan karena tidak ada pilihan lain</strong>, gunakan pola <strong>〜しかない / 〜ほかない</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-14",
                    title: "Pelajaran 14: Memutuskan Sendiri & Diputuskan (〜ことにする・〜ことになる)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Memutuskan untuk Melakukan Sesuatu (〜ことにする)</h3>' +
                        '<p><strong>〜ことにする</strong> digunakan ketika pembicara sendiri membuat keputusan untuk melakukan atau tidak melakukan sesuatu.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Melakukan:</strong> Kata Kerja Bentuk Kamus + ことにする</li>' +
                            '<li><strong>Tidak melakukan:</strong> Kata Kerja Bentuk ない + ことにする</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 毎日日本語を勉強することにしました。</p>' +
                        '<p><em>Mainichi Nihongo o benkyou suru koto ni shimashita.</em></p>' +
                        '<p>Saya memutuskan untuk belajar bahasa Jepang setiap hari.</p>' +

                        '<p><strong>Contoh:</strong> 健康のために、タバコを吸わないことにしました。</p>' +
                        '<p><em>Kenkou no tame ni, tabako o suwanai koto ni shimashita.</em></p>' +
                        '<p>Demi kesehatan, saya memutuskan untuk tidak merokok.</p>' +

                        '<h3>2. Keputusan yang Sudah Menjadi Kebiasaan (〜ことにしている)</h3>' +
                        '<p><strong>〜ことにしている</strong> digunakan untuk menunjukkan keputusan atau aturan pribadi yang terus dijalankan sebagai kebiasaan.</p>' +

                        '<p><strong>Contoh:</strong> 毎朝、新聞を読むことにしています。</p>' +
                        '<p><em>Maiasa, shinbun o yomu koto ni shiteimasu.</em></p>' +
                        '<p>Saya membiasakan diri membaca koran setiap pagi.</p>' +

                        '<h3>3. Diputuskan oleh Keadaan / Pihak Lain (〜ことになる)</h3>' +
                        '<p><strong>〜ことになる</strong> digunakan ketika suatu keputusan terjadi bukan semata-mata karena keputusan pembicara sendiri, melainkan karena keputusan organisasi, orang lain, aturan, atau keadaan.</p>' +

                        '<p><strong>Contoh:</strong> 来月、日本へ行くことになりました。</p>' +
                        '<p><em>Raigetsu, Nihon e iku koto ni narimashita.</em></p>' +
                        '<p>Sudah diputuskan bahwa saya akan pergi ke Jepang bulan depan.</p>' +

                        '<p><strong>Contoh:</strong> 会議は来週行うことになりました。</p>' +
                        '<p><em>Kaigi wa raishuu okonau koto ni narimashita.</em></p>' +
                        '<p>Sudah diputuskan bahwa rapat akan diadakan minggu depan.</p>' +

                        '<h3>4. Menjadi Kebiasaan / Aturan (〜ことになっている)</h3>' +
                        '<p><strong>〜ことになっている</strong> menunjukkan aturan, ketentuan, atau keadaan yang sudah ditetapkan dan masih berlaku.</p>' +

                        '<p><strong>Contoh:</strong> この会社では、毎週月曜日に会議をすることになっています。</p>' +
                        '<p><em>Kono kaisha dewa, maishuu getsuyoubi ni kaigi o suru koto ni natteimasu.</em></p>' +
                        '<p>Di perusahaan ini, sudah ditetapkan bahwa rapat diadakan setiap hari Senin.</p>' +

                        '<h3>5. Perbedaan 〜ことにする dan 〜ことになる</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ことにする</td>' +
                                    '<td>Saya/kami memutuskan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ことにしている</td>' +
                                    '<td>Saya menjadikannya keputusan/kebiasaan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ことになる</td>' +
                                    '<td>Diputuskan / menjadi demikian</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ことになっている</td>' +
                                    '<td>Sudah menjadi aturan/ketentuan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan siapa yang menjadi sumber keputusan. Jika <strong>pembicara sendiri memutuskan</strong>, gunakan <strong>ことにする</strong>. Jika keputusan berasal dari pihak lain atau suatu keadaan, gunakan <strong>ことになる</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-15",
                    title: "Pelajaran 15: Perubahan Keputusan & Kebiasaan (〜ことになっている・〜ようにする)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Aturan atau Ketentuan yang Sudah Berlaku (〜ことになっている)</h3>' +
                        '<p><strong>〜ことになっている</strong> digunakan untuk menyatakan aturan, jadwal, keputusan resmi, atau ketentuan yang telah ditetapkan dan masih berlaku.</p>' +

                        '<p><strong>Contoh:</strong> この学校では、学生は制服を着ることになっています。</p>' +
                        '<p><em>Kono gakkou dewa, gakusei wa seifuku o kiru koto ni natteimasu.</em></p>' +
                        '<p>Di sekolah ini, siswa diwajibkan memakai seragam.</p>' +

                        '<p><strong>Contoh:</strong> 会議は午後3時から始まることになっています。</p>' +
                        '<p><em>Kaigi wa gogo san-ji kara hajimaru koto ni natteimasu.</em></p>' +
                        '<p>Rapat sudah dijadwalkan mulai pukul 3 sore.</p>' +

                        '<h3>2. Berusaha Membiasakan Diri (〜ようにする)</h3>' +
                        '<p><strong>〜ようにする</strong> digunakan ketika seseorang berusaha melakukan atau tidak melakukan sesuatu secara sadar dan terus-menerus.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Melakukan:</strong> Kata Kerja Bentuk Kamus + ようにする</li>' +
                            '<li><strong>Tidak melakukan:</strong> Kata Kerja Bentuk ない + ようにする</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 毎日、日本語を話すようにしています。</p>' +
                        '<p><em>Mainichi, Nihongo o hanasu you ni shiteimasu.</em></p>' +
                        '<p>Saya berusaha membiasakan diri berbicara bahasa Jepang setiap hari.</p>' +

                        '<p><strong>Contoh:</strong> 夜は遅くまで起きないようにしています。</p>' +
                        '<p><em>Yoru wa osoku made okinai you ni shiteimasu.</em></p>' +
                        '<p>Saya berusaha untuk tidak tidur terlalu larut malam.</p>' +

                        '<h3>3. Perubahan Kebiasaan Secara Bertahap (〜ようになる)</h3>' +
                        '<p><strong>〜ようになる</strong> digunakan ketika terjadi perubahan sehingga seseorang mulai dapat melakukan sesuatu, mulai melakukan sesuatu, atau berhenti melakukan sesuatu.</p>' +

                        '<p><strong>Contoh:</strong> 日本語が話せるようになりました。</p>' +
                        '<p><em>Nihongo ga hanaseru you ni narimashita.</em></p>' +
                        '<p>Saya sudah menjadi bisa berbicara bahasa Jepang.</p>' +

                        '<p><strong>Contoh:</strong> 毎朝、早く起きるようになりました。</p>' +
                        '<p><em>Maiasa, hayaku okiru you ni narimashita.</em></p>' +
                        '<p>Saya sekarang mulai terbiasa bangun pagi setiap hari.</p>' +

                        '<h3>4. Perbedaan 〜ようにする dan 〜ようになる</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ようにする</td>' +
                                    '<td>Berusaha secara sadar</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ようにしている</td>' +
                                    '<td>Terus berusaha / membiasakan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ようになる</td>' +
                                    '<td>Menjadi / mulai mengalami perubahan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ようになっている</td>' +
                                    '<td>Sudah berada dalam kondisi demikian</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Perbandingan dengan 〜ことにする</h3>' +
                        '<p><strong>〜ことにする</strong> menekankan keputusan, sedangkan <strong>〜ようにする</strong> menekankan usaha untuk melakukan atau menghindari suatu tindakan.</p>' +

                        '<p><strong>Contoh:</strong></p>' +
                        '<ul>' +
                            '<li>毎日勉強することにしました。<br>Saya memutuskan untuk belajar setiap hari.</li>' +
                            '<li>毎日勉強するようにしています。<br>Saya berusaha membiasakan diri belajar setiap hari.</li>' +
                        '</ul>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan apakah kalimat menunjukkan <strong>keputusan</strong>, <strong>usaha</strong>, atau <strong>perubahan keadaan</strong>. Ini membantu membedakan <strong>ことにする・ようにする・ようになる</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-16",
                    title: "Pelajaran 16: Tujuan / Agar Dapat (〜ように・〜ようとする)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Tujuan dengan 〜ように</h3>' +
                        '<p><strong>〜ように</strong> digunakan untuk menyatakan tujuan yang ingin dicapai, terutama ketika hasil yang diinginkan berupa kemampuan, keadaan, perubahan, atau sesuatu yang tidak sepenuhnya dapat dikendalikan oleh pelaku.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Kamus:</strong> + ように</li>' +
                            '<li><strong>Kata Kerja Bentuk ない:</strong> + ように</li>' +
                            '<li><strong>Kata Kerja Potensial:</strong> + ように</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 日本語が上手に話せるように、毎日練習しています。</p>' +
                        '<p><em>Nihongo ga jouzu ni hanaseru you ni, mainichi renshuu shiteimasu.</em></p>' +
                        '<p>Saya berlatih setiap hari agar dapat berbicara bahasa Jepang dengan baik.</p>' +

                        '<p><strong>Contoh:</strong> 忘れないように、メモしてください。</p>' +
                        '<p><em>Wasurenai you ni, memo shite kudasai.</em></p>' +
                        '<p>Tolong catat agar tidak lupa.</p>' +

                        '<h3>2. Perbedaan 〜ように dan 〜ために</h3>' +
                        '<p>Kedua pola dapat diterjemahkan sebagai "agar" atau "untuk", tetapi penggunaannya berbeda.</p>' +

                        '<ul>' +
                            '<li><strong>〜ために:</strong> tujuan yang dilakukan secara sadar dan langsung oleh pelaku.</li>' +
                            '<li><strong>〜ように:</strong> tujuan berupa kemampuan, kondisi, atau hasil yang ingin dicapai.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh 〜ために:</strong> 日本へ行くために、お金を貯めています。</p>' +
                        '<p><em>Nihon e iku tame ni, okane o tameteimasu.</em></p>' +
                        '<p>Saya menabung untuk pergi ke Jepang.</p>' +

                        '<p><strong>Contoh 〜ように:</strong> 日本語が話せるように、勉強しています。</p>' +
                        '<p><em>Nihongo ga hanaseru you ni, benkyou shiteimasu.</em></p>' +
                        '<p>Saya belajar agar bisa berbicara bahasa Jepang.</p>' +

                        '<h3>3. Berusaha Melakukan Sesuatu (〜ようとする)</h3>' +
                        '<p><strong>〜ようとする</strong> digunakan untuk menyatakan bahwa seseorang <strong>berusaha melakukan sesuatu, mencoba melakukan sesuatu, atau hendak melakukan sesuatu</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk Volisional + とする</strong></p>' +

                        '<p><strong>Contoh:</strong> 彼は何か言おうとしています。</p>' +
                        '<p><em>Kare wa nanika iou to shiteimasu.</em></p>' +
                        '<p>Dia sedang mencoba mengatakan sesuatu.</p>' +

                        '<p><strong>Contoh:</strong> ドアを開けようとしましたが、開きませんでした。</p>' +
                        '<p><em>Doa o akeyou to shimashita ga, akimasen deshita.</em></p>' +
                        '<p>Saya mencoba membuka pintu, tetapi pintunya tidak terbuka.</p>' +

                        '<h3>4. Hampir Melakukan Sesuatu</h3>' +
                        '<p><strong>〜ようとする</strong> juga dapat menunjukkan seseorang sedang hendak melakukan sesuatu pada saat tertentu.</p>' +

                        '<p><strong>Contoh:</strong> 寝ようとしたとき、電話が鳴りました。</p>' +
                        '<p><em>Neyou to shita toki, denwa ga narimashita.</em></p>' +
                        '<p>Saat saya hendak tidur, telepon berbunyi.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jangan tertukar antara <strong>〜ようにする</strong> dan <strong>〜ようとする</strong>.</p>' +
                        '<ul>' +
                            '<li><strong>〜ようにする:</strong> berusaha membiasakan diri.</li>' +
                            '<li><strong>〜ようとする:</strong> mencoba / hendak melakukan.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-17",
                    title: "Pelajaran 17: Mencoba / Percobaan Melakukan Sesuatu (〜てみる・〜てみせる)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Mencoba Melakukan Sesuatu (〜てみる)</h3>' +
                        '<p><strong>〜てみる</strong> digunakan ketika seseorang mencoba melakukan suatu tindakan untuk mengetahui hasil atau pengalaman yang diperoleh.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk て + みる</strong></p>' +

                        '<p><strong>Contoh:</strong> この料理を食べてみてください。</p>' +
                        '<p><em>Kono ryouri o tabete mite kudasai.</em></p>' +
                        '<p>Silakan coba makan masakan ini.</p>' +

                        '<p><strong>Contoh:</strong> 日本へ行ったら、富士山を見てみたいです。</p>' +
                        '<p><em>Nihon e ittara, Fujisan o mite mitai desu.</em></p>' +
                        '<p>Kalau pergi ke Jepang, saya ingin mencoba melihat Gunung Fuji.</p>' +

                        '<h3>2. Bentuk Masa Lalu 〜てみた</h3>' +
                        '<p><strong>〜てみました</strong> menunjukkan bahwa pembicara sudah mencoba melakukan sesuatu.</p>' +

                        '<p><strong>Contoh:</strong> 新しいアプリを使ってみました。</p>' +
                        '<p><em>Atarashii apuri o tsukatte mimashita.</em></p>' +
                        '<p>Saya sudah mencoba menggunakan aplikasi baru.</p>' +

                        '<h3>3. Bertekad Membuktikan Kemampuan (〜てみせる)</h3>' +
                        '<p><strong>〜てみせる</strong> digunakan ketika pembicara menunjukkan tekad kuat untuk melakukan sesuatu dan membuktikan bahwa ia mampu melakukannya.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk て + みせる</strong></p>' +

                        '<p><strong>Contoh:</strong> 必ず試験に合格してみせます。</p>' +
                        '<p><em>Kanarazu shiken ni goukaku shite misemasu.</em></p>' +
                        '<p>Saya pasti akan lulus ujian, saya akan membuktikannya.</p>' +

                        '<p><strong>Contoh:</strong> 一人でこの仕事をやってみせます。</p>' +
                        '<p><em>Hitori de kono shigoto o yatte misemasu.</em></p>' +
                        '<p>Saya akan mengerjakan pekerjaan ini sendiri dan membuktikan bahwa saya bisa.</p>' +

                        '<h3>4. Perbedaan 〜てみる dan 〜てみせる</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜てみる</td>' +
                                    '<td>Mencoba melakukan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜てみせる</td>' +
                                    '<td>Bertekad melakukan dan membuktikan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika kalimat menunjukkan sekadar <strong>percobaan</strong>, gunakan <strong>〜てみる</strong>. Jika menunjukkan <strong>tekad kuat untuk membuktikan kemampuan</strong>, gunakan <strong>〜てみせる</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-18",
                    title: "Pelajaran 18: Seolah-olah / Seperti (〜ような・〜ように)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menjelaskan Kemiripan dengan 〜ような</h3>' +
                        '<p><strong>〜ような</strong> digunakan untuk menjelaskan bahwa sesuatu menyerupai atau memiliki karakteristik seperti sesuatu yang lain. Karena diikuti kata benda, bentuk ini berfungsi sebagai penjelas kata benda.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Biasa + ような + Kata Benda</strong></li>' +
                            '<li><strong>Kata Sifat-i + ような + Kata Benda</strong></li>' +
                            '<li><strong>Kata Sifat-na + な + ような + Kata Benda</strong></li>' +
                            '<li><strong>Kata Benda + の + ような + Kata Benda</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 彼は天使のような人です。</p>' +
                        '<p><em>Kare wa tenshi no you na hito desu.</em></p>' +
                        '<p>Dia adalah orang yang seperti malaikat.</p>' +

                        '<p><strong>Contoh:</strong> 夢のような生活をしています。</p>' +
                        '<p><em>Yume no you na seikatsu o shiteimasu.</em></p>' +
                        '<p>Saya menjalani kehidupan seperti mimpi.</p>' +

                        '<h3>2. Menjelaskan Cara dengan 〜ように</h3>' +
                        '<p><strong>〜ように</strong> digunakan ketika menerangkan bagaimana suatu tindakan dilakukan, dengan makna "seperti..." atau "dengan cara seperti...".</p>' +

                        '<p><strong>Contoh:</strong> 私がやるように、やってください。</p>' +
                        '<p><em>Watashi ga yaru you ni, yatte kudasai.</em></p>' +
                        '<p>Tolong lakukan seperti yang saya lakukan.</p>' +

                        '<p><strong>Contoh:</strong> 先生が説明したように、答えてください。</p>' +
                        '<p><em>Sensei ga setsumei shita you ni, kotaete kudasai.</em></p>' +
                        '<p>Tolong jawab seperti yang dijelaskan guru.</p>' +

                        '<h3>3. 〜ようだ sebagai "Sepertinya"</h3>' +
                        '<p><strong>〜ようだ</strong> digunakan untuk menyatakan dugaan berdasarkan informasi yang diperoleh melalui pengamatan, keadaan, atau bukti.</p>' +

                        '<p><strong>Contoh:</strong> 外は雨が降っているようです。</p>' +
                        '<p><em>Soto wa ame ga futteiru you desu.</em></p>' +
                        '<p>Sepertinya di luar sedang hujan.</p>' +

                        '<h3>4. Perbedaan 〜ようだ dan 〜そうだ</h3>' +
                        '<ul>' +
                            '<li><strong>〜そうだ:</strong> dugaan dari kesan langsung atau informasi yang diperoleh dari sumber lain, tergantung jenis そうだ.</li>' +
                            '<li><strong>〜ようだ:</strong> dugaan berdasarkan pengamatan, bukti, atau keadaan yang dianalisis.</li>' +
                        '</ul>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan fungsi <strong>ような</strong> dan <strong>ように</strong>. Jika setelahnya terdapat <strong>kata benda</strong>, gunakan <strong>ような</strong>. Jika menerangkan tindakan atau cara, gunakan <strong>ように</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-19",
                    title: "Pelajaran 19: Seperti / Seolah-olah (〜みたいな・〜みたいに)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Kemiripan dengan 〜みたいだ</h3>' +
                        '<p><strong>〜みたいだ</strong> mempunyai fungsi yang mirip dengan <strong>〜ようだ</strong>, yaitu menyatakan bahwa sesuatu tampak atau terasa seperti sesuatu yang lain.</p>' +
                        '<p>Namun, <strong>〜みたい</strong> lebih sering digunakan dalam percakapan dan terdengar lebih santai.</p>' +

                        '<p><strong>Contoh:</strong> あの人は先生みたいです。</p>' +
                        '<p><em>Ano hito wa sensei mitai desu.</em></p>' +
                        '<p>Orang itu seperti guru.</p>' +

                        '<p><strong>Contoh:</strong> 今日は夏みたいに暑いです。</p>' +
                        '<p><em>Kyou wa natsu mitai ni atsui desu.</em></p>' +
                        '<p>Hari ini panas seperti musim panas.</p>' +

                        '<h3>2. 〜みたいな + Kata Benda</h3>' +
                        '<p><strong>〜みたいな</strong> digunakan untuk menerangkan kata benda dengan makna "seperti...".</p>' +

                        '<p><strong>Contoh:</strong> 彼は子供みたいな人です。</p>' +
                        '<p><em>Kare wa kodomo mitai na hito desu.</em></p>' +
                        '<p>Dia adalah orang yang seperti anak kecil.</p>' +

                        '<p><strong>Contoh:</strong> 夢みたいな話ですね。</p>' +
                        '<p><em>Yume mitai na hanashi desu ne.</em></p>' +
                        '<p>Cerita yang seperti mimpi, ya.</p>' +

                        '<h3>3. 〜みたいに + Kata Kerja / Kata Sifat</h3>' +
                        '<p><strong>〜みたいに</strong> digunakan untuk menerangkan cara melakukan sesuatu atau keadaan yang menyerupai sesuatu.</p>' +

                        '<p><strong>Contoh:</strong> 鳥みたいに空を飛びたいです。</p>' +
                        '<p><em>Tori mitai ni sora o tobitai desu.</em></p>' +
                        '<p>Saya ingin terbang di langit seperti burung.</p>' +

                        '<p><strong>Contoh:</strong> 彼女は日本人みたいに日本語を話します。</p>' +
                        '<p><em>Kanojo wa Nihonjin mitai ni Nihongo o hanashimasu.</em></p>' +
                        '<p>Dia berbicara bahasa Jepang seperti orang Jepang.</p>' +

                        '<h3>4. Perbedaan 〜ようだ dan 〜みたいだ</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ようだ</td>' +
                                    '<td>Lebih formal / netral</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜みたいだ</td>' +
                                    '<td>Lebih santai / percakapan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan Penting</h3>' +
                        '<p>Dalam percakapan sehari-hari, <strong>みたい</strong> sangat umum. Namun, dalam tulisan formal atau situasi resmi, <strong>ようだ</strong> biasanya lebih sesuai.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Hafalkan tiga bentuk berikut:</p>' +
                        '<ul>' +
                            '<li><strong>〜みたいだ:</strong> seperti / sepertinya.</li>' +
                            '<li><strong>〜みたいな + N:</strong> seperti + kata benda.</li>' +
                            '<li><strong>〜みたいに + V/Adj:</strong> seperti / dengan cara seperti.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-20",
                    title: "Pelajaran 20: Bahkan / Tidak Hanya (〜さえ・〜まで・〜ばかり)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Bahkan" dengan 〜さえ</h3>' +
                        '<p><strong>〜さえ</strong> digunakan untuk menunjukkan sesuatu yang dianggap paling ekstrem atau tidak terduga. Jika hal yang ekstrem saja terjadi, maka hal lain yang lebih umum tentu juga terjadi.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Benda + さえ</strong></li>' +
                            '<li><strong>Kata Benda + でさえ</strong></li>' +
                            '<li><strong>Kata Kerja Bentuk ます tanpa ます + さえすれば</strong> dalam pola tertentu.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 子供でさえ知っています。</p>' +
                        '<p><em>Kodomo de sae shitteimasu.</em></p>' +
                        '<p>Bahkan anak-anak pun mengetahuinya.</p>' +

                        '<p><strong>Contoh:</strong> 名前さえ書けば、申し込めます。</p>' +
                        '<p><em>Namae sae kakeba, moushikome masu.</em></p>' +
                        '<p>Asalkan menulis nama saja, Anda dapat mendaftar.</p>' +

                        '<h3>2. Menyatakan "Sampai / Bahkan" dengan 〜まで</h3>' +
                        '<p><strong>〜まで</strong> dapat digunakan untuk menekankan bahwa sesuatu yang tidak biasa atau di luar dugaan juga termasuk.</p>' +

                        '<p><strong>Contoh:</strong> 先生まで笑いました。</p>' +
                        '<p><em>Sensei made waraimashita.</em></p>' +
                        '<p>Bahkan guru pun tertawa.</p>' +

                        '<p><strong>Contoh:</strong> 彼は自分の名前まで忘れてしまいました。</p>' +
                        '<p><em>Kare wa jibun no namae made wasurete shimaimashita.</em></p>' +
                        '<p>Dia bahkan sampai lupa namanya sendiri.</p>' +

                        '<h3>3. Menunjukkan Sesuatu yang Terus Bertambah dengan 〜ばかり</h3>' +
                        '<p><strong>〜ばかり</strong> dapat digunakan untuk menunjukkan bahwa sesuatu hanya melakukan satu hal secara berulang atau terus bertambah dalam satu arah.</p>' +

                        '<p><strong>Contoh:</strong> 最近、物価は上がるばかりです。</p>' +
                        '<p><em>Saikin, bukka wa agaru bakari desu.</em></p>' +
                        '<p>Akhir-akhir ini harga barang terus naik.</p>' +

                        '<p><strong>Contoh:</strong> 仕事が増えるばかりで、全然減りません。</p>' +
                        '<p><em>Shigoto ga fueru bakari de, zenzen herimasen.</em></p>' +
                        '<p>Pekerjaan terus bertambah dan sama sekali tidak berkurang.</p>' +

                        '<h3>4. Perbedaan 〜さえ dan 〜まで</h3>' +
                        '<ul>' +
                            '<li><strong>〜さえ:</strong> menekankan sesuatu yang ekstrem sebagai contoh.</li>' +
                            '<li><strong>〜まで:</strong> menekankan bahwa sesuatu yang tidak terduga pun ikut termasuk.</li>' +
                        '</ul>' +

                        '<h3>5. Pola Penting 〜さえ〜ば</h3>' +
                        '<p><strong>〜さえ〜ば</strong> berarti <strong>"asal..., maka..."</strong>. Pembicara menganggap satu syarat saja sudah cukup untuk mencapai hasil.</p>' +

                        '<p><strong>Contoh:</strong> お金さえあれば、何でも買えます。</p>' +
                        '<p><em>Okane sae areba, nandemo kaemasu.</em></p>' +
                        '<p>Asalkan ada uang, saya bisa membeli apa saja.</p>' +

                        '<p><strong>Contoh:</strong> 健康でさえあれば、幸せです。</p>' +
                        '<p><em>Kenkou de sae areba, shiawase desu.</em></p>' +
                        '<p>Asalkan sehat, saya sudah bahagia.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan fungsi masing-masing:</p>' +
                        '<ul>' +
                            '<li><strong>〜さえ:</strong> bahkan / bahkan sampai.</li>' +
                            '<li><strong>〜まで:</strong> bahkan / sampai.</li>' +
                            '<li><strong>〜さえ〜ば:</strong> asalkan.</li>' +
                            '<li><strong>〜ばかり:</strong> hanya terus melakukan / terus bertambah.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-21",
                    title: "Pelajaran 21: Pasti / Tidak Mungkin (〜に違いない・〜に違いありません)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Keyakinan Kuat (〜に違いない)</h3>' +
                        '<p><strong>〜に違いない</strong> digunakan ketika pembicara sangat yakin bahwa sesuatu benar berdasarkan bukti, keadaan, atau pemikiran yang logis. Maknanya adalah <strong>"pasti...", "tidak salah lagi...", atau "sudah pasti..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Biasa + に違いない</strong></li>' +
                            '<li><strong>Kata Sifat-i + に違いない</strong></li>' +
                            '<li><strong>Kata Sifat-na + に違いない</strong></li>' +
                            '<li><strong>Kata Benda + に違いない</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> あの人は日本人に違いありません。</p>' +
                        '<p><em>Ano hito wa Nihonjin ni chigai arimasen.</em></p>' +
                        '<p>Orang itu pasti orang Jepang.</p>' +

                        '<p><strong>Contoh:</strong> 彼はもう帰ったに違いない。</p>' +
                        '<p><em>Kare wa mou kaetta ni chigai nai.</em></p>' +
                        '<p>Dia pasti sudah pulang.</p>' +

                        '<p><strong>Contoh:</strong> この料理はおいしいに違いありません。</p>' +
                        '<p><em>Kono ryouri wa oishii ni chigai arimasen.</em></p>' +
                        '<p>Masakan ini pasti enak.</p>' +

                        '<h3>2. Dasar Penggunaan 〜に違いない</h3>' +
                        '<p>Pola ini bukan sekadar dugaan biasa. Pembicara mempunyai keyakinan yang sangat kuat berdasarkan keadaan atau bukti yang ada.</p>' +

                        '<p><strong>Contoh:</strong> 電気がついています。誰かいるに違いありません。</p>' +
                        '<p><em>Denki ga tsuiteimasu. Dareka iru ni chigai arimasen.</em></p>' +
                        '<p>Lampunya menyala. Pasti ada seseorang di dalam.</p>' +

                        '<h3>3. Perbedaan dengan 〜はずです</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜はずです</td>' +
                                    '<td>Seharusnya / kemungkinan kuat berdasarkan alasan atau pengetahuan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に違いない</td>' +
                                    '<td>Sangat yakin / pasti berdasarkan keyakinan pembicara</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 彼は来るはずです。</p>' +
                        '<p>Dia seharusnya datang.</p>' +

                        '<p><strong>Contoh:</strong> 彼は来るに違いない。</p>' +
                        '<p>Dia pasti akan datang.</p>' +

                        '<h3>4. Bentuk Sopan</h3>' +
                        '<p>Dalam percakapan formal, bentuk <strong>〜に違いありません</strong> lebih sopan daripada <strong>〜に違いない</strong>.</p>' +

                        '<p><strong>Contoh:</strong> これは本物に違いありません。</p>' +
                        '<p><em>Kore wa honmono ni chigai arimasen.</em></p>' +
                        '<p>Ini pasti barang asli.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika soal menunjukkan adanya <strong>bukti kuat</strong> dan pembicara menyimpulkan "pasti", pola <strong>〜に違いない</strong> sangat mungkin menjadi jawaban.</p>' +

                    '</div>'
                },

                {
                    id: "n3-22",
                    title: "Pelajaran 22: Tidak Mungkin / Mustahil (〜はずがない・〜わけがない)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Tidak Mungkin" dengan 〜はずがない</h3>' +
                        '<p><strong>〜はずがない</strong> digunakan untuk menyatakan keyakinan kuat bahwa sesuatu <strong>tidak mungkin benar atau tidak mungkin terjadi</strong> berdasarkan alasan yang logis.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Biasa + はずがない</strong></li>' +
                            '<li><strong>Kata Sifat-i + はずがない</strong></li>' +
                            '<li><strong>Kata Sifat-na + な + はずがない</strong></li>' +
                            '<li><strong>Kata Benda + の + はずがない</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 彼がそんなことをするはずがありません。</p>' +
                        '<p><em>Kare ga sonna koto o suru hazu ga arimasen.</em></p>' +
                        '<p>Dia tidak mungkin melakukan hal seperti itu.</p>' +

                        '<p><strong>Contoh:</strong> 田中さんがそんな簡単な問題を間違えるはずがない。</p>' +
                        '<p><em>Tanaka-san ga sonna kantan na mondai o machigaeru hazu ga nai.</em></p>' +
                        '<p>Tanaka tidak mungkin salah menjawab soal semudah itu.</p>' +

                        '<h3>2. Menyatakan "Tidak Mungkin" dengan 〜わけがない</h3>' +
                        '<p><strong>〜わけがない</strong> juga berarti "tidak mungkin", tetapi sering digunakan untuk menyangkal sesuatu dengan keyakinan yang sangat kuat.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Biasa + わけがない</strong></li>' +
                            '<li><strong>Kata Sifat-i + わけがない</strong></li>' +
                            '<li><strong>Kata Sifat-na + な + わけがない</strong></li>' +
                            '<li><strong>Kata Benda + の + わけがない</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> そんなことが本当なわけがない。</p>' +
                        '<p><em>Sonna koto ga hontou na wake ga nai.</em></p>' +
                        '<p>Hal seperti itu tidak mungkin benar.</p>' +

                        '<p><strong>Contoh:</strong> 彼が試験に落ちるわけがありません。</p>' +
                        '<p><em>Kare ga shiken ni ochiru wake ga arimasen.</em></p>' +
                        '<p>Dia tidak mungkin gagal dalam ujian.</p>' +

                        '<h3>3. Perbedaan 〜はずがない dan 〜わけがない</h3>' +
                        '<p>Keduanya sangat mirip, tetapi terdapat perbedaan nuansa.</p>' +

                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜はずがない</td>' +
                                    '<td>Tidak mungkin berdasarkan logika, rencana, atau informasi</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜わけがない</td>' +
                                    '<td>Penolakan kuat terhadap kemungkinan tersebut</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>4. Perbandingan dengan 〜に違いない</h3>' +
                        '<p>Perhatikan arah maknanya:</p>' +
                        '<ul>' +
                            '<li><strong>〜に違いない:</strong> pasti benar.</li>' +
                            '<li><strong>〜はずがない:</strong> seharusnya tidak mungkin.</li>' +
                            '<li><strong>〜わけがない:</strong> sama sekali tidak mungkin.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 彼は犯人に違いない。</p>' +
                        '<p>Dia pasti pelakunya.</p>' +

                        '<p><strong>Contoh:</strong> 彼が犯人のはずがない。</p>' +
                        '<p>Dia tidak mungkin pelakunya.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan bentuk sebelum pola. Untuk <strong>kata sifat-na</strong> gunakan <strong>な</strong>, sedangkan untuk <strong>kata benda</strong> gunakan <strong>の</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-23",
                    title: "Pelajaran 23: Tidak Bisa / Tidak Boleh Menghindari (〜わけにはいかない)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Tidak Bisa" Karena Tanggung Jawab (〜わけにはいかない)</h3>' +
                        '<p><strong>〜わけにはいかない</strong> digunakan ketika seseorang sebenarnya ingin atau mungkin melakukan sesuatu, tetapi <strong>tidak dapat melakukannya karena alasan sosial, moral, tanggung jawab, aturan, atau keadaan</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk Kamus + わけにはいかない</strong></p>' +

                        '<p><strong>Contoh:</strong> 明日は試験なので、休むわけにはいきません。</p>' +
                        '<p><em>Ashita wa shiken nanode, yasumu wake ni wa ikimasen.</em></p>' +
                        '<p>Karena besok ujian, saya tidak bisa begitu saja mengambil libur.</p>' +

                        '<p><strong>Contoh:</strong> 約束したので、行かないわけにはいきません。</p>' +
                        '<p><em>Yakusoku shita node, ikanai wake ni wa ikimasen.</em></p>' +
                        '<p>Karena sudah berjanji, saya tidak mungkin tidak pergi.</p>' +

                        '<h3>2. Nuansa Tanggung Jawab</h3>' +
                        '<p>Pola ini berbeda dari sekadar "tidak bisa" secara kemampuan.</p>' +

                        '<p><strong>Contoh kemampuan:</strong> 日本語が話せません。</p>' +
                        '<p>Saya tidak bisa berbicara bahasa Jepang.</p>' +

                        '<p><strong>Contoh tanggung jawab:</strong> 仕事があるので、帰るわけにはいきません。</p>' +
                        '<p>Saya punya pekerjaan, jadi saya tidak bisa pulang begitu saja.</p>' +

                        '<h3>3. Menyatakan "Tidak Bisa Tidak Melakukan" dengan 〜ないわけにはいかない</h3>' +
                        '<p>Bentuk <strong>〜ないわけにはいかない</strong> mempunyai makna bahwa seseorang <strong>harus melakukan sesuatu</strong> karena tanggung jawab atau keadaan.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk ない + わけにはいかない</strong></p>' +

                        '<p><strong>Contoh:</strong> 明日は大切な会議があるので、行かないわけにはいきません。</p>' +
                        '<p><em>Ashita wa taisetsu na kaigi ga aru node, ikanai wake ni wa ikimasen.</em></p>' +
                        '<p>Karena besok ada rapat penting, saya harus pergi.</p>' +

                        '<p><strong>Contoh:</strong> お世話になった人なので、お礼を言わないわけにはいきません。</p>' +
                        '<p><em>Osewa ni natta hito nanode, orei o iwanai wake ni wa ikimasen.</em></p>' +
                        '<p>Karena dia orang yang telah banyak membantu saya, saya harus mengucapkan terima kasih.</p>' +

                        '<h3>4. Perbedaan Kedua Bentuk</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜わけにはいかない</td>' +
                                    '<td>Tidak bisa melakukan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ないわけにはいかない</td>' +
                                    '<td>Tidak bisa tidak melakukan → harus melakukan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika konteks soal menunjukkan <strong>tanggung jawab, janji, aturan, kewajiban, atau pertimbangan sosial</strong>, jangan langsung memilih pola kemampuan seperti <strong>〜できない</strong>. Pertimbangkan <strong>〜わけにはいかない</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-24",
                    title: "Pelajaran 24: Seharusnya / Memang Begitu (〜ものだ)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan Hal yang Umum atau Sewajarnya (〜ものだ)</h3>' +
                        '<p><strong>〜ものだ</strong> memiliki beberapa fungsi. Salah satu penggunaan pentingnya adalah menyatakan sesuatu yang dianggap <strong>normal, umum, wajar, atau merupakan sifat yang biasa terjadi</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk Biasa + ものだ</strong></p>' +

                        '<p><strong>Contoh:</strong> 人間は誰でも間違えるものです。</p>' +
                        '<p><em>Ningen wa daredemo machigaeru mono desu.</em></p>' +
                        '<p>Manusia itu wajar kalau melakukan kesalahan.</p>' +

                        '<p><strong>Contoh:</strong> 子供は元気に遊ぶものです。</p>' +
                        '<p><em>Kodomo wa genki ni asobu mono desu.</em></p>' +
                        '<p>Anak-anak memang sewajarnya bermain dengan aktif.</p>' +

                        '<h3>2. Menyatakan Kenangan atau Nostalgia</h3>' +
                        '<p><strong>〜ものだ</strong> juga digunakan untuk mengingat kembali kebiasaan atau pengalaman masa lalu dengan nuansa nostalgia.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk た + ものだ</strong></p>' +

                        '<p><strong>Contoh:</strong> 子供のころ、よく川で遊んだものです。</p>' +
                        '<p><em>Kodomo no koro, yoku kawa de asonda mono desu.</em></p>' +
                        '<p>Ketika masih kecil, saya dulu sering bermain di sungai.</p>' +

                        '<p><strong>Contoh:</strong> 学生のころは毎日遅くまで勉強したものです。</p>' +
                        '<p><em>Gakusei no koro wa mainichi osoku made benkyou shita mono desu.</em></p>' +
                        '<p>Ketika masih menjadi mahasiswa, saya dulu belajar sampai larut setiap hari.</p>' +

                        '<h3>3. Menyatakan Nasihat atau Teguran</h3>' +
                        '<p><strong>〜ものだ</strong> juga dapat digunakan untuk menyampaikan sesuatu yang dianggap seharusnya dilakukan atau merupakan aturan umum.</p>' +

                        '<p><strong>Contoh:</strong> 人の話はよく聞くものです。</p>' +
                        '<p><em>Hito no hanashi wa yoku kiku mono desu.</em></p>' +
                        '<p>Seharusnya kita mendengarkan pembicaraan orang dengan baik.</p>' +

                        '<h3>4. Perbedaan 〜ものだ dan 〜べきだ</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ものだ</td>' +
                                    '<td>Sewajarnya / memang begitu / kebiasaan umum</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜べきだ</td>' +
                                    '<td>Seharusnya / kewajiban atau nasihat yang lebih tegas</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan Penting</h3>' +
                        '<p>Jangan menganggap semua <strong>ものだ</strong> berarti "seharusnya". Maknanya bergantung pada konteks.</p>' +

                        '<ul>' +
                            '<li><strong>Vる + ものだ:</strong> sesuatu yang wajar atau umum.</li>' +
                            '<li><strong>Vた + ものだ:</strong> kebiasaan atau kenangan masa lalu.</li>' +
                        '</ul>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jika terdapat konteks seperti <strong>子供のころ, 昔, 学生のころ</strong> dan membicarakan kebiasaan masa lalu, perhatikan kemungkinan penggunaan <strong>〜たものだ</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-25",
                    title: "Pelajaran 25: Seharusnya / Sebaiknya (〜べきだ・〜べきではない)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Seharusnya" dengan 〜べきだ</h3>' +
                        '<p><strong>〜べきだ</strong> digunakan untuk menyatakan bahwa seseorang <strong>seharusnya melakukan sesuatu</strong> berdasarkan norma, tanggung jawab, pemikiran pembicara, atau sesuatu yang dianggap benar.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja Bentuk Kamus + べきだ</strong></p>' +

                        '<p><strong>Contoh:</strong> 約束は守るべきです。</p>' +
                        '<p><em>Yakusoku wa mamoru beki desu.</em></p>' +
                        '<p>Janji seharusnya ditepati.</p>' +

                        '<p><strong>Contoh:</strong> 学生はもっと勉強するべきです。</p>' +
                        '<p><em>Gakusei wa motto benkyou suru beki desu.</em></p>' +
                        '<p>Pelajar seharusnya belajar lebih banyak.</p>' +

                        '<h3>2. Bentuk Negatif 〜べきではない</h3>' +
                        '<p><strong>〜べきではない</strong> digunakan untuk menyatakan bahwa sesuatu <strong>seharusnya tidak dilakukan</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 人の悪口を言うべきではありません。</p>' +
                        '<p><em>Hito no waruguchi o iu beki dewa arimasen.</em></p>' +
                        '<p>Kita seharusnya tidak membicarakan keburukan orang lain.</p>' +

                        '<p><strong>Contoh:</strong> 大切なことを忘れるべきではありません。</p>' +
                        '<p><em>Taisetsu na koto o wasureru beki dewa arimasen.</em></p>' +
                        '<p>Kita seharusnya tidak melupakan hal-hal penting.</p>' +

                        '<h3>3. Bentuk Khusus する</h3>' +
                        '<p>Untuk kata kerja <strong>する</strong>, bentuk <strong>するべき</strong> dan <strong>すべき</strong> sama-sama dapat digunakan.</p>' +

                        '<p><strong>Contoh:</strong> 自分で考えるべきです。</p>' +
                        '<p><em>Jibun de kangaeru beki desu.</em></p>' +
                        '<p>Seharusnya berpikir sendiri.</p>' +

                        '<p><strong>Contoh:</strong> もっと注意すべきです。</p>' +
                        '<p><em>Motto chuui subeki desu.</em></p>' +
                        '<p>Seharusnya lebih berhati-hati.</p>' +

                        '<h3>4. 〜べきだ vs 〜ほうがいい</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ほうがいい</td>' +
                                    '<td>Sebaiknya / saran yang relatif ringan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜べきだ</td>' +
                                    '<td>Seharusnya / kewajiban atau pendapat yang lebih kuat</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 早く寝たほうがいいです。</p>' +
                        '<p>Sebaiknya tidur lebih awal.</p>' +

                        '<p><strong>Contoh:</strong> 約束を守るべきです。</p>' +
                        '<p>Janji seharusnya ditepati.</p>' +

                        '<h3>5. Catatan Kesopanan</h3>' +
                        '<p><strong>〜べきだ</strong> dapat terdengar cukup tegas karena pembicara menyatakan apa yang dianggap benar atau wajib. Oleh karena itu, dalam percakapan kepada atasan atau orang yang tidak akrab, penggunaannya perlu diperhatikan.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Hafalkan pola utama:</p>' +
                        '<ul>' +
                            '<li><strong>Vる + べきだ:</strong> seharusnya melakukan.</li>' +
                            '<li><strong>Vる + べきではない:</strong> seharusnya tidak melakukan.</li>' +
                            '<li><strong>する → するべき / すべき:</strong> seharusnya melakukan.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-26",
                    title: "Pelajaran 26: Menjadi / Memutuskan / Sudah Diputuskan (〜ことになる・〜ことにする)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Memutuskan Sendiri (〜ことにする)</h3>' +
                        '<p><strong>〜ことにする</strong> digunakan ketika pembicara atau subjek <strong>sendiri memutuskan</strong> untuk melakukan atau tidak melakukan sesuatu.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Kamus + ことにする:</strong> memutuskan untuk melakukan.</li>' +
                            '<li><strong>Kata Kerja Bentuk ない + ことにする:</strong> memutuskan untuk tidak melakukan.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 来月から日本語を毎日勉強することにしました。</p>' +
                        '<p><em>Raigetsu kara Nihongo o mainichi benkyou suru koto ni shimashita.</em></p>' +
                        '<p>Saya memutuskan untuk belajar bahasa Jepang setiap hari mulai bulan depan.</p>' +

                        '<p><strong>Contoh:</strong> 健康のために、たばこを吸わないことにしました。</p>' +
                        '<p><em>Kenkou no tame ni, tabako o suwanai koto ni shimashita.</em></p>' +
                        '<p>Saya memutuskan untuk tidak merokok demi kesehatan.</p>' +

                        '<h3>2. Keputusan yang Ditentukan oleh Keadaan atau Pihak Lain (〜ことになる)</h3>' +
                        '<p><strong>〜ことになる</strong> digunakan ketika suatu keputusan atau hasil <strong>ditentukan bukan semata-mata oleh pembicara sendiri</strong>, misalnya melalui aturan, perusahaan, sekolah, keluarga, atau keadaan.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Kamus + ことになる:</strong> diputuskan akan melakukan.</li>' +
                            '<li><strong>Kata Kerja Bentuk ない + ことになる:</strong> diputuskan tidak melakukan.</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 来月から大阪で働くことになりました。</p>' +
                        '<p><em>Raigetsu kara Osaka de hataraku koto ni narimashita.</em></p>' +
                        '<p>Sudah diputuskan bahwa mulai bulan depan saya akan bekerja di Osaka.</p>' +

                        '<p><strong>Contoh:</strong> 会議は来週行わないことになりました。</p>' +
                        '<p><em>Kaigi wa raishuu okonawanai koto ni narimashita.</em></p>' +
                        '<p>Sudah diputuskan bahwa rapat tidak akan dilaksanakan minggu depan.</p>' +

                        '<h3>3. Perbedaan 〜ことにする dan 〜ことになる</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ことにする</td>' +
                                    '<td>Saya/subjek memutuskan sendiri</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ことになる</td>' +
                                    '<td>Diputuskan oleh pihak lain, aturan, atau keadaan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 日本へ行くことにしました。</p>' +
                        '<p>Saya memutuskan untuk pergi ke Jepang.</p>' +

                        '<p><strong>Contoh:</strong> 日本へ行くことになりました。</p>' +
                        '<p>Sudah diputuskan bahwa saya akan pergi ke Jepang.</p>' +

                        '<h3>4. Bentuk 〜ことになっている</h3>' +
                        '<p><strong>〜ことになっている</strong> digunakan untuk menyatakan <strong>aturan, jadwal, ketentuan, atau keputusan yang sudah ditetapkan</strong>.</p>' +

                        '<p><strong>Contoh:</strong> この会社では、毎朝8時に仕事を始めることになっています。</p>' +
                        '<p><em>Kono kaisha de wa, maiasa hachi-ji ni shigoto o hajimeru koto ni natteimasu.</em></p>' +
                        '<p>Di perusahaan ini, sudah ditetapkan bahwa pekerjaan dimulai pukul 8 setiap pagi.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika soal menunjukkan <strong>keputusan pribadi</strong>, pilih <strong>〜ことにする</strong>. Jika menunjukkan <strong>keputusan/aturan yang sudah ditetapkan</strong>, pilih <strong>〜ことになる</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-27",
                    title: "Pelajaran 27: Bukan Berarti / Tidak Selalu (〜わけではない・〜というわけではない)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyangkal Sebagian (〜わけではない)</h3>' +
                        '<p><strong>〜わけではない</strong> digunakan ketika pembicara ingin mengatakan bahwa suatu pernyataan <strong>tidak sepenuhnya benar</strong>. Dalam bahasa Indonesia dapat diterjemahkan sebagai <strong>"bukan berarti...", "tidak selalu...", atau "bukan karena..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja Bentuk Biasa + わけではない</strong></li>' +
                            '<li><strong>Kata Sifat-i + わけではない</strong></li>' +
                            '<li><strong>Kata Sifat-na + な + わけではない</strong></li>' +
                            '<li><strong>Kata Benda + な + わけではない</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 日本料理が嫌いなわけではありません。</p>' +
                        '<p><em>Nihon ryouri ga kirai na wake dewa arimasen.</em></p>' +
                        '<p>Bukan berarti saya tidak suka masakan Jepang.</p>' +

                        '<p><strong>Contoh:</strong> お金がないわけではありません。</p>' +
                        '<p><em>Okane ga nai wake dewa arimasen.</em></p>' +
                        '<p>Bukan berarti saya tidak punya uang.</p>' +

                        '<h3>2. Menyatakan "Tidak Selalu"</h3>' +
                        '<p>Pola ini sering digunakan untuk membatasi atau mengoreksi sebuah generalisasi.</p>' +

                        '<p><strong>Contoh:</strong> 高いものが必ずしもいいわけではありません。</p>' +
                        '<p><em>Takai mono ga kanarazushimo ii wake dewa arimasen.</em></p>' +
                        '<p>Benda yang mahal belum tentu selalu bagus.</p>' +

                        '<h3>3. 〜というわけではない</h3>' +
                        '<p><strong>〜というわけではない</strong> memiliki makna yang hampir sama, tetapi digunakan untuk menyangkal suatu kesimpulan atau anggapan tertentu.</p>' +

                        '<p><strong>Contoh:</strong> 日本語が話せるからといって、日本の文化を全部知っているというわけではありません。</p>' +
                        '<p><em>Nihongo ga hanaseru kara to itte, Nihon no bunka o zenbu shitteiru to iu wake dewa arimasen.</em></p>' +
                        '<p>Hanya karena bisa berbicara bahasa Jepang, bukan berarti seseorang mengetahui seluruh budaya Jepang.</p>' +

                        '<h3>4. Pola 〜からといって</h3>' +
                        '<p><strong>〜からといって</strong> berarti <strong>"hanya karena..."</strong>. Pola ini sering digunakan bersama <strong>〜わけではない</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 日本に住んでいるからといって、日本語が上手なわけではありません。</p>' +
                        '<p><em>Nihon ni sundeiru kara to itte, Nihongo ga jouzu na wake dewa arimasen.</em></p>' +
                        '<p>Hanya karena tinggal di Jepang, bukan berarti bahasa Jepangnya pasti bagus.</p>' +

                        '<h3>5. Perbedaan dengan Penyangkalan Biasa</h3>' +
                        '<p><strong>〜ではありません</strong> biasanya menyangkal fakta secara langsung, sedangkan <strong>〜わけではありません</strong> menyangkal <strong>kesimpulan atau anggapan tertentu</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 私は学生ではありません。</p>' +
                        '<p>Saya bukan pelajar.</p>' +

                        '<p><strong>Contoh:</strong> 勉強したくないわけではありません。</p>' +
                        '<p>Bukan berarti saya tidak ingin belajar.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jika terdapat kata seperti <strong>必ずしも (tidak selalu), からといって (hanya karena), 全部 (semuanya)</strong>, perhatikan kemungkinan penggunaan <strong>〜わけではない</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-28",
                    title: "Pelajaran 28: Bahkan / Sampai / Setidaknya (〜さえ・〜すら)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Bahkan" dengan 〜さえ</h3>' +
                        '<p><strong>〜さえ</strong> digunakan untuk menunjukkan sesuatu yang dianggap <strong>paling ekstrem, paling dasar, atau tidak terduga</strong>. Maknanya adalah <strong>"bahkan..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Benda + さえ</strong></li>' +
                            '<li><strong>Kata Benda + でさえ</strong></li>' +
                            '<li><strong>Partikel + さえ</strong> dalam pola tertentu</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 子供でさえ知っています。</p>' +
                        '<p><em>Kodomo de sae shitteimasu.</em></p>' +
                        '<p>Bahkan anak-anak pun tahu.</p>' +

                        '<p><strong>Contoh:</strong> 名前さえ知りません。</p>' +
                        '<p><em>Namae sae shirimasen.</em></p>' +
                        '<p>Bahkan namanya pun saya tidak tahu.</p>' +

                        '<h3>2. Pola 〜さえ〜ば</h3>' +
                        '<p><strong>〜さえ〜ば</strong> berarti <strong>"asal..." atau "asalkan..."</strong>. Sesuatu yang dianggap sebagai satu syarat minimum sudah terpenuhi.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Benda + さえ + すれば</strong></li>' +
                            '<li><strong>Kata Kerja ます-stem + さえすれば</strong></li>' +
                            '<li><strong>Kata Kerja て-form + さえいれば</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> お金さえあれば、旅行できます。</p>' +
                        '<p><em>Okane sae areba, ryokou dekimasu.</em></p>' +
                        '<p>Asalkan ada uang, saya bisa bepergian.</p>' +

                        '<p><strong>Contoh:</strong> 元気でさえあれば、働けます。</p>' +
                        '<p><em>Genki de sae areba, hatarakemasu.</em></p>' +
                        '<p>Asalkan sehat, saya bisa bekerja.</p>' +

                        '<h3>3. 〜すら</h3>' +
                        '<p><strong>〜すら</strong> memiliki fungsi yang mirip dengan <strong>〜さえ</strong>, yaitu "bahkan". Namun, <strong>〜すら</strong> cenderung lebih formal dan lebih sering ditemukan dalam tulisan atau bahasa formal.</p>' +

                        '<p><strong>Contoh:</strong> 自分の名前すら書けません。</p>' +
                        '<p><em>Jibun no namae sura kakemasen.</em></p>' +
                        '<p>Bahkan nama sendiri pun tidak bisa ditulis.</p>' +

                        '<h3>4. Perbedaan 〜さえ dan 〜すら</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜さえ</td>' +
                                    '<td>Umum dan sering digunakan dalam percakapan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜すら</td>' +
                                    '<td>Lebih formal, sering ditemukan dalam tulisan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan bahwa <strong>〜さえ</strong> sering muncul dalam pola <strong>〜さえ〜ば</strong>. Jika diterjemahkan "asalkan", jangan menerjemahkannya sebagai "bahkan" secara langsung.</p>' +

                    '</div>'
                },

                {
                    id: "n3-29",
                    title: "Pelajaran 29: Hanya / Sekadar / Selain (〜しか〜ない・〜だけ・〜ばかり)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Hanya" dengan 〜しか〜ない</h3>' +
                        '<p><strong>〜しか〜ない</strong> digunakan untuk menyatakan bahwa jumlah atau pilihan yang tersedia <strong>hanya sebanyak itu dan tidak lebih</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + しか + Bentuk Negatif</strong></p>' +

                        '<p><strong>Contoh:</strong> 千円しかありません。</p>' +
                        '<p><em>Sen-en shika arimasen.</em></p>' +
                        '<p>Saya hanya punya 1.000 yen.</p>' +

                        '<p><strong>Contoh:</strong> 日本語しか話せません。</p>' +
                        '<p><em>Nihongo shika hanasemasen.</em></p>' +
                        '<p>Saya hanya bisa berbicara bahasa Jepang.</p>' +

                        '<h3>2. Menyatakan "Hanya" dengan 〜だけ</h3>' +
                        '<p><strong>〜だけ</strong> juga berarti "hanya", tetapi berbeda dari <strong>〜しか〜ない</strong> karena tidak membutuhkan bentuk negatif.</p>' +

                        '<p><strong>Contoh:</strong> 千円だけあります。</p>' +
                        '<p><em>Sen-en dake arimasu.</em></p>' +
                        '<p>Saya hanya punya 1.000 yen.</p>' +

                        '<p><strong>Contoh:</strong> 一人だけ来ました。</p>' +
                        '<p><em>Hitori dake kimashita.</em></p>' +
                        '<p>Hanya satu orang yang datang.</p>' +

                        '<h3>3. Perbedaan 〜しか〜ない dan 〜だけ</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜しか〜ない</td>' +
                                    '<td>Hanya itu dan terasa terbatas / kurang</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜だけ</td>' +
                                    '<td>Hanya itu, lebih netral</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>4. Menyatakan "Terus-menerus Hanya..." dengan 〜ばかり</h3>' +
                        '<p><strong>〜ばかり</strong> dapat digunakan untuk menunjukkan bahwa seseorang melakukan sesuatu <strong>berulang kali atau hampir hanya melakukan hal tersebut</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 彼はゲームばかりしています。</p>' +
                        '<p><em>Kare wa geemu bakari shiteimasu.</em></p>' +
                        '<p>Dia terus bermain game saja.</p>' +

                        '<p><strong>Contoh:</strong> 甘いものばかり食べています。</p>' +
                        '<p><em>Amai mono bakari tabeteimasu.</em></p>' +
                        '<p>Dia terus makan makanan manis saja.</p>' +

                        '<h3>5. Perbedaan 〜だけ dan 〜ばかり</h3>' +
                        '<p><strong>〜だけ</strong> berarti hanya dalam arti pembatasan, sedangkan <strong>〜ばかり</strong> dapat menunjukkan bahwa sesuatu dilakukan terlalu sering atau terlalu banyak.</p>' +

                        '<p><strong>Contoh:</strong> 水だけ飲みます。</p>' +
                        '<p>Saya hanya minum air.</p>' +

                        '<p><strong>Contoh:</strong> 水ばかり飲んでいます。</p>' +
                        '<p>Saya terus minum air saja.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<ul>' +
                            '<li><strong>しか + negatif:</strong> hanya / tidak ada selain.</li>' +
                            '<li><strong>だけ:</strong> hanya / sebatas.</li>' +
                            '<li><strong>ばかり:</strong> terus-menerus / kebanyakan hanya.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-30",
                    title: "Pelajaran 30: Tidak Hanya... Tetapi Juga... (〜ばかりでなく・〜だけでなく)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Tidak Hanya... Tetapi Juga..." (〜だけでなく)</h3>' +
                        '<p><strong>〜だけでなく</strong> digunakan untuk menyatakan bahwa sesuatu <strong>bukan hanya A, tetapi juga B</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Benda + だけでなく</strong></li>' +
                            '<li><strong>Kata Kerja Bentuk Biasa + だけでなく</strong></li>' +
                            '<li><strong>Kata Sifat-i + だけでなく</strong></li>' +
                            '<li><strong>Kata Sifat-na + な + だけでなく</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 彼は日本語だけでなく、英語も話せます。</p>' +
                        '<p><em>Kare wa Nihongo dake de naku, Eigo mo hanasemasu.</em></p>' +
                        '<p>Dia tidak hanya bisa berbicara bahasa Jepang, tetapi juga bahasa Inggris.</p>' +

                        '<p><strong>Contoh:</strong> この仕事は大変なだけでなく、危険です。</p>' +
                        '<p><em>Kono shigoto wa taihen na dake de naku, kiken desu.</em></p>' +
                        '<p>Pekerjaan ini tidak hanya berat, tetapi juga berbahaya.</p>' +

                        '<h3>2. 〜ばかりでなく</h3>' +
                        '<p><strong>〜ばかりでなく</strong> memiliki arti yang hampir sama dengan <strong>〜だけでなく</strong>, yaitu <strong>"tidak hanya..., tetapi juga..."</strong>. Pola ini cenderung lebih formal dan sering ditemukan dalam tulisan.</p>' +

                        '<p><strong>Contoh:</strong> この店は料理ばかりでなく、サービスもいいです。</p>' +
                        '<p><em>Kono mise wa ryouri bakari de naku, saabisu mo ii desu.</em></p>' +
                        '<p>Toko ini tidak hanya makanannya enak, tetapi pelayanannya juga bagus.</p>' +

                        '<h3>3. Pola 〜だけでなく〜も</h3>' +
                        '<p>Bagian kedua biasanya menggunakan <strong>も</strong> untuk menekankan bahwa hal kedua juga termasuk.</p>' +

                        '<p><strong>Contoh:</strong> 日本語だけでなく、中国語も勉強しています。</p>' +
                        '<p><em>Nihongo dake de naku, Chuugokugo mo benkyou shiteimasu.</em></p>' +
                        '<p>Saya tidak hanya belajar bahasa Jepang, tetapi juga bahasa Mandarin.</p>' +

                        '<h3>4. Pola 〜だけでなく〜まで</h3>' +
                        '<p>Jika bagian kedua menggunakan <strong>まで</strong>, maknanya menjadi lebih kuat, yaitu <strong>"bahkan..."</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 彼は英語だけでなく、中国語まで話せます。</p>' +
                        '<p><em>Kare wa Eigo dake de naku, Chuugokugo made hanasemasu.</em></p>' +
                        '<p>Dia tidak hanya bisa bahasa Inggris, bahkan bahasa Mandarin pun bisa.</p>' +

                        '<h3>5. Perbedaan 〜だけでなく dan 〜ばかりでなく</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜だけでなく</td>' +
                                    '<td>Umum dan sering digunakan dalam percakapan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ばかりでなく</td>' +
                                    '<td>Lebih formal dan sering digunakan dalam tulisan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jika menemukan struktur <strong>AだけでなくBも</strong>, terjemahkan sebagai <strong>"tidak hanya A, tetapi juga B"</strong>.</p>' +

                        '<p>Perhatikan bahwa <strong>だけでなく</strong> tidak selalu harus diterjemahkan secara harfiah. Fokus utamanya adalah menunjukkan bahwa <strong>B juga termasuk selain A</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-31",
                    title: "Pelajaran 31: Tentang / Mengenai / Berkenaan dengan (〜について・〜についての)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Tentang / Mengenai" (〜について)</h3>' +
                        '<p><strong>〜について</strong> digunakan untuk menunjukkan topik atau hal yang sedang dibicarakan, dipelajari, diteliti, atau ditanyakan. Artinya adalah <strong>"tentang", "mengenai", atau "berkenaan dengan"</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + について</strong></p>' +

                        '<p><strong>Contoh:</strong> 日本の文化について勉強しています。</p>' +
                        '<p><em>Nihon no bunka ni tsuite benkyou shiteimasu.</em></p>' +
                        '<p>Saya sedang belajar tentang budaya Jepang.</p>' +

                        '<p><strong>Contoh:</strong> 日本での生活について先生に質問しました。</p>' +
                        '<p><em>Nihon de no seikatsu ni tsuite sensei ni shitsumon shimashita.</em></p>' +
                        '<p>Saya bertanya kepada guru tentang kehidupan di Jepang.</p>' +

                        '<h3>2. 〜についての + Kata Benda</h3>' +
                        '<p>Jika <strong>について</strong> digunakan untuk menerangkan kata benda berikutnya, gunakan bentuk <strong>〜についての + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 日本の歴史についての本を読みました。</p>' +
                        '<p><em>Nihon no rekishi ni tsuite no hon o yomimashita.</em></p>' +
                        '<p>Saya membaca buku tentang sejarah Jepang.</p>' +

                        '<p><strong>Contoh:</strong> 仕事についての説明を聞きました。</p>' +
                        '<p><em>Shigoto ni tsuite no setsumei o kikimashita.</em></p>' +
                        '<p>Saya mendengarkan penjelasan mengenai pekerjaan.</p>' +

                        '<h3>3. Bentuk 〜については</h3>' +
                        '<p>Partikel <strong>は</strong> dapat ditambahkan untuk memberikan penekanan atau membatasi topik pembicaraan.</p>' +

                        '<p><strong>Contoh:</strong> この問題については、あとで説明します。</p>' +
                        '<p><em>Kono mondai ni tsuite wa, ato de setsumei shimasu.</em></p>' +
                        '<p>Mengenai masalah ini, saya akan menjelaskannya nanti.</p>' +

                        '<h3>4. Perbedaan dengan 〜に関して</h3>' +
                        '<p><strong>〜について</strong> digunakan secara umum dalam percakapan maupun tulisan. <strong>〜に関して</strong> mempunyai makna yang hampir sama tetapi cenderung lebih formal.</p>' +

                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜について</td>' +
                                    '<td>Tentang / mengenai, umum</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に関して</td>' +
                                    '<td>Mengenai / berkenaan dengan, lebih formal</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika setelah kata benda muncul pola yang berarti <strong>"tentang / mengenai"</strong>, perhatikan <strong>〜について</strong>. Jika langsung diikuti kata benda lain, gunakan <strong>〜についての</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-32",
                    title: "Pelajaran 32: Terhadap / Berhadapan dengan (〜に対して・〜に対する)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Terhadap" (〜に対して)</h3>' +
                        '<p><strong>〜に対して</strong> digunakan untuk menunjukkan <strong>sasaran tindakan, sikap, perasaan, atau respons</strong> terhadap seseorang atau sesuatu. Artinya dapat berupa <strong>"terhadap", "kepada", atau "berlawanan dengan"</strong> tergantung konteks.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + に対して</strong></p>' +

                        '<p><strong>Contoh:</strong> 先生は学生に対して厳しいです。</p>' +
                        '<p><em>Sensei wa gakusei ni taishite kibishii desu.</em></p>' +
                        '<p>Guru bersikap tegas terhadap para siswa.</p>' +

                        '<p><strong>Contoh:</strong> お客様に対して失礼な態度を取ってはいけません。</p>' +
                        '<p><em>Okyakusama ni taishite shitsurei na taido o totte wa ikemasen.</em></p>' +
                        '<p>Tidak boleh bersikap tidak sopan terhadap pelanggan.</p>' +

                        '<h3>2. Menunjukkan Kontras atau Perbandingan</h3>' +
                        '<p>〜に対して juga dapat digunakan ketika membandingkan dua hal yang mempunyai sifat berbeda atau berlawanan.</p>' +

                        '<p><strong>Contoh:</strong> 兄は活発なのに対して、弟は静かです。</p>' +
                        '<p><em>Ani wa kappatsu na no ni taishite, otouto wa shizuka desu.</em></p>' +
                        '<p>Kakaknya aktif, sedangkan adiknya pendiam.</p>' +

                        '<p><strong>Contoh:</strong> 都市部では人口が増えているのに対して、地方では減っています。</p>' +
                        '<p><em>Toshi-bu de wa jinkou ga fuete iru no ni taishite, chihou de wa hetteimasu.</em></p>' +
                        '<p>Di daerah perkotaan jumlah penduduk meningkat, sedangkan di daerah pedesaan menurun.</p>' +

                        '<h3>3. Bentuk 〜に対する + Kata Benda</h3>' +
                        '<p>Jika ingin menerangkan kata benda setelahnya, gunakan <strong>〜に対する + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 高齢者に対する支援が必要です。</p>' +
                        '<p><em>Koureisha ni taisuru shien ga hitsuyou desu.</em></p>' +
                        '<p>Dukungan terhadap lansia diperlukan.</p>' +

                        '<p><strong>Contoh:</strong> 環境問題に対する関心が高まっています。</p>' +
                        '<p><em>Kankyou mondai ni taisuru kanshin ga takamatteimasu.</em></p>' +
                        '<p>Perhatian terhadap masalah lingkungan semakin meningkat.</p>' +

                        '<h3>4. Perbedaan dengan 〜について</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜について</td>' +
                                    '<td>Tentang / mengenai suatu topik</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に対して</td>' +
                                    '<td>Terhadap sasaran, sikap, tindakan, atau perbandingan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika konteks menunjukkan <strong>sikap atau tindakan terhadap seseorang</strong>, pikirkan <strong>〜に対して</strong>. Jika digunakan sebelum kata benda, perhatikan bentuk <strong>〜に対する</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-33",
                    title: "Pelajaran 33: Dengan Membandingkan / Dibandingkan dengan (〜に比べて・〜に比べ)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Dibandingkan dengan" (〜に比べて)</h3>' +
                        '<p><strong>〜に比べて</strong> digunakan untuk membandingkan dua orang, benda, tempat, keadaan, atau waktu. Artinya adalah <strong>"dibandingkan dengan..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + に比べて + Klausa</strong></p>' +

                        '<p><strong>Contoh:</strong> 去年に比べて、今年は暑いです。</p>' +
                        '<p><em>Kyonen ni kurabete, kotoshi wa atsui desu.</em></p>' +
                        '<p>Dibandingkan tahun lalu, tahun ini lebih panas.</p>' +

                        '<p><strong>Contoh:</strong> 東京は大阪に比べて、家賃が高いです。</p>' +
                        '<p><em>Toukyou wa Oosaka ni kurabete, yachin ga takai desu.</em></p>' +
                        '<p>Dibandingkan Osaka, biaya sewa rumah di Tokyo lebih mahal.</p>' +

                        '<h3>2. Menunjukkan Perubahan atau Perbedaan</h3>' +
                        '<p>Pola ini sering digunakan dalam teks atau percakapan ketika ingin menjelaskan perubahan suatu kondisi dibandingkan dengan kondisi lain.</p>' +

                        '<p><strong>Contoh:</strong> 昔に比べて、生活が便利になりました。</p>' +
                        '<p><em>Mukashi ni kurabete, seikatsu ga benri ni narimashita.</em></p>' +
                        '<p>Dibandingkan zaman dahulu, kehidupan menjadi lebih nyaman.</p>' +

                        '<p><strong>Contoh:</strong> 去年に比べて、外国人の観光客が増えました。</p>' +
                        '<p><em>Kyonen ni kurabete, gaikokujin no kankoukyaku ga fuemashita.</em></p>' +
                        '<p>Dibandingkan tahun lalu, wisatawan asing meningkat.</p>' +

                        '<h3>3. Bentuk 〜に比べ</h3>' +
                        '<p>Bentuk <strong>〜に比べ</strong> merupakan bentuk yang lebih ringkas dan sering ditemukan dalam bahasa tertulis atau formal.</p>' +

                        '<p><strong>Contoh:</strong> 昨年に比べ、売り上げが大きく増加しました。</p>' +
                        '<p><em>Sakunen ni kurabe, uriage ga ookiku zouka shimashita.</em></p>' +
                        '<p>Dibandingkan tahun sebelumnya, penjualan meningkat secara signifikan.</p>' +

                        '<h3>4. Perbedaan dengan 〜より</h3>' +
                        '<p><strong>〜より</strong> juga digunakan untuk perbandingan, tetapi strukturnya berbeda.</p>' +

                        '<p><strong>Contoh 〜より:</strong> 東京は大阪より大きいです。</p>' +
                        '<p>Tokyo lebih besar daripada Osaka.</p>' +

                        '<p><strong>Contoh 〜に比べて:</strong> 東京は大阪に比べて大きいです。</p>' +
                        '<p>Dibandingkan Osaka, Tokyo lebih besar.</p>' +

                        '<p>Keduanya dapat memiliki makna yang mirip, tetapi <strong>〜に比べて</strong> lebih menonjolkan tindakan membandingkan dua keadaan.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika kalimat mempunyai dua objek atau kondisi yang dibandingkan dan terdapat makna <strong>"dibandingkan dengan..."</strong>, pola <strong>〜に比べて</strong> sangat penting untuk dikenali.</p>' +

                    '</div>'
                },

                {
                    id: "n3-34",
                    title: "Pelajaran 34: Karena / Berdasarkan / Melalui (〜によって・〜による)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menunjukkan Pelaku dalam Kalimat Pasif (〜によって)</h3>' +
                        '<p><strong>〜によって</strong> dapat digunakan untuk menunjukkan pelaku atau pencipta suatu tindakan dalam kalimat pasif, terutama ketika membicarakan <strong>penemuan, karya, ciptaan, atau fakta sejarah</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda (Pelaku) + によって + Kata Kerja Pasif</strong></p>' +

                        '<p><strong>Contoh:</strong> この絵は有名な画家によって描かれました。</p>' +
                        '<p><em>Kono e wa yuumei na gaka ni yotte egakaremashita.</em></p>' +
                        '<p>Lukisan ini dilukis oleh pelukis terkenal.</p>' +

                        '<p><strong>Contoh:</strong> この建物は有名な建築家によって設計されました。</p>' +
                        '<p><em>Kono tatemono wa yuumei na kenchikuka ni yotte sekkei saremashita.</em></p>' +
                        '<p>Bangunan ini dirancang oleh arsitek terkenal.</p>' +

                        '<h3>2. Menyatakan "Tergantung pada" (〜によって)</h3>' +
                        '<p><strong>〜によって</strong> juga digunakan untuk menyatakan bahwa hasil atau kondisi <strong>berbeda tergantung pada orang, tempat, waktu, atau keadaan</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 人によって考え方が違います。</p>' +
                        '<p><em>Hito ni yotte kangaekata ga chigaimasu.</em></p>' +
                        '<p>Cara berpikir berbeda-beda tergantung orangnya.</p>' +

                        '<p><strong>Contoh:</strong> 国によって文化が違います。</p>' +
                        '<p><em>Kuni ni yotte bunka ga chigaimasu.</em></p>' +
                        '<p>Budaya berbeda-beda tergantung negaranya.</p>' +

                        '<h3>3. Menyatakan Cara atau Sarana</h3>' +
                        '<p>Dalam beberapa konteks, <strong>〜によって</strong> dapat menunjukkan cara atau sarana yang digunakan untuk menghasilkan sesuatu.</p>' +

                        '<p><strong>Contoh:</strong> インターネットによって世界中の情報を得ることができます。</p>' +
                        '<p><em>Intaanetto ni yotte sekaijuu no jouhou o eru koto ga dekimasu.</em></p>' +
                        '<p>Melalui internet kita dapat memperoleh informasi dari seluruh dunia.</p>' +

                        '<h3>4. Bentuk 〜による + Kata Benda</h3>' +
                        '<p>Jika <strong>によって</strong> digunakan untuk menerangkan kata benda berikutnya, bentuknya menjadi <strong>〜による + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 地震による被害が大きかったです。</p>' +
                        '<p><em>Jishin ni yoru higai ga ookikatta desu.</em></p>' +
                        '<p>Kerusakan akibat gempa sangat besar.</p>' +

                        '<p><strong>Contoh:</strong> 台風による交通への影響が心配されています。</p>' +
                        '<p><em>Taifuu ni yoru koutsuu e no eikyou ga shinpai sareteimasu.</em></p>' +
                        '<p>Dikhawatirkan adanya dampak terhadap transportasi akibat topan.</p>' +

                        '<h3>5. Catatan Penting</h3>' +
                        '<p>Makna <strong>〜によって</strong> harus dilihat dari konteks. Beberapa fungsi penting yang perlu dihafal adalah:</p>' +
                        '<ul>' +
                            '<li><strong>Pelaku pasif:</strong> dilakukan oleh...</li>' +
                            '<li><strong>Perbedaan:</strong> tergantung pada...</li>' +
                            '<li><strong>Sarana/cara:</strong> melalui/dengan...</li>' +
                            '<li><strong>〜による + Kata Benda:</strong> berdasarkan/akibat/oleh...</li>' +
                        '</ul>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jangan langsung menerjemahkan <strong>によって</strong> hanya sebagai "oleh". Tentukan maknanya berdasarkan struktur dan konteks kalimat.</p>' +

                    '</div>'
                },

                {
                    id: "n3-35",
                    title: "Pelajaran 35: Mengenai / Berkenaan dengan / Terkait (〜に関して・〜に関する)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Mengenai" (〜に関して)</h3>' +
                        '<p><strong>〜に関して</strong> digunakan untuk menyatakan topik atau hal yang berkaitan dengan sesuatu. Maknanya hampir sama dengan <strong>〜について</strong>, tetapi <strong>〜に関して</strong> terasa lebih formal dan sering digunakan dalam berita, dokumen, pengumuman, atau situasi resmi.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + に関して</strong></p>' +

                        '<p><strong>Contoh:</strong> 新しい制度に関して説明します。</p>' +
                        '<p><em>Atarashii seido ni kanshite setsumei shimasu.</em></p>' +
                        '<p>Saya akan menjelaskan mengenai sistem baru.</p>' +

                        '<p><strong>Contoh:</strong> 事故に関して警察が調査しています。</p>' +
                        '<p><em>Jiko ni kanshite keisatsu ga chousa shiteimasu.</em></p>' +
                        '<p>Polisi sedang menyelidiki mengenai kecelakaan tersebut.</p>' +

                        '<h3>2. Bentuk 〜に関する + Kata Benda</h3>' +
                        '<p>Jika pola ini digunakan untuk menerangkan kata benda berikutnya, gunakan <strong>〜に関する + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 環境に関する問題を研究しています。</p>' +
                        '<p><em>Kankyou ni kansuru mondai o kenkyuu shiteimasu.</em></p>' +
                        '<p>Saya meneliti masalah yang berkaitan dengan lingkungan.</p>' +

                        '<p><strong>Contoh:</strong> 日本の法律に関する本を読みました。</p>' +
                        '<p><em>Nihon no houritsu ni kansuru hon o yomimashita.</em></p>' +
                        '<p>Saya membaca buku mengenai hukum Jepang.</p>' +

                        '<h3>3. Perbedaan 〜について dan 〜に関して</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜について</td>' +
                                    '<td>Tentang / mengenai, umum</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に関して</td>' +
                                    '<td>Mengenai / berkaitan dengan, lebih formal</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh umum:</strong> 日本文化について勉強しています。</p>' +
                        '<p>Saya belajar tentang budaya Jepang.</p>' +

                        '<p><strong>Contoh formal:</strong> 日本文化に関して研究を行っています。</p>' +
                        '<p>Saya melakukan penelitian mengenai budaya Jepang.</p>' +

                        '<h3>4. Bentuk 〜に関しまして</h3>' +
                        '<p>Dalam situasi bisnis atau pelayanan yang sangat sopan, <strong>〜に関しまして</strong> dapat digunakan sebagai bentuk yang lebih formal.</p>' +

                        '<p><strong>Contoh:</strong> 商品に関しまして、ご不明な点がございましたらお問い合わせください。</p>' +
                        '<p><em>Shouhin ni kanshimashite, gofumei na ten ga gozaimashitara otoiawase kudasai.</em></p>' +
                        '<p>Jika ada hal yang kurang jelas mengenai produk, silakan hubungi kami.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Hafalkan pasangan berikut:</p>' +
                        '<ul>' +
                            '<li><strong>〜について → 〜についての + Kata Benda</strong></li>' +
                            '<li><strong>〜に関して → 〜に関する + Kata Benda</strong></li>' +
                        '</ul>' +

                        '<p>Keduanya memiliki arti yang sangat mirip, tetapi <strong>〜に関して / 〜に関する</strong> lebih formal.</p>' +

                    '</div>'
                },

                {
                    id: "n3-36",
                    title: "Pelajaran 36: Di / Dalam / Pada Suatu Bidang atau Situasi (〜において・〜における)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Di / Dalam / Pada" (〜において)</h3>' +
                        '<p><strong>〜において</strong> digunakan untuk menunjukkan tempat, bidang, situasi, atau lingkungan tempat suatu kegiatan atau kejadian berlangsung. Maknanya dapat berupa <strong>"di", "dalam", atau "pada"</strong>.</p>' +

                        '<p>Pola ini memiliki arti yang mirip dengan <strong>〜で</strong>, tetapi jauh lebih formal dan sering ditemukan dalam tulisan, berita, pengumuman, laporan, atau bahasa akademik.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + において</strong></p>' +

                        '<p><strong>Contoh:</strong> 東京において国際会議が開かれました。</p>' +
                        '<p><em>Toukyou ni oite kokusai kaigi ga hirakaremashita.</em></p>' +
                        '<p>Konferensi internasional diadakan di Tokyo.</p>' +

                        '<p><strong>Contoh:</strong> 現代社会において、インターネットは重要な役割を果たしています。</p>' +
                        '<p><em>Gendai shakai ni oite, intaanetto wa juuyou na yakuwari o hatashiteimasu.</em></p>' +
                        '<p>Dalam masyarakat modern, internet memainkan peranan penting.</p>' +

                        '<h3>2. Digunakan untuk Bidang atau Situasi</h3>' +
                        '<p>〜において tidak hanya menunjukkan lokasi fisik. Pola ini juga dapat menunjukkan <strong>bidang, keadaan, lingkungan, atau situasi tertentu</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 教育において、教師の役割は非常に重要です。</p>' +
                        '<p><em>Kyouiku ni oite, kyoushi no yakuwari wa hijou ni juuyou desu.</em></p>' +
                        '<p>Dalam bidang pendidikan, peran guru sangat penting.</p>' +

                        '<p><strong>Contoh:</strong> この研究において、新しい事実が発見されました。</p>' +
                        '<p><em>Kono kenkyuu ni oite, atarashii jijitsu ga hakken saremashita.</em></p>' +
                        '<p>Dalam penelitian ini, fakta baru ditemukan.</p>' +

                        '<h3>3. Bentuk 〜における + Kata Benda</h3>' +
                        '<p>Jika pola ini digunakan untuk menerangkan kata benda berikutnya, gunakan <strong>〜における + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 日本における高齢化の問題は深刻です。</p>' +
                        '<p><em>Nihon ni okeru koureika no mondai wa shinkoku desu.</em></p>' +
                        '<p>Masalah penuaan penduduk di Jepang sangat serius.</p>' +

                        '<p><strong>Contoh:</strong> 現代社会における家族の役割について考えます。</p>' +
                        '<p><em>Gendai shakai ni okeru kazoku no yakuwari ni tsuite kangaemasu.</em></p>' +
                        '<p>Saya memikirkan peran keluarga dalam masyarakat modern.</p>' +

                        '<h3>4. Perbedaan dengan 〜で</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜で</td>' +
                                    '<td>Umum dan sering digunakan dalam percakapan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜において</td>' +
                                    '<td>Formal, tulisan, laporan, akademik</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 学校で勉強します。</p>' +
                        '<p>Saya belajar di sekolah.</p>' +

                        '<p><strong>Contoh formal:</strong> 学校において研究が行われています。</p>' +
                        '<p>Penelitian sedang dilakukan di sekolah.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Ketika menemukan <strong>〜において</strong> dalam bacaan N3, biasanya dapat dipahami sebagai bentuk formal dari <strong>〜で</strong>. Jika muncul sebelum kata benda, gunakan pola <strong>〜における + Kata Benda</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-37",
                    title: "Pelajaran 37: Melalui / Dengan / Sepanjang (〜を通じて・〜を通して)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Melalui" (〜を通じて・〜を通して)</h3>' +
                        '<p><strong>〜を通じて</strong> dan <strong>〜を通して</strong> digunakan untuk menyatakan bahwa sesuatu dilakukan atau diperoleh <strong>melalui perantara, media, pengalaman, atau suatu proses</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + を通じて / を通して</strong></p>' +

                        '<p><strong>Contoh:</strong> インターネットを通じて世界中の情報を得ることができます。</p>' +
                        '<p><em>Intaanetto o tsuujite sekaijuu no jouhou o eru koto ga dekimasu.</em></p>' +
                        '<p>Kita dapat memperoleh informasi dari seluruh dunia melalui internet.</p>' +

                        '<p><strong>Contoh:</strong> 友達を通してその会社を紹介してもらいました。</p>' +
                        '<p><em>Tomodachi o tooshite sono kaisha o shoukai shite moraimashita.</em></p>' +
                        '<p>Saya diperkenalkan kepada perusahaan tersebut melalui teman.</p>' +

                        '<h3>2. Menunjukkan Perantara</h3>' +
                        '<p>Pola ini sering digunakan ketika seseorang memperoleh informasi, hubungan, kesempatan, atau pengalaman <strong>melalui orang atau media tertentu</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 日本人の友人を通じて日本の文化を知りました。</p>' +
                        '<p><em>Nihonjin no yuujin o tsuujite Nihon no bunka o shirimasita.</em></p>' +
                        '<p>Saya mengenal budaya Jepang melalui teman orang Jepang.</p>' +

                        '<p><strong>Contoh:</strong> このサイトを通して仕事を探しました。</p>' +
                        '<p><em>Kono saito o tooshite shigoto o sagashimashita.</em></p>' +
                        '<p>Saya mencari pekerjaan melalui situs ini.</p>' +

                        '<h3>3. Menyatakan "Sepanjang / Selama"</h3>' +
                        '<p>〜を通じて dan 〜を通して juga dapat menunjukkan bahwa sesuatu terjadi <strong>selama seluruh periode waktu atau di seluruh wilayah</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 一年を通じて暖かい気候です。</p>' +
                        '<p><em>Ichinen o tsuujite atatakai kikou desu.</em></p>' +
                        '<p>Cuacanya hangat sepanjang tahun.</p>' +

                        '<p><strong>Contoh:</strong> 全国を通してこのサービスが利用できます。</p>' +
                        '<p><em>Zenkoku o tooshite kono saabisu ga riyou dekimasu.</em></p>' +
                        '<p>Layanan ini dapat digunakan di seluruh negeri.</p>' +

                        '<h3>4. Perbedaan 〜を通じて dan 〜を通して</h3>' +
                        '<p>Keduanya sering dapat saling menggantikan. Namun, secara umum:</p>' +

                        '<ul>' +
                            '<li><strong>〜を通じて:</strong> lebih formal dan sering ditemukan dalam tulisan.</li>' +
                            '<li><strong>〜を通して:</strong> lebih umum dan dapat digunakan dalam percakapan.</li>' +
                        '</ul>' +

                        '<h3>5. Perbedaan dengan 〜によって</h3>' +
                        '<p><strong>〜によって</strong> dapat menunjukkan sarana atau cara, sedangkan <strong>〜を通じて / 〜を通して</strong> lebih menonjolkan adanya <strong>perantara atau media</strong>.</p>' +

                        '<p><strong>Contoh:</strong> インターネットによって情報を得ます。</p>' +
                        '<p>Mendapatkan informasi melalui internet.</p>' +

                        '<p><strong>Contoh:</strong> インターネットを通じて情報を得ます。</p>' +
                        '<p>Mendapatkan informasi melalui perantara internet.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Ingat dua makna utama:</p>' +
                        '<ul>' +
                            '<li><strong>Melalui perantara/media:</strong> 友達を通して...</li>' +
                            '<li><strong>Sepanjang periode/wilayah:</strong> 一年を通じて...</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-38",
                    title: "Pelajaran 38: Bagi / Menurut Sudut Pandang (〜にとって)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Bagi..." (〜にとって)</h3>' +
                        '<p><strong>〜にとって</strong> digunakan untuk menyatakan sudut pandang, penilaian, atau kepentingan seseorang terhadap suatu hal. Artinya adalah <strong>"bagi...", "menurut...", atau "dari sudut pandang..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + にとって</strong></p>' +

                        '<p><strong>Contoh:</strong> 私にとって家族が一番大切です。</p>' +
                        '<p><em>Watashi ni totte kazoku ga ichiban taisetsu desu.</em></p>' +
                        '<p>Bagi saya, keluarga adalah yang paling penting.</p>' +

                        '<p><strong>Contoh:</strong> 学生にとって、この経験は貴重です。</p>' +
                        '<p><em>Gakusei ni totte, kono keiken wa kichou desu.</em></p>' +
                        '<p>Bagi siswa, pengalaman ini sangat berharga.</p>' +

                        '<h3>2. Menunjukkan Penilaian dari Sudut Pandang Tertentu</h3>' +
                        '<p>Pola ini digunakan ketika suatu hal dinilai berbeda tergantung pada siapa yang melihat atau mengalami keadaan tersebut.</p>' +

                        '<p><strong>Contoh:</strong> 外国人にとって、日本語の敬語は難しいです。</p>' +
                        '<p><em>Gaikokujin ni totte, Nihongo no keigo wa muzukashii desu.</em></p>' +
                        '<p>Bagi orang asing, bahasa hormat Jepang sulit.</p>' +

                        '<p><strong>Contoh:</strong> 高齢者にとって、使いやすいデザインが必要です。</p>' +
                        '<p><em>Koureisha ni totte, tsukaiyasui dezain ga hitsuyou desu.</em></p>' +
                        '<p>Bagi lansia, diperlukan desain yang mudah digunakan.</p>' +

                        '<h3>3. Bentuk Negatif</h3>' +
                        '<p>〜にとって dapat digunakan dengan bentuk negatif untuk menyatakan bahwa sesuatu <strong>tidak baik, tidak penting, atau tidak menguntungkan bagi seseorang</strong>.</p>' +

                        '<p><strong>Contoh:</strong> これは私にとって必要ではありません。</p>' +
                        '<p><em>Kore wa watashi ni totte hitsuyou de wa arimasen.</em></p>' +
                        '<p>Ini tidak diperlukan bagi saya.</p>' +

                        '<h3>4. Perbedaan dengan 〜に対して</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜にとって</td>' +
                                    '<td>Bagi / dari sudut pandang</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に対して</td>' +
                                    '<td>Terhadap / kepada / berlawanan dengan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 私にとって大切です。</p>' +
                        '<p>Itu penting bagi saya.</p>' +

                        '<p><strong>Contoh:</strong> 私に対して失礼です。</p>' +
                        '<p>Itu tidak sopan terhadap saya.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika konteksnya berbicara tentang <strong>penilaian atau manfaat dari sudut pandang seseorang</strong>, gunakan <strong>〜にとって</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-39",
                    title: "Pelajaran 39: Sebagai / Dalam Kapasitas (〜として・〜としての)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Sebagai" (〜として)</h3>' +
                        '<p><strong>〜として</strong> digunakan ketika seseorang atau sesuatu menjalankan <strong>peran, fungsi, posisi, status, atau identitas tertentu</strong>. Artinya adalah <strong>"sebagai..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + として</strong></p>' +

                        '<p><strong>Contoh:</strong> 私は教師として働いています。</p>' +
                        '<p><em>Watashi wa kyoushi toshite hataraiteimasu.</em></p>' +
                        '<p>Saya bekerja sebagai guru.</p>' +

                        '<p><strong>Contoh:</strong> 彼は会社の代表として会議に参加しました。</p>' +
                        '<p><em>Kare wa kaisha no daihyou toshite kaigi ni sanka shimashita.</em></p>' +
                        '<p>Dia mengikuti rapat sebagai perwakilan perusahaan.</p>' +

                        '<h3>2. Menunjukkan Fungsi atau Kegunaan</h3>' +
                        '<p>〜として tidak hanya digunakan untuk manusia. Benda atau sesuatu juga dapat memiliki fungsi tertentu.</p>' +

                        '<p><strong>Contoh:</strong> この部屋は会議室として使われています。</p>' +
                        '<p><em>Kono heya wa kaigishitsu toshite tsukawareteimasu.</em></p>' +
                        '<p>Ruangan ini digunakan sebagai ruang rapat.</p>' +

                        '<p><strong>Contoh:</strong> この本は日本語の教材として使えます。</p>' +
                        '<p><em>Kono hon wa Nihongo no kyouzai toshite tsukaemasu.</em></p>' +
                        '<p>Buku ini dapat digunakan sebagai bahan ajar bahasa Jepang.</p>' +

                        '<h3>3. Bentuk 〜としての + Kata Benda</h3>' +
                        '<p>Jika ingin menerangkan kata benda berikutnya, gunakan <strong>〜としての + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 教師としての責任は大きいです。</p>' +
                        '<p><em>Kyoushi toshite no sekinin wa ookii desu.</em></p>' +
                        '<p>Tanggung jawab sebagai guru besar.</p>' +

                        '<p><strong>Contoh:</strong> 社会人としてのマナーを身につける必要があります。</p>' +
                        '<p><em>Shakaijin toshite no manaa o mi ni tsukeru hitsuyou ga arimasu.</em></p>' +
                        '<p>Perlu mempelajari tata krama sebagai anggota masyarakat yang bekerja.</p>' +

                        '<h3>4. Perbedaan dengan 〜にとって</h3>' +
                        '<p><strong>〜として</strong> menunjukkan <strong>peran atau status</strong>, sedangkan <strong>〜にとって</strong> menunjukkan <strong>sudut pandang atau penilaian</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 私は教師として働いています。</p>' +
                        '<p>Saya bekerja sebagai guru.</p>' +

                        '<p><strong>Contoh:</strong> 教師にとって学生は大切です。</p>' +
                        '<p>Bagi seorang guru, siswa itu penting.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika arti bahasa Indonesianya dapat diterjemahkan sebagai <strong>"sebagai..."</strong>, terutama ketika menunjukkan peran, posisi, atau fungsi, perhatikan pola <strong>〜として</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-40",
                    title: "Pelajaran 40: Seiring dengan / Bersamaan dengan (〜に伴って・〜に伴い・〜に伴う)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Seiring dengan" (〜に伴って)</h3>' +
                        '<p><strong>〜に伴って</strong> digunakan ketika suatu perubahan atau perkembangan menyebabkan <strong>perubahan lain yang terjadi bersamaan atau mengikutinya</strong>. Artinya dapat berupa <strong>"seiring dengan", "bersamaan dengan", atau "mengikuti"</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + に伴って</strong></p>' +
                        '<p><strong>Bentuk Biasa + のに伴って</strong> juga dapat digunakan dalam konteks tertentu.</p>' +

                        '<p><strong>Contoh:</strong> 経済の発展に伴って、生活も便利になりました。</p>' +
                        '<p><em>Keizai no hatten ni tomonatte, seikatsu mo benri ni narimashita.</em></p>' +
                        '<p>Seiring dengan perkembangan ekonomi, kehidupan juga menjadi lebih nyaman.</p>' +

                        '<p><strong>Contoh:</strong> 人口の増加に伴って、交通問題も増えています。</p>' +
                        '<p><em>Jinkou no zouka ni tomonatte, koutsuu mondai mo fueteimasu.</em></p>' +
                        '<p>Seiring dengan meningkatnya jumlah penduduk, masalah lalu lintas juga meningkat.</p>' +

                        '<h3>2. Bentuk 〜に伴い</h3>' +
                        '<p><strong>〜に伴い</strong> merupakan bentuk yang lebih formal dari <strong>〜に伴って</strong> dan sering ditemukan dalam berita, pengumuman, dokumen, dan tulisan resmi.</p>' +

                        '<p><strong>Contoh:</strong> 経営方針の変更に伴い、サービス内容が変わります。</p>' +
                        '<p><em>Keiei houshin no henkou ni tomonai, saabisu naiyou ga kawarimasu.</em></p>' +
                        '<p>Seiring dengan perubahan kebijakan manajemen, isi layanan akan berubah.</p>' +

                        '<h3>3. Bentuk 〜に伴う + Kata Benda</h3>' +
                        '<p>Jika digunakan untuk menerangkan kata benda, gunakan <strong>〜に伴う + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 地震に伴う被害が発生しました。</p>' +
                        '<p><em>Jishin ni tomonau higai ga hassei shimashita.</em></p>' +
                        '<p>Kerusakan yang menyertai gempa telah terjadi.</p>' +

                        '<p><strong>Contoh:</strong> 人口増加に伴う問題について話し合いました。</p>' +
                        '<p><em>Jinkou zouka ni tomonau mondai ni tsuite hanashiaimashita.</em></p>' +
                        '<p>Kami membahas masalah yang menyertai peningkatan jumlah penduduk.</p>' +

                        '<h3>4. Hubungan Perubahan</h3>' +
                        '<p>Pola ini sering digunakan ketika <strong>perubahan pertama diikuti oleh perubahan kedua</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 高齢化に伴って、介護サービスの需要が高まっています。</p>' +
                        '<p><em>Koureika ni tomonatte, kaigo saabisu no juyou ga takamatteimasu.</em></p>' +
                        '<p>Seiring dengan meningkatnya populasi lansia, permintaan terhadap layanan perawatan meningkat.</p>' +

                        '<h3>5. Perbedaan dengan 〜につれて</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜につれて</td>' +
                                    '<td>Seiring perubahan secara bertahap; umum</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に伴って</td>' +
                                    '<td>Seiring perubahan/perkembangan; lebih formal</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に伴い</td>' +
                                    '<td>Bentuk formal dari 〜に伴って</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 年齢を重ねるにつれて、体力が落ちます。</p>' +
                        '<p>Seiring bertambahnya usia, kekuatan fisik menurun.</p>' +

                        '<p><strong>Contoh:</strong> 経済の発展に伴って、都市も変化しています。</p>' +
                        '<p>Seiring perkembangan ekonomi, kota juga mengalami perubahan.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Hafalkan tiga bentuk berikut:</p>' +
                        '<ul>' +
                            '<li><strong>〜に伴って:</strong> seiring dengan...</li>' +
                            '<li><strong>〜に伴い:</strong> seiring dengan... (formal)</li>' +
                            '<li><strong>〜に伴う + Kata Benda:</strong> ... yang menyertai / mengikuti...</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-41",
                    title: "Pelajaran 41: Tidak Hanya... Tetapi Juga... (〜ばかりか・〜だけでなく)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Tidak Hanya..., Tetapi Juga..." (〜ばかりか)</h3>' +
                        '<p><strong>〜ばかりか</strong> digunakan untuk menyatakan bahwa sesuatu tidak hanya memiliki keadaan pertama, tetapi juga keadaan kedua yang biasanya <strong>lebih mengejutkan, lebih besar, atau di luar dugaan</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja bentuk biasa + ばかりか</strong></li>' +
                            '<li><strong>Kata Sifat-i + ばかりか</strong></li>' +
                            '<li><strong>Kata Sifat-na + な / である + ばかりか</strong></li>' +
                            '<li><strong>Kata Benda + ばかりか</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 彼は日本語ばかりか、英語も話せます。</p>' +
                        '<p><em>Kare wa Nihongo bakari ka, eigo mo hanasemasu.</em></p>' +
                        '<p>Dia tidak hanya bisa bahasa Jepang, tetapi juga bisa bahasa Inggris.</p>' +

                        '<p><strong>Contoh:</strong> この店は料理がおいしいばかりか、値段も安いです。</p>' +
                        '<p><em>Kono mise wa ryouri ga oishii bakari ka, nedan mo yasui desu.</em></p>' +
                        '<p>Restoran ini bukan hanya makanannya enak, tetapi harganya juga murah.</p>' +

                        '<h3>2. Menunjukkan Hal yang Lebih dari Perkiraan</h3>' +
                        '<p>Sering kali, informasi setelah <strong>ばかりか</strong> memiliki nilai yang lebih kuat atau lebih mengejutkan daripada informasi sebelumnya.</p>' +

                        '<p><strong>Contoh:</strong> 彼は英語ばかりか、中国語まで話せます。</p>' +
                        '<p><em>Kare wa eigo bakari ka, chuugokugo made hanasemasu.</em></p>' +
                        '<p>Dia bukan hanya bisa bahasa Inggris, bahkan bahasa Mandarin pun bisa.</p>' +

                        '<p>Kata <strong>まで</strong> pada bagian kedua menekankan bahwa hal tersebut lebih jauh dari perkiraan.</p>' +

                        '<h3>3. Bentuk 〜ばかりでなく</h3>' +
                        '<p><strong>〜ばかりでなく</strong> memiliki arti hampir sama dengan <strong>〜ばかりか</strong>, yaitu "tidak hanya..., tetapi juga...". Bentuk ini lebih netral.</p>' +

                        '<p><strong>Contoh:</strong> この仕事は給料がいいばかりでなく、働く時間も自由です。</p>' +
                        '<p><em>Kono shigoto wa kyuuryou ga ii bakari denaku, hataraku jikan mo jiyuu desu.</em></p>' +
                        '<p>Pekerjaan ini tidak hanya gajinya bagus, tetapi waktu kerjanya juga fleksibel.</p>' +

                        '<h3>4. Perbandingan dengan 〜だけでなく</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜だけでなく</td>' +
                                    '<td>Tidak hanya... tetapi juga... (umum)</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ばかりか</td>' +
                                    '<td>Tidak hanya... bahkan... (lebih kuat/formal)</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜ばかりでなく</td>' +
                                    '<td>Tidak hanya... tetapi juga... (lebih formal)</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 日本語だけでなく、英語も勉強しています。</p>' +
                        '<p>Saya belajar bukan hanya bahasa Jepang, tetapi juga bahasa Inggris.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Jika menemukan <strong>〜ばかりか</strong> dalam bacaan, segera pikirkan pola:</p>' +
                        '<p><strong>AばかりかB → bukan hanya A, bahkan B</strong></p>' +

                    '</div>'
                },

                {
                    id: "n3-42",
                    title: "Pelajaran 42: Sampai / Bahkan / Sejauh (〜さえ・〜まで)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Penekanan "Bahkan" (〜さえ)</h3>' +
                        '<p><strong>〜さえ</strong> digunakan untuk menekankan sesuatu yang dianggap sebagai contoh ekstrem. Artinya dapat berupa <strong>"bahkan", "sampai-sampai", atau "setidaknya"</strong>, tergantung konteks.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + さえ</strong></p>' +

                        '<p><strong>Contoh:</strong> 忙しくて、昼ご飯を食べる時間さえありませんでした。</p>' +
                        '<p><em>Isogashikute, hirugohan o taberu jikan sae arimasen deshita.</em></p>' +
                        '<p>Saya sangat sibuk sampai bahkan tidak punya waktu untuk makan siang.</p>' +

                        '<p><strong>Contoh:</strong> ひらがなさえ書けません。</p>' +
                        '<p><em>Hiragana sae kakemasen.</em></p>' +
                        '<p>Bahkan hiragana pun tidak bisa ditulis.</p>' +

                        '<h3>2. 〜さえ〜ば = Asalkan...</h3>' +
                        '<p>Salah satu pola penting JLPT N3 adalah <strong>〜さえ〜ば</strong>. Pola ini menyatakan bahwa <strong>jika satu syarat minimum terpenuhi, hal lain dianggap tidak menjadi masalah</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Benda + さえ + すれば</strong></li>' +
                            '<li><strong>Kata Kerja bentuk ます tanpa ます + さえすれば</strong></li>' +
                            '<li><strong>Kata Kerja bentuk て + さえいれば</strong></li>' +
                            '<li><strong>Kata Sifat / Kata Benda + でさえあれば</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> お金さえあれば、何でも買えます。</p>' +
                        '<p><em>Okane sae areba, nandemo kaemasu.</em></p>' +
                        '<p>Asalkan ada uang, apa pun bisa dibeli.</p>' +

                        '<p><strong>Contoh:</strong> 元気でさえあれば、何でもできます。</p>' +
                        '<p><em>Genki de sae areba, nandemo dekimasu.</em></p>' +
                        '<p>Asalkan sehat, apa pun bisa dilakukan.</p>' +

                        '<h3>3. Penekanan dengan 〜まで</h3>' +
                        '<p><strong>〜まで</strong> dapat digunakan untuk menunjukkan sesuatu yang dianggap ekstrem atau di luar dugaan. Dalam konteks ini artinya mendekati <strong>"bahkan sampai..."</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 子供までそのニュースを知っています。</p>' +
                        '<p><em>Kodomo made sono nyuusu o shitteimasu.</em></p>' +
                        '<p>Bahkan anak-anak pun mengetahui berita tersebut.</p>' +

                        '<p><strong>Contoh:</strong> 家族まで心配しています。</p>' +
                        '<p><em>Kazoku made shinpai shiteimasu.</em></p>' +
                        '<p>Bahkan keluarga saya pun khawatir.</p>' +

                        '<h3>4. Perbedaan 〜さえ dan 〜まで</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Fungsi utama</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜さえ</td>' +
                                    '<td>Menekankan contoh ekstrem atau syarat minimum</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜まで</td>' +
                                    '<td>Menunjukkan batas atau sesuatu yang bahkan termasuk di dalamnya</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan perbedaan makna:</p>' +
                        '<ul>' +
                            '<li><strong>お金さえあれば</strong> → asalkan ada uang.</li>' +
                            '<li><strong>子供さえ知っている</strong> → bahkan anak-anak pun tahu.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-43",
                    title: "Pelajaran 43: Justru / Sebaliknya / Daripada (〜むしろ・〜かえって・〜どころか)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Justru / Malah" (〜むしろ)</h3>' +
                        '<p><strong>〜むしろ</strong> digunakan ketika pembicara memilih atau menilai suatu hal sebagai pilihan yang lebih tepat dibandingkan pilihan sebelumnya.</p>' +

                        '<p>Artinya dapat diterjemahkan sebagai <strong>"justru", "malah", atau "lebih tepatnya"</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 電車より、むしろバスのほうが便利です。</p>' +
                        '<p><em>Densha yori, mushiro basu no hou ga benri desu.</em></p>' +
                        '<p>Daripada kereta, justru bus lebih nyaman.</p>' +

                        '<p><strong>Contoh:</strong> 休むより、むしろ少し運動したほうがいいです。</p>' +
                        '<p><em>Yasumu yori, mushiro sukoshi undou shita hou ga ii desu.</em></p>' +
                        '<p>Daripada beristirahat, justru lebih baik berolahraga sedikit.</p>' +

                        '<h3>2. Menyatakan "Malah / Justru Berlawanan" (〜かえって)</h3>' +
                        '<p><strong>〜かえって</strong> digunakan ketika hasil yang terjadi ternyata <strong>berlawanan dengan apa yang diharapkan</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 薬を飲んだら、かえって気分が悪くなりました。</p>' +
                        '<p><em>Kusuri o nondara, kaette kibun ga waruku narimashita.</em></p>' +
                        '<p>Setelah minum obat, malah kondisi saya menjadi lebih buruk.</p>' +

                        '<p><strong>Contoh:</strong> 急いだので、かえって時間がかかりました。</p>' +
                        '<p><em>Isoida node, kaette jikan ga kakarimashita.</em></p>' +
                        '<p>Karena terburu-buru, justru membutuhkan waktu lebih lama.</p>' +

                        '<h3>3. Menyatakan "Bukan Hanya..., Malah..." (〜どころか)</h3>' +
                        '<p><strong>〜どころか</strong> digunakan untuk menyangkal suatu perkiraan atau keadaan yang lebih ringan, kemudian menyatakan bahwa kenyataan sebenarnya <strong>jauh berbeda atau bahkan lebih ekstrem</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>AどころかB</strong></p>' +

                        '<p><strong>Contoh:</strong> 彼は日本語どころか、英語も話せません。</p>' +
                        '<p><em>Kare wa Nihongo dokoro ka, eigo mo hanasemasen.</em></p>' +
                        '<p>Bukan hanya tidak bisa bahasa Jepang, bahasa Inggris pun dia tidak bisa.</p>' +

                        '<p><strong>Contoh:</strong> 休むどころか、朝からずっと働いています。</p>' +
                        '<p><em>Yasumu dokoro ka, asa kara zutto hataraiteimasu.</em></p>' +
                        '<p>Bukan beristirahat, malah sejak pagi terus bekerja.</p>' +

                        '<h3>4. Perbandingan</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>むしろ</td>' +
                                    '<td>Justru / lebih tepatnya</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>かえって</td>' +
                                    '<td>Malah, hasilnya berlawanan dari harapan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>どころか</td>' +
                                    '<td>Bukan hanya A, malah B / jauh dari A</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Kunci membedakannya adalah:</p>' +
                        '<ul>' +
                            '<li><strong>むしろ</strong> → memilih yang lebih tepat.</li>' +
                            '<li><strong>かえって</strong> → hasilnya berlawanan dari harapan.</li>' +
                            '<li><strong>どころか</strong> → kenyataannya jauh dari perkiraan.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-44",
                    title: "Pelajaran 44: Hampir / Baru Saja / Tidak Lagi (〜かける・〜かけの・〜かけだ)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Belum Selesai / Sedang dalam Proses" (〜かける)</h3>' +
                        '<p><strong>〜かける</strong> digunakan ketika suatu tindakan <strong>baru dimulai tetapi belum selesai</strong>. Pola ini menunjukkan sesuatu yang masih dalam proses.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Kerja bentuk ます tanpa ます + かける</strong></p>' +

                        '<p><strong>Contoh:</strong> まだ食べかけています。</p>' +
                        '<p><em>Mada tabekaketeimasu.</em></p>' +
                        '<p>Masih dalam proses makan.</p>' +

                        '<p><strong>Contoh:</strong> 読みかけの本を机の上に置きました。</p>' +
                        '<p><em>Yomikake no hon o tsukue no ue ni okimashita.</em></p>' +
                        '<p>Saya meletakkan buku yang belum selesai dibaca di atas meja.</p>' +

                        '<h3>2. Bentuk 〜かけの + Kata Benda</h3>' +
                        '<p>Jika <strong>〜かけ</strong> digunakan untuk menerangkan kata benda, gunakan pola <strong>Vます + かけの + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 書きかけの手紙があります。</p>' +
                        '<p><em>Kakikake no tegami ga arimasu.</em></p>' +
                        '<p>Ada surat yang belum selesai ditulis.</p>' +

                        '<p><strong>Contoh:</strong> 食べかけのケーキを冷蔵庫に入れました。</p>' +
                        '<p><em>Tabekake no keeki o reizouko ni iremashita.</em></p>' +
                        '<p>Saya memasukkan kue yang belum selesai dimakan ke dalam kulkas.</p>' +

                        '<h3>3. Bentuk 〜かけだ</h3>' +
                        '<p><strong>〜かけだ</strong> menyatakan bahwa suatu tindakan atau proses berada dalam keadaan belum selesai.</p>' +

                        '<p><strong>Contoh:</strong> その仕事はまだやりかけです。</p>' +
                        '<p><em>Sono shigoto wa mada yarikake desu.</em></p>' +
                        '<p>Pekerjaan itu masih belum selesai.</p>' +

                        '<h3>4. Perbedaan dengan 〜途中</h3>' +
                        '<p><strong>〜途中</strong> berarti "di tengah perjalanan/proses", sedangkan <strong>〜かけ</strong> lebih menekankan bahwa tindakan <strong>belum selesai karena baru dimulai atau terhenti di tengah</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 仕事の途中で電話がかかってきました。</p>' +
                        '<p>Telepon masuk di tengah pekerjaan.</p>' +

                        '<p><strong>Contoh:</strong> 書きかけの手紙をなくしました。</p>' +
                        '<p>Saya kehilangan surat yang belum selesai ditulis.</p>' +

                        '<h3>5. Catatan JLPT N3</h3>' +
                        '<p>Pola ini sering muncul sebagai gabungan kata benda:</p>' +
                        '<ul>' +
                            '<li><strong>読みかけの本</strong> → buku yang belum selesai dibaca.</li>' +
                            '<li><strong>食べかけの料理</strong> → makanan yang belum selesai dimakan.</li>' +
                            '<li><strong>書きかけの手紙</strong> → surat yang belum selesai ditulis.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-45",
                    title: "Pelajaran 45: Menyatakan Batas, Sejauh, dan Sampai (〜に限る・〜に限って・〜限り)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Terbaik adalah..." (〜に限る)</h3>' +
                        '<p><strong>〜に限る</strong> digunakan ketika pembicara menyatakan bahwa suatu pilihan adalah <strong>yang terbaik atau paling cocok</strong> menurut pendapatnya.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + に限る</strong></p>' +
                        '<p><strong>Kata Kerja bentuk biasa + に限る</strong></p>' +

                        '<p><strong>Contoh:</strong> 夏は冷たいビールに限ります。</p>' +
                        '<p><em>Natsu wa tsumetai biiru ni kagirimasu.</em></p>' +
                        '<p>Kalau musim panas, tidak ada yang lebih baik daripada bir dingin.</p>' +

                        '<p><strong>Contoh:</strong> 疲れたときは寝るに限ります。</p>' +
                        '<p><em>Tsukareta toki wa neru ni kagirimasu.</em></p>' +
                        '<p>Kalau lelah, tidak ada yang lebih baik daripada tidur.</p>' +

                        '<h3>2. Menyatakan "Khusus pada..." (〜に限って)</h3>' +
                        '<p><strong>〜に限って</strong> memiliki beberapa penggunaan. Salah satunya adalah menunjukkan <strong>hari, waktu, atau orang tertentu secara khusus</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 大事な日に限って雨が降ります。</p>' +
                        '<p><em>Daiji na hi ni kagitte ame ga furimasu.</em></p>' +
                        '<p>Justru pada hari-hari penting, hujan turun.</p>' +

                        '<p>Dalam penggunaan ini terdapat nuansa bahwa sesuatu yang tidak diharapkan <strong>justru terjadi pada saat tertentu</strong>.</p>' +

                        '<h3>3. 〜限り = Selama / Selagi</h3>' +
                        '<p><strong>〜限り</strong> dapat menunjukkan batas keadaan. Salah satu makna pentingnya adalah <strong>"selama...", "selagi...", atau "sejauh..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + である + 限り</strong></p>' +
                        '<p><strong>Kata Kerja bentuk biasa + 限り</strong></p>' +

                        '<p><strong>Contoh:</strong> 私が知っている限り、彼は正しいです。</p>' +
                        '<p><em>Watashi ga shitteiru kagiri, kare wa tadashii desu.</em></p>' +
                        '<p>Sejauh yang saya tahu, dia benar.</p>' +

                        '<p><strong>Contoh:</strong> 元気である限り、働き続けたいです。</p>' +
                        '<p><em>Genki de aru kagiri, hataraki tsuzuketai desu.</em></p>' +
                        '<p>Selama saya sehat, saya ingin terus bekerja.</p>' +

                        '<h3>4. 〜限りでは = Sejauh yang...</h3>' +
                        '<p><strong>〜限りでは</strong> digunakan untuk menyatakan batas informasi yang diketahui pembicara.</p>' +

                        '<p><strong>Contoh:</strong> 私が調べた限りでは、問題はありません。</p>' +
                        '<p><em>Watashi ga shirabeta kagiri dewa, mondai wa arimasen.</em></p>' +
                        '<p>Sejauh yang saya periksa, tidak ada masalah.</p>' +

                        '<p><strong>Contoh:</strong> 私の知る限りでは、彼はまだ日本にいます。</p>' +
                        '<p><em>Watashi no shiru kagiri dewa, kare wa mada Nihon ni imasu.</em></p>' +
                        '<p>Sejauh yang saya tahu, dia masih berada di Jepang.</p>' +

                        '<h3>5. Perbandingan</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜に限る</td>' +
                                    '<td>Tidak ada yang lebih baik daripada...</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に限って</td>' +
                                    '<td>Khusus pada..., justru pada...</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜限り</td>' +
                                    '<td>Selama / sejauh / sepanjang batas...</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜限りでは</td>' +
                                    '<td>Sejauh yang diketahui/diteliti...</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jangan menyamakan semua <strong>限る</strong>. Perhatikan pola lengkapnya:</p>' +
                        '<ul>' +
                            '<li><strong>〜に限る</strong> → pilihan terbaik.</li>' +
                            '<li><strong>〜に限って</strong> → justru pada saat tertentu.</li>' +
                            '<li><strong>〜限り</strong> → selama/sejauh batas tertentu.</li>' +
                            '<li><strong>〜限りでは</strong> → sejauh informasi yang dimiliki.</li>' +
                        '</ul>' +

                    '</div>'
                },

                {
                    id: "n3-46",
                    title: "Pelajaran 46: Seandainya / Kalau Bukan Karena / Tanpa (〜なければ・〜なかったら・〜なかったなら)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Pengandaian Negatif (〜なければ)</h3>' +
                        '<p><strong>〜なければ</strong> merupakan bentuk pengandaian dari bentuk negatif. Pola ini berarti <strong>"jika tidak...", "kalau tidak...", atau "jika bukan karena..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja bentuk ない → ない diganti なければ</strong></li>' +
                            '<li><strong>Kata Sifat-i:</strong> 〜くなければ</li>' +
                            '<li><strong>Kata Sifat-na:</strong> 〜でなければ</li>' +
                            '<li><strong>Kata Benda:</strong> 〜でなければ</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 明日雨が降らなければ、出かけます。</p>' +
                        '<p><em>Ashita ame ga furanakereba, dekakemasu.</em></p>' +
                        '<p>Kalau besok tidak hujan, saya akan pergi keluar.</p>' +

                        '<p><strong>Contoh:</strong> 安全でなければ、この仕事はできません。</p>' +
                        '<p><em>Anzen de nakereba, kono shigoto wa dekimasen.</em></p>' +
                        '<p>Kalau tidak aman, pekerjaan ini tidak bisa dilakukan.</p>' +

                        '<h3>2. "Kalau Tidak Ada..." dengan 〜がなければ</h3>' +
                        '<p>Untuk kata benda, pola <strong>〜がなければ</strong> sering digunakan untuk menyatakan bahwa sesuatu tidak ada atau tidak tersedia.</p>' +

                        '<p><strong>Contoh:</strong> お金がなければ、生活できません。</p>' +
                        '<p><em>Okane ga nakereba, seikatsu dekimasen.</em></p>' +
                        '<p>Kalau tidak ada uang, tidak bisa hidup.</p>' +

                        '<h3>3. Pengandaian Masa Lalu (〜なかったら)</h3>' +
                        '<p><strong>〜なかったら</strong> digunakan ketika membicarakan kondisi negatif yang berkaitan dengan masa lalu atau suatu kejadian tertentu. Artinya adalah <strong>"kalau tidak..." atau "seandainya tidak..."</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 彼が教えてくれなかったら、分かりませんでした。</p>' +
                        '<p><em>Kare ga oshiete kurenakattara, wakarimasen deshita.</em></p>' +
                        '<p>Kalau dia tidak memberitahu saya, saya tidak akan tahu.</p>' +

                        '<p><strong>Contoh:</strong> 電車が遅れなかったら、間に合ったでしょう。</p>' +
                        '<p><em>Densha ga okurenakattara, maniaitta deshou.</em></p>' +
                        '<p>Kalau keretanya tidak terlambat, mungkin saya akan tepat waktu.</p>' +

                        '<h3>4. Pengandaian Hipotesis dengan 〜なかったなら</h3>' +
                        '<p><strong>〜なかったなら</strong> dapat digunakan untuk membuat pengandaian mengenai keadaan yang tidak terjadi. Nuansanya sering lebih kuat dalam membicarakan situasi hipotetis atau hasil yang berbeda.</p>' +

                        '<p><strong>Contoh:</strong> もし彼が来なかったなら、どうしますか。</p>' +
                        '<p><em>Moshi kare ga konakatta nara, dou shimasu ka.</em></p>' +
                        '<p>Kalau seandainya dia tidak datang, apa yang akan kamu lakukan?</p>' +

                        '<h3>5. "Kalau Bukan Karena..." (〜なければ)</h3>' +
                        '<p>〜なければ juga dapat digunakan untuk menyatakan bahwa suatu hasil tidak akan terjadi <strong>tanpa adanya seseorang atau sesuatu</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 先生の助けがなければ、試験に合格できなかったでしょう。</p>' +
                        '<p><em>Sensei no tasuke ga nakereba, shiken ni goukaku dekinakatta deshou.</em></p>' +
                        '<p>Kalau bukan karena bantuan guru, mungkin saya tidak akan lulus ujian.</p>' +

                        '<h3>6. Perbedaan Nuansa</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜なければ</td>' +
                                    '<td>Jika tidak / kalau tidak</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜なかったら</td>' +
                                    '<td>Kalau tidak terjadi / seandainya tidak</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜なかったなら</td>' +
                                    '<td>Seandainya keadaan masa lalu berbeda</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>7. Catatan JLPT N3</h3>' +
                        '<p>Perhatikan hubungan waktunya. <strong>〜なければ</strong> sering digunakan untuk syarat umum atau masa depan, sedangkan <strong>〜なかったら</strong> sering digunakan ketika membicarakan kondisi tertentu yang sudah terjadi atau akan terjadi.</p>' +

                    '</div>'
                },

                {
                    id: "n3-47",
                    title: "Pelajaran 47: Walaupun / Meskipun / Tidak Peduli (〜ても・〜たとえ〜ても・〜にかかわらず)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Walaupun / Meskipun" (〜ても)</h3>' +
                        '<p><strong>〜ても</strong> digunakan untuk menyatakan bahwa hasil pada klausa utama tetap sama <strong>meskipun kondisi tertentu terjadi</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<ul>' +
                            '<li><strong>Kata Kerja bentuk て + も</strong></li>' +
                            '<li><strong>Kata Sifat-i → くても</strong></li>' +
                            '<li><strong>Kata Sifat-na → でも</strong></li>' +
                            '<li><strong>Kata Benda → でも</strong></li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 雨が降っても、試合をします。</p>' +
                        '<p><em>Ame ga futte mo, shiai o shimasu.</em></p>' +
                        '<p>Walaupun hujan, pertandingan tetap dilaksanakan.</p>' +

                        '<p><strong>Contoh:</strong> 高くても、この商品を買いたいです。</p>' +
                        '<p><em>Takakute mo, kono shouhin o kaitai desu.</em></p>' +
                        '<p>Walaupun mahal, saya ingin membeli produk ini.</p>' +

                        '<h3>2. Menekankan "Sekalipun" (たとえ〜ても)</h3>' +
                        '<p><strong>たとえ〜ても</strong> digunakan untuk memberikan penekanan yang lebih kuat terhadap kondisi yang dianggap tidak mengubah hasil.</p>' +

                        '<p><strong>Contoh:</strong> たとえ失敗しても、もう一度挑戦します。</p>' +
                        '<p><em>Tatoe shippai shite mo, mou ichido chousen shimasu.</em></p>' +
                        '<p>Sekalipun gagal, saya akan mencoba sekali lagi.</p>' +

                        '<p><strong>Contoh:</strong> たとえ難しくても、最後までやります。</p>' +
                        '<p><em>Tatoe muzukashikute mo, saigo made yarimasu.</em></p>' +
                        '<p>Sekalipun sulit, saya akan melakukannya sampai akhir.</p>' +

                        '<h3>3. Tidak Peduli "Apakah A atau B" (〜にかかわらず)</h3>' +
                        '<p><strong>〜にかかわらず</strong> digunakan untuk menyatakan bahwa hasil atau tindakan <strong>tidak dipengaruhi oleh suatu kondisi atau perbedaan</strong>. Artinya adalah <strong>"tidak peduli...", "terlepas dari...", atau "tanpa memandang..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + にかかわらず</strong></p>' +

                        '<p><strong>Contoh:</strong> 年齢にかかわらず、誰でも参加できます。</p>' +
                        '<p><em>Nenrei ni kakawarazu, dare demo sanka dekimasu.</em></p>' +
                        '<p>Tanpa memandang usia, siapa pun dapat berpartisipasi.</p>' +

                        '<p><strong>Contoh:</strong> 経験の有無にかかわらず応募できます。</p>' +
                        '<p><em>Keiken no umu ni kakawarazu oubo dekimasu.</em></p>' +
                        '<p>Terlepas dari ada atau tidaknya pengalaman, Anda dapat melamar.</p>' +

                        '<h3>4. Pola A・B + にかかわらず</h3>' +
                        '<p>Pola ini sering muncul dengan dua keadaan yang berlawanan, misalnya <strong>ある・ない</strong>, <strong>男女</strong>, atau <strong>年齢</strong> tertentu.</p>' +

                        '<p><strong>Contoh:</strong> 男女にかかわらず応募できます。</p>' +
                        '<p><em>Danjo ni kakawarazu oubo dekimasu.</em></p>' +
                        '<p>Pria maupun wanita dapat melamar.</p>' +

                        '<h3>5. Perbandingan</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜ても</td>' +
                                    '<td>Walaupun / meskipun</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>たとえ〜ても</td>' +
                                    '<td>Sekalipun / walaupun benar-benar</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜にかかわらず</td>' +
                                    '<td>Tidak peduli / terlepas dari</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jika soal menunjukkan bahwa <strong>hasil tidak berubah meskipun kondisi berbeda</strong>, perhatikan pola <strong>〜ても</strong>. Jika menunjukkan bahwa suatu perbedaan <strong>tidak berpengaruh sama sekali</strong>, 〜にかかわらず sering menjadi pilihan.</p>' +

                    '</div>'
                },

                {
                    id: "n3-48",
                    title: "Pelajaran 48: Selain / Kecuali / Tidak Termasuk (〜を除いて・〜を除く)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Kecuali..." (〜を除いて)</h3>' +
                        '<p><strong>〜を除いて</strong> digunakan untuk menyatakan bahwa seseorang atau sesuatu <strong>dikecualikan dari kelompok atau keadaan tertentu</strong>. Artinya adalah <strong>"kecuali...", "tidak termasuk...", atau "dengan mengecualikan..."</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + を除いて</strong></p>' +

                        '<p><strong>Contoh:</strong> 日曜日を除いて、毎日営業しています。</p>' +
                        '<p><em>Nichiyoubi o nozoite, mainichi eigyou shiteimasu.</em></p>' +
                        '<p>Kecuali hari Minggu, toko buka setiap hari.</p>' +

                        '<p><strong>Contoh:</strong> 彼を除いて全員が参加しました。</p>' +
                        '<p><em>Kare o nozoite zenin ga sanka shimashita.</em></p>' +
                        '<p>Kecuali dia, semua orang ikut berpartisipasi.</p>' +

                        '<h3>2. Bentuk 〜を除く + Kata Benda</h3>' +
                        '<p>Jika pola ini langsung menerangkan kata benda, gunakan <strong>〜を除く + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 一部を除く商品がセールになっています。</p>' +
                        '<p><em>Ichibu o nozoku shouhin ga seeru ni natteimasu.</em></p>' +
                        '<p>Produk selain sebagian tertentu sedang didiskon.</p>' +

                        '<p><strong>Contoh:</strong> 東京を除く地域では雪が降るでしょう。</p>' +
                        '<p><em>Toukyou o nozoku chiiki de wa yuki ga furu deshou.</em></p>' +
                        '<p>Di daerah selain Tokyo, kemungkinan akan turun salju.</p>' +

                        '<h3>3. Bentuk 〜を除けば</h3>' +
                        '<p><strong>〜を除けば</strong> berarti <strong>"jika mengecualikan..." atau "kalau tidak menghitung..."</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 彼を除けば、全員賛成です。</p>' +
                        '<p><em>Kare o nozokeba, zenin sansei desu.</em></p>' +
                        '<p>Kalau dia dikecualikan, semua orang setuju.</p>' +

                        '<h3>4. Perbedaan dengan 〜以外</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Makna</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜以外</td>' +
                                    '<td>Selain / di luar</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜を除いて</td>' +
                                    '<td>Kecuali / dengan mengecualikan</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 日曜日以外は働きます。</p>' +
                        '<p>Saya bekerja selain hari Minggu.</p>' +

                        '<p><strong>Contoh:</strong> 日曜日を除いて営業しています。</p>' +
                        '<p>Kami buka dengan mengecualikan hari Minggu.</p>' +

                        '<h3>5. Penggunaan dalam Pengumuman</h3>' +
                        '<p>Pola <strong>〜を除く</strong> sangat sering digunakan dalam bahasa formal, pengumuman, aturan, dan dokumen.</p>' +

                        '<p><strong>Contoh:</strong> 祝日を除く月曜日から金曜日まで営業しています。</p>' +
                        '<p><em>Shukujitsu o nozoku getsuyoubi kara kinyoubi made eigyou shiteimasu.</em></p>' +
                        '<p>Kami buka dari Senin sampai Jumat, kecuali hari libur nasional.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Ketika melihat <strong>を除く</strong>, jangan menerjemahkannya sebagai "menambahkan". Maknanya selalu berkaitan dengan <strong>mengeluarkan atau mengecualikan sesuatu dari kelompok</strong>.</p>' +

                    '</div>'
                },

                {
                    id: "n3-49",
                    title: "Pelajaran 49: Berdasarkan / Menurut / Sesuai dengan (〜に基づいて・〜に基づく)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Berdasarkan..." (〜に基づいて)</h3>' +
                        '<p><strong>〜に基づいて</strong> digunakan ketika suatu keputusan, tindakan, penelitian, atau penilaian dilakukan berdasarkan <strong>data, fakta, aturan, pengalaman, prinsip, atau dasar tertentu</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + に基づいて</strong></p>' +

                        '<p><strong>Contoh:</strong> データに基づいて判断します。</p>' +
                        '<p><em>Deeta ni motozuite handan shimasu.</em></p>' +
                        '<p>Kami mengambil keputusan berdasarkan data.</p>' +

                        '<p><strong>Contoh:</strong> 事実に基づいて報告書を作成しました。</p>' +
                        '<p><em>Jijitsu ni motozuite houkokusho o sakusei shimashita.</em></p>' +
                        '<p>Saya membuat laporan berdasarkan fakta.</p>' +

                        '<h3>2. Bentuk 〜に基づく + Kata Benda</h3>' +
                        '<p>Jika digunakan untuk menerangkan kata benda, gunakan <strong>〜に基づく + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 科学的なデータに基づく研究です。</p>' +
                        '<p><em>Kagakuteki na deeta ni motozuku kenkyuu desu.</em></p>' +
                        '<p>Ini adalah penelitian berdasarkan data ilmiah.</p>' +

                        '<p><strong>Contoh:</strong> 経験に基づく意見を聞きました。</p>' +
                        '<p><em>Keiken ni motozuku iken o kikimashita.</em></p>' +
                        '<p>Saya mendengar pendapat berdasarkan pengalaman.</p>' +

                        '<h3>3. Dasar yang Digunakan</h3>' +
                        '<p>Pola ini sering digunakan bersama kata benda seperti:</p>' +
                        '<ul>' +
                            '<li><strong>事実</strong> → fakta</li>' +
                            '<li><strong>データ</strong> → data</li>' +
                            '<li><strong>経験</strong> → pengalaman</li>' +
                            '<li><strong>法律</strong> → hukum</li>' +
                            '<li><strong>規則</strong> → peraturan</li>' +
                            '<li><strong>計画</strong> → rencana</li>' +
                            '<li><strong>理論</strong> → teori</li>' +
                        '</ul>' +

                        '<p><strong>Contoh:</strong> 法律に基づいて処理されます。</p>' +
                        '<p><em>Houritsu ni motozuite shori saremasu.</em></p>' +
                        '<p>Hal tersebut diproses berdasarkan hukum.</p>' +

                        '<h3>4. Perbedaan dengan 〜によると</h3>' +
                        '<p><strong>〜によると</strong> berarti <strong>"menurut sumber/informasi"</strong>, sedangkan <strong>〜に基づいて</strong> berarti <strong>"berdasarkan suatu dasar yang digunakan untuk melakukan tindakan atau penilaian"</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 天気予報によると、明日は雨です。</p>' +
                        '<p>Menurut ramalan cuaca, besok hujan.</p>' +

                        '<p><strong>Contoh:</strong> 天気予報に基づいて計画を変更しました。</p>' +
                        '<p>Kami mengubah rencana berdasarkan ramalan cuaca.</p>' +

                        '<h3>5. Perbedaan dengan 〜をもとに</h3>' +
                        '<p><strong>〜をもとに</strong> juga berarti "berdasarkan", tetapi sering digunakan ketika sesuatu <strong>dibuat, dikembangkan, atau disusun dengan menggunakan sesuatu sebagai bahan/dasar</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 実際の事件をもとに映画を作りました。</p>' +
                        '<p>Film dibuat berdasarkan kejadian nyata.</p>' +

                        '<p>Sementara itu, <strong>〜に基づいて</strong> lebih kuat pada dasar atau prinsip yang menjadi landasan keputusan dan tindakan.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Ingat:</p>' +
                        '<p><strong>〜に基づいて → melakukan sesuatu berdasarkan dasar tertentu.</strong></p>' +

                    '</div>'
                },

                {
                    id: "n3-50",
                    title: "Pelajaran 50: Berdasarkan / Sesuai dengan Perubahan (〜に応じて・〜に応じた)",
                    content: '<div class="materi-body">' +

                        '<h3>1. Menyatakan "Sesuai dengan..." (〜に応じて)</h3>' +
                        '<p><strong>〜に応じて</strong> digunakan ketika suatu tindakan, keputusan, jumlah, atau keadaan <strong>berubah sesuai dengan kondisi, kebutuhan, tingkat, atau situasi tertentu</strong>.</p>' +

                        '<p>Artinya dapat berupa <strong>"sesuai dengan", "menyesuaikan dengan", atau "bergantung pada"</strong>.</p>' +

                        '<h4>Formula:</h4>' +
                        '<p><strong>Kata Benda + に応じて</strong></p>' +

                        '<p><strong>Contoh:</strong> 収入に応じて税金を払います。</p>' +
                        '<p><em>Shuunyuu ni oujite zeikin o haraimasu.</em></p>' +
                        '<p>Membayar pajak sesuai dengan pendapatan.</p>' +

                        '<p><strong>Contoh:</strong> 能力に応じて仕事を与えます。</p>' +
                        '<p><em>Nouryoku ni oujite shigoto o ataemasu.</em></p>' +
                        '<p>Pekerjaan diberikan sesuai dengan kemampuan.</p>' +

                        '<h3>2. Menyesuaikan dengan Kebutuhan</h3>' +
                        '<p>Pola ini sering digunakan ketika suatu layanan, tindakan, atau perlakuan disesuaikan dengan <strong>kebutuhan masing-masing orang</strong>.</p>' +

                        '<p><strong>Contoh:</strong> お客様の希望に応じてサービスを変更できます。</p>' +
                        '<p><em>Okyakusama no kibou ni oujite saabisu o henkou dekimasu.</em></p>' +
                        '<p>Layanan dapat diubah sesuai dengan keinginan pelanggan.</p>' +

                        '<p><strong>Contoh:</strong> 状況に応じて対応してください。</p>' +
                        '<p><em>Joukyou ni oujite taiou shite kudasai.</em></p>' +
                        '<p>Silakan menangani sesuai dengan situasi.</p>' +

                        '<h3>3. Bentuk 〜に応じた + Kata Benda</h3>' +
                        '<p>Jika digunakan untuk menerangkan kata benda, gunakan <strong>〜に応じた + Kata Benda</strong>.</p>' +

                        '<p><strong>Contoh:</strong> 年齢に応じた教育が必要です。</p>' +
                        '<p><em> nenrei ni oujita kyouiku ga hitsuyou desu.</em></p>' +
                        '<p>Diperlukan pendidikan yang sesuai dengan usia.</p>' +

                        '<p><strong>Contoh:</strong> 能力に応じた仕事を選びます。</p>' +
                        '<p><em>Nouryoku ni oujita shigoto o erabimasu.</em></p>' +
                        '<p>Memilih pekerjaan yang sesuai dengan kemampuan.</p>' +

                        '<h3>4. Menunjukkan Perubahan yang Seimbang</h3>' +
                        '<p>〜に応じて sering digunakan ketika dua hal berubah secara saling berkaitan: ketika kondisi pertama berubah, tindakan atau jumlah pada bagian kedua juga disesuaikan.</p>' +

                        '<p><strong>Contoh:</strong> 人数に応じて部屋の大きさを決めます。</p>' +
                        '<p><em>Ninzuu ni oujite heya no ookisa o kimemasu.</em></p>' +
                        '<p>Ukuran ruangan ditentukan sesuai dengan jumlah orang.</p>' +

                        '<p><strong>Contoh:</strong> 季節に応じて服を変えます。</p>' +
                        '<p><em>Kisetsu ni oujite fuku o kaemasu.</em></p>' +
                        '<p>Pakaian diganti sesuai dengan musim.</p>' +

                        '<h3>5. Perbedaan dengan 〜に合わせて</h3>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Pola</th>' +
                                    '<th>Nuansa</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td>〜に応じて</td>' +
                                    '<td>Menyesuaikan berdasarkan kondisi, tingkat, kebutuhan, atau kemampuan</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td>〜に合わせて</td>' +
                                    '<td>Menyesuaikan agar cocok dengan sesuatu</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +

                        '<p><strong>Contoh:</strong> 経験に応じて給料が決まります。</p>' +
                        '<p>Gaji ditentukan sesuai pengalaman.</p>' +

                        '<p><strong>Contoh:</strong> 相手のペースに合わせて話します。</p>' +
                        '<p>Saya berbicara menyesuaikan dengan tempo lawan bicara.</p>' +

                        '<h3>6. Catatan JLPT N3</h3>' +
                        '<p>Jika soal menunjukkan bahwa sesuatu <strong>disesuaikan berdasarkan kondisi, kemampuan, kebutuhan, jumlah, atau tingkat tertentu</strong>, perhatikan pola <strong>〜に応じて</strong>.</p>' +

                        '<p><strong>Ringkasan:</strong></p>' +
                        '<ul>' +
                            '<li><strong>〜に応じて</strong> → sesuai dengan...</li>' +
                            '<li><strong>〜に応じた + N</strong> → N yang sesuai dengan...</li>' +
                        '</ul>' +

                    '</div>'
                }
            ]
        },
        n4: {
    title: "JLPT N4 (Upper Basic Japanese)",
    icon: "✏️",
    chapters: [
        {
            id: "n4-26",
            title: "Pelajaran 26: Penegasan Informasi, Keinginan & Permintaan",
            content: '<div class="materi-body">' +
                '<h3>1. Bentuk Penegasan / Penjelasan (〜んです - ~ndes)</h3>' +
                '<p>Pola ini digunakan dalam bahasa lisan untuk menjelaskan alasan, menegaskan fakta, meminta penjelasan, atau menunjukkan minat mendalam pada apa yang dilihat atau didengar. Dalam bahasa tulisan, bentuk ini berubah menjadi <em>〜のです</em>.</p>' +
                '<h4>Formula Perubahan:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Kerja:</strong> Bentuk Biasa + んです (Contoh: 行く &rarr; 行くんです)</li>' +
                    '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + んです (Contoh: 寒い &rarr; 寒いんです)</li>' +
                    '<li><strong>Kata Sifat-na:</strong> Kamus (tanpa な) + なんです (Contoh: 暇 &rarr; 暇なんです)</li>' +
                    '<li><strong>Kata Benda:</strong> Kata Benda + なんです (Contoh: 雨 &rarr; 雨なんです)</li>' +
                '</ul>' +
                '<h4>Penggunaan Utama:</h4>' +
                '<ul>' +
                    '<li><strong>Menanyakan Alasan (〜んですか):</strong> どうして遅れたんですか。(Kenapa terlambat?) &rarr; バスが来なかったんです。(Karena bus tidak datang)</li>' +
                    '<li><strong>Meminta izin / Memulai Obrolan (〜んですが, 〜):</strong> 頭が痛いんですが、帰ってもいいですか。(Kepala saya sakit, bolehkah saya pulang?)</li>' +
                '</ul>' +
                '<h3>2. Meminta Tolong Secara Sopan (〜ていただけませんか)</h3>' +
                '<p>Digunakan untuk meminta bantuan kepada orang lain dengan tingkat kesopanan yang lebih tinggi daripada bentuk <em>〜てください</em>.</p>' +
                '<p><strong>Contoh:</strong> いい先生を紹介していただけませんか。(Maukah Anda memperkenalkan guru yang baik kepada saya?)</p>' +
                '<h3>3. Meminta Instruksi/Saran (〜たらいいですか)</h3>' +
                '<p>Digunakan saat Anda bingung dan ingin meminta saran atau instruksi mengenai apa yang sebaiknya dilakukan.</p>' +
                '<p><strong>Contoh:</strong> どこでカメラを買ったらいいですか。(Sebaiknya saya membeli kamera di mana?)</p>' +
                '<h3>4. Objek Kalimat yang Diangkat Menjadi Topik</h3>' +
                '<p>Jika objek langsung yang biasanya ditunjuk partikel <em>が</em> ingin diangkat menjadi topik utama kalimat, partikel tersebut digantikan oleh partikel <em>は</em>.</p>' +
                '<p><strong>Contoh:</strong> カラオケは好きじゃないんです。(Kalau karaoke, saya tidak begitu suka).</p>' +
            '</div>'
        },
        {
            id: "n4-27",
            title: "Pelajaran 27: Kesanggupan & Kemampuan (Kata Kerja Potensial)",
            content: '<div class="materi-body">' +
                '<h3>1. Bentuk Kemampuan / Potensial (可能形 - Kanou-kei)</h3>' +
                '<p>Kata kerja potensial digunakan untuk menyatakan kapasitas, kemampuan seseorang melakukan suatu tindakan, atau kemungkinan situasi.</p>' +
                '<h4>Formula Perubahan ke Potensial:</h4>' +
                '<ul>' +
                    '<li><strong>Kelompok I:</strong> Akhiran vokal -u diubah menjadi vokal -e + ru (Contoh: 書く/kaku &rarr; 書ける/kakeru, 話す/hanasu &rarr; 話せる/hanaseru).</li>' +
                    '<li><strong>Kelompok II:</strong> Akhiran -ru diubah menjadi -rareru (Contoh: 食べる &rarr; 食べられる, 見る &rarr; 見られる).</li>' +
                    '<li><strong>Kelompok III:</strong> する &rarr; できる, 来る (kuru) &rarr; 来られる (korareru).</li>' +
                '</ul>' +
                '<h4>Kalimat yang Menggunakan Kata Kerja Potensial:</h4>' +
                '<p>Objek yang biasanya menggunakan partikel <em>を (o)</em> akan berubah menggunakan partikel <em>が (ga)</em>. Partikel lain seperti <em>に (ni)</em> atau <em>へ (e)</em> tidak berubah.</p>' +
                '<p><strong>Contoh:</strong> わたしは日本語が話せます。(Saya bisa berbahasa Jepang).</p>' +
                '<h3>2. Perbedaan Kunci: 見えます (Mieru) vs 見られます (Mirareru)</h3>' +
                '<ul>' +
                    '<li><strong>見えます / 聞こえます (Mieru/Kikoeru):</strong> Objek tertangkap indra mata/telinga secara alami tanpa usaha sengaja (Contoh: 新幹線から富士山が見えます - Gunung Fuji terlihat dari Shinkansen).</li>' +
                    '<li><strong>見られます / 聞けます (Mirareru/Kikeru):</strong> Tindakan melihat/mendengar dilakukan secara sengaja karena ada kesempatan atau fasilitas (Contoh: 新宿で映画が見られます - Kita bisa menonton film di Shinjuku).</li>' +
                '</ul>' +
                '<h3>3. Menyatakan Selesai / Rampung (できます - Dekimasu)</h3>' +
                '<p>Selain berarti bisa, kata <em>できます</em> juga berarti telah dibangun, selesai dibuat, atau siap.</p>' +
                '<p><strong>Contoh:</strong> 駅の前に大きいスーパーができました。(Di depan stasiun, telah dibangun pasar swalayan besar).</p>' +
                '<h3>4. Menyatakan Batasan (〜しか〜ない)</h3>' +
                '<p>Kata bantu <em>しか (shika)</em> selalu diikuti oleh bentuk negatif untuk menegaskan bahwa tidak ada opsi lain selain hal tersebut (bermakna \"hanya\").</p>' +
                '<p><strong>Contoh:</strong> ローマ字しか書けません。(Saya hanya bisa menulis huruf latin saja).</p>' +
                '<h3>5. Penggabungan Partikel Kontras は</h3>' +
                '<p>Partikel kontras <em>は</em> dapat digabung dengan partikel lain menjadi <em>には</em>, <em>では</em>, <em>からは</em>, dll.</p>' +
                '<p><strong>Contoh:</strong> 日本では馬を見ることができません。(Di Jepang tidak bisa melihat kuda).</p>' +
            '</div>'
        },
        {
            id: "n4-28",
            title: "Pelajaran 28: Tindakan Bersamaan & Alasan Sejajar",
            content: '<div class="materi-body">' +
                '<h3>1. Dua Aksi Bersamaan (〜ながら - ~nagara)</h3>' +
                '<p>Pola ini menunjukkan bahwa pelaku melakukan dua aksi berbeda pada waktu yang bersamaan. Aksi kedua (di akhir kalimat) merupakan aksi utama.</p>' +
                '<p><strong>Formula:</strong> Kata Kerja Bentuk ます (hilangkan ます) + ながら + Kata Kerja Utama.</p>' +
                '<p><strong>Contoh:</strong> 音楽を聞きながら食事します。(Makan sambil mendengarkan musik).</p>' +
                '<h3>2. Menyatakan Kebiasaan Rutin (〜ています)</h3>' +
                '<p>Bentuk ini digunakan ketika suatu aksi atau rutinitas dilakukan berulang kali secara konsisten dalam kurun waktu tertentu di kehidupan sehari-hari.</p>' +
                '<p><strong>Contoh:</strong> 毎朝ジョギングをしています。(Setiap pagi, saya melakukan jogging).</p>' +
                '<h3>3. Menyebutkan Alasan Sejajar (〜し、〜し、〜)</h3>' +
                '<p>Digunakan untuk menghubungkan dua atau lebih klausa yang memiliki tema atau kelebihan/kekurangan setara untuk menarik kesimpulan.</p>' +
                '<p><strong>Formula:</strong> Bentuk Biasa + し、Bentuk Biasa + し、(Kesimpulan)</p>' +
                '<p><strong>Contoh:</strong> 鈴木さんはピアノも弾けるし、歌も歌えるし、ダンス juga bisa. (Sdr. Suzuki bisa bermain piano, bisa bernyanyi, juga bisa berdansa).</p>' +
                '<h3>4. Hubungan Sebab Akibat dengan それで (Sore de)</h3>' +
                '<p>Kata hubung ini diletakkan di awal kalimat kedua untuk menunjukkan sebab-akibat dari kalimat sebelumnya.</p>' +
                '<p><strong>Contoh:</strong> 将来小説家になりたいです。それで今はアルバイトをしながら小説を書いています。(Saya ingin menjadi novelis. Oleh karena itu, sekarang menulis novel sambil bekerja paruh waktu).</p>' +
                '<h3>5. Partikel Setelah Kata Benda Waktu (〜とき)</h3>' +
                '<p>Partikel penunjuk waktu atau topik dapat diletakkan di belakang kata <em>とき</em>.</p>' +
                '<p><strong>Contoh:</strong> 勉強するときは、音楽を聞きません。(Ketika belajar tidak mendengar musik).</p>' +
            '</div>'
        },
        {
            id: "n4-29",
            title: "Pelajaran 29: Keadaan Hasil Aksi & Kekecewaan",
            content: '<div class="materi-body">' +
                '<h3>1. Keadaan Akibat Suatu Aksi (Kata Kerja Intransitif + 〜ています)</h3>' +
                '<p>Mengungkapkan keadaan saat ini sebagai sisa akibat dari kejadian di masa lampau. Subjeknya ditandai partikel <em>が (ga)</em>.</p>' +
                '<p><strong>Contoh:</strong> 窓が割れています。(Kaca jendela pecah).</p>' +
                '<h3>2. Selesai atau Ketidaksengajaan (〜てしまいました / 〜てしまいます)</h3>' +
                '<p>Bentuk ini mengekspresikan dua makna utama tergantung konteks kalimatnya:</p>' +
                '<ul>' +
                    '<li><strong>Penyelesaian Mutlak (Selesai):</strong> Menyatakan bahwa aksi tersebut telah selesai dilakukan sepenuhnya.<br>Contoh: 漢字の宿題はもうやってしまいました。(PR mengenai huruf Kanji telah saya selesaikan).</li>' +
                    '<li><strong>Kekecewaan / Penyesalan (Tidak Sengaja):</strong> Menyatakan penyesalan atas kejadian buruk atau tindakan tidak sengaja yang terlanjur terjadi.<br>Contoh: パスポートをなくしてしまいました。(Saya kehilangan paspor / Terlanjur menghilangkan paspor).</li>' +
                '</ul>' +
                '<h3>3. Titik Kedatangan dengan Partikel に</h3>' +
                '<p>Partikel <em>に</em> dapat digunakan untuk menggantikan partikel <em>へ</em> untuk menyatakan arah tujuan kedatangan.</p>' +
                '<p><strong>Contoh:</strong> どこかに行きます。(Pergi ke suatu tempat).</p>' +
                '<h3>4. Penggunaan Kata Tunjuk それ / その / そう</h3>' +
                '<p>Digunakan untuk merujuk pada ucapan lawan bicara sebelumnya di dalam percakapan.</p>' +
                '<p><strong>Contoh:</strong> どこかで財布を落としてしまったんです。(Dompet saya jatuh di suatu tempat) &rarr; それは大変ですね。(Itu gawat, ya).</p>' +
                '<h3>5. Penggunaan ありました (Ditemukan)</h3>' +
                '<p>Digunakan saat pembicara berhasil menemukan benda yang sebelumnya sedang dicari-cari.</p>' +
                '<p><strong>Contoh:</strong> かばんがありましたよ。(Tasnya ada / Tasnya sudah ketemu!).</p>' +
            '</div>'
        },
        {
            id: "n4-30",
            title: "Pelajaran 30: Keadaan Terencana & Persiapan Awal",
            content: '<div class="materi-body">' +
                '<h3>1. Keadaan Hasil Tindakan Sengaja (Kata Kerja Transitif + 〜てあります)</h3>' +
                '<p>Menyatakan bahwa suatu keadaan sengaja dipersiapkan atau dibuat oleh seseorang demi tujuan tertentu.</p>' +
                '<p><strong>Formula:</strong> Tempat + に + Objek + が + Kata Kerja Bentuk て + あります.</p>' +
                '<p><strong>Contoh:</strong> 机の上にメモが置いてあります。(Di atas meja diletakkan catatan).</p>' +
                '<h3>2. Melakukan Tindakan Persiapan / Antisipasi (〜ておきます)</h3>' +
                '<p>Pola ini menunjukkan tindakan yang sengaja dilakukan terlebih dahulu sebelum suatu kejadian berlangsung. Dalam percakapan sehari-hari sering disingkat menjadi <em>〜ときます</em>.</p>' +
                '<h4>Tiga Fungsi Utama:</h4>' +
                '<ul>' +
                    '<li><strong>Persiapan awal:</strong> 旅行のまえに、切符を買っておきます。(Sebelum melakukan perjalanan, membeli karcis dahulu).</li>' +
                    '<li><strong>Langkah penanganan / antisipasi:</strong> 資料を読んでおいてください。(Tolong baca materi ini dahulu).</li>' +
                    '<li><strong>Mempertahankan keadaan:</strong> いすはこのままにしておいてください。(Tolong biarkan kursi-kursi ini begini saja).</li>' +
                '</ul>' +
                '<h3>3. Menyatakan Kondisi Masih Berlangsung (まだ + Bentuk Positif)</h3>' +
                '<p>Digunakan untuk menunjukkan bahwa suatu aksi masih terus terjadi saat ini.</p>' +
                '<p><strong>Contoh:</strong> まだ雨が降っています。(Masih turun hujan).</p>' +
                '<h3>4. Pola Penyebutan Contoh (〜とか)</h3>' +
                '<p>Digunakan saat menyebutkan beberapa contoh kata benda secara santai dalam percakapan lisan.</p>' +
                '<p><strong>Contoh:</strong> テニスとか水泳とか……。(Tenis, atau renang...).</p>' +
            '</div>'
        },
        {
            id: "n4-31",
            title: "Pelajaran 31: Bentuk Maksud & Rencana Niat",
            content: '<div class="materi-body">' +
                '<h3>1. Bentuk Maksud / Volisional (意向形 - Ikou-kei)</h3>' +
                '<p>Bentuk kasual atau akrab dari ajakan/usulan <em>〜ましょう</em>.</p>' +
                '<h4>Formula Perubahan:</h4>' +
                '<ul>' +
                    '<li><strong>Kelompok I:</strong> Kolom vokal -i berubah menjadi -o + u (Contoh: 行きます &rarr; 行こう, 書きます &rarr; 書こう).</li>' +
                    '<li><strong>Kelompok II:</strong> Hilangkan ます + よう (Contoh: 食べます &rarr; 食べよう, 見ます &rarr; 見よう).</li>' +
                    '<li><strong>Kelompok III:</strong> します &rarr; しよう, 来ます &rarr; こよう.</li>' +
                '</ul>' +
                '<h3>2. Cara Pemakaian Bentuk Maksud</h3>' +
                '<ul>' +
                    '<li><strong>Sebagai bentuk akrab dari 〜ましょう:</strong> ちょっと休まない？ (Mau istirahat sebentar?) &rarr; うん、休もう。(Ya, mari istirahat).</li>' +
                    '<li><strong>Bentuk Maksud + と思っています (Niat terencana):</strong> 週末は海へ行こうと思っています。(Akhir pekan saya berniat pergi ke laut).</li>' +
                '</ul>' +
                '<h3>3. Niat Bulat (〜つもりです)</h3>' +
                '<p>Pola ini menunjukkan niat kuat atau tekad yang matang untuk melakukan (atau tidak melakukan) sesuatu.</p>' +
                '<p><strong>Contoh:</strong> あしたからはたばこを吸わないつもりです。(Mulai besok, rencana saya tidak merokok).</p>' +
                '<h3>4. Rencana Terjadwal (〜予定です)</h3>' +
                '<p>Digunakan untuk menyatakan rencana resmi atau jadwal kegiatan formal yang sudah diputuskan sebelumnya.</p>' +
                '<p><strong>Contoh:</strong> 7月の終わりにドイツへ出張する予定です。(Rencananya akhir bulan Juli saya dinas ke Jerman).</p>' +
                '<h3>5. Masih Belum Terlaksana (まだ + 〜ていません)</h3>' +
                '<p>Digunakan untuk menunjukkan bahwa suatu tindakan belum terlaksana hingga saat ini.</p>' +
                '<p><strong>Contoh:</strong> いいえ、まだ書いていません。(Belum, belum menulisnya).</p>' +
            '</div>'
        },
        {
            id: "n4-32",
            title: "Pelajaran 32: Rekomendasi, Perkiraan, & Kemungkinan",
            content: '<div class="materi-body">' +
                '<h3>1. Memberikan Rekomendasi Kuat (〜ほうがいいです)</h3>' +
                '<p>Digunakan untuk memberikan nasihat atau peringatan medis/logis kepada lawan bicara.</p>' +
                '<ul>' +
                    '<li><strong>Saran Positif:</strong> K. Kerja Bentuk た + ほうがいい (Contoh: 毎日運動したほうがいいです - Lebih baik berolahraga setiap hari).</li>' +
                    '<li><strong>Saran Negatif:</strong> K. Kerja Bentuk ない + ほうがいい (Contoh: おふろに入らないほうがいいです - Sebaiknya jangan mandi).</li>' +
                '</ul>' +
                '<h3>2. Prakiraan Berdasarkan Data (〜でしょう)</h3>' +
                '<p>Digunakan untuk menyampaikan dugaan atau perkiraan berdasarkan data atau tanda-tanda yang tampak.</p>' +
                '<p><strong>Contoh:</strong> あしたは雨が降るでしょう。(Besok diperkirakan akan turun hujan).</p>' +
                '<h3>3. Dugaan Kemungkinan Rendah (〜かもしれません)</h3>' +
                '<p>Menunjukkan dugaan dengan tingkat keyakinan yang lebih rendah (sekitar 50% atau kurang).</p>' +
                '<p><strong>Contoh:</strong> 約束の時間に間に合わないかもしれません。(Ada kemungkinan terlambat dari waktu yang dijanjikan).</p>' +
                '<h3>4. Pernyataan Niat Bertekad (〜ましょう)</h3>' +
                '<p>Penggunaan ini menunjukkan tekad kuat pembicara untuk melakukan suatu tindakan guna mengatasi situasi bermasalah.</p>' +
                '<p><strong>Contoh:</strong> 故障かもしれません。ちょっと調べましょう。(Mungkin kerusakan. Mari kita periksa sebentar).</p>' +
                '<h3>5. Batas Waktu / Biaya (+ で)</h3>' +
                '<p>Digunakan untuk menunjukkan batas kuantitas, harga, atau waktu yang dibutuhkan.</p>' +
                '<p><strong>Contoh:</strong> 駅まで30分で行けますか。(Dapat pergi sampai stasiun dalam waktu tiga puluh menit?).</p>' +
            '</div>'
        },
        {
            id: "n4-33",
            title: "Pelajaran 33: Bentuk Perintah, Larangan, & Kutipan",
            content: '<div class="materi-body">' +
                '<h3>1. Bentuk Imperatif (Perintah) & Larangan Keras</h3>' +
                '<h4>Formula Perintah:</h4>' +
                '<ul>' +
                    '<li><strong>Kelompok I:</strong> Akhiran vokal -i berubah menjadi -e (Contoh: 書く &rarr; 書け/Tulis!).</li>' +
                    '<li><strong>Kelompok II:</strong> Hilangkan ます + ろ (Contoh: 食べる &rarr; 食べろ/Makan!).</li>' +
                    '<li><strong>Kelompok III:</strong> する &rarr; しろ, 来る &rarr; こい.</li>' +
                '</ul>' +
                '<h4>Formula Larangan:</h4>' +
                '<p>Kata Kerja Bentuk Kamus + <strong>な (na)</strong> (Contoh: 走る &rarr; 走るな/Jangan berlari!).</p>' +
                '<h3>2. Cara Membaca & Tulisan (〜と書いてあります / 〜と読みます)</h3>' +
                '<p><strong>Contoh:</strong> あそこに「止まれ」と書いてあります。(Di sana bertuliskan \"Berhenti\").</p>' +
                '<h3>3. Mendefinisikan Arti (X は Y という意味です)</h3>' +
                '<p>Pola ini digunakan untuk mendefinisikan arti dari suatu kata atau tanda.</p>' +
                '<p><strong>Contoh:</strong> 「立入禁止」は入るなという意味です。(「Tachiiri Kinshi」 berarti dilarang masuk).</p>' +
                '<h3>4. Menyampaikan Perkataan Orang Lain (〜と言っていました)</h3>' +
                '<p>Digunakan untuk menyampaikan kembali pesan atau perkataan dari pihak ketiga.</p>' +
                '<p><strong>Contoh:</strong> 田中さんはあした休むと言っていました。(Sdr. Tanaka berkata bahwa besok dia akan libur).</p>' +
                '<h3>5. Menitipkan Pesan Sopan (〜と伝えていただけませんか)</h3>' +
                '<p>Pola sopan untuk menitipkan pesan agar disampaikan kepada orang lain.</p>' +
                '<p><strong>Contoh:</strong> あしたのパーティーは6時からだと伝えていただけませんか。(Bisakah sampaikan pesta besok dimulai dari pukul enam?)</p>' +
            '</div>'
        },
        {
            id: "n4-34",
            title: "Pelajaran 34: Kesesuaian Instruksi & Urutan Aksi",
            content: '<div class="materi-body">' +
                '<h3>1. Meniru Sesuai Instruksi (〜とおりに)</h3>' +
                '<p>Pola ini menunjukkan bahwa tindakan kedua dilakukan tepat sama seperti aksi pertama atau petunjuk pada kata benda.</p>' +
                '<ul>' +
                    '<li><strong>Mengikuti aksi:</strong> K. Kerja Bentuk た + とおりに (Contoh: わたしがやったとおりに、やってください - Silakan lakukan sama seperti yang saya lakukan!).</li>' +
                    '<li><strong>Mengikuti benda:</strong> Kata Benda + の + とおりに (Contoh: 説明書のとおりに、組み立てました - Memasang sesuai petunjuk penggunaan).</li>' +
                '</ul>' +
                '<h3>2. Urutan Setelah Kejadian (〜あとで)</h3>' +
                '<p>Menyatakan bahwa tindakan kedua dilakukan setelah tindakan pertama atau kegiatan pada kata benda selesai.</p>' +
                '<p><strong>Contoh:</strong> 仕事のあとで、飲みに行きませんか。(Setelah selesai bekerja, bagaimana kalau pergi minum?).</p>' +
                '<h3>3. Menyertai atau Melewatkan Aksi (〜て / 〜ないde)</h3>' +
                '<p>Pola ini menunjukkan keadaan atau cara alternatif yang menyertai tindakan utama.</p>' +
                '<p><strong>Contoh:</strong> しょうゆをつけないで食べます。(Makan tanpa membubuhkan kecap asin).</p>' +
            '</div>'
        },
        {
            id: "n4-35",
            title: "Pelajaran 35: Pengandaian Kondisional (Bentuk Syarat)",
            content: '<div class="materi-body">' +
                '<h3>1. Bentuk Syarat / Kondisional (条件形 - Jouken-kei)</h3>' +
                '<h4>Formula Pembentukan Syarat Positif:</h4>' +
                '<ul>' +
                    '<li><strong>Kelompok I:</strong> Akhiran -i berubah menjadi -e + ba (Contoh: 行きます &rarr; 行けば).</li>' +
                    '<li><strong>Kelompok II:</strong> Hilangkan ます + れば (Contoh: 食べます &rarr; 食べれば).</li>' +
                    '<li><strong>Kelompok III:</strong> します &rarr; すれば, 来ます &rarr; 来れば.</li>' +
                    '<li><strong>Kata Sifat-i:</strong> Hilangkan い &rarr; ければ (Contoh: よければ - jika baik).</li>' +
                    '<li><strong>Kata Sifat-na / Kata Benda:</strong> Langsung + なら (Contoh: 雨なら - jika hujan).</li>' +
                '</ul>' +
                '<h4>Formula Syarat Negatif:</h4>' +
                '<p>Bentuk ない (hilangkan い) + ければ (Contoh: 行かない &rarr; 行かなければ/jika tidak pergi).</p>' +
                '<h3>2. Menawarkan Rekomendasi Topik (Kata Benda + なら)</h3>' +
                '<p>Digunakan ketika pembicara memberikan saran spesifik mengenai topik yang diajukan oleh lawan bicara.</p>' +
                '<p><strong>Contoh:</strong> 温泉なら、白馬がいいですよ。(Kalau tentang pemandian air panas, Hakuba bagus, lho).</p>' +
                '<h3>3. Kalimat Tanya Negatif Sopan (〜は ありませんか)</h3>' +
                '<p>Bentuk tanya negatif ini digunakan untuk mencari saran atau alternatif secara lebih halus.</p>' +
                '<p><strong>Contoh:</strong> どこかいい所はありませんか。(Apakah tidak ada tempat bagus yang bisa Anda rekomendasikan?)</p>' +
            '</div>'
        },
        {
            id: "n4-36",
            title: "Pelajaran 36: Penyataan Tujuan & Usaha Komitmen",
            content: '<div class="materi-body">' +
                '<h3>1. Menyatakan Tujuan Supaya/Agar (〜ように)</h3>' +
                '<p>Menghubungkan tujuan berupa kondisi potensial atau negatif dengan aksi nyata untuk mencapainya.</p>' +
                '<p><strong>Contoh:</strong> 忘れないように、メモしてください。(Tolong dicatat supaya tidak lupa).</p>' +
                '<h3>2. Mengalami Perubahan Kemampuan (〜ようになります)</h3>' +
                '<p>Pola ini menerangkan proses transisi kondisi dari tidak bisa menjadi bisa seiring berjalannya waktu.</p>' +
                '<p><strong>Contoh:</strong> やっと自転車に乗れるようになりました。(Akhirnya saya sudah bisa naik sepeda).</p>' +
                '<h3>3. Berusaha Membiasakan Diri (〜ようにします)</h3>' +
                '<p>Menunjukkan usaha sadar atau komitmen seseorang untuk membiasakan diri melakukan sesuatu.</p>' +
                '<p><strong>Contoh:</strong> 甘い物を食べないようにしています。(Saya berusaha untuk tidak makan makanan manis).</p>' +
                '<h3>4. Perubahan Kata Sifat Menjadi Kata Keterangan</h3>' +
                '<p>Ubah akhiran <em>い (i)</em> menjadi <em>く (ku)</em> untuk kata sifat-i, dan ubah akhiran <em>な (na)</em> menjadi <em>に (ni)</em> untuk kata sifat-na.</p>' +
                '<p><strong>Contoh:</strong> 早く上手に茶がたてられるようになりたいです。(Saya ingin cepat pandai membuat teh).</p>' +
            '</div>'
        },
        {
            id: "n4-37",
            title: "Pelajaran 37: Struktur Kalimat Pasif & Bahan Pembuatan",
            content: '<div class="materi-body">' +
                '<h3>1. Kalimat Pasif (受身形 - Ukemi-kei)</h3>' +
                '<h4>Formula Perubahan ke Pasif:</h4>' +
                '<ul>' +
                    '<li><strong>Kelompok I:</strong> Akhiran vokal -i berubah menjadi -a + remasu (Contoh: 褒める &rarr; 褒められる, 買う &rarr; 買われる).</li>' +
                    '<li><strong>Kelompok II:</strong> Hilangkan ます + られます (Contoh: 食べる &rarr; 食べられる).</li>' +
                    '<li><strong>Kelompok III:</strong> する &rarr; される, 来る &rarr; こられる.</li>' +
                '</ul>' +
                '<h4>Penggunaan Struktur Pasif:</h4>' +
                '<ul>' +
                    '<li><strong>Pasif Biasa:</strong> Penerima は + Pelaku + に + K. Kerja Pasif.<br>Contoh: わたしは先生に褒められました。(Saya dipuji oleh guru).</li>' +
                    '<li><strong>Pasif Merugikan (Rasa Jengkel):</strong> Pemilik は + Pelaku + に + Barang + を + K. Kerja Pasif.<br>Contoh: わたしは弟にパソコンを壊されました。(PC saya dirusak oleh adik laki-laki saya).</li>' +
                '</ul>' +
                '<h3>2. Bahan Pembuatan (から - Kara vs で - De)</h3>' +
                '<ul>' +
                    '<li><strong>から (Terbuat dari):</strong> Perubahan wujud secara fisik/kimiawi (Contoh: ビールは麦から造られます - Bir terbuat dari gandum).</li>' +
                    '<li><strong>で (Dibuat dari):</strong> Bahan asal masih terlihat jelas secara visual (Contoh: 家は木で造られました - Rumah dibuat dari kayu).</li>' +
                '</ul>' +
            '</div>'
        },
        {
            id: "n4-38",
            title: "Pelajaran 38: Nominalisasi Kata Kerja & Penekanan",
            content: '<div class="materi-body">' +
                '<h3>1. Nominalisasi Kata Kerja dengan Partikel の</h3>' +
                '<p>Mengubah klausa kata kerja bentuk biasa menjadi kata benda agar bisa dipadukan dengan kata sifat penilai.</p>' +
                '<ul>' +
                    '<li><strong>Menilai tindakan:</strong> K. Kerja Bentuk Kamus のは + Kata Sifat です (Contoh: テニスをするのはおもしろいです - Bermain tenis itu menarik).</li>' +
                    '<li><strong>Menunjukkan hobi/kemampuan:</strong> K. Kerja Bentuk Kamus のが + Kata Sifat です (Contoh: わたしは花を育てるのが好きです - Saya suka memelihara bunga).</li>' +
                    '<li><strong>Menyatakan lupa:</strong> K. Kerja Bentuk Kamus のを忘れました (Contoh: 牛乳を買うのを忘れました - Lupa membeli susu).</li>' +
                '</ul>' +
                '<h3>2. Memastikan Pengetahuan Lawan Bicara (〜のを知っていますか)</h3>' +
                '<p>Pola ini digunakan untuk menanyakan apakah lawan bicara mengetahui suatu kabar atau fakta.</p>' +
                '<p><strong>Contoh:</strong> 鈴木さんが来月結婚するのを知っていますか。(Apakah Anda tahu bahwa Sdr. Suzuki akan menikah bulan depan?)</p>' +
                '<h3>3. Penekanan Informasi (Bentuk Biasa + のは + Kata Benda + です)</h3>' +
                '<p>Pola ini digunakan untuk memberikan penekanan khusus pada satu bagian informasi di dalam kalimat.</p>' +
                '<p><strong>Contoh:</strong> 生まれたのはチェンマイです。(Tempat lahir saya adalah Chiang Mai).</p>' +
            '</div>'
        },
        {
            id: "n4-39",
            title: "Pelajaran 39: Hubungan Sebab-Akibat & Alasan Sopan",
            content: '<div class="materi-body">' +
                '<h3>1. Sebab Akibat Ekspresi Emosi / Keadaan (〜て / 〜なくて / 〜で)</h3>' +
                '<p>Menghubungkan sebab berupa kejadian di awal dengan akibat berupa emosi, kesusahan, atau fenomena alam di akhir kalimat.</p>' +
                '<p><strong>Contoh:</strong> ニュースを聞いて、びっくりしました。(Saya terkejut karena mendengar berita tersebut).</p>' +
                '<p>Jika sebabnya berupa bencana alam, kecelakaan, atau penyakit, gunakan partikel <strong>で (de)</strong> di belakang kata benda.<br>Contoh: 地震でビルが倒れました。(Gedung roboh karena terjadi gempa bumi).</p>' +
                '<h3>2. Sebab Akibat Objektif / Sopan (〜ので)</h3>' +
                '<p>Sama dengan <em>から</em>, tetapi penyampaian <em>ので</em> terasa jauh lebih sopan, lembut, dan tidak egois.</p>' +
                '<p><strong>Contoh:</strong> 用事があるので、お先に失礼します。(Karena ada urusan, saya pamit mendahului).</p>' +
                '<h3>3. Di Tengah Perjalanan (〜途中で)</h3>' +
                '<p>Menunjukkan suatu kejadian yang terjadi saat subjek sedang berada dalam suatu proses perjalanan.</p>' +
                '<p><strong>Contoh:</strong> 実は来る途中で事故があって、バスが遅れてしまったんです。(Sebenarnya, di tengah perjalanan ke sini ada kecelakaan sehingga busnya terlambat).</p>' +
            '</div>'
        },
        {
            id: "n4-40",
            title: "Pelajaran 40: Penyisipan Kalimat Tanya & Uji Coba",
            content: '<div class="materi-body">' +
                '<h3>1. Menyisipkan Anak Kalimat Tanya (か / かどうか)</h3>' +
                '<ul>' +
                    '<li><strong>Terdapat kata tanya di dalam kalimat (+ か):</strong> JL107便は何時に到着するか、調べてください。(Tolong periksa, pukul berapa kedatangan pesawat JL107!).</li>' +
                    '<li><strong>Tidak ada kata tanya (+ かどうか):</strong> 間違いがないかどうか、調べてください。(Tolong diperiksa apakah ada kesalahan atau tidak).</li>' +
                '</ul>' +
                '<h3>2. Melakukan Uji Coba (〜てみます)</h3>' +
                '<p>Mengekspresikan tindakan yang dicoba untuk dilakukan demi melihat reaksi atau mendapatkan pengalaman baru.</p>' +
                '<p><strong>Contoh:</strong> このズボンをはいてみてもいいですか。(Bolehkah saya mencoba memakai celana ini?).</p>' +
                '<h3>3. Mengubah Kata Sifat-i menjadi Kata Benda (〜さ)</h3>' +
                '<p>Dengan mengubah akhiran <em>い (i)</em> menjadi <em>さ (sa)</em>, kata sifat tersebut beralih fungsi menjadi ukuran kuantitatif nominal.</p>' +
                '<p><strong>Contoh:</strong> 新しい橋の長さは3,911メートルです。(Panjang jembatan yang baru adalah 3.911 meter).</p>' +
                '<h3>4. Pertanyaan Halus (〜でしょうか)</h3>' +
                '<p>Bentuk tanya ini digunakan sebagai variasi yang lebih halus dan sopan dari <em>〜ですか</em>.</p>' +
                '<p><strong>Contoh:</strong> ハンスは学校でどうでしょうか。(Bagaimana keadaan Hans di sekolah?).</p>' +
            '</div>'
        },
        {
            id: "n4-41",
            title: "Pelajaran 41: Ungkapan Pemberian, Penerimaan Barang & Perbuatan",
            content: '<div class="materi-body">' +
                '<h3>1. Ungkapan Pemberian & Penerimaan Barang (Bentuk Hormat & Rendah Hati)</h3>' +
                '<p>Pola ini digunakan untuk menyesuaikan tingkat kesopanan saat memberi atau menerima barang, terutama ketika melibatkan atasan, orang yang lebih tua, atau orang yang dihormati.</p>' +
                '<ul>' +
                    '<li><strong>いただきます (itadakimasu):</strong> Bentuk rendah hati dari <em>もらいます</em>, digunakan ketika menerima sesuatu dari orang yang dihormati seperti atasan atau orang yang lebih tua.<br>' +
                    'Formula: Pemberi (orang yang dihormati) に/から + Barang + を + いただきます。<br>' +
                    'Contoh: わたしは部長にお土産をいただきました。(Saya menerima oleh-oleh dari kepala bagian).</li>' +

                    '<li><strong>くださいます (kudasaimasu):</strong> Bentuk hormat dari <em>くれます</em>, digunakan ketika orang yang dihormati memberikan sesuatu kepada saya atau kelompok saya.<br>' +
                    'Formula: Pemberi (orang yang dihormati) が + わたしに + Barang + を + くださいます。<br>' +
                    'Contoh: 部長がわたしにお土産をくださいました。(Kepala bagian memberikan oleh-oleh kepada saya).</li>' +

                    '<li><strong>やります (yarimasu):</strong> Digunakan untuk memberikan sesuatu kepada bawahan, orang yang lebih muda, hewan, atau tanaman. Dalam situasi tertentu, bentuk ini juga dapat digunakan dalam hubungan yang lebih akrab.<br>' +
                    'Formula: Penerima + に + Barang + を + やります。<br>' +
                    'Contoh: わたしは猫にえさをやりました。(Saya memberi makan kucing).</li>' +
                '</ul>' +

                '<h3>2. Pemberian & Penerimaan Tindakan/Perbuatan</h3>' +
                '<p>Saat yang diterima atau diberikan berupa suatu tindakan atau bantuan, digunakan bentuk kata kerja <strong>て</strong> sebelum kata kerja pemberian atau penerimaan.</p>' +
                '<ul>' +
                    '<li><strong>〜ていただきます:</strong> Menerima bantuan atau kebaikan dari orang yang dihormati.<br>' +
                    'Contoh: わたしは課長に手紙の間違いを直していただきました。(Saya dibantu kepala seksi untuk memperbaiki kesalahan pada surat).</li>' +

                    '<li><strong>〜てくださいます:</strong> Orang yang dihormati melakukan suatu tindakan atau memberikan bantuan kepada saya.<br>' +
                    'Contoh: 部長がわたしを駅まで送ってくださいました。(Kepala bagian mengantarkan saya sampai ke stasiun).</li>' +

                    '<li><strong>〜てやります:</strong> Melakukan suatu tindakan untuk bawahan, anak-anak, hewan, atau tanaman.<br>' +
                    'Contoh: わたしは息子に紙飛行機を作ってやりました。(Saya membuatkan pesawat kertas untuk anak laki-laki saya).</li>' +
                '</ul>' +

                '<h3>3. Permintaan Tolong Sangat Sopan (〜ていただけませんか / 〜てくださいませんか)</h3>' +
                '<p>Digunakan untuk meminta bantuan dengan tingkat kesopanan yang sangat tinggi, misalnya kepada atasan atau orang yang belum akrab.</p>' +
                '<p><strong>Contoh:</strong> コピー機の使い方を教えていただけませんか。(Bisakah Anda mengajarkan cara menggunakan mesin fotokopi kepada saya?).</p>' +

                '<h3>4. Kata Benda + に + Kata Kerja (Sebagai Tanda / Perayaan)</h3>' +
                '<p>Pola ini digunakan untuk menunjukkan tujuan suatu pemberian atau tindakan, misalnya sebagai hadiah, perayaan, atau tanda tertentu.</p>' +
                '<p><strong>Contoh:</strong> 田中さんが結婚祝いにこのお皿をくださいました。(Sdr. Tanaka memberikan piring ini sebagai hadiah pernikahan).</p>' +
            '</div>'
        },
        {
            id: "n4-42",
            title: "Pelajaran 42: Pola Menyatakan Tujuan, Kegunaan, & Batasan Kuantitas",
            content: '<div class="materi-body">' +
                '<h3>1. Menyatakan Tujuan / Demi (〜ために)</h3>' +
                '<p>Pola <strong>〜ために</strong> digunakan untuk menyatakan tujuan yang ingin dicapai secara sengaja atau berdasarkan kehendak pelaku.</p>' +

                '<h4>Formula:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Kerja:</strong> Bentuk Kamus + ために (Contoh: 買うために - demi membeli).</li>' +
                    '<li><strong>Kata Benda:</strong> Kata Benda + の + ために (Contoh: 家族のために - demi keluarga).</li>' +
                '</ul>' +

                '<h4>Perbedaan dengan 〜ように (Pelajaran 36):</h4>' +
                '<ul>' +
                    '<li><strong>〜ために:</strong> Menunjukkan tujuan yang dilakukan secara sengaja. Contoh: 家を買うために、貯金しています。(Saya menabung demi membeli rumah).</li>' +
                    '<li><strong>〜ように:</strong> Menunjukkan tujuan agar suatu keadaan atau kemampuan dapat tercapai. Sering digunakan dengan kata kerja potensial, bentuk negatif, atau keadaan yang berada di luar kendali langsung. Contoh: 家が買えるように、貯金しています。(Saya menabung agar bisa membeli rumah).</li>' +
                '</ul>' +

                '<h3>2. Menyatakan Kegunaan & Keperluan (〜に〜ます / 〜に便利です)</h3>' +
                '<p>Digunakan untuk menerangkan kegunaan suatu alat, waktu, atau biaya yang diperlukan untuk melakukan suatu tujuan tertentu.</p>' +

                '<h4>Formula:</h4>' +
                '<p>Kata Kerja Bentuk Kamus + の + に + [使います / 便利です / いいです / 時間がかかります / 役に立ちます]</p>' +
                '<p>Kata Benda + に + [使います / 便利です / いいです / 時間がかかります / 役に立ちます]</p>' +

                '<ul>' +
                    '<li><strong>Contoh Kegunaan:</strong> このはさみは花を切るのに使います。(Gunting ini digunakan untuk memotong bunga).</li>' +
                    '<li><strong>Contoh Keperluan Waktu:</strong> 電話番号を調べるのに時間がかかりました。(Memakan waktu untuk mencari nomor telepon).</li>' +
                    '<li><strong>Contoh Kegunaan:</strong> この辞書は日本語の勉強に役に立ちます。(Kamus ini berguna untuk belajar bahasa Jepang).</li>' +
                '</ul>' +

                '<h3>3. Penekanan Jumlah Kuantitas (〜は / 〜も)</h3>' +
                '<ul>' +
                    '<li><strong>は (Paling sedikit / Minimal):</strong> Menunjukkan batas minimal atau jumlah sekurang-kurangnya.<br>' +
                    'Contoh: 日本で家を建てるには2千万円は必要です。(Untuk membangun rumah di Jepang, paling sedikit diperlukan 20 juta yen).</li>' +

                    '<li><strong>も (Bahkan sampai / Sebanyak):</strong> Menunjukkan jumlah yang dianggap besar atau lebih banyak dari perkiraan.<br>' +
                    'Contoh: 家を建てるのに3年もかかりました。(Untuk membangun rumah, memakan waktu sampai 3 tahun).</li>' +
                '</ul>' +

                '<h3>4. Pelaku Penemu dalam Kalimat Pasif (〜によって)</h3>' +
                '<p>Saat menerangkan penemuan atau penciptaan suatu benda, terutama dalam tulisan atau informasi formal, pelaku dapat ditandai dengan partikel <strong>によって</strong>.</p>' +
                '<p><strong>Contoh:</strong> チキンラーメンは安藤百福さんによって発明されました。(Mi instan Chicken Ramen diciptakan oleh Bapak Ando Momofuku).</p>' +
            '</div>'
        },
        {
            id: "n4-43",
            title: "Pelajaran 43: Dugaan Visual (Kelihatannya) & Pergi Lalu Kembali",
            content: '<div class="materi-body">' +
                '<h3>1. Dugaan Visual / Kelihatannya (〜そうです)</h3>' +
                '<p>Pola ini digunakan untuk menyatakan perkiraan atau kesan pembicara berdasarkan apa yang terlihat dari kondisi suatu objek atau situasi.</p>' +

                '<h4>Formula Perubahan:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Kerja:</strong> Bentuk ます, hilangkan ます + そうです.<br>' +
                    'Contoh: 降ります → 降りそうです (Kelihatannya akan turun hujan).</li>' +

                    '<li><strong>Kata Sifat-i:</strong> Hilangkan い + そうです.<br>' +
                    'Contoh: 辛い → 辛そうです (Kelihatannya pedas).</li>' +

                    '<li><strong>Kata Sifat-na:</strong> Hilangkan な + そうです.<br>' +
                    'Contoh: 元気な → 元気そうです (Kelihatannya sehat).</li>' +
                '</ul>' +

                '<h4>Pengecualian Penting:</h4>' +
                '<ul>' +
                    '<li>Kata sifat-i <strong>いい</strong> berubah menjadi <strong>よさそうです</strong> (yosasou desu - kelihatannya baik).</li>' +
                    '<li>Kata negatif <strong>ない</strong> berubah menjadi <strong>なさそうです</strong> (nasasou desu - kelihatannya tidak ada).</li>' +
                '</ul>' +

                '<h4>Aturan Penggunaan:</h4>' +
                '<ul>' +
                    '<li>Pola ini digunakan untuk dugaan berdasarkan kondisi yang terlihat, bukan untuk menyatakan fakta yang sudah jelas.</li>' +
                    '<li>Bentuk negatif untuk kata kerja dapat menggunakan <strong>〜そうにありません</strong>.</li>' +
                    '<li>Untuk kata sifat, dapat menggunakan bentuk seperti <strong>〜そうではありません</strong>.</li>' +
                '</ul>' +

                '<h3>2. Pergi untuk Melakukan Sesuatu Lalu Kembali (〜て来ます)</h3>' +
                '<p>Pola ini menunjukkan bahwa pelaku pergi ke suatu tempat untuk melakukan suatu tindakan, kemudian kembali lagi ke tempat semula.</p>' +
                '<p><strong>Contoh:</strong> ちょっとたばこを買って来ます。(Saya pergi membeli rokok sebentar lalu kembali lagi ke sini).</p>' +

                '<h4>Makna Perubahan Keadaan:</h4>' +
                '<p>Pola <strong>〜て来ます</strong> juga dapat menunjukkan perubahan keadaan yang mulai terjadi dan bergerak mendekati keadaan saat ini.</p>' +
                '<p><strong>Contoh:</strong> 雨が降って来ました。(Hujan mulai turun).</p>' +

                '<h3>3. Permintaan Tolong Sopan (〜てくれませんか)</h3>' +
                '<p>Digunakan untuk meminta bantuan dengan sopan, terutama kepada teman, rekan kerja, atau orang yang memiliki hubungan cukup dekat.</p>' +
                '<p><strong>Contoh:</strong> ちょっとコップを取ってくれませんか。(Bisakah Anda mengambilkan gelas itu sebentar?).</p>' +
            '</div>'
        },
        {
            id: "n4-44",
            title: "Pelajaran 44: Tingkat Berlebihan, Tingkat Kemudahan, & Perubahan Sifat",
            content: '<div class="materi-body">' +
                '<h3>1. Menyatakan Keadaan Berlebihan (〜すぎます)</h3>' +
                '<p>Digunakan untuk menunjukkan bahwa suatu tindakan atau sifat telah melampaui batas kewajaran. <strong>〜すぎます</strong> berfungsi seperti kata kerja Kelompok II.</p>' +

                '<h4>Formula Perubahan:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Kerja:</strong> Bentuk ます, hilangkan ます + すぎます.<br>' +
                    'Contoh: 飲みます → 飲みすぎます (terlalu banyak minum).</li>' +

                    '<li><strong>Kata Sifat-i:</strong> Hilangkan い + すぎます.<br>' +
                    'Contoh: 大きい → 大きすぎます (terlalu besar).</li>' +

                    '<li><strong>Kata Sifat-na:</strong> Hilangkan な + すぎます.<br>' +
                    'Contoh: 簡単な → 簡単すぎます (terlalu mudah).</li>' +
                '</ul>' +

                '<p><strong>Contoh:</strong> ゆうべお酒を飲みすぎました。(Tadi malam saya terlalu banyak minum alkohol).</p>' +

                '<h3>2. Menyatakan Tingkat Kemudahan & Kesulitan (〜やすい / 〜にくい)</h3>' +
                '<p>Digunakan untuk menerangkan bahwa suatu tindakan mudah atau sulit dilakukan. Bentuk ini berfungsi seperti kata sifat-i.</p>' +

                '<h4>Formula Perubahan:</h4>' +
                '<p>Kata Kerja Bentuk ます, hilangkan ます + やすい / にくい</p>' +

                '<ul>' +
                    '<li><strong>Sifat Mudah (〜やすい):</strong> このパソコンは使いやすいです。(Komputer ini mudah digunakan).</li>' +
                    '<li><strong>Sifat Sulit (〜にくい):</strong> このコップは割れにくくて、安全です。(Gelas ini tidak mudah pecah sehingga aman).</li>' +
                '</ul>' +

                '<h3>3. Mengubah atau Membuat Menjadi Sesuatu (〜します)</h3>' +
                '<p>Pola ini menunjukkan tindakan sengaja untuk mengubah keadaan atau kondisi suatu benda.</p>' +

                '<h4>Formula Perubahan:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Sifat-i:</strong> Ubah い menjadi <strong>く</strong> + します.<br>' +
                    'Contoh: 音を大きくします。(Memperbesar suara).</li>' +

                    '<li><strong>Kata Sifat-na:</strong> Ubah な menjadi <strong>に</strong> + します.<br>' +
                    'Contoh: 部屋をきれいにします。(Merapikan/membuat kamar menjadi bersih).</li>' +

                    '<li><strong>Kata Benda:</strong> Kata Benda + <strong>にします</strong>.<br>' +
                    'Contoh: 塩の量を半分にします。(Mengurangi jumlah garam menjadi setengah).</li>' +
                '</ul>' +

                '<h3>4. Memutuskan atau Memilih Pilihan (Kata Benda + にします)</h3>' +
                '<p>Digunakan ketika pembicara membuat keputusan atau memilih satu pilihan dari beberapa pilihan yang tersedia.</p>' +
                '<p><strong>Contoh:</strong> 部屋はシングルにしますか、ツインにしますか。→ シングルにします。(Kamarnya mau single atau twin? → Saya memilih single).</p>' +
            '</div>'
        },
        {
            id: "n4-45",
            title: "Pelajaran 45: Pengandaian Keadaan Khusus & Pertentangan Kenyataan",
            content: '<div class="materi-body">' +
                '<h3>1. Pengandaian Keadaan Khusus / Dalam Hal (〜場合は)</h3>' +
                '<p>Pola <strong>〜場合は</strong> digunakan untuk menyatakan kondisi atau situasi tertentu, terutama ketika membahas keadaan khusus, kemungkinan masalah, atau langkah penanganan.</p>' +

                '<h4>Formula Penggabungan:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Kerja:</strong> Bentuk Biasa + 場合は.<br>' +
                    'Contoh: 遅れる場合は (jika terjadi keterlambatan).</li>' +

                    '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + 場合は.<br>' +
                    'Contoh: 調子が悪い場合は (jika kondisi tubuh buruk).</li>' +

                    '<li><strong>Kata Sifat-na:</strong> Bentuk Kamus + な + 場合は.<br>' +
                    'Contoh: 必要な場合は (jika diperlukan).</li>' +

                    '<li><strong>Kata Benda:</strong> Kata Benda + の + 場合は.<br>' +
                    'Contoh: 地震の場合は (jika terjadi gempa bumi).</li>' +
                '</ul>' +

                '<p><strong>Contoh:</strong> パスポートが必要な場合は、言ってください。(Jika diperlukan paspor, tolong beri tahu saya).</p>' +

                '<h3>2. Pertentangan Kenyataan / Padahal (〜のに)</h3>' +
                '<p>Pola <strong>〜のに</strong> digunakan untuk menghubungkan dua keadaan yang bertentangan. Biasanya terdapat nuansa heran, kecewa, tidak puas, atau keluhan karena hasilnya berbeda dari yang diharapkan.</p>' +

                '<h4>Formula Penggabungan:</h4>' +
                '<p>Untuk kata kerja dan kata sifat-i, gunakan bentuk biasa + <strong>のに</strong>. Untuk kata sifat-na dan kata benda dalam bentuk positif masa kini, gunakan <strong>な + のに</strong>.</p>' +

                '<ul>' +
                    '<li><strong>Contoh Kata Kerja:</strong> 約束をしたのに、彼女は来ませんでした。(Padahal sudah berjanji, tetapi dia tidak datang).</li>' +
                    '<li><strong>Contoh Kata Benda:</strong> 今日は日曜日なのに、働かなければなりません。(Padahal hari ini hari Minggu, tetapi saya harus tetap bekerja).</li>' +
                    '<li><strong>Contoh Kata Sifat-i:</strong> 安いのに、だれも買いません。(Padahal murah, tetapi tidak ada yang membelinya).</li>' +
                    '<li><strong>Contoh Kata Sifat-na:</strong> 静かなのに、よく眠れません。(Padahal tenang, tetapi saya tidak bisa tidur nyenyak).</li>' +
                '</ul>' +

                '<h4>Perbedaan dengan 〜が / 〜けれど:</h4>' +
                '<ul>' +
                    '<li><strong>〜が / 〜けれど:</strong> Dapat digunakan untuk menghubungkan dua hal yang berlawanan secara lebih netral.</li>' +
                    '<li><strong>〜のに:</strong> Lebih kuat menunjukkan hasil yang berlawanan dengan harapan atau dugaan pembicara.</li>' +
                '</ul>' +
            '</div>'
        },
        {
            id: "n4-46",
            title: "Pelajaran 46: Penunjuk Aspek Waktu Tindakan & Keyakinan Logis",
            content: '<div class="materi-body">' +
                '<h3>1. Penunjuk Tahapan Aspek Waktu Tindakan (〜ところです)</h3>' +
                '<p>Pola <strong>〜ところです</strong> digunakan untuk menjelaskan secara spesifik tahap suatu tindakan, apakah baru akan dimulai, sedang berlangsung, atau baru saja selesai.</p>' +

                '<ul>' +
                    '<li><strong>Baru akan memulai:</strong> Kata Kerja Bentuk Kamus + ところです。<br>' +
                    'Contoh: これから食べるところです。(Saya baru akan makan sekarang).</li>' +

                    '<li><strong>Sedang berlangsung:</strong> Kata Kerja Bentuk ている + ところです。<br>' +
                    'Contoh: 今調べているところです。(Saya sedang memeriksa sekarang).</li>' +

                    '<li><strong>Baru saja selesai:</strong> Kata Kerja Bentuk た + ところです。<br>' +
                    'Contoh: たった今バスが出たところです。(Busnya baru saja berangkat).</li>' +
                '</ul>' +

                '<h3>2. Baru Saja Selesai Secara Subjektif (〜たばかりです)</h3>' +
                '<p>Pola <strong>〜たばかりです</strong> menyatakan bahwa suatu tindakan baru saja selesai menurut perasaan atau pandangan pembicara. Jangka waktunya tidak harus benar-benar beberapa menit yang lalu.</p>' +
                '<p><strong>Contoh:</strong> このビデオは先週買ったばかりなのに、調子がおかしいです。(Video ini padahal baru saja dibeli minggu lalu, tetapi kondisinya sudah aneh).</p>' +

                '<h4>Perbedaan dengan 〜たところです:</h4>' +
                '<ul>' +
                    '<li><strong>〜たところです:</strong> Menunjukkan tindakan yang baru saja selesai secara objektif.</li>' +
                    '<li><strong>〜たばかりです:</strong> Menunjukkan sesuatu yang dianggap baru saja terjadi oleh pembicara, sehingga waktunya bisa lebih lama.</li>' +
                '</ul>' +

                '<h3>3. Menyatakan Keyakinan Logis / Seharusnya (〜はずです)</h3>' +
                '<p>Pola <strong>〜はずです</strong> menunjukkan keyakinan atau dugaan yang kuat bahwa sesuatu seharusnya benar berdasarkan informasi, alasan, atau bukti yang dimiliki pembicara.</p>' +

                '<h4>Formula Penggabungan:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Kerja:</strong> Bentuk Biasa + はずです.<br>' +
                    'Contoh: 来るはずです (seharusnya datang).</li>' +

                    '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + はずです.<br>' +
                    'Contoh: 高いはずです (seharusnya mahal).</li>' +

                    '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + はずです.<br>' +
                    'Contoh: 元気なはずです (seharusnya sehat).</li>' +

                    '<li><strong>Kata Benda:</strong> Kata Benda + の + はずです.<br>' +
                    'Contoh: 休みのはずです (seharusnya libur).</li>' +
                '</ul>' +

                '<p><strong>Contoh:</strong> ミラーさんはきょう来るはずですよ。きのう電話がありましたから。(Sdr. Miller seharusnya datang hari ini, lho. Karena kemarin ada telepon dari dia).</p>' +
            '</div>'
        },
        {
            id: "n4-47",
            title: "Pelajaran 47: Penyampaian Berita, Dugaan Indra, & Rasa Fisik",
            content: '<div class="materi-body">' +
                '<h3>1. Menyampaikan Berita / Katanya (Bentuk Biasa + そうです)</h3>' +
                '<p>Pola <strong>〜そうです</strong> digunakan untuk menyampaikan informasi yang diperoleh dari sumber lain, seperti berita, orang lain, ramalan cuaca, atau kabar yang didengar.</p>' +

                '<ul>' +
                    '<li>Untuk <strong>Kata Sifat-na</strong> dan <strong>Kata Benda</strong> bentuk positif masa kini, gunakan <strong>だ</strong> sebelum そうです.<br>' +
                    'Contoh: 雨だそうです (katanya hujan).</li>' +

                    '<li>Untuk menyebutkan sumber informasi secara spesifik, gunakan <strong>〜によると</strong> yang berarti "menurut...".</li>' +
                '</ul>' +

                '<p><strong>Contoh:</strong> 天気予報によると、あしたは寒くなるそうです。(Menurut prakiraan cuaca, katanya besok akan menjadi dingin).</p>' +

                '<h4>Perbedaan dengan 〜そうです (Pelajaran 43):</h4>' +
                '<ul>' +
                    '<li><strong>Pelajaran 43 - Dugaan Visual:</strong> Menghilangkan ます / い sebelum そうです.<br>' +
                    'Contoh: 降りそうです (kelihatannya akan turun hujan).</li>' +

                    '<li><strong>Pelajaran 47 - Kabar Berita:</strong> Menggunakan bentuk biasa secara utuh sebelum そうです.<br>' +
                    'Contoh: 降るそうです (katanya akan turun hujan).</li>' +
                '</ul>' +

                '<h3>2. Dugaan Berdasarkan Bukti Nyata / Sepertinya (〜ようです)</h3>' +
                '<p>Pola <strong>〜ようです</strong> digunakan untuk menyatakan dugaan berdasarkan pengamatan terhadap keadaan atau informasi yang tersedia, termasuk apa yang terlihat, terdengar, tercium, terasa, atau dianalisis.</p>' +

                '<h4>Formula Penggabungan:</h4>' +
                '<ul>' +
                    '<li><strong>Kata Kerja:</strong> Bentuk Biasa + ようです.</li>' +
                    '<li><strong>Kata Sifat-i:</strong> Bentuk Biasa + ようです.</li>' +
                    '<li><strong>Kata Sifat-na:</strong> Kata Sifat-na + な + ようです.</li>' +
                    '<li><strong>Kata Benda:</strong> Kata Benda + の + ようです.</li>' +
                '</ul>' +

                '<p><strong>Contoh:</strong> 人が大勢集まっていますね。事故のようです。(Banyak orang berkumpul, ya. Sepertinya terjadi kecelakaan).</p>' +

                '<h3>3. Menyatakan Rasa atau Sensasi Fisik (〜がします)</h3>' +
                '<p>Digunakan ketika pancaindra mendeteksi atau merasakan suatu rangsangan, seperti suara, bunyi, bau, atau rasa.</p>' +

                '<h4>Formula:</h4>' +
                '<p>[声 / 音 / におい / 味] + <strong>がします</strong></p>' +

                '<ul>' +
                    '<li><strong>Contoh Suara:</strong> 隣の部屋で変な声がします。(Terdengar suara aneh dari kamar sebelah).</li>' +
                    '<li><strong>Contoh Bunyi:</strong> 外で大きな音がします。(Terdengar bunyi keras dari luar).</li>' +
                    '<li><strong>Contoh Bau:</strong> 台所でいいにおいがします。(Di dapur tercium bau yang harum).</li>' +
                    '<li><strong>Contoh Rasa:</strong> このスープは変な味がします。(Sup ini terasa aneh).</li>' +
                '</ul>' +
            '</div>'
        },
        {
            id: "n4-48",
            title: "Pelajaran 48: Kalimat Kausatif (Menyuruh / Membiarkan)",
            content: '<div class="materi-body">' +
                '<h3>1. Cara Pembentukan Kata Kerja Kausatif (使役形 - Shiekikei)</h3>' +
                '<p>Kata kerja kausatif digunakan ketika seseorang menyuruh, membuat, atau membiarkan orang lain melakukan suatu tindakan.</p>' +

                '<h4>Formula Perubahan:</h4>' +
                '<ul>' +
                    '<li><strong>Kelompok I:</strong> Ubah bunyi terakhir dari kolom -i menjadi kolom -a + せます.<br>' +
                    'Contoh: 書きます → 書かせます (menyuruh/membiarkan menulis).<br>' +
                    'Khusus kata kerja yang berakhir dengan います, ubah menjadi わせます.<br>' +
                    'Contoh: 会います → 会わせます.</li>' +

                    '<li><strong>Kelompok II:</strong> Hilangkan ます + させます.<br>' +
                    'Contoh: 食べます → 食べさせます.</li>' +

                    '<li><strong>Kelompok III:</strong> します → させます, 来ます → こさせます.</li>' +
                '</ul>' +

                '<h3>2. Struktur Kalimat Kausatif</h3>' +

                '<h4>(1) Jika menggunakan Kata Kerja Intransitif</h4>' +
                '<p>Pihak yang disuruh atau dibiarkan melakukan tindakan biasanya ditandai dengan partikel <strong>を</strong>.</p>' +
                '<p><strong>Contoh:</strong> わたしは娘を自由に遊ばせました。(Saya membiarkan anak perempuan saya bermain dengan bebas).</p>' +

                '<h4>(2) Jika menggunakan Kata Kerja Transitif</h4>' +
                '<p>Pihak yang disuruh melakukan tindakan biasanya ditandai dengan partikel <strong>に</strong>, sedangkan objek tindakan tetap menggunakan <strong>を</strong>.</p>' +
                '<p><strong>Contoh:</strong> 先生は生徒に自由に意見を言わせました。(Guru membiarkan para murid mengutarakan pendapat dengan bebas).</p>' +

                '<h3>3. Cara Pemakaian Kalimat Kausatif</h3>' +
                '<ul>' +
                    '<li><strong>Paksaan / Perintah:</strong> Orang tua menyuruh anak belajar atau atasan menyuruh bawahan melakukan pekerjaan.</li>' +
                    '<li><strong>Pembiaran / Izin:</strong> Membiarkan anak bermain atau mengizinkan bawahan mengambil cuti.</li>' +
                '</ul>' +

                '<h3>4. Memohon Izin dengan Sopan (Kausatif Bentuk て + いただけませんか)</h3>' +
                '<p>Digunakan untuk memohon izin kepada atasan agar diperbolehkan melakukan suatu tindakan.</p>' +
                '<p><strong>Contoh:</strong> 友達の結婚式があるので、早く帰らせていただけませんか。(Karena ada pernikahan teman, bisakah Anda mengizinkan saya pulang lebih awal?).</p>' +
            '</div>'
        },
        {
            id: "n4-49",
            title: "Pelajaran 49: Bahasa Hormat Khusus / Atasan (尊敬語 - Sonkeigo)",
            content: '<div class="materi-body">' +
                '<h3>1. Pengertian Sonkeigo (Bahasa Hormat)</h3>' +
                '<p><strong>Sonkeigo (尊敬語)</strong> digunakan untuk menghormati lawan bicara atau orang yang sedang dibicarakan dengan cara meninggikan tindakan, keadaan, atau kepunyaan mereka.</p>' +

                '<h3>2. Tiga Cara Pembentukan Sonkeigo pada Kata Kerja</h3>' +

                '<h4>(1) Formula: お + KK Bentuk ます tanpa ます + になります</h4>' +
                '<p>Pola ini digunakan pada banyak kata kerja Kelompok I dan II. Namun, beberapa kata kerja memiliki bentuk hormat khusus yang lebih umum digunakan.</p>' +
                '<p><strong>Contoh:</strong> 部長はもうお帰りになりました。(Kepala bagian sudah pulang).</p>' +

                '<h4>(2) Menggunakan Kata Kerja Pasif</h4>' +
                '<p>Bentuk pasif dapat digunakan sebagai bentuk hormat dalam konteks tertentu.</p>' +
                '<p><strong>Contoh:</strong> 中村さんは7時に来られます。(Sdr. Nakamura akan datang pada pukul tujuh).</p>' +

                '<h4>(3) Menggunakan Kata Kerja Hormat Khusus (Wajib Dihafal)</h4>' +
                '<table class="materi-table">' +
                    '<thead>' +
                        '<tr>' +
                            '<th>Kata Kerja Biasa</th>' +
                            '<th>Bentuk Hormat (Sonkeigo)</th>' +
                        '</tr>' +
                    '</thead>' +
                    '<tbody>' +
                        '<tr>' +
                            '<td>行きます / 来ます / います</td>' +
                            '<td><strong>いらっしゃいます</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>食べます / 飲みます</td>' +
                            '<td><strong>召し上がります</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>言います</td>' +
                            '<td><strong>おっしゃいます</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>見ます</td>' +
                            '<td><strong>ご覧になります</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>知っています</td>' +
                            '<td><strong>ご存じです</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>します</td>' +
                            '<td><strong>なさいます</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>くれます</td>' +
                            '<td><strong>くださいます</strong></td>' +
                        '</tr>' +
                    '</tbody>' +
                '</table>' +

                '<h3>3. Permohonan Hormat (お + Kata Kerja Bentuk ます tanpa ます + ください)</h3>' +
                '<p>Pola ini digunakan untuk meminta atau mempersilakan seseorang melakukan sesuatu dengan sopan.</p>' +
                '<p><strong>Contoh:</strong> どうぞお召し上がりください。(Silakan dimakan).</p>' +

                '<h3>4. Imbuhan Hormat お (O) & ご (Go)</h3>' +
                '<p>Imbuhan <strong>お</strong> dan <strong>ご</strong> dapat digunakan untuk menghormati kata-kata yang berkaitan dengan lawan bicara.</p>' +
                '<ul>' +
                    '<li><strong>お (O):</strong> Umumnya digunakan pada kosakata asli bahasa Jepang.<br>' +
                    'Contoh: お国、お忙しい、お名前.</li>' +
                    '<li><strong>ご (Go):</strong> Umumnya digunakan pada kosakata Sino-Jepang (漢語).<br>' +
                    'Contoh: ご家族、ご旅行、ご住所.</li>' +
                '</ul>' +
            '</div>'
        },
        {
            id: "n4-50",
            title: "Pelajaran 50: Bahasa Merendahkan Diri / Bawahan (謙譲語 - Kenjougo)",
            content: '<div class="materi-body">' +
                '<h3>1. Pengertian Kenjougo (Bahasa Rendah Hati)</h3>' +
                '<p><strong>Kenjougo (謙譲語)</strong> digunakan untuk merendahkan tindakan pembicara atau kelompoknya sendiri sebagai bentuk penghormatan kepada lawan bicara atau orang yang menjadi tujuan tindakan.</p>' +

                '<h3>2. Pembagian Kenjougo</h3>' +

                '<h4>(1) Kenjougo I (Menghormati Penerima Tindakan)</h4>' +
                '<p>Digunakan ketika tindakan pembicara diarahkan kepada orang yang dihormati.</p>' +
                '<ul>' +
                    '<li><strong>Formula Kelompok I & II:</strong> お + KK Bentuk ます tanpa ます + します / いたします.<br>' +
                    'Contoh: 重そうですね。お持ちしましょう。(Kelihatannya berat, ya. Mari saya bawakan).</li>' +

                    '<li><strong>Formula Kelompok III:</strong> ご + Kata Benda Sino-Jepang + します / いたします.<br>' +
                    'Contoh: きょうの予定をご説明します。(Saya akan menjelaskan jadwal hari ini).</li>' +
                '</ul>' +

                '<h4>(2) Kenjougo II / Teichougo (Bahasa Sopan Umum)</h4>' +
                '<p>Digunakan untuk menunjukkan kesopanan umum terhadap lawan bicara, tanpa harus selalu terdapat penerima tindakan secara langsung.</p>' +

                '<h4>Daftar Kata Kerja Rendah Hati Khusus (Wajib Dihafal)</h4>' +
                '<table class="materi-table">' +
                    '<thead>' +
                        '<tr>' +
                            '<th>Kata Kerja Biasa</th>' +
                            '<th>Bentuk Kenjougo (Rendah Hati)</th>' +
                        '</tr>' +
                    '</thead>' +
                    '<tbody>' +
                        '<tr>' +
                            '<td>行きます / 来ます</td>' +
                            '<td><strong>参ります</strong> (Teichougo) / <strong>伺います</strong> (Kenjougo - mengunjungi/menemui orang yang dihormati)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>います</td>' +
                            '<td><strong>おります</strong> (Teichougo)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>食べます / 飲みます / もらいます</td>' +
                            '<td><strong>いただきます</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>言います</td>' +
                            '<td><strong>申します</strong> (Teichougo) / <strong>申し上げます</strong> (Kenjougo - kepada orang yang dihormati)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>します</td>' +
                            '<td><strong>いたします</strong></td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>見ます</td>' +
                            '<td><strong>拝見します</strong> (Melihat sesuatu milik atau berkaitan dengan orang yang dihormati)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>会います</td>' +
                            '<td><strong>お目にかかります</strong> (Bertemu dengan orang yang dihormati)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>知っています</td>' +
                            '<td><strong>存じております</strong> (Bentuk rendah hati/sopan)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>あります</td>' +
                            '<td><strong>ございます</strong> (Bentuk sangat sopan)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>〜です</td>' +
                            '<td><strong>〜でございます</strong></td>' +
                        '</tr>' +
                    '</tbody>' +
                '</table>' +

                '<h4>Contoh Penggunaan Teichougo:</h4>' +
                '<ul>' +
                    '<li><strong>私</strong>はミラーと申します。(Nama saya Miller).</li>' +
                    '<li>アメリカから参りました。(Saya datang dari Amerika).</li>' +
                    '<li>こちらでございます。(Ini adalah ... / Inilah ...).</li>' +
                '</ul>' +
            '</div>'
        }
    ]
},
        jft: {
            title: "JFT-Basic A2 (Japanese for Everyday Life)",
            icon: "💬",
            chapters: [
                {
                    id: "jft-1",
                    title: "Bab 1: Percakapan & Menyapa di Tempat Kerja",
                    description: "Ungkapan penting untuk memulai hari kerja dengan penuh sopan santun dan energi.",
                    content: '<div class="materi-body">' +
                        '<h3>Aisatsu (Salam) di Dunia Kerja</h3>' +
                        '<p>Di Jepang, salam di pagi hari dan saat pulang kerja adalah pilar penting dalam membangun hubungan profesional.</p>' +
                        '<h4>Ungkapan Umum:</h4>' +
                        '<ul>' +
                            '<li><strong>お疲れ様です (Otsukaresama desu):</strong> Diucapkan untuk mengapresiasi kerja keras rekan kerja selama atau sesudah bertugas.</li>' +
                            '<li><strong>お先に失礼します (Osaki ni shitsurei shimasu):</strong> Diucapkan saat Anda pulang kerja mendahului rekan kerja lainnya.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata</th>' +
                                    '<th>Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>お疲れ様です</strong></td>' +
                                    '<td>otsukaresama desu</td>' +
                                    '<td>Terima kasih atas kerja kerasnya</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>失礼します</strong></td>' +
                                    '<td>shitsurei shimasu</td>' +
                                    '<td>Permisi / Maaf mengganggu</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                    '</div>'
                }
            ]
        },
        manufaktur: {
            title: "Industrial Products Manufacturing (Monozukuri)",
            icon: "⚙️",
            chapters: [
                {
                    id: "manufaktur-1",
                    title: "Bab 1: Keselamatan Kerja & Pencegahan Bahaya",
                    description: "Konsep Anzen Daiichi, pelatihan prediksi bahaya (KYT), dan pelaporan Hiyari Hatto.",
                    content: '<div class="materi-body">' +
                        '<h3>Keselamatan adalah Utama (Anzen Daiichi)</h3>' +
                        '<p>Di pabrik manufaktur Jepang, keselamatan pekerja ditempatkan di atas produktivitas. Setiap pekerja wajib memahami risiko di lingkungan kerjanya guna menghindari kecelakaan kerja.</p>' +
                        '<h4>Metode Pelatihan & Pencegahan Kecelakaan:</h4>' +
                        '<ul>' +
                            '<li><strong>KYT (Kiken Yochi Training):</strong> Pelatihan untuk memprediksi potensi bahaya di tempat kerja sebelum memulai suatu tugas berat atau operasional mesin.</li>' +
                            '<li><strong>Hiyari Hatto (Near-miss):</strong> Kejadian nyaris celaka atau situasi mengejutkan yang tidak berujung cedera, namun wajib dilaporkan dan dianalisis agar tidak menjadi kecelakaan fatal di kemudian hari.</li>' +
                        '</ul>' +
                        '<h4>Kosakata Kunci (Kotoba)</h4>' +
                        '<table class="materi-table">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th>Kosakata</th>' +
                                    '<th>Romaji</th>' +
                                    '<th>Arti Bahasa Indonesia</th>' +
                                '</tr>' +
                            '</thead>' +
                            '<tbody>' +
                                '<tr>' +
                                    '<td><strong>安全第一</strong></td>' +
                                    '<td>anzen daiichi</td>' +
                                    '<td>Keselamatan kerja yang utama</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>危険予知</strong></td>' +
                                    '<td>kiken yochi</td>' +
                                    '<td>Prediksi bahaya</td>' +
                                '</tr>' +
                                '<tr>' +
                                    '<td><strong>ヒヤリハット</strong></td>' +
                                    '<td>hiyari hatto</td>' +
                                    '<td>Kejadian nyaris celaka / Near-miss</td>' +
                                '</tr>' +
                            '</tbody>' +
                        '</table>' +
                    '</div>'
                }
            ]
        }
    };

    function injectStyles() {
        if (document.getElementById("style-belajar-view-dynamic")) return;
        var style = document.createElement("style");
        style.id = "style-belajar-view-dynamic";
        style.innerHTML = 
            '.belajar-sub-container {' +
                'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;' +
                'color: var(--md-on-surface, #0F172A);' +
                'max-width: 480px;' + 
                'margin: 0 auto;' +
                'padding-left: 20px;' + 
                'padding-right: 20px;' +
                'padding-bottom: 20px;' + 
                'box-sizing: border-box;' +
            '}' +
            /* Pembatas dan penonaktifan aksi sentuh horizontal di halaman detail */
            '.materi-detail-container {' +
                'touch-action: pan-y !important;' +
            '}' +
            '.belajar-title-header {' +
                'margin: 0 0 20px 0;' +
            '}' +
            '.belajar-title-header h2 {' +
                'font-size: 1.15rem;' + 
                'font-weight: 700;' +
                'margin: 0;' +
                'margin-top: 25px;' + 
                'color: var(--md-on-surface, #0F172A);' +
                'line-height: 1.3;' +
                'display: none !important;' + /* <--- TAMBAHKAN BARIS INI */
            '}' +
            '.belajar-title-header p {' +
                'font-size: 0.82rem;' +
                'color: var(--md-on-surface-variant, #475569);' +
                'margin: 25px 0 0 0;' +       /* <--- UBAH margin atas dari 6px menjadi 25px agar rapi */
                'line-height: 1.4;' +
            '}' +
            '.fields-grid {' +
                'display: flex;' +
                'flex-direction: column;' +
                'gap: 2px;' +
            '}' +
            '.card-bidang {' +
                'display: flex;' +
                'align-items: center;' +
                'background: var(--md-surface, #151d2a);' +
                'border: 1px solid var(--md-outline, rgba(0,0,0,.08));' +
                'border-radius: 12px;' +
                'padding: 10px 14px;' +
                'cursor: pointer;' +
                'box-shadow: 0 2px 4px rgba(0,0,0,0.1);' +
                'transition: transform 0.15s, background-color 0.15s, box-shadow 0.15s;' +
            '}' +
            '.card-bidang:hover {' +
                'background-color: var(--md-surface-variant, rgba(255, 255, 255, 0.06));' +
                'transform: translateY(-2px);' +
                'box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);' +
            '}' +
            '.card-bidang:active {' +
                'transform: scale(0.98);' +
            '}' +
            '.card-icon {' +
                'font-size: 1.4rem;' +
                'margin-right: 12px;' +
                'background: var(--md-surface-variant, rgba(0,0,0,.04));' +
                'width: 40px;' +
                'height: 40px;' +
                'display: flex;' +
                'align-items: center;' +
                'justify-content: center;' +
                'border-radius: 8px;' +
                'flex-shrink: 0;' +
            '}' +
            '.card-content h3 {' +
                'font-size: 0.9rem;' +
                'font-weight: 600;' +
                'margin: 0;' +
                'color: var(--md-on-surface, #0F172A);' +
                'line-height: 1.3;' +
            '}' +
            '.back-btn {' +
                'display: inline-flex;' +
                'align-items: center;' +
                'gap: 6px;' +
                'background: none;' +
                'border: none;' +
                'color: #38bdf8;' +
                'font-size: 0.85rem;' +
                'font-weight: 600;' +
                'cursor: pointer;' +
                'margin: 15px 0 15px 0;' +
                'padding: 0;' +
            '}' +
            '.materi-list {' +
                'display: flex;' +
                'flex-direction: column;' +
                'gap: 0;' +
                'background: var(--md-surface, #151d2a);' +
                'border: 1px solid var(--md-outline, rgba(0,0,0,.08));' +
                'border-radius: 12px;' +
                'overflow: hidden;' +
            '}' +
            '.chapter-card {' +
                'background: transparent;' +
                'border: none;' +
                'border-bottom: 1px solid var(--md-outline, rgba(0,0,0,.08));' +
                'border-radius: 0;' +
                'padding: 11px 16px;' +
                'cursor: pointer;' +
                'transition: background-color 0.15s;' +
                'box-sizing: border-box;' +
            '}' +
            '.chapter-card:last-child {' +
                'border-bottom: none;' +
            '}' +
            '.chapter-card:hover {' +
                'background-color: var(--md-surface-variant, rgba(255, 255, 255, 0.06));' +
            '}' +
            '.chapter-card h4 {' +
                'font-size: 0.9rem;' +
                'font-weight: 600;' +
                'color: var(--md-on-surface, #0F172A);' +
                'line-height: 1.3;' +
                'margin: 0;' +
            '}' +
            '.chapter-card p {' +
                'font-size: 0.75rem;' +
                'color: var(--md-on-surface-variant, #475569);' +
                'margin: 0;' +
                'line-height: 1.4;' +
            '}' +
            '.materi-card {' +
                'background: var(--md-surface, #151d2a);' +
                'border: 1px solid var(--md-outline, rgba(0,0,0,.08));' +
                'border-radius: 12px;' +
                'padding: 16px;' +
                'box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);' +
                'margin-top: 25px;' +
                'box-sizing: border-box;' +
            '}' +
            '.materi-card-header {' +
                'border-bottom: 1px solid var(--md-outline, rgba(0,0,0,.08));' +
                'padding-bottom: 12px;' +
                'margin-bottom: 16px;' +
            '}' +
            '.materi-tag {' +
                'display: none !important;' +  /* <--- UBAH 'inline-block' MENJADI 'none !important' */
                'font-size: 0.65rem;' +
                'background: rgba(56, 189, 248, 0.1);' +
                'color: #38bdf8;' +
                'padding: 2px 6px;' +
                'border-radius: 4px;' +
                'font-weight: 600;' +
                'text-transform: uppercase;' +
                'margin-bottom: 6px;' +
            '}' +
            '.materi-card-header h2 {' +
                'font-size: 1.1rem;' +
                'font-weight: 700;' +
                'color: var(--md-on-surface, #0F172A);' +
                'margin: 0;' +
                'line-height: 1.3;' +
            '}' +
            '.materi-body h3 {' +
                'font-size: 1rem;' +
                'font-weight: 600;' +
                'color: var(--md-on-surface, #0F172A);' +
                'border-left: 3px solid #38bdf8;' +
                'padding-left: 8px;' +
                'margin: 20px 0 10px 0;' +
            '}' +
            '.materi-body p {' +
                'font-size: 0.85rem;' +
                'color: var(--md-on-surface-variant, #475569);' +
                'line-height: 1.5;' +
                'margin: 0 0 12px 0;' +
            '}' +
            '.materi-body ul, .materi-body ol {' +
                'font-size: 0.85rem;' +
                'color: var(--md-on-surface-variant, #475569);' +
                'line-height: 1.5;' +
                'padding-left: 18px;' +
                'margin: 0 0 12px 0;' +
            '}' +
            '.materi-body li {' +
                'margin-bottom: 4px;' +
            '}' +
            '.materi-table {' +
                'width: 100%;' +
                'border-collapse: collapse;' +
                'font-size: 0.8rem;' +
                'margin: 12px 0 20px 0;' +
            '}' +
            '.materi-table th, .materi-table td {' +
                'border: 1px solid var(--md-outline, rgba(0,0,0,.1));' +
                'padding: 8px 10px;' +
                'text-align: left;' +
            '}' +
            '.materi-table th {' +
                'background: var(--md-surface-variant, rgba(0,0,0,.04));' +
                'font-weight: 600;' +
                'color: var(--md-on-surface, #0F172A);' +
            '}' +
            '.materi-table td {' +
                'color: var(--md-on-surface-variant, #475569);' +
            '}' +
            
            /* TAMPILAN MATERI INFOGRAFIS (Arti, Pola, Contoh, Catatan, Negatif) */
            '.ig-hero{text-align:center;margin:0 0 16px 0;}' +
            '.ig-pola{font-size:2rem;font-weight:800;line-height:1.2;margin:0;color:var(--md-on-surface,#0F172A);}' +
            '.ig-badge{display:inline-block;margin-left:8px;padding:2px 10px;border-radius:999px;font-size:.7rem;font-weight:700;vertical-align:middle;background:rgba(96,138,45,.15);color:var(--md-primary,#4d7c0f);border:1px solid rgba(96,138,45,.3);}' +
            '.ig-sub{display:inline-block;margin-top:8px;padding:4px 16px;border-radius:999px;background:rgba(96,138,45,.12);font-weight:700;font-size:.85rem;color:var(--md-on-surface,#0F172A);}' +
            '.ig-sec{margin:0 0 14px 0;border:1.5px solid rgba(96,138,45,.35);border-radius:14px;overflow:hidden;}' +
            '.ig-sec-head{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(96,138,45,.14);font-weight:700;font-size:.95rem;color:var(--md-on-surface,#0F172A);}' +
            '.ig-num{width:22px;height:22px;border-radius:50%;background:#5f9a2f;color:#fff;font-size:.75rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;}' +
            '.ig-body{padding:6px 12px;}' +
            '.ig-list{margin:6px 0;padding-left:18px;color:var(--md-on-surface-variant,#475569);font-size:.9rem;line-height:1.55;}' +
            '.ig-list li{margin:5px 0;}' +
            '.ig-row{display:flex;gap:10px;padding:9px 0;border-bottom:1px dashed rgba(127,127,127,.3);}' +
            '.ig-row:last-child{border-bottom:none;}' +
            '.ig-rown{min-width:20px;font-weight:700;color:#5f9a2f;font-size:.9rem;}' +
            '.ig-row-main{flex:1;min-width:0;}' +
            '.ig-jp{font-weight:700;font-size:1rem;line-height:1.5;word-break:break-word;color:var(--md-on-surface,#0F172A);}' +
            '.ig-romaji{font-style:italic;font-size:.8rem;opacity:.75;line-height:1.4;color:var(--md-on-surface-variant,#475569);}' +
            '.ig-id{font-size:.88rem;line-height:1.45;color:var(--md-on-surface-variant,#475569);}' +
            '.ig-neg{border-color:rgba(220,53,69,.4);}' +
            '.ig-neg .ig-sec-head{background:rgba(220,53,69,.12);}' +
            '.ig-neg .ig-num{background:#dc3545;}' +
            '.ig-neg .ig-rown{color:#dc3545;}' +

            /* ATURAN OVERRIDE UNTUK MENYEMBUNYIKAN BOTTOM NAVIGASI */
            'body.hide-nav-override .md-bottom-nav {' +
                'display: none !important;' +
            '}' +
            'body.hide-nav-override {' +
                'padding-bottom: 0 !important;' +
            '}';
        document.head.appendChild(style);
    }

    // ------------------------------------------------------------
    // RENDER MATERI FORMAT INFOGRAFIS
    // Dipakai jika sebuah bab memiliki properti `infografis`.
    // Bab tanpa properti ini tetap tampil memakai `content` seperti biasa.
    // ------------------------------------------------------------
    function igEsc(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function renderInfografis(ig) {
        var secNo = 0;

        function section(title, bodyHtml, extraClass) {
            secNo++;
            return '<div class="ig-sec ' + (extraClass || "") + '">' +
                '<div class="ig-sec-head"><span class="ig-num">' + secNo + '</span>' + igEsc(title) + '</div>' +
                '<div class="ig-body">' + bodyHtml + '</div>' +
            '</div>';
        }

        function exampleRows(list) {
            return list.map(function (ex, i) {
                return '<div class="ig-row">' +
                    '<div class="ig-rown">' + (i + 1) + '</div>' +
                    '<div class="ig-row-main">' +
                        '<div class="ig-jp">' + igEsc(ex.jp) + '</div>' +
                        (ex.romaji ? '<div class="ig-romaji">' + igEsc(ex.romaji) + '</div>' : '') +
                        '<div class="ig-id">' + igEsc(ex.id) + '</div>' +
                    '</div>' +
                '</div>';
            }).join("");
        }

        var html = '<div class="ig-hero">' +
            '<h3 class="ig-pola">' + igEsc(ig.pola) +
                (ig.level ? '<span class="ig-badge">' + igEsc(ig.level) + '</span>' : '') +
            '</h3>' +
            (ig.subtitle ? '<div class="ig-sub">' + igEsc(ig.subtitle) + '</div>' : '') +
        '</div>';

        if (ig.arti && ig.arti.length) {
            html += section("Arti & Fungsi",
                '<ul class="ig-list">' + ig.arti.map(function (t) { return '<li>' + igEsc(t) + '</li>'; }).join("") + '</ul>');
        }

        if (ig.pattern && ig.pattern.length) {
            html += section("Pola Kalimat", ig.pattern.map(function (p, i) {
                return '<div class="ig-row">' +
                    '<div class="ig-rown">' + (i + 1) + '</div>' +
                    '<div class="ig-row-main">' +
                        '<div class="ig-jp">' + igEsc(p.pola) + '</div>' +
                        '<div class="ig-id">' + igEsc(p.ket) + '</div>' +
                    '</div>' +
                '</div>';
            }).join(""));
        }

        if (ig.contoh && ig.contoh.length) {
            html += section("Contoh Kalimat", exampleRows(ig.contoh));
        }

        if (ig.catatan && ig.catatan.length) {
            html += section("Catatan Penting",
                '<ul class="ig-list">' + ig.catatan.map(function (t) { return '<li>' + igEsc(t) + '</li>'; }).join("") + '</ul>');
        }

        if (ig.negatif && ig.negatif.length) {
            html += section("Contoh Negatif", exampleRows(ig.negatif), "ig-neg");
        }

        return html;
    }

    function render(container) {
        injectStyles();
        
        var activeCategory = localStorage.getItem("activeCategory");

        // Jika belum ada bidang terpilih, paksa navigasi kembali ke halaman depan
        if (!activeCategory) {
            window.AppRouter.navigate("home");
            return;
        }

        // Sinkronkan view agar langsung membuka daftar materi untuk bidang aktif
        if (state.selectedField !== activeCategory) {
            state.selectedField = activeCategory;
            state.currentView = 'materi-list';
            state.selectedChapter = null;
        }
        
        // 1. TAMPILAN DAFTAR BAB MATERI
        if (state.currentView === 'materi-list') {
            document.body.classList.remove("hide-nav-override"); // Tampilkan kembali bottom nav
            var fieldData = materiData[state.selectedField];
            
            // Pengamanan jika data materi bidang terpilih belum didefinisikan
            if (!fieldData) {
                container.innerHTML = 
                    '<div class="belajar-sub-container" style="padding:16px; text-align:center;">' +
                        '<h3>Modul Belajar Segera Hadir</h3>' +
                        '<p style="color:var(--md-on-surface-variant, #475569);">Materi untuk bidang ini sedang disusun oleh tim kami.</p>' +
                    '</div>';
                return;
            }

            var chaptersHtml = '';
            fieldData.chapters.forEach(function (chapter) {
                chaptersHtml += 
                    '<div class="chapter-card" data-chapter-id="' + chapter.id + '">' +
                        '<h4>' + chapter.title + '</h4>' +
                    '</div>';
            });

            container.innerHTML = 
                '<div class="belajar-sub-container">' +
                    '<div class="belajar-title-header">' +
                        '<h2>' + fieldData.icon + ' ' + fieldData.title + '</h2>' +
                        '<p>Pilih Bab atau Pelajaran untuk mulai belajar.</p>' +
                    '</div>' +
                    '<div class="materi-list">' +
                        chaptersHtml +
                    '</div>' +
                '</div>';

            var chapters = container.querySelectorAll(".chapter-card");
            chapters.forEach(function (card) {
                card.addEventListener("click", function () {
                    state.selectedChapter = card.getAttribute("data-chapter-id");
                    state.currentView = 'materi-detail';
                    render(container);
                });
            });
        } 
        
        // 2. TAMPILAN DETAIL ISI BUKU TEKS
        else if (state.currentView === 'materi-detail') {
            document.body.classList.add("hide-nav-override"); // Sembunyikan bottom nav agar fokus membaca materi
            var fieldData = materiData[state.selectedField];
            if (!fieldData) return;

            var chapter = null;
            for (var i = 0; i < fieldData.chapters.length; i++) {
                if (fieldData.chapters[i].id === state.selectedChapter) {
                    chapter = fieldData.chapters[i];
                    break;
                }
            }
            if (!chapter) return;

            container.innerHTML = 
                '<div class="belajar-sub-container materi-detail-container">' +
                    '<div class="materi-card">' +
                        '<div class="materi-card-header">' +
                            '<span class="materi-tag">' + fieldData.title + '</span>' +
                            '<h2>' + chapter.title + '</h2>' +
                        '</div>' +
                        '<div class="materi-card-body">' +
                            (chapter.infografis ? renderInfografis(chapter.infografis) : chapter.content) +
                        '</div>' +
                    '</div>' +
                '</div>';

            // Menangkap dan mematikan propagasi sentuh agar tidak memicu gestur swipe global/induk
            var detailContainer = container.querySelector(".materi-detail-container");
            if (detailContainer) {
                var stopTouchPropagation = function (e) {
                    e.stopPropagation();
                };
                detailContainer.addEventListener("touchstart", stopTouchPropagation, { passive: true });
                detailContainer.addEventListener("touchmove", stopTouchPropagation, { passive: true });
                detailContainer.addEventListener("touchend", stopTouchPropagation, { passive: true });
            }

            var btnBackToChapters = document.getElementById("btn-back-to-chapters");
            if (btnBackToChapters) {
                btnBackToChapters.addEventListener("click", function () {
                    state.selectedChapter = null;
                    state.currentView = 'materi-list';
                    render(container);
                });
            }
        }
    }

    if (window.AppRouter) {
        window.AppRouter.registerView("belajar", render);
    }

    // Jembatan kecil untuk tombol Back di topbar (index.html) -- supaya saat
    // sedang membuka detail materi, tombol back topbar kembali ke Daftar Bab
    // dulu (bukan langsung ke Halaman Depan). Tidak mengubah logika/alur
    // internal di atas sama sekali, cuma "mengintip" state yang sudah ada.
    window.BelajarView = {
        isAtChapterDetail: function () {
            return state.currentView === "materi-detail";
        },
        goBackToChapterList: function () {
            state.selectedChapter = null;
            state.currentView = "materi-list";
            var container = document.getElementById("view-root");
            if (container) render(container);
        }
    };

    // Lifecycle cleanup: Pastikan bottom nav dipulihkan jika berpindah halaman di luar menu Belajar
    window.addEventListener("hashchange", function () {
        document.body.classList.remove("hide-nav-override");
    });
})();