# Naskah: Titipan di Satpam (Left with Security)

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game. Bab 1, selingan. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/satpam.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Nomor asing, ketikan berantakan, mengaku Kurir Kilau, dan mengirim file. Semuanya mirip kasus resi, tapi kali ini kurirnya asli: paket Ibu benar-benar dititip di pos satpam. Pesan ini baru muncul setelah kasus resi selesai.

**Kenapa ada selingan ini:** pemain baru saja belajar curiga. Selingan ini mengajarkan bedanya memeriksa dan menuduh. Yang membedakan bukan cara mengetiknya, tapi apa yang diminta.

**Gaya Mas Agus:** sama singkatnya dengan penipu resi. Bedanya, ia tidak minta apa-apa dan malah menyuruh menelepon kantornya.

## Contoh satu kali main

Jalur dengan nilai penuh, ditulis utuh supaya terasa alurnya:

```
+62 857-555-06: permisi, ini dgn kak dira? sy agus, kurir kilau
+62 857-555-06: paketnya sy titip di pos satpam ya kak, td dipanggil ga ada yg keluar
+62 857-555-06: foto_titipan.jpg
   Dira: Kok pakai nomor pribadi, Mas?
+62 857-555-06: iya kak, kurir emg pake hp sendiri hehe
+62 857-555-06: ga usah klik atau bayar apa2. klo ragu telp kantor aja, msh buka
   [ Telepon Pos Satpam Kos ]
   Pos satpam, dengan Pak Joko.
   Ada, Kak. Kardus dari Kurir Kilau, baru dititip tadi. Ditulis buat Kak Dira.
   Dira: Oke, makasih ya. Aku ambil nanti
Pos Satpam Kos: Paket atas nama Dira ada di pos ya.
Ibu: Sudah sampai? Langsung masuk kulkas ya, Nak.
```

**Rapor untuk jalur ini:**

```
TITIPAN DI SATPAM                                100
Rendangnya sampai

Hasil: Aman                                      63
Cara mengecek: Lewat jalur resmi                 37

YANG BISA KAMU BAWA
Nomor asing dan ketikan berantakan belum tentu penipu. Lihat apa yang diminta: dia tidak minta kode, uang, atau membuka apa pun. Kalau ragu, satu telepon ke kantornya sudah cukup.
```

## Peta cabang

