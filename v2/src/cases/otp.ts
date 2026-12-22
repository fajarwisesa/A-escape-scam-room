import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
/** SMS bank: di notifikasi peringatannya terpotong, dan baru terbaca kalau SMS-nya dibuka. */
const kode = (angka: string, rp: string, notes?: string[]): Msg => {
  const en = rp.replace('.', ',');
  return {
    kind: 'notif', from: 'sms', ...(notes ? { notes } : {}),
    text: t(`Kode OTP: ${angka} utk belanja online ${rp}. JAN...`, `OTP: ${angka} for an online purchase of ${en}. NEV...`),
    full: t(`Kode OTP: ${angka} utk belanja online ${rp}. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank.`, `OTP: ${angka} for an online purchase of ${en}. NEVER SHARE this code with ANYONE, including bank staff.`),
  };
};
const PRE = ['masuk', 'yakin', 'elak', 'cegah', 'batal', 'telepon', 'galak', 'bujuk', 'mundur'], POST = ['kasih1', 'kasih2'];
const stop = { go: { when: 'bank', then: { end: 'lapor' }, else: { end: 'blokir' } } } as const;
const beku: Choice = { id: 'beku', at: 'app:bank', text: t('Bekukan kartu', 'Freeze card'), go: { end: 'lapor' }, check: 'resmi', notes: ['pending'] };
const tahu: Choice = { id: 'tahu', needs: { note: 'bank' }, text: t('Saya barusan telepon bank. Nggak ada Hendra di sana', 'I just called the bank. There is no Hendra there'), go: { end: 'lapor' } };
const kasih = (id: string, en: string, why: Txt): Choice => ({ id: 'kasih', text: t(id, en), go: { node: 'kasih1' }, fx: { saldo: -450000 }, slip: why });
const selamat: Choice[] = [
  { id: 'beku', at: 'app:bank', text: t('Bekukan kartu', 'Freeze card'), go: { end: 'nyaris' }, check: 'resmi' },
  { id: 'lapor', at: 'kontak:bank', text: t('Telepon Bank Arunika', 'Call Bank Arunika'), go: { end: 'nyaris' }, check: 'resmi' }];

