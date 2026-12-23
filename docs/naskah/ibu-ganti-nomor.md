# Naskah: Ibu Ganti Nomor (Mum’s New Number)

Tanggal: 23 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 3, selingan. Jam di HP saat mulai: 16.24. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/ibu.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Sore hari, nomor asing mengaku Ibu, minta nomornya disimpan, lalu minta diisikan pulsa Rp50.000. Persis pola "mama minta pulsa". **Kali ini memang Ibu.** Muncul setelah kasus Lirih, waktu pemain paling curiga pada orang yang mengaku keluarga.

**Kenapa ada selingan ini:** mengenali pola penipuan belum sama dengan mengecek. Percaya begitu saja membuat Ibu tertolong, tapi nilainya rendah, karena pemain cuma beruntung. Memblokir begitu saja membuat Ibu jalan kaki dari pasar.

**Gaya Ibu:** kalimat lengkap, menyebut diri "Ibu", dan sedikit tersinggung waktu dites. Bahasanya sama dengan di kasus resi dan satpam, jadi bisa dikenali, tapi gaya bahasa saja belum bukti.

## Contoh satu kali main

Jalur yang mengecek dua kali, ditulis utuh supaya terasa alurnya:

```
+62 838-555-12: Nak, ini Ibu. Nomor Ibu ganti, disimpan ya.
+62 838-555-12: Ibu masih di pasar, numpang wifi kios. Tolong isikan pulsa Rp50.000 ke nomor ini, buat pesan ojek.
   Dira: Kalau ini Ibu, paket kemarin isinya apa?
+62 838-555-12: Rendang sama kaus kaki. Ibu sendiri kok dites.
+62 838-555-12: Tapi bagus, sekarang memang banyak yang ngaku-ngaku. Kalau masih ragu, telepon nomor lama Ibu.
   [ Telepon Ibu ]
   Halo, Nak. Iya, itu nomor baru Ibu. Paketnya lebih murah, kata mas konternya.
   Yang ini masih bisa ditelepon sampai akhir bulan. Pintar kamu, telepon dulu.
   Dira: Hehe, maaf Bu. Aku isi sekarang, ya
BANK ARUNIKA (SMS): Pulsa Rp50.000 untuk 0838-555-12 berhasil.
+62 838-555-12: Sudah masuk, Nak. Ibu sudah di ojek. Makasih, ya.
```

**Rapor untuk jalur ini:**

```
IBU GANTI NOMOR                                  100
Ibu sampai rumah

Hasil: Aman                                      63
Cara mengecek: Lewat jalur resmi                 37

YANG BISA KAMU BAWA
Nomor baru yang minta pulsa memang sering penipu, dan kadang memang Ibu. Firasat tidak bisa membedakannya, menelepon nomor yang sudah kamu simpan bisa. Kalau tidak bisa ditelepon, tanyakan sesuatu yang cuma diketahui kalian berdua.
```

## Peta cabang

