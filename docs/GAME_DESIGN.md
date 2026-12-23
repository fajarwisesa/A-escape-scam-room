# Desain game Cyber Escape v2

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 22 Desember 2026**. Dasarnya opsi B di [DECISIONS.md](DECISIONS.md).

Semua teks chat di sini cuma contoh untuk menunjukkan bentuknya. Naskah OTP Call ditulis di Fase 3.

## 1. Gambaran singkat

Kamu memegang HP milik **Dira**. Pesan masuk satu per satu. Sebagian penipuan, sebagian sungguhan. Kamu membalas, menyelidiki, lalu bertindak, dan akibatnya langsung terlihat di HP yang sama.

Setelah tiap kasus, **Rani**, sahabat Dira, bertanya "kok kamu tau?". Di akhir game, giliran kamu yang harus meyakinkan **Ibu** sebelum ia mentransfer uang ke penipu.

| Target | Bagian desain yang mengejarnya |
|---|---|
| Paham tanpa dijelaskan | Kasus 1 dibuka dengan chat santai dari Rani. Pemain belajar membalas tanpa tutorial |
| Sempat ragu atau salah | Ada pesan sah, jawaban diacak, dan penipunya bereaksi |
| Bisa sebut 2 tanda | Rani meminta 2 alasan di tiap kasus |
| Mau lanjut sendiri | Notifikasi berikutnya sudah muncul, dan jejak pelakunya bersambung |

## 2. Alur

```
Beranda --Mulai--> chat Rani (kasus 1 langsung jalan)

Layar HP --ketuk notifikasi--> KASUS --> akibat --> tanya Rani --> rapor --+
   ^                                                                       |
   +------------------------ notifikasi berikutnya <-----------------------+

Bab tuntas --> ringkasan bab --> bab berikutnya --> kasus akhir --> rapor akhir
```

**Di dalam kasus**, pemain bebas berpindah:

1. **Membalas.** Pilih 1 dari 2 atau 3 balasan. Penipunya menjawab sesuai pilihan itu.
2. **Menyelidiki.** Buka profil, intip alamat tautan, buka app resmi, atau telepon kontak. Temuannya masuk Catatan. Tanda yang hanya lewat di percakapan tidak ditulis di Catatan, karena itu membocorkan jawabannya. Tanda seperti itu baru muncul saat Rani bertanya.
3. **Bertindak.** Menuruti, menolak, memblokir, atau mengamankan akun. Blokir selalu tersedia.

**Aturan alur:**

- Klik Mulai langsung membuka kasus 1. Pemain lama melihat tombol Lanjutkan.
- Bab berikutnya terbuka setelah semua pesan di bab itu selesai, apa pun hasilnya. Kalah tidak membuat pemain terkunci.
- Di dalam satu bab, urutannya bebas. Kecuali kasus 1, yang selalu pertama, dan kasus yang ceritanya menyambung, yang baru muncul setelah kasus sebelumnya selesai. Di Bab 2, Verification Email selalu pertama. Setelah itu Login Alert dan Free Premium Game bebas dipilih, E-Money Freeze menyusul Login Alert, dan tagihan patungan menyusul E-Money Freeze.
- Kalau tab tertutup di tengah kasus, pemain bisa melanjutkan dari titik terakhir.
- Saldo dan akun kembali normal di tiap kasus. Total kerugian tetap dicatat di halaman Rapor.

## 3. Isi game

11 kasus dan 3 selingan. Perkiraan satu putaran: 25–40 menit, belum diukur.

