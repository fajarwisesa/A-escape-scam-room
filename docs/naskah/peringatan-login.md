# Naskah: Peringatan Login (The Login Alert)

Tanggal: 22 Desember 2026. Status: sudah dipakai di game, **menunggu persetujuan Fajar**. Bab 2, kasus pendek. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/login.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Besoknya masuk email lagi, kali ini dari Dompet Rona: ada HP lain yang masuk ke akun Dira dari Medan. Bentuknya mirip sekali dengan email palsu kemarin, dan Bimo sudah kapok sampai menghapus semua emailnya. Padahal yang ini **asli**, dan uang Dira benar-benar terancam.

**Kenapa ada kasus ini:** pemain baru saja belajar bahwa email seperti ini palsu. Kasus ini menunjukkan bahwa "curigai semuanya" juga bisa merugikan. Yang menyelamatkan adalah mengecek di app, dan caranya sama untuk pesan asli maupun palsu.

**Gaya emailnya:** sama rapinya dengan yang palsu. Bedanya, ia menyebut apa yang terjadi dan jam berapa, lalu tidak minta password atau kode. **Bimo** mendorong ke arah yang salah, dengan niat baik.

## Contoh satu kali main

Jalur "hampir terlambat", ditulis utuh supaya terasa alurnya:

```
Dompet Rona (email): HP lain baru saja masuk ke akunmu
   | Halo, Dira.
   | Akun Dompet Rona kamu dibuka dari HP lain di Medan, hari ini pukul 19.40.
   | Kalau itu kamu, abaikan email ini. Kalau bukan, segera keluarkan HP itu sebelum saldomu dipakai.
   | Tim Keamanan Dompet Rona
   | [ Lihat aktivitas ]
Bimo: dir, mulai hari ini semua email gue hapus
Bimo: kapok gue. lo juga hapus aja kalo ada yg masuk
   Dira: Gue dapet dari Dompet Rona. Palsu?
Bimo: kemaren punya gue juga ada logonya, rapi, ada tombolnya
Bimo: hapus aja udah, ntar nyesel kayak gue
   Dira: Yang ini nggak minta password, Bim
Bimo: ya emang belom aja kali. ntar abis diklik baru minta
Bimo: kalo asli mah mereka nelpon
   Dira: Iya ya, harusnya nelpon. Gue hapus
DOMPET RONA (SMS): Rp250.000 terkirim ke YOGA P. Saldo Rp370.000. Bukan kamu? Buka app Dompet Rona.
Bimo: udah dihapus kan? mantap
Bimo: sms juga sekarang banyak yg palsu btw
   Dira: Bentar. Gue liat saldo gue dulu
DOMPET RONA (SMS): HP di Medan sudah dikeluarkan. Sisa saldo Rp370.000 aman.
Bimo: sori dir. gue kira palsu semua
Rani: jadi email yg kamu hapus itu asli?? taunya dari mana?
```

**Rapor untuk jalur ini:**

```
PERINGATAN LOGIN                                 65
Rp250.000 keburu keluar

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Email itu kamu hapus sebelum dicek, dan orang itu punya waktu untuk mengirim uangmu. Emailnya hilang, tapi catatannya tetap ada di app. Kalau ragu, buka app-nya dulu, baru putuskan.

DI SINI KAMU KELIRU
"Iya ya, harusnya nelpon. Gue hapus"
Penipu juga bisa menelepon, dan Hendra pernah. Cara mereka menghubungi tidak membuktikan apa-apa.
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Emailnya manggil aku Dira, bukan "Pemain"
Namamu bisa bocor. Hendra dan kurir palsu kemarin juga tahu.

YANG TERLEWAT
Kata Dompet Rona, orang itu masuk pakai nomor HP dan passwordku (bisa ditanyakan lewat telepon)
Tombolnya ke dompetrona.id, sama kayak alamat di app-nya (terlihat kalau tautan atau file-nya diketuk)
```

## Peta cabang

