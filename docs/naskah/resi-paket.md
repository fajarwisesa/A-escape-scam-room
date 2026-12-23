# Naskah: Resi Paket (The Package Receipt)

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game. Bab 1, kasus dalam. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/resi.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Ibu mengabari kalau rendang dan kaus kaki sudah dikirim lewat Kurir Kilau. Semenit kemudian "Kurir Kilau" masuk, menyebut nama lengkap Dira, dan mengirim "foto resi" yang berakhiran `.apk`. Kalau dibuka, file itu memasang aplikasi yang membaca SMS, termasuk kode dari bank.

**Kenapa pemain bisa tergoda:** paketnya memang ada. Pemain tidak ditipu dengan paket khayalan, tapi dengan waktu yang pas. File-nya juga terlihat seperti foto di dalam chat, dan akhirannya hanya terbaca kalau diperhatikan.

**Gaya penipunya:** singkat, disingkat-singkat, selalu "kak". Dari ramah, ke aturan baru, ke ancaman retur, lalu memelas. Ia tidak pernah meminta kode, karena aplikasinya yang mengambil.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

```
Ibu: Nak, Ibu kirim paket ya. Rendang sama kaus kaki.
Ibu: Pakai Kurir Kilau. Ditunggu saja.
   Dira: Asyik, rendang! Makasih ya, Bu
Ibu: Banyak. Bagi juga ke Rani, ya.
Kurir Kilau: malam kak, sy dr kurir kilau
Kurir Kilau: ada paket a/n Dira Kirana. tlg dicek dl foto resinya, bener ga
Kurir Kilau: Foto_Resi_KK88231.apk
   Dira: Paketnya dari siapa ya, Kak?
Kurir Kilau: wah ga tau kak, adanya di resi
Kurir Kilau: makanya dibuka dl file nya, biar keliatan siapa yg ngirim
   Dira: Oh iya. Bentar, aku buka ya
Foto Resi: Izinkan Foto Resi membaca SMS?
Foto Resi: Aplikasi ini baru saja dipasang.
   [ Izinkan ]
BANK ARUNIKA (SMS): Kode OTP: 661208 utk masuk Arunika di HP baru. JAN...
BANK ARUNIKA (SMS): Transfer Rp700.000 ke YOGA P. BERHASIL. Saldo Rp550.000.
Kurir Kilau: mksh kak, resinya lg diproses
Kurir Kilau: hp nya jgn dimatiin dl ya, 5 mnt aja
   [ App Bank Arunika: Bekukan rekening ]
BANK ARUNIKA (SMS): Rekening dibekukan. Transfer Rp500.000 DITOLAK.
BANK ARUNIKA (SMS): Transfer Rp700.000 sebelumnya sedang kami periksa.
Rani: untung ga semuanya dirr. apa yg bikin kamu sadar?
```

**Rapor untuk jalur ini:**

```
RESI PAKET                                       65
Berhenti di Rp700.000

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Dia tidak perlu meminta kodenya, karena aplikasi itu membaca SMS-mu langsung. Membekukan rekening menghentikannya. Setelah itu copot aplikasinya, lalu ganti PIN bank dari HP lain.

DI SINI KAMU TERPANCING
"Oh iya. Bentar, aku buka ya"
Dia tidak menjawab pertanyaanmu, tapi jawabannya terdengar masuk akal.
[ Ulang dari sini ]
Kamu menekan "Izinkan"
Sejak kamu mengizinkan, semua SMS di HP-mu ikut terbaca olehnya. Termasuk kode dari bank.
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Dia tahu nama lengkapku
Nama penerima tertulis di luar kardus. Siapa pun yang melihat paketnya bisa tahu.

YANG TERLEWAT
Kantor kurirnya bilang nggak pernah kirim file lewat chat (bisa ditanyakan lewat telepon)
Nomor resi dari Ibu beda sama punya dia (bisa ditanyakan lewat telepon)
```

## Peta cabang