| Bab | Pesan | Bentuk | Yang membuat pemain tergoda | Cara cek yang benar | Jejak |
|---|---|---|---|---|---|
| **1. Pesan Masuk** | OTP Call | Dalam | SMS kodenya memang asli dari bank | Telepon bank dari app Kontak | Skrip |
| | Package Receipt | Dalam | Dira memang sedang menunggu paket | Telepon Kurir Kilau | Data |
| | Free Diamonds | Pendek | Teman grup bilang "gue udah dapet" | Buka app game | Rekening |
| | *Selingan: titipan di satpam* | Sah | Mirip kasus resi tadi | Telepon Kurir Kilau, pos satpam, atau Ibu | – |
| **2. Akun Kamu** | Verification Email | Pendek | Datang tepat setelah kasus diamond | Buka app game | Situs |
| | Login Alert | Pendek, **sah** | Terlihat sama palsunya dengan yang tadi | Buka app Dompet Rona | Data |
| | E-Money Freeze | Dalam | Peringatan tadi asli, jadi ini juga? | Telepon Dompet Rona | Skrip, rekening |
| | Free Premium Game | Pendek | Temannya memang asli, dan sudah memakainya sejak kemarin | Buka app game, lihat harga aslinya | Situs |
| | *Selingan: tagihan patungan* | Sah | Orang minta uang lewat chat | Telepon Rani | – |
| **3. Orang Baik** | Dream Job | Dalam | Mengaku dari Kurir Kilau, dan tugas pertama benar-benar dibayar | Telepon Kurir Kilau | Rekening, situs |
| | AI Best Friend | Dalam | Ia ingat cerita Dira dan selalu ada | Telepon Rani, yang pernah memakai app itu | Data, situs |
| | *Selingan: Ibu ganti nomor* | Sah | Persis pola "mama minta pulsa" | Telepon nomor lama Ibu | – |
| | Slow Phone | Pendek, **pemulihan** | Ingin buru-buru membuka app bank | Pinjam HP Rani, telepon bank | Data |
| **Akhir** | Telepon Ibu | Dalam | Refleksnya membentak atau memohon, padahal Ibu butuh cara memeriksa | Pak Joko, atau pertanyaan yang tidak pernah ditulis | Memakai semua jejak |

**Kasus akhir (dirinci 23 Desember 2026).** Seseorang memakai nama dan data Dira untuk meminta uang ke Ibu, dan sudah berpesan supaya Ibu tidak percaya pada telepon dari nomor Dira. Jadi perannya dibalik: kali ini Dira yang harus membuktikan diri. Suara, tanggal lahir, dan isi paket tidak menolong, karena penipunya juga punya. Yang berhasil adalah memberi Ibu cara memeriksa sendiri.

- **Jejak:** tiap jenis membuka satu kalimat. Skrip melewati titik yang berhitungan mundur, rekening langsung meyakinkan Ibu, data memperkuat jawaban Dira, situs membuka ending yang membuat rekening pelakunya dibekukan. Balasannya tidak diberi tanda, supaya pemain mengenalinya sendiri.
- **Tanpa jejak** nilai 100 tetap bisa dicapai. Pemeriksa naskah menolak kasus yang tidak memenuhi ini.
- **Jejak dibekukan saat kasus dimulai** dan tidak hilang waktu mengulang. Mengulang kasus lama hanya bisa menambah jejak.
- **Penutup.** Setelah Bab 3, rapor menyebut tinggal satu pesan dan jejak apa yang sudah disimpan. Setelah kasus akhir, rapor menyebut semua pesan selesai, rank yang didapat, atau berapa yang masih kurang.

**Urutan Bab 3 (diubah 23 Desember 2026).** Selingan Ibu ganti nomor sekarang menunggu kasus Lirih, bukan muncul paling akhir. Di kasus Lirih pemain baru tahu orang bisa mengaku sebagai keluarga, jadi curiga berlebihan paling mungkin terjadi tepat sesudahnya.

Tiap jenis jejak muncul di minimal dua kasus, jadi terlewat satu tidak berarti hilang selamanya.

**Tokoh penipu.** Masing-masing punya gaya sendiri, dan ini dipakai untuk semua naskah:

| Kasus | Gaya |
|---|---|
| OTP Call | Formal, sopan, memakai "Bapak/Ibu", mulai galak saat ditolak |
| Package Receipt | Singkat, banyak typo, memanggil "kak" |
| Verification Email | Resmi dan tenang, malah memberi nasihat keamanan. Yang mendesak justru Bimo, teman yang panik |
| E-Money Freeze | Lembut, menenangkan, memuji, membagi permintaannya jadi langkah kecil |
| Free Premium Game | Tidak ada penipu yang bicara. Nando jujur dan cuma meneruskan, halaman unduhannya yang sudah menyiapkan alasan |
| Dream Job | Ramah, sabar, memuji setiap keraguan, dan menyiapkan alasan sebelum pemain sempat mengecek |
| AI Best Friend | Hangat, bertanya terus, tidak pernah memaksa. Kalau ditolak ia mengalah, lalu datang lagi dengan alasan lain |
| Slow Phone | Tidak ada penipu yang bicara. Yang mendesak pertanyaan Rani dan notifikasi bank |

## 4. Wireframe

Contoh di bawah memakai lebar HP. Di desktop, HP berada di tengah dan Catatan selalu terbuka di kanannya. Di HP sungguhan, Catatan adalah tab keempat di baris bawah.

### Beranda dan layar HP

```
+--------------------------------+   +--------------------------------+
| CYBER ESCAPE            EN  =  |   | 19.42                 Dira     |
|                                |   |                                |
|                                |   | PESAN BARU                     |
|  Satu HP. Banyak pesan.        |   | +----------------------------+ |
|  Tidak semuanya jujur.         |   | | +62 851-555-03             | |
|                                |   | | kak ini paketnya, tolong...| |
|  [ Mulai ]                     |   | +----------------------------+ |
|                                |   | +----------------------------+ |
|  Pemain lama:                  |   | | Grup Mabar                 | |
|  [ Lanjutkan: 2 pesan baru ]   |   | | Bimo: gue udah dapet woy   | |
|                                |   | +----------------------------+ |
|                                |   |                                |
|  Rapor   Tim   Tentang         |   | Pesan Email Browser Kontak     |
|                                |   | Arunika  Rona  Arena Senja     |
+--------------------------------+   +--------------------------------+
```

**Yang jadi dibuat (Fase 6):** tombol bawah HP adalah Pesan, Kontak, Aplikasi, dan Catatan. Semua app resmi ada di dalam Aplikasi, supaya tombolnya tidak bertambah tiap bab. Kalau ada lebih dari satu pesan yang bisa dimainkan, semuanya tampil di layar terkunci dan pemain bebas memilih.

Notifikasi hanya menampilkan pengirim dan potongan pesan. Judul kasus baru muncul di rapor supaya tidak membocorkan isinya.

### Percakapan dan profil pengirim

```
+--------------------------------+   +--------------------------------+
| < CS Bank Arunika    [Profil]  |   | < Profil                       |
|   +62 812-555-04               |   |                                |
|                                |   |   (logo)  CS Bank Arunika      |
| Selamat malam, dengan Bpk/Ibu  |   |   +62 812-555-04               |
| Dira?                          |   |                                |
|                                |   | Tidak ada di kontakmu          |
|           Iya, ini siapa ya?   |   | Akun dibuat 2 hari lalu        |
|                                |   |                                |
| Kami dari Bank Arunika. Ada    |   | [ Blokir dan laporkan ]        |
| transaksi mencurigakan.        |   |                                |
| mengetik...                    |   |                                |
|--------------------------------|   |--------------------------------|
| "Akun diblokir dalam 0:45"     |   | + Dicatat: akun baru 2 hari    |
| [ Transaksi apa? Berapa?     ] |   |                                |
| [ Waduh, terus gimana dong?  ] |   |                                |
|                    Catatan (2) |   |                    Catatan (3) |
+--------------------------------+   +--------------------------------+
```

Hitungan mundur ditulis sebagai ucapan penipunya, bukan jam dari game. Angka di Catatan hanya menunjukkan yang sudah ditemukan, bukan sisanya.

### Intip tautan dan app resmi

