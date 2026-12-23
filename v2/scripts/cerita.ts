// Bagian dokumen naskah yang ditulis tangan. Selebihnya diambil dari data kasus oleh naskah.ts.
export interface Story { file: string; en: string; date?: string; status: string; intro: string; tempt: string; style: string; heads: Record<string, string>; map: string; play: string; picks: [string, string]; about: string }

export const stories: Record<string, Story> = {
  otp: {
    file: 'otp-call', en: 'The OTP Call', status: '**disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game',
    intro: 'Dira sedang janjian nonton dengan Rani. Tiba-tiba masuk SMS kode OTP yang **asli** dari Bank Arunika, untuk belanja yang tidak pernah ia lakukan. Beberapa detik kemudian, "Hendra dari Bank Arunika" menawarkan bantuan membatalkannya. Ia cuma butuh "kode pembatalan" dari SMS itu.',
    tempt: 'SMS-nya asli, belanjanya memang bukan punya Dira, dan Hendra datang sebagai penolong. Peringatan "JANGAN BERIKAN" ada di SMS yang sama, tapi terpotong di notifikasi. Pemain harus membukanya sendiri.',
    style: '**Gaya Hendra:** formal, selalu "Bapak/Ibu". Saat ditolak ia menelepon, marah, mendadak baik, lalu pura-pura pergi.',
    heads: { rani: 'Chat santai dengan Rani', masuk: 'CS Bank Arunika masuk', yakin: '"Ini siapa?"', elak: 'Diminta bukti', cegah: 'Dilarang buka app', batal: 'Minta "kode pembatalan"', telepon: 'Dia menelepon', galak: 'Mulai galak', bujuk: 'Mendadak baik', mundur: 'Pura-pura pergi', kasih1: 'Kode pertama sudah diberikan', kasih2: 'Alasan berikutnya' },
    map: `rani -> masuk --+-- "Bukan saya!" ----------> batal
                +-- "Ini siapa?" --> yakin --> batal / elak
                +-- "Cek app dulu" -> cegah --> batal / telepon

elak  -> batal / telepon
batal -> telepon (kalau bertanya)

telepon -> galak -> bujuk -> mundur -> ending lapor
   +-- waktu habis --^

Memberi kode, dari titik mana pun setelah batal:
   kasih1 -> kasih2 -> ending rugi / nyaris

Kapan saja: blokir, bekukan kartu, telepon bank`,
    play: 'jadi bukan kasih kok beku', picks: ['mintakode', 'nama'], about: 'Jalur "hampir ketipu"',
  },
  resi: {
    file: 'resi-paket', en: 'The Package Receipt', status: '**disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game',
    intro: 'Ibu mengabari kalau rendang dan kaus kaki sudah dikirim lewat Kurir Kilau. Semenit kemudian "Kurir Kilau" masuk, menyebut nama lengkap Dira, dan mengirim "foto resi" yang berakhiran `.apk`. Kalau dibuka, file itu memasang aplikasi yang membaca SMS, termasuk kode dari bank.',
    tempt: 'paketnya memang ada. Pemain tidak ditipu dengan paket khayalan, tapi dengan waktu yang pas. File-nya juga terlihat seperti foto di dalam chat, dan akhirannya hanya terbaca kalau diperhatikan.',
    style: '**Gaya penipunya:** singkat, disingkat-singkat, selalu "kak". Dari ramah, ke aturan baru, ke ancaman retur, lalu memelas. Ia tidak pernah meminta kode, karena aplikasinya yang mengambil.',
    heads: { ibu: 'Ibu mengabari paket', masuk: 'Kurir Kilau masuk', siapa: '"Paketnya dari siapa?"', alasan: 'Alasan "sistem baru"', desak: 'Mengancam retur', lunak: 'Ganti memelas', pasang: 'Dialog izin di HP', kuras: 'Izin sudah diberikan', kilah: 'Uang keluar disebut biaya' },
    map: `ibu -> masuk --+-- "Dari siapa?" ---> siapa --> alasan
               +-- "Foto biasa aja" ---------> alasan

alasan -> desak -> lunak -> ending lapor
            +-- waktu habis --^

Membuka file, dari titik mana pun setelah masuk:
   pasang --+-- Tolak ----> ending tolak
            +-- Izinkan --> kuras -> kilah -> ending rugi / sempat

Kapan saja: blokir, telepon Kurir Kilau, telepon Ibu`,
    play: 'makasih siapa oke izin beku', picks: ['apk', 'nama'], about: 'Jalur "hampir ketipu"',
  },
  diamond: {
    file: 'diamond-gratis', en: 'Free Diamonds', status: '**disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game',
    intro: 'Di grup Skuad Mabar, Bimo sedang mengajak main. Di tengah obrolan, akun Bimo mengirim tautan diamond gratis. Akunnya memang punya Bimo, tapi yang mengetik sudah orang lain. Tautannya membuka halaman yang mirip Arena Senja dan meminta password.',
    tempt: 'yang bilang teman sendiri, di grup sendiri, dan Nando sudah mau ikutan. Petunjuknya kecil: Bimo biasanya "gue-lo", tapi mendadak memanggil "kak".',
    style: '**Gaya penipunya:** meniru orang yang antusias, penuh tanda seru, dan menyebut sisa kuota. Setelah password masuk, "admin" mengambil alih dengan sopan dan menagih biaya. Kalimat umpannya dipakai lagi persis sama saat akun Nando atau Dira yang diambil.',
    heads: { mabar: 'Janjian main', klaim: 'Tautan dari akun Bimo', bujuk: 'Ditanya, malah menyuruh buruan', web: 'Halaman hadiah palsu', balik: 'Halaman ditutup', admin: '"Admin" minta biaya', desak: 'Hampir hangus', undur: 'Ternyata masih ditunggu' },
    map: `mabar -> klaim --+-- bertanya --> bujuk --> ending aman / diam
                 +-- buka tautan --> web

web --+-- tutup ----------> balik --> ending aman / diam
      +-- isi password ---> admin -> desak -> undur
                                       +-- waktu habis --^

Setelah password diisi:
   transfer ----------> ending rugi
   ganti password ----> ending rebut
   blokir adminnya ---> ending separuh`,
    play: 'gas udah ?tautan buka masuk gratis amankan', picks: ['gaya', 'akunbimo'], about: 'Jalur "hampir ketipu"',
  },
  satpam: {
    file: 'titipan-satpam', en: 'Left with Security', status: '**disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game',
    intro: 'Nomor asing, ketikan berantakan, mengaku Kurir Kilau, dan mengirim file. Semuanya mirip kasus resi, tapi kali ini kurirnya asli: paket Ibu benar-benar dititip di pos satpam. Pesan ini baru muncul setelah kasus resi selesai.',
    tempt: 'pemain baru saja belajar curiga. Selingan ini mengajarkan bedanya memeriksa dan menuduh. Yang membedakan bukan cara mengetiknya, tapi apa yang diminta.',
    style: '**Gaya Mas Agus:** sama singkatnya dengan penipu resi. Bedanya, ia tidak minta apa-apa dan malah menyuruh menelepon kantornya.',
    heads: { titip: 'Mas Agus mengabari', jelas: 'Ditanya soal nomor pribadi' },
    map: `titip --+-- "Oke, nanti aku ambil" --> ending terima
        +-- "Kok nomor pribadi?" ----> jelas --> ending terima / salah
        +-- menuduh atau memblokir --> ending salah

Kapan saja: telepon Kurir Kilau, pos satpam, atau Ibu`,
    play: 'nomor ?telpos oke', picks: ['', ''], about: 'Jalur dengan nilai penuh',
  },
  verifikasi: {
    file: 'email-verifikasi', en: 'The Verification Email', status: '**disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game',
    intro: 'Akun Bimo baru kembali setelah dibajak lewat tautan diamond. Malamnya Dira dan Bimo mendapat email yang sama: akun yang belum diverifikasi akan dihapus. Bimo yang asli panik dan mau mengisi passwordnya. Kali ini pemain harus menjaga dua akun.',
    tempt: 'emailnya menyebut kejadian yang baru saja dialami pemain, rapi, dan malah memperingatkan soal penipuan. Bimo juga mendesak, dan ia bukan penipu. Ia cuma takut. Kalau pemain melarang tanpa bukti, Bimo bertanya "tau dari mana?".',
    style: '**Gaya penipunya:** resmi dan tenang, seperti petugas keamanan. Ia tidak pernah membalas, karena email cuma satu arah. Yang mendesak pemain justru temannya sendiri.',
    heads: { surat: 'Dua email yang sama', desak: 'Bimo mau mengisi', yakin: '"Tau dari mana?"', web: 'Halaman verifikasi palsu', balik: 'Halaman ditutup', proses: 'Password sudah diisi', sadar: '"Kok malah nggak boleh buka app?"' },
    map: `surat -> desak --+-- "Tahan dulu", sudah mengecek --> ending aman
                 +-- "Tahan dulu", belum mengecek --> yakin
                 +-- "Terserah lo" -----------------> ending diam

yakin --+-- mengecek, lalu "Gue barusan cek" --> ending aman
        +-- "Baru perasaan gue" ---------------> ending diam

Membuka halamannya:
   web --+-- tutup ---------> balik --> ending aman / diam
         +-- isi password --> proses -> sadar --> ending rebut / rugi

Kapan saja: hapus emailnya, atau ganti password lewat app setelah terisi`,
    play: 'ikut masuk aneh ganti', picks: ['larang', 'nasihat'], about: 'Jalur "hampir ketipu"',
  },
  login: {
    file: 'peringatan-login', en: 'The Login Alert', status: '**disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game',
    intro: 'Besoknya masuk email lagi, kali ini dari Dompet Rona: ada HP lain yang masuk ke akun Dira dari Medan. Bentuknya mirip sekali dengan email palsu kemarin, dan Bimo sudah kapok sampai menghapus semua emailnya. Padahal yang ini **asli**, dan uang Dira benar-benar terancam.',
    tempt: 'pemain baru saja belajar bahwa email seperti ini palsu. Kasus ini menunjukkan bahwa "curigai semuanya" juga bisa merugikan. Yang menyelamatkan adalah mengecek di app, dan caranya sama untuk pesan asli maupun palsu.',
    style: '**Gaya emailnya:** sama rapinya dengan yang palsu. Bedanya, ia menyebut apa yang terjadi dan jam berapa, lalu tidak minta password atau kode. **Bimo** mendorong ke arah yang salah, dengan niat baik.',
    heads: { surat: 'Email dari Dompet Rona', tanya: '"Hapus aja udah"', yakin: '"Kalo asli mah mereka nelpon"', web: 'Halaman Dompet Rona yang asli', balik: 'Halaman ditutup', susul: 'Emailnya dihapus, uang keluar' },
    map: `surat -> tanya -> yakin --+-- "Gue liat di app-nya aja" --> ending aman
                          +-- klik tanpa mengecek -------> web --> ending untung
                                                            +-- tutup --> balik

Membuka app Dompet Rona, dari titik mana pun:
   keluarkan HP di Medan --> ending aman

Menghapus emailnya, dari titik mana pun:
   susul --+-- cek saldo atau app --> ending telat
           +-- SMS-nya ikut dihapus --> ending salah`,
    play: 'satu beda hapus saldo', picks: ['app', 'sapaan'], about: 'Jalur "hampir terlambat"',
  },
  beku: {
    file: 'pembekuan-emoney', en: 'The E-Money Freeze', status: '**disetujui Fajar, 23 Desember 2026**, dan sudah dipakai di game',
    intro: 'HP asing di Medan sudah dikeluarkan. Malam berikutnya "Mita dari Dompet Rona" menghubungi Dira. Ia tahu soal Medan dan jam 19.40, dan mengabarkan bahwa akun Dira akan dibekukan. Supaya uangnya tidak ikut beku, ia menawarkan "Dompet Aman".',
    tempt: 'peringatan kemarin memang asli, jadi yang ini terasa seperti lanjutannya. Mita tahu detailnya, sabar, dan tidak memaksa. Ia membagi permintaannya jadi dua langkah kecil, dan mengakui kekhawatiran pemain sebelum menjawabnya.',
    style: '**Gaya Mita:** lembut, "Tenang ya, Kak", "kita", dan memuji. Ini kebalikan Hendra yang galak. Tapi kalimat "jangan cerita ke siapa-siapa dulu, termasuk keluarga" sama persis dengan Hendra, dan itu jejaknya.',
    heads: { rani: 'Rani menanyakan HP asing', masuk: 'Mita masuk', bukti: '"Ini beneran?"', alasan: '"Kok lewat chat?"', kasihan: 'Cerita pelanggan yang menangis', tenang: 'Langkah pertama', kenapa: '"Kok ke nama orang?"', waktu: 'Jadwalnya dimajukan', lewat: 'Bekunya "berhasil ditahan"', kirim1: 'Rp400.000 sudah keluar', kirim2: 'Minta PIN' },
    map: `rani -> masuk --+-- "Uangku gimana?" ---> tenang -> kenapa -> waktu -> lewat
                +-- "Ini beneran?" -----> bukti --> tenang / kasihan
                +-- "Kok lewat chat?" --> alasan -> tenang / kasihan

kasihan -> tenang / waktu
waktu habis -> lewat -> ending lapor

Mengirim uang, dari titik mana pun setelah tenang:
   kirim1 -> kirim2 --> ending rugi / telat / separuh

Kapan saja: blokir, telepon Dompet Rona, telepon Rani, buka app`,
    play: 'beres uang orang kirim kokpin bekukan', picks: ['pin', 'tahu'], about: 'Jalur "hampir ketipu"',
  },
  premium: {
    file: 'premium-gratis', en: 'The Free Premium Game', date: '23 Desember 2026', status: 'sudah dipakai di game, **menunggu persetujuan Fajar**',
    intro: 'Nando membagikan versi berbayar Arena Senja, gratis, ke grup Skuad Mabar. Kali ini akunnya tidak dibajak: itu memang Nando, dan ia sungguh percaya barangnya aman. Syaratnya satu, pelindung HP harus dimatikan dulu. Aplikasinya memang jalan, lalu mulai menekan tombol sendiri.',
    tempt: 'di kasus diamond, pemain belajar memastikan apakah temannya asli. Di sini jawabannya "ya, asli", dan itu tidak cukup. HP Nando juga baik-baik saja sejak kemarin, dan Bimo menunggu pemain memasang duluan.',
    style: '**Gaya Nando:** santai, bangga, sedikit mengejek yang takut. Ia bukan penipu. **Halaman unduhannya** pendek dan percaya diri, dan sudah menyiapkan alasan kalau HP memberi peringatan. **Pelindung HP** satu-satunya yang mengatakan apa adanya.',
    heads: { bagi: 'Nando membagikan tautannya', syarat: 'Pelindung HP harus mati', ragu: '"Takut amat"', web: 'Halaman unduhan', pelindung: 'Peringatan dari HP', balik: 'Batal memasang', jalan: 'Skinnya terbuka, uangnya keluar', cabut: '"Hapus appnya aja ya?"' },
    map: `bagi -> syarat -> ragu --+-- sudah mengecek, "Hapus, Nan" --> ending aman (bisa juga dari syarat)
                         +-- "Terserah kalian" -------------> ending diam

Membuka tautannya, dari titik mana pun:
   web --+-- tutup ---> balik --> ending aman / diam
         +-- unduh ---> pelindung --+-- batalkan ---> balik
                                    +-- matikan ----> jalan

jalan --+-- "Kepanasan kali" -------------> ending rugi
        +-- bekukan atau telepon bank ----> ending sempat
        +-- memberi tahu Nando --> cabut --> ending sempat / separuh`,
    play: 'mana ikut unduh matikan sadar bank', picks: ['keluar', 'jalan'], about: 'Jalur "hampir ketipu"',
  },
  patungan: {
    file: 'tagihan-patungan', en: 'Splitting the Bill', date: '23 Desember 2026', status: 'sudah dipakai di game, **menunggu persetujuan Fajar**',
    intro: 'Nomor asing mengaku Laras, menagih Rp85.000 untuk nonton hari Sabtu, dan minta dikirim ke Dompet Rona atas nama orang. Tagihannya **benar**: kartu Rani gagal di bioskop, jadi Laras yang membayar untuk berempat. Rani lupa bilang.',
    tempt: 'setelah Mita, "minta uang ke nama orang" terasa seperti bukti yang cukup. Selingan ini menunjukkan bahwa ciri itu cuma alasan untuk mengecek. Ini juga melengkapi selingan satpam, yang sah karena tidak minta apa-apa. Laras minta uang, dan tetap sah.',
    style: '**Gaya Laras:** ramah, agak malu menagih, banyak huruf dobel. Bedanya dengan Mita dan Hendra: ia sendiri yang menyuruh pemain bertanya ke Rani.',
    heads: { tagih: 'Laras menagih', jelas: '"Laras yang mana?"' },
    map: `tagih --+-- membayar, sudah tanya Rani atau Bimo --> ending lunas
        +-- membayar, belum tanya siapa pun ------> ending asal
        +-- "Laras yang mana?" --> jelas ---------> ending lunas / asal / salah
        +-- menuduh atau memblokir ---------------> ending salah

Kapan saja: telepon Rani atau Bimo`,
    play: 'siapa ?telrani bayar', picks: ['', ''], about: 'Jalur dengan nilai penuh',
  },
  kerja: {
    file: 'kerja-impian', en: 'The Dream Job', date: '23 Desember 2026', status: 'sudah dipakai di game, **menunggu persetujuan Fajar**',
    intro: 'Uang kos Dira naik, dan ia sedang mencari kerja sampingan. "Selvi dari Kurir Kilau" menawarkan tugas 15 menit seharga Rp20.000. Tugas pertama **benar-benar dibayar**. Tugas berikutnya minta deposit Rp300.000, lalu muncul saldo Rp420.000 yang baru bisa ditarik kalau membayar pajak dulu.',
    tempt: 'uang pertamanya sungguhan, dan terlihat di app bank. Selvi ramah, tidak memaksa, dan menganggap setiap keraguan sebagai tanda pemain teliti. Setelah deposit keluar, berhenti terasa seperti membuang Rp420.000, padahal angka itu cuma tulisan di halaman mereka.',
    style: '**Gaya Selvi:** ceria, memakai "kamu" dan "Dira", memuji setiap pertanyaan. Ia tidak pernah melarang mengecek, cuma menyiapkan alasan lebih dulu kalau jawabannya nanti berbeda. **Ningsih dan Dedi** di grup selalu puas, dan selalu soal uang.',
    heads: { rani: 'Rani menanyakan kerja sampingan', tawar: 'Selvi menawarkan kerja', pilih: '"Kok aku?"', surat: 'Surat kontrak', cegah: 'Mau tanya kantornya', tugas: 'Tugas pertama', cair: 'Benar-benar dibayar', yoga: '"Kok dari Yoga P.?"', naik: 'Tugas prioritas dan depositnya', alasan: '"Kok aku yang bayar?"', grup: 'Grup mitra', simpan: 'Slotnya disimpan', kirim: 'Deposit sudah keluar', dasbor: 'Saldo di dasbor', tahan: 'Pajak pencairan', mentok: '"Potong dari saldoku aja"' },
    map: `rani -> tawar --+-- "Mau!" / "Dibayarnya kapan?" --> tugas
                +-- "Kok aku?" --> pilih -> surat -> cegah --> tugas / ending lapor

tugas -> cair (Rp20.000 masuk) -> yoga -> naik
naik -> alasan -> grup -> simpan --> ending lapor
                   +-- waktu habis --^

Menyetor Rp300.000, dari titik mana pun setelah naik:
   kirim -> dasbor -> tahan -> mentok --> ending rugi / sempat

Kapan saja: blokir, telepon Kurir Kilau, telepon Rani, buka app bank`,
    play: 'jadi mau udah lagi kok grup setor buka tarik potong stop', picks: ['pajak', 'dibayar'], about: 'Jalur "hampir ketipu"',
  },
};
