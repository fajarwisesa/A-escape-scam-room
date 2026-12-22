import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });

const PRE = ['masuk', 'bukti', 'alasan', 'kasihan', 'tenang', 'kenapa', 'waktu', 'lewat'], POST = ['kirim1', 'kirim2'];
const stop = { go: { when: 'pusat', then: { end: 'lapor' }, else: { end: 'blokir' } } } as const;
const putus = { go: { end: 'separuh' } } as const;
const tahu: Choice = { id: 'tahu', needs: { note: 'pusat' }, text: t('Kata pusat, akunku nggak dibekukan', 'The main line says nothing is frozen'), go: { end: 'lapor' } };
const nurut = (id: string, en: string, why: Txt): Choice => ({ id: 'nurut', text: t(id, en), go: { node: 'tenang' }, slip: why });
const kirim = (id: string, en: string, why: Txt): Choice => ({ id: 'kirim', text: t(id, en), go: { node: 'kirim1' }, fx: { saldo: -400000 }, slip: why });
const lanjut = (id: string, en: string, why: Txt): Choice => ({ id: 'lanjut', text: t(id, en), go: { end: 'rugi' }, fx: { saldo: -220000 }, slip: why });
const selamat: Choice[] = [
  { id: 'bekukan', at: 'app:rona', text: t('Bekukan akun', 'Freeze account'), ask: t('Bekukan akunmu? Tidak ada uang yang bisa keluar sampai kamu membukanya lagi.', 'Freeze your account? No money can leave until you unfreeze it.'), go: { end: 'telat' }, check: 'resmi' },
  { id: 'lapor', at: 'kontak:rona', text: t('Telepon Dompet Rona', 'Call Dompet Rona'), go: { end: 'telat' }, check: 'resmi' }];

