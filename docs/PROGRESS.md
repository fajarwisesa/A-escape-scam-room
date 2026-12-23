# Progress rebuild v2

Baca file ini dulu di awal tiap sesi.

**Fase sekarang:** Fase 7, GERBANG rilis. QA selesai, laporannya di [docs/RILIS.md](RILIS.md). Menunggu keputusan Fajar. Branch sudah di-push ke GitHub sebagai cadangan, belum online.
**Diperbarui:** 23 Desember 2026

## Ruang kerja

- Folder: `C:\dev\cyber-escape`, branch `rebuild/v2`, cadangannya di GitHub dengan nama yang sama. Repo-nya publik.
- Dua folder lama di OneDrive tidak dipakai lagi dan tidak disentuh.
- `core.autocrlf` dimatikan khusus di clone ini supaya baseline tetap sama persis dengan live.

## Selesai

- [x] Baseline v1 dari live disimpan (`827b396`), hash cocok.
- [x] Fase 0: `docs/AUDIT.md`.
- [x] Fase 1: `docs/DECISIONS.md`, disetujui.
- [x] Fase 2: `docs/GAME_DESIGN.md`, disetujui.
- [x] Fase 3: `docs/naskah/otp-call.md`, disetujui.
- [x] Fase 4: engine baru dan OTP Call di `v2/`, disetujui. File v1 di folder utama tidak disentuh.
- [ ] Fase 5: **ditunda, bukan lulus.** Lembar playtest sudah jadi, hasil dan revisi belum ada.
- [x] Fase 6 batch 1: `resi`, `diamond`, `satpam`, disetujui.
- [x] Fase 6 batch 2: `verifikasi`, `login` (sah), `beku`, disetujui.
- [x] Fase 6 batch 3: `premium`, selingan `patungan` (sah), `kerja`, disetujui.
- [x] Fase 6 batch 4: `ai`, selingan `ibu` (sah), `lemot` (pemulihan), disetujui.
- [x] Fase 6 kasus akhir: `telepon-ibu`, jejak antar kasus, dan penutup permainan, disetujui.
- [x] Fase 7 QA: "Buka semua kasus", progress v1 membuka bab, mode offline, HP lama, dan semua pemeriksaan. Rilisnya belum.

## Cara menjalankan v2

Dari folder `v2/`:

| Perintah | Gunanya |
|---|---|
| `npm install` | sekali saja di awal |
| `npm run dev` | menjalankan game sambil mengedit |
| `npm run build` lalu `npm run preview` | versi jadi, untuk dites |
| `npm run playtest` | membuat versi jadi dan membukanya di port 4174, juga untuk HP di Wi-Fi yang sama |
| `npm test` | tes engine, skor, pemeriksa naskah, simpanan, dan data tim |
| `python e2e/serve.py <folder build>` | menyajikan build di port 4181 untuk tes, terpisah dari playtest |
| `npm run test:layar` | semua tes di browser: tiap tombol di naskah, alur, keyboard, axe, dan 8 ukuran layar. Beberapa menit, tergantung kesibukan komputer. `python e2e/semua.py 4` memakai 4 proses saja. `CE_BROWSER=firefox` atau `CE_BROWSER=webkit` di depannya memakai mesin Firefox atau Safari, jauh lebih lama dari Chromium |
| `python e2e/cover.py <kasus> <id\|en>` | satu kasus saja, menekan semua tombolnya |
| `npm run naskah` | membuat ulang semua `docs/naskah/*.md` dari data kasus |

Menambah kasus: buat satu file di `v2/src/cases/`, daftarkan di `index.ts`, isi pengantarnya di `v2/scripts/cerita.ts`, lalu `npm test`. Pemeriksanya memainkan semua cabang.

Untuk tes, build ke folder lain (`npx vite build --outDir <folder>`), supaya `v2/dist` yang sedang dipakai playtest tidak tertimpa.

## Keputusan Fajar

