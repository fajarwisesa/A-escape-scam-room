# Rilis v2

Status: **siap ditinjau, belum di-deploy.** Diperbarui 23 Desember 2026.

Live (`edu-scam.vercel.app`) masih v1. Isinya dicek hari ini dan sama persis dengan baseline `827b396`.

## 1. Yang berubah untuk pemain

| Dulu (v1) | Sekarang (v2) |
|---|---|
| Baca bukti, lalu pilih jawaban | Memegang HP Dira: membalas chat, mengangkat telepon, membuka app resmi, memblokir |
| Kartu kasus sudah bilang ini penipuan | Tidak ada label. 4 dari 14 pesan ternyata asli |
| 10 kasus, alurnya sama | 14 kasus dalam 4 bab, ceritanya menyambung sampai kasus akhir |
| 4 klik sampai kasus pertama | 1 klik |
| Salah berarti kalah | Bisa mengulang dari titik kelirunya |
| Nilai dari jumlah bukti dan kecepatan | Nilai dari akibat, cara mengecek, dan alasan yang dikirim ke Rani |
| Memakai merek asli dan nomor berformat valid | Semua nama fiktif, nomornya terlalu pendek untuk nomor sungguhan |
| Mengaku bisa offline, padahal tidak | Benar-benar bisa, setelah dibuka sekali |
| Tidak bisa dimainkan dengan keyboard | Bisa, dari awal sampai rapor |
| Sekitar 5,6 MB saat dibuka | Sekitar 0,6 MB, ditambah video latar 0,5 MB di Beranda |

Tetap sama: identitas neon, halaman Tim dan kreditnya, musik, dua bahasa, dan nama keempat rank.

Baru di Fase 7:

- **Buka semua kasus** di Setelan, untuk guru yang mau membahas satu kasus tertentu.
- Bab yang pernah tuntas di v1 membuka bab berikutnya di v2.
- Bisa dimainkan tanpa internet.
- Kodenya disesuaikan untuk HP lama, sampai iOS 15.4 dan Chrome 100. Sebelumnya ada satu baris yang akan membuat layar kosong di iOS di bawah 16.4. Belum dicoba di HP aslinya.

## 2. Hasil QA

Semua di komputer ini, di tiga mesin browser: Chromium (Chrome, Edge, Android), WebKit (Safari), dan Firefox.