/** Menunggangi peringatan asli di kasus login. Penipunya tidak pernah memaksa: ia menemani. */
export const beku: CaseDef = {
  id: 'beku', saldo: 620000, purse: 'rona', chapter: 2, size: 'dalam', truth: 'penipuan', after: 'login', real: t('Dompet Rona beneran', 'the real Dompet Rona'), title: t('Pembekuan E-Money', 'The E-Money Freeze'), start: 'rani',
  people: {
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    mita: { name: t('Mita Dompet Rona', 'Mita Dompet Rona'), handle: '+62 819-555-08', saved: false, logo: 'rona' },
    rona: { name: t('Dompet Rona 24 Jam', 'Dompet Rona 24h'), handle: '', saved: true, logo: 'rona' },
    sms: { name: t('DOMPET RONA (SMS)', 'DOMPET RONA (SMS)'), handle: 'DOMPET RONA', saved: true, logo: 'rona' },
    ibu: { name: t('Ibu', 'Mum'), handle: '', saved: true },
  },
  notes: {
    pusat: { proves: true, text: t('Kata Dompet Rona, akunku nggak dibekukan dan nggak ada petugas bernama Mita', 'Dompet Rona said nothing is frozen and nobody called Mita works there') },
    app: { proves: true, text: t('Di app, akunku masih aktif', 'In the app, my account was still active') },
    pin: { proves: true, text: t('Dia minta PIN-ku', 'They asked for my PIN') },
    rahasia: { proves: true, trail: 'skrip', text: t('Kalimatnya sama kayak Hendra: jangan cerita ke siapa-siapa', 'Same line as Hendra: do not tell anyone') },
    rekening: { proves: true, trail: 'rekening', text: t('Uangnya diminta ke akun orang, Yoga P.', 'The money was meant for a person’s account, Yoga P.') },
    gertak: { proves: true, text: t('Bekunya ternyata bisa dia tahan sendiri', 'The freeze turned out to be something they could just hold') },
    pindah: { proves: true, text: t('Dia nyuruh aku mindahin uangku sendiri', 'They told me to move my own money') },
    halang: { proves: true, text: t('Dia bikin aku malas telepon pusat', 'They talked me out of calling the main line') },
    akunbaru: { proves: true, text: t('Akunnya baru dibuat kemarin', 'The account was made yesterday') },
    nomor: { proves: true, text: t('Ngakunya Dompet Rona, tapi pakai nomor HP biasa', 'Says they are Dompet Rona, but uses an ordinary mobile number') },
    tahu: { proves: false, text: t('Dia tahu soal HP dari Medan', 'They knew about the phone in Medan'), why: t('Yang masuk ke akunmu kemarin juga tahu. Bisa jadi orangnya sama.', 'So did whoever broke into your account yesterday. It may be the same person.') },
    sabar: { proves: false, text: t('Dia sabar dan nggak maksa', 'They were patient and never pushed me'), why: t('Penipu juga bisa sabar. Yang perlu dilihat itu permintaannya.', 'Scammers can be patient too. Look at what they ask for.') },
    logo: { proves: false, text: t('Foto profilnya logo Dompet Rona', 'Their profile photo was the Dompet Rona logo'), why: t('Logo bisa disimpan dan dipasang siapa saja.', 'Anyone can save a logo and use it.') },
  },
  probes: [
    { id: 'profil', where: 'profil', check: 'sendiri', from: [...PRE, ...POST], notes: ['akunbaru'], shows: [
      m('mita', 'Akun dibuat kemarin. Tidak ada di kontakmu.', 'Account created yesterday. Not in your contacts.')] },
    { id: 'app', where: 'app', target: 'rona', check: 'resmi', from: PRE, notes: ['app'], shows: [
      m('rona', 'Status akun: aktif.', 'Account status: active.'),
      m('rona', 'HP lain yang masuk: tidak ada.', 'Other phones signed in: none.')] },
    { id: 'telrona', where: 'kontak', target: 'rona', check: 'resmi', from: PRE, notes: ['pusat'], shows: [
      m('rona', 'Dompet Rona, dengan Wulan. Ada yang bisa dibantu?', 'Dompet Rona, this is Wulan. How can I help?'),
      m('rona', 'Akun Kakak aktif, dan tidak ada jadwal pembekuan. Di sini juga tidak ada petugas bernama Mita.', 'Your account is active and no freeze is planned. Nobody called Mita works here either.'),
      m('rona', 'Kalau suatu saat dibekukan pun, saldonya tetap di akun Kakak. Kami tidak pernah minta uangnya dipindahkan.', 'Even if we did freeze it one day, the balance would stay in your account. We never ask anyone to move their money.')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'sendiri', from: PRE, notes: [], shows: [
      m('rani', 'mita siapa? jangan apa2in dulu uangnya. telp dompet rona nya langsung, ada di kontakmu', 'who is mita? dont touch the money yet. call dompet rona directly, theyre in your contacts')] },
    { id: 'app2', where: 'app', target: 'rona', check: 'resmi', from: POST, notes: ['app'], shows: [
      m('rona', 'Rp400.000 terkirim ke YOGA P., barusan.', 'Rp400,000 sent to YOGA P. just now.'),
      m('rona', 'Status akun: aktif.', 'Account status: active.')] },
    { id: 'telrani2', where: 'kontak', target: 'rani', check: 'sendiri', from: POST, notes: [], shows: [
      m('rani', 'KAMU KIRIM?? bekuin akunnya dari app skrg, dir', 'YOU SENT IT?? freeze the account in the app right now')] },
  ],
  nodes: {
    rani: { channel: 'chat', say: [
        m('rani', 'dirr hp asing yg di dompet rona udah beres?', 'hey did you sort out that strange phone in your dompet rona?')],
      choices: [
        { id: 'beres', text: t('Udah. Ternyata emailnya emang asli', 'Yeah. Turns out the email was real'), go: { node: 'masuk' } },
        { id: 'pin', text: t('Udah, PIN-nya juga udah kuganti', 'Yes, and I changed my PIN as well'), go: { node: 'masuk' } }] },
    masuk: { channel: 'chat', block: stop, say: [
        m('rani', 'syukurlahh', 'phew okay good'),
        m('mita', 'Selamat malam, Kak Dira. Aku Mita dari Dompet Rona.', 'Good evening, Dira. I am Mita from Dompet Rona.', ['nomor', 'logo']),
        m('mita', 'Soal HP dari Medan kemarin, malam ini dia mencoba masuk lagi. Karena itu akun Kakak akan dibekukan otomatis jam 20.15.', 'About that phone in Medan: it tried to sign in again tonight. Because of that, your account will be frozen automatically at 20:15.', ['tahu'])],
      choices: [
        { id: 'uang', text: t('Dibekukan? Terus uangku gimana?', 'Frozen? What about my money?'), go: { node: 'tenang' } },
        { id: 'asli', text: t('Ini beneran dari Dompet Rona?', 'Are you really from Dompet Rona?'), go: { node: 'bukti' } },
        { id: 'chat', text: t('Kok lewat chat, bukan lewat app?', 'Why a chat and not the app?'), go: { node: 'alasan' } }] },
    bukti: { channel: 'chat', block: stop, say: [
        m('mita', 'Kakak hati-hati, itu bagus.', 'You are being careful, and that is good.', ['sabar']),
        m('mita', 'Cocokkan saja dengan email kemarin: HP dari Medan, masuk jam 19.40. Betul, kan?', 'Just compare it with yesterday’s email: a phone in Medan, signed in at 19:40. That matches, right?')],
      choices: [
        { id: 'cocok', text: t('Cocok sih. Terus aku harus gimana?', 'It matches. So what do I do now?'), go: { node: 'tenang' } },
        { id: 'pelaku', text: t('Yang masuk kemarin juga tahu itu', 'The one who broke in knows that too'), go: { node: 'kasihan' } }, tahu] },
    alasan: { channel: 'chat', block: stop, say: [
        m('mita', 'Di app memang belum muncul, Kak. Baru kelihatan setelah bekunya jalan.', 'It does not show in the app yet. It will once the freeze starts.'),
        m('mita', 'Bisa juga telepon pusat, tapi antreannya 40 menit. Bekunya tinggal setengah jam.', 'You could call the main line, but the queue is 40 minutes. The freeze is in half an hour.', ['halang'])],
      choices: [
        nurut('Ya udah, sama Kak Mita aja deh', 'All right, I will go with you then', t('Dia menyebut antrean panjang, jadi kamu batal menelepon. Antreannya tidak pernah kamu cek.', 'They mentioned a long queue, so you never called. You never checked whether the queue was real.')),
        { id: 'tetap', text: t('Nggak apa-apa, aku telepon aja', 'That is fine, I will call anyway'), go: { node: 'kasihan' } }, tahu] },
    kasihan: { channel: 'chat', block: stop, say: [
        m('mita', 'Aku mengerti, Kak. Aku cuma teringat pelanggan tadi sore.', 'I understand. I just keep thinking about a customer this afternoon.'),
        m('mita', 'Ibu-ibu, uang belanjanya semua di sini. Dia memilih antre, dan keburu beku. Dia nangis, Kak.', 'A mother with all her grocery money in here. She chose to wait in the queue, and it froze first. She was in tears.')],
      choices: [
        nurut('Duh, kasihan. Aku harus gimana?', 'Oh no, poor her. What do I do?', t('Ceritanya bikin kamu takut bernasib sama. Kamu tidak punya cara untuk tahu itu benar terjadi.', 'The story made you afraid of ending up the same. You had no way of knowing it ever happened.')),
        { id: 'nakut', text: t('Kakak nakut-nakutin aku, ya?', 'Are you trying to scare me?'), go: { node: 'waktu' } }, tahu] },
    tenang: { channel: 'chat', block: stop, say: [
        m('mita', 'Tenang ya, Kak. Kita kerjakan bareng, cuma dua langkah.', 'Stay calm. We will do this together, just two steps.'),
        m('mita', 'Langkah pertama, titipkan Rp400.000 dulu ke Dompet Aman supaya tidak ikut beku: 0851-555-09, Yoga P.', 'Step one, move Rp400,000 to our Safe Wallet so it does not get frozen too: 0851-555-09, Yoga P.', ['pindah', 'rekening'])],
      choices: [
        kirim('Oke, Rp400.000 udah aku kirim', 'Okay, I just sent Rp400,000', t('Dia membaginya jadi langkah kecil, dan langkah pertama terasa aman.', 'They split it into small steps, and the first one felt safe.')),
        { id: 'orang', text: t('Kok kirimnya ke nama orang, Kak?', 'Why does it go to a person?'), go: { node: 'kenapa' } }, tahu] },
    kenapa: { channel: 'chat', block: stop, say: [
        m('mita', 'Itu petugas yang menjaga Dompet Aman, Kak. Nanti otomatis kembali ke Kakak.', 'He is the officer who looks after the Safe Wallet. It comes back to you automatically.'),
        m('mita', 'Satu lagi, tolong jangan cerita ke siapa-siapa dulu, termasuk keluarga. Nanti mereka ikut panik.', 'One more thing, please do not tell anyone yet, not even family. They would only panic.', ['rahasia'])],
      choices: [
        kirim('Oke. Rp400.000 aku kirim sekarang', 'Okay, sending the Rp400,000 now', t('Namanya nama orang, tapi dia punya jawabannya, dan kamu puas dengan jawaban itu.', 'It was a person’s name, but they had an answer ready, and that was enough for you.')),
        { id: 'cerita', text: t('Kok nggak boleh cerita ke siapa-siapa?', 'Why am I not allowed to tell anyone?'), go: { node: 'waktu' } }, tahu] },
    waktu: { channel: 'chat', block: stop, pressure: { sec: 60, go: { node: 'lewat' } }, say: [
        m('mita', 'Kakak bebas memutuskan, aku tidak memaksa.', 'It is your decision. I am not forcing you.', ['sabar']),
        m('mita', 'Tapi jadwalnya baru saja maju. Satu menit lagi, Kak. Titipkan Rp400.000 dulu ke Dompet Aman, atas nama Yoga P., ya.', 'But the schedule was just moved up. One minute left. Please move Rp400,000 to our Safe Wallet first, under the name Yoga P.', ['pindah', 'rekening'])],
      choices: [
        kirim('Jangan dulu! Ini aku kirim uangnya', 'Wait, stop it! I am sending it now', t('Semenit terlalu pendek untuk berpikir, dan memang itu gunanya.', 'One minute is too short to think, and that is what it was for.')),
        { id: 'biar', text: t('Kalau beku ya udah, kuurus besok', 'If it freezes, I will sort it out later'), go: { node: 'lewat' } }, tahu] },
    lewat: { channel: 'chat', block: stop, say: [
        m('mita', 'Kak Dira, bekunya berhasil aku tahan. Khusus untuk Kakak.', 'Dira, I managed to hold the freeze. Just for you.', ['gertak']),
        m('mita', 'Tapi cuma sampai jam sembilan. Kita selesaikan sekarang, ya?', 'Only until nine, though. Shall we finish this now?')],
      choices: [
        kirim('Makasih ya, Kak. Aku kirim sekarang', 'Thank you so much. Sending it now', t('Dia terdengar sudah berjuang buat kamu, jadi menolaknya terasa tidak enak.', 'They sounded like they had fought for you, so saying no felt ungrateful.')),
        { id: 'sendiri', text: t('Aku telepon Dompet Rona sendiri aja', 'I will call Dompet Rona myself'), go: { end: 'lapor' }, check: 'resmi', notes: ['pusat'] }, tahu] },
    kirim1: { channel: 'chat', block: putus, say: [
        m('sms', 'Rp400.000 terkirim ke YOGA P. Saldo Rp220.000.', 'Rp400,000 sent to YOGA P. Balance Rp220,000.', undefined, 'notif'),
        m('mita', 'Sudah masuk. Kakak hebat.', 'It arrived. You are doing great.'),
        m('mita', 'Langkah kedua, sisanya yang Rp220.000. Sekalian tulis PIN Kakak supaya aku kunci dari sini.', 'Step two, the remaining Rp220,000. And send me your PIN so I can lock it from here.', ['pin'])],
      choices: [
        lanjut('Oke, sisanya kukirim. PIN-nya juga', 'Okay, sending the rest, and my PIN', t('Langkah pertama sudah jalan, jadi langkah kedua terasa tinggal menyelesaikan.', 'Step one was done, so step two felt like finishing the job.')),
        { id: 'kokpin', text: t('Lho, kok sekarang minta PIN juga?', 'Wait, why do you need my PIN now?'), go: { node: 'kirim2' } }, ...selamat] },
    kirim2: { channel: 'chat', block: putus, say: [
        m('mita', 'Cuma dipakai sekali, Kak, habis itu kuhapus.', 'It is used once, then I delete it.'),
        m('mita', 'Kalau berhenti di tengah, Rp400.000 yang tadi belum terkunci. Sayang, kan?', 'If we stop halfway, your Rp400,000 is not locked in yet. That would be a shame.')],
      choices: [
        lanjut('Ya udah, aku lanjutin sampai selesai', 'Fine, let us just get it finished', t('Rp400.000 yang sudah keluar membuat berhenti terasa seperti kehilangan. Itu yang dia pakai.', 'With Rp400,000 already gone, stopping felt like losing it. They used that.')),
        { id: 'stop', text: t('Nggak. Aku telepon Dompet Rona dulu', 'No. I am calling Dompet Rona first'), go: { end: 'telat' }, check: 'resmi' }, ...selamat] },
  },
  endings: {
    lapor: { result: 'aman', title: t('Akunnya nggak pernah dibekukan', 'It was never going to be frozen'),
      after: [m('sms', 'Laporanmu kami terima. Nomor yang mengaku petugas itu sedang ditutup.', 'We received your report. The number posing as our staff is being shut down.', undefined, 'notif'), m('mita', 'Akun ini sudah tidak aktif.', 'This account is no longer active.', undefined, 'notif')],
      ask: t('padahal yg kemaren kan asli. kok kamu tau yg ini palsu?', 'but the last one was real. how did you know this one was fake?'),
      lesson: t('Dia bisa tahu soal HP dari Medan karena mungkin dia sendiri pelakunya. Uang di akun yang dibekukan tetap ada di sana, jadi tidak pernah perlu dipindahkan. Satu telepon ke nomor resminya menjawab semuanya.', 'They could know about the phone in Medan because it may well have been them. Money in a frozen account stays there, so it never needs to be moved. One call to the official number answers everything.') },
    blokir: { result: 'aman', points: 40, title: t('Mita pindah ke Ibu', 'Mita moved on to Mum'),
      after: [m('sms', 'Besok siangnya, 12.20', 'The next day, 12:20', undefined, 'judul'), m('ibu', 'Nak, ada Mita dari Dompet Rona chat Ibu. Katanya akunmu mau dibekukan, betul?', 'Dear, a Mita from Dompet Rona texted me. She says your account is being frozen. Is that right?')],
      ask: t('padahal yg kemaren kan asli. kok kamu tau yg ini palsu?', 'but the last one was real. how did you know this one was fake?'),
      lesson: t('Uangmu aman karena kamu tidak menurutinya. Tapi nomornya masih aktif, dan sekarang dipakai ke Ibu. Telepon Dompet Rona dan laporkan nomornya, supaya bisa ditutup.', 'Your money is safe because you did not go along with it. But the number still works, and now they are using it on your mother. Call Dompet Rona and report it so it can be shut down.') },
    telat: { result: 'nyaris', title: t('Berhenti di Rp400.000', 'Stopped at Rp400,000'),
      after: [m('sms', 'Akun dibekukan atas permintaanmu. Saldo Rp220.000 tetap ada.', 'Account frozen at your request. Your Rp220,000 is still there.', undefined, 'notif'), m('mita', 'Kak? Langkah keduanya belum masuk, ya?', 'Hello? Step two has not arrived yet?')],
      ask: t('untung ga semuanya dirr. apa yg bikin kamu sadar?', 'thank god it wasnt everything. what gave it away?'),
      lesson: t('Sekarang akunnya benar-benar dibekukan, dan itu yang menyelamatkan sisanya. Uangmu tidak hilang di dalamnya. Rp400.000 yang telanjur keluar perlu dilaporkan secepatnya, selagi masih mungkin ditahan.', 'Now the account really is frozen, and that is what saved the rest. Your money does not vanish in there. Report the Rp400,000 that got out as fast as you can, while it may still be stopped.') },
    separuh: { result: 'nyaris', points: 15, title: t('Mita diblokir, uangnya ikut pergi', 'Mita is gone, and so is the money'),
      after: [m('sms', 'Ada yang mencoba masuk ke akunmu. PIN salah 3 kali.', 'Someone tried to sign in to your account. Wrong PIN 3 times.', undefined, 'notif'), m('rani', 'dirr? jadi tadi ada apa', 'dira? so what was going on')],
      ask: t('jadi kamu sempet kirim?? kapan kamu sadar ada yg aneh?', 'wait you actually sent some?? when did you notice something was off?'),
      lesson: t('Memblokir menghentikan chatnya, tapi tidak mengejar uangnya. Telepon Dompet Rona dulu, selagi Rp400.000 itu masih mungkin ditahan. Memblokir bisa belakangan.', 'Blocking ends the chat, but it does not go after the money. Call Dompet Rona first, while the Rp400,000 may still be stopped. Blocking can wait.') },
    rugi: { result: 'rugi', title: t('Langkah kedua selesai', 'Step two complete'),
      after: [m('sms', 'Rp220.000 terkirim ke YOGA P. Saldo Rp0.', 'Rp220,000 sent to YOGA P. Balance Rp0.', undefined, 'notif'), m('sms', 'PIN akunmu baru saja diganti.', 'Your PIN was just changed.', undefined, 'notif'), m('mita', 'Mita Dompet Rona memblokir kamu.', 'Mita Dompet Rona has blocked you.', undefined, 'notif')],
      ask: t('ya ampun dirr.. bagian mana yg bikin kamu sadar?', 'oh no dira.. which part made you realise?'),
      lesson: t('"Dompet Aman" itu tidak ada, dan layanan asli tidak pernah memintamu memindahkan uang atau menyebut PIN. Dia tidak memaksa, tapi tiap langkah kecil membuat langkah berikutnya lebih mudah. Kalau ini terjadi sungguhan, telepon layanannya saat itu juga, lalu lapor ke Kontak OJK 157.', 'There is no "Safe Wallet", and a real service never asks you to move money or share your PIN. They never forced you, but each small step made the next one easier. If this happens for real, call the service right away, then report it to OJK on 157.') },
  },
};
