# Single Mini-Studio Faceless Smartphone Cinematography & Camera Movement Playbook (9:16)

All raw filming takes place inside **1 dedicated compact tabletop mini-studio** (such as a small desk with a matte textured mat, minimalist framed print at back-center, small green plants flanking the corners, and soft front/overhead lighting) — **100% faceless** (hands-only, POV, tabletop, macro).

Instead of moving across 3 separate rooms, we achieve **high viewer retention** and **Shopee anti-duplicate protection** inside **one fixed mini-studio** by rotating **4 Camera Height Zones**, **14 Distinct Camera Movements**, **foreground-background depth staging**, and **unique 0–3s hook actions**.

---

## 1. Mini-Studio Baseline & Smartphone Settings (Bahasa Indonesia Guidance)

### A. Mini-Studio Tabletop Setup (1 Area Tetap)
- **Alas Meja Matte (Anti-Pantul):** Gunakan alas bertekstur matte (abu-abu gelap/batu/kain/felt atau *reversible desk mat* 2 sisi) agar produk menonjol dan **wajah/HP tidak memantul**.
- **Dekorasi Latar Minimalis:** 1 bingkai/print kecil di tengah belakang + 1–2 tanaman hijau mini di sudut kiri/kanan belakang (bukan cuma pemanis, tapi juga berguna sebagai **foreground parallax**!).
- **Pencahayaan:** 1 lampu lembut (softbox/ring light/lampu meja + diffuser) dari depan-atas sudut ~45°, plus selembar kertas putih/styrofoam di sisi seberang sebagai reflektor agar bayangan lembut. Hindari cahaya terang dari belakang produk (backlight).
- **Alat Bantu Opsional (Murah tapi Bikin Hasil Seperti Iklan Pro):**
  - Mini tripod + *overhead boom arm* (wajib nyaman untuk `90° Top-Down` dan `Before-After Locked`).
  - *Lazy susan* / tatakan putar mini (untuk `360° Orbit Spin` super mulus).

### B. Pengaturan Kamera HP Wajib
- **Rasio & Resolusi:** Vertikal **9:16** (`1080×1920` atau `4K`).
- **FPS:** **`30fps`** untuk aksi normal/narasi; **`60fps`** untuk gerakan cepat, *whip-pan*, *drop-cut*, *parallax*, dan *slow-motion* halus (tes semprot, tetesan air, putaran).
- **Lensa:** Pakai lensa utama **`1x`** untuk sebagian besar shot, dan **`2x` (optical zoom)** untuk detail/macro tekstur. **Hindari `0.5x` ultra-wide** dari jarak dekat karena bikin produk melengkung/distorsi.
- **Grid & AE/AF Lock:** Nyalakan **Grid 3×3**. Tap & tahan di produk sampai muncul **AE/AF Lock**, lalu turunkan brightness/exposure sedikit (`-0.3` s/d `-0.7`) supaya warna lebih pekat, tidak overexposed, dan terkesan sinematik.
- **Aturan Framing Aman Shopee Video (Anti-Ketutup UI):**
  - Jaga produk & aksi tangan utama tetap di **area 50% tengah layar** (di antara garis horizontal grid atas & bawah).
  - **JANGAN** taruh aksi penting atau teks di area bawah (`y > 1180px`) karena akan langsung tertutup nama akun, caption, dan kartu produk Shopee!
- **Buffer Rekam:** Diam/tahan **1.5–2 detik sebelum** dan **1.5–2 detik sesudah** setiap gerakan agar potongan editing rapi tanpa terpotong mendadak.

---

## 2. 4 Camera Height Zones (Menggantikan 3 Ruangan — Semua di 1 Mini-Studio!)

Untuk batch 6–10 video di **1 mini-studio yang sama**, kelompokkan urutan syuting berdasarkan **4 Zona Ketinggian Kamera** (urutkan `Zone 1 -> Zone 2 -> Zone 3 -> Zone 4` di `shot-list.md` agar kreator syuting cepat dalam 1 sesi ~25 menit tanpa bolak-balik atur tripod):

| Zone ID | Nama Zona | Sudut & Latar yang Terlihat | Efek Anti-Duplikat |
| --- | --- | --- | --- |
| **`zone-1-eye-level`** | **Eye-Level / Low Tabletop** | HP rendah sejajar permukaan meja (tinggi 5–12 cm). Terlihat produk utuh + frame/tanaman ngeblur di belakang. | Nuansa iklan komersial sinematik, siluet produk tampak tinggi & premium. |
| **`zone-2-pov-45`** | **45° POV Tabletop** | Sudut 45° dari atas menghadap meja (seperti mata pembeli). Cocok untuk box di belakang + tangan memegang produk di depan. | Nuansa review UGC paling natural & dipercaya pembeli Shopee. |
| **`zone-3-top-down`** | **90° Top-Down Flat-Lay** | HP tegak lurus menghadap ke bawah sejajar meja. **Hanya tekstur alas meja yang terlihat** (frame & dinding hilang total!). | Secara visual 100% berbeda dari Zone 1 & 2 — sangat kuat melawan deteksi duplikat Shopee! |
| **`zone-4-macro-2x`** | **Tight Macro `2x` Detail** | Zoom `2x` fokus rapat pada bahan, jahitan, nozzle, tombol, atau tekstur isi produk (latar belakang full bokeh). | Memperlihatkan bukti kualitas nyata & merusak kesamaan frame antar video. |