export const otp: CaseDef = {
  id: 'otp', saldo: 1250000, chapter: 1, size: 'dalam', truth: 'penipuan', real: t('bank beneran', 'a real bank'), title: t('Panggilan OTP', 'The OTP Call'), start: 'rani',
  people: {
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    bank: { name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), handle: '', saved: true, logo: 'arunika' },
    sms: { name: t('BANK ARUNIKA (SMS)', 'BANK ARUNIKA (SMS)'), handle: 'BANK ARUNIKA', saved: true, logo: 'arunika' },
    cs: { name: t('CS Bank Arunika', 'Bank Arunika Support'), handle: '+62 812-555-04', saved: false, logo: 'arunika' },
  },
  notes: {
    mintakode: { proves: true, text: t('Dia minta kode yang ada di SMS', 'They asked for the code in the SMS') },
    smslarang: { proves: true, text: t('Di SMS tertulis jangan kasih kode ke siapa pun', 'The SMS says never give the code to anyone') },
    pending: { proves: true, text: t('Di app bank, transaksinya masih nunggu kode dariku', 'In the bank app, the purchase was still waiting for my code') },
    bank: { proves: true, text: t('Bank bilang nggak ada petugas bernama Hendra', 'The bank said nobody called Hendra works there') },
    rahasia: { proves: true, trail: 'skrip', text: t('Dia nyuruh aku jangan cerita ke siapa-siapa', 'They told me not to tell anyone') },
    larangapp: { proves: true, text: t('Dia melarang aku buka app bank', 'They told me not to open my bank app') },
    gertak: { proves: true, text: t('Batas waktunya ternyata bisa dia tambah sendiri', 'The deadline turned out to be something they could just extend') },
    marah: { proves: true, text: t('Dia marah pas aku nanya', 'They got angry when I asked a question') },
    keluar: { proves: true, text: t('Habis kukasih kode, uangnya malah keluar', 'Right after I gave the code, money left my account') },
    akunbaru: { proves: true, text: t('Akunnya baru dibuat 2 hari lalu', 'The account was only 2 days old') },
    nomor: { proves: true, text: t('Ngakunya bank, tapi pakai nomor HP biasa', 'Says they are the bank, but uses an ordinary mobile number') },
    nama: { proves: false, text: t('Dia tahu nama lengkapku', 'They knew my full name'), why: t('Nama lengkap gampang bocor. Orang bank dan penipu sama-sama bisa tahu.', 'Full names leak easily. A bank and a scammer could both know it.') },
    smsasli: { proves: false, text: t('SMS kodenya memang dari Bank Arunika', 'The code SMS really came from Bank Arunika'), why: t('SMS-nya asli karena ada orang yang sedang belanja pakai kartumu. Itu tidak membuktikan siapa yang nge-chat.', 'The SMS was real because someone was shopping with your card. It says nothing about who was texting you.') },
    resmi: { proves: false, text: t('Dia punya ID pegawai dan bahasanya resmi', 'They had a staff ID and sounded official'), why: t('ID pegawai yang cuma disebut di chat tidak bisa kamu cek.', 'You cannot check a staff ID that someone just types in a chat.') },
    logo: { proves: false, text: t('Foto profilnya logo bank', 'Their profile photo was the bank logo'), why: t('Logo bank bisa disimpan dan dipasang siapa saja.', 'Anyone can save a bank logo and use it.') },
  },
  probes: [
    { id: 'profil', where: 'profil', check: 'sendiri', from: [...PRE, ...POST], notes: ['akunbaru', 'logo'], shows: [
      m('cs', 'Akun dibuat 2 hari lalu. Tidak ada di kontakmu.', 'Account created 2 days ago. Not in your contacts.')] },
    { id: 'sms', where: 'pesan', target: 'sms', check: 'sendiri', from: [...PRE, ...POST], notes: ['smslarang'], shows: [] },
    { id: 'app', where: 'app', target: 'bank', check: 'resmi', from: PRE, notes: ['pending'], shows: [
      m('bank', 'Belanja online Rp450.000. Menunggu kode OTP dari kamu. Abaikan kalau bukan kamu.', 'Online purchase Rp450,000. Waiting for your OTP. Ignore this if it was not you.')] },
    { id: 'telbank', where: 'kontak', target: 'bank', check: 'resmi', from: PRE, notes: ['bank'], shows: [
      m('bank', 'Bank Arunika, dengan Sari. Ada yang bisa dibantu?', 'Bank Arunika, this is Sari. How can I help?'),
      m('bank', 'Betul, ada yang mencoba belanja Rp450.000 pakai kartu Kakak. Belum jalan karena kodenya belum dimasukkan.', 'Yes, someone is trying to spend Rp450,000 on your card. It has not gone through because the code was never entered.'),
      m('bank', 'Kodenya jangan diberikan ya, Kak. Itu untuk menyetujui, dan di sini tidak ada petugas bernama Hendra. Habis ini kartunya kami ganti.', 'Please do not share the code. It approves the purchase, and nobody called Hendra works here. We will replace your card after this.')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'sendiri', from: PRE, notes: [], shows: [
      m('rani', 'hah siapa tuh? coba telp nomor yg di belakang kartumu deh', 'huh who is that? try calling the number on the back of your card')] },
    { id: 'telrani2', where: 'kontak', target: 'rani', check: 'sendiri', from: POST, notes: [], shows: [
      m('rani', 'HAH. telp bank skrg dirr!!', 'WHAT. call the bank right now!!')] },
    { id: 'app2', where: 'app', target: 'bank', check: 'resmi', from: POST, notes: ['keluar'], shows: [
      m('bank', 'Belanja online Rp750.000. Menunggu kode OTP dari kamu. Abaikan kalau bukan kamu.', 'Online purchase Rp750,000. Waiting for your OTP. Ignore this if it was not you.'),
      m('bank', 'Belanja online Rp450.000. Berhasil.', 'Online purchase Rp450,000. Successful.')] },
  ],
  nodes: {
    rani: { channel: 'chat', say: [
        m('rani', 'dirr jadi nonton sabtu kan??', 'diraaa are we still on for saturday??'),
        m('rani', 'tiketnya 50rb, aku talangin dulu gapapa', 'tickets are 50k, i can cover you for now')],
      choices: [
        { id: 'jadi', text: t('Jadi dong! Bentar lagi aku transfer ya', 'Yes! I will send you the money in a bit'), go: { node: 'masuk' } },
        { id: 'siang', text: t('Jadi, tapi ambil yang siang aja ya', 'Yes, but can we get the afternoon one'), go: { node: 'masuk' } }] },
    masuk: { channel: 'chat', block: stop, say: [
        m('rani', 'okee siip', 'okayy cool'),
        kode('582914', 'Rp450.000', ['smsasli']),
        m('cs', 'Selamat malam, dengan Bapak/Ibu Dira Kirana?', 'Good evening, am I speaking with Dira Kirana?', ['nama', 'nomor']),
        m('cs', 'Saya Hendra dari Bank Arunika. Kami mendeteksi belanja online Rp450.000 dari kartu Bapak/Ibu. Apakah benar Bapak/Ibu yang melakukan?', 'This is Hendra from Bank Arunika. We detected an online purchase of Rp450,000 on your card. Was this you?')],
      nudge: { afterSec: 40, msg: m('rani', 'lama amat balesnya wkwk ada apaan? kalo nomor aneh cek dulu profilnya', 'why so quiet lol whats up? if its a weird number check the profile first') },
      choices: [
        { id: 'bukan', text: t('Bukan saya! Itu belanja apa, Pak?', 'That was not me! What purchase?'), go: { node: 'batal' } },
        { id: 'siapa', text: t('Ini siapa ya? Kok tau nama saya?', 'Who is this? How do you know my name?'), go: { node: 'yakin' } },
        { id: 'cek', text: t('Bentar Pak, saya cek app bank dulu', 'Hold on, let me check my bank app'), go: { node: 'cegah' } }, beku] },
    yakin: { channel: 'chat', block: stop, say: [
        m('cs', 'Saya dari Divisi Keamanan, ID pegawai 20418. Nama Bapak/Ibu tercatat di sistem kami.', 'I am with the Security Division, staff ID 20418. Your name is in our system.', ['resmi']),
        m('cs', 'Mohon dijawab dulu karena transaksinya masih berjalan. Itu bukan Bapak/Ibu?', 'Please answer first, the transaction is still in progress. It was not you, correct?')],
      choices: [
        { id: 'bukan', text: t('Bukan Pak, saya nggak belanja apa-apa', 'No, I have not bought anything today'), go: { node: 'batal' } },
        { id: 'bukti', text: t('Kalau orang bank, sebutin nomor rekening saya', 'If you are the bank, tell me my account number'), go: { node: 'elak' } }, beku] },
    elak: { channel: 'chat', block: stop, say: [
        m('cs', 'Justru demi keamanan, nomor rekening tidak boleh kami sebutkan lewat chat.', 'For your own security, we are not allowed to share account numbers over chat.'),
        m('cs', 'Kita hentikan dulu transaksinya ya, Bapak/Ibu.', 'Let us stop the transaction first.')],
      choices: [
        { id: 'iya', text: t('Iya juga ya. Terus saya harus gimana?', 'Fair enough. So what should I do?'), go: { node: 'batal' } },
        { id: 'ragu', text: t('Berarti Bapak nggak bisa buktiin dong', 'So you cannot actually prove it then'), go: { node: 'telepon' } }, beku] },
    cegah: { channel: 'chat', block: stop, say: [
        m('cs', 'Mohon jangan buka aplikasi dulu, Bapak/Ibu.', 'Please do not open the app yet.', ['larangapp']),
        m('cs', 'Kalau dibuka sekarang, transaksinya bisa langsung terproses.', 'Opening it now could push the transaction through.')],
      choices: [
        { id: 'nurut', text: t('Oh gitu. Terus saya harus gimana, Pak?', 'Oh, okay. So what should I do then?'), go: { node: 'batal' }, slip: t('Kamu menurut waktu dilarang buka app bank. Padahal jawabannya ada di sana.', 'You obeyed when they told you not to open the app. The answer was right there.') },
        { id: 'protes', text: t('Lho kok dilarang? Cuma mau lihat saldo', 'Why not? I only want to see my balance'), go: { node: 'telepon' } }, beku] },
    batal: { channel: 'chat', block: stop, say: [
        m('cs', 'Baik, kami bantu batalkan.', 'Understood, we will help you cancel it.'),
        m('cs', 'Kode pembatalannya sudah kami kirim lewat SMS. Mohon dibacakan enam angkanya.', 'We have sent the cancellation code by SMS. Please read out the six digits.', ['mintakode'])],
      choices: [
        kasih('582914 Pak. Tolong cepat dibatalin ya', '582914. Please cancel it quickly', t('Kamu percaya karena SMS-nya memang asli. Yang bohong cuma satu kata: "pembatalan".', 'You trusted it because the SMS was real. Only one word was a lie: "cancellation".')),
        { id: 'otp', text: t('Kok di SMS tulisannya kode OTP, Pak?', 'Why does the SMS call it an OTP?'), go: { node: 'telepon' } }, tahu, beku] },
    telepon: { channel: 'telepon', block: stop, pressure: { sec: 45, go: { node: 'bujuk' } }, say: [
        m('cs', 'Bapak/Ibu, saya telepon saja supaya lebih cepat.', 'I am calling you directly, it is faster this way.'),
        m('cs', 'Kode pembatalannya sudah masuk di SMS, kan? Tinggal dibacakan enam angkanya.', 'The cancellation code is in your SMS, yes? Just read me the six digits.', ['mintakode']),
        m('cs', 'Waktunya mepet. Dan tolong jangan cerita ke siapa-siapa dulu, termasuk keluarga.', 'We are running out of time. And please do not tell anyone yet, not even family.', ['rahasia'])],
      choices: [
        kasih('Ada, Pak. Lima delapan dua, sembilan satu empat', 'Got it. Five eight two, nine one four', t('Ditelepon bikin buru-buru. Kamu membaca angkanya, tapi tidak membaca kalimat di sebelahnya.', 'The call rushed you. You read the digits but not the sentence next to them.')),
        { id: 'kenapa', text: t('Kalau cuma batalin, kenapa butuh kode saya?', 'If it is just cancelling, why my code?'), go: { node: 'galak' } }, tahu, beku] },
    galak: { channel: 'telepon', block: stop, say: [
        m('cs', 'Bapak/Ibu ini mau dibantu atau tidak?', 'Do you want help or not?', ['marah']),
        m('cs', 'Dari tadi nasabah lain gampang, cuma Bapak/Ibu yang mempersulit. Kalau uangnya hilang, jangan salahkan saya.', 'Every other customer tonight was easy. You are the only one making this difficult. If the money is gone, do not blame me.')],
      choices: [
        kasih('Maaf Pak, saya panik. Kodenya 582914', 'Sorry, I panicked. It is 582914', t('Dia marah, dan kamu jadi merasa bersalah. Padahal kamu cuma bertanya.', 'They got angry and you felt guilty. All you did was ask a question.')),
        { id: 'heran', text: t('Orang bank kok marah-marah sih, Pak?', 'Since when do banks yell at people?'), go: { node: 'bujuk' } }, tahu, beku] },
    bujuk: { channel: 'telepon', block: stop, say: [
        m('cs', 'Maaf, Bapak/Ibu. Saya cuma khawatir uangnya keburu hilang.', 'I apologise. I just do not want you to lose your money.'),
        m('cs', 'Begini saja, khusus malam ini waktunya saya tambah sepuluh menit.', 'Tell you what, just for tonight I will give you ten more minutes.', ['gertak'])],
      choices: [
        kasih('Makasih ya Pak. Ini kodenya, 582914', 'Thank you. Here is the code, 582914', t('Dia mendadak baik, dan kamu jadi tidak enak menolak.', 'They suddenly turned kind, and saying no felt rude.')),
        { id: 'janggal', text: t('Tadi katanya mepet, kok bisa ditambah?', 'You said no time left. Now there is?'), go: { node: 'mundur' } }, tahu, beku] },
    mundur: { channel: 'telepon', block: stop, say: [
        m('cs', 'Ya sudah, terserah Bapak/Ibu. Saya sudah berusaha bantu.', 'Fine, up to you. I tried to help.'),
        m('cs', 'Besok kalau saldonya nol, jangan cari saya.', 'When your balance is zero tomorrow, do not come looking for me.')],
      choices: [
        kasih('Eh jangan gitu, Pak. Ini kodenya 582914', 'Wait, do not go. The code is 582914', t('Dia pura-pura pergi, dan kamu takut ditinggal sendirian dengan masalahnya.', 'They pretended to leave, and you were scared of being left alone with the problem.')),
        { id: 'sendiri', text: t('Oke. Saya telepon nomor di kartu aja', 'Okay. I will call the number on my card'), go: { end: 'lapor' }, check: 'resmi', notes: ['bank'] }, tahu, beku] },
    kasih1: { channel: 'chat', block: { go: { end: 'separuh' } }, say: [
        m('cs', 'Terima kasih, Bapak/Ibu. Mohon ditunggu.', 'Thank you. One moment please.'),
        m('sms', 'Belanja online Rp450.000 BERHASIL. Saldo Rp800.000.', 'Online purchase Rp450,000 SUCCESSFUL. Balance Rp800,000.', ['keluar'], 'notif'),
        m('cs', 'Itu dananya kami tahan sementara. Supaya kembali, kami butuh satu kode lagi.', 'We are only holding those funds. To return them we need one more code.'),
        kode('730266', 'Rp750.000')],
      choices: [
        { id: 'kasih2', text: t('730266. Tolong balikin semuanya ya, Pak', '730266. Please return all of it'), go: { end: 'rugi' }, fx: { saldo: -750000 }, slip: t('Uang yang sudah keluar bikin kamu mau coba sekali lagi. Itu yang dia tunggu.', 'Losing some money made you try one more time. That is what they were waiting for.') },
        { id: 'kok', text: t('Lho, kok saldo saya malah berkurang?', 'Wait, why did my balance go down?'), go: { node: 'kasih2' } }, ...selamat] },
    kasih2: { channel: 'chat', block: { go: { end: 'separuh' } }, say: [
        m('cs', 'Memang begitu prosedurnya. Dananya mampir dulu di rekening penampungan.', 'That is the procedure. The funds pass through a holding account first.'),
        m('cs', 'Kode keduanya sudah masuk, kan? Semakin lama semakin susah ditarik.', 'You have the second code, yes? The longer we wait, the harder it is to pull back.')],
      choices: [
        { id: 'kasih2', text: t('Ya udah, 730266. Tapi beneran balik ya', 'Fine, 730266. But it had better come back'), go: { end: 'rugi' }, fx: { saldo: -750000 }, slip: t('Penjelasannya terdengar teknis, jadi kamu berhenti curiga pas lagi benar.', 'The explanation sounded technical, so you stopped doubting right when you were right.') },
        { id: 'stop', text: t('Nggak. Saya mau telepon bank sekarang', 'No. I am calling the bank right now'), go: { end: 'nyaris' }, check: 'resmi' }, ...selamat] },
  },
  endings: {
    lapor: { result: 'aman', title: t('Uang utuh, kartu diganti', 'Money safe, card replaced'),
      after: [m('sms', 'Kartu lama sudah diblokir. Kartu pengganti sedang disiapkan.', 'Your old card is blocked. A replacement is on its way.', undefined, 'notif'), m('cs', 'Akun ini sudah tidak aktif.', 'This account is no longer active.', undefined, 'notif')],
      ask: t('eh kok kamu tau itu tipu??', 'wait how did you know it was a scam??'),
      lesson: t('Kode OTP dipakai untuk menyetujui belanja, bukan membatalkannya. Kamu mengecek lewat jalur yang kamu pilih sendiri, jadi dia tidak bisa ikut campur.', 'An OTP approves a purchase. It never cancels one. You checked through a channel you picked yourself, so they had no way to interfere.') },
    blokir: { result: 'aman', points: 40, title: t('Uang utuh, kartunya masih bocor', 'Money safe, card still exposed'),
      after: [m('sms', 'Besok paginya, 06.12', 'The next morning, 06:12', undefined, 'judul'), kode('118340', 'Rp450.000')],
      ask: t('eh kok kamu tau itu tipu??', 'wait how did you know it was a scam??'),
      lesson: t('Tidak memberi kode sudah menyelamatkan uangmu. Tapi SMS itu muncul karena nomor kartumu sudah dipegang orang. Habis memblokir, telepon bank dan minta kartunya diganti.', 'Not sharing the code saved your money. But that SMS only appeared because someone already has your card number. After blocking, call the bank and ask for a new card.') },
    nyaris: { result: 'nyaris', title: t('Berhenti di Rp450.000', 'Stopped at Rp450,000'),
      after: [m('sms', 'Kartu dibekukan. Belanja online Rp750.000 DITOLAK.', 'Card frozen. Online purchase Rp750,000 DECLINED.', undefined, 'notif'), m('sms', 'Belanja Rp450.000 sebelumnya sedang kami periksa.', 'The earlier Rp450,000 purchase is now under review.', undefined, 'notif')],
      ask: t('untung ga semuanya dirr. apa yg bikin kamu sadar?', 'thank god it wasnt everything. what gave it away?'),
      lesson: t('Kode pertama meloloskan Rp450.000. Yang kedua gagal karena kartunya kamu amankan. Kalau telanjur, amankan kartu dulu, debatnya belakangan.', 'The first code let Rp450,000 through. The second failed because you locked the card. If it already happened, lock the card first and argue later.') },
    separuh: { result: 'nyaris', title: t('Orangnya diblokir, kartunya belum', 'You blocked the person, not the card'),
      after: [kode('904417', 'Rp750.000')],
      ask: t('untung ga semuanya dirr. apa yg bikin kamu sadar?', 'thank god it wasnt everything. what gave it away?'),
      lesson: t('Memblokir orangnya tidak membekukan kartunya. Dia masih pegang nomor kartumu dan bisa coba lagi. Bekukan kartu di app bank, baru blokir orangnya.', 'Blocking the person does not freeze the card. They still have your card number and can try again. Freeze the card in your bank app, then block them.') },
    rugi: { result: 'rugi', title: t('Tinggal Rp50.000', 'Rp50,000 left'),
      after: [m('sms', 'Belanja online Rp750.000 BERHASIL. Saldo Rp50.000.', 'Online purchase Rp750,000 SUCCESSFUL. Balance Rp50,000.', undefined, 'notif'), m('cs', 'CS Bank Arunika memblokir kamu.', 'Bank Arunika Support has blocked you.', undefined, 'notif'), m('rani', 'dirr tiketnya 50rb yaa, bisa transfer skrg?', 'hey the ticket is 50k, can you send it now?')],
      ask: t('ya ampun dirr.. apa yg bikin kamu sadar itu tipu?', 'oh no dira.. what made you realise it was a scam?'),
      lesson: t('SMS-nya asli. Yang palsu cuma cerita soal "pembatalan", dan tiap kode yang kamu kasih menyetujui satu belanja. Kalau ini terjadi sungguhan, telepon bankmu saat itu juga, lalu lapor ke Kontak OJK 157.', 'The SMS was real. Only the "cancellation" story was fake, and each code you gave approved one purchase. If this happens for real, call your bank right away, then report it to OJK on 157.') },
  },
};