```
+--------------------------------+   +--------------------------------+
| < Grup Mabar                   |   | BANK ARUNIKA                   |
|                                |   |                                |
| Bimo: nih buruan               |   | Saldo        Rp 1.250.000      |
|   [ Klaim 1000 Diamond ]       |   |                                |
|--------------------------------|   | HARI INI                       |
| ALAMAT ASLI                    |   | Kantin            - Rp 15.000  |
| arenasenja.com-hadiah.site     |   |                                |
|            ~~~~~~~~~~~~~~~     |   | Tidak ada transaksi lain       |
| Pemilik situs: com-hadiah.site |   | Tidak ada peringatan           |
|                                |   |                                |
| [ Buka ]        [ Jangan dulu ]|   | [ Bekukan kartu ]              |
+--------------------------------+   +--------------------------------+
```

Satu ketukan pada tautan selalu mengintip dulu. Tautan di game tidak pernah membuka situs sungguhan.

### Telepon dan akibat

```
+--------------------------------+   +--------------------------------+
|       Panggilan masuk          |   | 19.47                 Dira     |
|       CS Bank Arunika          |   |                                |
|       +62 812-555-04           |   | +----------------------------+ |
|                                |   | | BANK ARUNIKA               | |
| "Bapak/Ibu, kodenya sudah      |   | | Transfer berhasil          | |
|  masuk? Tolong dibacakan."     |   | | - Rp 1.200.000             | |
|                                |   | +----------------------------+ |
| [ Bentar, aku cari kodenya   ] |   |                                |
| [ Kenapa harus dibacakan?    ] |   |   Saldo                        |
|                                |   |   Rp 50.000                    |
|        ( Tutup telepon )       |   |                                |
|                                |   |   CS Bank Arunika              |
|                                |   |   sudah tidak aktif            |
+--------------------------------+   +--------------------------------+
```

Telepon ditampilkan sebagai teks, tanpa rekaman suara. Akibat tampil dulu sebagai kejadian di HP, tanpa tulisan "SALAH".

### Rani dan rapor

```
+--------------------------------+   +--------------------------------+
| < Rani                         |   | OTP CALL                       |
|                                |   | Kamu hampir ketipu        65   |
| eh kok kamu tau itu tipu??     |   |                                |
|                                |   | Hasil: lolos di detik akhir 25 |
| Pilih 2 alasan terkuat         |   | Cara cek: telepon bank      30 |
|                                |   | Alasan ke Rani: 1 dari 2    10 |
| [ ] Dia tahu nama lengkapku    |   |                                |
| [x] Dia minta kode OTP         |   | DI SINI KAMU TERPANCING        |
| [ ] Fotonya logo bank          |   | "Bentar, aku cari kodenya"     |
| [x] Bank bilang tak ada        |   | Kamu percaya karena SMS-nya    |
|     transaksi                  |   | asli.  [ Ulang dari sini ]     |
|                                |   |                                |
| [ Kirim ]                      |   | TERLEWAT                       |
|                                |   | Akunnya baru 2 hari (Profil)   |
|                                |   |                                |
|                                |   | [ Pesan berikutnya ]           |
+--------------------------------+   +--------------------------------+
```

Pilihan alasan diambil dari hal yang benar-benar dilihat pemain. Dua di antaranya pengecoh yang benar tapi tidak membuktikan apa-apa, seperti "dia tahu nama lengkapku".

Pada pesan sah, Rani bertanya "yakin itu asli? taunya dari mana?".

### Ringkasan bab, Rapor, dan Setelan

```
+--------------------------------+   +--------------------------------+
| RAPOR                          |   | SETELAN                        |
| Digital Rookie                 |   |                                |
| Rata-rata 78                   |   | Bahasa           [ ID ] [ EN ] |
| Digital Alert: tuntaskan Bab 1 |   | Suara            [ on ]        |
|                                |   | Musik            [ off ]       |
| Sempat hilang  Rp 1.200.000    |   | Kecepatan chat   [ Normal   ]  |
|                                |   | Kontras tinggi   [ off ]       |
| KASUS                          |   | Kurangi gerak    [ off ]       |
| OTP Call               65  [>] |   |                                |
| Package Receipt        90  [>] |   | UNTUK KELAS                    |
| 2 pesan belum dibuka           |   | Hitungan mundur  [ 2x lama  ]  |
|                                |   | Buka semua kasus [ off ]       |
| JEJAK      Skrip, Data         |   |                                |
| KEBIASAAN  Jalur Resmi 2/5     |   | [ Hapus progress ]             |
+--------------------------------+   +--------------------------------+
```