```
surat -> tanya -> yakin --+-- "Gue liat di app-nya aja" --> ending aman
                          +-- klik tanpa mengecek -------> web --> ending untung
                                                            +-- tutup --> balik

Membuka app Dompet Rona, dari titik mana pun:
   keluarkan HP di Medan --> ending aman

Menghapus emailnya, dari titik mana pun:
   susul --+-- cek saldo atau app --> ending telat
           +-- SMS-nya ikut dihapus --> ending salah
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `surat` Email dari Dompet Rona

Kalau emailnya dihapus: `susul`, **terpancing**.

| | Indonesia | English |
|---|---|---|
| Dompet Rona (email) | HP lain baru saja masuk ke akunmu | Another phone just signed in to your account |
| ... isi lengkapnya | Halo, Dira.<br>Akun Dompet Rona kamu dibuka dari HP lain di Medan, hari ini pukul 19.40.<br>Kalau itu kamu, abaikan email ini. Kalau bukan, segera keluarkan HP itu sebelum saldomu dipakai.<br>Tim Keamanan Dompet Rona | Hello, Dira.<br>Your Dompet Rona account was opened on another phone in Medan, today at 19:40.<br>If that was you, ignore this email. If not, sign that phone out right away, before your balance is used.<br>Dompet Rona Security Team |
| ... tombolnya | Lihat aktivitas | See activity |
| Bimo | dir, mulai hari ini semua email gue hapus | dir, from today im deleting every email |
| Bimo | kapok gue. lo juga hapus aja kalo ada yg masuk | never again. you should bin yours too if any show up |

| Balasan | English | Lanjut ke |
|---|---|---|
| Pas banget, ini ada. Gue hapus ya | Funny, one just came. Deleting it | `susul`, **terpancing** |
| Gue dapet dari Dompet Rona. Palsu? | I got one from Dompet Rona. Fake? | `tanya` |
| Semuanya? Kalau ada yang asli? | All of them? What if one is real? | `tanya` |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`. Keluarkan HP di Medan / Sign out the Medan phone (App Dompet Rona): **ending aman**.

### `tanya` "Hapus aja udah"

Kalau emailnya dihapus: `susul`, **terpancing**.

| | Indonesia | English |
|---|---|---|
| Bimo | kemaren punya gue juga ada logonya, rapi, ada tombolnya | mine had the logo too, neat, nice big button |
| Bimo | hapus aja udah, ntar nyesel kayak gue | just delete it or youll be sorry like me |

| Balasan | English | Lanjut ke |
|---|---|---|
| Bener juga. Gue hapus aja deh | Good point. I am deleting it | `susul`, **terpancing** |
| Yang ini nggak minta password, Bim | This one never asks for a password | `yakin` |
| Udah gue cek, asli. HP-nya gue keluarin | Checked, it is real. Signing them out | **ending aman**. Muncul kalau sudah tahu "Di app Dompet Rona, HP asing itu memang ada" atau "Kata Dompet Rona, orang itu masuk pakai nomor HP dan passwordku" |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`. Keluarkan HP di Medan / Sign out the Medan phone (App Dompet Rona): **ending aman**.

### `yakin` "Kalo asli mah mereka nelpon"

Kalau emailnya dihapus: `susul`, **terpancing**.

| | Indonesia | English |
|---|---|---|
| Bimo | ya emang belom aja kali. ntar abis diklik baru minta | maybe it just hasnt yet. it asks after you click |
| Bimo | kalo asli mah mereka nelpon | if it was real theyd call you |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya ya, harusnya nelpon. Gue hapus | True, they would call. Deleting it | `susul`, **terpancing** |
| Gue liat langsung di app-nya aja | I will look in the app myself | **ending aman** |
| Kayaknya asli. Gue klik tombolnya | Looks real. I am tapping the button | `web`, **terpancing** |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`. Keluarkan HP di Medan / Sign out the Medan phone (App Dompet Rona): **ending aman**.

### `web` Halaman Dompet Rona yang asli

Halaman web tiruan. Isiannya sudah terisi, pemain tidak mengetik apa pun.

| | Indonesia | English |
|---|---|---|
| Judul | Keluarkan HP ini? | Sign this phone out? |
| Dompet Rona | Medan, masuk hari ini pukul 19.40. | Medan, signed in today at 19:40. |
| Dompet Rona | Kami tidak meminta password atau kode di halaman ini. | We do not ask for a password or a code on this page. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Keluarkan | Sign out | **ending aman** kalau sudah tahu "Tombolnya ke dompetrona.id, sama kayak alamat di app-nya" atau "Di app Dompet Rona, HP asing itu memang ada" atau "Kata Dompet Rona, orang itu masuk pakai nomor HP dan passwordku", selain itu **ending untung** |
| Tutup halaman | Close page | `balik` |

### `balik` Halaman ditutup

Kalau emailnya dihapus: `susul`, **terpancing**.

| | Indonesia | English |
|---|---|---|
| Bimo | lo buka ya?? gue bilang juga apa, hapus | you opened it?? i told you to delete it |
| Bimo | punya gue kemaren juga halamannya rapi | the page i got yesterday looked fine too |

| Balasan | English | Lanjut ke |
|---|---|---|
| Udah kututup. Emailnya gue hapus | I closed it. Deleting the email now | `susul`, **terpancing** |
| Gue liat langsung di app-nya aja | I will look in the app myself | **ending aman** |

Di luar percakapan: Keluarkan HP di Medan / Sign out the Medan phone (App Dompet Rona): **ending aman**.

