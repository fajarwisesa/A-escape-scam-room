# Naskah: Game Premium Gratis (The Free Premium Game)

Tanggal: 23 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 2, kasus pendek. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/premium.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Nando membagikan versi berbayar Arena Senja, gratis, ke grup Skuad Mabar. Kali ini akunnya tidak dibajak: itu memang Nando, dan ia sungguh percaya barangnya aman. Syaratnya satu, pelindung HP harus dimatikan dulu. Aplikasinya memang jalan, lalu mulai menekan tombol sendiri.

**Kenapa pemain bisa tergoda:** di kasus diamond, pemain belajar memastikan apakah temannya asli. Di sini jawabannya "ya, asli", dan itu tidak cukup. HP Nando juga baik-baik saja sejak kemarin, dan Bimo menunggu pemain memasang duluan.

**Gaya Nando:** santai, bangga, sedikit mengejek yang takut. Ia bukan penipu. **Halaman unduhannya** pendek dan percaya diri, dan sudah menyiapkan alasan kalau HP memberi peringatan. **Pelindung HP** satu-satunya yang mengatakan apa adanya.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

```
Nando: woyy ada arena senja premium GRATIS, skinnya kebuka semua
Nando: Arena Senja Premium
Bimo: ini nando beneran kan? gue trauma
Nando: beneran gue wkwk, lo masih utang seblak ke gue. udah gue pake dari kemaren, aman
   Dira: Lo dapet itu dari mana, Nan?
Nando: dari grup sebelah. katanya yg bikin mantan orang dalem
Nando: cuma pelindung hpnya matiin dulu, katanya suka salah deteksi
Bimo: lo matiin nan??
   Dira: Gampang. Gue matiin terus pasang
Arena Senja: Arena Senja Premium
Arena Senja: Semua skin terbuka. Tanpa iklan. Gratis selamanya.
Arena Senja: 12.480 orang sudah memasangnya.
Arena Senja: Matikan pelindung HP sebelum memasang, supaya tidak salah deteksi.
   [ Unduh sekarang ]
Pelindung HP: Pemasangan ditahan
Pelindung HP: Aplikasi ini bukan dari toko aplikasi resmi.
Pelindung HP: Kalau dipasang, ia bisa membaca layar dan menekan tombol tanpa kamu.
   [ Matikan pelindung ]
BANK ARUNIKA (SMS): Rp500.000 terkirim ke YOGA P. Saldo Rp750.000. Bukan kamu? Hubungi Bank Arunika.
Nando: gimana, kebuka semua kan skinnya
Nando: tapi hp gue dari tadi mencet2 sendiri. lo juga?
   Dira: Nan, barusan uang gue keluar sendiri
Nando: lah kok bisa? bentar gue liat saldo gue
Nando: PUNYA GUE JUGA ILANG 300RB. hapus appnya aja ya??
   Dira: Telepon bank dulu, baru urus appnya
BANK ARUNIKA (SMS): Rekening dibekukan. Transfer Rp700.000 ke YOGA P. ditolak.
Nando: gue juga udah lapor bank. sori ya semua
Rani: hah uangmu keluar sendiri?? apa yg bikin kamu sadar?
```

**Rapor untuk jalur ini:**

```
GAME PREMIUM GRATIS                              65
HP-mu sempat dipakai orang

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Aplikasi itu bisa menekan tombol di HP-mu, jadi ia mengirim uang tanpa kamu. Membekukan rekening menghentikannya dari sisi bank, tempat yang tidak bisa ia sentuh. Kalau ini terjadi sungguhan, matikan internet HP-nya dan telepon bank, sebaiknya dari HP lain.

DI SINI KAMU TERPANCING
"Gampang. Gue matiin terus pasang"
Alasan "salah deteksi" terdengar wajar. Bisa jadi pelindung itu justru sedang benar.
[ Ulang dari sini ]
Kamu menekan "Unduh sekarang"
Halamannya menyuruh mematikan pelindung HP, dan kamu tetap mengunduhnya.
[ Ulang dari sini ]
Kamu menekan "Matikan pelindung"
Kamu sudah diberi tahu pelindungnya akan protes. Jadi waktu ia benar-benar protes, kamu tidak membacanya.
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Di HP Nando jalan dan aman-aman aja
Aplikasi jahat sering benar-benar jalan, supaya tidak buru-buru dihapus.

YANG TERLEWAT
Transfernya dikirim dari HP-ku sendiri, padahal bukan aku (ada di app resminya)
Di app gamenya, Premium cuma dijual di sana, Rp89.000 (ada di app resminya)
```