| Yang diperiksa | Hasil |
|---|---|
| Tes logika, skor, naskah, simpanan, dan hasil build | 270 dari 270 lulus |
| Tes di Chromium | 67 dari 67 bagian lulus |
| Tes di Firefox | 67 dari 67 bagian lulus |
| Tes di WebKit | 61 dari 67 bagian lulus langsung, 6 sisanya lulus saat diulang. Lihat "klik yang tertahan" di bagian 3 |
| Semua ending (63) dan semua tombol, 14 kasus, ID dan EN | Lulus |
| Tata letak di 8 ukuran layar, dari HP kecil sampai laptop, ID dan EN | Lulus |
| Keyboard dari Mulai sampai rapor, termasuk email, halaman web, dan setelan baru | Lulus |
| Aksesibilitas otomatis (axe) di tiap jenis layar, termasuk kontras warna | 0 pelanggaran |
| Kurangi gerak: tidak ada animasi di layar mana pun | Lulus |
| Progress v1: setelan terbawa, bab terbuka, data lama tidak berubah | Lulus |
| Offline: server dimatikan, halaman Tim, huruf, dan musik tetap ada, kasus tetap jalan | Lulus |
| Versi baru dirilis saat pemain punya simpanan lama | Langsung memakai yang baru |
| Wi-Fi yang tidak menjawab | Terbuka dari simpanan setelah 4 detik |
| Rollback ke v1 | v1 tampil, simpanan offline v2 bersih, progress aman |
| Error di console | 0 di semua tes |
| Permintaan ke luar situs dan cookie | Tidak ada |
| `npm audit` untuk paket yang ikut terkirim | 0 celah |
| Nama fiktif | Tidak ada di [94 pindar berizin per Desember 2026](https://www.metrotvnews.com/read/kpLCvJmj-daftar-94-pinjol-resmi-berizin-ojk-per-desember-2026) dan tabel [bank umum](https://id.wikipedia.org/wiki/Daftar_bank_di_Indonesia) |
| Domain di cerita | Semua belum terdaftar per 23 Desember 2026 |

**Preview di Vercel, 23 Desember 2026:** semua file yang dibandingkan (halaman, kode, gaya, huruf, gambar, musik) sama dengan build yang dites. Vercel hanya menambah tombol komentarnya sendiri, yang memuat skrip dari `vercel.live`. Kasus OTP dimainkan sampai rapor, progress tetap ada setelah dimuat ulang, halaman Tim tampil, ganti bahasa jalan.

## 3. Sisa masalah

| Masalah | Akibatnya | Saran |
|---|---|---|
| **Playtest belum ada hasilnya** | Belum terbukti pemain merasa "hampir ketipu" atau bisa menyebut 2 tanda | Minta 3 sampai 5 orang main sebelum live diganti. Lembarnya di [docs/playtest](playtest/README.md) |
| Belum dicoba di HP sungguhan | Tes memakai mesin Safari di Windows, bukan iPhone. Bisa ada tampilan yang meleset | Buka preview di satu iPhone dan satu Android |
| Jam di layar akhir | Ceritanya sudah "Besok paginya, 06.12", tapi jam besarnya masih 19.44. Tidak mengganggu permainan, tapi janggal | Ikutkan jamnya ke waktu di cerita |
| Offline di alamat preview belum terbukti | Lulus di laptop ini. Di preview belum bisa dicek, karena browser bawaan aplikasi Claude menolak pemasangan mode offline, juga untuk build yang sama di laptop | Buka preview di HP, tunggu sebentar, nyalakan mode pesawat, buka lagi |
| Klik yang tertahan di WebKit untuk Windows | Kira-kira 1 dari 1.000 klik atau lebih jarang, layar berhenti merespons beberapa detik lalu pulih sendiri. Tampilannya tetap benar. Tidak pernah terjadi di Chromium dan Firefox pada kode final. Penyebabnya belum ketemu, dan belum diketahui apakah iPhone ikut kena | Mainkan 2 sampai 3 kasus di iPhone dan perhatikan apakah ada tombol yang lambat |
| Suara dan musik di iPhone belum terbukti | Mesin Safari di Windows tidak punya fitur suara. Gamenya tetap jalan tanpa suara | Di iPhone, tekan Mulai dan dengarkan bunyi notifikasi. Lalu coba nyalakan Musik di Setelan |
| Belum dicoba dengan pembaca layar sungguhan | Yang dicek baru struktur dan labelnya | Coba TalkBack sekali di kasus OTP |
| Merek terdaftar (DJKI) belum dicek | Nama fiktif bisa saja mirip merek kecil | Cari 6 namanya di pdki-indonesia.dgip.go.id |
| Alamat asli di cerita (`dompetrona.id`, `bankarunika.co.id`, `arenasenja.com`) tidak dimiliki siapa pun | Kalau suatu hari didaftarkan orang iseng, alamat di game jadi mengarah ke sana. Game sendiri tidak pernah membukanya | Cek ulang tiap rilis |
| Safari bisa menghapus simpanan situs yang tidak dibuka 7 hari | Progress dan mode offline di iPhone bisa hilang | Buka lagi sekali sebelum kelas |
| Repo GitHub-nya publik | Naskah dan jawaban semua kasus bisa dibaca siapa saja, termasuk siswa | Kalau mengganggu, ubah repo jadi privat |

## 4. Cara merilis

**Preview** dibuat otomatis oleh Vercel tiap kali branch `rebuild/v2` di-push. Aturannya di `vercel.json` di folder utama: hanya branch itu yang boleh membuat deployment, dan yang dibangun folder `v2`. [Preview tidak mengubah situs production](https://vercel.com/docs/deployments/environments).

**Belum pasti project mana yang memegang `edu-scam.vercel.app`.** Project Vercel yang tersambung ke repo ini, `a-escape-scam-room`, alamatnya mengalihkan ke `escape-scam-room.app`. Domain itu per 23 Desember 2026 tidak terdaftar, jadi siapa pun bisa membelinya dan menerima pengunjung dari alihan itu. Hapus alihannya di Project Settings, Domains.

1. Buka [preview](https://a-escape-scam-room-git-rebuild-v2-fajarwisesa-makers-projects.vercel.app) di HP dan laptop, ikuti daftar di bawah. Alamatnya tetap, isinya selalu versi terbaru dari branch. Yang tidak login ke Vercel hanya bisa membukanya lewat [Shareable Link](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links): buka deployment-nya di Vercel, Share, "Anyone with the link". Di paket gratis hanya ada satu tautan seperti ini per akun.
2. Cari project Vercel yang memegang `edu-scam.vercel.app`. Lihat di Domains pada project `a-escape-scam-room`. Kalau tidak ada di sana, tanya anggota tim yang dulu men-deploy.
3. Dari akun itu, di folder `C:\dev\cyber-escape`: `vercel login`, lalu `vercel link` ke project yang memegang `edu-scam`. Jangan membuat project baru, karena [deployment pertama project baru selalu langsung production](https://vercel.com/docs/cli/deploy).
4. Pastikan Root Directory project-nya kosong, karena `vercel.json` sudah mengarahkan ke `v2`.
5. Setelah Fajar setuju: `vercel --prod`.
6. Buka `edu-scam.vercel.app` dan ulangi daftar di bawah.

**Jangan deploy dari `main`.** Isinya versi 21 Juli, tanpa halaman Tim. Kalau branch ini digabung ke `main`, `main` tetap tidak deploy sendiri karena aturan di `vercel.json`.

Daftar cek setelah deploy:

- [ ] Beranda tampil, Mulai langsung masuk kasus OTP.
- [ ] Satu kasus selesai sampai rapor, lalu halaman dimuat ulang dan progress tetap ada.
- [ ] Halaman Tim lengkap.
- [ ] Mode pesawat dinyalakan, game masih bisa dibuka.
- [ ] Ganti ke English, lalu kembali.

## 5. Cara rollback

**Cara cepat, lewat Vercel:** halaman project, tombol **Instant Rollback** di kotak Production Deployment, Continue, Confirm Rollback.

Dua hal yang perlu diingat:

- Di paket gratis, [rollback hanya bisa mundur satu deployment](https://vercel.com/docs/instant-rollback). Kalau v2 di-deploy ke production dua kali, v1 tidak bisa dipanggil lagi lewat tombol itu. Jadi setelah deploy pertama, putuskan dulu "lanjut" atau "balik" sebelum deploy lagi.
- Setelah rollback, deploy baru tidak otomatis menjadi production sampai rollback-nya dibatalkan dengan `vercel promote`.

**Cara cadangan, dari git:** v1 tersimpan utuh di commit `827b396`.

```powershell
git -C C:\dev\cyber-escape worktree add C:\dev\cyber-escape-v1 827b396
```

Deploy folder `C:\dev\cyber-escape-v1` ke project yang sama. Commit itu tidak punya `vercel.json`, jadi Vercel menyajikan file v1 apa adanya.

**Data pemain aman di kedua arah.** v2 menyimpan di `cyberEscape_v2` dan hanya membaca `cyberEscape_v1`, tidak pernah mengubahnya. Setelah rollback, pemain kembali ke progress v1 mereka.

**Simpanan offline tidak menahan rollback.** Begitu halaman v1 datang dari server, simpanan offline v2 menghapus dirinya sendiri. Pemain dengan jaringan sangat lambat bisa melihat v2 satu kali lagi sebelum itu terjadi.
