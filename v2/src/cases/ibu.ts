import type { CaseDef, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
const tuduh = t('Pesannya persis pola "mama minta pulsa", jadi kamu yakin itu penipu. Nomor lama Ibu ada di kontakmu, dan ia bisa menjawabnya dalam semenit.', 'It read exactly like the "mum needs credit" trick, so you were sure it was a scam. Mum’s old number is in your contacts, and she could have settled it in a minute.');
const salah = { go: { end: 'salah' }, slip: tuduh } as const;

/** Selingan: pola penipuan yang paling terkenal, dan kali ini memang Ibu. */
export const ibu: CaseDef = {
  id: 'ibu', saldo: 1250000, clock: 16 * 60 + 24, chapter: 3, size: 'selingan', truth: 'sah', after: 'ai', title: t('Ibu Ganti Nomor', 'Mum’s New Number'), start: 'baru',
  people: {
    baru: { name: t('+62 838-555-12', '+62 838-555-12'), handle: '', saved: false },
    ibu: { name: t('Ibu', 'Mum'), handle: '', saved: true },
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    sms: { name: t('BANK ARUNIKA (SMS)', 'BANK ARUNIKA (SMS)'), handle: 'BANK ARUNIKA', saved: true, logo: 'arunika' },
  },
  notes: {
    lama: { proves: true, text: t('Ibu sendiri yang bilang nomornya baru, lewat nomor lama', 'Mum told me about the new number herself, on her old one') },
    isi: { proves: true, text: t('Dia tahu isi paketnya, dan aku nggak nyebut duluan', 'They knew what was in the parcel, and I had not said it first') },
    akunbaru: { proves: false, text: t('Akunnya baru dibuat hari ini', 'The account was made today'), why: t('Nomor baru pasti akunnya juga baru, siapa pun pemiliknya.', 'A new number always has a new account, whoever owns it.') },
  },
  probes: [
    { id: 'telibu', where: 'kontak', target: 'ibu', check: 'resmi', notes: ['lama'], shows: [
      m('ibu', 'Halo, Nak. Iya, itu nomor baru Ibu. Paketnya lebih murah, kata mas konternya.', 'Hello dear. Yes, that is my new number. The man at the shop said the plan is cheaper.'),
      m('ibu', 'Yang ini masih bisa ditelepon sampai akhir bulan. Pintar kamu, telepon dulu.', 'You can still call this one until the end of the month. Clever of you to ring first.')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'sendiri', notes: [], shows: [
      m('rani', 'hmm itu mama minta pulsa bgt sih. tapi bisa aja beneran', 'hmm thats the classic mom needs credit scam. could be real tho'),
      m('rani', 'telp nomor lama ibumu dulu deh, jgn langsung blokir', 'call your moms old number first, dont just block it')] },
    { id: 'profil', where: 'profil', check: 'sendiri', notes: ['akunbaru'], shows: [
      m('baru', 'Akun dibuat hari ini. Tidak ada di kontakmu.', 'Account created today. Not in your contacts.')] },
  ],
  nodes: {
    baru: { channel: 'chat', block: salah, say: [
        m('baru', 'Nak, ini Ibu. Nomor Ibu ganti, disimpan ya.', 'Dear, this is Mum. I have a new number, please save it.'),
        m('baru', 'Ibu masih di pasar, numpang wifi kios. Tolong isikan pulsa Rp50.000 ke nomor ini, buat pesan ojek.', 'I am still at the market, using a stall’s wifi. Please put Rp50,000 of credit on this number so I can book a ride.')],
      choices: [
        { id: 'isi', text: t('Oke, Bu. Aku isi pulsanya sekarang', 'Okay, Mum. Topping it up now'), go: { when: 'lama', then: { end: 'cek' }, else: { end: 'percaya' } }, fx: { saldo: -50000 } },
        { id: 'uji', text: t('Kalau ini Ibu, paket kemarin isinya apa?', 'If you are Mum, what was in the parcel?'), go: { node: 'uji' }, check: 'sendiri' },
        { id: 'tuduh', text: t('Modus lama ini. Nomornya aku blokir', 'I know this trick. I am blocking you'), ...salah }] },
    uji: { channel: 'chat', block: salah, say: [
        m('baru', 'Rendang sama kaus kaki. Ibu sendiri kok dites.', 'Rendang and socks. Testing your own mother, honestly.', ['isi']),
        m('baru', 'Tapi bagus, sekarang memang banyak yang ngaku-ngaku. Kalau masih ragu, telepon nomor lama Ibu.', 'Good, though. There are a lot of impostors these days. If you are still not sure, call my old number.')],
      choices: [
        { id: 'isi', text: t('Hehe, maaf Bu. Aku isi sekarang, ya', 'Haha, sorry Mum. Topping it up now'), go: { end: 'cek' }, fx: { saldo: -50000 } },
        { id: 'tuduh', text: t('Bisa aja kamu nebak. Aku blokir, ya', 'You could have guessed. Blocking you'), ...salah }] },
  },
  endings: {
    cek: { result: 'aman', title: t('Ibu sampai rumah', 'Mum got home'),
      after: [m('sms', 'Pulsa Rp50.000 untuk 0838-555-12 berhasil.', 'Rp50,000 of credit sent to 0838-555-12.', undefined, 'notif'), m('baru', 'Sudah masuk, Nak. Ibu sudah di ojek. Makasih, ya.', 'It arrived, dear. I am on my way home. Thank you.')],
      lesson: t('Nomor baru yang minta pulsa memang sering penipu, dan kadang memang Ibu. Firasat tidak bisa membedakannya, menelepon nomor yang sudah kamu simpan bisa. Kalau tidak bisa ditelepon, tanyakan sesuatu yang cuma diketahui kalian berdua.', 'A new number asking for credit is often a scam, and sometimes it really is Mum. A hunch will not tell you which, but calling the number you already saved will. If you cannot get through, ask something only the two of you know.') },
    percaya: { result: 'aman', points: 25, title: t('Untung itu memang Ibu', 'Luckily, it really was Mum'),
      after: [m('sms', 'Pulsa Rp50.000 untuk 0838-555-12 berhasil.', 'Rp50,000 of credit sent to 0838-555-12.', undefined, 'notif'), m('baru', 'Sudah masuk, makasih. Tapi lain kali telepon Ibu dulu, Nak. Kalau tadi bukan Ibu, gimana?', 'It arrived, thank you. But ring me first next time, dear. What if it had not been me?')],
      lesson: t('Kali ini memang Ibu, tapi kamu tidak tahu itu waktu mengirimnya. Pesan yang sama persis juga dipakai penipu. Telepon nomor lamanya dulu, cuma butuh semenit.', 'This time it was Mum, but you did not know that when you sent it. Scammers use the very same message. It only takes a minute to call the old number first.') },
    salah: { result: 'salahTuduh', title: t('Ibu jalan kaki dari pasar', 'Mum walked home from the market'),
      after: [m('ibu', 'Malamnya, 19.30', 'That evening, 19:30', undefined, 'judul'), m('ibu', 'Nak, kok pesan Ibu nggak dibalas? Ibu tunggu sejam di pasar.', 'Dear, why did you not answer? I waited at the market for an hour.'), m('ibu', 'Akhirnya jalan kaki. Belanjaannya berat.', 'I walked in the end. The bags were heavy.')],
      lesson: t('Polanya memang mirip penipuan, jadi curiga itu wajar. Tapi curiga baru berguna kalau dilanjutkan dengan mengecek. Nomor lama Ibu ada di kontakmu, dan satu telepon menjawab semuanya.', 'It did look like a scam, so being suspicious was fair. But suspicion only helps when you follow it with a check. Mum’s old number is in your contacts, and one call would have settled it.') },
  },
};
