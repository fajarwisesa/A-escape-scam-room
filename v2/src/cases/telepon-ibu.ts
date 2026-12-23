import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });

const RAGU = ['maling', 'suara', 'kaget', 'sama', 'uji'], PERCAYA = ['lihat', 'percaya', 'yoga', 'bocor', 'tautan'];
const paket: Choice = { id: 'paket', text: t('Paketnya rendang sama kaus kaki kan, Bu?', 'It was rendang and socks, was it not, Mum?'), go: { node: 'sama' }, slip: t('Isi paket itu pernah ditulis di chat, jadi bukan rahasia lagi. Orang yang satunya sudah menyebutnya lebih dulu.', 'What was in that parcel had been written in a chat, so it was no longer a secret. The other caller had already said it.') };
const uji: Choice = { id: 'uji', text: t('Tanya yang nggak pernah kita tulis di HP', 'Ask me something we never put in a chat'), go: { node: 'uji' }, check: 'sendiri' };
const rekening: Choice = { id: 'rekening', needs: { trail: 'rekening' }, text: t('Uangnya dikirim ke Yoga P., kan, Bu?', 'The money goes to Yoga P., does it not?'), go: { node: 'yoga' } };
/** Orang yang bisa melihat Dira langsung, dan nomornya sudah lama dipegang Ibu. */
const joko: Choice = { id: 'joko', at: 'kontak:pos', text: t('Telepon Pak Joko', 'Call Joko'), go: { node: 'pos' }, check: 'resmi' };
const salah: Choice = { id: 'salah', text: t('Lain kali jangan gampang percaya dong, Bu', 'Do not be so quick to believe next time, Mum'), go: { end: 'malu' }, slip: t('Kamu lega, jadi kalimat itu keluar begitu saja. Ibu mendengarnya sebagai dimarahi, lalu memilih diam.', 'You were relieved and it just slipped out. Mum heard it as a scolding, and decided to keep quiet.') };
const lega: Choice[] = [{ id: 'terima', text: t('Makasih ya Bu, udah mau dengerin aku', 'Thank you for hearing me out, Mum'), go: { node: 'tautan' } }, salah];
const panggilRani = m('rani', 'dir gimana?? barusan kutelpon balik ibumu, sibuk terus', 'dir whats going on?? i tried your mom again, shes always on another call');