> **Bonus Micro-Staging 5 Detik (Opsional di Meja yang Sama):** Untuk batch 8–10 video, cukup lakukan variasi mikro 5 detik antar grup klip: (a) tampilkan vs singkirkan box kemasan di belakang, (b) geser tanaman hijau sedikit lebih dekat/jauh, atau (c) balik alas meja (*desk mat* 2 sisi, misal abu-abu gelap vs krem/putih) bila tersedia.

---

## 3. 14 Gaya Pergerakan Kamera & Teknik Rekam Menarik (Library `cameraMove`)

Setiap klip di `campaign.json` dan `shot-list.md` **WAJIB** menentukan `cameraMove` spesifik dari library berikut beserta langkah gerakan tangan yang jelas dalam Bahasa Indonesia:

### A. Gerakan Kamera Sinematik (Handheld Halus / Mini Slider)

1. **`push-in-glide` — Slow Push-In (Maju Halus Mendekat)**
   - *Cara rekam:* Pegang HP dengan dua tangan rapat ke siku (atau taruh HP di atas kain/buku licin di meja), dorong perlahan maju lurus ke arah produk selama 3–4 detik (`60fps`).
   - *Cocok untuk:* Opening hero, menyorot logo/desain utama, membangun rasa penasaran.

2. **`pull-out-reveal` — Pull-Out Reveal (Mundur Membuka Studio)**
   - *Cara rekam:* Mulai dari jarak sangat dekat (produk memenuhi layar), lalu tarik HP mundur perlahan 3–4 detik hingga menampilkan produk utuh beserta box & meja studio.
   - *Cocok untuk:* Reveal produk utuh, penutup/CTA elegan.

3. **`plant-parallax-pan` — Foreground Parallax (Geser Lewat Daun Tanaman)**
   - *Cara rekam:* Posisikan lensa HP persis di belakang ujung daun tanaman hijau di sudut kiri/kanan mini-studio (daun tampak blur di depan lensa), lalu geser HP menyamping lurus (kiri → kanan) sehingga daun tersibak dan menampilkan produk tajam di tengah!
   - *Cocok untuk:* **Hook 0–3 detik paling estetik** (langsung menciptakan efek kedalaman 3D seperti kamera mahal!).

4. **`low-angle-tilt-up` — Low-Angle Tilt-Up (Dongak Bawah ke Atas)**
   - *Cara rekam:* Letakkan bagian bawah HP hampir menyentuh alas meja (`zone-1-eye-level`), mulai mengarah ke alas/dasar produk, lalu angkat/dongakkan sudut HP pelan ke atas hingga puncak produk terlihat.
   - *Cocok untuk:* Botol parfum, tumbler, tas, sepatu, kipas — membuat produk tampak gagah & mewah.

5. **`orbit-arc-spin` — Semi-Orbit / 360° Turntable Spin**
   - *Cara rekam:* Opsi 1 (handheld): gerakkan HP melengkung 90°–180° mengelilingi produk sambil menjaga produk tetap di tengah grid. Opsi 2 (tripod): kunci HP di tripod dan putar produk pelan di atas *lazy susan*/tatakan putar di `60fps`.
   - *Cocok untuk:* Memperlihatkan seluruh sisi produk (depan, samping, belakang) dalam satu gerak mulus.

6. **`top-down-flatlay` — 90° Overhead Flat-Lay Dynamic**
   - *Cara rekam:* Pasang HP menghadap tegak lurus 90° ke bawah (`zone-3-top-down`). Masuk satu/dua tangan dari bawah/samping frame untuk menyusun produk, membuka isi paket, atau menjatuhkan item satu per satu mengikuti tempo.
   - *Cocok untuk:* Unboxing, membandingkan isi paket, menunjukkan varian warna.

### B. Teknik Kedalaman & Fokus (Depth & Focus)

7. **`foreground-depth-showcase` — Box di Belakang + Produk di Tangan Depan**
   - *Cara rekam:* Taruh kemasan/box produk rapi di tengah-atas meja studio, lalu tangan kanan/kiri masuk dari bawah memegang produk aslinya lebih dekat ke lensa (`zone-2-pov-45`), putar perlahan kiri-kanan agar cahaya memantul di permukaannya.
   - *Cocok untuk:* Review jujur, highlight kemasan + isi sekaligus (sangat kuat untuk parfum, skincare, gadget, aksesoris).

8. **`rack-focus-shift` — Tap Rack-Focus (Pindah Fokus Depan ↔ Belakang)**
   - *Cara rekam:* Gunakan komposisi `foreground-depth-showcase` (box di belakang, produk di tangan depan). Rekam tanpa AE/AF lock dulu: mulai dengan tap fokus pada box di belakang (produk depan ngeblur), tunggu 1.5 detik, lalu tap fokus pada produk di tangan depan sehingga fokus berpindah sinematik!
   - *Cocok untuk:* Hook estetik & transisi cerita *"dari kemasan sampai isinya"*.

