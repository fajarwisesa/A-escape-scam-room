# Audit Fase 0: Cyber Escape (Perangkap Digital)

Tanggal: 22 Desember 2026. Objek: build live `edu-scam.vercel.app`, disalin apa adanya ke commit `827b396`.
Nomor baris merujuk ke `script.js` di commit itu, kecuali ditulis lain. Tidak ada kode yang diubah.

## Kesimpulan

1. **Mesinnya stabil.** 80 jalur (10 kasus × 4 pilihan × 2 bahasa) selesai sesuai data, tanpa error. Yang lemah adalah desain permainannya.
2. **Game bisa ditamatkan tanpa berpikir.** Ambil 1 bukti, selalu pilih jawaban nomor 2: semua 11 badge didapat, dan rank tertinggi tercapai di kasus ke-7.
3. **Pemain tidak punya alasan untuk ragu.** Kartu kasus, label, dan tip bukti sudah membocorkan jawabannya sebelum keputusan dibuat.
4. **Pengguna keyboard dan pembaca layar tidak bisa memainkan satu kasus pun.**

## 1. Source dan versi

| Lokasi | Isi | Catatan |
|---|---|---|
| `edu-scam.vercel.app` | `index.html`, `style.css`, `script.js` | Terbaru. Tadinya tidak ada di git |
| GitHub `main` (21 Juli) | satu `index.html` 8,4 MB | Tanpa halaman Team dan musik |
| Folder OneDrive (2 buah) | modular, 2 Juli | Usang, tidak disentuh |
| `a-escape-scam-room-mu.vercel.app` | homepage di GitHub | Redirect ke `escape-scam-room.app`, yang domainnya tidak ditemukan |

Repo juga sudah pindah alamat ke `fajarwisesa/A-escape-scam-room`.
**Risiko:** deploy dari `main` sekarang akan menghapus halaman Team dari live.

## 2. Peta sistem

- **Stack:** HTML, CSS, dan JavaScript biasa. Tanpa framework, build, `package.json`, atau tes. Jadi tidak ada build atau tes yang bisa dijalankan.
- **Isi `script.js`:** state dan rank (1–103), teks UI (106–247), data kasus (249–735), UI (737–1108), alur main (1111–1446), init (1460), hook debug (1499), musik (1520+).
- **Alur:** notifikasi → pratinjau → investigasi → keputusan → konsekuensi → pelajaran → hasil. Sama persis di 10 kasus.
- **Data kasus:** sudah terpisah dari tampilan dan dwibahasa. Bagian ini layak dipakai lagi. Belum mendukung percakapan bercabang.
- **Bahasa:** 130 kunci EN dan 130 kunci ID, tidak ada yang bolong. Default-nya Inggris.
- **Jaringan:** tidak ada pelacakan atau pengiriman data. Satu-satunya pihak luar adalah Google Fonts.
- **Ukuran:** sekitar 5,6 MB terkirim saat dibuka. Penyebab utamanya video latar 6,7 MB (sebelum kompresi) yang ditanam di HTML. Kode tanpa musik hanya 127 KB.

### Skor

`100 × akurasi bukti × pengali + bonus cepat (0–20) − 10 × salah ketuk`

Pengali: terbaik 1, cukup aman 0,75, fatal −1. Maksimum **120 per kasus, 1.200 total**. Skor terbaik yang disimpan.

### Penyimpanan

Kunci `cyberEscape_v1` di `localStorage`, isinya `settings`, `achievements`, `cases`. Kode Juli memakai **kunci yang sama dengan format berbeda** (`completedCases`, `achievements` berupa array). Save format itu dibuka tanpa crash, tapi progress-nya terbaca 0. v2 perlu kunci baru dan migrasi yang mengenali kedua format.

## 3. Daftar masalahmu