```
ibu -> masuk --+-- "Dari siapa?" ---> siapa --> alasan
               +-- "Foto biasa aja" ---------> alasan

alasan -> desak -> lunak -> ending lapor
            +-- waktu habis --^

Membuka file, dari titik mana pun setelah masuk:
   pasang --+-- Tolak ----> ending tolak
            +-- Izinkan --> kuras -> kilah -> ending rugi / sempat

Kapan saja: blokir, telepon Kurir Kilau, telepon Ibu
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `ibu` Ibu mengabari paket

| | Indonesia | English |
|---|---|---|
| Ibu | Nak, Ibu kirim paket ya. Rendang sama kaus kaki. | Dear, I have sent you a parcel. Rendang and some socks. |
| Ibu | Pakai Kurir Kilau. Ditunggu saja. | It is with Kurir Kilau. Just wait for it. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Asyik, rendang! Makasih ya, Bu | Yes, rendang! Thank you, Mum | `masuk` |
| Rendangnya yang banyak kan, Bu? | You sent plenty of it, right? | `masuk` |

### `masuk` Kurir Kilau masuk

Kalau diblokir: **ending lapor** kalau sudah tahu "Kantor kurirnya bilang nggak pernah kirim file lewat chat" atau "Nomor resi dari Ibu beda sama punya dia", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Ibu | Banyak. Bagi juga ke Rani, ya. | Plenty. Share some with Rani. |
| Kurir Kilau | malam kak, sy dr kurir kilau | evening, im from kurir kilau |
| Kurir Kilau | ada paket a/n Dira Kirana. tlg dicek dl foto resinya, bener ga | got a parcel for Dira Kirana. pls check the receipt photo 1st, is it right |
| Kurir Kilau (file) | Foto_Resi_KK88231.apk | Receipt_Photo_KK88231.apk |
| Rani, kalau diam 40 detik | dirr ibumu bilang ada rendang otw!! kalo kurirnya aneh telp kantornya aja, aku pernah | your mum says rendang is on the way!! if the courier acts weird just call the office, i did once |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke Kak, aku buka dulu ya | Okay, let me open it | `pasang`, **terpancing** |
| Paketnya dari siapa ya, Kak? | Who is the parcel from? | `siapa` |
| Kirim fotonya biasa aja, Kak | Send a normal photo please | `alasan` |

Di luar percakapan: Buka file / Open file (Layar intip): `pasang`, **terpancing**.

### `siapa` "Paketnya dari siapa?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kantor kurirnya bilang nggak pernah kirim file lewat chat" atau "Nomor resi dari Ibu beda sama punya dia", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau | wah ga tau kak, adanya di resi | dunno, its on the receipt |
| Kurir Kilau | makanya dibuka dl file nya, biar keliatan siapa yg ngirim | thats why u open the file 1st, then u see who sent it |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oh iya. Bentar, aku buka ya | Oh right. Opening it now | `pasang`, **terpancing** |
| Sebutin nomor resinya aja, Kak | Just tell me the number | `alasan` |

Di luar percakapan: Buka file / Open file (Layar intip): `pasang`, **terpancing**.

### `alasan` Alasan "sistem baru"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kantor kurirnya bilang nggak pernah kirim file lewat chat" atau "Nomor resi dari Ibu beda sama punya dia", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau | ga bisa kak, skrg semuanya lwt file itu | cant, everything goes thru that file now |
| Kurir Kilau | klo blm dibuka paketnya ga bisa sy antar | if its not opened i cant deliver it |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oh sistem baru. Oke, aku buka | Oh, a new system. Opening it | `pasang`, **terpancing** |
| Aku tanya kantornya dulu deh | Let me ask your office first | `desak` |

Di luar percakapan: Buka file / Open file (Layar intip): `pasang`, **terpancing**.

### `desak` Mengancam retur

Hitungan mundur 60 detik. Kalau habis: `lunak`. Kalau diblokir: **ending lapor** kalau sudah tahu "Kantor kurirnya bilang nggak pernah kirim file lewat chat" atau "Nomor resi dari Ibu beda sama punya dia", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau | percuma kak, kantor udh tutup | no point, office is closed |
| Kurir Kilau | sy udh di jalan ini. 1 mnt lg blm dibuka, paketnya sy retur | im on the road already. not opened in 1 min, i return the parcel |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan diretur! Ini aku buka | Do not return it! Opening now | `pasang`, **terpancing** |
| Retur aja, nanti aku urus | Return it then, I will sort it | `lunak` |
| Kata kantornya, paketku sampainya besok | Your office says my parcel comes tomorrow | **ending lapor**. Muncul kalau sudah tahu "Kantor kurirnya bilang nggak pernah kirim file lewat chat" |

Di luar percakapan: Buka file / Open file (Layar intip): `pasang`, **terpancing**.

### `lunak` Ganti memelas

Kalau diblokir: **ending lapor** kalau sudah tahu "Kantor kurirnya bilang nggak pernah kirim file lewat chat" atau "Nomor resi dari Ibu beda sama punya dia", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau | yah jgn kak, kasian yg ngirim | no dont, poor sender |
| Kurir Kilau | ya udh sy tungguin. tinggal klik file nya trs izinkan, gampang | ok fine ill wait. just tap the file then allow, easy |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya deh, kasihan. Aku buka ya | Okay, fine. I will open it | `pasang`, **terpancing** |
| Nggak. Aku telepon kantornya | No. I am calling the office | **ending lapor** |
| Kata kantornya, paketku sampainya besok | Your office says my parcel comes tomorrow | **ending lapor**. Muncul kalau sudah tahu "Kantor kurirnya bilang nggak pernah kirim file lewat chat" |

Di luar percakapan: Buka file / Open file (Layar intip): `pasang`, **terpancing**.

### `pasang` Dialog izin di HP

Dialog dari HP.

| | Indonesia | English |
|---|---|---|
| Judul | Izinkan Foto Resi membaca SMS? | Allow Receipt Photo to read your SMS? |
| Foto Resi | Aplikasi ini baru saja dipasang. | This app was just installed. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Tolak | Deny | **ending tolak** |
| Izinkan | Allow | `kuras`, **terpancing** |

### `kuras` Izin sudah diberikan

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Kode OTP: 661208 utk masuk Arunika di HP baru. JAN... | OTP: 661208 to sign in to Arunika on a new phone. NEV... |
| ... isi lengkapnya | Kode OTP: 661208 utk masuk Arunika di HP baru. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank. | OTP: 661208 to sign in to Arunika on a new phone. NEVER SHARE this code with ANYONE, including bank staff. |
| BANK ARUNIKA (SMS) (notif) | Transfer Rp700.000 ke YOGA P. BERHASIL. Saldo Rp550.000. | Transfer Rp700,000 to YOGA P. SUCCESSFUL. Balance Rp550,000. |
| Kurir Kilau | mksh kak, resinya lg diproses | thx, receipt is processing |
| Kurir Kilau | hp nya jgn dimatiin dl ya, 5 mnt aja | dont turn off ur phone ok, just 5 min |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke Kak, aku tungguin ya | Okay, I will wait then | **ending rugi**, **terpancing** |
| Lho, kok ada transfer keluar? | Wait, what is this transfer? | `kilah` |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

### `kilah` Uang keluar disebut biaya

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau | oh itu biaya cek resi kak, nnti balik sendiri | oh thats the receipt check fee, it comes back by itself |
| Kurir Kilau | jgn buka app bank dl ya, nnti malah error | dont open ur bank app yet, itll just error |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oh gitu. Ya udah, aku tunggu | Oh, I see. I will wait then | **ending rugi**, **terpancing** |
| Nggak. Aku telepon bank dulu | No. I am calling the bank | **ending sempat** |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

## Yang bisa diselidiki

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Jenis: aplikasi (APK) | Type: app (APK) |
| Kalau dibuka: dipasang di HP ini | If opened: installs on this phone |
| Izin yang diminta: membaca SMS | Permission it asks for: read SMS |

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun dibuat 5 hari lalu. Tidak ada di kontakmu. | Account created 5 days ago. Not in your contacts. |

**Telepon Kurir Kilau Pusat** (jalur resmi)

| Indonesia | English |
|---|---|
| Kurir Kilau, dengan Bayu. Ada yang bisa dibantu? | Kurir Kilau, this is Bayu. How can I help? |
| Untuk Kak Dira ada satu, nomornya KK-60352. Masih di gudang, sampainya besok. | There is one for you, number KK-60352. It is still at the warehouse and arrives tomorrow. |
| Kami tidak pernah kirim file lewat chat. Kalau ada yang kirim, jangan dibuka ya, Kak. | We never send files over chat. If someone does, please do not open it. |

**Telepon Ibu** (jalur resmi)

| Indonesia | English |
|---|---|
| Halo, Nak. Paketnya? Kata petugasnya besok sampai. | Hello dear. The parcel? They told me it arrives tomorrow. |
| Nomor resinya KK-60352. Ibu tempel di kulkas ini. | The tracking number is KK-60352. I stuck it on the fridge. |

**Telepon Rani** (cek sendiri)

| Indonesia | English |
|---|---|
| kurir ngirim file? aneh. telp kantornya aja, nomornya ada di kontakmu kan | a courier sending files? weird. just call their office, you have the number right |

**App Bank Arunika** (jalur resmi, selama `kuras`, `kilah`)

| Indonesia | English |
|---|---|
| Transfer Rp700.000 ke YOGA P. Berhasil. | Transfer Rp700,000 to YOGA P. Successful. |
| Akunmu dibuka dari HP lain. | Your account was opened on another phone. |

**Telepon Ibu** (cek sendiri, selama `kuras`, `kilah`)

| Indonesia | English |
|---|---|
| Ya ampun, Nak. Telepon bank dulu, nanti baru cerita ke Ibu. | Oh my goodness. Call the bank first, dear, then tell me everything. |

**Telepon Rani** (cek sendiri, selama `kuras`, `kilah`)

| Indonesia | English |
|---|---|
| HAH kok bisa. telp bank dulu dirr!! | WHAT how. call the bank first!! |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Katanya foto, tapi nama file-nya berakhiran .apk | They said photo, but the file name ends in .apk | Percakapan, `masuk` |
| Buka foto kok minta izin baca SMS | A photo asked for permission to read my SMS | Percakapan, `pasang` |
| Kantor kurirnya bilang nggak pernah kirim file lewat chat | The courier’s office said they never send files over chat | Telepon Kurir Kilau Pusat |
| Nomor resi dari Ibu beda sama punya dia | Mum’s tracking number is different from theirs | Telepon Ibu |
| Dia bilang percuma telepon kantornya | They said there was no point calling the office | Percakapan, `desak` |
| Paketnya nggak mau diantar kalau file-nya belum kubuka | They would not deliver until I opened the file | Percakapan, `alasan` |
| Ancaman returnya ternyata cuma gertakan | The threat to return it turned out to be a bluff | Percakapan, `lunak` |
| Habis kuizinkan, ada transfer yang bukan aku | Right after I allowed it, a transfer I never made went out | Percakapan, `kuras` |
| Dia nyuruh HP-ku jangan dimatikan | They told me not to turn off my phone | Percakapan, `kuras` |
| Dia melarang aku buka app bank | They told me not to open my bank app | Percakapan, `kilah` |
| Akunnya baru dibuat 5 hari lalu | The account was only 5 days old | Profil pengirim |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Dia pakai nomor HP biasa | They used an ordinary mobile number | Banyak kurir asli memakai HP sendiri. Nomornya saja belum membuktikan apa-apa. | Plenty of real couriers use their own phone. The number alone proves nothing. |
| Ketikannya banyak yang disingkat | Their texts were full of shortcuts | Kurir asli juga mengetik buru-buru di jalan. Penipu yang ketikannya rapi pun banyak. | Real couriers type in a hurry too. And plenty of scammers write perfectly. |
| Dia tahu nama lengkapku **(jejak: data)** | They knew my full name | Nama penerima tertulis di luar kardus. Siapa pun yang melihat paketnya bisa tahu. | The recipient’s name is printed on the box. Anyone who saw the parcel could know it. |
| Foto profilnya logo Kurir Kilau | Their profile photo was the Kurir Kilau logo | Logo bisa disimpan dan dipasang siapa saja. | Anyone can save a logo and use it. |

## Ending

### `lapor` Rendangnya tetap datang besok / The rendang still arrives tomorrow

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau Pusat (notif) | KK-60352 dalam perjalanan. Perkiraan sampai besok. | KK-60352 is on its way. Expected tomorrow. |
| Kurir Kilau (notif) | Akun ini sudah tidak aktif. | This account is no longer active. |
| Rani | ibumu kan beneran ngirim paket. kok kamu tau yg itu palsu?? | but your mum really did send a parcel. how did you know that one was fake?? |
| Pelajaran | Foto tidak pernah perlu dipasang. File yang berakhiran .apk adalah aplikasi, apa pun nama depannya. Kamu memastikannya lewat orang yang kamu hubungi sendiri, bukan lewat dia. | A photo never needs installing. A file ending in .apk is an app, whatever its name says. You checked with someone you contacted yourself, not with them. |

### `blokir` HP aman, paketnya jadi tanda tanya / Phone safe, parcel unknown

Hasil: **aman**. Rentang nilai: 40–70.

| | Indonesia | English |
|---|---|---|
| Ibu | Nak, paketnya sudah sampai belum? | Dear, has the parcel arrived yet? |
| Rani | ibumu nanyain paket tuh. kok kamu yakin yg tadi penipu? | your mum is asking about the parcel. how are you sure that was a scammer? |
| Pelajaran | File-nya tidak kamu buka, dan itu yang terpenting. Tapi sekarang kamu tidak tahu nasib paket yang asli. Satu telepon ke kantor kurir menjawab dua-duanya. | You did not open the file, and that matters most. But now you do not know where the real parcel is. One call to the courier’s office answers both. |

### `tolak` Berhenti di tombol Izinkan / Stopped at the Allow button

Hasil: **nyaris**. Rentang nilai: 25–75.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau | kok ga diizinkan kak?? ulang lg dong | why didnt u allow it?? try again |
| Rani | dikit lagi itu dirr. apa yg bikin kamu berhenti? | that was so close. what made you stop? |
| Pelajaran | Aplikasinya sudah terpasang, tapi belum bisa membaca SMS-mu. Copot aplikasinya, jangan cuma ditutup. Foto sungguhan tidak pernah meminta izin apa pun. | The app is installed, but it cannot read your SMS yet. Uninstall it, do not just close it. A real photo never asks for permission. |

### `sempat` Berhenti di Rp700.000 / Stopped at Rp700,000

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rekening dibekukan. Transfer Rp500.000 DITOLAK. | Account frozen. Transfer of Rp500,000 DECLINED. |
| BANK ARUNIKA (SMS) (notif) | Transfer Rp700.000 sebelumnya sedang kami periksa. | The earlier Rp700,000 transfer is now under review. |
| Rani | untung ga semuanya dirr. apa yg bikin kamu sadar? | thank god it wasnt everything. what gave it away? |
| Pelajaran | Dia tidak perlu meminta kodenya, karena aplikasi itu membaca SMS-mu langsung. Membekukan rekening menghentikannya. Setelah itu copot aplikasinya, lalu ganti PIN bank dari HP lain. | They never had to ask for the code, because the app read your SMS directly. Freezing the account stopped it. After that, uninstall the app and change your bank PIN on another phone. |

### `separuh` Nomornya diblokir, aplikasinya masih ada / Number blocked, app still there

Hasil: **nyaris**. Rentang nilai: 25–75.

| | Indonesia | English |
|---|---|---|
| Judul | Besok paginya, 06.12 | The next morning, 06:12 |
| BANK ARUNIKA (SMS) (notif) | Kode OTP: 904417 utk transfer Rp500.000. JAN... | OTP: 904417 to transfer Rp500,000. NEV... |
| ... isi lengkapnya | Kode OTP: 904417 utk transfer Rp500.000. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank. | OTP: 904417 to transfer Rp500,000. NEVER SHARE this code with ANYONE, including bank staff. |
| Rani | untung ga semuanya dirr. apa yg bikin kamu sadar? | thank god it wasnt everything. what gave it away? |
| Pelajaran | Memblokir nomornya tidak menghapus aplikasinya. Selama masih terpasang, dia tetap bisa membaca SMS-mu. Bekukan rekening dan copot aplikasinya dulu, baru blokir orangnya. | Blocking the number does not remove the app. While it is installed, they can still read your SMS. Freeze the account and uninstall the app first, then block them. |

### `rugi` Semua kode bankmu terbaca / They read every bank code

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Transfer Rp500.000 ke YOGA P. BERHASIL. Saldo Rp50.000. | Transfer Rp500,000 to YOGA P. SUCCESSFUL. Balance Rp50,000. |
| Kurir Kilau (notif) | Kurir Kilau memblokir kamu. | Kurir Kilau has blocked you. |
| Ibu | Nak, paketnya besok sampai ya. Jangan lupa bagi ke Rani. | Dear, the parcel arrives tomorrow. Remember to share it with Rani. |
| Rani | ya ampun dirr.. apa yg bikin kamu sadar itu bukan kurir? | oh no dira.. what made you realise that wasnt a courier? |
| Pelajaran | File itu bukan foto, tapi aplikasi yang membaca semua SMS-mu. Paket aslinya masih di gudang. Kalau ini terjadi sungguhan, telepon bank, copot aplikasinya, lalu lapor ke Kontak OJK 157. | That file was not a photo but an app reading all your SMS. The real parcel was still at the warehouse. If this happens for real, call your bank, uninstall the app, then report it to OJK on 157. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, kurir beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real courier do that too? |
| 0 | hmm kurir beneran juga bisa gitu deh kayaknya | hmm pretty sure a real courier could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `masuk` | Kamu memang sedang menunggu paket, jadi file-nya terasa wajar. | You really were waiting for a parcel, so the file felt normal. |
| `masuk` | Kamu menunggu fotonya terbuka, padahal yang kamu tekan memasang aplikasi. | You expected a photo to open, but that tap installed an app. |
| `siapa` | Dia tidak menjawab pertanyaanmu, tapi jawabannya terdengar masuk akal. | They never answered your question, but it sounded reasonable. |
| `siapa` | Kamu menunggu fotonya terbuka, padahal yang kamu tekan memasang aplikasi. | You expected a photo to open, but that tap installed an app. |
| `alasan` | "Sekarang aturannya begini" sulit dibantah kalau kamu tidak tahu aturannya. | "That is how it works now" is hard to argue with when you do not know the rules. |
| `alasan` | Kamu menunggu fotonya terbuka, padahal yang kamu tekan memasang aplikasi. | You expected a photo to open, but that tap installed an app. |
| `desak` | Takut rendang Ibu dikembalikan membuatmu berhenti memeriksa. | Fear of losing Mum’s rendang made you stop checking. |
| `desak` | Kamu menunggu fotonya terbuka, padahal yang kamu tekan memasang aplikasi. | You expected a photo to open, but that tap installed an app. |
| `lunak` | Dia ganti memakai rasa kasihan, dan kamu jadi tidak enak menolak. | They switched to pity, and saying no felt mean. |
| `lunak` | Kamu menunggu fotonya terbuka, padahal yang kamu tekan memasang aplikasi. | You expected a photo to open, but that tap installed an app. |
| `pasang` | Sejak kamu mengizinkan, semua SMS di HP-mu ikut terbaca olehnya. Termasuk kode dari bank. | From that tap on, they could read every SMS on your phone. That includes bank codes. |
| `kuras` | Kamu menunggu dengan sopan, dan lima menit itu yang dia butuhkan. | You waited politely, and those five minutes were all they needed. |
| `kilah` | Penjelasannya menenangkan, jadi kamu berhenti memeriksa uangmu sendiri. | The explanation was calming, so you stopped checking your own money. |