## Peta cabang

```
bagi -> syarat -> ragu --+-- sudah mengecek, "Hapus, Nan" --> ending aman (bisa juga dari syarat)
                         +-- "Terserah kalian" -------------> ending diam

Membuka tautannya, dari titik mana pun:
   web --+-- tutup ---> balik --> ending aman / diam
         +-- unduh ---> pelindung --+-- batalkan ---> balik
                                    +-- matikan ----> jalan

jalan --+-- "Kepanasan kali" -------------> ending rugi
        +-- bekukan atau telepon bank ----> ending sempat
        +-- memberi tahu Nando --> cabut --> ending sempat / separuh
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `bagi` Nando membagikan tautannya

| | Indonesia | English |
|---|---|---|
| Nando | woyy ada arena senja premium GRATIS, skinnya kebuka semua | yooo free arena senja premium, every skin unlocked |
| Nando (tautan) | Arena Senja Premium | Arena Senja Premium |
| Bimo | ini nando beneran kan? gue trauma | this is really nando right? im scarred |
| Nando | beneran gue wkwk, lo masih utang seblak ke gue. udah gue pake dari kemaren, aman | its me lol, you still owe me seblak. been using it since yesterday, its fine |

| Balasan | English | Lanjut ke |
|---|---|---|
| Mau! Gue pasang sekarang juga | I want it! Installing it right now | `web`, **terpancing** |
| Lo dapet itu dari mana, Nan? | Where did you get that, Nando? | `syarat` |
| Kok gratis? Aslinya kan bayar | Why free? The real one costs | `syarat` |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `syarat` Pelindung HP harus mati

| | Indonesia | English |
|---|---|---|
| Nando | dari grup sebelah. katanya yg bikin mantan orang dalem | from another group. they say someone who used to work there made it |
| Nando | cuma pelindung hpnya matiin dulu, katanya suka salah deteksi | you just turn off your phone protection first, it gives false alarms apparently |
| Bimo | lo matiin nan?? | you turned it OFF?? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Gampang. Gue matiin terus pasang | Easy. Turning it off and installing | `web`, **terpancing** |
| Kok harus dimatiin? Aneh, ah | Why turn it off? That is odd | `ragu` |
| Itu bukan dari gamenya. Hapus, Nan | That is not from the game. Delete it | **ending aman**. Muncul kalau sudah tahu "Di app gamenya, Premium cuma dijual di sana, Rp89.000" atau "Situs unduhannya punya com-hadiah.site lagi" |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `ragu` "Takut amat"

| | Indonesia | English |
|---|---|---|
| Nando | yaelah takut amat. hp gue baik2 aja tuh | oh come on. my phone is perfectly fine |
| Bimo | gue ikut dira deh. dia pasang, gue pasang | ill do whatever dira does. if dir installs it so do i |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ya udah deh, gue coba pasang ya | Fine, I will give it a try then | `web`, **terpancing** |
| Terserah kalian, gue nggak ikutan | Up to you two, I am staying out | **ending diam** |
| Itu bukan dari gamenya. Hapus, Nan | That is not from the game. Delete it | **ending aman**. Muncul kalau sudah tahu "Di app gamenya, Premium cuma dijual di sana, Rp89.000" atau "Situs unduhannya punya com-hadiah.site lagi" |

Di luar percakapan: Buka tautan / Open link (Layar intip): `web`.

### `web` Halaman unduhan

Halaman web tiruan.

| | Indonesia | English |
|---|---|---|
| Judul | Arena Senja Premium | Arena Senja Premium |
| Arena Senja | Semua skin terbuka. Tanpa iklan. Gratis selamanya. | Every skin unlocked. No ads. Free forever. |
| Arena Senja | 12.480 orang sudah memasangnya. | 12,480 people have installed it. |
| Arena Senja | Matikan pelindung HP sebelum memasang, supaya tidak salah deteksi. | Turn off your phone protection before installing, to avoid false alarms. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Unduh sekarang | Download now | `pelindung`, **terpancing** |
| Tutup halaman | Close this page | `balik` |

### `pelindung` Peringatan dari HP

Dialog dari HP.

| | Indonesia | English |
|---|---|---|
| Judul | Pemasangan ditahan | Installation on hold |
| Pelindung HP | Aplikasi ini bukan dari toko aplikasi resmi. | This app is not from the official app store. |
| Pelindung HP | Kalau dipasang, ia bisa membaca layar dan menekan tombol tanpa kamu. | If installed, it can read your screen and press buttons without you. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Batalkan pemasangan | Cancel installation | `balik` |
| Matikan pelindung | Turn off protection | `jalan`, **terpancing** |

### `balik` Batal memasang

| | Indonesia | English |
|---|---|---|
| Nando | gimana dir, udah kepasang? | so dir, is it on yet? |
| Bimo | gue nungguin lo nih | im waiting on you here |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan. Masa pelindungnya harus mati | Do not. It wants your protection off | **ending aman** |
| Nggak jadi, males gue nerusinnya | Never mind, could not be bothered | **ending diam** |

### `jalan` Skinnya terbuka, uangnya keluar

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rp500.000 terkirim ke YOGA P. Saldo Rp750.000. Bukan kamu? Hubungi Bank Arunika. | Rp500,000 sent to YOGA P. Balance Rp750,000. Not you? Contact Bank Arunika. |
| Nando | gimana, kebuka semua kan skinnya | so, all the skins unlocked right |
| Nando | tapi hp gue dari tadi mencet2 sendiri. lo juga? | my phone keeps tapping things by itself tho. yours too? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya, sama. Kepanasan kali HP-nya | Yeah, same. Probably overheating | **ending rugi**, **terpancing** |
| Nan, barusan uang gue keluar sendiri | Nando, money just left my account | `cabut` |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

### `cabut` "Hapus appnya aja ya?"

| | Indonesia | English |
|---|---|---|
| Nando | lah kok bisa? bentar gue liat saldo gue | what, how? hang on let me look at mine |
| Nando | PUNYA GUE JUGA ILANG 300RB. hapus appnya aja ya?? | IM DOWN 300K TOO. just delete the app right?? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya, hapus appnya. Harusnya beres | Yes, delete it. That should fix it | **ending separuh**, **terpancing** |
| Telepon bank dulu, baru urus appnya | Call the bank first, then the app | **ending sempat** |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

## Yang bisa diselidiki

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: com-hadiah.site | Who owns this address: com-hadiah.site |
| Isinya: aplikasi dari luar toko resmi | What it holds: an app from outside the official store |

**App Arena Senja** (jalur resmi)

| Indonesia | English |
|---|---|
| Status akunmu: biasa. | Your account: standard. |
| Premium Rp89.000 per bulan. Cuma dijual di app ini, dan tidak ada versi gratisnya. | Premium is Rp89,000 a month. It is only sold in this app, and there is no free version. |

**Telepon Bimo** (cek sendiri)

| Indonesia | English |
|---|---|
| gue barusan nelpon nando. emang dia yg ngirim, ga dibajak | i just called nando. he really did send it, his account is fine |
| tapi dia juga dapet dari orang sih | but he got it from someone else too |

**Telepon Rani** (cek sendiri)

| Indonesia | English |
|---|---|
| yg berbayar kok digratisin? liat aja di app gamenya, dijual berapa | why would they give away something they sell? look in the game app, see what it costs |

**App Bank Arunika** (jalur resmi, selama `jalan`, `cabut`)

| Indonesia | English |
|---|---|
| Transfer Rp500.000 ke YOGA P. Berhasil. | Transfer Rp500,000 to YOGA P. Successful. |
| Dikirim dari HP ini, barusan. | Sent from this phone, just now. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Transfernya dikirim dari HP-ku sendiri, padahal bukan aku | The transfer was sent from my own phone, and it was not me | App Bank Arunika |
| Habis kupasang, ada uangku yang keluar | Right after I installed it, money left my account | Percakapan, `jalan` |
| HP yang dipasangi app itu mencet-mencet sendiri | Phones with that app started tapping by themselves | Percakapan, `jalan` |
| Di app gamenya, Premium cuma dijual di sana, Rp89.000 | The game app says Premium is only sold there, for Rp89,000 | App Arena Senja |
| App itu bisa baca layar dan mencet tombol tanpa aku | That app can read my screen and press buttons without me | Percakapan, `pelindung` |
| Aku disuruh matiin pelindung HP dulu | I was told to turn off my phone protection first | Percakapan, `syarat` |
| Situs unduhannya punya com-hadiah.site lagi **(jejak: situs)** | The download page belongs to com-hadiah.site again | Layar intip |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Yang ngirim emang beneran Nando | It really was Nando who sent it | Nando jujur, tapi dia cuma meneruskan. Orangnya sudah benar, file-nya yang belum dicek. | Nando was honest, but he was only passing it on. You had the right person and an unchecked file. |
| Di HP Nando jalan dan aman-aman aja | It worked on Nando’s phone with no problems | Aplikasi jahat sering benar-benar jalan, supaya tidak buru-buru dihapus. | Harmful apps often do work, so that nobody rushes to delete them. |
| Katanya 12.480 orang udah masang | It said 12,480 people had installed it | Angka di halaman itu ditulis oleh pembuatnya sendiri. | Whoever made that page wrote the number themselves. |

## Ending

### `aman` Satu skuad batal pasang / The whole squad skipped it

Hasil: **aman**. Rentang nilai: 50–100.

| | Indonesia | English |
|---|---|---|
| Nando | eh iya, di app gamenya 89rb. yg ini gue hapus deh, sekalian ganti pin bank | oh yeah, its 89k in the game app. deleting this one, and changing my bank pin |
| Bimo | untung gue nunggu lo dir | good thing i waited for you dir |
| Rani | bimo bilang nando nyaris bikin kalian pasang app aneh. kok kamu tau itu bahaya? | bimo says nando nearly got you all to install some weird app. how did you know it was dangerous? |
| Pelajaran | Nando memang jujur, tapi dia membagikan sesuatu yang belum dia cek. Ambil aplikasi cuma dari toko resmi, dan berhenti begitu ada yang menyuruhmu mematikan pelindung HP. Satu skuad ikut selamat karena kamu menyebutkan alasannya. | Nando was honest, but he shared something he had not checked. Get apps only from the official store, and stop the moment anyone tells you to turn off your protection. The whole squad stayed safe because you gave them a reason. |

### `diam` HP Nando jalan sendiri / Nando’s phone had a life of its own

Hasil: **aman**. Rentang nilai: 40–90.

| | Indonesia | English |
|---|---|---|
| Judul | Besok paginya, 07.10 | The next morning, 07:10 |
| Nando | semalem hp gue mencet2 sendiri | my phone was tapping by itself all night |
| Nando | saldo gue abis | my balance is gone |
| Rani | saldo nando abis semalem gara2 app itu. kok kamu bisa ga ikutan pasang? | nando lost everything last night because of that app. how come you didnt install it? |
| Pelajaran | HP dan uangmu aman karena kamu tidak ikut memasangnya. Tapi Nando sudah memakainya, dan tidak ada yang bilang ke dia kenapa itu berbahaya. Kalau curiga, sebutkan alasannya, supaya teman yang telanjur juga sempat berhenti. | Your phone and money are safe because you never installed it. But Nando was already using it, and nobody told him why it was dangerous. When you are suspicious, say why, so a friend who already did it can still stop. |

### `sempat` HP-mu sempat dipakai orang / Someone else was using your phone

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rekening dibekukan. Transfer Rp700.000 ke YOGA P. ditolak. | Account frozen. Transfer of Rp700,000 to YOGA P. declined. |
| Nando | gue juga udah lapor bank. sori ya semua | i reported mine to the bank too. sorry everyone |
| Rani | hah uangmu keluar sendiri?? apa yg bikin kamu sadar? | wait your money left by itself?? what made you realise? |
| Pelajaran | Aplikasi itu bisa menekan tombol di HP-mu, jadi ia mengirim uang tanpa kamu. Membekukan rekening menghentikannya dari sisi bank, tempat yang tidak bisa ia sentuh. Kalau ini terjadi sungguhan, matikan internet HP-nya dan telepon bank, sebaiknya dari HP lain. | That app could press buttons on your phone, so it sent money without you. Freezing the account stopped it on the bank’s side, where it cannot reach. If this happens for real, turn off the phone’s internet and call the bank, from another phone if you can. |

### `separuh` Appnya hilang, uangnya juga / The app is gone, and so is the money

Hasil: **nyaris**. Rentang nilai: 15–65.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Transfer Rp500.000 ke YOGA P. sudah selesai. | Your transfer of Rp500,000 to YOGA P. is complete. |
| Nando | udah gue hapus. terus duitnya gimana? | deleted it. so what about the money? |
| Rani | jadi kamu sempet pasang?? kapan kamu sadar ada yg aneh? | so you did install it?? when did you notice something was off? |
| Pelajaran | Menghapus aplikasinya mencegah pencurian berikutnya, tapi tidak mengejar uang yang sudah keluar. Telepon bank dulu, selagi transfernya masih mungkin ditahan. Setelah itu baru bersihkan HP-nya. | Deleting the app prevents the next theft, but it does not go after the money that already left. Call the bank first, while the transfer may still be stopped. Clean up the phone after that. |

### `rugi` Premiumnya nggak gratis / Premium was not free after all

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rp700.000 terkirim ke YOGA P. Saldo Rp50.000. | Rp700,000 sent to YOGA P. Balance Rp50,000. |
| Nando | dir, saldo gue abis. lo gimana? | dir, my balance is gone. what about you? |
| Rani | ya ampun dirr.. kapan kamu sadar app itu jahat? gara2 apa? | oh no dira.. when did you realise that app was bad? what gave it away? |
| Pelajaran | Skinnya memang terbuka, dan bayarannya kendali atas HP-mu. Transfer yang kamu lihat di SMS itu dikirim dari HP-mu sendiri. Kalau ini terjadi sungguhan, matikan internetnya, telepon bank dari HP lain, dan jangan buka app bank di HP itu dulu. | The skins did unlock, and the price was control of your phone. The transfer in that SMS was sent from your own phone. If this happens for real, turn off the internet, call the bank from another phone, and do not open your bank app on this one yet. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, app beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real app do that too? |
| 0 | hmm app beneran juga bisa gitu deh kayaknya | hmm pretty sure a real app could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `bagi` | Kali ini yang bilang memang Nando. Tapi teman yang jujur pun bisa membagikan file yang berbahaya. | This time it really was Nando. But an honest friend can still pass on a harmful file. |
| `syarat` | Alasan "salah deteksi" terdengar wajar. Bisa jadi pelindung itu justru sedang benar. | "False alarms" sounded reasonable. The protection may well have been right. |
| `ragu` | HP Nando belum kenapa-kenapa, dan itu terasa seperti bukti. | Nothing had happened to Nando’s phone yet, and that felt like proof. |
| `web` | Halamannya menyuruh mematikan pelindung HP, dan kamu tetap mengunduhnya. | The page told you to turn off your protection, and you downloaded it anyway. |
| `pelindung` | Kamu sudah diberi tahu pelindungnya akan protes. Jadi waktu ia benar-benar protes, kamu tidak membacanya. | You had been told the protection would complain. So when it did, you did not read what it said. |
| `jalan` | Layar yang bergerak sendiri berarti ada yang sedang memakai HP-mu. Kamu mengiranya cuma panas. | A screen that moves by itself means someone is using your phone. You put it down to heat. |
| `cabut` | Menghapus aplikasinya terasa seperti membereskan masalah. Uangnya masih berjalan, dan belum ada yang menahannya. | Deleting the app felt like fixing the problem. The money was still moving, and nobody was stopping it. |
