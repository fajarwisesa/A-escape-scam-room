# Naskah: Email Verifikasi (The Verification Email)

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 2, kasus pendek. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/verifikasi.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Akun Bimo baru kembali setelah dibajak lewat tautan diamond. Malamnya Dira dan Bimo mendapat email yang sama: akun yang belum diverifikasi akan dihapus. Bimo yang asli panik dan mau mengisi passwordnya. Kali ini pemain harus menjaga dua akun.

**Kenapa pemain bisa tergoda:** emailnya menyebut kejadian yang baru saja dialami pemain, rapi, dan malah memperingatkan soal penipuan. Bimo juga mendesak, dan ia bukan penipu. Ia cuma takut. Kalau pemain melarang tanpa bukti, Bimo bertanya "tau dari mana?".

**Gaya penipunya:** resmi dan tenang, seperti petugas keamanan. Ia tidak pernah membalas, karena email cuma satu arah. Yang mendesak pemain justru temannya sendiri.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

```
Arena Senja (email): Verifikasi akunmu sebelum tengah malam
   | Halo, Pemain.
   | Banyak akun diambil orang lewat tautan diamond palsu. Untuk melindungi pemain lain, akun yang belum diverifikasi akan dihapus malam ini pukul 23.59.
   | Tekan tombol di bawah, lalu masukkan ID pemain dan password.
   | Waspada penipuan. Jangan pernah memberikan password ke siapa pun.
   | Tim Keamanan Arena Senja
   | [ Verifikasi akun ]
Bimo: dir, lo dapet email dari arena senja ga?
Bimo: gue dapet. katanya yg belum verifikasi mau dihapus akunnya
   Dira: Dapet juga. Gue verif sekarang deh
Arena Senja: Verifikasi akun
Arena Senja: Masuk untuk memastikan akun ini milikmu.
Arena Senja: ID pemain
Arena Senja: Password
   [ Masuk dan verifikasi ]
ARENA SENJA: Akunmu baru saja dibuka dari HP lain. Bukan kamu? Ganti password lewat app.
Bimo: gue juga udah
Bimo: tulisannya tunggu 10 menit, jangan buka app dulu. punya lo juga?
   Dira: Kok malah nggak boleh buka app?
Bimo: katanya biar datanya ga bentrok. gue sih nurut aja
   Dira: Nggak. Ganti password lo sekarang
ARENA SENJA: Password diganti. Semua HP lain sudah dikeluarkan.
Bimo: punya gue juga udah gue ganti. nyaris banget dir
Rani: hah kamu sempet isi passwordnya?? apa yg bikin kamu sadar?
```

**Rapor untuk jalur ini:**

```
EMAIL VERIFIKASI                                 65
Password diganti tepat waktu

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Kamu dilarang membuka app karena di sanalah peringatan aslinya muncul. Kamu tetap membukanya dan mengganti password sebelum terkunci di luar. Kalau password itu dipakai di tempat lain, ganti juga di sana.

DI SINI KAMU TERPANCING
"Dapet juga. Gue verif sekarang deh"
Emailnya menyebut kejadian yang baru kamu alami, jadi rasanya pasti asli.
[ Ulang dari sini ]
Kamu menekan "Masuk dan verifikasi"
Akunmu terasa terancam dan halamannya mirip yang asli, jadi kamu tidak membaca alamat di atasnya.
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Emailnya malah ngingetin soal penipuan
Penipu juga bisa menulis nasihat keamanan. Kalimat itu dipasang supaya kamu percaya.

YANG TERLEWAT
Di app gamenya nggak ada yang perlu diverifikasi (ada di app resminya)
Tombolnya ke com-hadiah.site, sama kayak situs diamond palsu itu (terlihat kalau tautan atau file-nya diketuk)
```

## Peta cabang

