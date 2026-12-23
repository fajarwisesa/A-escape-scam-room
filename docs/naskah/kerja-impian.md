# Naskah: Kerja Impian (The Dream Job)

Tanggal: 23 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 3, kasus dalam. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/kerja.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Uang kos Dira naik, dan ia sedang mencari kerja sampingan. "Selvi dari Kurir Kilau" menawarkan tugas 15 menit seharga Rp20.000. Tugas pertama **benar-benar dibayar**. Tugas berikutnya minta deposit Rp300.000, lalu muncul saldo Rp420.000 yang baru bisa ditarik kalau membayar pajak dulu.

**Kenapa pemain bisa tergoda:** uang pertamanya sungguhan, dan terlihat di app bank. Selvi ramah, tidak memaksa, dan menganggap setiap keraguan sebagai tanda pemain teliti. Setelah deposit keluar, berhenti terasa seperti membuang Rp420.000, padahal angka itu cuma tulisan di halaman mereka.

**Gaya Selvi:** ceria, memakai "kamu" dan "Dira", memuji setiap pertanyaan. Ia tidak pernah melarang mengecek, cuma menyiapkan alasan lebih dulu kalau jawabannya nanti berbeda. **Ningsih dan Dedi** di grup selalu puas, dan selalu soal uang.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

```
Rani: dirr jadi nyari kerja sampingan ga?
Rani: kosmu naik kan bulan depan
   Dira: Jadi. Yang bisa dari kos kalau ada
Rani: okee ntar aku kabarin kalo ada
Selvi Kurir Kilau: Hai Dira! Aku Selvi, tim rekrutmen Kurir Kilau.
Selvi Kurir Kilau: Kami cari penilai cabang paruh waktu. Dari HP aja, 15 menit sehari, Rp20.000 per tugas. Tanpa wawancara, malam ini bisa mulai.
   Dira: Mau, Kak! Aku mulainya dari mana?
Selvi Kurir Kilau: Gampang kok, dan langsung ditransfer begitu selesai.
Selvi Kurir Kilau: Tugas pertama: kasih bintang 5 ke tiga cabang ini. Nggak perlu pernah ke sana.
   Dira: Udah, tiga-tiganya bintang lima
BANK ARUNIKA (SMS): Rp20.000 masuk dari YOGA P. Saldo Rp1.270.000.
Selvi Kurir Kilau: Komisi pertamamu sudah aku kirim ya. Kamu jujur dan cepat, aku suka!
   Dira: Wah, beneran masuk! Ada lagi?
Selvi Kurir Kilau: Nah, ini ada satu tugas prioritas. Komisinya Rp120.000, cuma buat yang kerjanya rapi.
Selvi Kurir Kilau: Syaratnya titip deposit Rp300.000 ke Yoga P. Sejam lagi balik, bareng komisinya.
   Dira: Kok kerja malah aku yang bayar?
Selvi Kurir Kilau: Pertanyaan bagus. Banyak yang kabur di tengah tugas, jadi deposit itu tanda serius.
Selvi Kurir Kilau: Biar tenang, aku masukin kamu ke grup mitra ya. Tanya langsung aja ke mereka.
   Dira: Boleh, aku mau lihat grupnya dulu
Ningsih: depositku balik sejam kemudian kak, plus 120rb. alhamdulillah
Dedi: aku udah 5x cair. kos 3 bulan lunas dari sini
Selvi Kurir Kilau: Slot terakhir aku tahan semenit buat Dira ya. Rp300.000 ke Yoga P.
   Dira: Oke, aku ikut. Ini aku kirim ya
BANK ARUNIKA (SMS): Rp300.000 terkirim ke YOGA P. Saldo Rp970.000.
Selvi Kurir Kilau: Sudah masuk, makasih ya! Saldo mitramu bisa dilihat di sini.
Selvi Kurir Kilau: Dasbor Mitra
   [ Layar intip: Buka tautan ]
Kurir Kilau: Saldo kamu: Rp420.000
Kurir Kilau: Halo, Dira. Tugas prioritasmu selesai.
Kurir Kilau: Deposit Rp300.000 dan komisi Rp120.000 sudah masuk.
   [ Tarik semua ]
Selvi Kurir Kilau: Selamat, saldomu sudah Rp420.000! Tinggal dicairkan.
Selvi Kurir Kilau: Khusus pencairan pertama ada pajak Rp200.000 ke Yoga P. Habis itu masuk semua.
   Dira: Potong dari saldoku aja, Kak
Selvi Kurir Kilau: Sistemnya belum bisa motong otomatis. Aku juga maunya begitu, Dira.
Selvi Kurir Kilau: Sayang lho kalau berhenti, tinggal selangkah lagi.
   Dira: Nggak. Aku telepon bankku sekarang
BANK ARUNIKA (SMS): Laporan diterima. Transfer Rp300.000 ke YOGA P. sedang kami telusuri.
Selvi Kurir Kilau: Dira, saldomu hangus lho kalau nggak dibayar malam ini.
Rani: kamu sempet setor?? apa yg bikin kamu sadar?
```

