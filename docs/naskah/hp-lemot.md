# Naskah: HP Lemot (The Slow Phone)

Tanggal: 23 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 3, kasus pendek. Jam di HP saat mulai: 20.51. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/lemot.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

HP Dira panas, ada kode masuk yang tidak diminta, dan nomornya mengirim undangan_nikah.apk ke Rani. Sebabnya bukan salah Dira: minggu lalu Nando meminjam HP-nya dan memasang app "premium" di situ. **HP-nya sudah kena sejak awal.** Yang diuji: apa yang dilakukan dulu.

**Kenapa pemain bisa tergoda:** refleks pertama orang panik adalah membuka app bank, dan itu yang ditunggu app-nya: layarnya direkam waktu PIN diketik. Refleks kedua, mereset HP, terasa membereskan semuanya padahal PIN dan kodenya sudah terbaca.

**Tidak ada penipu yang bicara di kasus ini.** Yang mendesak justru pertanyaan Rani dan notifikasi bank. Urutan yang benar: matikan internet, telepon bank dari HP lain, reset HP, lalu kabari orang yang dapat file dari nomor Dira.

## Contoh satu kali main

Jalur yang hampir mengetik PIN, ditulis utuh supaya terasa alurnya:

```
Info HP: HP-mu panas. Baterai 12% dan turun cepat.
BANK ARUNIKA (SMS): Kode masuk untuk HP baru: 771204. Jangan berikan ke siapa pun, termasuk petugas kami.
Rani: dirr kamu ngirim aku undangan_nikah.apk?? siapa yg nikah
Rani: ga kubuka sih. hp kamu kenapa?
   Dira: Bukan aku yang ngirim! HP-ku panas banget
Bimo: dir, nando baru ngaku. waktu minjem hp lo minggu lalu dia masang app premium itu di situ juga
Bimo: ikonnya ga ada, namanya jadi "layanan sistem"
Rani: ya ampun. trs kamu mau ngapain dulu?
   Dira: Cek saldo dulu di app bank
Bank Arunika: Masukkan PIN Bank Arunika
Bank Arunika: Layar ini sedang direkam oleh Layanan Sistem.
   [ Tutup app bank ]
Rani: gimana, saldonya masih aman?
   Dira: Belum kubuka, layarnya direkam. Kumatiin internetnya
Rani: dir? chat kamu centang satu, jadi aku telpon
Rani: oh internetnya udah mati. bagus. terus?
   Dira: Ke kosku, ya? Aku pinjam HP-mu buat telepon bank
Bank Arunika, dari HP Rani: Bank Arunika, dengan Sari. Ada yang bisa dibantu?
   Dira: HP-ku kemasukan app jahat. Tolong bekukan rekeningku
Bank Arunika, dari HP Rani: Rekeningnya sudah kami bekukan, dan uangnya utuh. Memang ada HP lain yang mencoba masuk, barusan.
Bank Arunika, dari HP Rani: PIN-nya diganti dari HP yang bersih, atau di cabang. Ada lagi yang bisa kami bantu?
   Dira: Cukup. HP-nya mau kureset, terus kukabarin semua orang
Bimo: Dua jam kemudian, 22.58
Bimo: untung lo kabarin. hampir gue buka undangannya, kirain lo beneran nikah
Ibu: Ibu juga dapat, Nak. Tidak Ibu buka.
Rani: hp lemot kan bisa aja penuh doang. kok kamu yakin itu kemasukan app jahat?
```

**Rapor untuk jalur ini:**

```
HP LEMOT                                         90
HP bersih, uangnya utuh

Hasil: Aman                                      50
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Urutannya: matikan internet, telepon bank dari HP lain, baru bersihkan HP-nya. Dengan begitu mereka berhenti menerima datamu sebelum sempat memakainya. Setelah itu ganti PIN dari HP yang bersih, dan kabari orang yang dapat pesan dari nomormu.

BELUM MEMBUKTIKAN APA-APA
HP-ku panas
HP juga panas kalau dicas sambil dipakai.
```

