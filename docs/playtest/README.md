# Fase 5: playtest Panggilan OTP

**Status:** ditunda. Fajar memilih lanjut ke Fase 6 dulu pada 22 Desember 2026. Lembarnya siap, hasilnya belum ada. Tidak ada reaksi pemain di dokumen ini sampai Fajar mengirimnya.

- [lembar-playtest.pdf](lembar-playtest.pdf): halaman 1 panduan pengamat, halaman 2 lembar per pemain.
- Kalau isinya diubah: edit `lembar.html`, lalu `python docs/playtest/cetak.py`.

## Menjalankan gamenya

Dari folder `v2/`: `npm run playtest`. Buka `http://localhost:4174` di laptop itu. Tekan Ctrl+C kalau selesai.

Untuk main dari HP, HP dan laptop harus memakai Wi-Fi yang sama. Buka alamat "Network" yang di sebelahnya tertulis "Wi-Fi". Kalau tidak terbuka, biasanya jaringan kampus memang memblokir sambungan antarperangkat. Pakai laptop saja, atau nyalakan Mobile Hotspot di laptop.

Selama perintah itu jalan, siapa pun di Wi-Fi yang sama bisa membuka alamatnya. Isinya hanya game, dan progress tersimpan di browser masing-masing pemain.

## Cara membaca hasil

Batasnya ditulis sebelum ada hasil, supaya kita tidak menyesuaikannya belakangan. Dengan 3 sampai 5 orang, playtest ini untuk menemukan masalah, bukan membuktikan persentase.

| Target | Dilihat dari | Tercapai kalau | Kalau tidak |
|---|---|---|---|
| Paham cara main tanpa dijelaskan | "Menekan Mulai", "Dibantu" | paling banyak 1 orang perlu dibantu | perbaiki layar tempat mereka macet |
| Sebagian sempat salah atau ragu | "Kode OTP", titik ragu, pertanyaan 2 | minimal 2 orang memberi kode atau jelas ragu | balasan jebakannya dibuat lebih wajar |
| Bisa menyebut 2 tanda dengan kata sendiri | pertanyaan 3 | paling banyak 1 orang menyebut kurang dari 2 | perbaiki rapor dan pertanyaan Rani |
| Mau lanjut tanpa disuruh | 15 detik setelah rapor, pertanyaan 6 | minimal separuh main lagi atau mencari pesan berikutnya | cek akhir kasus dan rapornya |

Target keempat belum bisa diuji penuh karena baru ada satu kasus. Jawaban "mau dikabari" hanya petunjuk kecil, sebab orang cenderung sopan. Sejak batch pertama Fase 6 sudah ada tiga pesan lagi setelah OTP, jadi target ini sekarang bisa diuji: lihat apakah pemain menekan "Pesan berikutnya" sendiri.

Yang juga dilihat:

- **Semua orang memberi kode dua kali:** tandanya terlalu tersembunyi, bukan jebakannya yang bagus.
- **Hitungan 45 detik:** ditambah kalau minimal 2 orang kehabisan waktu saat masih membaca.
- **Lama main:** kalau kebanyakan di bawah 1,5 menit dan minimal 2 orang merasa kependekan, percakapannya ditambah.
- **Aturan umum:** satu orang tersandung dicatat, dua orang tersandung di tempat yang sama diperbaiki. Galat langsung diperbaiki walau cuma sekali.

## Hasil

Belum ada.

## Revisi

Belum ada.