| Tanggal | Keputusan |
|---|---|
| 22 Des 2026 | Dasar v2 diambil dari versi live, bukan GitHub `main` |
| 22 Des 2026 | Kerja di clone baru di luar OneDrive |
| 22 Des 2026 | Opsi B: permainan baru, rumah lama, dengan semua perubahan di DECISIONS |
| 22 Des 2026 | Desain di GAME_DESIGN |
| 22 Des 2026 | Naskah OTP Call, termasuk menyebut Kontak OJK 157 |
| 22 Des 2026 | Hasil Fase 4, termasuk perubahan Catatan dan satu balasan baru Rani |
| 22 Des 2026 | Lanjut ke Fase 6 tanpa menunggu hasil playtest |
| 22 Des 2026 | Hasil Fase 6 batch 1 |
| 23 Des 2026 | Hasil Fase 6 batch 2 |
| 23 Des 2026 | Hasil Fase 6 batch 3 |
| 23 Des 2026 | Hasil Fase 6 batch 4, termasuk urutan baru Bab 3 |
| 23 Des 2026 | Hasil Fase 6 kasus akhir. Lanjut ke Fase 7 tanpa deploy |
| 23 Des 2026 | Push branch `rebuild/v2` sebagai cadangan, tanpa menyentuh `main` dan tanpa deploy |
| 23 Des 2026 | Siapkan preview Vercel. Rilis ke situs live tetap menunggu persetujuan |
| 23 Des 2026 | Betulkan jam di layar akhir, lalu perbarui preview |

## Tertunda

- Nama fiktif: pakai daftar di GAME_DESIGN bagian 9, bukan usulan lama di AUDIT bagian 6. Sudah dicek ke daftar pindar berizin (Desember 2026) dan daftar bank umum, tidak ada yang sama. Pangkalan data merek belum.
- Yang belum dicek: AUDIT bagian 8.
- Vite menolak dua server preview untuk project yang sama. Hentikan yang lama sebelum `npm run playtest`.
- Jangan deploy dari `main`: halaman Team di live akan hilang.
- Asumsi di DECISIONS (pemain, tenggat, siapa yang merawat) belum dikonfirmasi.
- Preview online: Vercel CLI di komputer ini perlu `vercel login` dari Fajar. Jangan pernah pakai `--prod`. Hati-hati, deploy pertama di project baru bisa langsung dianggap production.
- Belum dites: HP sungguhan, suara di iPhone, dan pembaca layar sungguhan. Tes browser sudah memakai Chromium, WebKit, dan Firefox.
- Belum diketahui sampai playtest: apakah 45 detik terasa pas, dan apakah satu kasus terlalu singkat (perkiraan 1 sampai 2 menit).

## Langkah berikutnya

1. Tunggu keputusan Fajar soal rilis. Langkahnya di `docs/RILIS.md` bagian 4. Deploy hanya setelah Fajar setuju.
2. Setelah rilis: centang daftar cek di RILIS, lalu catat hasilnya di sini.
3. Hasil playtest: isi bagian Hasil di `docs/playtest/README.md` begitu dikirim. Jangan mengarang reaksi pemain.

Catatan dari Fase 7:

- Vercel tersambung ke repo GitHub ini. `vercel.json` di folder utama hanya mengizinkan branch `rebuild/v2` membuat preview, branch lain tidak. Jangan dihapus tanpa izin Fajar. Belum pasti `edu-scam.vercel.app` ada di project itu atau di project lain.
- `sw.js` dibuat saat build oleh `v2/scripts/offline.ts` dari `v2/src/sw.js`. Versinya dari isi semua file. Halaman selalu diminta ke server dulu, simpanan dipakai kalau server tidak menjawab dalam 4 detik.
- Tanda `<meta name="cyber-escape" content="2">` di `v2/index.html` jangan dihapus. Kalau halaman dari server tidak membawanya, simpanan offline menganggap situsnya sudah di-rollback dan menghapus dirinya.
- Mode offline hanya jalan di HTTPS atau localhost. HP yang membuka `npm run playtest` lewat alamat IP tidak mendapatkannya.
- `tests/browser.test.ts` membuat build sungguhan dan menolak kode yang tidak dikenal iOS 15.4 dan Chrome 100. Kalau gagal, ubah kodenya, bukan tesnya.
- Firefox dan WebKit untuk tes diunduh lewat `python -m playwright install firefox webkit` (sekitar 197 MB). Firefox di Playwright tidak punya mode HP, jadi ukuran HP di sana hanya layarnya yang kecil. Foto tesnya di `v2/e2e/shots/firefox` dan `v2/e2e/shots/webkit`.
- Perangkat suara baru dibuka kalau suara atau musik menyala, karena membukanya bisa membekukan halaman sampai setengah detik. Di layar sentuh, suara baru diizinkan saat jari diangkat, jadi `audio.ts` mendengarkan `click` juga. Dijaga `flows.py suara`.
- Klik di WebKit kadang tertahan beberapa detik (Playwright menunggu tombol "stable"). Yang sudah dicek: posisi tombol tidak bergerak, layar tetap 51 sampai 55 gambar per detik saat sehat, pulih sendiri, dan halaman polos tidak mengalaminya dalam 2.324 klik. Penyebabnya belum ketemu. Kalau tes WebKit gagal dengan pesan itu, ulangi bagiannya saja.
- Jam HP di layar akhir (`phoneTime` di `src/phone/view.ts`) dibaca dari tulisan waktunya, misalnya "Besok paginya, 06.12". Kalau menambah ending yang lompat waktu, tulis jamnya di akhir kalimat dengan format `HH.MM`. Ada tes yang menjaganya.
- Jangan jalankan tes tiga mesin browser sekaligus di laptop ini: memorinya tinggal 0,4 GB. Bergiliran dengan 6 proses malah lebih cepat (Chromium 6 menit, Firefox 10, WebKit 24).
- WebKit untuk Windows tidak punya `AudioContext` sama sekali. Port 4182 sampai 4281 di laptop ini dipesan Windows, pakai 4180 kalau butuh server kedua.
- Jam di tes dimajukan lewat `clock.run_for` di `kit.py`, yang lebih dulu memberi halaman giliran. Tanpa itu, di WebKit hitungan mundurnya kadang belum terpasang saat jam dimajukan, lalu balasan berikutnya tidak muncul.
- Tes browser memblokir simpanan offline, kecuali `flows.py offline` yang punya server sendiri.
- Kalau setelan "Buka semua kasus" menyala, kasusnya dipilih di Rapor. Beranda dan rank tetap mengikuti giliran biasa.

Catatan dari kasus akhir:

- Jejak dicatat di `trails` pada tiap catatan kasus, dan dibekukan di permainan yang sedang berjalan saat kasus dimulai (`begin` di `v2/src/store/play.ts`). Simpanan lama tanpa `trails` tetap terbaca.
- `needs: { trail }` hanya boleh dipakai di Bab 4. Pemeriksa naskah menolak kasus yang nilai penuhnya mustahil tanpa jejak.
- Menelepon kontak langsung tersambung, tidak lagi tampil sebagai panggilan masuk. Orang lain yang menelepon balik waktu pemain masih di telepon ditandai `rings` di data kasus.
- Telepon ke Ibu yang tidak tersambung tidak dihitung mengecek, jadi `check` di `probes` sekarang boleh kosong.
- Tes browser memainkan kasus akhir dengan keempat jejak, supaya semua balasannya ikut ditekan. Tanpa jejak diuji di `flows.py akhir` dan `tests/final.test.ts`.

Catatan dari batch 4:

- Urutan Bab 3 diubah: selingan Ibu datang setelah Lirih (`after: 'ai'`). Alasannya di GAME_DESIGN bagian 3. Dream Job, Lirih, dan HP Lemot bisa dimainkan dalam urutan apa pun.
- Jam di HP sekarang ikut cerita lewat `clock` di data kasus: Lirih 23.08, Ibu 16.24, HP Lemot 20.51. Yang lain tetap 19.42.
- `offline` di satu titik berarti internet HP mati: tanda "Tanpa internet" muncul dan semua app resmi tidak bisa dibuka. `locked` di satu pengecekan berarti app resmi baru sampai layar masuk.
- Di `lemot` tidak ada penipu yang bicara, jadi rapornya memakai judul "Di sini kamu keliru" (`slipTitle` di `v2/src/phone/view.ts`).
- Pemberi pinjaman di ending rugi Lirih fiktif (TALANG RAYA). Namanya belum dicek ke daftar OJK.
- Tombol di layar masuk app bank (`locked`) langsung jalan. Tombol app lain selalu minta dipastikan, dan `v2/e2e/plan.ts` mengikuti aturan itu lewat `sure`.
- Nama "Sahabat Lirih" dipilih karena `sahabatlirih.id` dan `.com` belum terdaftar saat dicek 23 Desember 2026. `lirih.id` sudah milik orang lain, jadi jangan dipakai.
- Urutan "telepon bank dari HP lain" masuk akal, tapi tidak disebut persis begitu di sumber yang dibaca. Sumbernya menyebut matikan internet dulu.

Catatan dari batch 3:

- Grup yang isinya orang asing semua punya tombol "Keluar grup", bukan "Blokir". Artinya di cerita sama. Selama grup itu aktif, penipunya sendiri juga tetap bisa diblokir (`canBlock` di `v2/src/phone/view.ts`).
- Uang yang keluar di ending aman tidak dihitung hilang, dan untung kecil dari penipu tidak membuat angkanya minus (`merge` di `v2/src/engine/score.ts`).
- `patungan` bernilai penuh hanya kalau pemain bertanya ke Rani atau Bimo. Cerita dan struk dari Laras sendiri sengaja tidak cukup.
- Di `kerja`, uang Rp20.000 dari penipu sengaja dibuat sungguhan. Itu inti kasusnya.
- Kasus baru cukup didaftarkan di `v2/e2e/semua.py` supaya semua tombolnya ikut ditekan.
- Pemeriksa naskah sekarang menolak tombol blokir yang tidak pernah bisa ditekan. Ini ketahuan di dasbor `kerja`.
- Kalau tes browser gagal dengan `ERR_NETWORK_CHANGED`, jaringan komputernya yang berganti. Ulangi bagian itu saja.

Catatan dari batch 2:

- Email masuk ke daftar Pesan, bukan app sendiri. Semua email masa depan cukup memakai `kind: 'email'` di data kasus.
- Kasus boleh menunggu kasus lain lewat `after`. Bab 2 memakainya karena ceritanya menyambung.
- "Emailnya tidak minta password" sengaja dihitung **bukan** bukti, karena halaman di balik tombolnya masih bisa meminta.
- Di kasus `login`, mengecek satu tempat saja paling tinggi 90. Untuk 100 perlu dua bukti.
- `dompetrona.id` belum terdaftar saat dicek 22 Desember 2026. Di game ini alamat asli, jadi kalau nanti diambil orang, tautannya bisa disalahgunakan. Cek lagi sebelum rilis.
- Bug lama yang ketemu dan diperbaiki: klik pemain terbuang kalau datang tepat saat pengecekan tercatat atau Rani menyenggol. Sekarang klik cuma ditolak kalau ceritanya memang sudah bergerak (`v2/src/store/play.ts`).
- Tiap app resmi sekarang menampilkan alamat situs resminya, supaya alamat di pesan bisa dibandingkan.
- Badge "Cepat Sadar" tidak lagi diberikan di pesan sah, karena keliru menuduh bukan berarti terpancing.

Catatan dari batch 1:

- Lama main Bab 1 belum diukur dengan orang sungguhan.
- Hitungan mundur 60 detik di kasus resi mengikuti ucapan penipunya ("1 mnt lg"). Pas atau tidaknya menunggu playtest.
- Domain penipu `com-hadiah.site` tidak punya DNS saat dicek 22 Desember 2026. Itu belum membuktikan belum terdaftar. Cek lagi sebelum rilis.
