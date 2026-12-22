# Keputusan Fase 1: apa yang dibangun ulang

Tanggal: 22 Desember 2026. Status: **opsi B disetujui Fajar, 22 Desember 2026**. Dasarnya [AUDIT.md](AUDIT.md).

## Rekomendasi

**Opsi B: bangun ulang permainannya, pertahankan rumahnya.** Alur main, kasus, dan skor dibuat baru. Identitas neon, halaman Team, musik, dan pengaturan dipindahkan. Rilisnya per bab, bukan sekaligus.

## Apakah rebuild total memang lebih baik?

Tidak. Tapi menambal saja juga tidak cukup.

- **Yang rusak adalah desain permainannya.** Pemain tidak pernah membalas chat, jawaban bocor sebelum dipilih, dan tidak ada akibat yang terlihat. Perbaikan kecil tidak bisa menghasilkan rasa "hampir ketipu".
- **Yang di luar permainan sudah layak.** Tampilan, dua bahasa, halaman Team, dan musik berjalan baik. Membuatnya dari nol tidak menambah pelajaran apa pun.
- **Skalanya tetap besar.** Sekitar dua pertiga baris `script.js` akan diganti: alur main (336 baris), data kasus (487), menu, dan init.

## Tiga opsi

| | A. Tambal v1 | **B. Permainan baru, rumah lama** | C. Rebuild total |
|---|---|---|---|
| Isi | Perbaiki bug, acak jawaban, hapus bocoran, tambah pesan sah | Engine, HP virtual, kasus, dan rapor baru. Sisanya dipindahkan | Semua dari nol, termasuk tampilan dan menu |
| Paham tanpa dijelaskan | Mungkin | Ya, kalau kasus 1 dirancang untuk itu | Sama dengan B |
| Sempat ragu atau salah | Kecil, tetap terasa kuis | **Ini tujuannya** | Sama dengan B |
| Bisa sebut 2 tanda | Mungkin | Ya, lewat rapor | Sama dengan B |
| Mau lanjut sendiri | Kecil | Ya, lewat petunjuk antar kasus | Sama dengan B |
| Risiko utama | Usaha habis untuk kuis yang lebih rapi | Naskah bercabang 2 bahasa memakan waktu | Lama tanpa hasil, identitas dan kredit bisa hilang |
| Perkiraan waktu kerjaku | di bawah 1 jam | 3–4 jam, tersebar di Fase 2–7 | 5–6 jam |

Angka waktu itu perkiraan kasar dan belum termasuk waktumu untuk review naskah dan playtest. Bagian itulah yang paling menentukan jadwal.

**Pilih A kalau** game harus dipakai di kelas dalam beberapa hari ini. A juga bisa jadi pertolongan pertama untuk live sambil B dikerjakan, tapi butuh izin deploy darimu.

## Ide di master prompt yang kuusulkan diubah

### 1. Waktu habis jangan menghukum pemain (5.5)
Pesan utama game ini "berhenti dulu, cek dulu". Kalau pemain rugi karena berpikir terlalu lama, game mengajarkan kebalikannya. Dalam studi dengan 518 peserta, batas waktu membuat orang lebih sering membalas email phishing dan lebih jarang mencari informasi [1]. Pada 122 mahasiswa, makin lama email dilihat, makin tepat penilaiannya [2].

**Gantinya:** saat waktu habis, penipunya yang bereaksi. Ia makin menekan, ganti alasan, atau gertakannya terbukti kosong. Yang merugikan adalah tindakan panik, bukan diam. Bonus kecepatan dihapus.

### 2. "Percakapan hidup" tidak cocok untuk semua kasus (5.1)
Hanya 5 dari 10 kasus berupa chat. Lima lainnya halaman web, email, dan status HP, jadi tidak ada yang bisa diajak bicara.

**Gantinya:** intinya tetap pesan → selidiki → bertindak, dan percakapan jadi salah satu bentuknya. Di kasus web dan email, tekanan datang dari orang lain di HP yang sama. Contoh: teman grup mengirim tautan diamond dan bilang "gue udah dapet".

### 3. Pesan sah harus jadi inti, bukan sisipan (5.3)
Analisis ulang lima studi tentang dua game anti-hoaks menemukan pemain jadi lebih curiga ke **semua** berita, bukan lebih pandai membedakan [3]. Uji ulang dengan 150 peserta juga tidak menemukan perbaikan [4]. Itu game tentang berita, bukan penipuan, tapi risikonya sama: sekarang 10 dari 10 kasus kita penipuan.

**Gantinya:** satu kasus penuh dibuat sah, ditambah beberapa pesan sah di antara kasus. Jawaban terbaiknya tetap "cek lewat jalur resmi", bukan "klik saja karena kelihatan asli".

### 4. Petunjuk harus bagian dari cerita (5.2)
Kode atau potongan puzzle hanya jadi tempelan. **Gantinya:** petunjuknya jejak pelaku yang sama, misalnya nomor rekening yang muncul lagi, atau data yang bocor di kasus 2 dipakai menipu di kasus 9. Petunjuk yang terlewat membuat kasus akhir lebih sulit, tapi tidak menguncinya.