/** Kasus akhir. Kali ini Dira yang harus membuktikan diri, dan yang dipertaruhkan tabungan Ibu. */
export const teleponIbu: CaseDef = {
  id: 'telepon-ibu', saldo: 6200000, purse: 'ibu', clock: 19 * 60 + 5, chapter: 4, size: 'dalam', truth: 'campuran', real: t('kamu yang asli', 'the real you'), title: t('Telepon Ibu', 'Mum’s Call'), start: 'rani',
  people: {
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    ibu: { name: t('Ibu', 'Mum'), handle: '', saved: true },
    pos: { name: t('Pos Satpam Kos', 'Security Post'), handle: '', saved: true },
    bank: { name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), handle: '', saved: true, logo: 'arunika' },
    sms: { name: t('BANK ARUNIKA (SMS)', 'BANK ARUNIKA (SMS)'), handle: 'BANK ARUNIKA', saved: true, logo: 'arunika' },
  },
  notes: {
    rekening: { proves: true, text: t('Uangnya diminta ke Yoga P., bukan ke klinik', 'The money was meant for Yoga P., not for the clinic') },
    hindar: { proves: true, text: t('Ditanya soal masa kecilku, dia malah marah', 'Asked about my childhood, they got angry instead') },
    sehat: { proves: true, text: t('Satpam kos lihat sendiri aku sehat', 'The guard at my place saw for himself that I was fine') },
    rahasia: { proves: true, text: t('Dia nyuruh Ibu jangan cerita ke siapa-siapa', 'They told my mum not to tell anyone') },
    kartu: { proves: true, text: t('Nggak dapat transferan, dia ganti minta nomor kartu', 'When no money came, they asked for her card number') },
    larang: { proves: true, text: t('Dia nyuruh Ibu jangan percaya telepon dariku', 'They told my mum not to believe any call from me') },
    tahu: { proves: false, text: t('Dia tahu tanggal lahirku dan isi paket Ibu', 'They knew my birth date and what was in the parcel'), why: t('Itu cuma menunjukkan datamu sudah bocor. Siapa pun yang memegangnya bisa menyebutkannya.', 'That only shows your details had leaked. Anyone holding them could say the same.') },
    nomor: { proves: false, text: t('Dia pakai nomor baru', 'They were using a new number'), why: t('Ibu juga pernah ganti nomor, dan itu memang Ibu.', 'Mum changed her number too, and that really was her.') },
    darurat: { proves: false, text: t('Katanya aku harus dioperasi malam ini', 'They said I needed an operation tonight'), why: t('Kabar darurat kadang memang benar. Yang perlu dilihat, boleh dicek dulu atau tidak.', 'Emergencies are sometimes real. What matters is whether you are allowed to check.') },
  },
  probes: [
    { id: 'telrani', where: 'kontak', target: 'rani', from: ['rani', ...RAGU, 'tutup', 'pos'], notes: [], shows: [
      panggilRani,
      m('rani', 'ada yg bisa liat langsung kamu di kos ga? suruh dia yg ngomong ke ibumu', 'is there anyone who can actually see you at your place? get them to talk to your mom')] },
    { id: 'telrani2', where: 'kontak', target: 'rani', from: PERCAYA, notes: [], shows: [
      m('rani', 'gimana ibumu? ga jadi transfer kan??', 'hows your mom? she didnt send it right??')] },
    { id: 'telbank', where: 'kontak', target: 'bank', check: 'resmi', notes: [], shows: [
      m('bank', 'Bank Arunika, dengan Sari. Ada yang bisa dibantu?', 'Bank Arunika, this is Sari. How can I help?'),
      m('bank', 'Rekening Ibu cuma bisa diurus oleh Ibu sendiri, Kak. Minta beliau menelepon kami, nomornya ada di belakang kartu.', 'Only your mother can manage her account. Please ask her to call us. The number is on the back of her card.')] },
    { id: 'nyambung', where: 'kontak', target: 'ibu', from: [...RAGU, ...PERCAYA], notes: [], shows: [
      m('ibu', 'Kamu masih tersambung dengan Ibu.', 'You are already on a call with Mum.')] },
    { id: 'sibuk', where: 'kontak', target: 'ibu', from: ['tutup', 'pos'], notes: [], shows: [
      m('ibu', 'Nomor yang Anda hubungi sedang sibuk. Silakan coba beberapa saat lagi.', 'The number you are calling is busy. Please try again later.')] },
    { id: 'telpos', where: 'kontak', target: 'pos', from: ['rani', 'pos', ...PERCAYA], notes: [], shows: [
      m('pos', 'Pos satpam, dengan Pak Joko. Aman, Kak. Saya jaga di sini sampai pagi.', 'Security post, Joko speaking. All quiet. I am here until morning.')] },
  ],
  nodes: {
    rani: { channel: 'chat', say: [
        m('rani', 'dir kamu di mana??', 'dir where are you??'),
        m('rani', 'ibumu barusan nelpon, nanya kamu masih sama aku ngga. suaranya kayak abis nangis', 'your mom just called to ask if you were still with me. she sounded like shed been crying'),
        m('rani', 'pas kutanya kenapa langsung ditutup', 'i asked what was wrong and she hung up')],
      choices: [
        { id: 'kos', text: t('Di kos dari sore. Ibu kenapa?', 'At home since this afternoon. Is she okay?'), go: { node: 'maling' } },
        { id: 'hah', text: t('Hah? Aku nggak kenapa-kenapa kok', 'What? Nothing is wrong with me though'), go: { node: 'maling' } },
        { id: 'telibu', at: 'kontak:ibu', text: t('Telepon Ibu', 'Call Mum'), go: { node: 'maling' } }] },
    maling: { channel: 'telepon', say: [
        m('ibu', 'Kamu yang ambil HP anak saya, ya?', 'You are the one who took my child’s phone, are you not?'),
        m('ibu', 'Dira sudah cerita dari nomor barunya. Dia jatuh dari motor, dan malam ini harus dioperasi.', 'Dira told me everything from the new number. There was a motorbike accident, and the operation is tonight.', ['nomor', 'darurat']),
        m('ibu', 'Katanya, siapa pun yang telepon dari nomor ini jangan dipercaya.', 'I was told not to believe anyone who calls from this number.', ['larang'])],
      choices: [
        { id: 'tenang', text: t('Bu, ini Dira. Aku sehat, lagi di kos', 'Mum, this is Dira. I am fine, I am at home'), go: { node: 'suara' } },
        { id: 'marah', text: t('Itu penipu, Bu! Masa gitu aja percaya?', 'That is a scammer! How could you fall for it?'), go: { node: 'tutup' }, slip: t('Ibu sedang ketakutan, lalu kamu membentaknya. Di telinganya, kamu jadi terdengar seperti orang yang mengambil HP itu.', 'Mum was frightened, and you snapped at her. To her ears, you sounded like the person who took the phone.') },
        { id: 'skrip', needs: { trail: 'skrip' }, text: t('Dia nyuruh Ibu jangan cerita ke siapa-siapa?', 'Did they tell you not to tell anyone about it?'), go: { node: 'kaget' } }, joko] },
    suara: { channel: 'telepon', pressure: { sec: 60, go: { node: 'tutup' } }, say: [
        m('ibu', 'Suaramu memang mirip. Tapi Dira sudah bilang, sekarang suara dan wajah orang bisa ditiru komputer.', 'You do sound alike. But Dira warned me that computers can copy a voice and a face these days.'),
        m('ibu', 'Dira yang satunya tahu tanggal lahirnya, sama isi paket yang saya kirim. Kamu punya bukti apa?', 'The other one knew the birth date, and what was in the parcel I sent. What proof do you have?', ['tahu'])],
      choices: [paket, uji, rekening, joko] },
    kaget: { channel: 'telepon', say: [
        m('ibu', 'Iya. Supaya yang lain tidak ikut panik, katanya. Kok kamu tahu?', 'Yes. So that nobody else would panic. How do you know that?', ['rahasia']),
        m('ibu', 'Tapi dia juga tahu tanggal lahir Dira, sama isi paket yang saya kirim.', 'But the other one knew Dira’s birth date too, and what was in the parcel I sent.', ['tahu'])],
      choices: [paket, uji, rekening, joko] },
    sama: { channel: 'telepon', say: [
        m('ibu', 'Dia juga jawab begitu. Rendang, kaus kaki, semuanya cocok.', 'That is what I heard before. Rendang, socks, it all matched.'),
        m('ibu', 'Jadi saya harus percaya yang mana? Dokternya sudah menunggu.', 'So which of you am I supposed to believe? The doctor is waiting.')],
      choices: [
        { ...uji, text: t('Tanya kami berdua, yang nggak ada di chat', 'Ask us both something that is in no chat') },
        { id: 'kesal', text: t('Ya percaya aku lah, Bu! Aku kan anak Ibu', 'Me, of course! I am your own child, Mum'), go: { node: 'tutup' }, slip: t('Dia juga bilang begitu. Meminta Ibu percaya tidak memberinya cara untuk memeriksa.', 'The other one said that too. Asking Mum to believe you gave her no way to check.') }, rekening, joko] },
    uji: { channel: 'telepon', say: [
        m('ibu', 'Yang tidak pernah ditulis... Umur lima tahun, Dira hilang di pasar. Ketemunya di mana?', 'Something we never wrote down... When Dira was five, we got separated at the market. Where did I find my child?'),
        m('ibu', 'Yang satunya juga saya tanya sekarang, biar adil.', 'I am asking the other one right now too, to be fair.')],
      choices: [
        { id: 'kios', text: t('Di kios ikan. Aku lagi kasih makan kucing', 'At the fish stall. I was feeding a cat'), go: { node: 'percaya' } },
        { id: 'nanti', text: t('Nanti aja, Bu. Pokoknya jangan kirim dulu', 'Later, Mum. Just do not send anything yet'), go: { node: 'tutup' }, slip: t('Kamu panik, jadi pertanyaannya kamu lewati. Buat Ibu, yang menghindar itu yang palsu.', 'You panicked and skipped the question. To Mum, the one who dodges is the fake one.') },
        { id: 'data', needs: { trail: 'data' }, text: t('Kios ikan. Itu nggak ada di dataku yang dicuri', 'The fish stall. That was not in what they stole'), go: { node: 'bocor' } }, joko] },
    tutup: { channel: 'chat', say: [
        m('ibu', 'Jangan telepon saya lagi. HP-nya ambil saja.', 'Do not call me again. Just keep the phone.'),
        m('ibu', 'Dokternya sudah menunggu. Uangnya saya kirim sekarang.', 'The doctor is waiting. I am sending the money now.')],
      choices: [
        { id: 'satpam', text: t('Telepon satpam kosku, Bu. Nomornya Ibu simpan', 'Call the guard at my place. You have his number'), go: { node: 'lihat' }, check: 'resmi' },
        { id: 'angkat', text: t('Bu, tolong angkat teleponku. Sebentar aja', 'Mum, please pick up my call. Just one minute'), go: { end: 'rugi' }, fx: { saldo: -4500000 }, slip: t('Kamu meminta waktu, tapi Ibu tidak punya alasan untuk memberikannya. Yang ia butuhkan cara untuk memeriksa sendiri.', 'You asked for time, but Mum had no reason to give it. What she needed was a way to check for herself.') },
        { ...rekening, text: t('Nama penerimanya Yoga P., kan? Itu penipu', 'It is going to Yoga P., right? That is a scammer') }, joko] },
    pos: { channel: 'telepon', say: [
        m('pos', 'Pos satpam, dengan Pak Joko. Lho, Kak Dira? Barusan lewat sini bawa galon.', 'Security post, Joko speaking. Dira? You just walked past me with a water jug.'),
        m('pos', 'Ibu Kakak? Ada nomornya. Beliau sering telepon kalau kirim paket.', 'Your mother? Yes, I have her number. She often calls when she sends a parcel.')],
      choices: [
        { id: 'kabar', text: t('Tolong telepon Ibu, Pak. Bilang aku ada di kos', 'Please call her. Tell her I am here at home'), go: { node: 'lihat' } },
        { id: 'cerita', text: t('Ibu lagi ditipu, Pak. Tolong bilang aku sehat', 'She is being scammed. Tell her I am fine'), go: { node: 'lihat' } }] },
    lihat: { channel: 'telepon', rings: true, say: [
        m('ibu', 'Nak? Ibu baru bicara sama Pak Joko. Katanya kamu barusan lewat bawa galon.', 'Dear? I just spoke to Joko. He says you walked past him with a water jug.', ['sehat']),
        m('ibu', 'Kalau kamu di kos, yang di klinik itu siapa? Tangan Ibu masih gemetar.', 'If you are at home, then who is at that clinic? My hands are still shaking.')],
      choices: lega },
    percaya: { channel: 'telepon', say: [
        m('ibu', 'Kucing belang. Kamu nangis waktu Ibu ajak pulang.', 'The tabby. You cried when I said it was time to go.'),
        m('ibu', 'Yang satunya malah marah. Katanya ini darurat, jangan tanya aneh-aneh.', 'The other one got angry. It is an emergency, stop asking strange questions, that is what I got.', ['hindar']),
        m('ibu', 'Tinggal satu pencet lagi, Nak. Penerimanya Yoga P. Ibu kira itu nama dokternya.', 'I was one tap away, dear. It was going to Yoga P. I thought that was the doctor.', ['rekening'])],
      choices: lega },
    yoga: { channel: 'telepon', say: [
        m('ibu', '...Iya, Yoga P. Ibu kira itu nama dokternya.', '...Yes, Yoga P. I thought that was the doctor.', ['rekening']),
        m('ibu', 'Padahal Ibu belum sebut nama itu ke siapa-siapa. Kok kamu bisa tahu, Nak?', 'But I have not said that name to anyone. How did you know, dear?')],
      choices: [
        { id: 'terima', text: t('Nama itu juga yang mau nipu aku, Bu', 'That name tried to scam me too, Mum'), go: { node: 'tautan' } }, salah] },
    bocor: { channel: 'telepon', say: [
        m('ibu', 'Kios ikan. Kamu lagi kasih makan kucing belang.', 'The fish stall. You were feeding that tabby.'),
        m('ibu', 'Yang satunya malah marah waktu Ibu tanya. Jadi yang dia tahu cuma yang pernah kamu tulis.', 'The other one got angry when I asked. So they only know what you once wrote down.', ['hindar'])],
      choices: [
        { id: 'betul', text: t('Betul. Ibu nggak salah kalau sempat percaya', 'Exactly. It is not your fault for believing it'), go: { node: 'tautan' } },
        { id: 'belum', text: t('Iya, Bu. Uangnya belum sempat dikirim, kan?', 'Yes. You have not sent the money, have you?'), go: { node: 'tautan' } }] },
    tautan: { channel: 'telepon', say: [
        m('ibu', 'Eh, dia kirim pesan lagi. Katanya kalau uangnya belum ada, isi nomor kartu saja di halaman klinik.', 'Oh, another message. It says if I do not have the money, I can enter my card number on the clinic’s page.', ['kartu']),
        m('ibu', 'Ini ada tautannya. Harus Ibu apakan, Nak?', 'There is a link here. What should I do with it, dear?')],
      choices: [
        { id: 'bank', text: t('Jangan dibuka. Telepon bank, nomornya di kartu', 'Do not open it. Call the bank, the number on your card'), go: { end: 'bank' }, check: 'resmi' },
        { id: 'balas', text: t('Balas, Bu. Bilang kita udah tahu dia penipu', 'Write back, Mum. Tell them we know it is a scam'), go: { end: 'kabur' }, slip: t('Membalas memang terasa puas. Tapi dia jadi tahu kapan harus menghapus jejaknya, sebelum kalian sempat melapor.', 'Writing back does feel good. But it told them to wipe their tracks before you could report anything.') },
        { id: 'situs', needs: { trail: 'situs' }, text: t('Pasti com-hadiah.site. Simpan, kita lapor bank', 'It will be com-hadiah.site. Save it for the bank'), go: { end: 'tuntas' }, check: 'resmi' }] },
  },
  endings: {
    tuntas: { result: 'aman', title: t('Rekening Yoga P. dibekukan', 'Yoga P.’s account is frozen'),
      after: [m('sms', 'Tiga hari kemudian, 09.10', 'Three days later, 09:10', undefined, 'judul'), m('sms', 'Laporanmu soal YOGA P. dan com-hadiah.site kami teruskan. Bank penerima sudah membekukan rekeningnya.', 'We passed on your report about YOGA P. and com-hadiah.site. The receiving bank has frozen the account.', undefined, 'notif'), m('ibu', 'Nak, nanti malam Ibu telepon. Kita bikin kata sandi keluarga. Jangan ditulis di sini.', 'Dear, I will ring you tonight. We need a family password. Do not write it down here.')],
      ask: t('ibumu udah mau transfer loh. ketauannya dari mana kalo itu bukan kamu?', 'your mom was about to send it. what gave it away that it wasnt you?'),
      lesson: t('Cerita mereka selalu baru, tapi rekening, alamat situs, dan kalimatnya itu-itu saja. Simpan buktinya dan laporkan, karena satu laporan bisa menghentikan beberapa penipuan sekaligus. Malam ini, sepakati juga satu kata sandi dengan keluargamu.', 'Their story is new every time, but the account, the web address and the lines stay the same. Save the evidence and report it, because one report can stop several scams at once. And tonight, agree on a password with your family.') },
    bank: { result: 'aman', title: t('Tabungan Ibu utuh', 'Mum’s savings are safe'),
      after: [m('ibu', 'Satu jam kemudian, 20.20', 'An hour later, 20:20', undefined, 'judul'), m('ibu', 'Kata bank, rekening Ibu aman. Nomor yang tadi sudah Ibu laporkan.', 'The bank says my account is safe. I have reported that number.'), m('ibu', 'Minggu ini pulang, ya. Ibu masak rendang lagi.', 'Come home this weekend, will you? I am making rendang again.')],
      ask: t('ibumu udah mau transfer loh. ketauannya dari mana kalo itu bukan kamu?', 'your mom was about to send it. what gave it away that it wasnt you?'),
      lesson: t('Suara, tanggal lahir, dan isi chat bisa ditiru. Yang meyakinkan Ibu adalah cara untuk memeriksa sendiri, bukan bujukan. Malam ini, sepakati satu kata sandi dengan keluargamu, dan jangan pernah menulisnya di chat.', 'A voice, a birth date and old chats can all be copied. Mum was convinced by a way to check for herself, and pleading would not have done it. Tonight, agree on a password with your family, and never write it in a chat.') },
    kabur: { result: 'aman', points: 35, title: t('Akunnya hilang malam itu juga', 'The account vanished that same night'),
      after: [m('ibu', 'Besok sorenya, 16.40', 'The next afternoon, 16:40', undefined, 'judul'), m('ibu', 'Nak, Bu Tuti juga dapat kabar anaknya harus dioperasi. Ceritanya persis sama.', 'Dear, Tuti next door was told her son needs an operation. It is the very same story.'), m('ibu', 'Mau Ibu tunjukkan buktinya, tapi semua pesannya sudah dia hapus.', 'I wanted to show her the proof, but they have deleted every message.')],
      ask: t('duitnya selamat sih. tapi ketauannya dari mana kalo itu bukan kamu?', 'at least the money is safe. but what gave it away that it wasnt you?'),
      lesson: t('Uang Ibu selamat, tapi pelakunya sempat menghapus bukti begitu tahu ia ketahuan. Ambil dulu tangkapan layarnya, laporkan ke bank dan ke Kontak OJK 157, baru blokir. Tidak ada gunanya berdebat dengan penipu.', 'Mum’s money is safe, but the scammer wiped the evidence as soon as they knew they were caught. Take screenshots first, report it to the bank and to OJK on 157, then block. Arguing with a scammer gets you nothing.') },
    malu: { result: 'nyaris', points: 15, title: t('Ibu memilih diam', 'Mum kept it to herself'),
      after: [m('ibu', 'Besok siangnya, 12.25', 'The next day, 12:25', undefined, 'judul'), m('ibu', 'Nak, jangan marah, ya. Semalam dia kirim halaman klinik, dan Ibu isi nomor kartu Ibu di situ.', 'Dear, please do not be angry. Last night they sent me the clinic’s page, and I put my card number in.'), m('ibu', 'Kartunya sudah diblokir bank. Ibu nggak enak mau cerita ke kamu.', 'The bank has blocked the card. I did not dare to tell you.')],
      ask: t('kasian ibumu, kayaknya takut dimarahin lagi. emang apa sih yg nunjukin itu bukan kamu?', 'your poor mom, i think shes scared of being told off again. so what showed it wasnt you?'),
      lesson: t('Orang yang hampir tertipu sudah cukup malu tanpa dimarahi. Karena takut disalahkan, Ibu tidak bercerita waktu umpan kedua datang. Ucapkan terima kasih karena sudah mau cerita, lalu temani sampai kartunya diamankan.', 'Someone who nearly got scammed is embarrassed enough already. Mum was afraid of being blamed, so she said nothing when the second bait came. Thank them for telling you, and stay with them until the card is safe.') },
    rugi: { result: 'rugi', title: t('Tidak ada pasien bernama Dira', 'There is no patient called Dira'),
      after: [m('ibu', 'Dua jam kemudian, 21.15', 'Two hours later, 21:15', undefined, 'judul'), m('ibu', 'Siapa pun yang pegang HP ini, tolong. Saya sudah di klinik.', 'Whoever has this phone, please help me. I am at the clinic.'), m('ibu', 'Kata mereka, tidak ada pasien yang namanya Dira.', 'They say they have no patient called Dira.')],
      ask: t('aku otw nemenin ibumu ke kantor polisi. kalo diinget2, apa tandanya itu bukan kamu?', 'im on my way to go to the police with your mom. looking back, what showed it wasnt you?'),
      lesson: t('Memohon tidak memberi Ibu cara untuk memeriksa. Minta ia menelepon orang yang nomornya sudah ia simpan, atau menanyakan hal yang tidak pernah kalian tulis. Kalau uangnya terlanjur terkirim, telepon bank saat itu juga, lalu lapor ke Kontak OJK 157.', 'Pleading gave Mum no way to check. Ask her to call someone whose number she already has, or to ask something you never wrote down. If the money has already gone, call the bank right away, then report it to OJK on 157.') },
  },
};
