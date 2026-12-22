# Progress rebuild v2

Baca file ini dulu di awal tiap sesi.

**Fase sekarang:** Fase 5, menunggu hasil playtest dari Fajar. Lembarnya siap di [docs/playtest](playtest/README.md). Preview baru ada di komputer Fajar, belum online.
**Diperbarui:** 22 Desember 2026

## Ruang kerja

- Folder: `C:\dev\cyber-escape`, branch `rebuild/v2` (lokal, belum di-push).
- Dua folder lama di OneDrive tidak dipakai lagi dan tidak disentuh.
- `core.autocrlf` dimatikan khusus di clone ini supaya baseline tetap sama persis dengan live.

## Selesai

- [x] Baseline v1 dari live disimpan (`827b396`), hash cocok.
- [x] Fase 0: `docs/AUDIT.md`.
- [x] Fase 1: `docs/DECISIONS.md`, disetujui.
- [x] Fase 2: `docs/GAME_DESIGN.md`, disetujui.
- [x] Fase 3: `docs/naskah/otp-call.md`, disetujui.
- [x] Fase 4: engine baru dan OTP Call di `v2/`, disetujui. File v1 di folder utama tidak disentuh.
- [ ] Fase 5: lembar playtest sudah jadi. Hasil dan revisi belum ada.

## Cara menjalankan v2

Dari folder `v2/`:

| Perintah | Gunanya |
|---|---|
| `npm install` | sekali saja di awal |
| `npm run dev` | menjalankan game sambil mengedit |
| `npm run build` lalu `npm run preview` | versi jadi, untuk dites |
| `npm run playtest` | membuat versi jadi dan membukanya di port 4174, juga untuk HP di Wi-Fi yang sama |
| `npm test` | tes engine, skor, pemeriksa naskah, simpanan, dan data tim |
| `python e2e/flows.py [skenario]` | tes di browser, butuh preview di port 4174 |
| `python e2e/layout.py` | tes tata letak di 8 ukuran layar |
| `npm run naskah` | membuat ulang `docs/naskah/otp-call.md` dari data kasus |

Menambah kasus: buat satu file di `v2/src/cases/`, daftarkan di `index.ts`, lalu `npm test`. Pemeriksanya memainkan semua cabang.

## Keputusan Fajar

| Tanggal | Keputusan |
|---|---|
| 22 Des 2026 | Dasar v2 diambil dari versi live, bukan GitHub `main` |
| 22 Des 2026 | Kerja di clone baru di luar OneDrive |
| 22 Des 2026 | Opsi B: permainan baru, rumah lama, dengan semua perubahan di DECISIONS |
| 22 Des 2026 | Desain di GAME_DESIGN |
| 22 Des 2026 | Naskah OTP Call, termasuk menyebut Kontak OJK 157 |
| 22 Des 2026 | Hasil Fase 4, termasuk perubahan Catatan dan satu balasan baru Rani |

## Tertunda

- Nama fiktif: pakai daftar di GAME_DESIGN bagian 9, bukan usulan lama di AUDIT bagian 6. Belum dicek ke daftar OJK dan pangkalan data merek.
- Yang belum dicek: AUDIT bagian 8.
- Vite menolak dua server preview untuk project yang sama. Hentikan yang lama sebelum `npm run playtest`.
- Jangan deploy dari `main`: halaman Team di live akan hilang.
- Asumsi di DECISIONS (pemain, tenggat, siapa yang merawat) belum dikonfirmasi.
- Preview online: Vercel CLI di komputer ini perlu `vercel login` dari Fajar. Jangan pernah pakai `--prod`. Hati-hati, deploy pertama di project baru bisa langsung dianggap production.
- Belum dites: HP sungguhan, Safari, Firefox, dan pembaca layar sungguhan. Semua tes browser memakai Chromium.
- Belum diketahui sampai playtest: apakah 45 detik terasa pas, dan apakah satu kasus terlalu singkat (perkiraan 1 sampai 2 menit).

## Langkah berikutnya

Tunggu hasil playtest dari Fajar, jangan mengarang reaksi pemain. Setelah ada: isi bagian Hasil di `docs/playtest/README.md`, bandingkan dengan batas yang sudah ditulis di sana, revisi, lalu berhenti di GERBANG.

Untuk Fase 6:

- Ending tanpa pertanyaan Rani (kasus selingan) belum punya jalan ke rapor dan nilainya belum dicatat. Kerjakan bersama kasus selingan pertama. Yang perlu diubah: `After.tsx` dan `act` di `store/play.ts`.
- Pesan naik rank dan ringkasan bab belum ada, karena satu kasus tidak bisa menaikkan rank.
- Layar intip tautan, email, dan web belum dibuat, karena OTP Call tidak memakainya.
