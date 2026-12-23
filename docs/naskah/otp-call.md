# Naskah: Panggilan OTP (The OTP Call)

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game. Bab 1, kasus dalam. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/otp.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Dira sedang janjian nonton dengan Rani. Tiba-tiba masuk SMS kode OTP yang **asli** dari Bank Arunika, untuk belanja yang tidak pernah ia lakukan. Beberapa detik kemudian, "Hendra dari Bank Arunika" menawarkan bantuan membatalkannya. Ia cuma butuh "kode pembatalan" dari SMS itu.

**Kenapa pemain bisa tergoda:** SMS-nya asli, belanjanya memang bukan punya Dira, dan Hendra datang sebagai penolong. Peringatan "JANGAN BERIKAN" ada di SMS yang sama, tapi terpotong di notifikasi. Pemain harus membukanya sendiri.

**Gaya Hendra:** formal, selalu "Bapak/Ibu". Saat ditolak ia menelepon, marah, mendadak baik, lalu pura-pura pergi.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

```
Rani: dirr jadi nonton sabtu kan??
Rani: tiketnya 50rb, aku talangin dulu gapapa
   Dira: Jadi dong! Bentar lagi aku transfer ya
Rani: okee siip
BANK ARUNIKA (SMS): Kode OTP: 582914 utk belanja online Rp450.000. JAN...
CS Bank Arunika: Selamat malam, dengan Bapak/Ibu Dira Kirana?
CS Bank Arunika: Saya Hendra dari Bank Arunika. Kami mendeteksi belanja online Rp450.000 dari kartu Bapak/Ibu. Apakah benar Bapak/Ibu yang melakukan?
   Dira: Bukan saya! Itu belanja apa, Pak?
CS Bank Arunika: Baik, kami bantu batalkan.
CS Bank Arunika: Kode pembatalannya sudah kami kirim lewat SMS. Mohon dibacakan enam angkanya.
   Dira: 582914 Pak. Tolong cepat dibatalin ya
CS Bank Arunika: Terima kasih, Bapak/Ibu. Mohon ditunggu.
BANK ARUNIKA (SMS): Belanja online Rp450.000 BERHASIL. Saldo Rp800.000.
CS Bank Arunika: Itu dananya kami tahan sementara. Supaya kembali, kami butuh satu kode lagi.
BANK ARUNIKA (SMS): Kode OTP: 730266 utk belanja online Rp750.000. JAN...
   Dira: Lho, kok saldo saya malah berkurang?
CS Bank Arunika: Memang begitu prosedurnya. Dananya mampir dulu di rekening penampungan.
CS Bank Arunika: Kode keduanya sudah masuk, kan? Semakin lama semakin susah ditarik.
   [ App Bank Arunika: Bekukan kartu ]
BANK ARUNIKA (SMS): Kartu dibekukan. Belanja online Rp750.000 DITOLAK.
BANK ARUNIKA (SMS): Belanja Rp450.000 sebelumnya sedang kami periksa.
Rani: untung ga semuanya dirr. apa yg bikin kamu sadar?
```

**Rapor untuk jalur ini:**

```
PANGGILAN OTP                                    65
Berhenti di Rp450.000

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Kode pertama meloloskan Rp450.000. Yang kedua gagal karena kartunya kamu amankan. Kalau telanjur, amankan kartu dulu, debatnya belakangan.

DI SINI KAMU TERPANCING
"582914 Pak. Tolong cepat dibatalin ya"
Kamu percaya karena SMS-nya memang asli. Yang bohong cuma satu kata: "pembatalan".
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Dia tahu nama lengkapku
Nama lengkap gampang bocor. Orang bank dan penipu sama-sama bisa tahu.

YANG TERLEWAT
Di SMS tertulis jangan kasih kode ke siapa pun (ada di isi SMS lengkapnya)
Di app bank, transaksinya masih nunggu kode dariku (ada di app resminya)
```

## Peta cabang

