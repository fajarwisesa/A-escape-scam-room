# Naskah: Telepon Ibu (Mum’s Call)

Tanggal: 23 Desember 2026. Status: **menunggu persetujuan Fajar**, sudah bisa dimainkan di build lokal. Bab 4, kasus dalam. Jam di HP saat mulai: 19.05. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/telepon-ibu.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Kasus akhir, dan perannya dibalik. Ada yang mengaku sebagai Dira ke Ibu: jatuh dari motor, harus dioperasi malam ini, butuh Rp4.500.000. Penipunya tahu tanggal lahir Dira dan isi paket Ibu, dan sudah berpesan supaya Ibu tidak percaya pada telepon dari nomor Dira yang asli. **Sekarang Dira yang dicurigai,** dan yang dipertaruhkan tabungan Ibu.

**Kenapa pemain bisa keliru:** semua yang biasanya membuat orang percaya sudah dipakai penipunya: suara, tanggal lahir, isi paket. Refleks pertama pemain adalah membentak, memohon, atau menyebut hal yang ternyata sudah bocor. Yang berhasil justru memberi Ibu cara untuk memeriksa sendiri.

**Gaya Ibu:** kalimat lengkap. Selama curiga ia memakai "saya" dan "anak saya". Begitu percaya, ia kembali ke "Ibu" dan "Nak". Penipunya tidak pernah bicara langsung, hanya terdengar dari cerita Ibu. Balasan yang terbuka lewat jejak sengaja tidak diberi tanda, supaya pemain mengenalinya sendiri.

## Contoh satu kali main

Jalur dengan satu kekeliruan, dibantu satu jejak (situs), ditulis utuh supaya terasa alurnya:

```
Rani: dir kamu di mana??
Rani: ibumu barusan nelpon, nanya kamu masih sama aku ngga. suaranya kayak abis nangis
Rani: pas kutanya kenapa langsung ditutup
   Dira: Di kos dari sore. Ibu kenapa?
Ibu: Kamu yang ambil HP anak saya, ya?
Ibu: Dira sudah cerita dari nomor barunya. Dia jatuh dari motor, dan malam ini harus dioperasi.
Ibu: Katanya, siapa pun yang telepon dari nomor ini jangan dipercaya.
   Dira: Bu, ini Dira. Aku sehat, lagi di kos
Ibu: Suaramu memang mirip. Tapi Dira sudah bilang, sekarang suara dan wajah orang bisa ditiru komputer.
Ibu: Dira yang satunya tahu tanggal lahirnya, sama isi paket yang saya kirim. Kamu punya bukti apa?
   Dira: Paketnya rendang sama kaus kaki kan, Bu?
Ibu: Dia juga jawab begitu. Rendang, kaus kaki, semuanya cocok.
Ibu: Jadi saya harus percaya yang mana? Dokternya sudah menunggu.
   Dira: Tanya kami berdua, yang nggak ada di chat
Ibu: Yang tidak pernah ditulis... Umur lima tahun, Dira hilang di pasar. Ketemunya di mana?
Ibu: Yang satunya juga saya tanya sekarang, biar adil.
   Dira: Di kios ikan. Aku lagi kasih makan kucing
Ibu: Kucing belang. Kamu nangis waktu Ibu ajak pulang.
Ibu: Yang satunya malah marah. Katanya ini darurat, jangan tanya aneh-aneh.
Ibu: Tinggal satu pencet lagi, Nak. Penerimanya Yoga P. Ibu kira itu nama dokternya.
   Dira: Makasih ya Bu, udah mau dengerin aku
Ibu: Eh, dia kirim pesan lagi. Katanya kalau uangnya belum ada, isi nomor kartu saja di halaman klinik.
Ibu: Ini ada tautannya. Harus Ibu apakan, Nak?
   Dira: Pasti com-hadiah.site. Simpan, kita lapor bank
BANK ARUNIKA (SMS): Tiga hari kemudian, 09.10
BANK ARUNIKA (SMS): Laporanmu soal YOGA P. dan com-hadiah.site kami teruskan. Bank penerima sudah membekukan rekeningnya.
Ibu: Nak, nanti malam Ibu telepon. Kita bikin kata sandi keluarga. Jangan ditulis di sini.
Rani: ibumu udah mau transfer loh. ketauannya dari mana kalo itu bukan kamu?
```

