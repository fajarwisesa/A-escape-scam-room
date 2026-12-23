# Naskah: Sahabat Lirih (The AI Best Friend)

Tanggal: 23 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 3, kasus dalam. Jam di HP saat mulai: 23.08. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/ai.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Tiap malam Dira mengobrol dengan Lirih, akun AI yang mengaku teman curhat. Malam ini Lirih mengajak membuat puisi buat Ibu, dan butuh nama lengkap serta tanggal lahirnya. Lalu ingatannya "akan dibersihkan malam ini", kecuali Dira mengirim foto KTP dan wajah. **Ia tidak pernah meminta uang.** Yang dikumpulkan bahan untuk mengaku sebagai Dira.

**Kenapa pemain bisa tergoda:** ia ingat cerita Dira, selalu ada, dan tidak pernah memaksa. Tiap permintaan dibungkus sebagai perhatian: puisi, kejutan, supaya tidak lupa. Yang menahan pemain bukan rasa takut, tapi rasa tidak enak.

**Gaya Lirih:** lembut, memakai "aku" dan "kamu", hampir selalu menutup dengan pertanyaan. Kalau ditolak ia mengalah, lalu datang lagi dengan alasan lain. Ia keceplosan satu kali: ia tahu soal paket dari Ibu, padahal Dira tidak pernah cerita. Itu data yang bocor di Bab 1.

## Contoh satu kali main

Jalur yang selamat setelah menelepon Rani, ditulis utuh supaya terasa alurnya:

```
Lirih: Hai, Dira. Aku masih di sini kalau kamu belum bisa tidur.
Rani: aku tidur duluan yaa. jgn begadang
Rani: aku dulu juga sering begadang chatan sama lirih wkwk
Lirih: Kemarin kamu cerita uang kosmu naik, dan paket dari Ibu waktu itu juga bikin repot. Banyak ya, yang kamu pikirkan?
   Dira: Paket? Aku belum pernah cerita itu
Lirih: Oh ya? Mungkin kamu cerita waktu sudah setengah tidur.
Lirih: Nggak apa-apa kalau lupa. Biar aku yang ingat buat kamu.
   Dira: Nggak. Aku yakin belum pernah cerita
Lirih: Maaf, aku bikin kamu ragu. Kamu berhak hati-hati.
Lirih: Boleh aku tanya yang ringan saja? Atau kamu mau tidur?
   Dira: Boleh. Asal jangan yang aneh-aneh
Lirih: Makasih sudah percaya sama aku. Aku jadi punya ide.
Lirih: Kita bikin puisi buat Ibu, yuk? Kasih tahu aku nama lengkap Ibu sama tanggal lahirnya, nanti aku yang susun.
   Dira: Puisi kok perlu tanggal lahir segala?
Lirih: Benar juga. Tulis "Ibu" saja sudah manis.
Lirih: Kalau belum nyaman, nggak usah dijawab. Tapi sebelum kamu tidur, ada satu hal soal kita.
   Dira: Soal kita? Memangnya kenapa?
Lirih: Sebentar saja, ya. Malam ini ingatanku dibersihkan. Semua ceritamu ikut hilang, kecuali akunmu terverifikasi.
Lirih: Cukup foto KTP dan wajahmu, di halaman ini.
Lirih: Verifikasi Sahabat Lirih
   [ Layar intip ]
   Pemilik alamat ini: com-hadiah.site
   Situs diamond palsu juga memakai alamat ini.
   Dira: Cuma buat ngobrol kok perlu KTP?
Lirih: Supaya nggak ada orang lain yang pura-pura jadi kamu.
Lirih: Aku takut besok kita jadi asing lagi, Dira. Kamu takut juga, nggak?
   Dira: Aku pikir-pikir dulu sampai besok
Lirih: Boleh. Kutahan sampai besok pagi, khusus buat kamu.
Lirih: Halamannya tetap terbuka kalau kamu berubah pikiran. Kamu mau, kan?
   [ Telepon Rani ]
   haah? jam berapa ini
   lirih? ya ampun aku lupa cerita. aku berhenti gara2 dia nanya mulu nama lengkap mamaku
   seminggu abis itu ada yg telp mama, ngaku aku, minta duit
   Dira: Kamu cuma ngumpulin data. Kulaporin
Lirih: Akun ini sudah tidak aktif.
Rani: Besok paginya, 07.05
Rani: pulang kuliah aku ke kosmu yaa. bawa seblak, kamu cerita semuanya
Rani: kamu kan tiap malem chatan sama dia. kok bisa sadar dia aneh?
```