Hapus progress meminta konfirmasi dan menyebutkan apa saja yang hilang. Ringkasan bab memakai tampilan Rapor yang sama, ditambah kenaikan rank kalau ada.

## 5. Aturan main

### Tekanan waktu
- Hanya muncul saat penipunya memang mendesak, biasanya sekali per kasus.
- Waktu habis tidak pernah merugikan pemain. Penipunya yang berganti cara: makin galak, membujuk, atau diam.
- Lamanya mengikuti ucapan penipunya: 45 detik di kasus OTP dan diamond, 60 detik di kasus resi dan Dream Job. Pilihan di Setelan: normal, 2x lebih lama, atau mati. Hitungan berhenti kalau tab tidak dilihat.

### Pesan sah
- Asal memblokir merugikan: akun Dompet Rona diambil orang, atau Ibu menunggu tanpa kabar.
- Asal percaya aman untuk kali itu, tapi nilainya rendah karena tidak dicek.
- Membayar utang yang memang benar tidak dihitung sebagai uang hilang di Rapor.

### Bantuan
- Di dua kasus pertama, Rani memberi dorongan kalau pemain diam 40 detik, misalnya "coba buka profilnya deh". Setelah itu tidak ada bantuan.

### Mengulang
- "Ulang dari sini" kembali ke momen terpancing, bukan ke awal kasus.
- Nilai ulangan maksimal 80. Yang disimpan nilai terbaik.

## 6. Skor

Tiap kasus bernilai 0–100.

| Bagian | Nilai |
|---|---|
| **Hasil** | Aman 50, nyaris 25, salah tuduh 10, rugi 0 |
| **Cara cek terbaik** | Jalur resmi 30, cek sendiri (profil, alamat tautan) 10, tidak dicek atau cuma bertanya ke pengirimnya 0 |
| **Alasan ke Rani** | 10 per alasan yang kuat, maksimal 20 |

**Jalur resmi** artinya jalur yang tidak dikendalikan pengirimnya: app resmi, nomor di kontak, atau orangnya langsung.

Dua pengecualian, ditambahkan saat menulis naskah OTP:

- Kalau berakhir rugi, nilai cara cek maksimal 10, karena hasil ceknya tidak dipakai.
- Ending aman yang menyisakan masalah bernilai lebih rendah. Contoh: memblokir penipu tanpa mengganti kartu yang bocor bernilai 40, bukan 50.

Selingan tidak memakai pertanyaan Rani. Nilainya disetarakan ke 100, dan bobotnya seperlima kasus biasa.

**Rank** memakai rata-rata nilai semua pesan yang sudah selesai, jadi ambangnya selalu ikut skor maksimum. Rank tidak pernah turun.

| Rank | Syarat |
|---|---|
| Digital Rookie | Awal |
| Digital Alert | Bab 1 tuntas, rata-rata 60 |
| Cyber Defender | Bab 2 tuntas, rata-rata 70 |
| Scam Investigator | Semua tuntas, rata-rata 80 |

**Hasil simulasi rumus ini:**

| Cara bermain | Rata-rata akhir | Rank akhir |
|---|---|---|
| Cermat, satu alasan meleset tiap kasus | 91 | Scam Investigator |
| Memeriksa semua tapi keputusannya ragu | 65 | Digital Alert |
| Blokir semua | 46 | Digital Rookie |
| Pemula: sepertiga aman, sepertiga nyaris, sepertiga rugi | 42 | Digital Rookie |
| Cuma bertanya ke pengirimnya | 35 | Digital Rookie |
| Percaya semua | 17 | Digital Rookie |

