# Naskah: Diamond Gratis (Free Diamonds)

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game. Bab 1, kasus pendek. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/diamond.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Di grup Skuad Mabar, Bimo sedang mengajak main. Di tengah obrolan, akun Bimo mengirim tautan diamond gratis. Akunnya memang punya Bimo, tapi yang mengetik sudah orang lain. Tautannya membuka halaman yang mirip Arena Senja dan meminta password.

**Kenapa pemain bisa tergoda:** yang bilang teman sendiri, di grup sendiri, dan Nando sudah mau ikutan. Petunjuknya kecil: Bimo biasanya "gue-lo", tapi mendadak memanggil "kak".

**Gaya penipunya:** meniru orang yang antusias, penuh tanda seru, dan menyebut sisa kuota. Setelah password masuk, "admin" mengambil alih dengan sopan dan menagih biaya. Kalimat umpannya dipakai lagi persis sama saat akun Nando atau Dira yang diambil.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

```
Bimo: dir ntar malem push rank ga
Nando: gas lah, jam 9 ya
   Dira: Gas! Jam sembilan ya
Bimo: sip gue siapin timnya
Bimo: halo kak, aku udah dapet 1000 diamond gratis!! klaim disini ya kak
Bimo: Klaim 1000 Diamond
Nando: lah seriusan? gue coba ah
   Dira: Emang udah masuk diamondnya?
Bimo: udah masuk kak, liat aja sendiri
Bimo: buruan kak tinggal 17 orang lagi
Nando: gue klik nih ya
   [ Layar intip ]
   Pemilik alamat ini: com-hadiah.site
   [ Layar intip: Buka tautan ]
Arena Senja: 1.000 diamond untukmu
Arena Senja: Masuk dengan akun Arena Senja untuk mengambil hadiah.
Arena Senja: ID pemain
Arena Senja: Password
   [ Masuk dan klaim ]
ARENA SENJA: Akunmu baru saja dibuka dari HP lain. Bukan kamu? Ganti password lewat app.
Admin Hadiah Senja: Selamat kak! 1000 diamond siap dikirim
Admin Hadiah Senja: Tinggal biaya admin 50rb ya kak, nanti dibalikin bareng diamondnya
Admin Hadiah Senja: Bank Arunika 7710-204 a.n. Yoga P.
   Dira: Lho, katanya kan gratis?
Admin Hadiah Senja: Diamondnya gratis kak, ini cuma verifikasi
Admin Hadiah Senja: 1 menit lagi hangus ya, yang antre banyak
   [ App Arena Senja: Ganti password ]
ARENA SENJA: Password diganti. Semua HP lain sudah dikeluarkan.
Admin Hadiah Senja: Kak? Kok passwordnya diganti?
Rani: nyaris banget dirr. apa yg bikin kamu sadar?
```

**Rapor untuk jalur ini:**

```
DIAMOND GRATIS                                   65
Akunmu sempat dipegang orang

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Begitu passwordnya kamu isi, akunmu sudah bisa dibuka orang lain. Kamu menggantinya lewat app asli sebelum dia mengunci kamu di luar. Kalau password itu dipakai di tempat lain, ganti juga di sana.

DI SINI KAMU TERPANCING
Kamu menekan "Masuk dan klaim"
Halamannya sama persis dengan yang biasa kamu lihat, jadi kamu mengisi password tanpa melihat alamatnya.
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Yang ngirim akunnya Bimo
Akun teman bisa dipakai temannya sendiri, bisa juga dibajak orang. Dari nama akunnya saja belum ketahuan.

YANG TERLEWAT
Bimo bilang bukan dia yang ngirim (bisa ditanyakan lewat telepon)
Di app gamenya nggak ada event itu (ada di app resminya)
```

## Peta cabang

