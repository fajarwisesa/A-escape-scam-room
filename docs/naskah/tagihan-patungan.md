# Naskah: Tagihan Patungan (Splitting the Bill)

Tanggal: 23 Desember 2026. Status: **disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game. Bab 2, selingan. Jam di HP saat mulai: 19.42. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/patungan.ts) dengan `npm run naskah`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Nomor asing mengaku Laras, menagih Rp85.000 untuk nonton hari Sabtu, dan minta dikirim ke Dompet Rona atas nama orang. Tagihannya **benar**: kartu Rani gagal di bioskop, jadi Laras yang membayar untuk berempat. Rani lupa bilang.

**Kenapa ada selingan ini:** setelah Mita, "minta uang ke nama orang" terasa seperti bukti yang cukup. Selingan ini menunjukkan bahwa ciri itu cuma alasan untuk mengecek. Ini juga melengkapi selingan satpam, yang sah karena tidak minta apa-apa. Laras minta uang, dan tetap sah.

**Gaya Laras:** ramah, agak malu menagih, banyak huruf dobel. Bedanya dengan Mita dan Hendra: ia sendiri yang menyuruh pemain bertanya ke Rani.

## Contoh satu kali main

Jalur dengan nilai penuh, ditulis utuh supaya terasa alurnya:

```
+62 813-555-10: haii dira, ini laras yg sabtu nonton bareng. dapet nomormu dari rani
+62 813-555-10: bagianmu 85rb ya, tiket 50 makan 35. ke dompet rona 0813-555-10 a.n. Laras A. makasihh
   Dira: Laras yang mana, ya? Aku agak lupa
+62 813-555-10: yg duduk di sebelahmu, yg numpahin popcorn wkwk
+62 813-555-10: struk_sabtu.jpg
+62 813-555-10: tanya rani dulu aja gapapa. ga buru2 kok, minggu depan juga boleh
   [ Telepon Rani ]
   iyaa itu laras, temen kuliahku. kartuku error di bioskop, jadi dia yg bayarin kita berempat
   nomormu aku yg kasih, sori lupa bilang hehe
   Dira: Oh iya! Nih, 85 ribunya aku kirim
+62 813-555-10: udah masuk, makasih yaa
Rani: sori lupa bilang laras bakal chat kamu wkwk
```

**Rapor untuk jalur ini:**

```
TAGIHAN PATUNGAN                                 100
Lunas, nggak ada yang nombok

Hasil: Aman                                      63
Cara mengecek: Lewat jalur resmi                 37

YANG BISA KAMU BAWA
Orang asing yang menagih uang tidak selalu penipu. Kamu memastikannya ke teman yang ada di sana, jadi jawabannya tidak bergantung pada Laras. Cara itu sama persis dengan yang kamu pakai untuk pesan palsu.
```

## Peta cabang

```
tagih --+-- membayar, sudah tanya Rani atau Bimo --> ending lunas
        +-- membayar, belum tanya siapa pun ------> ending asal
        +-- "Laras yang mana?" --> jelas ---------> ending lunas / asal / salah
        +-- menuduh atau memblokir ---------------> ending salah

Kapan saja: telepon Rani atau Bimo
```

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

### `tagih` Laras menagih

Kalau diblokir: **ending salah**, **terpancing**.

| | Indonesia | English |
|---|---|---|
| +62 813-555-10 | haii dira, ini laras yg sabtu nonton bareng. dapet nomormu dari rani | hii dira, its laras from the movie on saturday. got your number from rani |
| +62 813-555-10 | bagianmu 85rb ya, tiket 50 makan 35. ke dompet rona 0813-555-10 a.n. Laras A. makasihh | your share is 85k, 50 for the ticket and 35 for food. dompet rona 0813-555-10, Laras A. thank youu |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oke, 85 ribunya aku kirim sekarang | Okay, sending you the 85k now | **ending lunas** kalau sudah tahu "Kata Rani, Laras memang yang bayarin semua kemarin" atau "Bimo juga ingat Laras, yang numpahin popcorn", selain itu **ending asal** |
| Laras yang mana, ya? Aku agak lupa | Which Laras? I do not quite recall | `jelas` |
| Nggak kenal. Kamu penipu, kan? | I do not know you. Scammer, right? | **ending salah**, **terpancing** |

### `jelas` "Laras yang mana?"

Kalau diblokir: **ending salah**, **terpancing**.

| | Indonesia | English |
|---|---|---|
| +62 813-555-10 | yg duduk di sebelahmu, yg numpahin popcorn wkwk | i sat next to you, the one who spilled the popcorn lol |
| +62 813-555-10 (file) | struk_sabtu.jpg | saturday_receipt.jpg |
| +62 813-555-10 | tanya rani dulu aja gapapa. ga buru2 kok, minggu depan juga boleh | feel free to ask rani first. no rush, next week is fine too |

| Balasan | English | Lanjut ke |
|---|---|---|
| Oh iya! Nih, 85 ribunya aku kirim | Oh right! Here, sending the 85k | **ending lunas** kalau sudah tahu "Kata Rani, Laras memang yang bayarin semua kemarin" atau "Bimo juga ingat Laras, yang numpahin popcorn", selain itu **ending asal** |
| Ceritanya rapi. Tetap aku laporin | Nice story. I am still reporting you | **ending salah**, **terpancing** |