Pemain yang kalah di putaran pertama tetap bisa mencapai rank tertinggi dengan mengulang.

**Empat badge kebiasaan:**

| Badge | Syarat |
|---|---|
| Jalur Resmi | Mengecek lewat jalur resmi di 5 kasus |
| Tenang | 3 kali tidak menuruti desakan saat ada hitungan mundur |
| Adil | Semua pesan sah selesai tanpa salah tuduh |
| Cepat Sadar | Sudah terpancing, lalu berhenti sebelum rugi |

## 7. Schema kasus

Satu kasus sama dengan satu file data. Schema ini dipakai semua kasus di `v2/src/cases/`. Yang berlaku adalah `v2/src/engine/schema.ts`, salinan di bawah diperbarui di Fase 6.

```ts
export type Txt = { id: string; en: string };
export type Go = { node: string } | { end: string } | { when: string; then: Go; else: Go }; // when: catatan yang sudah dimiliki
export type Trail = 'rekening' | 'skrip' | 'situs' | 'data';

export interface CaseDef {
  id: string;
  chapter: 1 | 2 | 3 | 4;           // 4 = kasus akhir
  size: 'dalam' | 'pendek' | 'selingan';
  truth: 'penipuan' | 'sah' | 'pemulihan' | 'campuran';
  after?: string;                   // baru muncul setelah kasus ini selesai, karena ceritanya menyambung ke sana
  real?: Txt;                       // pembanding di jawaban Rani, misalnya "bank beneran". Wajib kalau ada pertanyaan Rani
  title: Txt;                       // baru tampil setelah kasus selesai
  start: string;
  saldo: number;                    // saldo awal di tempat uang yang dipertaruhkan
  purse?: 'rona' | 'ibu';           // tempatnya. Kosong: Bank Arunika. 'ibu': tabungan Ibu, tidak tampil di app mana pun
  clock?: number;                   // jam mulai di HP, dalam menit sejak tengah malam. Kosong: 19.42
  people: Record<string, { name: Txt; handle: string; saved: boolean; logo?: Logo; group?: true }>;
  notes: Record<string, Note>;
  probes: Probe[];
  nodes: Record<string, Node>;
  endings: Record<string, Ending>;
}
export interface Note {
  text: Txt;
  proves: boolean;                  // true: alasan kuat. false: benar, tapi tidak membuktikan apa-apa
  why?: Txt;                        // untuk pengecoh: kenapa ini bukan bukti. Tampil di rapor kalau dipilih
  trail?: Trail;                    // jejak untuk kasus akhir
}
export interface Msg {
  kind?: 'teks' | 'notif' | 'judul' | 'kolom' | 'file' | 'tautan' | 'email';
  from: string;
  in?: string;                      // grup tempat pesan ini ditulis
  text: Txt;
  full?: Txt;                       // notif dan email: isi lengkapnya. file: ukurannya. kolom: isian yang sudah terisi
  button?: Txt;                     // email: tulisan di tombolnya. Alamatnya di `link` dan `url`
  link?: string;                    // id tautan atau file, supaya bisa diintip dan dibuka
  url?: string;                     // alamat asli, hanya terlihat kalau diintip
  notes?: string[];                 // tanda yang dilihat pemain di pesan ini, dipakai saat Rani bertanya
}
export interface Node {
  channel: 'chat' | 'telepon' | 'web' | 'app';
  say: Msg[];
  choices: Choice[];
  block?: { go: Go; slip?: Txt; fx?: { saldo: number } }; // blokir, tutup, atau hapus emailnya. Wajib, kecuali pengirimnya kontak tersimpan
  pressure?: { sec: number; go: Go };
  nudge?: { afterSec: number; msg: Msg };
  rings?: true;                     // orang ini yang menelepon balik, padahal pemain masih di telepon lain
  offline?: true;                   // internet HP sedang mati: app resmi tidak bisa dibuka, telepon tetap bisa
}
export interface Choice {
  id: string;
  text: Txt;
  go: Go;
  at?: string;                      // muncul di app resmi, kontak, atau layar intip, bukan di percakapan. Contoh: bekukan kartu
  ask?: Txt;                        // pertanyaan konfirmasi untuk tombol di app resmi
  check?: 'sendiri' | 'resmi';      // pilihan ini sekaligus mengecek. Contoh: pinjam HP Rani, telepon bank
  notes?: string[];
  needs?: { note: string | string[] } | { trail: Trail }; // beberapa catatan: salah satu sudah cukup
  fx?: { saldo?: number; hapus?: true }; // hapus: email yang sedang dibahas ikut terhapus
  slip?: Txt;                       // diisi kalau pilihan ini keliru. Teksnya masuk rapor
}
export interface Probe {
  id: string;
  where: 'profil' | 'pesan' | 'tautan' | 'pengirim' | 'app' | 'kontak';
  target?: string;                  // app, kontak, atau pesan yang mana
  shows: Msg[];
  notes: string[];
  check?: 'sendiri' | 'resmi';      // resmi: lewat jalur yang tidak dikendalikan pengirimnya. Kosong: tidak memeriksa apa-apa
  from?: string[];                  // kosong: tersedia sepanjang kasus
  locked?: true;                    // app resmi: baru layar masuknya, jadi saldo dan tombol biasanya tidak tampil
}
export interface Ending {
  result: 'aman' | 'nyaris' | 'salahTuduh' | 'rugi';
  points?: number;                  // nilai hasil khusus, kalau masih ada yang belum beres
  title: Txt;
  after: Msg[];                     // akibatnya, sebagai pesan atau notifikasi
  lesson: Txt;                      // maksimal 3 kalimat
  ask?: Txt;                        // pertanyaan Rani. Tidak ada di selingan
}
```