```
mabar -> klaim --+-- bertanya --> bujuk --> ending aman / diam
                 +-- buka tautan --> web

web --+-- tutup ----------> balik --> ending aman / diam
      +-- isi password ---> admin -> desak -> undur
                                       +-- waktu habis --^

Setelah password diisi:
   transfer ----------> ending rugi
   ganti password ----> ending rebut
   blokir adminnya ---> ending separuh
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `mabar` Janjian main

| | Indonesia | English |
|---|---|---|
| Bimo | dir ntar malem push rank ga | dir you up for ranked tonight |
| Nando | gas lah, jam 9 ya | yep, 9 oclock |

| Balasan | English | Lanjut ke |
|---|---|---|
| Gas! Jam sembilan ya | Yes! Nine it is | `klaim` |
| Bentar, gue makan dulu | Wait, eating first | `klaim` |

### `klaim` Tautan dari akun Bimo

| | Indonesia | English |
|---|---|---|
| Bimo | sip gue siapin timnya | cool ill set up the team |
| Bimo | halo kak, aku udah dapet 1000 diamond gratis!! klaim disini ya kak | hello friend, i already got 1000 free diamonds!! claim here friend |
| Bimo (tautan) | Klaim 1000 Diamond | Claim 1000 Diamonds |
| Nando | lah seriusan? gue coba ah | wait for real? im trying it |

| Balasan | English | Lanjut ke |
|---|---|---|
| Wih, gue ikutan klaim juga ah | Nice, I am claiming mine too | `web`, **terpancing** |
| Emang udah masuk diamondnya? | Did the diamonds really come? | `bujuk` |
| Kok lo manggil gue "kak", Bim? | Since when am I "friend", Bim? | `bujuk` |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `bujuk` Ditanya, malah menyuruh buruan

| | Indonesia | English |
|---|---|---|
| Bimo | udah masuk kak, liat aja sendiri | its in my account friend, see for yourself |
| Bimo | buruan kak tinggal 17 orang lagi | hurry friend only 17 spots left |
| Nando | gue klik nih ya | im clicking it ok |

| Balasan | English | Lanjut ke |
|---|---|---|
| Bareng deh, gue juga mau klaim | Together then, me too | `web`, **terpancing** |
| Jangan diklik, itu bukan Bimo | Do not. That is not Bimo | **ending aman** |
| Terserah, gue nggak ikutan | Up to you, I am out | **ending diam** |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `web` Halaman hadiah palsu

Halaman web tiruan. Isiannya sudah terisi, pemain tidak mengetik apa pun.

| | Indonesia | English |
|---|---|---|
| Judul | 1.000 diamond untukmu | 1,000 diamonds for you |
| Arena Senja | Masuk dengan akun Arena Senja untuk mengambil hadiah. | Sign in with your Arena Senja account to collect. |
| Arena Senja (isian) | ID pemain | Player ID |
| Arena Senja (isian) | Password | Password |

| Balasan | English | Lanjut ke |
|---|---|---|
| Masuk dan klaim | Sign in and claim | `admin`, **terpancing** |
| Tutup halaman | Close this page | `balik` |

### `balik` Halaman ditutup

| | Indonesia | English |
|---|---|---|
| Nando | gimana dir, dapet? | so dir, did you get it? |
| Bimo | ayo kak masih bisa | come on friend you still can |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan diisi, dia minta password | Do not. It wants your password | **ending aman** |
| Nggak tau, udah gue tutup | No idea, I closed it | **ending diam** |

### `admin` "Admin" minta biaya

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| ARENA SENJA (notif) | Akunmu baru saja dibuka dari HP lain. Bukan kamu? Ganti password lewat app. | Your account was just opened on another phone. Not you? Change your password in the app. |
| Admin Hadiah Senja | Selamat kak! 1000 diamond siap dikirim | Congrats friend! 1000 diamonds ready to send |
| Admin Hadiah Senja | Tinggal biaya admin 50rb ya kak, nanti dibalikin bareng diamondnya | Just the 50k admin fee friend, refunded with your diamonds |
| Admin Hadiah Senja | Bank Arunika 7710-204 a.n. Yoga P. | Bank Arunika 7710-204, Yoga P. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, aku transfer sekarang | Okay, sending it now | **ending rugi**, **terpancing** |
| Lho, katanya kan gratis? | Wait, it was free, no? | `desak` |

Di luar percakapan: Ganti password / Change password (App Arena Senja): **ending rebut**.

### `desak` Hampir hangus

Hitungan mundur 45 detik. Kalau habis: `undur`. Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Admin Hadiah Senja | Diamondnya gratis kak, ini cuma verifikasi | The diamonds are free friend, this is only verification |
| Admin Hadiah Senja | 1 menit lagi hangus ya, yang antre banyak | Expires in 1 minute, lots of people waiting |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan hangus, aku transfer ya | Do not let it, I am sending | **ending rugi**, **terpancing** |
| Hangus aja. Aku ganti password | Let it. Changing my password | **ending rebut** |

Di luar percakapan: Ganti password / Change password (App Arena Senja): **ending rebut**.

### `undur` Ternyata masih ditunggu

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Admin Hadiah Senja | Kak? Masih aku tahan nih diamondnya | Friend? Still holding your diamonds here |
| Admin Hadiah Senja | Khusus kakak, biayanya 50rb aja | Special for you, only 50k |

| Balasan | English | Lanjut ke |
|---|---|---|
| Makasih ya, aku transfer nih | Thank you, sending it now | **ending rugi**, **terpancing** |
| Nggak jadi. Aku ganti password | No. Changing my password | **ending rebut** |

Di luar percakapan: Ganti password / Change password (App Arena Senja): **ending rebut**.

## Yang bisa diselidiki

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: com-hadiah.site | Who owns this address: com-hadiah.site |

**App Arena Senja** (jalur resmi, selama `klaim`, `bujuk`, `web`, `balik`)

| Indonesia | English |
|---|---|
| Turnamen Senja malam ini, mulai jam 20.00. | Senja Tournament tonight, starting at 20:00. |
| Hadiah event selalu masuk ke Kotak Hadiah di app ini. | Event prizes always arrive in the Prize Box in this app. |

**Telepon Bimo** (jalur resmi, selama `klaim`, `bujuk`, `web`, `balik`)

| Indonesia | English |
|---|---|
| hah? gue ga ngirim apa2 dir | huh? i didnt send anything dir |
| akun gue barusan ke-logout sendiri, ga bisa masuk lagi. itu bukan gue | my account just logged itself out and i cant get back in. that wasnt me |

**Telepon Bimo** (jalur resmi, selama `admin`, `desak`, `undur`)

| Indonesia | English |
|---|---|
| hah? gue ga ngirim apa2 dir | huh? i didnt send anything dir |
| akun gue barusan ke-logout sendiri, ga bisa masuk lagi. itu bukan gue | my account just logged itself out and i cant get back in. that wasnt me |
| lo isi password disitu? buruan ganti lewat app nya!! | you typed your password in there? change it in the app, now!! |

**App Arena Senja** (jalur resmi, selama `admin`, `desak`, `undur`)

| Indonesia | English |
|---|---|
| Akunmu dibuka dari HP lain, barusan. | Your account was opened on another phone just now. |

**Profil pengirim** (cek sendiri, selama `admin`, `desak`, `undur`)

| Indonesia | English |
|---|---|
| Akun dibuat kemarin. Tidak ada di kontakmu. | Account created yesterday. Not in your contacts. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Bimo mendadak manggil aku "kak" | Bimo suddenly called me "friend" | Percakapan, `klaim` |
| Halaman hadiahnya minta password akunku | The prize page wanted my account password | Percakapan, `web` |
| Bimo bilang bukan dia yang ngirim | Bimo said he never sent it | Telepon Bimo |
| Di app gamenya nggak ada event itu | The game app has no such event | App Arena Senja |
| Alamat situsnya bukan punya Arena Senja **(jejak: situs)** | The web address does not belong to Arena Senja | Layar intip |
| Katanya gratis, tapi minta biaya admin | It was free, but they wanted an admin fee | Percakapan, `admin` |
| Uangnya diminta ke rekening pribadi, Yoga P. **(jejak: rekening)** | The money was meant for a personal account, Yoga P. | Percakapan, `admin` |
| Ditanya baik-baik, dia malah nyuruh buruan | I asked a simple question and got told to hurry | Percakapan, `bujuk` |
| Habis kuisi password, ada HP lain yang masuk ke akunku | Right after I typed my password, another phone was in my account | App Arena Senja |
| Katanya hangus, ternyata masih ditungguin | They said it would expire, then they just kept waiting | Percakapan, `undur` |
| Akun adminnya baru dibuat kemarin | The admin account was made yesterday | Profil pengirim |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Yang ngirim akunnya Bimo | It came from Bimo’s account | Akun teman bisa dipakai temannya sendiri, bisa juga dibajak orang. Dari nama akunnya saja belum ketahuan. | A friend’s account can be used by your friend, or by someone who stole it. The name alone does not tell you. |
| Nando juga mau ikutan | Nando wanted to join in too | Banyak yang ikut tidak membuktikan apa-apa, entah itu asli atau palsu. | People joining in proves nothing, whether it is real or fake. |
| Halamannya mirip banget sama gamenya | The page looked just like the game | Tampilan situs gampang ditiru. Yang susah ditiru cuma alamatnya. | How a site looks is easy to copy. Only its address is hard to fake. |

## Ending

### `aman` Satu skuad nggak jadi kena / The whole squad stayed safe

Hasil: **aman**. Rentang nilai: 50–100.

| | Indonesia | English |
|---|---|---|
| Nando | untung blm gue klik. makasih dir | good thing i didnt click. thanks dir |
| Bimo | dir akun gue dibajak. yg di grup tadi bukan gue | dir my account got stolen. that wasnt me in the group |
| Rani | bimo cerita akunnya dibajak. kok kamu ga ikutan klaim?? | bimo told me his account got stolen. how come you didnt claim?? |
| Pelajaran | Akunnya memang punya Bimo, tapi yang mengetik bukan Bimo. Hadiah asli muncul di app gamenya, bukan di tautan. Kamu juga memperingatkan yang lain, dan itu menghentikan penyebarannya. | The account was Bimo’s, but the person typing was not. Real prizes show up in the game app, not in a link. You also warned the others, and that stopped it from spreading. |

### `diam` Kamu selamat, Nando nggak / You were fine, Nando was not

Hasil: **aman**. Rentang nilai: 40–90.

| | Indonesia | English |
|---|---|---|
| Nando | halo kak, aku udah dapet 1000 diamond gratis!! klaim disini ya kak | hello friend, i already got 1000 free diamonds!! claim here friend |
| Rani | nando kena juga tuh. kok kamu bisa ga ikutan? | they got nando too. how come you didnt fall for it? |
| Pelajaran | Kamu tidak ikut, dan akunmu aman. Tapi Nando tidak tahu apa yang kamu curigai, jadi dia tetap mengisi password. Satu kalimat di grup bisa menghentikannya. | You stayed out of it, and your account is safe. But Nando did not know what bothered you, so he typed his password. One sentence in the group could have stopped him. |

### `rebut` Akunmu sempat dipegang orang / Someone was in your account

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| ARENA SENJA (notif) | Password diganti. Semua HP lain sudah dikeluarkan. | Password changed. All other phones have been signed out. |
| Admin Hadiah Senja | Kak? Kok passwordnya diganti? | Friend? Why did you change the password? |
| Rani | nyaris banget dirr. apa yg bikin kamu sadar? | that was so close. what gave it away? |
| Pelajaran | Begitu passwordnya kamu isi, akunmu sudah bisa dibuka orang lain. Kamu menggantinya lewat app asli sebelum dia mengunci kamu di luar. Kalau password itu dipakai di tempat lain, ganti juga di sana. | The moment you typed your password, someone else could open your account. You changed it in the real app before they locked you out. If you use that password anywhere else, change it there too. |

### `separuh` Adminnya diblokir, akunmu tetap diambil / Admin blocked, account still taken

Hasil: **nyaris**. Rentang nilai: 15–65.

| | Indonesia | English |
|---|---|---|
| ARENA SENJA (notif) | Password akunmu baru saja diganti dari HP lain. | Your password was just changed on another phone. |
| Dira (akunmu) | halo kak, aku udah dapet 1000 diamond gratis!! klaim disini ya kak | hello friend, i already got 1000 free diamonds!! claim here friend |
| Rani | dirr akunmu nyebar2in tautan. kapan kamu sadar ada yg aneh? | your account is sending links to everyone. when did you notice something was off? |
| Pelajaran | Uangmu selamat, tapi passwordnya sudah di tangan mereka. Memblokir adminnya tidak mengambilnya kembali. Ganti password dulu lewat app asli, baru blokir. | Your money is safe, but they already had your password. Blocking the admin does not take it back. Change the password in the real app first, then block. |

### `rugi` Sekarang akunmu yang menyebarkannya / Now your account is spreading it

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| ARENA SENJA (notif) | Password akunmu baru saja diganti dari HP lain. | Your password was just changed on another phone. |
| Admin Hadiah Senja (notif) | Admin Hadiah Senja memblokir kamu. | Senja Rewards Admin has blocked you. |
| Dira (akunmu) | halo kak, aku udah dapet 1000 diamond gratis!! klaim disini ya kak | hello friend, i already got 1000 free diamonds!! claim here friend |
| Rani | ya ampun dirr.. kapan kamu sadar itu tipu? gara2 apa? | oh no dira.. when did you realise it was a scam? what gave it away? |
| Pelajaran | Lima puluh ribu itu bonus buat mereka. Yang dicari akunmu, supaya bisa menipu temanmu dengan kalimat yang sama. Kalau ini terjadi sungguhan, pulihkan akun lewat app resminya dan kabari semua orang di grup. | The fifty thousand was a bonus for them. They wanted your account, to trick your friends with the same words. If this happens for real, recover the account in the official app and warn everyone in the group. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, event beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real event do that too? |
| 0 | hmm event beneran juga bisa gitu deh kayaknya | hmm pretty sure a real event could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `klaim` | Kamu percaya karena yang bilang teman sendiri. | You trusted it because a friend said so. |
| `bujuk` | Nando mau ikut, dan kamu takut kebagian sisanya. | Nando was going for it, and you were afraid of missing out. |
| `web` | Halamannya sama persis dengan yang biasa kamu lihat, jadi kamu mengisi password tanpa melihat alamatnya. | The page looked exactly like the one you know, so you gave your password without reading the address. |
| `admin` | Lima puluh ribu terasa kecil dibanding hadiahnya. | Fifty thousand felt small next to the prize. |
| `desak` | Takut hadiahnya hangus membuatmu lupa kenapa tadi curiga. | Fear of losing the prize made you forget why you were suspicious. |
| `undur` | Dia menunggu, dan itu terasa seperti kebaikan. | They waited for you, and that felt like kindness. |
