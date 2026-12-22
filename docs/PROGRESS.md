# Progress rebuild v2

Baca file ini dulu di awal tiap sesi.

**Fase sekarang:** Fase 0 selesai, menunggu "lanjut" di GERBANG.
**Diperbarui:** 22 Desember 2026

## Ruang kerja

- Folder: `C:\dev\cyber-escape`, branch `rebuild/v2` (lokal, belum di-push).
- Dua folder lama di OneDrive tidak dipakai lagi dan tidak disentuh.
- `core.autocrlf` dimatikan khusus di clone ini supaya baseline tetap sama persis dengan live.

## Selesai

- [x] Baseline v1 dari live disimpan (`827b396`), hash cocok.
- [x] Fase 0: `docs/AUDIT.md`.

## Keputusan Fajar

| Tanggal | Keputusan |
|---|---|
| 22 Des 2026 | Dasar v2 diambil dari versi live, bukan GitHub `main` |
| 22 Des 2026 | Kerja di clone baru di luar OneDrive |

## Tertunda

- Nama fiktif pengganti brand asli (usulan di AUDIT bagian 6). Diputuskan paling lambat Fase 3.
- Yang belum dicek: AUDIT bagian 8.
- Jangan deploy dari `main`: halaman Team di live akan hilang.

## Langkah berikutnya

Fase 1: tulis `docs/DECISIONS.md` (pertahankan / refactor / bangun ulang / buang, plus 2–3 opsi). Mulai dengan skill `brainstorming`.