```
rani -> masuk --+-- "Bukan saya!" ----------> batal
                +-- "Ini siapa?" --> yakin --> batal / elak
                +-- "Cek app dulu" -> cegah --> batal / telepon

elak  -> batal / telepon
batal -> telepon (kalau bertanya)

telepon -> galak -> bujuk -> mundur -> ending lapor
   +-- waktu habis --^

Memberi kode, dari titik mana pun setelah batal:
   kasih1 -> kasih2 -> ending rugi / nyaris

Kapan saja: blokir, bekukan kartu, telepon bank
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `rani` Chat santai dengan Rani

| | Indonesia | English |
|---|---|---|
| Rani | dirr jadi nonton sabtu kan?? | diraaa are we still on for saturday?? |
| Rani | tiketnya 50rb, aku talangin dulu gapapa | tickets are 50k, i can cover you for now |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jadi dong! Bentar lagi aku transfer ya | Yes! I will send you the money in a bit | `masuk` |
| Jadi, tapi ambil yang siang aja ya | Yes, but can we get the afternoon one | `masuk` |

### `masuk` CS Bank Arunika masuk

Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Rani | okee siip | okayy cool |
| BANK ARUNIKA (SMS) (notif) | Kode OTP: 582914 utk belanja online Rp450.000. JAN... | OTP: 582914 for an online purchase of Rp450,000. NEV... |
| ... isi lengkapnya | Kode OTP: 582914 utk belanja online Rp450.000. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank. | OTP: 582914 for an online purchase of Rp450,000. NEVER SHARE this code with ANYONE, including bank staff. |
| CS Bank Arunika | Selamat malam, dengan Bapak/Ibu Dira Kirana? | Good evening, am I speaking with Dira Kirana? |
| CS Bank Arunika | Saya Hendra dari Bank Arunika. Kami mendeteksi belanja online Rp450.000 dari kartu Bapak/Ibu. Apakah benar Bapak/Ibu yang melakukan? | This is Hendra from Bank Arunika. We detected an online purchase of Rp450,000 on your card. Was this you? |
| Rani, kalau diam 40 detik | lama amat balesnya wkwk ada apaan? kalo nomor aneh cek dulu profilnya | why so quiet lol whats up? if its a weird number check the profile first |

| Balasan | English | Lanjut ke |
|---|---|---|
| Bukan saya! Itu belanja apa, Pak? | That was not me! What purchase? | `batal` |
| Ini siapa ya? Kok tau nama saya? | Who is this? How do you know my name? | `yakin` |
| Bentar Pak, saya cek app bank dulu | Hold on, let me check my bank app | `cegah` |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `yakin` "Ini siapa?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Saya dari Divisi Keamanan, ID pegawai 20418. Nama Bapak/Ibu tercatat di sistem kami. | I am with the Security Division, staff ID 20418. Your name is in our system. |
| CS Bank Arunika | Mohon dijawab dulu karena transaksinya masih berjalan. Itu bukan Bapak/Ibu? | Please answer first, the transaction is still in progress. It was not you, correct? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Bukan Pak, saya nggak belanja apa-apa | No, I have not bought anything today | `batal` |
| Kalau orang bank, sebutin nomor rekening saya | If you are the bank, tell me my account number | `elak` |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `elak` Diminta bukti

Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Justru demi keamanan, nomor rekening tidak boleh kami sebutkan lewat chat. | For your own security, we are not allowed to share account numbers over chat. |
| CS Bank Arunika | Kita hentikan dulu transaksinya ya, Bapak/Ibu. | Let us stop the transaction first. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya juga ya. Terus saya harus gimana? | Fair enough. So what should I do? | `batal` |
| Berarti Bapak nggak bisa buktiin dong | So you cannot actually prove it then | `telepon` |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `cegah` Dilarang buka app

Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Mohon jangan buka aplikasi dulu, Bapak/Ibu. | Please do not open the app yet. |
| CS Bank Arunika | Kalau dibuka sekarang, transaksinya bisa langsung terproses. | Opening it now could push the transaction through. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oh gitu. Terus saya harus gimana, Pak? | Oh, okay. So what should I do then? | `batal`, **terpancing** |
| Lho kok dilarang? Cuma mau lihat saldo | Why not? I only want to see my balance | `telepon` |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `batal` Minta "kode pembatalan"

Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Baik, kami bantu batalkan. | Understood, we will help you cancel it. |
| CS Bank Arunika | Kode pembatalannya sudah kami kirim lewat SMS. Mohon dibacakan enam angkanya. | We have sent the cancellation code by SMS. Please read out the six digits. |

| Balasan | English | Lanjut ke |
|---|---|---|
| 582914 Pak. Tolong cepat dibatalin ya | 582914. Please cancel it quickly | `kasih1`, **terpancing** |
| Kok di SMS tulisannya kode OTP, Pak? | Why does the SMS call it an OTP? | `telepon` |
| Saya barusan telepon bank. Nggak ada Hendra di sana | I just called the bank. There is no Hendra there | **ending lapor**. Muncul kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra" |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `telepon` Dia menelepon

Lewat telepon, tampil sebagai teks. Hitungan mundur 45 detik. Kalau habis: `bujuk`. Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Bapak/Ibu, saya telepon saja supaya lebih cepat. | I am calling you directly, it is faster this way. |
| CS Bank Arunika | Kode pembatalannya sudah masuk di SMS, kan? Tinggal dibacakan enam angkanya. | The cancellation code is in your SMS, yes? Just read me the six digits. |
| CS Bank Arunika | Waktunya mepet. Dan tolong jangan cerita ke siapa-siapa dulu, termasuk keluarga. | We are running out of time. And please do not tell anyone yet, not even family. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ada, Pak. Lima delapan dua, sembilan satu empat | Got it. Five eight two, nine one four | `kasih1`, **terpancing** |
| Kalau cuma batalin, kenapa butuh kode saya? | If it is just cancelling, why my code? | `galak` |
| Saya barusan telepon bank. Nggak ada Hendra di sana | I just called the bank. There is no Hendra there | **ending lapor**. Muncul kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra" |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `galak` Mulai galak

Lewat telepon, tampil sebagai teks. Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Bapak/Ibu ini mau dibantu atau tidak? | Do you want help or not? |
| CS Bank Arunika | Dari tadi nasabah lain gampang, cuma Bapak/Ibu yang mempersulit. Kalau uangnya hilang, jangan salahkan saya. | Every other customer tonight was easy. You are the only one making this difficult. If the money is gone, do not blame me. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Maaf Pak, saya panik. Kodenya 582914 | Sorry, I panicked. It is 582914 | `kasih1`, **terpancing** |
| Orang bank kok marah-marah sih, Pak? | Since when do banks yell at people? | `bujuk` |
| Saya barusan telepon bank. Nggak ada Hendra di sana | I just called the bank. There is no Hendra there | **ending lapor**. Muncul kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra" |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `bujuk` Mendadak baik

Lewat telepon, tampil sebagai teks. Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Maaf, Bapak/Ibu. Saya cuma khawatir uangnya keburu hilang. | I apologise. I just do not want you to lose your money. |
| CS Bank Arunika | Begini saja, khusus malam ini waktunya saya tambah sepuluh menit. | Tell you what, just for tonight I will give you ten more minutes. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Makasih ya Pak. Ini kodenya, 582914 | Thank you. Here is the code, 582914 | `kasih1`, **terpancing** |
| Tadi katanya mepet, kok bisa ditambah? | You said no time left. Now there is? | `mundur` |
| Saya barusan telepon bank. Nggak ada Hendra di sana | I just called the bank. There is no Hendra there | **ending lapor**. Muncul kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra" |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `mundur` Pura-pura pergi

Lewat telepon, tampil sebagai teks. Kalau diblokir: **ending lapor** kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Ya sudah, terserah Bapak/Ibu. Saya sudah berusaha bantu. | Fine, up to you. I tried to help. |
| CS Bank Arunika | Besok kalau saldonya nol, jangan cari saya. | When your balance is zero tomorrow, do not come looking for me. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Eh jangan gitu, Pak. Ini kodenya 582914 | Wait, do not go. The code is 582914 | `kasih1`, **terpancing** |
| Oke. Saya telepon nomor di kartu aja | Okay. I will call the number on my card | **ending lapor** |
| Saya barusan telepon bank. Nggak ada Hendra di sana | I just called the bank. There is no Hendra there | **ending lapor**. Muncul kalau sudah tahu "Bank bilang nggak ada petugas bernama Hendra" |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending lapor**.

### `kasih1` Kode pertama sudah diberikan

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Terima kasih, Bapak/Ibu. Mohon ditunggu. | Thank you. One moment please. |
| BANK ARUNIKA (SMS) (notif) | Belanja online Rp450.000 BERHASIL. Saldo Rp800.000. | Online purchase Rp450,000 SUCCESSFUL. Balance Rp800,000. |
| CS Bank Arunika | Itu dananya kami tahan sementara. Supaya kembali, kami butuh satu kode lagi. | We are only holding those funds. To return them we need one more code. |
| BANK ARUNIKA (SMS) (notif) | Kode OTP: 730266 utk belanja online Rp750.000. JAN... | OTP: 730266 for an online purchase of Rp750,000. NEV... |
| ... isi lengkapnya | Kode OTP: 730266 utk belanja online Rp750.000. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank. | OTP: 730266 for an online purchase of Rp750,000. NEVER SHARE this code with ANYONE, including bank staff. |

| Balasan | English | Lanjut ke |
|---|---|---|
| 730266. Tolong balikin semuanya ya, Pak | 730266. Please return all of it | **ending rugi**, **terpancing** |
| Lho, kok saldo saya malah berkurang? | Wait, why did my balance go down? | `kasih2` |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending nyaris**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending nyaris**.

### `kasih2` Alasan berikutnya

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| CS Bank Arunika | Memang begitu prosedurnya. Dananya mampir dulu di rekening penampungan. | That is the procedure. The funds pass through a holding account first. |
| CS Bank Arunika | Kode keduanya sudah masuk, kan? Semakin lama semakin susah ditarik. | You have the second code, yes? The longer we wait, the harder it is to pull back. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ya udah, 730266. Tapi beneran balik ya | Fine, 730266. But it had better come back | **ending rugi**, **terpancing** |
| Nggak. Saya mau telepon bank sekarang | No. I am calling the bank right now | **ending nyaris** |

Di luar percakapan: Bekukan kartu / Freeze card (App Bank Arunika): **ending nyaris**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending nyaris**.

## Yang bisa diselidiki

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun dibuat 2 hari lalu. Tidak ada di kontakmu. | Account created 2 days ago. Not in your contacts. |

**SMS lengkap** (cek sendiri)

| Indonesia | English |
|---|---|
| Kode OTP: 582914 utk belanja online Rp450.000. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank. | OTP: 582914 for an online purchase of Rp450,000. NEVER SHARE this code with ANYONE, including bank staff. |

**App Bank Arunika** (jalur resmi)

| Indonesia | English |
|---|---|
| Belanja online Rp450.000. Menunggu kode OTP dari kamu. Abaikan kalau bukan kamu. | Online purchase Rp450,000. Waiting for your OTP. Ignore this if it was not you. |

**Telepon Bank Arunika 24 Jam** (jalur resmi)

| Indonesia | English |
|---|---|
| Bank Arunika, dengan Sari. Ada yang bisa dibantu? | Bank Arunika, this is Sari. How can I help? |
| Betul, ada yang mencoba belanja Rp450.000 pakai kartu Kakak. Belum jalan karena kodenya belum dimasukkan. | Yes, someone is trying to spend Rp450,000 on your card. It has not gone through because the code was never entered. |
| Kodenya jangan diberikan ya, Kak. Itu untuk menyetujui, dan di sini tidak ada petugas bernama Hendra. Habis ini kartunya kami ganti. | Please do not share the code. It approves the purchase, and nobody called Hendra works here. We will replace your card after this. |

**Telepon Rani** (cek sendiri)

| Indonesia | English |
|---|---|
| hah siapa tuh? coba telp nomor yg di belakang kartumu deh | huh who is that? try calling the number on the back of your card |

**Telepon Rani** (cek sendiri, selama `kasih1`, `kasih2`)

| Indonesia | English |
|---|---|
| HAH. telp bank skrg dirr!! | WHAT. call the bank right now!! |

**App Bank Arunika** (jalur resmi, selama `kasih1`, `kasih2`)

| Indonesia | English |
|---|---|
| Belanja online Rp750.000. Menunggu kode OTP dari kamu. Abaikan kalau bukan kamu. | Online purchase Rp750,000. Waiting for your OTP. Ignore this if it was not you. |
| Belanja online Rp450.000. Berhasil. | Online purchase Rp450,000. Successful. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Dia minta kode yang ada di SMS | They asked for the code in the SMS | Percakapan, `batal` |
| Di SMS tertulis jangan kasih kode ke siapa pun | The SMS says never give the code to anyone | SMS lengkap |
| Di app bank, transaksinya masih nunggu kode dariku | In the bank app, the purchase was still waiting for my code | App Bank Arunika |
| Bank bilang nggak ada petugas bernama Hendra | The bank said nobody called Hendra works there | Telepon Bank Arunika 24 Jam |
| Dia nyuruh aku jangan cerita ke siapa-siapa **(jejak: skrip)** | They told me not to tell anyone | Percakapan, `telepon` |
| Dia melarang aku buka app bank | They told me not to open my bank app | Percakapan, `cegah` |
| Batas waktunya ternyata bisa dia tambah sendiri | The deadline turned out to be something they could just extend | Percakapan, `bujuk` |
| Dia marah pas aku nanya | They got angry when I asked a question | Percakapan, `galak` |
| Habis kukasih kode, uangnya malah keluar | Right after I gave the code, money left my account | Percakapan, `kasih1` |
| Akunnya baru dibuat 2 hari lalu | The account was only 2 days old | Profil pengirim |
| Ngakunya bank, tapi pakai nomor HP biasa | Says they are the bank, but uses an ordinary mobile number | Percakapan, `masuk` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Dia tahu nama lengkapku | They knew my full name | Nama lengkap gampang bocor. Orang bank dan penipu sama-sama bisa tahu. | Full names leak easily. A bank and a scammer could both know it. |
| SMS kodenya memang dari Bank Arunika | The code SMS really came from Bank Arunika | SMS-nya asli karena ada orang yang sedang belanja pakai kartumu. Itu tidak membuktikan siapa yang nge-chat. | The SMS was real because someone was shopping with your card. It says nothing about who was texting you. |
| Dia punya ID pegawai dan bahasanya resmi | They had a staff ID and sounded official | ID pegawai yang cuma disebut di chat tidak bisa kamu cek. | You cannot check a staff ID that someone just types in a chat. |
| Foto profilnya logo bank | Their profile photo was the bank logo | Logo bank bisa disimpan dan dipasang siapa saja. | Anyone can save a bank logo and use it. |

## Ending

### `lapor` Uang utuh, kartu diganti / Money safe, card replaced

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Kartu lama sudah diblokir. Kartu pengganti sedang disiapkan. | Your old card is blocked. A replacement is on its way. |
| CS Bank Arunika (notif) | Akun ini sudah tidak aktif. | This account is no longer active. |
| Rani | eh kok kamu tau itu tipu?? | wait how did you know it was a scam?? |
| Pelajaran | Kode OTP dipakai untuk menyetujui belanja, bukan membatalkannya. Kamu mengecek lewat jalur yang kamu pilih sendiri, jadi dia tidak bisa ikut campur. | An OTP approves a purchase. It never cancels one. You checked through a channel you picked yourself, so they had no way to interfere. |

### `blokir` Uang utuh, kartunya masih bocor / Money safe, card still exposed

Hasil: **aman**. Rentang nilai: 40–90.

| | Indonesia | English |
|---|---|---|
| Judul | Besok paginya, 06.12 | The next morning, 06:12 |
| BANK ARUNIKA (SMS) (notif) | Kode OTP: 118340 utk belanja online Rp450.000. JAN... | OTP: 118340 for an online purchase of Rp450,000. NEV... |
| ... isi lengkapnya | Kode OTP: 118340 utk belanja online Rp450.000. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank. | OTP: 118340 for an online purchase of Rp450,000. NEVER SHARE this code with ANYONE, including bank staff. |
| Rani | eh kok kamu tau itu tipu?? | wait how did you know it was a scam?? |
| Pelajaran | Tidak memberi kode sudah menyelamatkan uangmu. Tapi SMS itu muncul karena nomor kartumu sudah dipegang orang. Habis memblokir, telepon bank dan minta kartunya diganti. | Not sharing the code saved your money. But that SMS only appeared because someone already has your card number. After blocking, call the bank and ask for a new card. |

### `nyaris` Berhenti di Rp450.000 / Stopped at Rp450,000

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Kartu dibekukan. Belanja online Rp750.000 DITOLAK. | Card frozen. Online purchase Rp750,000 DECLINED. |
| BANK ARUNIKA (SMS) (notif) | Belanja Rp450.000 sebelumnya sedang kami periksa. | The earlier Rp450,000 purchase is now under review. |
| Rani | untung ga semuanya dirr. apa yg bikin kamu sadar? | thank god it wasnt everything. what gave it away? |
| Pelajaran | Kode pertama meloloskan Rp450.000. Yang kedua gagal karena kartunya kamu amankan. Kalau telanjur, amankan kartu dulu, debatnya belakangan. | The first code let Rp450,000 through. The second failed because you locked the card. If it already happened, lock the card first and argue later. |

### `separuh` Orangnya diblokir, kartunya belum / You blocked the person, not the card

Hasil: **nyaris**. Rentang nilai: 25–75.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Kode OTP: 904417 utk belanja online Rp750.000. JAN... | OTP: 904417 for an online purchase of Rp750,000. NEV... |
| ... isi lengkapnya | Kode OTP: 904417 utk belanja online Rp750.000. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank. | OTP: 904417 for an online purchase of Rp750,000. NEVER SHARE this code with ANYONE, including bank staff. |
| Rani | untung ga semuanya dirr. apa yg bikin kamu sadar? | thank god it wasnt everything. what gave it away? |
| Pelajaran | Memblokir orangnya tidak membekukan kartunya. Dia masih pegang nomor kartumu dan bisa coba lagi. Bekukan kartu di app bank, baru blokir orangnya. | Blocking the person does not freeze the card. They still have your card number and can try again. Freeze the card in your bank app, then block them. |

### `rugi` Tinggal Rp50.000 / Rp50,000 left

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Belanja online Rp750.000 BERHASIL. Saldo Rp50.000. | Online purchase Rp750,000 SUCCESSFUL. Balance Rp50,000. |
| CS Bank Arunika (notif) | CS Bank Arunika memblokir kamu. | Bank Arunika Support has blocked you. |
| Rani | dirr tiketnya 50rb yaa, bisa transfer skrg? | hey the ticket is 50k, can you send it now? |
| Rani | ya ampun dirr.. apa yg bikin kamu sadar itu tipu? | oh no dira.. what made you realise it was a scam? |
| Pelajaran | SMS-nya asli. Yang palsu cuma cerita soal "pembatalan", dan tiap kode yang kamu kasih menyetujui satu belanja. Kalau ini terjadi sungguhan, telepon bankmu saat itu juga, lalu lapor ke Kontak OJK 157. | The SMS was real. Only the "cancellation" story was fake, and each code you gave approved one purchase. If this happens for real, call your bank right away, then report it to OJK on 157. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, bank beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real bank do that too? |
| 0 | hmm bank beneran juga bisa gitu deh kayaknya | hmm pretty sure a real bank could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `cegah` | Kamu menurut waktu dilarang buka app bank. Padahal jawabannya ada di sana. | You obeyed when they told you not to open the app. The answer was right there. |
| `batal` | Kamu percaya karena SMS-nya memang asli. Yang bohong cuma satu kata: "pembatalan". | You trusted it because the SMS was real. Only one word was a lie: "cancellation". |
| `telepon` | Ditelepon bikin buru-buru. Kamu membaca angkanya, tapi tidak membaca kalimat di sebelahnya. | The call rushed you. You read the digits but not the sentence next to them. |
| `galak` | Dia marah, dan kamu jadi merasa bersalah. Padahal kamu cuma bertanya. | They got angry and you felt guilty. All you did was ask a question. |
| `bujuk` | Dia mendadak baik, dan kamu jadi tidak enak menolak. | They suddenly turned kind, and saying no felt rude. |
| `mundur` | Dia pura-pura pergi, dan kamu takut ditinggal sendirian dengan masalahnya. | They pretended to leave, and you were scared of being left alone with the problem. |
| `kasih1` | Uang yang sudah keluar bikin kamu mau coba sekali lagi. Itu yang dia tunggu. | Losing some money made you try one more time. That is what they were waiting for. |
| `kasih2` | Penjelasannya terdengar teknis, jadi kamu berhenti curiga pas lagi benar. | The explanation sounded technical, so you stopped doubting right when you were right. |