```
baru --+-- isi pulsa --> ending cek (sudah menelepon) / percaya (belum)
       +-- "Paket kemarin isinya apa?" --> uji --> ending cek
       +-- menuduh / blokir --> ending salah
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `baru` Nomor baru mengaku Ibu

Kalau diblokir: **ending salah**, **terpancing**.

| | Indonesia | English |
|---|---|---|
| +62 838-555-12 | Nak, ini Ibu. Nomor Ibu ganti, disimpan ya. | Dear, this is Mum. I have a new number, please save it. |
| +62 838-555-12 | Ibu masih di pasar, numpang wifi kios. Tolong isikan pulsa Rp50.000 ke nomor ini, buat pesan ojek. | I am still at the market, using a stall’s wifi. Please put Rp50,000 of credit on this number so I can book a ride. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, Bu. Aku isi pulsanya sekarang | Okay, Mum. Topping it up now | **ending cek** kalau sudah tahu "Ibu sendiri yang bilang nomornya baru, lewat nomor lama", selain itu **ending percaya** |
| Kalau ini Ibu, paket kemarin isinya apa? | If you are Mum, what was in the parcel? | `uji` |
| Modus lama ini. Nomornya aku blokir | I know this trick. I am blocking you | **ending salah**, **terpancing** |

### `uji` Ibu dites

Kalau diblokir: **ending salah**, **terpancing**.

| | Indonesia | English |
|---|---|---|
| +62 838-555-12 | Rendang sama kaus kaki. Ibu sendiri kok dites. | Rendang and socks. Testing your own mother, honestly. |
| +62 838-555-12 | Tapi bagus, sekarang memang banyak yang ngaku-ngaku. Kalau masih ragu, telepon nomor lama Ibu. | Good, though. There are a lot of impostors these days. If you are still not sure, call my old number. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Hehe, maaf Bu. Aku isi sekarang, ya | Haha, sorry Mum. Topping it up now | **ending cek** |
| Bisa aja kamu nebak. Aku blokir, ya | You could have guessed. Blocking you | **ending salah**, **terpancing** |

## Yang bisa diselidiki

**Telepon Ibu** (jalur resmi)

| Indonesia | English |
|---|---|
| Halo, Nak. Iya, itu nomor baru Ibu. Paketnya lebih murah, kata mas konternya. | Hello dear. Yes, that is my new number. The man at the shop said the plan is cheaper. |
| Yang ini masih bisa ditelepon sampai akhir bulan. Pintar kamu, telepon dulu. | You can still call this one until the end of the month. Clever of you to ring first. |

**Telepon Rani** (cek sendiri)

| Indonesia | English |
|---|---|
| hmm itu mama minta pulsa bgt sih. tapi bisa aja beneran | hmm thats the classic mom needs credit scam. could be real tho |
| telp nomor lama ibumu dulu deh, jgn langsung blokir | call your moms old number first, dont just block it |

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun dibuat hari ini. Tidak ada di kontakmu. | Account created today. Not in your contacts. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Ibu sendiri yang bilang nomornya baru, lewat nomor lama | Mum told me about the new number herself, on her old one | Telepon Ibu |
| Dia tahu isi paketnya, dan aku nggak nyebut duluan | They knew what was in the parcel, and I had not said it first | Percakapan, `uji` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Akunnya baru dibuat hari ini | The account was made today | Nomor baru pasti akunnya juga baru, siapa pun pemiliknya. | A new number always has a new account, whoever owns it. |

## Ending

### `cek` Ibu sampai rumah / Mum got home

Hasil: **aman**. Rentang nilai: 75–100.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Pulsa Rp50.000 untuk 0838-555-12 berhasil. | Rp50,000 of credit sent to 0838-555-12. |
| +62 838-555-12 | Sudah masuk, Nak. Ibu sudah di ojek. Makasih, ya. | It arrived, dear. I am on my way home. Thank you. |
| Pelajaran | Nomor baru yang minta pulsa memang sering penipu, dan kadang memang Ibu. Firasat tidak bisa membedakannya, menelepon nomor yang sudah kamu simpan bisa. Kalau tidak bisa ditelepon, tanyakan sesuatu yang cuma diketahui kalian berdua. | A new number asking for credit is often a scam, and sometimes it really is Mum. A hunch will not tell you which, but calling the number you already saved will. If you cannot get through, ask something only the two of you know. |

### `percaya` Untung itu memang Ibu / Luckily, it really was Mum

Hasil: **aman**. Rentang nilai: 31–44.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Pulsa Rp50.000 untuk 0838-555-12 berhasil. | Rp50,000 of credit sent to 0838-555-12. |
| +62 838-555-12 | Sudah masuk, makasih. Tapi lain kali telepon Ibu dulu, Nak. Kalau tadi bukan Ibu, gimana? | It arrived, thank you. But ring me first next time, dear. What if it had not been me? |
| Pelajaran | Kali ini memang Ibu, tapi kamu tidak tahu itu waktu mengirimnya. Pesan yang sama persis juga dipakai penipu. Telepon nomor lamanya dulu, cuma butuh semenit. | This time it was Mum, but you did not know that when you sent it. Scammers use the very same message. It only takes a minute to call the old number first. |

### `salah` Ibu jalan kaki dari pasar / Mum walked home from the market

Hasil: **salah tuduh**. Rentang nilai: 13–50.

| | Indonesia | English |
|---|---|---|
| Judul | Malamnya, 19.30 | That evening, 19:30 |
| Ibu | Nak, kok pesan Ibu nggak dibalas? Ibu tunggu sejam di pasar. | Dear, why did you not answer? I waited at the market for an hour. |
| Ibu | Akhirnya jalan kaki. Belanjaannya berat. | I walked in the end. The bags were heavy. |
| Pelajaran | Polanya memang mirip penipuan, jadi curiga itu wajar. Tapi curiga baru berguna kalau dilanjutkan dengan mengecek. Nomor lama Ibu ada di kontakmu, dan satu telepon menjawab semuanya. | It did look like a scam, so being suspicious was fair. But suspicion only helps when you follow it with a check. Mum’s old number is in your contacts, and one call would have settled it. |

Selingan tidak memakai pertanyaan Rani.

## Kalimat "Di sini kamu keliru"

| Titik | Indonesia | English |
|---|---|---|
| `baru` | Pesannya persis pola "mama minta pulsa", jadi kamu yakin itu penipu. Nomor lama Ibu ada di kontakmu, dan ia bisa menjawabnya dalam semenit. | It read exactly like the "mum needs credit" trick, so you were sure it was a scam. Mum’s old number is in your contacts, and she could have settled it in a minute. |
| `uji` | Pesannya persis pola "mama minta pulsa", jadi kamu yakin itu penipu. Nomor lama Ibu ada di kontakmu, dan ia bisa menjawabnya dalam semenit. | It read exactly like the "mum needs credit" trick, so you were sure it was a scam. Mum’s old number is in your contacts, and she could have settled it in a minute. |