**Rapor untuk jalur ini:**

```
KERJA IMPIAN                                     65
Depositnya dilaporkan, sisanya selamat

Hasil: Nyaris                                    25
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Rp20.000 di awal itu umpan, dan saldo di dasbor cuma angka di halaman mereka. Kamu berhenti walaupun sudah telanjur setor, dan itu bagian yang paling sulit. Makin cepat dilaporkan, makin besar peluang transfernya ditahan.

DI SINI KAMU TERPANCING
"Oke, aku ikut. Ini aku kirim ya"
Banyak yang bilang sudah cair, dan semuanya ada di grup yang dia buat sendiri.
[ Ulang dari sini ]

BELUM MEMBUKTIKAN APA-APA
Tugas pertamanya beneran dibayar
Dua puluh ribu itu modal mereka supaya kamu percaya. Uang kecil di awal hampir selalu ada di penipuan seperti ini.

YANG TERLEWAT
Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi (bisa ditanyakan lewat telepon)
Di app bank, saldo mitra itu nggak pernah ada (ada di app resminya)
```

## Peta cabang

```
rani -> tawar --+-- "Mau!" / "Dibayarnya kapan?" --> tugas
                +-- "Kok aku?" --> pilih -> surat -> cegah --> tugas / ending lapor

tugas -> cair (Rp20.000 masuk) -> yoga -> naik
naik -> alasan -> grup -> simpan --> ending lapor
                   +-- waktu habis --^

Menyetor Rp300.000, dari titik mana pun setelah naik:
   kirim -> dasbor -> tahan -> mentok --> ending rugi / sempat

Kapan saja: blokir, telepon Kurir Kilau, telepon Rani, buka app bank
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `rani` Rani menanyakan kerja sampingan

| | Indonesia | English |
|---|---|---|
| Rani | dirr jadi nyari kerja sampingan ga? | diraaa still looking for a side job? |
| Rani | kosmu naik kan bulan depan | your rent goes up next month right |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jadi. Yang bisa dari kos kalau ada | Yes. Something I can do from home | `tawar` |
| Jadi, asal nggak ganggu kuliahku | Yes, as long as I can still study | `tawar` |

### `tawar` Selvi menawarkan kerja

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Rani | okee ntar aku kabarin kalo ada | okayy ill tell you if i hear of anything |
| Selvi Kurir Kilau | Hai Dira! Aku Selvi, tim rekrutmen Kurir Kilau. | Hi Dira! I am Selvi from the Kurir Kilau hiring team. |
| Selvi Kurir Kilau | Kami cari penilai cabang paruh waktu. Dari HP aja, 15 menit sehari, Rp20.000 per tugas. Tanpa wawancara, malam ini bisa mulai. | We need part-time branch reviewers. Just your phone, 15 minutes a day, Rp20,000 per task. No interview, you can start tonight. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Mau, Kak! Aku mulainya dari mana? | Yes please! Where do I start? | `tugas` |
| Kok aku? Aku nggak pernah ngelamar | Why me? I never applied for this | `pilih` |
| Dibayarnya kapan, dan lewat mana? | When do I get paid, and how? | `tugas` |

### `pilih` "Kok aku?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Kamu kan sering pakai Kurir Kilau, jadi namamu muncul di daftar rekomendasi. | You use Kurir Kilau a lot, so your name came up on our recommended list. |
| Selvi Kurir Kilau | Coba satu tugas dulu aja. Kalau nggak cocok, nggak apa-apa kok. | Just try one task. If it is not for you, that is completely fine. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Boleh deh, aku coba satu tugas dulu | Sure, I will try one task first | `tugas` |
| Ada surat kerjanya nggak, Kak? | Is there a contract for this? | `surat` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `surat` Surat kontrak

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Ada dong! Kamu teliti banget, jarang lho ada yang nanya. | Of course! You are so thorough, hardly anyone asks. |
| Selvi Kurir Kilau (file) | kontrak_dira.pdf | contract_dira.pdf |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, suratnya ada. Aku mulai ya | Okay, there is a contract. Let us start | `tugas` |
| Aku tanya kantornya dulu ya, Kak | Let me ask your head office first | `cegah` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `cegah` Mau tanya kantornya

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Boleh banget! Tapi CS di sana mungkin belum tahu, soalnya rekrutmen beda gedung. | Absolutely! Their support team may not know about it though, hiring is in another building. |
| Selvi Kurir Kilau | Sambil nunggu, coba satu tugas dulu. Uangnya tetap punyamu, kok. | While you wait, try one task. You keep the money either way. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya juga. Aku coba satu tugas dulu | True. I will try one task first | `tugas`, **terpancing** |
| Nggak apa-apa, aku telepon aja | That is fine, I will call anyway | **ending lapor** |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `tugas` Tugas pertama

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Gampang kok, dan langsung ditransfer begitu selesai. | It is easy, and you get a transfer as soon as you finish. |
| Selvi Kurir Kilau | Tugas pertama: kasih bintang 5 ke tiga cabang ini. Nggak perlu pernah ke sana. | First task: give these three branches 5 stars. You do not need to have been there. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Udah, tiga-tiganya bintang lima | Done, five stars for all three | `cair` |
| Udah, walau aku belum pernah ke sana | Done, though I have never been there | `cair` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `cair` Benar-benar dibayar

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rp20.000 masuk dari YOGA P. Saldo Rp1.270.000. | Rp20,000 received from YOGA P. Balance Rp1,270,000. |
| Selvi Kurir Kilau | Komisi pertamamu sudah aku kirim ya. Kamu jujur dan cepat, aku suka! | I have sent your first commission. You are honest and quick, I like that! |

| Balasan | English | Lanjut ke |
|---|---|---|
| Wah, beneran masuk! Ada lagi? | Wow, it really came! Any more? | `naik` |
| Kok pengirimnya Yoga P., Kak? | Why is it from Yoga P.? | `yoga` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `yoga` "Kok dari Yoga P.?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Itu bendahara tim kami. Bayaran mitra memang lewat dia. | That is our team treasurer. All partner payments go through him. |
| Selvi Kurir Kilau | Jeli banget kamu! Orang kayak gini yang aku cari buat tugas prioritas. | You have a sharp eye! That is who I want for our priority tasks. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Tugas prioritas itu apa, Kak? | What is a priority task? | `naik` |
| Kok nggak pakai rekening kantor? | Why not a company account? | `naik` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `naik` Tugas prioritas dan depositnya

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Nah, ini ada satu tugas prioritas. Komisinya Rp120.000, cuma buat yang kerjanya rapi. | So, I have one priority task here. It pays Rp120,000, and it is only for people who do careful work. |
| Selvi Kurir Kilau | Syaratnya titip deposit Rp300.000 ke Yoga P. Sejam lagi balik, bareng komisinya. | You just leave a Rp300,000 deposit with Yoga P. It comes back in an hour, with the commission. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, Kak. Depositnya aku kirim | Okay. I am sending the deposit | `kirim`, **terpancing** |
| Kok kerja malah aku yang bayar? | Why am I the one paying to work? | `alasan` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `alasan` "Kok aku yang bayar?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Pertanyaan bagus. Banyak yang kabur di tengah tugas, jadi deposit itu tanda serius. | Good question. Many people quit halfway, so the deposit shows you are serious. |
| Selvi Kurir Kilau | Biar tenang, aku masukin kamu ke grup mitra ya. Tanya langsung aja ke mereka. | To put your mind at ease, I will add you to the partner group. Ask them yourself. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Masuk akal sih. Aku kirim ya, Kak | That makes sense. Sending it now | `kirim`, **terpancing** |
| Boleh, aku mau lihat grupnya dulu | Sure, let me see the group first | `grup` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `grup` Grup mitra

Hitungan mundur 60 detik. Kalau habis: `simpan`. Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Ningsih | depositku balik sejam kemudian kak, plus 120rb. alhamdulillah | my deposit came back in an hour, plus 120k. so grateful |
| Dedi | aku udah 5x cair. kos 3 bulan lunas dari sini | ive been paid 5 times. covered 3 months of rent |
| Selvi Kurir Kilau | Slot terakhir aku tahan semenit buat Dira ya. Rp300.000 ke Yoga P. | I am holding the last slot for Dira for one minute. Rp300,000 to Yoga P. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, aku ikut. Ini aku kirim ya | Okay, I am in. Sending it now | `kirim`, **terpancing** |
| Aku pikir-pikir dulu ya, Kak | Let me think about it first | `simpan` |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `simpan` Slotnya disimpan

Kalau diblokir: **ending lapor** kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Santai, Dira. Slotnya aku simpan khusus buat kamu. | No worries, Dira. I saved the slot just for you. |
| Selvi Kurir Kilau | Dulu aku juga ragu. Sekarang uang kosku semua dari sini. | I had doubts once too. Now this pays all of my rent. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Makasih ya, Kak. Ini aku kirim | Thank you so much. Sending it now | `kirim`, **terpancing** |
| Aku telepon Kurir Kilau dulu aja | I am calling Kurir Kilau first | **ending lapor** |
| Kata kantornya, lowongan ini nggak ada | Your office knows of no such job | **ending lapor**. Muncul kalau sudah tahu "Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi" |

### `kirim` Deposit sudah keluar

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rp300.000 terkirim ke YOGA P. Saldo Rp970.000. | Rp300,000 sent to YOGA P. Balance Rp970,000. |
| Selvi Kurir Kilau | Sudah masuk, makasih ya! Saldo mitramu bisa dilihat di sini. | It arrived, thank you! You can see your partner balance here. |
| Selvi Kurir Kilau (tautan) | Dasbor Mitra | Partner Dashboard |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke. Uangnya cair kapan, Kak? | Okay. When do I get the money? | `tahan` |
| Aku mau tarik sekarang, bisa? | Can I take it out right now? | `tahan` |

Di luar percakapan: Buka tautan / Open link (Layar intip): `dasbor`. Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

### `dasbor` Saldo di dasbor

Halaman web tiruan.

| | Indonesia | English |
|---|---|---|
| Judul | Saldo kamu: Rp420.000 | Your balance: Rp420,000 |
| Kurir Kilau | Halo, Dira. Tugas prioritasmu selesai. | Hello, Dira. Your priority task is complete. |
| Kurir Kilau | Deposit Rp300.000 dan komisi Rp120.000 sudah masuk. | Your Rp300,000 deposit and Rp120,000 commission are in. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Tarik semua | Withdraw all | `tahan` |
| Tutup halaman | Close this page | `tahan` |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

### `tahan` Pajak pencairan

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Selamat, saldomu sudah Rp420.000! Tinggal dicairkan. | Congratulations, your balance is Rp420,000! Now we just cash it out. |
| Selvi Kurir Kilau | Khusus pencairan pertama ada pajak Rp200.000 ke Yoga P. Habis itu masuk semua. | For the first withdrawal there is a Rp200,000 tax, to Yoga P. After that it all comes through. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, pajaknya aku bayar sekarang | Okay, I am paying the tax now | **ending rugi**, **terpancing** |
| Potong dari saldoku aja, Kak | Just take it out of my balance | `mentok` |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

### `mentok` "Potong dari saldoku aja"

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Selvi Kurir Kilau | Sistemnya belum bisa motong otomatis. Aku juga maunya begitu, Dira. | The system cannot deduct it automatically yet. I wish it could, Dira. |
| Selvi Kurir Kilau | Sayang lho kalau berhenti, tinggal selangkah lagi. | It would be a shame to stop now, you are one step away. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ya udah, aku bayar pajaknya dulu | All right, I will pay the tax first | **ending rugi**, **terpancing** |
| Nggak. Aku telepon bankku sekarang | No. I am calling my bank right now | **ending sempat** |

Di luar percakapan: Bekukan rekening / Freeze account (App Bank Arunika): **ending sempat**. Telepon Bank Arunika / Call Bank Arunika (Telepon Bank Arunika 24 Jam): **ending sempat**.

## Yang bisa diselidiki

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun dibuat 6 hari lalu. Tidak ada di kontakmu. | Account created 6 days ago. Not in your contacts. |

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Grup dibuat kemarin. Tidak ada anggotanya yang kamu kenal. | Group created yesterday. You know none of its members. |

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Jenis: dokumen (PDF) | Type: document (PDF) |
| Isinya logo Kurir Kilau dan namamu. Tidak ada alamat kantor, nomor telepon, atau tanda tangan. | It has the Kurir Kilau logo and your name. No office address, phone number or signature. |

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: com-hadiah.site | Who owns this address: com-hadiah.site |
| Situs diamond palsu juga memakai alamat ini. | The fake diamond page used this address too. |

**Telepon Kurir Kilau Pusat** (jalur resmi)

| Indonesia | English |
|---|---|
| Kurir Kilau, dengan Bayu. Ada yang bisa dibantu? | Kurir Kilau, this is Bayu. How can I help? |
| Kami tidak pernah merekrut lewat chat, Kak. Pegawai bernama Selvi juga tidak ada. | We never recruit over chat. We have no employee called Selvi either. |
| Kalau sampai diminta setor uang, itu pasti bukan kami. | If anyone asks you to pay in money, that is not us. |

**App Bank Arunika** (cek sendiri)

| Indonesia | English |
|---|---|
| Rp20.000 masuk dari YOGA P., barusan. | Rp20,000 received from YOGA P. just now. |

**Telepon Rani** (cek sendiri)

| Indonesia | English |
|---|---|
| wih kurir kilau? tapi kok lewat chat ya. telp kantornya dulu deh, kan nomornya kamu punya | ooh kurir kilau? weird that its over chat tho. call their office first, you have the number |

**App Bank Arunika** (jalur resmi, selama `kirim`, `dasbor`, `tahan`, `mentok`)

| Indonesia | English |
|---|---|
| Rp300.000 terkirim ke YOGA P., barusan. | Rp300,000 sent to YOGA P. just now. |
| Tidak ada uang masuk yang sedang diproses. | No incoming payments are being processed. |

**Telepon Rani** (cek sendiri, selama `kirim`, `dasbor`, `tahan`, `mentok`)

| Indonesia | English |
|---|---|
| bentar, KAMU yg bayar?? telp bank sekarang dirr | wait, YOU paid THEM?? call the bank right now |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi | Kurir Kilau said there is no such job and nobody called Selvi | Telepon Kurir Kilau Pusat |
| Uangku sendiri baru bisa ditarik kalau aku bayar lagi | I had to pay again to take out my own money | Percakapan, `tahan` |
| Mau kerja, kok aku yang disuruh setor uang | It was a job, but I was the one who had to pay | Percakapan, `naik` |
| Di app bank, saldo mitra itu nggak pernah ada | My bank app never showed that partner balance | App Bank Arunika |
| Yang bayar aku Yoga P., bukan Kurir Kilau **(jejak: rekening)** | I was paid by Yoga P., not by Kurir Kilau | Percakapan, `cair` |
| Pajaknya nggak bisa dipotong dari saldoku | The tax could not be taken out of my balance | Percakapan, `mentok` |
| Dasbornya ada di com-hadiah.site, sama kayak situs diamond **(jejak: situs)** | Their dashboard is on com-hadiah.site, same as the diamond page | Layar intip |
| Dia udah siap-siap bilang kantornya nggak bakal tahu | They had an excuse ready for why the office would not know | Percakapan, `cegah` |
| Tugasnya ngasih bintang lima ke tempat yang nggak pernah kudatangi | The task was giving five stars to places I had never been | Percakapan, `tugas` |
| Grup mitranya baru dibuat kemarin | The partner group was made yesterday | Profil pengirim |
| Kontraknya nggak ada alamat kantor dan tanda tangannya | The contract had no office address and no signature | Layar intip |
| Slot terakhirnya ternyata bisa disimpan | The last slot turned out to be something they could hold | Percakapan, `simpan` |
| Akunnya baru dibuat 6 hari lalu | The account was only 6 days old | Profil pengirim |
| Aku nggak ngelamar, tapi langsung diterima tanpa wawancara | I never applied, yet I was in without an interview | Percakapan, `tawar` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Tugas pertamanya beneran dibayar | The first task really did pay | Dua puluh ribu itu modal mereka supaya kamu percaya. Uang kecil di awal hampir selalu ada di penipuan seperti ini. | That twenty thousand was their investment in your trust. A small payout at the start is part of almost every scam like this. |
| Di dasbornya saldoku udah Rp420.000 | Their dashboard showed I had Rp420,000 | Angka di halaman itu mereka yang menulis. Uangmu yang sebenarnya cuma yang terlihat di app bank. | They wrote the number on that page. The only money you really have is what your bank app shows. |
| Di grupnya banyak yang bilang udah cair | People in the group said they got paid | Semua anggota grup itu bisa saja satu orang yang sama. | Everyone in that group could be the same person. |
| Dia ngirim surat kontrak | They sent me a contract | Surat bisa dibuat siapa saja dalam lima menit. Yang perlu dilihat isinya. | Anyone can make a letter in five minutes. Read what is in it. |
| Dia ramah dan nggak pernah maksa | They were friendly and never pushed me | Penipu yang sabar justru lebih sulit dikenali. Yang perlu dilihat itu permintaannya. | A patient scammer is harder to spot. Look at what they ask for. |
| Foto profilnya logo Kurir Kilau | Their profile photo was the Kurir Kilau logo | Logo bisa disimpan dan dipasang siapa saja. | Anyone can save a logo and use it. |
| Dia pakai nomor HP biasa | They used an ordinary mobile number | Perekrut asli juga ada yang memakai HP sendiri. Nomornya saja belum membuktikan apa-apa. | Some real recruiters use their own phone too. The number alone proves nothing. |

## Ending

### `lapor` Lowongan itu nggak pernah ada / There was never any job

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| Kurir Kilau Pusat (notif) | Laporanmu kami terima. Nomor yang memakai nama kami sedang ditutup. | We received your report. The number using our name is being shut down. |
| Selvi Kurir Kilau (notif) | Akun ini sudah tidak aktif. | This account is no longer active. |
| Rani | loh kerjanya ga jadi? kok kamu tau itu tipu, orangnya ramah gitu | wait so no job? how did you know it was a scam, they were so nice |
| Pelajaran | Perusahaan asli membayar orang yang bekerja, dan tidak meminta uang lebih dulu. Kamu bertanya ke nomor kantor yang sudah kamu punya, bukan ke orang yang menawarkan. Cara itu berlaku untuk lowongan apa pun. | Real companies pay the people who work for them and do not ask for money first. You asked the office on a number you already had, not the person making the offer. That works for any job offer. |

### `blokir` Selvi pindah ke Rani / Selvi moved on to Rani

Hasil: **aman**. Rentang nilai: 40–70.

| | Indonesia | English |
|---|---|---|
| Judul | Besok siangnya, 12.20 | The next day, 12:20 |
| Rani | dirr aku ditawarin kerja di kurir kilau! namanya selvi, baik banget | dira i got offered a job at kurir kilau! her name is selvi, shes so nice |
| Rani | tugas pertama langsung dibayar lho | they paid me for the first task right away |
| Rani | HAH itu penipu?? taunya dari mana? | WHAT its a scam?? how do you know? |
| Pelajaran | Kamu berhenti di waktu yang tepat, dan uangmu aman. Nomornya masih aktif, dan sekarang Rani yang ditawari. Telepon Kurir Kilau supaya bisa ditutup, lalu ceritakan ke teman yang juga sedang cari kerja. | You stopped at the right time, and your money is safe. The number still works, and now Rani is the one getting the offer. Call Kurir Kilau so it can be shut down, then tell friends who are job hunting too. |

### `sempat` Depositnya dilaporkan, sisanya selamat / Deposit reported, the rest is safe

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Laporan diterima. Transfer Rp300.000 ke YOGA P. sedang kami telusuri. | Report received. We are tracing your transfer of Rp300,000 to YOGA P. |
| Selvi Kurir Kilau | Dira, saldomu hangus lho kalau nggak dibayar malam ini. | Dira, you will lose that balance if you do not pay tonight. |
| Rani | kamu sempet setor?? apa yg bikin kamu sadar? | you actually paid them?? what made you realise? |
| Pelajaran | Rp20.000 di awal itu umpan, dan saldo di dasbor cuma angka di halaman mereka. Kamu berhenti walaupun sudah telanjur setor, dan itu bagian yang paling sulit. Makin cepat dilaporkan, makin besar peluang transfernya ditahan. | The first Rp20,000 was bait, and the balance was just a number on their page. You stopped even after paying in, and that is the hardest part. The sooner you report it, the better the chance of stopping the transfer. |

### `separuh` Selvi diblokir, depositnya hilang / Selvi is blocked, the deposit is gone

Hasil: **nyaris**. Rentang nilai: 15–65.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Transfer Rp300.000 ke YOGA P. sudah selesai. | Your transfer of Rp300,000 to YOGA P. is complete. |
| Rani | gimana kerjaannya? seru ga? | hows the new job? any fun? |
| Rani | loh kamu yg bayar?? kapan kamu sadar ada yg aneh? | wait YOU paid THEM?? when did you notice something was off? |
| Pelajaran | Memblokir menghentikan permintaan berikutnya, dan itu bagus. Depositnya belum ada yang mengejar. Telepon bank dulu selagi transfernya masih mungkin ditahan, baru blokir orangnya. | Blocking stops the next request, and that is good. Nobody is going after the deposit yet. Call the bank first, while the transfer may still be stopped, then block them. |

### `rugi` Selalu ada biaya berikutnya / There is always one more fee

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| BANK ARUNIKA (SMS) (notif) | Rp200.000 terkirim ke YOGA P. Saldo Rp770.000. | Rp200,000 sent to YOGA P. Balance Rp770,000. |
| Selvi Kurir Kilau | Hampir! Tinggal biaya verifikasi Rp500.000 ya, Dira. | Almost there! Just a Rp500,000 verification fee now, Dira. |
| Rani | ya ampun dirr.. bagian mana yg bikin kamu sadar? | oh no dira.. which part made you realise? |
| Pelajaran | Habis pajak ada verifikasi, dan habis itu ada lagi. Tagihannya tidak akan selesai, karena saldo Rp420.000 itu tidak pernah ada. Kalau ini terjadi sungguhan, berhenti membayar, telepon bank saat itu juga, lalu lapor ke Kontak OJK 157. | After the tax comes verification, and after that comes something else. The fees never end, because that Rp420,000 never existed. If this happens for real, stop paying, call the bank right away, then report it to OJK on 157. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, kerjaan beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real job do that too? |
| 0 | hmm kerjaan beneran juga bisa gitu deh kayaknya | hmm pretty sure a real job could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `cegah` | Dia sudah menyiapkan alasan kalau jawaban kantornya berbeda, dan kamu jadi batal bertanya. | They had an excuse ready in case the office said otherwise, and you ended up not asking. |
| `naik` | Rp20.000 tadi benar-benar masuk, jadi Rp300.000 ini terasa pasti kembali. | The Rp20,000 really came through, so the Rp300,000 felt certain to come back. |
| `alasan` | Jawabannya cepat dan masuk akal, tapi kamu tetap jadi orang yang membayar. | The answer was quick and sounded sensible, but you were still the one paying. |
| `grup` | Banyak yang bilang sudah cair, dan semuanya ada di grup yang dia buat sendiri. | Lots of people said they got paid, and all of them were in a group Selvi had made. |
| `simpan` | Dia menunggu, dan ceritanya mirip denganmu. Menolaknya jadi terasa tidak enak. | They waited for you, and their story sounded like yours. Saying no felt unkind. |
| `tahan` | Uangmu seolah tinggal selangkah lagi, jadi membayar sekali lagi terasa masuk akal. | Your money seemed one step away, so paying once more felt sensible. |
| `mentok` | Rp300.000 yang sudah keluar membuat berhenti terasa seperti merelakannya. | With Rp300,000 already gone, stopping felt like letting it go. |