| # | Masalah | Status | Bukti |
|---|---|---|---|
| 1 | Timer 0, jawaban tetap diterima | **Terbukti di 10 kasus** | Menang, skor 100, badge didapat. Ruginya cuma bonus maks 20 poin. `onTimeout` 1309; [timer 0](audit/live-timer-0.jpg), [sesudahnya](audit/live-setelah-timer-0.jpg) |
| 2 | Jawaban benar mudah ditebak | **Terbukti, lebih parah** | Selalu nomor 2 di 10/10 kasus, tidak diacak. Terpanjang di 10/10 (EN) dan 7/10 (ID) |
| 3 | Red flag tidak ada di accessibility tree | **Terbukti** | 5 hotspot di layar, 0 yang terbaca sebagai tombol. `renderSurface` 1207 |
| 4 | "You hung up" di kasus chat | **Terbukti, EN saja** | Baris 284. Judulnya "OTP Call" padahal isinya chat WhatsApp |
| 5 | Judul menabrak menu di ~1024px | **Terbukti** | Tumpang tindih 37 px (EN) dan 60 px (ID). Terjadi dari 821 px sampai sekitar 1095 px (EN) atau 1140 px (ID). [Screenshot](audit/judul-menabrak-menu-1024.jpg) |
| 6 | "all three cases" | **Terbukti, EN dan ID** | Baris 132, 193 |
| 7 | Kurva kesulitan loncat | **Terbukti** | easy, medium ×4, hard, medium, easy, hard, hard. Labelnya juga tidak mengubah apa pun: timer 15 detik dan 4 red flag di semua kasus |
| – | Ambang rank peninggalan 3 kasus | **Cocok dengan dugaan** | Rank tertinggi 280 dari maksimum 1.200. Dengan main sempurna tercapai di kasus ke-3 |

## 4. Temuan baru

### Kritis

| ID | Temuan | Bukti |
|---|---|---|
| K1 | **Kasus tidak bisa dimulai lewat keyboard.** Kartu notifikasi hanya merespons klik, padahal itu satu-satunya pintu masuk. Menu navigasi dan sakelar Settings juga begitu | Di halaman depan, Tab hanya sampai ke Settings dan Start. Kartu notifikasi tidak bisa menerima fokus. Space dan Enter di sakelar tidak berefek. 1151, 1460 |
| K2 | **Game macet kalau penyimpanan browser diblokir atau penuh.** Pilihan terbaik macet di layar keputusan, pilihan fatal macet di pelajaran | `save()` 28 tanpa penanganan error |

### Tinggi

| ID | Temuan | Bukti |
|---|---|---|
| T1 | **Jawaban bocor sebelum main.** Contoh di kartu kasus 2: "But the file is an app installer", berlabel "Malicious app / APK safety" | Layar Cases |
| T2 | **Tip bukti menghapus keraguan.** Satu ketukan di pesan OTP langsung menulis "This request is the heart of the scam", sebelum pemain memutuskan | Main manual di live |
| T3 | **Bukti utama tidak bisa diperiksa.** Nomor pengirim di header chat tidak merespons ketukan | `renderSurface` 1207 |
| T4 | **Kolom kata sandi palsu tidak merespons kalau yang diketuk kotaknya**, hanya kalau labelnya. Kena di kasus 3, 4, 6 | 0/4 lawan 1/4 bukti. Diuji di Chromium |
| T5 | **Situs `http://` dan alamat email penipu tampil dengan gembok 🔒.** Mengajarkan hal yang keliru | 1226 |
| T6 | **Semua 10 kasus adalah penipuan.** Pemain tidak pernah dilatih mengenali pesan yang sah | Data kasus |
| T7 | **Reset menghapus semua progress tanpa konfirmasi**, termasuk semua pengaturan kecuali bahasa | `resetProgress` 1449 |

### Sedang

| ID | Temuan | Bukti |
|---|---|---|
| S1 | Pesan naik rank tidak pernah muncul, dan keempat baris rank tertandai sebagai rank saat ini. `RANKS` tidak punya `id`, tapi kodenya membandingkan `id` | 45, 828, 1385 |
| S2 | Judul di kasus 4 hilang setelah ditandai sebagai bukti | [Screenshot](audit/kasus4-judul-hilang.jpg), `style.css` 342 dan 348 |
| S3 | Penghitung bukti terpotong di layar HP 375 px, di semua kasus | [Screenshot](audit/hp-meter-terpotong-375.jpg) |
| S4 | Setting "Text speed" tidak berefek apa pun | Tampilan slow dan fast identik |
| S5 | Klaim "works offline" salah: dibuka ulang saat offline langsung gagal | Tidak ada service worker. 130, 191 |
| S6 | Badge diberikan saat memilih, sebelum kasus tercatat. Keluar di layar konsekuensi: badge dapat, kasus belum tuntas | `chooseOption` 1315 |
| S7 | "Retry" mengulang dari notifikasi, bukan dari keputusan. Bukti hilang semua | Diuji |
| S8 | Tombol Escape keluar dari kasus tanpa konfirmasi | 1460 |
| S9 | Layar gagal selalu "SYSTEM COMPROMISED", termasuk saat pemain hanya mentransfer uang ke penipu | `phaseConsequence` 1324 |
| S10 | Notifikasi bukti menutupi tombol lanjut dan daftar bukti selama sekitar 3 detik | Diuji di 720 px |