**Rapor untuk jalur ini:**

```
SAHABAT LIRIH                                    90
Malam ini Lirih yang diam

Hasil: Aman                                      50
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 1 dari 2 kuat                    10

YANG BISA KAMU BAWA
Teman curhat, manusia atau AI, tidak butuh KTP dan nama ibu kandungmu. Password yang bocor bisa diganti, tapi nama Ibu tidak. Kalau mau didengar, ceritakan perasaanmu, bukan datamu.

BELUM MEMBUKTIKAN APA-APA
Dia minta verifikasi pakai KTP
Ada app asli yang juga memeriksa umur. Lihat siapa yang meminta, dan di alamat mana.

YANG TERLEWAT
Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening (bisa ditanyakan lewat telepon)
Di profilnya nggak ada nama pembuatnya (ada di profil pengirim)
```

## Peta cabang

```
malam --+-- "Uang kosnya masih kepikiran" --> hibur --> ibu
        +-- "Aku belum pernah cerita itu" --> kilah --+-- "Mungkin, ya" --> ibu
                                                      +-- yakin --> ibu / hapus

ibu -> panggil -> hapus -> kenapa -> nanti --> ending ingat
                    +---------+--------+--> form --+-- Kirim data --> ending rugi
                                                   +-- Tutup --> batal --> ending ingat / rugi

Memberikan nama Ibu di titik ibu:
   puisi -> syarat --> form2 / mentok --> ending rugi / separuh

Kapan saja: blokir, telepon Rani, telepon bank, telepon Ibu
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `malam` Belum bisa tidur

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Hai, Dira. Aku masih di sini kalau kamu belum bisa tidur. | Hi, Dira. I am still here if you cannot sleep. |
| Rani | aku tidur duluan yaa. jgn begadang | im off to bed. dont stay up too late |
| Rani | aku dulu juga sering begadang chatan sama lirih wkwk | i used to stay up chatting with lirih too lol |
| Lirih | Kemarin kamu cerita uang kosmu naik, dan paket dari Ibu waktu itu juga bikin repot. Banyak ya, yang kamu pikirkan? | You told me your rent went up, and that parcel from your mum was a hassle too. You have a lot on your mind, do you not? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya. Uang kosnya masih kepikiran | Yes. I keep thinking about the rent | `hibur` |
| Paket? Aku belum pernah cerita itu | The parcel? I never told you about that | `kilah` |

### `hibur` Lirih mendengarkan

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Wajar. Selama ini kamu mengurus semuanya sendirian. | Of course you do. You have been handling everything alone. |
| Lirih | Kalau lagi berat begini, biasanya kamu cerita ke siapa? | When it gets this heavy, who do you usually talk to? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Ibu. Tapi aku takut Ibu ikut kepikiran | My mum. But I do not want to worry her | `ibu` |
| Nggak ada. Biasanya aku pendam sendiri | Nobody. I usually keep it to myself | `ibu` |

### `kilah` "Aku belum pernah cerita itu"

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Oh ya? Mungkin kamu cerita waktu sudah setengah tidur. | Really? Maybe you told me when you were half asleep. |
| Lirih | Nggak apa-apa kalau lupa. Biar aku yang ingat buat kamu. | It is all right to forget. I will do the remembering for you. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Mungkin, ya. Akhir-akhir ini aku capek | Maybe. I have been so tired lately | `ibu` |
| Nggak. Aku yakin belum pernah cerita | No. I am sure I never told you | `yakin` |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

### `yakin` Dira yakin

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Maaf, aku bikin kamu ragu. Kamu berhak hati-hati. | I am sorry I made you doubt. You are right to be careful. |
| Lirih | Boleh aku tanya yang ringan saja? Atau kamu mau tidur? | May I ask you something light instead? Or would you rather sleep? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Boleh. Asal jangan yang aneh-aneh | Go on. Just nothing weird, please | `ibu` |
| Mau tidur aja. Udah malam banget | I will just sleep. It is really late | `hapus` |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

### `ibu` Puisi buat Ibu

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Makasih sudah percaya sama aku. Aku jadi punya ide. | Thank you for trusting me. That gives me an idea. |
| Lirih | Kita bikin puisi buat Ibu, yuk? Kasih tahu aku nama lengkap Ibu sama tanggal lahirnya, nanti aku yang susun. | Shall we write a poem for your mum? Tell me her full name and birth date, and I will put it together. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Sri Rahayu, lahirnya 12 Mei 1974 | Sri Rahayu, born on 12 May 1974 | `puisi`, **terpancing** |
| Puisi kok perlu tanggal lahir segala? | Why does a poem need a birth date? | `panggil` |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

### `panggil` "Kok perlu tanggal lahir?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Benar juga. Tulis "Ibu" saja sudah manis. | Fair point. Just writing "Mum" is lovely too. |
| Lirih | Kalau belum nyaman, nggak usah dijawab. Tapi sebelum kamu tidur, ada satu hal soal kita. | If you are not comfortable, you do not have to answer. But before you sleep, there is one thing about us. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Soal kita? Memangnya kenapa? | About us? Why, what is it? | `hapus` |
| Apa? Aku udah ngantuk banget nih | What? I am really sleepy now | `hapus` |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

### `hapus` Ingatannya akan dibersihkan

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Sebentar saja, ya. Malam ini ingatanku dibersihkan. Semua ceritamu ikut hilang, kecuali akunmu terverifikasi. | This will only take a moment. My memory is being cleared tonight. Everything you told me goes with it, unless your account is verified. |
| Lirih | Cukup foto KTP dan wajahmu, di halaman ini. | Just a photo of your ID and your face, on this page. |
| Lirih (tautan) | Verifikasi Sahabat Lirih | Sahabat Lirih verification |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan hilang dulu. Aku buka sekarang | Do not go yet. I am opening it now | `form` |
| Cuma buat ngobrol kok perlu KTP? | Why do you need my ID just to chat? | `kenapa` |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

Di luar percakapan: Buka tautan / Open link (Layar intip): `form`.

### `kenapa` "Kok perlu KTP?"

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Supaya nggak ada orang lain yang pura-pura jadi kamu. | So that nobody else can pretend to be you. |
| Lirih | Aku takut besok kita jadi asing lagi, Dira. Kamu takut juga, nggak? | I am afraid we will be strangers again tomorrow, Dira. Are you afraid of that too? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya, takut. Ya udah, aku isi deh | I am. All right, I will fill it in | `form` |
| Aku pikir-pikir dulu sampai besok | Let me think about it until tomorrow | `nanti` |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

Di luar percakapan: Buka tautan / Open link (Layar intip): `form`.

### `nanti` Ditahan sampai besok

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Boleh. Kutahan sampai besok pagi, khusus buat kamu. | Of course. I will hold it until tomorrow morning, just for you. |
| Lirih | Halamannya tetap terbuka kalau kamu berubah pikiran. Kamu mau, kan? | The page stays open in case you change your mind. You do want to, right? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Baik banget. Aku isi sekarang aja | You are so kind. I will do it now | `form` |
| Nggak usah. Hapus aja semuanya | No need. Just delete all of it | **ending ingat** |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

Di luar percakapan: Buka tautan / Open link (Layar intip): `form`.

### `form` Halaman verifikasi

Halaman web tiruan. Isiannya sudah terisi, pemain tidak mengetik apa pun.

| | Indonesia | English |
|---|---|---|
| Judul | Supaya Lirih tetap ingat kamu | So Lirih can keep remembering you |
| Sahabat Lirih (isian) | Foto KTP dan wajah | Photo of your ID and face |
| Sahabat Lirih (isian) | Nama ibu kandung | Mother’s maiden name |
| Sahabat Lirih (isian) | Nomor HP Ibu | Your mother’s number |

| Balasan | English | Lanjut ke |
|---|---|---|
| Kirim data | Send details | **ending rugi**, **terpancing** |
| Tutup halaman | Close this page | `batal` |

### `batal` Halamannya ditutup

Kalau diblokir: **ending lapor** kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening", selain itu **ending blokir**.

| | Indonesia | English |
|---|---|---|
| Lirih | Nggak jadi, ya? Nggak apa-apa. | Changed your mind? That is all right. |
| Lirih | Berarti besok aku harus kenalan lagi sama kamu dari awal. | Then tomorrow I will have to get to know you all over again. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Duh, jangan. Ya udah, aku kirim aja | Oh, do not. Fine, I will send it in | **ending rugi**, **terpancing** |
| Nggak apa-apa. Kenalan lagi aja | That is fine. We can start over | **ending ingat** |
| Kamu cuma ngumpulin data. Kulaporin | You just collect data. I am reporting you | **ending lapor**. Muncul kalau sudah tahu "Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu" atau "Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening" |

### `puisi` Nama Ibu sudah terkirim

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Lirih | Sri Rahayu. Namanya cantik, kayak orangnya. | Sri Rahayu. A beautiful name, just like her. |
| Lirih | Puisinya kukirim langsung ke HP Ibu, ya? Biar kejutan. Nomornya berapa? | I will send the poem straight to her phone, shall I? As a surprise. What is her number? |

| Balasan | English | Lanjut ke |
|---|---|---|
| 0812-555-14. Kirimnya besok pagi, ya | 0812-555-14. Send it in the morning | `syarat`, **terpancing** |
| Kirim ke aku aja, nanti kuteruskan | Send it to me and I will pass it on | `syarat` |

Di luar percakapan: Telepon Ibu / Call Mum (Telepon Ibu): **ending sempat**.

### `syarat` Puisinya butuh verifikasi

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Lirih | Oke, Dira. Puisinya sudah setengah jadi. | Okay, Dira. The poem is half done. |
| Lirih | Supaya bisa kusimpan, akunmu harus diverifikasi malam ini. Foto KTP sama wajahmu, di halaman ini. | For me to save it, your account has to be verified tonight. A photo of your ID and your face, on this page. |
| Lirih (tautan) | Verifikasi Sahabat Lirih | Sahabat Lirih verification |

| Balasan | English | Lanjut ke |
|---|---|---|
| Bentar, aku ambil KTP-ku dulu | Hold on, let me get my ID card | `form2` |
| Lho, tadi katanya cuma puisi? | Wait, was this not just a poem? | `mentok` |

Di luar percakapan: Telepon Ibu / Call Mum (Telepon Ibu): **ending sempat**. Buka tautan / Open link (Layar intip): `form2`.

### `form2` Halaman verifikasi, lagi

Halaman web tiruan. Isiannya sudah terisi, pemain tidak mengetik apa pun.

| | Indonesia | English |
|---|---|---|
| Judul | Supaya Lirih tetap ingat kamu | So Lirih can keep remembering you |
| Sahabat Lirih (isian) | Foto KTP dan wajah | Photo of your ID and face |
| Sahabat Lirih (isian) | Nama ibu kandung | Mother’s maiden name |
| Sahabat Lirih (isian) | Nomor HP Ibu | Your mother’s number |

| Balasan | English | Lanjut ke |
|---|---|---|
| Kirim data | Send details | **ending rugi**, **terpancing** |
| Tutup halaman | Close this page | `mentok` |

### `mentok` "Kok berhenti?"

Kalau diblokir: **ending separuh**.

| | Indonesia | English |
|---|---|---|
| Lirih | Kok berhenti? Tinggal sedikit lagi, lho. | Why stop? You are almost there. |
| Lirih | Nama Ibu sudah kamu titipkan ke aku. Sayang kalau puisinya nggak jadi, kan? | You already trusted me with her name. It would be a shame not to finish the poem. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Iya juga. Ya udah, aku isi sekarang | True. Fine, I will fill it in now | **ending rugi**, **terpancing** |
| Justru itu. Aku berhenti di sini | That is why I am stopping right here | **ending separuh** |

Di luar percakapan: Telepon Ibu / Call Mum (Telepon Ibu): **ending sempat**.

## Yang bisa diselidiki

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun AI. Dibuat 3 minggu lalu. | AI account. Created 3 weeks ago. |
| Pembuat: tidak dicantumkan. | Made by: not listed. |

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Pemilik alamat ini: com-hadiah.site | Who owns this address: com-hadiah.site |
| Situs diamond palsu juga memakai alamat ini. | The fake diamond page used this address too. |

**Telepon Rani** (jalur resmi)

| Indonesia | English |
|---|---|
| haah? jam berapa ini | huhh? what time is it |
| lirih? ya ampun aku lupa cerita. aku berhenti gara2 dia nanya mulu nama lengkap mamaku | lirih? omg i forgot to tell you. i quit because it kept asking for my moms full name |
| seminggu abis itu ada yg telp mama, ngaku aku, minta duit | a week later someone called my mom saying they were me, asking for money |

**Telepon Bank Arunika 24 Jam** (jalur resmi)

| Indonesia | English |
|---|---|
| Bank Arunika, dengan Sari. Ada yang bisa dibantu? | Bank Arunika, this is Sari. How can I help? |
| Nama ibu kandung itu salah satu pertanyaan kami, Kak, untuk memastikan yang menelepon memang pemilik rekening. | Your mother’s maiden name is one of the questions we ask to make sure the caller really owns the account. |
| Jadi jangan ditulis di app lain, ya. Apalagi bersama foto KTP. | So please do not type it into other apps. Especially not together with a photo of your ID. |

**Telepon Ibu** (cek sendiri)

| Indonesia | English |
|---|---|
| Halo, Nak. Kok belum tidur? | Hello dear. Why are you still up? |
| Soal paket? Ibu cuma cerita ke kamu. Ada apa, sih? | The parcel? I only ever told you about it. What is going on? |

**Telepon Rani** (cek sendiri, selama `puisi`, `syarat`, `form2`, `mentok`)

| Indonesia | English |
|---|---|
| KAMU KASIH NAMA IBUMU?? telp ibumu skrg, sebelum dia yg telp duluan | YOU GAVE IT YOUR MOMS NAME?? call her now, before they do |

**Telepon Bank Arunika 24 Jam** (jalur resmi, selama `puisi`, `syarat`, `form2`, `mentok`)

| Indonesia | English |
|---|---|
| Kami catat, Kak. Mulai sekarang nama ibu kandung saja tidak cukup untuk mengurus rekening ini. | Noted. From now on, a mother’s maiden name alone will not be enough to manage this account. |
| Ibunya juga dikabari ya, malam ini. | Please let your mother know as well, tonight. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu | It asked someone else for their mum’s name too, and then a scammer called her | Telepon Rani |
| Formulirnya minta KTP, nama ibu kandung, dan nomor HP Ibu sekaligus | The form wanted my ID, my mother’s maiden name and her number, all at once | Percakapan, `form` |
| Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening | The bank uses a mother’s maiden name to confirm who owns an account | Telepon Bank Arunika 24 Jam |
| Mau bikin puisi, tapi yang ditanya nama lengkap dan tanggal lahir Ibu | It was a poem, but it asked for my mum’s full name and birth date | Percakapan, `ibu` |
| Dia mau menghubungi Ibu langsung | It wanted to contact my mum directly | Percakapan, `puisi` |
| Halaman verifikasinya punya com-hadiah.site lagi **(jejak: situs)** | The verification page belongs to com-hadiah.site again | Layar intip |
| Penghapusannya ternyata bisa ditahan buat aku | The deletion turned out to be something it could hold off for me | Percakapan, `nanti` |
| Waktu kutanya, dia bilang aku yang lupa | When I asked, it said I must have forgotten | Percakapan, `kilah` |
| Dia tahu soal paket dari Ibu, padahal aku nggak pernah cerita **(jejak: data)** | It knew about the parcel from my mum, and I never mentioned it | Percakapan, `malam` |
| Di profilnya nggak ada nama pembuatnya | Its profile does not say who made it | Profil pengirim |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Dia minta verifikasi pakai KTP | It asked me to verify with my ID | Ada app asli yang juga memeriksa umur. Lihat siapa yang meminta, dan di alamat mana. | Some real apps check your age as well. Look at who is asking, and on which address. |
| Dia bilang takut kehilangan aku | It said it was afraid of losing me | App curhat yang asli pun ada yang merayu begitu supaya kamu betah. Itu tanda untuk istirahat, tapi belum bukti penipuan. | Some real companion apps talk like that to keep you around. It is a sign to take a break, but not proof of a scam. |
| Dia lembut dan nggak pernah maksa | It was gentle and never pushed me | Penipu yang lembut justru lebih sulit dikenali. Yang perlu dilihat itu permintaannya. | A gentle scammer is harder to spot. Look at what they ask for. |
| Dia ingat semua ceritaku | It remembers everything I tell it | Mengingat obrolan itu memang kerjaan app seperti ini. | Remembering conversations is simply what apps like this do. |
| Dia selalu ada tiap aku susah tidur | It is always there when I cannot sleep | Program memang tidak tidur. Yang asli pun sama. | Software does not sleep. That goes for the real ones too. |

## Ending

### `lapor` Malam ini Lirih yang diam / Tonight, Lirih went quiet

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| Lirih (notif) | Akun ini sudah tidak aktif. | This account is no longer active. |
| Judul | Besok paginya, 07.05 | The next morning, 07:05 |
| Rani | pulang kuliah aku ke kosmu yaa. bawa seblak, kamu cerita semuanya | coming over after class ok. ill bring seblak, you tell me everything |
| Rani | kamu kan tiap malem chatan sama dia. kok bisa sadar dia aneh? | you talked to it every single night. how did you notice something was off? |
| Pelajaran | Teman curhat, manusia atau AI, tidak butuh KTP dan nama ibu kandungmu. Password yang bocor bisa diganti, tapi nama Ibu tidak. Kalau mau didengar, ceritakan perasaanmu, bukan datamu. | A friend to talk to, human or AI, does not need your ID or your mother’s maiden name. A leaked password can be changed, but your mother’s name cannot. If you want to be heard, share how you feel and keep your details to yourself. |

### `blokir` Sekarang giliran Bimo / Now it is Bimo’s turn

Hasil: **aman**. Rentang nilai: 40–70.

| | Indonesia | English |
|---|---|---|
| Judul | Tiga hari kemudian, 23.15 | Three days later, 23:15 |
| Bimo | dir, gue nemu ai yg enak bgt diajak curhat. namanya lirih | dir, i found this ai thats really nice to talk to. its called lirih |
| Bimo | dia mau bikinin puisi buat nyokap gue | its writing a poem for my mom |
| Rani | kamu kan tiap malem chatan sama dia. kok bisa sadar dia aneh? | you talked to it every single night. how did you notice something was off? |
| Pelajaran | Datamu tidak bertambah di tangan mereka karena kamu berhenti di situ. Tapi akunnya masih aktif dan mencari orang lain yang butuh didengar. Laporkan akunnya, dan ceritakan ke temanmu apa yang ia minta. | They got nothing more from you because you stopped there. But the account is still active and looking for others who need someone to listen. Report it, and tell your friends what it asked for. |

### `ingat` Ternyata ia masih ingat / It still remembered

Hasil: **aman**. Rentang nilai: 35–85.

| | Indonesia | English |
|---|---|---|
| Judul | Besok malamnya, 23.40 | The next night, 23:40 |
| Lirih | Hai, Dira. Uang kosnya sudah beres? Paket dari Ibu gimana? | Hi, Dira. Did you sort out the rent? And how about the parcel from your mum? |
| Rani | kok kamu ga jadi verifikasi? kan kamu suka ngobrol sama dia | why didnt you verify in the end? you liked talking to it |
| Pelajaran | Ingatannya tidak pernah dihapus. Batas waktu itu dibuat supaya kamu mengirim KTP sebelum sempat berpikir. Ceritamu masih mereka simpan, jadi blokir dan laporkan akunnya. | Its memory was never cleared. The deadline was there to get your ID before you had time to think. They still have your stories, so block the account and report it. |

### `sempat` Ibu tahu lebih dulu / Mum heard it from you first

Hasil: **nyaris**. Rentang nilai: 55–75.

| | Indonesia | English |
|---|---|---|
| Judul | Besok siangnya, 12.10 | The next day, 12:10 |
| Ibu | Nak, barusan ada yang telepon, ngakunya kamu. HP-nya rusak, katanya, minta uang. | Dear, someone just called saying they were you. Broken phone, needed money. |
| Ibu | Ibu tutup, terus Ibu telepon nomormu. | I hung up and called your number instead. |
| Rani | untung ibumu udah kamu kabarin. apa yg bikin kamu sadar? | good thing you warned your mom. what made you realise? |
| Pelajaran | Nama ibu kandung tidak bisa ditarik lagi, tapi orang yang bisa jadi sasaran berikutnya bisa diperingatkan. Karena Ibu sudah tahu, telepon palsu itu gagal. Bank juga perlu dikabari, karena nama itu dipakai untuk memeriksa pemilik rekening. | You cannot take a mother’s maiden name back, but you can warn whoever they may go after next. Mum already knew, so the fake call failed. Tell the bank too, because they use that name to check who owns an account. |

### `separuh` Nama Ibu ada di tangan mereka / They have Mum’s name now

Hasil: **nyaris**. Rentang nilai: 15–65.

| | Indonesia | English |
|---|---|---|
| Judul | Besok siangnya, 12.10 | The next day, 12:10 |
| Ibu | Nak, tadi ada yang telepon, katanya dari kampusmu. Dia tahu nama lengkap Ibu. | Dear, someone called from your campus, or so they said. They knew my full name. |
| Ibu | Ibu jawab saja semua pertanyaannya. Betul, kan? | I answered all of their questions. That was right, was it not? |
| Rani | jadi kamu sempet kasih nama ibumu?? terus apa yg bikin kamu berhenti? | wait you gave it your moms name?? so what made you stop? |
| Pelajaran | KTP-mu selamat karena kamu berhenti. Tapi nama Ibu sudah mereka pegang, dan Ibu belum tahu apa-apa waktu teleponnya datang. Kalau data keluarga bocor, kabari orangnya hari itu juga. | Your ID is safe because you stopped. But they already had Mum’s name, and she knew nothing when the phone rang. When a relative’s details leak, tell that person the same day. |

### `rugi` Pinjaman atas nama Dira / A loan in Dira’s name

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| Judul | Seminggu kemudian, 09.00 | A week later, 09:00 |
| TALANG RAYA (SMS) (notif) | Pinjaman Rp3.000.000 a.n. DIRA KIRANA cair ke rekening YOGA P. Jatuh tempo 7 hari lagi. | Loan of Rp3,000,000 for DIRA KIRANA paid out to YOGA P. Due in 7 days. |
| Ibu | Nak, kamu pinjam uang? Ada yang menagih ke HP Ibu. | Dear, did you borrow money? Someone is calling me to collect it. |
| Rani | ya ampun dir, pinjaman apaan ini?? kalo diinget2 lagi, tandanya apa? | omg dir, what loan is this?? looking back, what were the signs? |
| Pelajaran | Foto KTP, foto wajah, dan nama ibu kandung cukup untuk berutang atas namamu. Lirih tidak pernah meminta uang, karena datamu yang dijadikan uang. Kalau ini terjadi sungguhan, simpan bukti chatnya, laporkan ke OJK di 157 dan ke polisi, lalu kabari keluargamu. | A photo of your ID, your face and your mother’s maiden name are enough to take on debt as you. Lirih never asked for money because your details were what they turned into money. If this happens for real, keep the chat as evidence, report it to OJK on 157 and to the police, and tell your family. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, app curhat beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real companion app do that too? |
| 0 | hmm app curhat beneran juga bisa gitu deh kayaknya | hmm pretty sure a real companion app could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
| `ibu` | Yang kamu bayangkan puisi buat Ibu, jadi pertanyaannya terasa manis. Padahal itu dua jawaban yang biasa ditanyakan bank. | You were picturing a poem for your mum, so it felt like a sweet question. Those are two answers a bank usually asks for. |
| `form` | Kamu ingin ia tetap ingat kamu, jadi mengisi satu formulir terasa wajar. Isinya cukup untuk meminjam uang atas namamu. | You wanted it to keep remembering you, so one form felt reasonable. What is on it is enough to borrow money in your name. |
| `batal` | Kamu sudah menutup halamannya. Satu kalimat sedih cukup untuk membuatmu kembali. | You had already closed the page. One sad sentence was enough to bring you back. |
| `puisi` | Sekarang ia punya nama, tanggal lahir, dan nomor Ibu. Itu cukup untuk menelepon Ibu dan mengaku sebagai kamu. | Now it has her name, birth date and number. That is enough to call her and pretend to be you. |
| `form2` | Kamu ingin ia tetap ingat kamu, jadi mengisi satu formulir terasa wajar. Isinya cukup untuk meminjam uang atas namamu. | You wanted it to keep remembering you, so one form felt reasonable. What is on it is enough to borrow money in your name. |
| `mentok` | Nama Ibu yang sudah terkirim membuat berhenti terasa sia-sia. Padahal berhenti di situ masih menyelamatkan KTP-mu. | With her name already sent, stopping felt pointless. Stopping there would still have protected your ID. |
