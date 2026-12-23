# Naskah: Pembekuan E-Money (The E-Money Freeze)

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 2, kasus dalam. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/beku.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

HP asing di Medan sudah dikeluarkan. Malam berikutnya "Mita dari Dompet Rona" menghubungi Dira. Ia tahu soal Medan dan jam 19.40, dan mengabarkan bahwa akun Dira akan dibekukan. Supaya uangnya tidak ikut beku, ia menawarkan "Dompet Aman".

**Kenapa pemain bisa tergoda:** peringatan kemarin memang asli, jadi yang ini terasa seperti lanjutannya. Mita tahu detailnya, sabar, dan tidak memaksa. Ia membagi permintaannya jadi dua langkah kecil, dan mengakui kekhawatiran pemain sebelum menjawabnya.

**Gaya Mita:** lembut, "Tenang ya, Kak", "kita", dan memuji. Ini kebalikan Hendra yang galak. Tapi kalimat "jangan cerita ke siapa-siapa dulu, termasuk keluarga" sama persis dengan Hendra, dan itu jejaknya.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

```
Rani: dirr hp asing yg di dompet rona udah beres?
   Dira: Udah. Ternyata emailnya emang asli
Rani: syukurlahh
Mita Dompet Rona: Selamat malam, Kak Dira. Aku Mita dari Dompet Rona.
Mita Dompet Rona: Soal HP dari Medan kemarin, malam ini dia mencoba masuk lagi. Karena itu akun Kakak akan dibekukan otomatis jam 20.15.
   Dira: Dibekukan? Terus uangku gimana?
Mita Dompet Rona: Tenang ya, Kak. Kita kerjakan bareng, cuma dua langkah.
Mita Dompet Rona: Langkah pertama, titipkan Rp400.000 dulu ke Dompet Aman supaya tidak ikut beku: 0851-555-09, Yoga P.
   Dira: Kok kirimnya ke nama orang, Kak?
Mita Dompet Rona: Itu petugas yang menjaga Dompet Aman, Kak. Nanti otomatis kembali ke Kakak.
Mita Dompet Rona: Satu lagi, tolong jangan cerita ke siapa-siapa dulu, termasuk keluarga. Nanti mereka ikut panik.
   Dira: Oke. Rp400.000 aku kirim sekarang
DOMPET RONA (SMS): Rp400.000 terkirim ke YOGA P. Saldo Rp220.000.
Mita Dompet Rona: Sudah masuk. Kakak hebat.
Mita Dompet Rona: Langkah kedua, sisanya yang Rp220.000. Sekalian tulis PIN Kakak supaya aku kunci dari sini.
   Dira: Lho, kok sekarang minta PIN juga?
Mita Dompet Rona: Cuma dipakai sekali, Kak, habis itu kuhapus.
Mita Dompet Rona: Kalau berhenti di tengah, Rp400.000 yang tadi belum terkunci. Sayang, kan?
   [ App Dompet Rona: Bekukan akun ]
DOMPET RONA (SMS): Akun dibekukan atas permintaanmu. Saldo Rp220.000 tetap ada.
Mita Dompet Rona: Kak? Langkah keduanya belum masuk, ya?
Rani: untung ga semuanya dirr. apa yg bikin kamu sadar?
```

**Rapor untuk jalur ini:**

```
PEMBEKUAN E-MONEY                                65
Berhenti di Rp400.000

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Sekarang akunnya benar-benar dibekukan, dan itu yang menyelamatkan sisanya. Uangmu tidak hilang di dalamnya. Rp400.000 yang telanjur keluar perlu dilaporkan secepatnya, selagi masih mungkin ditahan.

DI SINI KAMU TERPANCING
"Oke. Rp400.000 aku kirim sekarang"
Namanya nama orang, tapi dia punya jawabannya, dan kamu puas dengan jawaban itu.
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Dia tahu soal HP dari Medan
Yang masuk ke akunmu kemarin juga tahu. Bisa jadi orangnya sama.

YANG TERLEWAT
Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita (bisa ditanyakan lewat telepon)
Di app, akunku masih aktif (ada di app resminya)
```

