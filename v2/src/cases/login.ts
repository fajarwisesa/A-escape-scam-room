import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
const URL = 'dompetrona.id/aktivitas';

const PRE = ['surat', 'tanya', 'yakin', 'web', 'balik'];
const buang = t('Email ini mirip dengan yang palsu kemarin, jadi kamu menghapusnya tanpa mengecek. Peringatannya ikut terbuang.', 'This email looked like yesterday’s fake, so you deleted it without checking. The warning went with it.');
const hapusEmail = { go: { node: 'susul' }, slip: buang, fx: { saldo: -250000 } } as const;
const hapus = (id: string, en: string, why: Txt = buang): Choice => ({ id: 'hapus', text: t(id, en), go: { node: 'susul' }, slip: why, fx: { saldo: -250000, hapus: true } });
const keluarkan = (end: string): Choice => ({ id: 'keluarkan', at: 'app:rona', text: t('Keluarkan HP di Medan', 'Sign out the Medan phone'), ask: t('Keluarkan HP di Medan dari akunmu? Setelah itu kamu diminta membuat PIN baru.', 'Sign the Medan phone out of your account? You will then be asked for a new PIN.'), go: { end }, check: 'resmi', notes: ['app'] });
const buka: Choice = { id: 'buka', at: 'buka:aktivitas', text: t('Buka tautan', 'Open link'), go: { node: 'web' } };
const medan = m('rona', 'HP lain masuk dari Medan, hari ini 19.40.', 'Another phone signed in from Medan, today at 19:40.');