### 5. Tidak semua kasus perlu sedalam itu (5.4 dan 5.7)
Naskah sekarang 6.765 kata untuk dua bahasa. Kalau semua kasus bercabang penuh, perkiraanku jadi 20–28 ribu kata, dan semuanya perlu kamu review. **Gantinya:** 5 kasus dalam (3–5 menit) dan 5 kasus pendek (1–2 menit).

## Nasib 10 kasus

| Bab | Kasus | Bentuk | Perubahan |
|---|---|---|---|
| 1 | OTP Call | Dalam | Vertical slice di Fase 4 |
| 1 | Package Receipt | Dalam | Nama pemain bocor di sini dan dipakai lagi nanti |
| 1 | Free Diamonds | Pendek | Tautan datang dari teman, bukan dari situs acak |
| 2 | Verification Email | Pendek | Versi palsu |
| 2 | **Login Alert** | Pendek | **Diubah jadi peringatan asli.** Mengabaikannya berarti akun hilang |
| 2 | E-Money Freeze | Dalam | Memakai e-wallet fiktif |
| 2 | Free Premium Game | Pendek | Turun dari urutan 8 karena paling mudah |
| 3 | Dream Job | Dalam | Penipu ramah dan sabar, tekanannya pelan |
| 3 | AI Best Friend | Dalam | Memakai data yang bocor di bab 1 |
| 3 | **Slow Phone** | Pendek | **Diubah jadi kasus pemulihan:** HP sudah kena, apa yang dilakukan dulu? |
| Akhir | Kasus gabungan | Dalam | Baru, memakai jejak dari ketiga bab |

Kasus pemulihan menutup lubang besar. Sekarang satu-satunya materi pemulihan adalah menghapus malware di kasus 10. Tidak ada soal menghubungi bank, mengamankan akun, atau melapor **setelah** tertipu.

## Keputusan per fitur

Ukuran kerja: S kecil, M sedang, L besar.

### Alur main

| Fitur | Keputusan | Alasan | Risiko | Kerja |
|---|---|---|---|---|
| Alur 7 layar | BANGUN ULANG | Sumber utama rasa kuis | Engine baru bisa punya bug baru, jadi dites otomatis | L |
| Layar HP, chat, email, web | BANGUN ULANG | Harus bisa dijelajahi dan dibalas | Terlalu banyak app kecil. Dibatasi 5: Pesan, Email, Browser, Bank, Kontak | L |
| Tandai red flag | BANGUN ULANG | Bukti datang dari menyelidiki, bukan mengetuk semua kalimat | Pemain bingung mulai dari mana. Diuji di playtest | M |
| Hitungan "0 / 4 red flags" | BUANG | Membocorkan jumlah jebakan | – | S |
| Layar keputusan 4 pilihan | BANGUN ULANG | Pilihan muncul di dalam chat dan app | Menulis pilihan yang sama menggodanya itu sulit | M |
| Timer | BANGUN ULANG | Lihat usulan 1. Bisa diperpanjang atau dimatikan | – | S |
| Bonus kecepatan | BUANG | Memberi hadiah untuk buru-buru | – | S |
| Konsekuensi | BANGUN ULANG | Saldo dan akun harus terlihat berubah | – | M |
| Ulang dari titik keputusan | BANGUN ULANG | Sekarang mengulang dari nol | – | S |

### Progres dan hasil

| Fitur | Keputusan | Alasan | Risiko | Kerja |
|---|---|---|---|---|
| Rapor kasus | BANGUN ULANG | Menunjukkan momen terpancing dan tanda yang terlewat | Terlalu panjang. Maksimal satu layar | M |
| Micro-lesson | REFACTOR | Digabung ke rapor, maksimal 3 kalimat | – | S |
| Skor | BANGUN ULANG | Menilai keputusan, verifikasi, dan salah tuduh | Rumus rumit. Pemain cukup melihat penjelasannya | M |
| 4 rank | REFACTOR | Nama dipertahankan, ambang dihitung otomatis dari skor maksimum | – | S |
| 11 badge | REFACTOR jadi sekitar 4 | Sekarang satu per kasus, sama artinya dengan "tuntas". Yang baru untuk kebiasaan, misalnya selalu cek lewat jalur resmi | Badge lama pemain tidak pindah | S |
| Halaman Ranks dan Badges | REFACTOR jadi satu halaman | Dua halaman untuk satu informasi | – | S |
| Kunci berurutan | REFACTOR | Kunci per bab. Ada setelan "buka semua" untuk guru | – | S |
| Save lama | REFACTOR | Setelan dibawa. Kasus yang tuntas membuka babnya. Skor tidak dibawa karena skalanya beda | Data v1 tidak dihapus, jadi rollback aman | S |

### Tampilan dan halaman