### `susul` Emailnya dihapus, uang keluar

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | Rp250.000 terkirim ke YOGA P. Saldo Rp370.000. Bukan kamu? Buka app Dompet Rona. | Rp250,000 sent to YOGA P. Balance Rp370,000. Not you? Open the Dompet Rona app. |
| Bimo | udah dihapus kan? mantap | deleted it? nice |
| Bimo | sms juga sekarang banyak yg palsu btw | lots of fake sms these days too btw |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya, ini SMS-nya juga gue hapus | Yeah, deleting this SMS as well | **ending salah**, **terpancing** |
| Bentar. Gue liat saldo gue dulu | Wait. Let me check my balance | **ending telat** |

Di luar percakapan: Keluarkan HP di Medan / Sign out the Medan phone (App Dompet Rona): **ending telat**. Telepon Dompet Rona / Call Dompet Rona (Telepon Dompet Rona 24 Jam): **ending telat**.

## Yang bisa diselidiki

**Alamat pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: dompetrona.id | Who owns this address: dompetrona.id |

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: dompetrona.id | Who owns this address: dompetrona.id |
| Alamat yang sama tertulis di app Dompet Rona. | The Dompet Rona app shows the same address. |

**App Dompet Rona** (jalur resmi)

| Indonesia | English |
|---|---|
| HP lain masuk dari Medan, hari ini 19.40. | Another phone signed in from Medan, today at 19:40. |

**App Dompet Rona** (jalur resmi, selama `susul`)

| Indonesia | English |
|---|---|
| Rp250.000 terkirim ke YOGA P., barusan. | Rp250,000 sent to YOGA P. just now. |
| HP lain masuk dari Medan, hari ini 19.40. | Another phone signed in from Medan, today at 19:40. |

**Telepon Dompet Rona 24 Jam** (jalur resmi)

| Indonesia | English |
|---|---|
| Dompet Rona, dengan Wulan. Ada yang bisa dibantu? | Dompet Rona, this is Wulan. How can I help? |
| Betul, Kak, emailnya dari kami. Yang di Medan itu masuk pakai nomor HP dan password Kakak. | Yes, that email is ours. The person in Medan signed in with your number and your password. |
| Password itu dipakai di tempat lain juga? Mungkin bocornya dari sana. Keluarkan dulu HP-nya lewat app, ya. | Do you use that password anywhere else? It may have leaked from there. Please sign that phone out in the app first. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Di app Dompet Rona, HP asing itu memang ada | The Dompet Rona app really shows that strange phone | App Dompet Rona |
| Kata Dompet Rona, orang itu masuk pakai nomor HP dan passwordku **(jejak: data)** | Dompet Rona says they signed in with my number and my password | Telepon Dompet Rona 24 Jam |
| Uangku beneran berkurang | My money really did go down | Percakapan, `susul` |
| Tombolnya ke dompetrona.id, sama kayak alamat di app-nya | The button goes to dompetrona.id, the address shown in the app | Layar intip |
| Sampai di halamannya pun, nggak ada yang minta password atau kode | Even the page itself never asked for a password or a code | Percakapan, `web` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Emailnya nggak minta password atau kode | The email never asked for a password or a code | Bisa jadi halaman di balik tombolnya yang minta. Lihat dulu ke mana tombolnya. | The page behind the button might still ask. Look at where the button leads first. |
| Alamat pengirimnya bener | The sender’s address was right | Alamat yang salah membuktikan emailnya palsu. Alamat yang benar belum cukup, karena nama pengirim masih bisa ditiru. | A wrong address proves an email is fake. A right one is not enough, because sender names can still be copied. |
| Emailnya manggil aku Dira, bukan "Pemain" | The email called me Dira, not "Player" | Namamu bisa bocor. Hendra dan kurir palsu kemarin juga tahu. | Your name can leak. Hendra and the fake courier knew it too. |
| Logonya bener | The logo was right | Logo di email palsu kemarin juga benar. | The logo in yesterday’s fake email was right too. |

## Ending

### `aman` HP asingnya keluar, uangnya utuh / Stranger out, money safe

Hasil: **aman**. Rentang nilai: 60–100.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | HP di Medan sudah dikeluarkan. PIN baru aktif. | The Medan phone has been signed out. Your new PIN is active. |
| Bimo | lah asli? untung lo cek dulu | wait it was real? good thing you checked |
| Rani | bimo bilang kamu dapet email kayak gitu juga. yakin yg ini asli? taunya dari mana? | bimo says you got one of those emails too. are you sure this one is real? how do you know? |
| Pelajaran | Email ini mirip sekali dengan yang palsu, jadi melihat emailnya saja tidak cukup. Yang memastikan adalah tempat yang tidak bisa diubah pengirimnya, seperti app Dompet Rona. Cara itu sama untuk pesan asli dan palsu. | This email looked almost the same as the fake one, so looking at it is not enough. What settles it is a place the sender cannot change, like the Dompet Rona app. That works the same way for real and fake messages. |