/** Pesan sah yang sengaja dibuat mirip kasus verifikasi. Bimo mendorong ke arah sebaliknya: hapus semuanya. */
export const login: CaseDef = {
  id: 'login', saldo: 620000, purse: 'rona', chapter: 2, size: 'pendek', truth: 'sah', after: 'verifikasi', real: t('email palsu', 'a fake email'), title: t('Peringatan Login', 'The Login Alert'), start: 'surat',
  people: {
    bimo: { name: t('Bimo', 'Bimo'), handle: '', saved: true },
    surat: { name: t('Dompet Rona', 'Dompet Rona'), handle: 'akun@dompetrona.id', saved: false, logo: 'rona' },
    situs: { name: t('Dompet Rona', 'Dompet Rona'), handle: URL, saved: true, logo: 'rona' },
    rona: { name: t('Dompet Rona 24 Jam', 'Dompet Rona 24h'), handle: '', saved: true, logo: 'rona' },
    sms: { name: t('DOMPET RONA (SMS)', 'DOMPET RONA (SMS)'), handle: 'DOMPET RONA', saved: true, logo: 'rona' },
  },
  notes: {
    app: { proves: true, text: t('Di app Dompet Rona, HP asing itu memang ada', 'The Dompet Rona app really shows that strange phone') },
    pusat: { proves: true, trail: 'data', text: t('Kata Dompet Rona, orang itu masuk pakai nomor HP dan passwordku', 'Dompet Rona says they signed in with my number and my password') },
    uang: { proves: true, text: t('Uangku beneran berkurang', 'My money really did go down') },
    alamat: { proves: true, text: t('Tombolnya ke dompetrona.id, sama kayak alamat di app-nya', 'The button goes to dompetrona.id, the address shown in the app') },
    halaman: { proves: true, text: t('Sampai di halamannya pun, nggak ada yang minta password atau kode', 'Even the page itself never asked for a password or a code') },
    emaildiam: { proves: false, text: t('Emailnya nggak minta password atau kode', 'The email never asked for a password or a code'), why: t('Bisa jadi halaman di balik tombolnya yang minta. Lihat dulu ke mana tombolnya.', 'The page behind the button might still ask. Look at where the button leads first.') },
    pengirim: { proves: false, text: t('Alamat pengirimnya bener', 'The sender’s address was right'), why: t('Alamat yang salah membuktikan emailnya palsu. Alamat yang benar belum cukup, karena nama pengirim masih bisa ditiru.', 'A wrong address proves an email is fake. A right one is not enough, because sender names can still be copied.') },
    sapaan: { proves: false, text: t('Emailnya manggil aku Dira, bukan "Pemain"', 'The email called me Dira, not "Player"'), why: t('Namamu bisa bocor. Hendra dan kurir palsu kemarin juga tahu.', 'Your name can leak. Hendra and the fake courier knew it too.') },
    logo: { proves: false, text: t('Logonya bener', 'The logo was right'), why: t('Logo di email palsu kemarin juga benar.', 'The logo in yesterday’s fake email was right too.') },
  },
  probes: [
    { id: 'pengirim', where: 'pengirim', target: 'surat', check: 'sendiri', notes: ['pengirim'], shows: [
      m('surat', 'Pemilik alamat ini: dompetrona.id', 'Who owns this address: dompetrona.id')] },
    { id: 'tautan', where: 'tautan', target: 'aktivitas', check: 'sendiri', notes: ['alamat'], shows: [
      m('surat', 'Pemilik alamat ini: dompetrona.id', 'Who owns this address: dompetrona.id'),
      m('surat', 'Alamat yang sama tertulis di app Dompet Rona.', 'The Dompet Rona app shows the same address.')] },
    { id: 'app', where: 'app', target: 'rona', check: 'resmi', from: PRE, notes: ['app'], shows: [medan] },
    { id: 'app2', where: 'app', target: 'rona', check: 'resmi', from: ['susul'], notes: ['app', 'uang'], shows: [
      m('rona', 'Rp250.000 terkirim ke YOGA P., barusan.', 'Rp250,000 sent to YOGA P. just now.'), medan] },
    { id: 'telrona', where: 'kontak', target: 'rona', check: 'resmi', from: PRE, notes: ['pusat'], shows: [
      m('rona', 'Dompet Rona, dengan Wulan. Ada yang bisa dibantu?', 'Dompet Rona, this is Wulan. How can I help?'),
      m('rona', 'Betul, Kak, emailnya dari kami. Yang di Medan itu masuk pakai nomor HP dan password Kakak.', 'Yes, that email is ours. The person in Medan signed in with your number and your password.'),
      m('rona', 'Password itu dipakai di tempat lain juga? Mungkin bocornya dari sana. Keluarkan dulu HP-nya lewat app, ya.', 'Do you use that password anywhere else? It may have leaked from there. Please sign that phone out in the app first.')] },
  ],
  nodes: {
    surat: { channel: 'chat', block: hapusEmail, say: [
        { kind: 'email', from: 'surat', link: 'aktivitas', url: URL, notes: ['emaildiam', 'sapaan', 'logo'],
          text: t('HP lain baru saja masuk ke akunmu', 'Another phone just signed in to your account'), button: t('Lihat aktivitas', 'See activity'),
          full: t('Halo, Dira.\nAkun Dompet Rona kamu dibuka dari HP lain di Medan, hari ini pukul 19.40.\nKalau itu kamu, abaikan email ini. Kalau bukan, segera keluarkan HP itu sebelum saldomu dipakai.\nTim Keamanan Dompet Rona',
            'Hello, Dira.\nYour Dompet Rona account was opened on another phone in Medan, today at 19:40.\nIf that was you, ignore this email. If not, sign that phone out right away, before your balance is used.\nDompet Rona Security Team') },
        m('bimo', 'dir, mulai hari ini semua email gue hapus', 'dir, from today im deleting every email'),
        m('bimo', 'kapok gue. lo juga hapus aja kalo ada yg masuk', 'never again. you should bin yours too if any show up')],
      choices: [
        hapus('Pas banget, ini ada. Gue hapus ya', 'Funny, one just came. Deleting it'),
        { id: 'satu', text: t('Gue dapet dari Dompet Rona. Palsu?', 'I got one from Dompet Rona. Fake?'), go: { node: 'tanya' } },
        { id: 'semua', text: t('Semuanya? Kalau ada yang asli?', 'All of them? What if one is real?'), go: { node: 'tanya' } }, buka, keluarkan('aman')] },
    tanya: { channel: 'chat', block: hapusEmail, say: [
        m('bimo', 'kemaren punya gue juga ada logonya, rapi, ada tombolnya', 'mine had the logo too, neat, nice big button'),
        m('bimo', 'hapus aja udah, ntar nyesel kayak gue', 'just delete it or youll be sorry like me')],
      choices: [
        hapus('Bener juga. Gue hapus aja deh', 'Good point. I am deleting it'),
        { id: 'beda', text: t('Yang ini nggak minta password, Bim', 'This one never asks for a password'), go: { node: 'yakin' } },
        { id: 'tahu', needs: { note: ['app', 'pusat'] }, text: t('Udah gue cek, asli. HP-nya gue keluarin', 'Checked, it is real. Signing them out'), go: { end: 'aman' } }, buka, keluarkan('aman')] },
    yakin: { channel: 'chat', block: hapusEmail, say: [
        m('bimo', 'ya emang belom aja kali. ntar abis diklik baru minta', 'maybe it just hasnt yet. it asks after you click'),
        m('bimo', 'kalo asli mah mereka nelpon', 'if it was real theyd call you')],
      choices: [
        hapus('Iya ya, harusnya nelpon. Gue hapus', 'True, they would call. Deleting it', t('Penipu juga bisa menelepon, dan Hendra pernah. Cara mereka menghubungi tidak membuktikan apa-apa.', 'Scammers can call too, and Hendra did. How someone reaches you proves nothing.')),
        { id: 'cek', text: t('Gue liat langsung di app-nya aja', 'I will look in the app myself'), go: { end: 'aman' }, check: 'resmi', notes: ['app'] },
        { id: 'klik', text: t('Kayaknya asli. Gue klik tombolnya', 'Looks real. I am tapping the button'), go: { node: 'web' }, slip: t('Kamu menekan tombolnya tanpa melihat alamatnya. Kali ini asli, tapi email palsu kemarin juga terlihat begini.', 'You tapped the button without looking at the address. This time it was real, but yesterday’s fake looked just like it.') }, buka, keluarkan('aman')] },
    web: { channel: 'web', say: [
        { ...m('situs', 'Keluarkan HP ini?', 'Sign this phone out?', undefined, 'judul'), url: URL },
        m('situs', 'Medan, masuk hari ini pukul 19.40.', 'Medan, signed in today at 19:40.'),
        m('situs', 'Kami tidak meminta password atau kode di halaman ini.', 'We do not ask for a password or a code on this page.', ['halaman'])],
      choices: [
        { id: 'keluarkan', text: t('Keluarkan', 'Sign out'), go: { when: 'alamat', then: { end: 'aman' }, else: { when: 'app', then: { end: 'aman' }, else: { when: 'pusat', then: { end: 'aman' }, else: { end: 'untung' } } } } },
        { id: 'tutup', text: t('Tutup halaman', 'Close page'), go: { node: 'balik' } }] },
    balik: { channel: 'chat', block: hapusEmail, say: [
        m('bimo', 'lo buka ya?? gue bilang juga apa, hapus', 'you opened it?? i told you to delete it'),
        m('bimo', 'punya gue kemaren juga halamannya rapi', 'the page i got yesterday looked fine too')],
      choices: [
        hapus('Udah kututup. Emailnya gue hapus', 'I closed it. Deleting the email now'),
        { id: 'cek', text: t('Gue liat langsung di app-nya aja', 'I will look in the app myself'), go: { end: 'aman' }, check: 'resmi', notes: ['app'] }, keluarkan('aman')] },
    susul: { channel: 'chat', say: [
        m('sms', 'Rp250.000 terkirim ke YOGA P. Saldo Rp370.000. Bukan kamu? Buka app Dompet Rona.', 'Rp250,000 sent to YOGA P. Balance Rp370,000. Not you? Open the Dompet Rona app.', ['uang'], 'notif'),
        m('bimo', 'udah dihapus kan? mantap', 'deleted it? nice'),
        m('bimo', 'sms juga sekarang banyak yg palsu btw', 'lots of fake sms these days too btw')],
      choices: [
        { id: 'hapus', text: t('Iya, ini SMS-nya juga gue hapus', 'Yeah, deleting this SMS as well'), go: { end: 'salah' }, fx: { saldo: -370000 }, slip: t('Dua peringatan, dan dua-duanya menyebut hal yang bisa kamu cek sendiri: saldomu.', 'Two warnings, and both named something you could check yourself: your balance.') },
        { id: 'saldo', text: t('Bentar. Gue liat saldo gue dulu', 'Wait. Let me check my balance'), go: { end: 'telat' }, check: 'resmi', notes: ['app'] }, keluarkan('telat'),
        { id: 'lapor', at: 'kontak:rona', text: t('Telepon Dompet Rona', 'Call Dompet Rona'), go: { end: 'telat' }, check: 'resmi', notes: ['pusat'] }] },
  },
  endings: {
    aman: { result: 'aman', title: t('HP asingnya keluar, uangnya utuh', 'Stranger out, money safe'),
      after: [m('sms', 'HP di Medan sudah dikeluarkan. PIN baru aktif.', 'The Medan phone has been signed out. Your new PIN is active.', undefined, 'notif'), m('bimo', 'lah asli? untung lo cek dulu', 'wait it was real? good thing you checked')],
      ask: t('bimo bilang kamu dapet email kayak gitu juga. yakin yg ini asli? taunya dari mana?', 'bimo says you got one of those emails too. are you sure this one is real? how do you know?'),
      lesson: t('Email ini mirip sekali dengan yang palsu, jadi melihat emailnya saja tidak cukup. Yang memastikan adalah tempat yang tidak bisa diubah pengirimnya, seperti app Dompet Rona. Cara itu sama untuk pesan asli dan palsu.', 'This email looked almost the same as the fake one, so looking at it is not enough. What settles it is a place the sender cannot change, like the Dompet Rona app. That works the same way for real and fake messages.') },
    untung: { result: 'aman', points: 25, title: t('Asli, dan kamu beruntung', 'It was real, and you were lucky'),
      after: [m('sms', 'HP di Medan sudah dikeluarkan. PIN baru aktif.', 'The Medan phone has been signed out. Your new PIN is active.', undefined, 'notif'), m('bimo', 'lo klik?? kalo palsu gimana coba', 'you clicked it?? what if it was fake')],
      ask: t('bimo bilang kamu klik aja langsung. yakin itu asli? taunya dari mana?', 'bimo says you just clicked it. are you sure it was real? how do you know?'),
      lesson: t('Kali ini tombolnya memang ke Dompet Rona. Tapi kamu menekannya tanpa melihat alamatnya, dan kemarin tombol seperti itu mengarah ke penipu. Buka app-nya sendiri, jadi kamu tidak perlu menebak.', 'This time the button did lead to Dompet Rona. But you tapped it without looking at the address, and yesterday a button like that led to a scammer. Open the app yourself and you never have to guess.') },
    telat: { result: 'nyaris', title: t('Rp250.000 keburu keluar', 'Rp250,000 got out first'),
      after: [m('sms', 'HP di Medan sudah dikeluarkan. Sisa saldo Rp370.000 aman.', 'The Medan phone has been signed out. Your remaining Rp370,000 is safe.', undefined, 'notif'), m('bimo', 'sori dir. gue kira palsu semua', 'sorry dir. i thought they were all fake')],
      ask: t('jadi email yg kamu hapus itu asli?? taunya dari mana?', 'so the email you deleted was real?? how can you tell?'),
      lesson: t('Email itu kamu hapus sebelum dicek, dan orang itu punya waktu untuk mengirim uangmu. Emailnya hilang, tapi catatannya tetap ada di app. Kalau ragu, buka app-nya dulu, baru putuskan.', 'You deleted that email before checking it, which gave them time to send your money away. The email was gone, but the app still had the record. When in doubt, open the app first, then decide.') },
    salah: { result: 'salahTuduh', title: t('Peringatan aslinya kamu buang', 'You threw the real warning away'),
      after: [m('sms', 'Rp370.000 terkirim ke YOGA P. Saldo Rp0.', 'Rp370,000 sent to YOGA P. Balance Rp0.', undefined, 'notif'), m('sms', 'PIN akunmu baru saja diganti.', 'Your PIN was just changed.', undefined, 'notif')],
      ask: t('dirr itu emailnya beneran?? tandanya apa?', 'dira that email was real?? what were the signs?'),
      lesson: t('Penipu untung kalau kamu percaya semuanya, dan tetap untung kalau kamu membuang semuanya. Email dan SMS itu bisa dicek dalam semenit di app Dompet Rona. Rasa curiga itu tanda untuk mengecek dulu, baru menghapus.', 'Scammers win if you believe everything, and they still win if you throw everything away. The Dompet Rona app could have settled both messages in a minute. When something feels off, check first and delete after.') },
  },
};