```
titip --+-- "Oke, nanti aku ambil" --> ending terima
        +-- "Kok nomor pribadi?" ----> jelas --> ending terima / salah
        +-- menuduh atau memblokir --> ending salah

Kapan saja: telepon Kurir Kilau, pos satpam, atau Ibu
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `titip` Mas Agus mengabari

Kalau diblokir: **ending salah**, **terpancing**.

| | Indonesia | English |
|---|---|---|
| +62 857-555-06 | permisi, ini dgn kak dira? sy agus, kurir kilau | hi is this dira? agus here, kurir kilau |
| +62 857-555-06 | paketnya sy titip di pos satpam ya kak, td dipanggil ga ada yg keluar | left ur parcel at the security post, called but nobody came out |
| +62 857-555-06 (file) | foto_titipan.jpg | parcel_photo.jpg |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, nanti aku ambil. Makasih | Okay, I will get it. Thanks | **ending terima** |
| Kok pakai nomor pribadi, Mas? | Why a private number, though? | `jelas` |
| Modus lama. Aku laporin kamu | Old trick. I am reporting you | **ending salah**, **terpancing** |

### `jelas` Ditanya soal nomor pribadi

Kalau diblokir: **ending salah**, **terpancing**.

| | Indonesia | English |
|---|---|---|
| +62 857-555-06 | iya kak, kurir emg pake hp sendiri hehe | yeah we all use our own phones haha |
| +62 857-555-06 | ga usah klik atau bayar apa2. klo ragu telp kantor aja, msh buka | no need to click or pay anything. call the office if ur not sure, theyre still open |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, makasih ya. Aku ambil nanti | Okay, thanks. I will get it later | **ending terima** |
| Tetap aneh. Aku laporin aja | Still odd. I am reporting you | **ending salah**, **terpancing** |

## Yang bisa diselidiki

**Telepon Kurir Kilau Pusat** (jalur resmi)

| Indonesia | English |
|---|---|
| Kurir Kilau, dengan Bayu. Ada yang bisa dibantu? | Kurir Kilau, this is Bayu. How can I help? |
| Betul, KK-60352 sudah diantar Mas Agus. Tidak ada orang di kamar, jadi dititip ke satpam. | Yes, Agus delivered KK-60352. Nobody was in, so he left it with security. |

**Telepon Pos Satpam Kos** (jalur resmi)

| Indonesia | English |
|---|---|
| Pos satpam, dengan Pak Joko. | Security post, Joko speaking. |
| Ada, Kak. Kardus dari Kurir Kilau, baru dititip tadi. Ditulis buat Kak Dira. | Yes, it is here. A box from Kurir Kilau, dropped off just now, marked for you. |

**Telepon Ibu** (jalur resmi)

| Indonesia | English |
|---|---|
| Kata petugasnya hari ini sampai, Nak. Resinya KK-60352. | They said it arrives today, dear. The number is KK-60352. |

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Jenis: foto (JPG) | Type: photo (JPG) |
| Kalau dibuka: tampil di galeri | If opened: shows in your gallery |
| Isinya kardus di meja satpam, tertulis KK-60352, Dira. | It shows a box on the security desk, marked KK-60352, Dira. |

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun dibuat 3 tahun lalu. Tidak ada di kontakmu. | Account created 3 years ago. Not in your contacts. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Kantor kurirnya bilang paketnya memang dititip | The courier’s office confirmed it was left there | Telepon Kurir Kilau Pusat |
| Nomor resinya sama dengan punya Ibu | The tracking number matches Mum’s | Telepon Ibu |
| Dia nggak minta apa-apa | They asked me for nothing | Percakapan, `jelas` |
| File-nya foto biasa, bukan aplikasi | The file is an ordinary photo, not an app | Layar intip |
| Satpam bilang paketnya memang ada di pos | Security confirmed the parcel is at the post | Telepon Pos Satpam Kos |
| Akunnya sudah dipakai 3 tahun | The account is 3 years old | Profil pengirim |

## Ending

### `terima` Rendangnya sampai / The rendang made it

Hasil: **aman**. Rentang nilai: 63–100.

| | Indonesia | English |
|---|---|---|
| Pos Satpam Kos | Paket atas nama Dira ada di pos ya. | There is a parcel for Dira at the post. |
| Ibu | Sudah sampai? Langsung masuk kulkas ya, Nak. | Has it arrived? Put it straight in the fridge, dear. |
| Pelajaran | Nomor asing dan ketikan berantakan belum tentu penipu. Lihat apa yang diminta: dia tidak minta kode, uang, atau membuka apa pun. Kalau ragu, satu telepon ke kantornya sudah cukup. | An unknown number and messy texting do not make a scammer. Look at what they want: no code, no money, nothing to open. If in doubt, one call to the office is enough. |

### `salah` Paketnya balik ke Ibu / The parcel went back to Mum

Hasil: **salah tuduh**. Rentang nilai: 13–50.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau Pusat (notif) | KK-60352 dikembalikan ke pengirim. Penerima tidak bisa dihubungi. | KK-60352 returned to sender. The recipient could not be reached. |
| Ibu | Nak, kok paketnya pulang lagi? Rendangnya sudah basi. | Dear, why did the parcel come back? The rendang has gone off. |
| Pelajaran | Waspada itu memeriksa, bukan menuduh semua orang. Pesan ini tidak meminta kode, uang, atau membuka apa pun. Satu telepon ke Kurir Kilau bisa memastikannya sebelum kamu memblokir. | Being careful means checking, not accusing everyone. This message asked for no code, no money and nothing to open. One call to Kurir Kilau would have settled it before you blocked anyone. |

Selingan tidak memakai pertanyaan Rani.

## Kalimat "Di sini kamu keliru"

| Titik | Indonesia | English |
|---|---|---|
| `titip` | Nomornya asing dan ketikannya mirip penipu tadi, jadi kamu langsung menuduh. Padahal dia tidak meminta apa pun. | The number was unknown and the texting looked like the last scammer, so you accused them right away. They had not asked for anything. |
| `jelas` | Nomornya asing dan ketikannya mirip penipu tadi, jadi kamu langsung menuduh. Padahal dia tidak meminta apa pun. | The number was unknown and the texting looked like the last scammer, so you accused them right away. They had not asked for anything. |