## Peta cabang

```
aneh -> nando --+-- matikan internet --> mati --+-- pinjam HP Rani --> bank -> beres --> ending tuntas / sebar
                +-- hapus app-nya --> tolak --> mati    +-- reset saja --> ending reset
                |                       +-- reset --> ending reset
                +-- cek saldo --> pin --+-- tutup --> rekam --> tolak / mati
                                        +-- PIN --> keluar --+-- ganti PIN --> ending rugi
                                                             +-- matikan internet --> mati2 --> ending sisa / reset

Membuka app bank dari daftar App juga meminta PIN, di layar yang sama-sama direkam.
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `aneh` HP panas dan undangan misterius

| | Indonesia | English |
|---|---|---|
| Info HP (notif) | HP-mu panas. Baterai 12% dan turun cepat. | Your phone is hot. Battery 12% and dropping fast. |
| BANK ARUNIKA (SMS) (notif) | Kode masuk untuk HP baru: 771204. Jangan berikan ke siapa pun, termasuk petugas kami. | Sign-in code for a new phone: 771204. Do not share it with anyone, including our staff. |
| Rani | dirr kamu ngirim aku undangan_nikah.apk?? siapa yg nikah | dira did you just send me wedding_invite.apk?? whos getting married |
| Rani | ga kubuka sih. hp kamu kenapa? | i didnt open it. whats up with your phone? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Bukan aku yang ngirim! HP-ku panas banget | That was not me! My phone is really hot | `nando` |
| Hah? Dari tadi pagi HP-ku emang lemot | What? It has been slow since this morning | `nando` |

Di luar percakapan: Masukkan PIN / Enter my PIN (App Bank Arunika): `keluar`, **terpancing**.

### `nando` Bimo membawa kabar

| | Indonesia | English |
|---|---|---|
| Bimo | dir, nando baru ngaku. waktu minjem hp lo minggu lalu dia masang app premium itu di situ juga | dir, nando just confessed. when he borrowed your phone last week he put that premium app on it too |
| Bimo | ikonnya ga ada, namanya jadi "layanan sistem" | it has no icon, and it calls itself "system service" |
| Rani | ya ampun. trs kamu mau ngapain dulu? | omg. so what are you doing first? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Cek saldo dulu di app bank | Check my balance in the bank app | `pin` |
| Hapus dulu app Layanan Sistem itu | Delete that System Service app | `tolak` |
| Matiin dulu internet HP-nya | Turn off the phone’s internet | `mati` |

Di luar percakapan: Masukkan PIN / Enter my PIN (App Bank Arunika): `keluar`, **terpancing**.

### `pin` Mau cek saldo

Dialog dari HP.

| | Indonesia | English |
|---|---|---|
| Judul | Masukkan PIN Bank Arunika | Enter your Bank Arunika PIN |
| Bank Arunika | Layar ini sedang direkam oleh Layanan Sistem. | This screen is being recorded by System Service. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Tutup app bank | Close the app | `rekam` |
| Masukkan PIN | Enter my PIN | `keluar`, **terpancing** |

Di luar percakapan: Masukkan PIN / Enter my PIN (App Bank Arunika): `keluar`, **terpancing**.

### `rekam` App bank ditutup lagi

| | Indonesia | English |
|---|---|---|
| Rani | gimana, saldonya masih aman? | so, is the money still there? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Belum kubuka, layarnya direkam. Kuhapus app-nya | Did not look, it records me. Deleting the app | `tolak` |
| Belum kubuka, layarnya direkam. Kumatiin internetnya | Did not look, it records me. Turning off the internet | `mati` |

Di luar percakapan: Masukkan PIN / Enter my PIN (App Bank Arunika): `keluar`, **terpancing**.

### `tolak` App-nya tidak bisa dihapus

Dialog dari HP.

| | Indonesia | English |
|---|---|---|
| Judul | Layanan Sistem tidak bisa dihapus | System Service cannot be deleted |
| Info HP | App ini mengatur HP-mu. Izinnya: membaca layar, membaca SMS, dan menekan tombol. | This app manages your phone. It can read your screen, read your messages and press buttons. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Matikan internet | Turn off internet | `mati` |
| Reset HP sekarang | Reset phone now | **ending reset**, **terpancing** |

Di luar percakapan: Masukkan PIN / Enter my PIN (App Bank Arunika): `keluar`, **terpancing**.

### `mati` Internet mati, Rani menelepon

Lewat telepon, tampil sebagai teks. Internet HP sedang mati, jadi tidak ada app yang bisa dibuka.

| | Indonesia | English |
|---|---|---|
| Rani | dir? chat kamu centang satu, jadi aku telpon | dir? my texts werent going through so i called |
| Rani | oh internetnya udah mati. bagus. terus? | oh the internets off. good. now what? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ke kosku, ya? Aku pinjam HP-mu buat telepon bank | Can you come over? I need your phone to call the bank | `bank` |
| Udah aman kok. Tinggal kureset aja HP-nya habis ini | It is safe now. I will just reset the phone after this | **ending reset**, **terpancing** |

### `bank` Bank, dari HP Rani

Lewat telepon, tampil sebagai teks. Internet HP sedang mati, jadi tidak ada app yang bisa dibuka.

| | Indonesia | English |
|---|---|---|
| Bank Arunika, dari HP Rani | Bank Arunika, dengan Sari. Ada yang bisa dibantu? | Bank Arunika, this is Sari. How can I help? |

| Balasan | English | Lanjut ke |
|---|---|---|
| HP-ku kemasukan app jahat. Tolong bekukan rekeningku | There is a malicious app on my phone. Please freeze my account | `beres` |
| Aku dapat kode masuk yang nggak kuminta. Rekeningku aman? | I got a sign-in code I never asked for. Is my account safe? | `beres` |

### `beres` Rekening dibekukan

Lewat telepon, tampil sebagai teks. Internet HP sedang mati, jadi tidak ada app yang bisa dibuka.

| | Indonesia | English |
|---|---|---|
| Bank Arunika, dari HP Rani | Rekeningnya sudah kami bekukan, dan uangnya utuh. Memang ada HP lain yang mencoba masuk, barusan. | Your account is frozen and the money is all there. Another phone was indeed trying to sign in just now. |
| Bank Arunika, dari HP Rani | PIN-nya diganti dari HP yang bersih, atau di cabang. Ada lagi yang bisa kami bantu? | Please change your PIN from a clean phone, or at a branch. Is there anything else? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Cukup. HP-nya mau kureset, terus kukabarin semua orang | That is all. I will reset the phone and warn everyone | **ending tuntas** |
| Cukup. Berarti internet HP-ku udah boleh kunyalain | That is all. So I can turn the internet back on now | **ending sebar**, **terpancing** |

### `keluar` PIN sudah diketik

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rp500.000 terkirim ke YOGA P. Saldo Rp750.000. Bukan kamu? Hubungi Bank Arunika. | Rp500,000 sent to YOGA P. Balance Rp750,000. Not you? Contact Bank Arunika. |
| Rani | dir?? kok diem. saldonya gimana | dir?? you went quiet. hows the balance |

| Balasan | English | Lanjut ke |
|---|---|---|
| Kurang 500 ribu! PIN-nya kuganti sekarang | 500k is gone! I am changing my PIN now | **ending rugi**, **terpancing** |
| Kurang 500 ribu! Internetnya kumatiin | 500k is gone! Turning off the internet | `mati2` |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sisa**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sisa**.

### `mati2` Internet mati, uang sudah keluar

Lewat telepon, tampil sebagai teks. Internet HP sedang mati, jadi tidak ada app yang bisa dibuka.

| | Indonesia | English |
|---|---|---|
| Rani | dir? chat kamu centang satu, jadi aku telpon | dir? my texts werent going through so i called |
| Rani | 500 ribu tuh gimana ceritanya?? terus skrg apa | how did you lose 500k?? what do we do now |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ke kosku, ya? Aku pinjam HP-mu buat telepon bank | Can you come over? I need your phone to call the bank | **ending sisa** |
| Internetnya udah mati. HP-nya kureset aja biar beres | The internet is off. I will reset the phone and be done | **ending reset**, **terpancing** |

Di luar percakapan: Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sisa**.

## Yang bisa diselidiki

**App Bank Arunika** (cek sendiri)

| Indonesia | English |
|---|---|
| Masukkan PIN untuk melihat saldo. | Enter your PIN to see your balance. |
| Layar ini sedang direkam oleh Layanan Sistem. | This screen is being recorded by System Service. |

**App Bank Arunika** (jalur resmi, selama `keluar`)

| Indonesia | English |
|---|---|
| Rp500.000 terkirim ke YOGA P., barusan. | Rp500,000 sent to YOGA P. just now. |
| Dikirim dari HP ini. | Sent from this phone. |

**Telepon Bank Arunika 24 Jam** (jalur resmi)

| Indonesia | English |
|---|---|
| Bank Arunika, dengan Sari. Ini dari HP yang bermasalah, Kak? | Bank Arunika, this is Sari. Are you calling from the phone with the problem? |
| Matikan internetnya dulu, lalu telepon lagi dari HP lain. App jahat bisa ikut membaca kode yang kami kirim ke HP ini. | Turn off its internet first, then call again from another phone. A malicious app can read any code we send to this one. |

**Telepon Rani** (cek sendiri)

| Indonesia | English |
|---|---|
| kok bunyinya kresek2. matiin internetnya dulu ga sih, biar dia ga bisa ngirim2 lagi | youre all crackly. maybe turn off the internet first so it cant send anything else |

**Telepon Bank Arunika 24 Jam** (jalur resmi, selama `bank`, `beres`)

| Indonesia | English |
|---|---|
| Kakak sedang bicara dengan kami dari HP lain. Lanjutkan di sana saja, ya. | You are already talking to us on another phone. Please carry on there. |

**Telepon Rani** (cek sendiri, selama `mati`, `mati2`, `bank`, `beres`)

| Indonesia | English |
|---|---|
| dir ini aku loh, ngapain ditelpon lagi wkwk | dir its me, why are you calling me again lol |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Kata bank, ada HP lain yang mencoba masuk pakai dataku **(jejak: data)** | The bank said another phone was trying to sign in with my details | Percakapan, `beres` |
| Uangku keluar habis aku ngetik PIN | Money left my account right after I typed my PIN | Percakapan, `keluar` |
| Layarku direkam waktu mau ngetik PIN | My screen was being recorded when I went to type my PIN | Percakapan, `pin` |
| App-nya nggak bisa dihapus | The app could not be deleted | Percakapan, `tolak` |
| Ada kode masuk yang nggak pernah kuminta | I got a sign-in code I never asked for | Percakapan, `aneh` |
| Nomorku ngirim undangan sendiri, tanpa kupencet | My number sent out an invite by itself | Percakapan, `aneh` |
| Ada app yang bukan aku yang pasang | There was an app I did not install | Percakapan, `nando` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| HP-ku panas | My phone was hot | HP juga panas kalau dicas sambil dipakai. | Phones also get hot when you use them while charging. |
| Baterainya cepat habis | The battery was draining fast | Baterai yang sudah tua juga begitu. Ini alasan untuk memeriksa, belum bukti. | Old batteries do that too. It is a reason to check, not proof. |

## Ending

### `tuntas` HP bersih, uangnya utuh / Clean phone, nothing lost

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| Judul | Dua jam kemudian, 22.58 | Two hours later, 22:58 |
| Bimo | untung lo kabarin. hampir gue buka undangannya, kirain lo beneran nikah | good thing you told us. i almost opened that invite, thought you were actually getting married |
| Ibu | Ibu juga dapat, Nak. Tidak Ibu buka. | I got one too, dear. I did not open it. |
| Rani | hp lemot kan bisa aja penuh doang. kok kamu yakin itu kemasukan app jahat? | a slow phone could just be full. how were you sure it was a bad app? |
| Pelajaran | Urutannya: matikan internet, telepon bank dari HP lain, baru bersihkan HP-nya. Dengan begitu mereka berhenti menerima datamu sebelum sempat memakainya. Setelah itu ganti PIN dari HP yang bersih, dan kabari orang yang dapat pesan dari nomormu. | The order is: turn off the internet, call the bank from another phone, then clean up yours. That way they stop receiving your data before they can use it. After that, change your PIN from a clean phone and warn anyone who got messages from your number. |

### `sebar` Undangannya sampai ke Ibu / Mum got the invitation

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| Judul | Setengah jam kemudian, 21.28 | Half an hour later, 21:28 |
| Ibu | Nak, undangan siapa ini? Ibu pencet kok malah minta izin macam-macam. | Dear, whose invitation is this? I tapped it and now it wants all kinds of permissions. |
| Rani | kok yg dapet file dari kamu nambah lagi?? emang kamu tau dari mana hp kamu kena? | why are more people getting files from you?? how did you know your phone had it anyway? |
| Pelajaran | Rekeningmu aman, tapi app-nya masih di HP dan kembali mengirim file begitu internet menyala. Reset HP-nya dulu sebelum disambungkan lagi. Lalu kabari semua orang di kontakmu supaya tidak membuka file dari nomormu. | Your account is safe, but the app was still on the phone and went back to sending files the moment it was online. Reset the phone before you connect it again. Then tell everyone in your contacts not to open files from your number. |

### `sisa` Sisanya masih selamat / The rest is safe

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rekening dibekukan. Saldo Rp750.000 tetap ada. | Account frozen. Your Rp750,000 is still there. |
| BANK ARUNIKA (SMS) (notif) | Laporan transfer Rp500.000 ke YOGA P. kami terima. Kami hubungi bank penerimanya. | We received your report about the Rp500,000 sent to YOGA P. We are contacting the receiving bank. |
| Rani | jadi kamu sempet ngetik pin di hp itu? terus kapan sadarnya? | so you typed your pin on that phone? when did it hit you? |
| Pelajaran | Ingin segera mengecek saldo itu wajar, dan app jahat menunggu saat itu. Telepon ke bank menahan sisanya, dan laporan yang cepat memperbesar peluang uangnya kembali. Lain kali cek saldonya dari HP lain, atau tanyakan ke bank. | Wanting to check your balance is natural, and that is the moment the app waits for. Calling the bank saved the rest, and a quick report improves the odds of getting the money back. Next time, check from another phone or ask the bank. |

### `reset` HP-nya bersih, rekeningnya kosong / Clean phone, empty account

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Akunmu dibuka dari HP baru. Saldo Rp50.000. | Your account was opened on a new phone. Balance Rp50,000. |
| Rani | hp kamu udah cepet lagi? trs kata bank gimana? | is your phone fast again? what did the bank say? |
| Rani | loh hp-nya kan udah bersih. emang dari awal tandanya apa aja? | but the phone is clean now. what were the signs from the start? |
| Pelajaran | Reset membersihkan HP, tapi tidak menarik kembali PIN dan kode yang sudah mereka baca. Selama bank belum tahu, rekeningmu masih bisa dibuka dari HP lain. Telepon bank dulu, baru reset HP-nya. | A reset cleans the phone, but it does not take back the PIN and codes they already read. Until the bank knows, your account can still be opened on another phone. Call the bank first, then reset. |

### `rugi` PIN barunya juga terbaca / They read the new PIN too

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | PIN berhasil diganti. | Your PIN has been changed. |
| BANK ARUNIKA (SMS) (notif) | Rp700.000 terkirim ke YOGA P. Saldo Rp50.000. | Rp700,000 sent to YOGA P. Balance Rp50,000. |
| Rani | kok bisa abis lagi?? padahal pin-nya udah diganti. tandanya apa aja sih? | how is it gone again?? you changed the pin. what were the signs? |
| Pelajaran | Selama app itu ada di HP-mu, semua yang kamu ketik bisa mereka baca, termasuk PIN baru. Kalau ini terjadi sungguhan, matikan internetnya dan telepon bank dari HP lain untuk membekukan rekening. Setelah itu laporkan ke polisi dan ke OJK di 157. | As long as that app is on your phone, they can read everything you type, including a new PIN. If this happens for real, turn off the internet and call the bank from another phone to freeze the account. Then report it to the police and to OJK on 157. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, HP yang memorinya penuh juga bisa gitu ga sih? | one of those yes. the other, couldnt a phone that is full do that too? |
| 0 | hmm HP yang memorinya penuh juga bisa gitu deh kayaknya | hmm pretty sure a phone that is full could do that too |

## Kalimat "Di sini kamu keliru"

| Titik | Indonesia | English |
|---|---|---|
| `aneh` | Kamu ingin memastikan uangmu masih ada. Tulisan di layar sudah memberi tahu bahwa PIN-mu ikut terekam. | You wanted to make sure your money was still there. The screen had already told you your PIN would be recorded too. |
| `nando` | Kamu ingin memastikan uangmu masih ada. Tulisan di layar sudah memberi tahu bahwa PIN-mu ikut terekam. | You wanted to make sure your money was still there. The screen had already told you your PIN would be recorded too. |
| `pin` | Kamu ingin memastikan uangmu masih ada. Tulisan di layar sudah memberi tahu bahwa PIN-mu ikut terekam. | You wanted to make sure your money was still there. The screen had already told you your PIN would be recorded too. |
| `rekam` | Kamu ingin memastikan uangmu masih ada. Tulisan di layar sudah memberi tahu bahwa PIN-mu ikut terekam. | You wanted to make sure your money was still there. The screen had already told you your PIN would be recorded too. |
| `tolak` | HP yang bersih terasa seperti masalah yang selesai. Padahal PIN dan kodemu sudah dibawa keluar sebelum HP-nya direset. | A clean phone felt like a solved problem. Your PIN and codes had already left before you reset it. |
| `tolak` | Kamu ingin memastikan uangmu masih ada. Tulisan di layar sudah memberi tahu bahwa PIN-mu ikut terekam. | You wanted to make sure your money was still there. The screen had already told you your PIN would be recorded too. |
| `mati` | HP yang bersih terasa seperti masalah yang selesai. Padahal PIN dan kodemu sudah dibawa keluar sebelum HP-nya direset. | A clean phone felt like a solved problem. Your PIN and codes had already left before you reset it. |
| `beres` | Rekeningnya sudah aman, jadi HP-nya terasa aman juga. Padahal app-nya masih di sana. | Your account was safe, so the phone felt safe too. The app was still on it. |
| `keluar` | Mengganti PIN itu benar, tapi bukan di HP ini. PIN barunya ikut terekam seperti yang lama. | Changing your PIN was right, but not on this phone. The new one was recorded just like the old one. |
| `mati2` | HP yang bersih terasa seperti masalah yang selesai. Padahal PIN dan kodemu sudah dibawa keluar sebelum HP-nya direset. | A clean phone felt like a solved problem. Your PIN and codes had already left before you reset it. |
