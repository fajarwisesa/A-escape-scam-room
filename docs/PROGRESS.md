# Progress rebuild v2

Baca file ini dulu di awal tiap sesi.

**Fase sekarang:** Fase 2 selesai ditulis, menunggu persetujuan Fajar di GERBANG.
**Diperbarui:** 22 Desember 2026

## Ruang kerja

- Folder: `C:\dev\cyber-escape`, branch `rebuild/v2` (lokal, belum di-push).
- Dua folder lama di OneDrive tidak dipakai lagi dan tidak disentuh.
- `core.autocrlf` dimatikan khusus di clone ini supaya baseline tetap sama persis dengan live.

## Selesai

- [x] Baseline v1 dari live disimpan (`827b396`), hash cocok.
- [x] Fase 0: `docs/AUDIT.md`.
- [x] Fase 1: `docs/DECISIONS.md`, disetujui.
- [x] Fase 2: `docs/GAME_DESIGN.md` ditulis. Isinya masih **usulan**, belum disetujui.

## Keputusan Fajar

| Tanggal | Keputusan |
|---|---|
| 22 Des 2026 | Dasar v2 diambil dari versi live, bukan GitHub `main` |
| 22 Des 2026 | Kerja di clone baru di luar OneDrive |
| 22 Des 2026 | Opsi B: permainan baru, rumah lama, dengan semua perubahan di DECISIONS |

## Tertunda

- Nama fiktif: pakai daftar di GAME_DESIGN bagian 9, bukan usulan lama di AUDIT bagian 6. Belum dicek ke daftar OJK dan pangkalan data merek.
- Yang belum dicek: AUDIT bagian 8.
- Jangan deploy dari `main`: halaman Team di live akan hilang.
- Asumsi di DECISIONS (pemain, tenggat, siapa yang merawat) belum dikonfirmasi.
- Untuk preview di Fase 4: perlu tahu siapa pemilik project Vercel `edu-scam`.

## Langkah berikutnya

Kalau desain disetujui: Fase 3, tulis naskah OTP Call bercabang EN dan ID (minimal 3 ending, semua bukti, rapor). Belum ngoding.

Pemeriksa kasus versi percobaan ada di scratchpad sesi, bukan di repo. Aturannya tertulis di GAME_DESIGN bagian 7 dan dibuat ulang di Fase 4.