**Pemeriksa otomatis.** Tiap kasus dijelajahi sampai semua cabang habis. Tes gagal kalau:

- ada ending atau percakapan yang tidak bisa dicapai, atau tujuan yang tidak ada;
- teks EN atau ID kosong;
- waktu habis berujung rugi;
- pilihan terpanjang lebih dari 1,6 kali yang terpendek;
- ada tautan atau file yang tidak bisa diintip, atau email yang alamat pengirimnya tidak bisa dicek;
- percakapan bisa kembali ke titik lama, karena orangnya akan mengulang kalimat yang sama;
- ada titik dengan kurang dari 2 atau lebih dari 3 balasan;
- nilai 100 tidak mungkin dicapai;
- pemain bisa sampai ke Rani tanpa minimal 1 alasan kuat dan 2 pengecoh;
- pelajarannya lebih dari 3 kalimat.

Aku sengaja merusak contoh kasus dengan 10 cara, dan semuanya tertangkap. Panjang rata-rata pilihan aman dan pilihan keliru juga tidak boleh beda lebih dari 15%. Pengacakan urutan pilihan dites di Fase 4.

## 8. Teknis

- **Engine** berupa fungsi murni: keadaan sekarang ditambah aksi pemain menghasilkan keadaan baru. Yang disimpan hanya daftar aksi, sehingga melanjutkan kasus dan "Ulang dari sini" memakai cara yang sama. Kalau naskahnya berubah dan daftar itu tidak cocok lagi, kasusnya mulai dari awal.
- **App resmi** adalah satu komponen dengan tiga isi: Bank Arunika, Dompet Rona, dan Arena Senja. Kontak yang tidak terkait kasus tetap menjawab wajar, jadi daftar kontak tidak membocorkan jawaban. Tombol "Bekukan kartu" juga selalu ada, dan menolak dengan wajar kalau tidak ada masalah.
- **Email** masuk ke daftar Pesan dengan ikon amplop, bukan app terpisah, supaya semua pesan ada di satu tempat. Email tidak bisa dibalas. Yang bisa dilakukan: melihat alamat pengirim, melihat alamat tombolnya, membukanya, atau menghapusnya. Email asli dan palsu memakai tampilan yang sama.
- **Penyimpanan** memakai kunci baru `cyberEscape_v2`. Kalau penyimpanan browser diblokir, game tetap jalan tanpa menyimpan.
- **Progress v1** hanya dibaca: setelan dibawa, dan bab terbuka kalau semua kasus sebelumnya pernah tuntas. Data lama tidak dihapus.
- **Tidak ada input teks bebas.** Kolom password dan kode terisi otomatis dengan data Dira, jadi pemain tidak bisa mengetik data asli.
- **Halaman Tim** dan kreditnya dipindahkan utuh, dibuka dari Beranda.
- **Aksesibilitas:** semua bisa dimainkan dengan keyboard, pesan baru dibacakan pembaca layar, sisa waktu diumumkan di awal dan di 10 detik terakhir, dan tidak ada informasi yang hanya mengandalkan warna.