| Fitur | Keputusan | Alasan | Risiko | Kerja |
|---|---|---|---|---|
| Identitas neon malam | PERTAHANKAN | Sudah khas | – | S |
| Video latar 6,7 MB | REFACTOR | Dikecilkan, dipisah dari HTML, berhenti saat reduce motion | Kualitas turun sedikit | S |
| Halaman depan | REFACTOR | Start langsung masuk kasus 1. Sekarang butuh 4 klik | – | S |
| Kartu kasus | REFACTOR | Teks yang membocorkan jawaban dihapus | – | S |
| **Halaman Team dan kredit** | **PERTAHANKAN** | Isi, urutan, dan gambar dipindah utuh lalu dibandingkan dengan v1 | Tampilan bergeser saat dipindah. Dicek dengan screenshot | S |
| About | REFACTOR | Perbaiki "three cases" dan panduan guru | – | S |
| Menu | REFACTOR | Perbaiki tabrakan dan akses keyboard | – | S |

### Pengaturan dan teknis

| Fitur | Keputusan | Alasan | Risiko | Kerja |
|---|---|---|---|---|
| Suara dan musik | PERTAHANKAN | Berfungsi. Musik dipisah dari kode | – | S |
| Kontras tinggi | REFACTOR | Sekarang hanya meredupkan latar | – | S |
| Reduce motion | PERTAHANKAN | Berfungsi, tinggal video | – | S |
| Text speed | BANGUN ULANG | Sekarang tidak berefek. Di v2 mengatur kecepatan chat | – | S |
| EN dan ID | PERTAHANKAN | Lengkap. Bahasa awal mengikuti browser | – | S |
| Reset progress | REFACTOR | Tambah konfirmasi | – | S |
| Offline | BANGUN ULANG | Klaimnya sekarang salah. Berguna di kelas dengan Wi-Fi lemah | Cache lama bisa menahan versi baru. Dites khusus di Fase 7 | M |
| Keyboard dan pembaca layar | BANGUN ULANG | Sekarang kasus tidak bisa dimulai | – | M |
| Hook debug `__qa` | BUANG | Bisa dipakai melompati kasus | – | S |

## Teknologi

**Pilihanku: TypeScript, Vite, dan React**, dengan engine yang terpisah dari tampilan.

- **TypeScript:** salah ketik di data kasus ketahuan sebelum rilis. Ini jawaban untuk "schema bertipe".
- **Engine terpisah:** semua cabang bisa dites otomatis. Tes akan gagal kalau ada ending yang tak bisa dicapai, teks EN atau ID yang kosong, atau jawaban terbaik yang selalu paling panjang.
- **React:** HP virtual punya banyak keadaan yang berubah bersamaan, dan pustaka ini paling mudah dicari bantuannya.
- **Konsekuensinya:** ada langkah build. Anggota tim yang hanya mengubah naskah cukup menyentuh file kasus.

Tetap memakai JavaScript biasa itu mungkin, tapi 336 baris alur sekarang saja sudah punya bug yang bisa ditangkap tipe data, contohnya rank tanpa `id`.

## Risiko terbesar opsi B

1. **Naskah tidak cukup menggoda.** Ini penentu berhasil atau tidaknya, jadi naskah OTP ditulis dulu (Fase 3) dan diuji ke orang (Fase 5) sebelum kasus lain dibuat.
2. **Kelas kehabisan waktu.** Perkiraanku satu putaran penuh 25–40 menit, belum diukur. Tiap bab harus bisa berdiri sendiri.
3. **Rebuild ketiga yang tidak selesai.** Riwayat repo menunjukkan struktur kode sudah berganti beberapa kali. Karena itu rilisnya per bab, dan v1 tetap live sampai v2 terbukti lebih baik.

## Asumsi yang perlu kamu koreksi

- Pemainnya siswa SMA atau mahasiswa, kebanyakan memakai HP sendiri.
- Tidak ada tanggal wajib untuk rilis.
- Aku yang mengerjakan kodenya, timmu mereview naskah.

## Sumber

Yang kubaca abstraknya saja, bukan makalah utuh.

1. [Cui dkk., 2020](https://link.springer.com/content/pdf/10.1007%2F978-3-030-50732-9_67.pdf): pengaruh desakan dan informasi penerima pada pengenalan phishing.
2. [Taylor & Raj, Bournemouth](https://eprints.bournemouth.ac.uk/36940/1/Taylor%20%26%20Raj%20Time%20constraints%20and%20cognitive%20traits%20in%20phishing%20detection.pdf): lama melihat email dan ketepatan. Ini korelasi, bukan sebab-akibat.
3. [Modirrousta-Galian & Higham, 2023](https://doi.org/10.1037/xge0001395): analisis ulang game Bad News dan Go Viral!.
4. [Seabrooke dkk., 2025](https://doi.org/10.3758/s13423-025-02827-x): uji ulang Bad News dengan peserta India. Studi sebelumnya yang memakai desain serupa sempat menemukan perbaikan.
