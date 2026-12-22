# Rencana kerja Fase 4: vertical slice

Tujuan: engine baru dan kasus OTP Call bisa dimainkan dari awal sampai rapor, dengan kualitas final. Dasarnya [GAME_DESIGN.md](GAME_DESIGN.md) dan [naskah OTP](naskah/otp-call.md).

## Aturan yang berlaku

- v2 dibangun di folder `v2/`. File v1 di folder utama tidak diubah.
- Tes ditulis dulu dan harus gagal dulu, baru kodenya.
- Semua teks ada dalam bahasa Indonesia dan Inggris.
- Tidak ada emoji hiasan, gradien tambahan, atau tautan sungguhan di dalam kasus.
- Game tetap jalan kalau penyimpanan browser diblokir.

## Susunan file

| Folder | Isi |
|---|---|
| `v2/src/engine/` | Aturan main tanpa tampilan: langkah permainan, skor, pemeriksa kasus |
| `v2/src/cases/` | Naskah kasus sebagai data. Ini sumber utamanya, dan dokumen naskah dibuat dari sini |
| `v2/src/store/` | Penyimpanan dan pemindahan progress v1 |
| `v2/src/phone/` | HP virtual dan semua layarnya |
| `v2/src/shell/` | Beranda, Setelan, Rapor, Tim, Tentang |
| `v2/tests/` | Tes aturan main |
| `v2/e2e/` | Tes di browser sungguhan |

## Langkah

1. **Engine dan skor.** `start`, `step`, `replay`, `score`, `rankFor`. `step` mengembalikan `null` untuk aksi yang tidak sah, jadi klik ganda tidak merusak permainan.
2. **Pemeriksa kasus.** `audit` menjelajahi semua cabang dan gagal kalau ada aturan di GAME_DESIGN bagian 7 yang dilanggar.
3. **Penyimpanan.** Kunci `cyberEscape_v2`. Yang disimpan daftar aksi, bukan keadaan jadi.
4. **HP virtual.** Pesan, SMS, telepon, profil, app bank, kontak, Catatan, akibat, tanya Rani, rapor.
5. **Rumahnya.** Beranda satu klik, Setelan, Tim dipindah utuh, Tentang diperbaiki, musik dan suara.
6. **Tes di browser.** Kelima ending dalam dua bahasa, layar HP dan desktop, keyboard, waktu habis, lanjut setelah ditutup, penyimpanan diblokir.
7. **Review kode**, lalu preview.

## Yang paling mungkin mengganggu pemain

Lima hal ini tidak disebut jelas di desain, jadi masing-masing diberi tes:

1. Klik ganda pada balasan tidak boleh melewati satu titik cerita.
2. Tab ditutup di tengah telepon, lalu dibuka lagi: lanjut dari titik yang sama.
3. Bahasa diganti di tengah percakapan: seluruh chat ikut berganti.
4. Pemain meninggalkan chat saat hitungan mundur berjalan: waktunya tetap jalan dan terlihat, tapi berhenti kalau tab disembunyikan.
5. HP kecil dengan huruf diperbesar: balasan tetap bisa dibaca dan diketuk.

## Belum termasuk

Kasus lain, bab, petunjuk antar kasus, kasus akhir, dan mode offline. App yang belum ada gunanya di kasus ini tidak ditampilkan.