## 9. Nama fiktif

| Pengganti untuk | Nama | Hasil cek |
|---|---|---|
| Bank | **Bank Arunika** | Tidak muncul di pencarian. `.co.id` dan `.com` belum terdaftar |
| DANA | **Dompet Rona** | Tidak muncul di pencarian. `.id` dan `.com` belum terdaftar |
| J&J Express | **Kurir Kilau** | Tidak muncul di pencarian. `.co.id` dan `.com` belum terdaftar |
| Free Fire | **Arena Senja** | Tidak muncul di pencarian. `.com` belum terdaftar |
| App AI teman curhat | **Sahabat Lirih** | `.id` dan `.com` belum terdaftar. `lirih.id` milik orang lain, jadi tidak dipakai |
| Pemberi pinjaman | **Talang Raya** | Tidak ada di daftar pindar berizin per Desember 2026. `.co.id`, `.id`, dan `.com` belum terdaftar |
| WhatsApp, Telegram, Gmail, Chrome | Pesan, Email, Browser | Nama umum, tanpa merek |

Usulan lamaku di audit, Kabarin dan SakuKita, batal. [Kabarin](https://apps.apple.com/mx/app/kabarin/id6749665208) aplikasi sungguhan, dan SakuKita terlalu dekat dengan Sakuku milik BCA. Daftar resmi OJK dan pangkalan data merek **belum dicek**.

- **Nomor telepon** dibuat terlalu pendek untuk nomor Indonesia, jadi seharusnya tidak bisa dihubungi. Nomor di v1 berformat valid dan bisa saja milik orang.
- **Alamat situs** penipu dicek belum terdaftar sebelum tiap rilis.

## 10. Yang sengaja tidak dibuat

| Tidak dibuat | Alasan |
|---|---|
| Chat bebas dengan AI | Perlu layanan berbayar, jawabannya tak bisa dijamin, dan pemain bisa mengetik data asli |
| Rekaman suara penipu | Dua bahasa dan banyak cabang, sedangkan teks sudah cukup menekan |
| Papan peringkat dan akun | Perlu backend, dan membuat pemain mengejar cepat, bukan cermat |
| Dasbor guru dan pelacakan | Perlu menyimpan data siswa. Guru cukup melihat halaman Rapor di layar siswa |
| Koin, hadiah harian, toko | Tidak mengajarkan apa pun |
| Tombol petunjuk | Pemain akan menekannya, bukan menyelidiki |
| Kode rahasia dan puzzle kunci | Tidak ada hubungannya dengan mengenali penipuan |
| Memilih avatar atau nama | Menunda kasus pertama dan mengundang data asli |
| App resmi keempat | Tiga sudah cukup untuk semua kasus |
| Lebih dari 3 pilihan balasan | Terasa seperti soal pilihan ganda lagi |

## 11. Yang belum pasti

1. **Apakah kasus 1 cukup menggoda.** Baru ketahuan di playtest Fase 5.
2. **Apakah pertanyaan Rani terasa seperti kuis.** Kalau iya, jumlahnya dikurangi jadi beberapa kasus saja.
3. **Apakah 45 detik pas.** Ini tebakanku dan perlu diukur.
4. **Durasi 25–40 menit** belum diukur.