### Rendah

- Hook debug `window.__qa` bisa dipakai siapa saja di live untuk melompati kasus (1499).
- Jam HP selalu 21:05 di kasus browser dan email, padahal notifikasinya 08:03, 16:45, 19:47, 23:12.
- Scrollbar putih Windows muncul di dalam layar HP. Ikon gembok menimpa label kesulitan di kartu kasus.
- Pilihan jawaban memakai Arial, bukan font game. Kalau Google Fonts gagal dimuat, judul jatuh ke font serif.
- Video latar tetap berputar saat "Reduce motion" menyala. Animasi lain memang berhenti.
- Settings tidak memindahkan fokus ke dialog. Sakelarnya tidak punya nama atau status untuk pembaca layar.

## 5. Kenapa rasanya seperti kuis

- Semua pesan muncul sekaligus. Pemain tidak pernah membalas, dan penipu tidak pernah bereaksi.
- Butuh 4 klik, termasuk Start, sebelum pemain bisa mengetuk bukti pertama.
- "0 / 4 red flags" memberi tahu bahwa ada 4 jebakan, jadi pemain berburu angka, bukan menilai.
- Pilihan berbahaya memberi petunjuk sendiri lewat tanda kutip: “cancel”, “secure”.
- Konsekuensi hanya teks. Tidak ada saldo atau akun yang terlihat berubah.
- Bahasa penipunya terlalu rapi dan mirip satu sama lain, misalnya "Mohon bacakan kode itu kepada kami".

## 6. Brand asli dan usulan nama fiktif

Usulan di bawah **belum dicek** apakah sudah dipakai perusahaan sungguhan.

| Sekarang | Kasus | Usulan |
|---|---|---|
| WhatsApp | 1, 2, 3, 9 | Kabarin |
| Telegram | 7 | Pesawat Chat |
| Gmail | 4, 6 | KotakMail |
| Google, termasuk alamat kantornya | 6 | Lentera ID |
| Chrome | 3, 8 | Jelajah |
| DANA | 5 | SakuKita |
| Free Fire, Garena | 3 | Arena Senja |
| J&J Express (mirip merek asli) | 2 | Kurir Kilau |
| Play Store, App Store | 8 | "toko aplikasi resmi" |

- **Nama yang perlu dicek:** Bank Sentosa dan PT Maju Digital Indonesia.
- **Nomor telepon:** `+62 812-0000-1234`, `+62 851-9911-2200`, `+62 838-7712-9090` berformat valid, jadi bisa saja milik orang. Akun `@easy_income_id` juga begitu.
- **Domain penipu:** keenamnya belum terdaftar per 22 Desember 2026 (cek DNS). Artinya siapa pun bisa membelinya, lalu siswa yang mengetiknya sampai ke situs orang itu.

## 7. Cara pengujian

| Uji | Hasil |
|---|---|
| 80 jalur, EN dan ID, klik sungguhan | 80 sesuai data, 0 error |
| Tamat dari save kosong, 2 strategi | Kasus terkunci berurutan dengan benar, 11 badge |
| Timer habis, 10 kasus (jam dipercepat) + 1 waktu nyata | Selalu tetap bisa menang |
| Tamat 10 kasus di live | Sama dengan baseline |
| Kasus 1 dimainkan manual di live, 1024 px | Masalah 1, 4, 5 terlihat langsung |
| Layar 10 kasus dilihat satu per satu (ID) | S2 dan S10 ditemukan di sini |
| 9 lebar layar × 2 bahasa, font asli | Tidak ada geser horizontal di halaman menu |
| Save kosong, rusak, format Juli, penyimpanan diblokir | Tiga pertama aman, yang terakhir macet (K2) |

## 8. Belum dicek

- Firefox, Safari, dan HP sungguhan. Semua uji memakai Chromium.
- Pembaca layar sungguhan (NVDA, TalkBack). Yang dicek baru accessibility tree-nya.
- Rasio kontras warna, dan kualitas suara serta musik.
- Reaksi pemain sungguhan. Bagian 5 adalah penilaianku, baru teruji di Fase 5.
- Apakah ada pemain yang masih menyimpan progress format Juli di domain live.
