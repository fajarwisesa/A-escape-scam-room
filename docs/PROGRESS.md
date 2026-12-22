# Progress rebuild v2

Baca file ini dulu di awal tiap sesi.

**Fase sekarang:** Fase 1 selesai ditulis, menunggu persetujuan Fajar di GERBANG.
**Diperbarui:** 22 Desember 2026

## Ruang kerja

- Folder: `C:\dev\cyber-escape`, branch `rebuild/v2` (lokal, belum di-push).
- Dua folder lama di OneDrive tidak dipakai lagi dan tidak disentuh.
- `core.autocrlf` dimatikan khusus di clone ini supaya baseline tetap sama persis dengan live.

## Selesai

- [x] Baseline v1 dari live disimpan (`827b396`), hash cocok.
- [x] Fase 0: `docs/AUDIT.md`.
- [x] Fase 1: `docs/DECISIONS.md` ditulis. Isinya masih **usulan**, belum disetujui.

## Keputusan Fajar

| Tanggal | Keputusan |
|---|---|
| 22 Des 2026 | Dasar v2 diambil dari versi live, bukan GitHub `main` |
| 22 Des 2026 | Kerja di clone baru di luar OneDrive |

## Tertunda

- Nama fiktif pengganti brand asli (usulan di AUDIT bagian 6). Diputuskan paling lambat Fase 3.
- Yang belum dicek: AUDIT bagian 8.
- Jangan deploy dari `main`: halaman Team di live akan hilang.
- Asumsi di DECISIONS (pemain, tenggat, siapa yang merawat) belum dikonfirmasi.
- Untuk preview di Fase 4: perlu tahu siapa pemilik project Vercel `edu-scam`.

## Langkah berikutnya

Kalau opsi disetujui: catat keputusannya di tabel di atas, lalu Fase 2, tulis `docs/GAME_DESIGN.md` (flow, wireframe teks, schema kasus, rumus skor, daftar yang tidak dibuat).