### `untung` Asli, dan kamu beruntung / It was real, and you were lucky

Hasil: **aman**. Rentang nilai: 25–45.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | HP di Medan sudah dikeluarkan. PIN baru aktif. | The Medan phone has been signed out. Your new PIN is active. |
| Bimo | lo klik?? kalo palsu gimana coba | you clicked it?? what if it was fake |
| Rani | bimo bilang kamu klik aja langsung. yakin itu asli? taunya dari mana? | bimo says you just clicked it. are you sure it was real? how do you know? |
| Pelajaran | Kali ini tombolnya memang ke Dompet Rona. Tapi kamu menekannya tanpa melihat alamatnya, dan kemarin tombol seperti itu mengarah ke penipu. Buka app-nya sendiri, jadi kamu tidak perlu menebak. | This time the button did lead to Dompet Rona. But you tapped it without looking at the address, and yesterday a button like that led to a scammer. Open the app yourself and you never have to guess. |

### `telat` Rp250.000 keburu keluar / Rp250,000 got out first

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | HP di Medan sudah dikeluarkan. Sisa saldo Rp370.000 aman. | The Medan phone has been signed out. Your remaining Rp370,000 is safe. |
| Bimo | sori dir. gue kira palsu semua | sorry dir. i thought they were all fake |
| Rani | jadi email yg kamu hapus itu asli?? taunya dari mana? | so the email you deleted was real?? how can you tell? |
| Pelajaran | Email itu kamu hapus sebelum dicek, dan orang itu punya waktu untuk mengirim uangmu. Emailnya hilang, tapi catatannya tetap ada di app. Kalau ragu, buka app-nya dulu, baru putuskan. | You deleted that email before checking it, which gave them time to send your money away. The email was gone, but the app still had the record. When in doubt, open the app first, then decide. |

### `salah` Peringatan aslinya kamu buang / You threw the real warning away

Hasil: **salah tuduh**. Rentang nilai: 10–60.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | Rp370.000 terkirim ke YOGA P. Saldo Rp0. | Rp370,000 sent to YOGA P. Balance Rp0. |
| DOMPET RONA (SMS) (notif) | PIN akunmu baru saja diganti. | Your PIN was just changed. |
| Rani | dirr itu emailnya beneran?? tandanya apa? | dira that email was real?? what were the signs? |
| Pelajaran | Penipu untung kalau kamu percaya semuanya, dan tetap untung kalau kamu membuang semuanya. Email dan SMS itu bisa dicek dalam semenit di app Dompet Rona. Rasa curiga itu tanda untuk mengecek dulu, baru menghapus. | Scammers win if you believe everything, and they still win if you throw everything away. The Dompet Rona app could have settled both messages in a minute. When something feels off, check first and delete after. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, email palsu juga bisa gitu ga sih? | one of those yes. the other, couldnt a fake email do that too? |
| 0 | hmm email palsu juga bisa gitu deh kayaknya | hmm pretty sure a fake email could do that too |

## Kalimat "Di sini kamu keliru"

| Titik | Indonesia | English |
|---|---|---|
| `surat` | Email ini mirip dengan yang palsu kemarin, jadi kamu menghapusnya tanpa mengecek. Peringatannya ikut terbuang. | This email looked like yesterday’s fake, so you deleted it without checking. The warning went with it. |
| `tanya` | Email ini mirip dengan yang palsu kemarin, jadi kamu menghapusnya tanpa mengecek. Peringatannya ikut terbuang. | This email looked like yesterday’s fake, so you deleted it without checking. The warning went with it. |
| `yakin` | Penipu juga bisa menelepon, dan Hendra pernah. Cara mereka menghubungi tidak membuktikan apa-apa. | Scammers can call too, and Hendra did. How someone reaches you proves nothing. |
| `yakin` | Kamu menekan tombolnya tanpa melihat alamatnya. Kali ini asli, tapi email palsu kemarin juga terlihat begini. | You tapped the button without looking at the address. This time it was real, but yesterday’s fake looked just like it. |
| `yakin` | Email ini mirip dengan yang palsu kemarin, jadi kamu menghapusnya tanpa mengecek. Peringatannya ikut terbuang. | This email looked like yesterday’s fake, so you deleted it without checking. The warning went with it. |
| `balik` | Email ini mirip dengan yang palsu kemarin, jadi kamu menghapusnya tanpa mengecek. Peringatannya ikut terbuang. | This email looked like yesterday’s fake, so you deleted it without checking. The warning went with it. |
| `susul` | Dua peringatan, dan dua-duanya menyebut hal yang bisa kamu cek sendiri: saldomu. | Two warnings, and both named something you could check yourself: your balance. |