```
surat -> desak --+-- "Tahan dulu", sudah mengecek --> ending aman
                 +-- "Tahan dulu", belum mengecek --> yakin
                 +-- "Terserah lo" -----------------> ending diam

yakin --+-- mengecek, lalu "Gue barusan cek" --> ending aman
        +-- "Baru perasaan gue" ---------------> ending diam

Membuka halamannya:
   web --+-- tutup ---------> balik --> ending aman / diam
         +-- isi password --> proses -> sadar --> ending rebut / rugi

Kapan saja: hapus emailnya, atau ganti password lewat app setelah terisi
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `surat` Dua email yang sama

Kalau emailnya dihapus: **ending diam**.

| | Indonesia | English |
|---|---|---|
| Arena Senja (email) | Verifikasi akunmu sebelum tengah malam | Verify your account before midnight |
| ... isi lengkapnya | Halo, Pemain.<br>Banyak akun diambil orang lewat tautan diamond palsu. Untuk melindungi pemain lain, akun yang belum diverifikasi akan dihapus malam ini pukul 23.59.<br>Tekan tombol di bawah, lalu masukkan ID pemain dan password.<br>Waspada penipuan. Jangan pernah memberikan password ke siapa pun.<br>Tim Keamanan Arena Senja | Hello, Player.<br>Many accounts have been stolen through fake diamond links. To protect other players, accounts that are not verified will be deleted tonight at 23:59.<br>Tap the button below, then enter your player ID and password.<br>Beware of scams. Never give your password to anyone.<br>Arena Senja Security Team |
| ... tombolnya | Verifikasi akun | Verify account |
| Bimo | dir, lo dapet email dari arena senja ga? | dir did you get an email from arena senja? |
| Bimo | gue dapet. katanya yg belum verifikasi mau dihapus akunnya | i did. says accounts that arent verified get deleted |

| Balasan | English | Lanjut ke |
|---|---|---|
| Dapet juga. Gue verif sekarang deh | Got it too. Verifying mine now | `web`, **terpancing** |
| Dapet. Itu beneran dari gamenya? | Got it. Is it really from them? | `desak` |
| Punya lo emailnya kayak gimana? | What does yours look like? | `desak` |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `desak` Bimo mau mengisi

Kalau emailnya dihapus: **ending diam**.

| | Indonesia | English |
|---|---|---|
| Bimo | ada logonya, rapi. malah diingetin jangan kasih password ke orang | its got the logo, looks proper. it even warns you not to share your password |
| Bimo | akun gue baru balik tadi pagi, masa ilang lagi. gue isi ya | i only got my account back this morning, im not losing it again. filling it in ok |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ya udah, gue isi punya gue juga | Fine, I am filling mine in too | `web`, **terpancing** |
| Tahan dulu, Bim. Itu kayaknya palsu | Hold on, Bim. I think it is fake | **ending aman** kalau sudah tahu "Di app gamenya nggak ada yang perlu diverifikasi" atau "Alamat pengirimnya bukan punya Arena Senja" atau "Tombolnya ke com-hadiah.site, sama kayak situs diamond palsu itu", selain itu `yakin` |
| Terserah lo, gue nggak ikutan | Up to you, I am staying out | **ending diam** |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `yakin` "Tau dari mana?"

Kalau emailnya dihapus: **ending diam**.

| | Indonesia | English |
|---|---|---|
| Bimo | tau dari mana? perasaan lo doang? | how do you know? just a feeling? |
| Bimo | 4 jam lagi dihapus dir. gue ga mau ambil resiko | 4 hours left dir. im not risking it |

| Balasan | English | Lanjut ke |
|---|---|---|
| Gue barusan cek. Itu bukan dari gamenya | I just checked. It is not from the game | **ending aman**. Muncul kalau sudah tahu "Di app gamenya nggak ada yang perlu diverifikasi" atau "Alamat pengirimnya bukan punya Arena Senja" atau "Tombolnya ke com-hadiah.site, sama kayak situs diamond palsu itu" |
| Iya sih, baru perasaan gue doang | Yeah, honestly just a feeling | **ending diam** |
| Bener juga. Gue isi juga deh, Bim | Fair point. I will fill mine in too | `web`, **terpancing** |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `web` Halaman verifikasi palsu

Halaman web tiruan. Isiannya sudah terisi, pemain tidak mengetik apa pun.

| | Indonesia | English |
|---|---|---|
| Judul | Verifikasi akun | Verify your account |
| Arena Senja | Masuk untuk memastikan akun ini milikmu. | Sign in to confirm that this account is yours. |
| Arena Senja (isian) | ID pemain | Player ID |
| Arena Senja (isian) | Password | Password |

| Balasan | English | Lanjut ke |
|---|---|---|
| Masuk dan verifikasi | Sign in and verify | `proses`, **terpancing** |
| Tutup halaman | Close this page | `balik` |

### `balik` Halaman ditutup

Kalau emailnya dihapus: **ending diam**.

| | Indonesia | English |
|---|---|---|
| Bimo | gimana, punya lo udah? | so, is yours done? |
| Bimo | gue udah di halamannya nih, tinggal pencet | im on the page now, one tap left |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan dipencet, dia minta password | Do not tap. It wants your password | **ending aman** |
| Belum, tadi gue tutup halamannya | Not yet, I closed the page | **ending diam** |

### `proses` Password sudah diisi

| | Indonesia | English |
|---|---|---|
| ARENA SENJA (notif) | Akunmu baru saja dibuka dari HP lain. Bukan kamu? Ganti password lewat app. | Your account was just opened on another phone. Not you? Change your password in the app. |
| Bimo | gue juga udah | did mine too |
| Bimo | tulisannya tunggu 10 menit, jangan buka app dulu. punya lo juga? | it says wait 10 minutes and dont open the app. yours too? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya, sama. Kita tunggu aja dulu | Same here. Let us just wait | **ending rugi**, **terpancing** |
| Kok malah nggak boleh buka app? | Why can we not open the app? | `sadar` |

Di luar percakapan: Ganti password / Change password (App Arena Senja): **ending rebut**.

### `sadar` "Kok malah nggak boleh buka app?"

| | Indonesia | English |
|---|---|---|
| Bimo | katanya biar datanya ga bentrok. gue sih nurut aja | says its so the data doesnt clash. im just doing what it says |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oh gitu. Ya udah, tunggu bareng | Oh, okay. We wait together then | **ending rugi**, **terpancing** |
| Nggak. Ganti password lo sekarang | No. Change your password, now | **ending rebut** |

Di luar percakapan: Ganti password / Change password (App Arena Senja): **ending rebut**.

## Yang bisa diselidiki

**Alamat pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: com-hadiah.site | Who owns this address: com-hadiah.site |

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: com-hadiah.site | Who owns this address: com-hadiah.site |
| Situs diamond palsu kemarin juga memakai alamat ini. | The fake diamond page used this address too. |

**App Arena Senja** (jalur resmi)

| Indonesia | English |
|---|---|
| Status akunmu: aman. Tidak ada yang perlu diverifikasi. | Your account status: fine. There is nothing to verify. |
| Beredar tautan diamond palsu di grup. Hadiah asli cuma ada di app ini. | Fake diamond links are going around in groups. Real prizes are only in this app. |

**App Arena Senja** (jalur resmi, selama `proses`, `sadar`)

| Indonesia | English |
|---|---|
| Akunmu dibuka dari HP lain, barusan. | Your account was opened on another phone just now. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Habis kuisi password, ada HP lain yang masuk ke akunku | Right after I typed my password, another phone was in my account | Percakapan, `proses` |
| Habis diisi, aku malah dilarang buka app gamenya | Once it was filled in, I was told not to open the game app | Percakapan, `proses` |
| Di app gamenya nggak ada yang perlu diverifikasi | The game app says there is nothing to verify | App Arena Senja |
| Tombolnya ke com-hadiah.site, sama kayak situs diamond palsu itu **(jejak: situs)** | The button leads to com-hadiah.site, same as that fake diamond page | Layar intip |
| Alamat pengirimnya bukan punya Arena Senja **(jejak: situs)** | The sender’s address does not belong to Arena Senja | Alamat pengirim |
| Emailnya nyuruh ngisi password lewat tombol | The email wanted my password through a button | Percakapan, `surat` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Emailnya malah ngingetin soal penipuan | The email even warned me about scams | Penipu juga bisa menulis nasihat keamanan. Kalimat itu dipasang supaya kamu percaya. | Scammers can write safety advice too. That line is there to make you trust them. |
| Emailnya rapi dan ada logonya | The email looked neat and had the logo | Logo dan susunannya bisa disalin dari email yang asli. | The logo and layout can be copied from a real email. |

## Ending

### `aman` Bimo nggak kena dua kali / Bimo did not get hit twice

Hasil: **aman**. Rentang nilai: 50–100.

| | Indonesia | English |
|---|---|---|
| Bimo | gila, bener. di app gamenya ga ada apa2 | wow youre right. theres nothing in the game app |
| Bimo | nyaris ilang dua kali akun gue | nearly lost my account twice |
| Rani | bimo bilang dia nyaris kena lagi lewat email. kok kamu tau itu palsu? | bimo says he almost got hit again, by email. how did you know it was fake? |
| Pelajaran | Email itu memakai ketakutan yang baru kalian alami. Kabar penting soal akun bisa kamu lihat sendiri di app-nya, jadi tombol di email tidak perlu disentuh. Bimo berhenti karena kamu bisa menyebutkan alasannya. | That email used a fear you had both just been through. You can see important account news in the app itself, so you never need the button in an email. Bimo stopped because you could tell him why. |

### `diam` Akunmu aman, akun Bimo hilang lagi / Yours is safe, Bimo’s is gone again

Hasil: **aman**. Rentang nilai: 40–90.

| | Indonesia | English |
|---|---|---|
| Bimo | dir, gue ke-logout lagi | dir, i got logged out again |
| Bimo | email itu palsu ya? | that email was fake wasnt it |
| Rani | bimo kena lagi tuh. kok kamu bisa ga ikutan? | they got bimo again. how come you didnt fall for it? |
| Pelajaran | Kamu tidak mengisi apa-apa, dan akunmu selamat. Tapi Bimo sedang takut, dan orang yang takut butuh bukti. Semenit membuka app gamenya sudah cukup untuk itu. | You filled in nothing, and your account is safe. But Bimo was scared, and scared people need proof. One minute in the game app would have given you some. |

### `rebut` Password diganti tepat waktu / Password changed just in time

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| ARENA SENJA (notif) | Password diganti. Semua HP lain sudah dikeluarkan. | Password changed. All other phones have been signed out. |
| Bimo | punya gue juga udah gue ganti. nyaris banget dir | changed mine too. that was so close dir |
| Rani | hah kamu sempet isi passwordnya?? apa yg bikin kamu sadar? | wait you actually typed your password?? what made you realise? |
| Pelajaran | Kamu dilarang membuka app karena di sanalah peringatan aslinya muncul. Kamu tetap membukanya dan mengganti password sebelum terkunci di luar. Kalau password itu dipakai di tempat lain, ganti juga di sana. | They told you to stay out of the app because that is where the real warning shows up. You opened it anyway and changed your password before they locked you out. If you use that password anywhere else, change it there too. |

### `rugi` Sepuluh menit kemudian / Ten minutes later

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| ARENA SENJA (notif) | Password akunmu baru saja diganti dari HP lain. | Your password was just changed on another phone. |
| Bimo | dir gue ke-logout. lo juga? | dir im logged out. you too? |
| Rani | ya ampun dirr.. kapan kamu sadar itu palsu? gara2 apa? | oh no dira.. when did you realise it was fake? what gave it away? |
| Pelajaran | Passwordmu sudah di tangan mereka sejak tombol itu ditekan. Sepuluh menit menunggu memberi mereka waktu untuk menggantinya. Kalau ini terjadi sungguhan, langsung buka app resminya, ganti password, atau pulihkan akunnya dari sana. | They had your password from the moment you tapped that button. Ten minutes of waiting gave them time to change it. If this happens for real, open the official app at once and change your password, or recover the account from there. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, email beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real email do that too? |
| 0 | hmm email beneran juga bisa gitu deh kayaknya | hmm pretty sure a real email could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `surat` | Emailnya menyebut kejadian yang baru kamu alami, jadi rasanya pasti asli. | The email mentioned something you had just been through, so it felt real. |
| `desak` | Bimo takut kehilangan akunnya lagi, dan takutnya menular. | Bimo was scared of losing his account again, and it rubbed off on you. |
| `yakin` | Kamu sudah curiga, tapi belum punya buktinya, jadi kamu ikut. | You were already suspicious, but you had nothing to show for it, so you went along. |
| `web` | Akunmu terasa terancam dan halamannya mirip yang asli, jadi kamu tidak membaca alamat di atasnya. | Your account felt at risk and the page looked real, so you did not read the address above it. |
| `proses` | Sepuluh menit itu waktu yang mereka pakai untuk mengunci kamu di luar. | They used those ten minutes to lock you out. |
| `sadar` | Alasannya terdengar teknis, padahal notifikasi dari gamenya menyuruh sebaliknya. | The reason sounded technical, while the game’s own notification told you the opposite. |