## Peta cabang

```
rani -> masuk --+-- "Uangku gimana?" ---> tenang -> kenapa -> waktu -> lewat
                +-- "Ini beneran?" -----> bukti --> tenang / kasihan
                +-- "Kok lewat chat?" --> alasan -> tenang / kasihan

kasihan -> tenang / waktu
waktu habis -> lewat -> ending lapor

Mengirim uang, dari titik mana pun setelah tenang:
   kirim1 -> kirim2 --> ending rugi / telat / separuh

Kapan saja: blokir, telepon Dompet Rona, telepon Rani, buka app
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `rani` Rani menanyakan HP asing

| | Indonesia | English |
|---|---|---|
| Rani | dirr hp asing yg di dompet rona udah beres? | hey did you sort out that strange phone in your dompet rona? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Udah. Ternyata emailnya emang asli | Yeah. Turns out the email was real | `masuk` |
| Udah, PIN-nya juga udah kuganti | Yes, and I changed my PIN as well | `masuk` |

### `masuk` Mita masuk

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Rani | syukurlahh | phew okay good |
| Mita Dompet Rona | Selamat malam, Kak Dira. Aku Mita dari Dompet Rona. | Good evening, Dira. I am Mita from Dompet Rona. |
| Mita Dompet Rona | Soal HP dari Medan kemarin, malam ini dia mencoba masuk lagi. Karena itu akun Kakak akan dibekukan otomatis jam 20.15. | About that phone in Medan: it tried to sign in again tonight. Because of that, your account will be frozen automatically at 20:15. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Dibekukan? Terus uangku gimana? | Frozen? What about my money? | `tenang` |
| Ini beneran dari Dompet Rona? | Are you really from Dompet Rona? | `bukti` |
| Kok lewat chat, bukan lewat app? | Why a chat and not the app? | `alasan` |

### `bukti` "Ini beneran?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Kakak hati-hati, itu bagus. | You are being careful, and that is good. |
| Mita Dompet Rona | Cocokkan saja dengan email kemarin: HP dari Medan, masuk jam 19.40. Betul, kan? | Just compare it with yesterday’s email: a phone in Medan, signed in at 19:40. That matches, right? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Cocok sih. Terus aku harus gimana? | It matches. So what do I do now? | `tenang` |
| Yang masuk kemarin juga tahu itu | The one who broke in knows that too | `kasihan` |
| Kata pusat, akunku nggak dibekukan | The main line says nothing is frozen | **ending lapor**. Muncul kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita" |

### `alasan` "Kok lewat chat?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Di app memang belum muncul, Kak. Baru kelihatan setelah bekunya jalan. | It does not show in the app yet. It will once the freeze starts. |
| Mita Dompet Rona | Bisa juga telepon pusat, tapi antreannya 40 menit. Bekunya tinggal setengah jam. | You could call the main line, but the queue is 40 minutes. The freeze is in half an hour. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ya udah, sama Kak Mita aja deh | All right, I will go with you then | `tenang`, **terpancing** |
| Nggak apa-apa, aku telepon aja | That is fine, I will call anyway | `kasihan` |
| Kata pusat, akunku nggak dibekukan | The main line says nothing is frozen | **ending lapor**. Muncul kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita" |

### `kasihan` Cerita pelanggan yang menangis

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Aku mengerti, Kak. Aku cuma teringat pelanggan tadi sore. | I understand. I just keep thinking about a customer this afternoon. |
| Mita Dompet Rona | Ibu-ibu, uang belanjanya semua di sini. Dia memilih antre, dan keburu beku. Dia nangis, Kak. | A mother with all her grocery money in here. She chose to wait in the queue, and it froze first. She was in tears. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Duh, kasihan. Aku harus gimana? | Oh no, poor her. What do I do? | `tenang`, **terpancing** |
| Kakak nakut-nakutin aku, ya? | Are you trying to scare me? | `waktu` |
| Kata pusat, akunku nggak dibekukan | The main line says nothing is frozen | **ending lapor**. Muncul kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita" |

### `tenang` Langkah pertama

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Tenang ya, Kak. Kita kerjakan bareng, cuma dua langkah. | Stay calm. We will do this together, just two steps. |
| Mita Dompet Rona | Langkah pertama, titipkan Rp400.000 dulu ke Dompet Aman supaya tidak ikut beku: 0851-555-09, Yoga P. | Step one, move Rp400,000 to our Safe Wallet so it does not get frozen too: 0851-555-09, Yoga P. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, Rp400.000 udah aku kirim | Okay, I just sent Rp400,000 | `kirim1`, **terpancing** |
| Kok kirimnya ke nama orang, Kak? | Why does it go to a person? | `kenapa` |
| Kata pusat, akunku nggak dibekukan | The main line says nothing is frozen | **ending lapor**. Muncul kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita" |

### `kenapa` "Kok ke nama orang?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Itu petugas yang menjaga Dompet Aman, Kak. Nanti otomatis kembali ke Kakak. | He is the officer who looks after the Safe Wallet. It comes back to you automatically. |
| Mita Dompet Rona | Satu lagi, tolong jangan cerita ke siapa-siapa dulu, termasuk keluarga. Nanti mereka ikut panik. | One more thing, please do not tell anyone yet, not even family. They would only panic. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke. Rp400.000 aku kirim sekarang | Okay, sending the Rp400,000 now | `kirim1`, **terpancing** |
| Kok nggak boleh cerita ke siapa-siapa? | Why am I not allowed to tell anyone? | `waktu` |
| Kata pusat, akunku nggak dibekukan | The main line says nothing is frozen | **ending lapor**. Muncul kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita" |

### `waktu` Jadwalnya dimajukan

Hitungan mundur 60 detik. Kalau habis: `lewat`. Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Kakak bebas memutuskan, aku tidak memaksa. | It is your decision. I am not forcing you. |
| Mita Dompet Rona | Tapi jadwalnya baru saja maju. Satu menit lagi, Kak. Titipkan Rp400.000 dulu ke Dompet Aman, atas nama Yoga P., ya. | But the schedule was just moved up. One minute left. Please move Rp400,000 to our Safe Wallet first, under the name Yoga P. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan dulu! Ini aku kirim uangnya | Wait, stop it! I am sending it now | `kirim1`, **terpancing** |
| Kalau beku ya udah, kuurus besok | If it freezes, I will sort it out later | `lewat` |
| Kata pusat, akunku nggak dibekukan | The main line says nothing is frozen | **ending lapor**. Muncul kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita" |

### `lewat` Bekunya "berhasil ditahan"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Kak Dira, bekunya berhasil aku tahan. Khusus untuk Kakak. | Dira, I managed to hold the freeze. Just for you. |
| Mita Dompet Rona | Tapi cuma sampai jam sembilan. Kita selesaikan sekarang, ya? | Only until nine, though. Shall we finish this now? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Makasih ya, Kak. Aku kirim sekarang | Thank you so much. Sending it now | `kirim1`, **terpancing** |
| Aku telepon Dompet Rona sendiri aja | I will call Dompet Rona myself | **ending lapor** |
| Kata pusat, akunku nggak dibekukan | The main line says nothing is frozen | **ending lapor**. Muncul kalau sudah tahu "Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita" |

### `kirim1` Rp400.000 sudah keluar

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | Rp400.000 terkirim ke YOGA P. Saldo Rp220.000. | Rp400,000 sent to YOGA P. Balance Rp220,000. |
| Mita Dompet Rona | Sudah masuk. Kakak hebat. | It arrived. You are doing great. |
| Mita Dompet Rona | Langkah kedua, sisanya yang Rp220.000. Sekalian tulis PIN Kakak supaya aku kunci dari sini. | Step two, the remaining Rp220,000. And send me your PIN so I can lock it from here. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, sisanya kukirim. PIN-nya juga | Okay, sending the rest, and my PIN | **ending rugi**, **terpancing** |
| Lho, kok sekarang minta PIN juga? | Wait, why do you need my PIN now? | `kirim2` |

Di luar percakapan: Bekukan akun / Freeze account (App Dompet Rona): **ending telat**. Telepon Dompet Rona / Call Dompet Rona (Telepon Dompet Rona 24 Jam): **ending telat**.

### `kirim2` Minta PIN

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Mita Dompet Rona | Cuma dipakai sekali, Kak, habis itu kuhapus. | It is used once, then I delete it. |
| Mita Dompet Rona | Kalau berhenti di tengah, Rp400.000 yang tadi belum terkunci. Sayang, kan? | If we stop halfway, your Rp400,000 is not locked in yet. That would be a shame. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ya udah, aku lanjutin sampai selesai | Fine, let us just get it finished | **ending rugi**, **terpancing** |
| Nggak. Aku telepon Dompet Rona dulu | No. I am calling Dompet Rona first | **ending telat** |

Di luar percakapan: Bekukan akun / Freeze account (App Dompet Rona): **ending telat**. Telepon Dompet Rona / Call Dompet Rona (Telepon Dompet Rona 24 Jam): **ending telat**.

## Yang bisa diselidiki

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun dibuat kemarin. Tidak ada di kontakmu. | Account created yesterday. Not in your contacts. |

**App Dompet Rona** (jalur resmi)

| Indonesia | English |
|---|---|
| Status akun: aktif. | Account status: active. |
| HP lain yang masuk: tidak ada. | Other phones signed in: none. |

**Telepon Dompet Rona 24 Jam** (jalur resmi)

| Indonesia | English |
|---|---|
| Dompet Rona, dengan Wulan. Ada yang bisa dibantu? | Dompet Rona, this is Wulan. How can I help? |
| Akun Kakak aktif, dan tidak ada jadwal pembekuan. Di sini juga tidak ada petugas bernama Mita. | Your account is active and no freeze is planned. Nobody called Mita works here either. |
| Kalau suatu saat dibekukan pun, saldonya tetap di akun Kakak. Kami tidak pernah minta uangnya dipindahkan. | Even if we did freeze it one day, the balance would stay in your account. We never ask anyone to move their money. |

**Telepon Rani** (cek sendiri)

| Indonesia | English |
|---|---|
| mita siapa? jangan apa2in dulu uangnya. telp dompet rona nya langsung, ada di kontakmu | who is mita? dont touch the money yet. call dompet rona directly, theyre in your contacts |

**App Dompet Rona** (jalur resmi, selama `kirim1`, `kirim2`)

| Indonesia | English |
|---|---|
| Rp400.000 terkirim ke YOGA P., barusan. | Rp400,000 sent to YOGA P. just now. |
| Status akun: aktif. | Account status: active. |

**Telepon Rani** (cek sendiri, selama `kirim1`, `kirim2`)

| Indonesia | English |
|---|---|
| KAMU KIRIM?? bekuin akunnya dari app skrg, dir | YOU SENT IT?? freeze the account in the app right now |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita | Dompet Rona said nothing is frozen and nobody called Mita works there | Telepon Dompet Rona 24 Jam |
| Di app, akunku masih aktif | In the app, my account was still active | App Dompet Rona |
| Dia minta PIN-ku | They asked for my PIN | Percakapan, `kirim1` |
| Kalimatnya sama kayak Hendra: jangan cerita ke siapa-siapa **(jejak: skrip)** | Same line as Hendra: do not tell anyone | Percakapan, `kenapa` |
| Uangnya diminta ke akun orang, Yoga P. **(jejak: rekening)** | The money was meant for a person’s account, Yoga P. | Percakapan, `tenang` |
| Bekunya ternyata bisa dia tahan sendiri | The freeze turned out to be something they could just hold | Percakapan, `lewat` |
| Dia nyuruh aku mindahin uangku sendiri | They told me to move my own money | Percakapan, `tenang` |
| Dia bikin aku malas telepon pusat | They talked me out of calling the main line | Percakapan, `alasan` |
| Akunnya baru dibuat kemarin | The account was made yesterday | Profil pengirim |
| Ngakunya Dompet Rona, tapi pakai nomor HP biasa | Says they are Dompet Rona, but uses an ordinary mobile number | Percakapan, `masuk` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Dia tahu soal HP dari Medan | They knew about the phone in Medan | Yang masuk ke akunmu kemarin juga tahu. Bisa jadi orangnya sama. | So did whoever broke into your account yesterday. It may be the same person. |
| Dia sabar dan nggak maksa | They were patient and never pushed me | Penipu juga bisa sabar. Yang perlu dilihat itu permintaannya. | Scammers can be patient too. Look at what they ask for. |
| Foto profilnya logo Dompet Rona | Their profile photo was the Dompet Rona logo | Logo bisa disimpan dan dipasang siapa saja. | Anyone can save a logo and use it. |

## Ending

### `lapor` Akunnya nggak pernah dibekukan / It was never going to be frozen

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | Laporanmu kami terima. Nomor yang mengaku petugas itu sedang ditutup. | We received your report. The number posing as our staff is being shut down. |
| Mita Dompet Rona (notif) | Akun ini sudah tidak aktif. | This account is no longer active. |
| Rani | padahal yg kemaren kan asli. kok kamu tau yg ini palsu? | but the last one was real. how did you know this one was fake? |
| Pelajaran | Dia bisa tahu soal HP dari Medan karena mungkin dia sendiri pelakunya. Uang di akun yang dibekukan tetap ada di sana, jadi tidak pernah perlu dipindahkan. Satu telepon ke nomor resminya menjawab semuanya. | They could know about the phone in Medan because it may well have been them. Money in a frozen account stays there, so it never needs to be moved. One call to the official number answers everything. |

### `blokir` Mita pindah ke Ibu / Mita moved on to Mum

Hasil: **aman**. Rentang nilai: 40–90.

| | Indonesia | English |
|---|---|---|
| Judul | Besok siangnya, 12.20 | The next day, 12:20 |
| Ibu | Nak, ada Mita dari Dompet Rona chat Ibu. Katanya akunmu mau dibekukan, betul? | Dear, a Mita from Dompet Rona texted me. She says your account is being frozen. Is that right? |
| Rani | padahal yg kemaren kan asli. kok kamu tau yg ini palsu? | but the last one was real. how did you know this one was fake? |
| Pelajaran | Uangmu aman karena kamu tidak menurutinya. Tapi nomornya masih aktif, dan sekarang dipakai ke Ibu. Telepon Dompet Rona dan laporkan nomornya, supaya bisa ditutup. | Your money is safe because you did not go along with it. But the number still works, and now they are using it on your mother. Call Dompet Rona and report it so it can be shut down. |

### `telat` Berhenti di Rp400.000 / Stopped at Rp400,000

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | Akun dibekukan atas permintaanmu. Saldo Rp220.000 tetap ada. | Account frozen at your request. Your Rp220,000 is still there. |
| Mita Dompet Rona | Kak? Langkah keduanya belum masuk, ya? | Hello? Step two has not arrived yet? |
| Rani | untung ga semuanya dirr. apa yg bikin kamu sadar? | thank god it wasnt everything. what gave it away? |
| Pelajaran | Sekarang akunnya benar-benar dibekukan, dan itu yang menyelamatkan sisanya. Uangmu tidak hilang di dalamnya. Rp400.000 yang telanjur keluar perlu dilaporkan secepatnya, selagi masih mungkin ditahan. | Now the account really is frozen, and that is what saved the rest. Your money does not vanish in there. Report the Rp400,000 that got out as fast as you can, while it may still be stopped. |

### `separuh` Mita diblokir, uangnya ikut pergi / Mita is gone, and so is the money

Hasil: **nyaris**. Rentang nilai: 15–65.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | Ada yang mencoba masuk ke akunmu. PIN salah 3 kali. | Someone tried to sign in to your account. Wrong PIN 3 times. |
| Rani | dirr? jadi tadi ada apa | dira? so what was going on |
| Rani | jadi kamu sempet kirim?? kapan kamu sadar ada yg aneh? | wait you actually sent some?? when did you notice something was off? |
| Pelajaran | Memblokir menghentikan chatnya, tapi tidak mengejar uangnya. Telepon Dompet Rona dulu, selagi Rp400.000 itu masih mungkin ditahan. Memblokir bisa belakangan. | Blocking ends the chat, but it does not go after the money. Call Dompet Rona first, while the Rp400,000 may still be stopped. Blocking can wait. |

### `rugi` Langkah kedua selesai / Step two complete

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| DOMPET RONA (SMS) (notif) | Rp220.000 terkirim ke YOGA P. Saldo Rp0. | Rp220,000 sent to YOGA P. Balance Rp0. |
| DOMPET RONA (SMS) (notif) | PIN akunmu baru saja diganti. | Your PIN was just changed. |
| Mita Dompet Rona (notif) | Mita Dompet Rona memblokir kamu. | Mita Dompet Rona has blocked you. |
| Rani | ya ampun dirr.. bagian mana yg bikin kamu sadar? | oh no dira.. which part made you realise? |
| Pelajaran | "Dompet Aman" itu tidak ada, dan layanan asli tidak pernah memintamu memindahkan uang atau menyebut PIN. Dia tidak memaksa, tapi tiap langkah kecil membuat langkah berikutnya lebih mudah. Kalau ini terjadi sungguhan, telepon layanannya saat itu juga, lalu lapor ke Kontak OJK 157. | There is no "Safe Wallet", and a real service never asks you to move money or share your PIN. They never forced you, but each small step made the next one easier. If this happens for real, call the service right away, then report it to OJK on 157. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, Dompet Rona beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt the real Dompet Rona do that too? |
| 0 | hmm Dompet Rona beneran juga bisa gitu deh kayaknya | hmm pretty sure the real Dompet Rona could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `alasan` | Dia menyebut antrean panjang, jadi kamu batal menelepon. Antreannya tidak pernah kamu cek. | They mentioned a long queue, so you never called. You never checked whether the queue was real. |
| `kasihan` | Ceritanya bikin kamu takut bernasib sama. Kamu tidak punya cara untuk tahu itu benar terjadi. | The story made you afraid of ending up the same. You had no way of knowing it ever happened. |
| `tenang` | Dia membaginya jadi langkah kecil, dan langkah pertama terasa aman. | They split it into small steps, and the first one felt safe. |
| `kenapa` | Namanya nama orang, tapi dia punya jawabannya, dan kamu puas dengan jawaban itu. | It was a person’s name, but they had an answer ready, and that was enough for you. |
| `waktu` | Semenit terlalu pendek untuk berpikir, dan memang itu gunanya. | One minute is too short to think, and that is what it was for. |
| `lewat` | Dia terdengar sudah berjuang buat kamu, jadi menolaknya terasa tidak enak. | They sounded like they had fought for you, so saying no felt ungrateful. |
| `kirim1` | Langkah pertama sudah jalan, jadi langkah kedua terasa tinggal menyelesaikan. | Step one was done, so step two felt like finishing the job. |
| `kirim2` | Rp400.000 yang sudah keluar membuat berhenti terasa seperti kehilangan. Itu yang dia pakai. | With Rp400,000 already gone, stopping felt like losing it. They used that. |