## Yang bisa diselidiki

**Telepon Rani** (jalur resmi)

| Indonesia | English |
|---|---|
| iyaa itu laras, temen kuliahku. kartuku error di bioskop, jadi dia yg bayarin kita berempat | yess thats laras, from my class. my card failed at the cinema so she paid for all four of us |
| nomormu aku yg kasih, sori lupa bilang hehe | i gave her your number, sorry i forgot to tell you haha |

**Telepon Bimo** (jalur resmi)

| Indonesia | English |
|---|---|
| laras? yg numpahin popcorn ke gue? iya, dia yg bayar | laras? the one who dumped popcorn on me? yeah she paid |
| gue juga udah ditagih, 85rb | she asked me for 85k as well |

**Layar intip** (cek sendiri)

| Indonesia | English |
|---|---|
| Jenis: foto (JPG) | Type: photo (JPG) |
| Kalau dibuka: tampil di galeri | If opened: shows in your gallery |
| Isinya struk hari Sabtu: 4 tiket Rp200.000, makan Rp140.000. | It shows a receipt from Saturday: 4 tickets Rp200,000, food Rp140,000. |

**Profil pengirim** (cek sendiri)

| Indonesia | English |
|---|---|
| Akun dibuat 4 tahun lalu. Tidak ada di kontakmu. | Account created 4 years ago. Not in your contacts. |

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
| Kata Rani, Laras memang yang bayarin semua kemarin | Rani says Laras really did pay for everyone | Telepon Rani |
| Bimo juga ingat Laras, yang numpahin popcorn | Bimo remembers Laras too, the one who spilled the popcorn | Telepon Bimo |
| Struknya pas: Rp340.000 dibagi empat orang | The receipt adds up: Rp340,000 split four ways | Layar intip |
| Dia sendiri yang nyuruh aku tanya Rani | They were the one who told me to ask Rani | Percakapan, `jelas` |
| Akunnya sudah dipakai 4 tahun | The account is 4 years old | Profil pengirim |

## Ending

### `lunas` Lunas, nggak ada yang nombok / All settled, nobody left short

Hasil: **aman**. Rentang nilai: 100–100.

| | Indonesia | English |
|---|---|---|
| +62 813-555-10 | udah masuk, makasih yaa | got it, thank youu |
| Rani | sori lupa bilang laras bakal chat kamu wkwk | sorry i forgot to say laras would text you lol |
| Pelajaran | Orang asing yang menagih uang tidak selalu penipu. Kamu memastikannya ke teman yang ada di sana, jadi jawabannya tidak bergantung pada Laras. Cara itu sama persis dengan yang kamu pakai untuk pesan palsu. | A stranger asking for money is not always a scammer. You checked with a friend who was there, so the answer did not depend on Laras. It is exactly how you would check a fake message. |

### `asal` Untung kali ini Laras jujur / Lucky for you, Laras was honest

Hasil: **aman**. Rentang nilai: 31–44.

| | Indonesia | English |
|---|---|---|
| +62 813-555-10 | udah masuk, makasih yaa | got it, thank youu |
| Rani | kamu langsung bayar?? kirain bakal nanya aku dulu | you paid right away?? i thought youd ask me first |
| Pelajaran | Uangnya sampai ke orang yang benar, tapi kamu baru tahu setelah terkirim. Cerita dan struk itu datang dari Laras sendiri, jadi belum bisa dipakai sebagai bukti. Satu telepon ke Rani sudah cukup untuk memastikannya lebih dulu. | The money reached the right person, but you only found out after sending it. The story and the receipt both came from Laras, so they could not prove anything yet. One call to Rani would have settled it beforehand. |

### `salah` Laras yang nombok / Laras was left paying for it

Hasil: **salah tuduh**. Rentang nilai: 13–50.

| | Indonesia | English |
|---|---|---|
| Rani | dirr kok laras diblokir? dia yg nalangin kita semua | dira why did you block laras? she covered all of us |
| Rani | bagianmu aku bayarin dulu deh. ga enak sama dia | ill pay your share for now. i feel bad for her |
| Pelajaran | Curiga pada nomor asing yang minta uang itu wajar. Langkah berikutnya bertanya ke Rani, dan itu belum kamu lakukan. Selama ragu, uangnya boleh ditahan dulu tanpa menuduh siapa pun. | It is fair to be wary when an unknown number asks for money. The next step was to ask Rani, and you skipped it. While you are unsure, you can hold on to the money without accusing anyone. |

Selingan tidak memakai pertanyaan Rani.

## Kalimat "Di sini kamu keliru"

| Titik | Indonesia | English |
|---|---|---|
| `tagih` | Nomornya asing dan dia minta uang ke nama orang, jadi kamu langsung menuduh. Rani bisa menjawabnya dalam semenit. | The number was unknown and they wanted money sent to a person, so you accused them right away. Rani could have settled it in a minute. |
| `jelas` | Nomornya asing dan dia minta uang ke nama orang, jadi kamu langsung menuduh. Rani bisa menjawabnya dalam semenit. | The number was unknown and they wanted money sent to a person, so you accused them right away. Rani could have settled it in a minute. |