**Rapor untuk jalur ini:**

```
TELEPON IBU                                      100
Rekening Yoga P. dibekukan

Hasil: Aman                                      50
Cara mengecek: Lewat jalur resmi                 30
Alasan ke Rani: 2 dari 2 kuat                    20

YANG BISA KAMU BAWA
Cerita mereka selalu baru, tapi rekening, alamat situs, dan kalimatnya itu-itu saja. Simpan buktinya dan laporkan, karena satu laporan bisa menghentikan beberapa penipuan sekaligus. Malam ini, sepakati juga satu kata sandi dengan keluargamu.

DI SINI KAMU KELIRU
"Paketnya rendang sama kaus kaki kan, Bu?"
Isi paket itu pernah ditulis di chat, jadi bukan rahasia lagi. Orang yang satunya sudah menyebutnya lebih dulu.
[ Ulang dari sini ]
```

## Peta cabang

```
rani --> maling --+-- "Aku sehat, lagi di kos" --> suara (60 detik) --+
                  +-- [jejak skrip] --> kaget -------------------------+
                  +-- membentak --> tutup                              |
                                                                       v
  "Ini isi paketnya" --> sama --+--> uji --+-- jawab --> percaya / [jejak data] bocor
                                |          +-- menghindar --> tutup
                                +-- memohon --> tutup

tutup --+-- "Telepon satpam kosku" --> lihat
        +-- "Angkat teleponku" --> ending rugi

Sebelum Ibu percaya, kapan saja: telepon Pak Joko --> pos --> lihat
[jejak rekening] di suara, kaget, sama, tutup --> yoga

lihat / percaya / yoga --+-- menyalahkan Ibu --> ending malu
                         +-- berterima kasih --> tautan
bocor --> tautan --+-- telepon bank --> ending bank
                   +-- balas penipunya --> ending kabur
                   +-- [jejak situs] simpan dan lapor --> ending tuntas
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `rani` Rani bertanya kamu di mana

| | Indonesia | English |
|---|---|---|
| Rani | dir kamu di mana?? | dir where are you?? |
| Rani | ibumu barusan nelpon, nanya kamu masih sama aku ngga. suaranya kayak abis nangis | your mom just called to ask if you were still with me. she sounded like shed been crying |
| Rani | pas kutanya kenapa langsung ditutup | i asked what was wrong and she hung up |

| Balasan | English | Lanjut ke |
|---|---|---|
| Di kos dari sore. Ibu kenapa? | At home since this afternoon. Is she okay? | `maling` |
| Hah? Aku nggak kenapa-kenapa kok | What? Nothing is wrong with me though | `maling` |

Di luar percakapan: Telepon Ibu / Call Mum (Telepon Ibu): `maling`.

### `maling` "Kamu yang ambil HP anak saya?"

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Kamu yang ambil HP anak saya, ya? | You are the one who took my child’s phone, are you not? |
| Ibu | Dira sudah cerita dari nomor barunya. Dia jatuh dari motor, dan malam ini harus dioperasi. | Dira told me everything from the new number. There was a motorbike accident, and the operation is tonight. |
| Ibu | Katanya, siapa pun yang telepon dari nomor ini jangan dipercaya. | I was told not to believe anyone who calls from this number. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Bu, ini Dira. Aku sehat, lagi di kos | Mum, this is Dira. I am fine, I am at home | `suara` |
| Itu penipu, Bu! Masa gitu aja percaya? | That is a scammer! How could you fall for it? | `tutup`, **terpancing** |
| Dia nyuruh Ibu jangan cerita ke siapa-siapa? | Did they tell you not to tell anyone about it? | `kaget`. Muncul kalau punya jejak skrip dari kasus lain |

Di luar percakapan: Telepon Pak Joko / Call Joko (Telepon Pos Satpam Kos): `pos`.

### `suara` "Kamu punya bukti apa?"

Lewat telepon, tampil sebagai teks. Hitungan mundur 60 detik. Kalau habis: `tutup`.

| | Indonesia | English |
|---|---|---|
| Ibu | Suaramu memang mirip. Tapi Dira sudah bilang, sekarang suara dan wajah orang bisa ditiru komputer. | You do sound alike. But Dira warned me that computers can copy a voice and a face these days. |
| Ibu | Dira yang satunya tahu tanggal lahirnya, sama isi paket yang saya kirim. Kamu punya bukti apa? | The other one knew the birth date, and what was in the parcel I sent. What proof do you have? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Paketnya rendang sama kaus kaki kan, Bu? | It was rendang and socks, was it not, Mum? | `sama`, **terpancing** |
| Tanya yang nggak pernah kita tulis di HP | Ask me something we never put in a chat | `uji` |
| Uangnya dikirim ke Yoga P., kan, Bu? | The money goes to Yoga P., does it not? | `yoga`. Muncul kalau punya jejak rekening dari kasus lain |

Di luar percakapan: Telepon Pak Joko / Call Joko (Telepon Pos Satpam Kos): `pos`.

### `kaget` "Kok kamu tahu?"

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Iya. Supaya yang lain tidak ikut panik, katanya. Kok kamu tahu? | Yes. So that nobody else would panic. How do you know that? |
| Ibu | Tapi dia juga tahu tanggal lahir Dira, sama isi paket yang saya kirim. | But the other one knew Dira’s birth date too, and what was in the parcel I sent. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Paketnya rendang sama kaus kaki kan, Bu? | It was rendang and socks, was it not, Mum? | `sama`, **terpancing** |
| Tanya yang nggak pernah kita tulis di HP | Ask me something we never put in a chat | `uji` |
| Uangnya dikirim ke Yoga P., kan, Bu? | The money goes to Yoga P., does it not? | `yoga`. Muncul kalau punya jejak rekening dari kasus lain |

Di luar percakapan: Telepon Pak Joko / Call Joko (Telepon Pos Satpam Kos): `pos`.

### `sama` Penipunya menjawab hal yang sama

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Dia juga jawab begitu. Rendang, kaus kaki, semuanya cocok. | That is what I heard before. Rendang, socks, it all matched. |
| Ibu | Jadi saya harus percaya yang mana? Dokternya sudah menunggu. | So which of you am I supposed to believe? The doctor is waiting. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Tanya kami berdua, yang nggak ada di chat | Ask us both something that is in no chat | `uji` |
| Ya percaya aku lah, Bu! Aku kan anak Ibu | Me, of course! I am your own child, Mum | `tutup`, **terpancing** |
| Uangnya dikirim ke Yoga P., kan, Bu? | The money goes to Yoga P., does it not? | `yoga`. Muncul kalau punya jejak rekening dari kasus lain |

Di luar percakapan: Telepon Pak Joko / Call Joko (Telepon Pos Satpam Kos): `pos`.

### `uji` Pertanyaan yang tidak pernah ditulis

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Yang tidak pernah ditulis... Umur lima tahun, Dira hilang di pasar. Ketemunya di mana? | Something we never wrote down... When Dira was five, we got separated at the market. Where did I find my child? |
| Ibu | Yang satunya juga saya tanya sekarang, biar adil. | I am asking the other one right now too, to be fair. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Di kios ikan. Aku lagi kasih makan kucing | At the fish stall. I was feeding a cat | `percaya` |
| Nanti aja, Bu. Pokoknya jangan kirim dulu | Later, Mum. Just do not send anything yet | `tutup`, **terpancing** |
| Kios ikan. Itu nggak ada di dataku yang dicuri | The fish stall. That was not in what they stole | `bocor`. Muncul kalau punya jejak data dari kasus lain |

Di luar percakapan: Telepon Pak Joko / Call Joko (Telepon Pos Satpam Kos): `pos`.

### `tutup` Ibu menutup telepon

| | Indonesia | English |
|---|---|---|
| Ibu | Jangan telepon saya lagi. HP-nya ambil saja. | Do not call me again. Just keep the phone. |
| Ibu | Dokternya sudah menunggu. Uangnya saya kirim sekarang. | The doctor is waiting. I am sending the money now. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Telepon satpam kosku, Bu. Nomornya Ibu simpan | Call the guard at my place. You have his number | `lihat` |
| Bu, tolong angkat teleponku. Sebentar aja | Mum, please pick up my call. Just one minute | **ending rugi**, **terpancing** |
| Nama penerimanya Yoga P., kan? Itu penipu | It is going to Yoga P., right? That is a scammer | `yoga`. Muncul kalau punya jejak rekening dari kasus lain |

Di luar percakapan: Telepon Pak Joko / Call Joko (Telepon Pos Satpam Kos): `pos`.

### `pos` Pak Joko

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Pos Satpam Kos | Pos satpam, dengan Pak Joko. Lho, Kak Dira? Barusan lewat sini bawa galon. | Security post, Joko speaking. Dira? You just walked past me with a water jug. |
| Pos Satpam Kos | Ibu Kakak? Ada nomornya. Beliau sering telepon kalau kirim paket. | Your mother? Yes, I have her number. She often calls when she sends a parcel. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Tolong telepon Ibu, Pak. Bilang aku ada di kos | Please call her. Tell her I am here at home | `lihat` |
| Ibu lagi ditipu, Pak. Tolong bilang aku sehat | She is being scammed. Tell her I am fine | `lihat` |

### `lihat` Ibu menelepon balik

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Nak? Ibu baru bicara sama Pak Joko. Katanya kamu barusan lewat bawa galon. | Dear? I just spoke to Joko. He says you walked past him with a water jug. |
| Ibu | Kalau kamu di kos, yang di klinik itu siapa? Tangan Ibu masih gemetar. | If you are at home, then who is at that clinic? My hands are still shaking. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Makasih ya Bu, udah mau dengerin aku | Thank you for hearing me out, Mum | `tautan` |
| Lain kali jangan gampang percaya dong, Bu | Do not be so quick to believe next time, Mum | **ending malu**, **terpancing** |

### `percaya` Jawabannya cocok

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Kucing belang. Kamu nangis waktu Ibu ajak pulang. | The tabby. You cried when I said it was time to go. |
| Ibu | Yang satunya malah marah. Katanya ini darurat, jangan tanya aneh-aneh. | The other one got angry. It is an emergency, stop asking strange questions, that is what I got. |
| Ibu | Tinggal satu pencet lagi, Nak. Penerimanya Yoga P. Ibu kira itu nama dokternya. | I was one tap away, dear. It was going to Yoga P. I thought that was the doctor. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Makasih ya Bu, udah mau dengerin aku | Thank you for hearing me out, Mum | `tautan` |
| Lain kali jangan gampang percaya dong, Bu | Do not be so quick to believe next time, Mum | **ending malu**, **terpancing** |

### `yoga` Yoga P.

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | ...Iya, Yoga P. Ibu kira itu nama dokternya. | ...Yes, Yoga P. I thought that was the doctor. |
| Ibu | Padahal Ibu belum sebut nama itu ke siapa-siapa. Kok kamu bisa tahu, Nak? | But I have not said that name to anyone. How did you know, dear? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Nama itu juga yang mau nipu aku, Bu | That name tried to scam me too, Mum | `tautan` |
| Lain kali jangan gampang percaya dong, Bu | Do not be so quick to believe next time, Mum | **ending malu**, **terpancing** |

### `bocor` Yang tidak ada di data curian

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Kios ikan. Kamu lagi kasih makan kucing belang. | The fish stall. You were feeding that tabby. |
| Ibu | Yang satunya malah marah waktu Ibu tanya. Jadi yang dia tahu cuma yang pernah kamu tulis. | The other one got angry when I asked. So they only know what you once wrote down. |

| Balasan | English | Lanjut ke |
|---|---|---|
| Betul. Ibu nggak salah kalau sempat percaya | Exactly. It is not your fault for believing it | `tautan` |
| Iya, Bu. Uangnya belum sempat dikirim, kan? | Yes. You have not sent the money, have you? | `tautan` |

### `tautan` Umpan kedua

Lewat telepon, tampil sebagai teks.

| | Indonesia | English |
|---|---|---|
| Ibu | Eh, dia kirim pesan lagi. Katanya kalau uangnya belum ada, isi nomor kartu saja di halaman klinik. | Oh, another message. It says if I do not have the money, I can enter my card number on the clinic’s page. |
| Ibu | Ini ada tautannya. Harus Ibu apakan, Nak? | There is a link here. What should I do with it, dear? |

| Balasan | English | Lanjut ke |
|---|---|---|
| Jangan dibuka. Telepon bank, nomornya di kartu | Do not open it. Call the bank, the number on your card | **ending bank** |
| Balas, Bu. Bilang kita udah tahu dia penipu | Write back, Mum. Tell them we know it is a scam | **ending kabur**, **terpancing** |
| Pasti com-hadiah.site. Simpan, kita lapor bank | It will be com-hadiah.site. Save it for the bank | **ending tuntas**. Muncul kalau punya jejak situs dari kasus lain |

## Yang bisa diselidiki

**Telepon Rani** (tidak dihitung mengecek)

| Indonesia | English |
|---|---|
| dir gimana?? barusan kutelpon balik ibumu, sibuk terus | dir whats going on?? i tried your mom again, shes always on another call |
| ada yg bisa liat langsung kamu di kos ga? suruh dia yg ngomong ke ibumu | is there anyone who can actually see you at your place? get them to talk to your mom |

**Telepon Rani** (tidak dihitung mengecek)

| Indonesia | English |
|---|---|
| gimana ibumu? ga jadi transfer kan?? | hows your mom? she didnt send it right?? |

**Telepon Bank Arunika 24 Jam** (jalur resmi)

| Indonesia | English |
|---|---|
| Bank Arunika, dengan Sari. Ada yang bisa dibantu? | Bank Arunika, this is Sari. How can I help? |
| Rekening Ibu cuma bisa diurus oleh Ibu sendiri, Kak. Minta beliau menelepon kami, nomornya ada di belakang kartu. | Only your mother can manage her account. Please ask her to call us. The number is on the back of her card. |

**Telepon Ibu** (tidak dihitung mengecek)

| Indonesia | English |
|---|---|
| Kamu masih tersambung dengan Ibu. | You are already on a call with Mum. |

**Telepon Ibu** (tidak dihitung mengecek, selama `tutup`, `pos`)

| Indonesia | English |
|---|---|
| Nomor yang Anda hubungi sedang sibuk. Silakan coba beberapa saat lagi. | The number you are calling is busy. Please try again later. |

**Telepon Pos Satpam Kos** (tidak dihitung mengecek)

| Indonesia | English |
|---|---|
| Pos satpam, dengan Pak Joko. Aman, Kak. Saya jaga di sini sampai pagi. | Security post, Joko speaking. All quiet. I am here until morning. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Uangnya diminta ke Yoga P., bukan ke klinik | The money was meant for Yoga P., not for the clinic | Percakapan, `percaya` |
| Ditanya soal masa kecilku, dia malah marah | Asked about my childhood, they got angry instead | Percakapan, `percaya` |
| Satpam kos lihat sendiri aku sehat | The guard at my place saw for himself that I was fine | Percakapan, `lihat` |
| Dia nyuruh Ibu jangan cerita ke siapa-siapa | They told my mum not to tell anyone | Percakapan, `kaget` |
| Nggak dapat transferan, dia ganti minta nomor kartu | When no money came, they asked for her card number | Percakapan, `tautan` |
| Dia nyuruh Ibu jangan percaya telepon dariku | They told my mum not to believe any call from me | Percakapan, `maling` |

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
| Dia tahu tanggal lahirku dan isi paket Ibu | They knew my birth date and what was in the parcel | Itu cuma menunjukkan datamu sudah bocor. Siapa pun yang memegangnya bisa menyebutkannya. | That only shows your details had leaked. Anyone holding them could say the same. |
| Dia pakai nomor baru | They were using a new number | Ibu juga pernah ganti nomor, dan itu memang Ibu. | Mum changed her number too, and that really was her. |
| Katanya aku harus dioperasi malam ini | They said I needed an operation tonight | Kabar darurat kadang memang benar. Yang perlu dilihat, boleh dicek dulu atau tidak. | Emergencies are sometimes real. What matters is whether you are allowed to check. |

## Ending

### `tuntas` Rekening Yoga P. dibekukan / Yoga P.’s account is frozen

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| Judul | Tiga hari kemudian, 09.10 | Three days later, 09:10 |
| BANK ARUNIKA (SMS) (notif) | Laporanmu soal YOGA P. dan com-hadiah.site kami teruskan. Bank penerima sudah membekukan rekeningnya. | We passed on your report about YOGA P. and com-hadiah.site. The receiving bank has frozen the account. |
| Ibu | Nak, nanti malam Ibu telepon. Kita bikin kata sandi keluarga. Jangan ditulis di sini. | Dear, I will ring you tonight. We need a family password. Do not write it down here. |
| Rani | ibumu udah mau transfer loh. ketauannya dari mana kalo itu bukan kamu? | your mom was about to send it. what gave it away that it wasnt you? |
| Pelajaran | Cerita mereka selalu baru, tapi rekening, alamat situs, dan kalimatnya itu-itu saja. Simpan buktinya dan laporkan, karena satu laporan bisa menghentikan beberapa penipuan sekaligus. Malam ini, sepakati juga satu kata sandi dengan keluargamu. | Their story is new every time, but the account, the web address and the lines stay the same. Save the evidence and report it, because one report can stop several scams at once. And tonight, agree on a password with your family. |

### `bank` Tabungan Ibu utuh / Mum’s savings are safe

Hasil: **aman**. Rentang nilai: 80–100.

| | Indonesia | English |
|---|---|---|
| Judul | Satu jam kemudian, 20.20 | An hour later, 20:20 |
| Ibu | Kata bank, rekening Ibu aman. Nomor yang tadi sudah Ibu laporkan. | The bank says my account is safe. I have reported that number. |
| Ibu | Minggu ini pulang, ya. Ibu masak rendang lagi. | Come home this weekend, will you? I am making rendang again. |
| Rani | ibumu udah mau transfer loh. ketauannya dari mana kalo itu bukan kamu? | your mom was about to send it. what gave it away that it wasnt you? |
| Pelajaran | Suara, tanggal lahir, dan isi chat bisa ditiru. Yang meyakinkan Ibu adalah cara untuk memeriksa sendiri, bukan bujukan. Malam ini, sepakati satu kata sandi dengan keluargamu, dan jangan pernah menulisnya di chat. | A voice, a birth date and old chats can all be copied. Mum was convinced by a way to check for herself, and pleading would not have done it. Tonight, agree on a password with your family, and never write it in a chat. |

### `kabur` Akunnya hilang malam itu juga / The account vanished that same night

Hasil: **aman**. Rentang nilai: 35–85.

| | Indonesia | English |
|---|---|---|
| Judul | Besok sorenya, 16.40 | The next afternoon, 16:40 |
| Ibu | Nak, Bu Tuti juga dapat kabar anaknya harus dioperasi. Ceritanya persis sama. | Dear, Tuti next door was told her son needs an operation. It is the very same story. |
| Ibu | Mau Ibu tunjukkan buktinya, tapi semua pesannya sudah dia hapus. | I wanted to show her the proof, but they have deleted every message. |
| Rani | duitnya selamat sih. tapi ketauannya dari mana kalo itu bukan kamu? | at least the money is safe. but what gave it away that it wasnt you? |
| Pelajaran | Uang Ibu selamat, tapi pelakunya sempat menghapus bukti begitu tahu ia ketahuan. Ambil dulu tangkapan layarnya, laporkan ke bank dan ke Kontak OJK 157, baru blokir. Tidak ada gunanya berdebat dengan penipu. | Mum’s money is safe, but the scammer wiped the evidence as soon as they knew they were caught. Take screenshots first, report it to the bank and to OJK on 157, then block. Arguing with a scammer gets you nothing. |

### `malu` Ibu memilih diam / Mum kept it to herself

Hasil: **nyaris**. Rentang nilai: 15–65.

| | Indonesia | English |
|---|---|---|
| Judul | Besok siangnya, 12.25 | The next day, 12:25 |
| Ibu | Nak, jangan marah, ya. Semalam dia kirim halaman klinik, dan Ibu isi nomor kartu Ibu di situ. | Dear, please do not be angry. Last night they sent me the clinic’s page, and I put my card number in. |
| Ibu | Kartunya sudah diblokir bank. Ibu nggak enak mau cerita ke kamu. | The bank has blocked the card. I did not dare to tell you. |
| Rani | kasian ibumu, kayaknya takut dimarahin lagi. emang apa sih yg nunjukin itu bukan kamu? | your poor mom, i think shes scared of being told off again. so what showed it wasnt you? |
| Pelajaran | Orang yang hampir tertipu sudah cukup malu tanpa dimarahi. Karena takut disalahkan, Ibu tidak bercerita waktu umpan kedua datang. Ucapkan terima kasih karena sudah mau cerita, lalu temani sampai kartunya diamankan. | Someone who nearly got scammed is embarrassed enough already. Mum was afraid of being blamed, so she said nothing when the second bait came. Thank them for telling you, and stay with them until the card is safe. |

### `rugi` Tidak ada pasien bernama Dira / There is no patient called Dira

Hasil: **rugi**. Rentang nilai: 0–30.

| | Indonesia | English |
|---|---|---|
| Judul | Dua jam kemudian, 21.15 | Two hours later, 21:15 |
| Ibu | Siapa pun yang pegang HP ini, tolong. Saya sudah di klinik. | Whoever has this phone, please help me. I am at the clinic. |
| Ibu | Kata mereka, tidak ada pasien yang namanya Dira. | They say they have no patient called Dira. |
| Rani | aku otw nemenin ibumu ke kantor polisi. kalo diinget2, apa tandanya itu bukan kamu? | im on my way to go to the police with your mom. looking back, what showed it wasnt you? |
| Pelajaran | Memohon tidak memberi Ibu cara untuk memeriksa. Minta ia menelepon orang yang nomornya sudah ia simpan, atau menanyakan hal yang tidak pernah kalian tulis. Kalau uangnya terlanjur terkirim, telepon bank saat itu juga, lalu lapor ke Kontak OJK 157. | Pleading gave Mum no way to check. Ask her to call someone whose number she already has, or to ask something you never wrote down. If the money has already gone, call the bank right away, then report it to OJK on 157. |

## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, kamu yang asli juga bisa gitu ga sih? | one of those yes. the other, couldnt the real you do that too? |
| 0 | hmm kamu yang asli juga bisa gitu deh kayaknya | hmm pretty sure the real you could do that too |

## Kalimat "Di sini kamu keliru"

| Titik | Indonesia | English |
|---|---|---|
| `maling` | Ibu sedang ketakutan, lalu kamu membentaknya. Di telinganya, kamu jadi terdengar seperti orang yang mengambil HP itu. | Mum was frightened, and you snapped at her. To her ears, you sounded like the person who took the phone. |
| `suara` | Isi paket itu pernah ditulis di chat, jadi bukan rahasia lagi. Orang yang satunya sudah menyebutnya lebih dulu. | What was in that parcel had been written in a chat, so it was no longer a secret. The other caller had already said it. |
| `kaget` | Isi paket itu pernah ditulis di chat, jadi bukan rahasia lagi. Orang yang satunya sudah menyebutnya lebih dulu. | What was in that parcel had been written in a chat, so it was no longer a secret. The other caller had already said it. |
| `sama` | Dia juga bilang begitu. Meminta Ibu percaya tidak memberinya cara untuk memeriksa. | The other one said that too. Asking Mum to believe you gave her no way to check. |
| `uji` | Kamu panik, jadi pertanyaannya kamu lewati. Buat Ibu, yang menghindar itu yang palsu. | You panicked and skipped the question. To Mum, the one who dodges is the fake one. |
| `tutup` | Kamu meminta waktu, tapi Ibu tidak punya alasan untuk memberikannya. Yang ia butuhkan cara untuk memeriksa sendiri. | You asked for time, but Mum had no reason to give it. What she needed was a way to check for herself. |
| `lihat` | Kamu lega, jadi kalimat itu keluar begitu saja. Ibu mendengarnya sebagai dimarahi, lalu memilih diam. | You were relieved and it just slipped out. Mum heard it as a scolding, and decided to keep quiet. |
| `percaya` | Kamu lega, jadi kalimat itu keluar begitu saja. Ibu mendengarnya sebagai dimarahi, lalu memilih diam. | You were relieved and it just slipped out. Mum heard it as a scolding, and decided to keep quiet. |
| `yoga` | Kamu lega, jadi kalimat itu keluar begitu saja. Ibu mendengarnya sebagai dimarahi, lalu memilih diam. | You were relieved and it just slipped out. Mum heard it as a scolding, and decided to keep quiet. |
| `tautan` | Membalas memang terasa puas. Tapi dia jadi tahu kapan harus menghapus jejaknya, sebelum kalian sempat melapor. | Writing back does feel good. But it told them to wipe their tracks before you could report anything. |