9. **`macro-texture-glide` — Macro Detail Glide (`2x` Optical Zoom)**
   - *Cara rekam:* Aktifkan zoom `2x`, jaga jarak 15–20 cm agar fokus tetap tajam, lalu geser HP perlahan menyusuri tekstur penting (jahitan, pola sol, bahan matte, emboss logo, nozzle semprot, layar LED).
   - *Cocok untuk:* Membuktikan kualitas material ("harga segini tapi bahannya rapi banget").

### C. Transisi In-Camera (Scroll-Stopper 0–3 Detik & Potongan Dinamis)

10. **`hand-cover-wipe` — Lens Cover / Tutup-Buka Lensa**
    - *Cara rekam:* Klip A: gerakkan telapak tangan atau bodi produk mendekat hingga menutup penuh lensa kamera (layar penuh/gelap sejenak). Klip B: mulai dari lensa tertutup lalu tarik menjauh membuka tampilan baru (misal produk sudah terbuka/menyala/terpasang!).
    - *Cocok untuk:* Before–After instan, unboxing cepat, perubahan tampilan tanpa efek norak.

11. **`whip-pan-cut` — Whip-Pan Cepat (Ayunan Kiri ↔ Kanan)**
    - *Cara rekam:* Rekam produk 2 detik, lalu ayunkan HP cepat ke kanan (motion blur sejenak). Pada klip berikutnya (sudut/varian lain), mulai dengan ayunan cepat dari kiri berhenti tegas di tengah produk. Disambung di editing jadi transisi energi tinggi!
    - *Cocok untuk:* Video energik, pamer beberapa varian warna atau 3 fitur cepat.

12. **`table-drop-match` — Drop-on-Table Match Cut**
    - *Cara rekam:* Letakkan/jatuhkan produk (atau box) dengan tegas ke atas alas meja (`60fps`). Di klip kedua, ganti angle (`zone-1-eye-level` atau `zone-4-macro-2x`) dan rekam momen tepat saat produk menyentuh meja/tutup terbuka — dipotong persis di titik benturan!
    - *Cocok untuk:* Hook 0–2 detik yang langsung menghentikan scroll + efek ASMR *duk/klik*.

13. **`snap-transform-cut` — Snap / Jentik Jari Transform (Tripod Terkunci)**
    - *Cara rekam:* Kunci HP di tripod (`zone-2-pov-45` atau `zone-3-top-down`) — **posisi HP tidak boleh bergeser 1 mm pun!** Rekam Take 1: kondisi sebelum (paket tertutup / kabel kusut / barang lama), lalu tangan masuk dan jentikkan jari/tepuk di atas meja. Tanpa menggeser HP, ganti ke produk baru/rapi, rekam Take 2 mengulang gerakan tangan tepat setelah jentikan!
    - *Cocok untuk:* Before–After ajaib, *problem-solution*, transformasi meja/setup.

### D. Hands-On POV & ASMR

14. **`pov-unboxing-asmr` — POV Unboxing & Tactile Demo**
    - *Cara rekam:* Sudut `zone-2-pov-45` tepat di depan dada (tanpa wajah). Rekam aksi nyata tangan: sobek segel, buka tutup *klik*, semprot parfum, pencet tombol, tarik resleting, tes tahan air — dekatkan mikrofon HP agar suara asli (ASMR) terekam renyah!
    - *Cocok untuk:* Demo bukti nyata, ASMR B-roll, unboxing jujur.

---

## 4. Strict Anti-Duplicate Rules for Single Mini-Studio Batches

1. **Unique 0–3s Hook (`role: "hook"`, `maxUses: 1`):** Setiap video WAJIB dibuka dengan klip hook khusus yang **tidak dipakai ulang** di video lain, menggunakan **kombinasi `cameraMove` + `cameraZone` berbeda** (misal V1 buka dengan `plant-parallax-pan`, V2 `table-drop-match`, V3 `hand-cover-wipe`, V4 `top-down-flatlay`, V5 `foreground-depth-showcase`, dst.).
2. **Keragaman Gerakan Kamera (`>= 5` `cameraMove` & `>= 3` `cameraZone`):** Untuk batch 6–10 video di 1 mini-studio, rencanakan minimal **5 jenis `cameraMove` berbeda** dan **3–4 `cameraZone` berbeda** agar feed terlihat kaya variasi sinematik meski direkam di 1 meja yang sama.
3. **Batas Pemakaian Klip Demo/B-Roll (`maxUses: 2` max, ideal `1`):** Rekam 2 variasi sudut untuk aksi pembuktian utama (misal 1 dari `zone-2-pov-45`, 1 lagi dari `zone-4-macro-2x`). Jika 1 klip demo dipakai di 2 video, wajib memakai `trimStartSec`–`trimEndSec` yang **tidak tumpang tindih** serta layout & BGM berbeda.
