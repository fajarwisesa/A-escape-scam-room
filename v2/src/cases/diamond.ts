import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
const g = (from: string, id: string, en: string, notes?: string[]): Msg => ({ ...m(from, id, en, notes), in: 'grup' });
const URL = 'arenasenja.com-hadiah.site';
/** Kalimat yang sama dipakai lagi waktu akun Dira atau Nando diambil. Itu cara pemain tahu siapa yang menulisnya. */
const umpan = (from: string, notes?: string[]): Msg => g(from, 'halo kak, aku udah dapet 1000 diamond gratis!! klaim disini ya kak', 'hello friend, i already got 1000 free diamonds!! claim here friend', notes);

const PRE = ['klaim', 'bujuk', 'web', 'balik'], POST = ['admin', 'desak', 'undur'];
const buka: Choice = { id: 'buka', at: 'buka:klaim', text: t('Buka tautan', 'Open link'), go: { node: 'web' } };
const ikut = (id: string, en: string, why: Txt): Choice => ({ id: 'ikut', text: t(id, en), go: { node: 'web' }, slip: why });
const bayar = (id: string, en: string, why: Txt): Choice => ({ id: 'bayar', text: t(id, en), go: { end: 'rugi' }, fx: { saldo: -50000 }, slip: why });
const rebut = (id: string, en: string): Choice => ({ id: 'ganti', text: t(id, en), go: { end: 'rebut' }, check: 'resmi' });
const amankan: Choice = { id: 'amankan', at: 'app:arena', text: t('Ganti password', 'Change password'), ask: t('Ganti password? Semua HP lain akan dikeluarkan dari akunmu.', 'Change your password? Every other phone will be signed out.'), go: { end: 'rebut' }, check: 'resmi' };
const lepas = { go: { end: 'separuh' } } as const;
const bimoAsli = [
  m('bimo', 'hah? gue ga ngirim apa2 dir', 'huh? i didnt send anything dir'),
  m('bimo', 'akun gue barusan ke-logout sendiri, ga bisa masuk lagi. itu bukan gue', 'my account just logged itself out and i cant get back in. that wasnt me')];

export const diamond: CaseDef = {
  id: 'diamond', saldo: 1250000, chapter: 1, size: 'pendek', truth: 'penipuan', real: t('event beneran', 'a real event'), title: t('Diamond Gratis', 'Free Diamonds'), start: 'mabar',
  people: {
    grup: { name: t('Skuad Mabar', 'Ranked Squad'), handle: '', saved: true, group: true },
    bimo: { name: t('Bimo', 'Bimo'), handle: '', saved: true },
    nando: { name: t('Nando', 'Nando'), handle: '', saved: true },
    dira: { name: t('Dira (akunmu)', 'Dira (your account)'), handle: '', saved: true },
    arena: { name: t('ARENA SENJA', 'ARENA SENJA'), handle: '', saved: true, logo: 'senja' },
    situs: { name: t('Arena Senja', 'Arena Senja'), handle: URL, saved: true, logo: 'senja' },
    admin: { name: t('Admin Hadiah Senja', 'Senja Rewards Admin'), handle: '+62 831-555-07', saved: false, logo: 'senja' },
  },
  notes: {
    gaya: { proves: true, text: t('Bimo mendadak manggil aku "kak"', 'Bimo suddenly called me "friend"') },
    password: { proves: true, text: t('Halaman hadiahnya minta password akunku', 'The prize page wanted my account password') },
    bimobukan: { proves: true, text: t('Bimo bilang bukan dia yang ngirim', 'Bimo said he never sent it') },
    event: { proves: true, text: t('Di app gamenya nggak ada event itu', 'The game app has no such event') },
    alamat: { proves: true, trail: 'situs', text: t('Alamat situsnya bukan punya Arena Senja', 'The web address does not belong to Arena Senja') },
    bayar: { proves: true, text: t('Katanya gratis, tapi minta biaya admin', 'It was free, but they wanted an admin fee') },
    rekening: { proves: true, trail: 'rekening', text: t('Uangnya diminta ke rekening pribadi, Yoga P.', 'The money was meant for a personal account, Yoga P.') },
    hindar: { proves: true, text: t('Ditanya baik-baik, dia malah nyuruh buruan', 'I asked a simple question and got told to hurry') },
    hplain: { proves: true, text: t('Habis kuisi password, ada HP lain yang masuk ke akunku', 'Right after I typed my password, another phone was in my account') },
    gertak: { proves: true, text: t('Katanya hangus, ternyata masih ditungguin', 'They said it would expire, then they just kept waiting') },
    akunbaru: { proves: true, text: t('Akun adminnya baru dibuat kemarin', 'The admin account was made yesterday') },
    akunbimo: { proves: false, text: t('Yang ngirim akunnya Bimo', 'It came from Bimo’s account'), why: t('Akun teman bisa dipakai temannya sendiri, bisa juga dibajak orang. Dari nama akunnya saja belum ketahuan.', 'A friend’s account can be used by your friend, or by someone who stole it. The name alone does not tell you.') },
    ramai: { proves: false, text: t('Nando juga mau ikutan', 'Nando wanted to join in too'), why: t('Banyak yang ikut tidak membuktikan apa-apa, entah itu asli atau palsu.', 'People joining in proves nothing, whether it is real or fake.') },
    logo: { proves: false, text: t('Halamannya mirip banget sama gamenya', 'The page looked just like the game'), why: t('Tampilan situs gampang ditiru. Yang susah ditiru cuma alamatnya.', 'How a site looks is easy to copy. Only its address is hard to fake.') },
  },
  probes: [
    { id: 'tautan', where: 'tautan', target: 'klaim', check: 'sendiri', notes: ['alamat'], shows: [
      m('bimo', 'Pemilik alamat ini: com-hadiah.site', 'Who owns this address: com-hadiah.site')] },
    { id: 'app', where: 'app', target: 'arena', check: 'resmi', from: PRE, notes: ['event'], shows: [
      m('arena', 'Turnamen Senja malam ini, mulai jam 20.00.', 'Senja Tournament tonight, starting at 20:00.'),
      m('arena', 'Hadiah event selalu masuk ke Kotak Hadiah di app ini.', 'Event prizes always arrive in the Prize Box in this app.')] },
    { id: 'telbimo', where: 'kontak', target: 'bimo', check: 'resmi', from: PRE, notes: ['bimobukan'], shows: bimoAsli },
    { id: 'telbimo2', where: 'kontak', target: 'bimo', check: 'resmi', from: POST, notes: ['bimobukan'], shows: [
      ...bimoAsli, m('bimo', 'lo isi password disitu? buruan ganti lewat app nya!!', 'you typed your password in there? change it in the app, now!!')] },
    { id: 'app2', where: 'app', target: 'arena', check: 'resmi', from: POST, notes: ['hplain'], shows: [
      m('arena', 'Akunmu dibuka dari HP lain, barusan.', 'Your account was opened on another phone just now.')] },
    { id: 'profil', where: 'profil', target: 'admin', check: 'sendiri', from: POST, notes: ['akunbaru'], shows: [
      m('admin', 'Akun dibuat kemarin. Tidak ada di kontakmu.', 'Account created yesterday. Not in your contacts.')] },
  ],
  nodes: {
    mabar: { channel: 'chat', say: [
        g('bimo', 'dir ntar malem push rank ga', 'dir you up for ranked tonight'),
        g('nando', 'gas lah, jam 9 ya', 'yep, 9 oclock')],
      choices: [
        { id: 'gas', text: t('Gas! Jam sembilan ya', 'Yes! Nine it is'), go: { node: 'klaim' } },
        { id: 'makan', text: t('Bentar, gue makan dulu', 'Wait, eating first'), go: { node: 'klaim' } }] },
    klaim: { channel: 'chat', say: [
        g('bimo', 'sip gue siapin timnya', 'cool ill set up the team'),
        umpan('bimo', ['gaya', 'akunbimo']),
        { kind: 'tautan', link: 'klaim', from: 'bimo', in: 'grup', url: URL, text: t('Klaim 1000 Diamond', 'Claim 1000 Diamonds') },
        g('nando', 'lah seriusan? gue coba ah', 'wait for real? im trying it', ['ramai'])],
      choices: [
        ikut('Wih, gue ikutan klaim juga ah', 'Nice, I am claiming mine too', t('Kamu percaya karena yang bilang teman sendiri.', 'You trusted it because a friend said so.')),
        { id: 'udah', text: t('Emang udah masuk diamondnya?', 'Did the diamonds really come?'), go: { node: 'bujuk' } },
        { id: 'kak', text: t('Kok lo manggil gue "kak", Bim?', 'Since when am I "friend", Bim?'), go: { node: 'bujuk' } }, buka] },
    bujuk: { channel: 'chat', say: [
        g('bimo', 'udah masuk kak, liat aja sendiri', 'its in my account friend, see for yourself'),
        g('bimo', 'buruan kak tinggal 17 orang lagi', 'hurry friend only 17 spots left', ['hindar']),
        g('nando', 'gue klik nih ya', 'im clicking it ok')],
      choices: [
        ikut('Bareng deh, gue juga mau klaim', 'Together then, me too', t('Nando mau ikut, dan kamu takut kebagian sisanya.', 'Nando was going for it, and you were afraid of missing out.')),
        { id: 'jangan', text: t('Jangan diklik, itu bukan Bimo', 'Do not. That is not Bimo'), go: { end: 'aman' } },
        { id: 'skip', text: t('Terserah, gue nggak ikutan', 'Up to you, I am out'), go: { end: 'diam' } }, buka] },
    web: { channel: 'web', say: [
        { ...m('situs', '1.000 diamond untukmu', '1,000 diamonds for you', ['logo'], 'judul'), url: URL },
        m('situs', 'Masuk dengan akun Arena Senja untuk mengambil hadiah.', 'Sign in with your Arena Senja account to collect.', ['password']),
        { kind: 'kolom', from: 'situs', text: t('ID pemain', 'Player ID'), full: t('dira.k34', 'dira.k34') },
        { kind: 'kolom', from: 'situs', text: t('Password', 'Password'), full: t('••••••••', '••••••••') }],
      choices: [
        { id: 'masuk', text: t('Masuk dan klaim', 'Sign in and claim'), go: { node: 'admin' }, slip: t('Halamannya sama persis dengan yang biasa kamu lihat, jadi kamu mengisi password tanpa melihat alamatnya.', 'The page looked exactly like the one you know, so you gave your password without reading the address.') },
        { id: 'tutup', text: t('Tutup halaman', 'Close this page'), go: { node: 'balik' } }] },
    balik: { channel: 'chat', say: [
        g('nando', 'gimana dir, dapet?', 'so dir, did you get it?'),
        g('bimo', 'ayo kak masih bisa', 'come on friend you still can')],
      choices: [
        { id: 'jangan', text: t('Jangan diisi, dia minta password', 'Do not. It wants your password'), go: { end: 'aman' } },
        { id: 'skip', text: t('Nggak tau, udah gue tutup', 'No idea, I closed it'), go: { end: 'diam' } }] },
    admin: { channel: 'chat', block: lepas, say: [
        m('arena', 'Akunmu baru saja dibuka dari HP lain. Bukan kamu? Ganti password lewat app.', 'Your account was just opened on another phone. Not you? Change your password in the app.', undefined, 'notif'),
        m('admin', 'Selamat kak! 1000 diamond siap dikirim', 'Congrats friend! 1000 diamonds ready to send'),
        m('admin', 'Tinggal biaya admin 50rb ya kak, nanti dibalikin bareng diamondnya', 'Just the 50k admin fee friend, refunded with your diamonds', ['bayar']),
        m('admin', 'Bank Arunika 7710-204 a.n. Yoga P.', 'Bank Arunika 7710-204, Yoga P.', ['rekening'])],
      choices: [
        bayar('Oke, aku transfer sekarang', 'Okay, sending it now', t('Lima puluh ribu terasa kecil dibanding hadiahnya.', 'Fifty thousand felt small next to the prize.')),
        { id: 'gratis', text: t('Lho, katanya kan gratis?', 'Wait, it was free, no?'), go: { node: 'desak' } }, amankan] },
    desak: { channel: 'chat', block: lepas, pressure: { sec: 45, go: { node: 'undur' } }, say: [
        m('admin', 'Diamondnya gratis kak, ini cuma verifikasi', 'The diamonds are free friend, this is only verification'),
        m('admin', '1 menit lagi hangus ya, yang antre banyak', 'Expires in 1 minute, lots of people waiting')],
      choices: [
        bayar('Jangan hangus, aku transfer ya', 'Do not let it, I am sending', t('Takut hadiahnya hangus membuatmu lupa kenapa tadi curiga.', 'Fear of losing the prize made you forget why you were suspicious.')),
        rebut('Hangus aja. Aku ganti password', 'Let it. Changing my password'), amankan] },
    undur: { channel: 'chat', block: lepas, say: [
        m('admin', 'Kak? Masih aku tahan nih diamondnya', 'Friend? Still holding your diamonds here', ['gertak']),
        m('admin', 'Khusus kakak, biayanya 50rb aja', 'Special for you, only 50k')],
      choices: [
        bayar('Makasih ya, aku transfer nih', 'Thank you, sending it now', t('Dia menunggu, dan itu terasa seperti kebaikan.', 'They waited for you, and that felt like kindness.')),
        rebut('Nggak jadi. Aku ganti password', 'No. Changing my password'), amankan] },
  },
  endings: {
    aman: { result: 'aman', title: t('Satu skuad nggak jadi kena', 'The whole squad stayed safe'),
      after: [g('nando', 'untung blm gue klik. makasih dir', 'good thing i didnt click. thanks dir'), m('bimo', 'dir akun gue dibajak. yg di grup tadi bukan gue', 'dir my account got stolen. that wasnt me in the group')],
      ask: t('bimo cerita akunnya dibajak. kok kamu ga ikutan klaim??', 'bimo told me his account got stolen. how come you didnt claim??'),
      lesson: t('Akunnya memang punya Bimo, tapi yang mengetik bukan Bimo. Hadiah asli muncul di app gamenya, bukan di tautan. Kamu juga memperingatkan yang lain, dan itu menghentikan penyebarannya.', 'The account was Bimo’s, but the person typing was not. Real prizes show up in the game app, not in a link. You also warned the others, and that stopped it from spreading.') },
    diam: { result: 'aman', points: 40, title: t('Kamu selamat, Nando nggak', 'You were fine, Nando was not'),
      after: [umpan('nando')],
      ask: t('nando kena juga tuh. kok kamu bisa ga ikutan?', 'they got nando too. how come you didnt fall for it?'),
      lesson: t('Kamu tidak ikut, dan akunmu aman. Tapi Nando tidak tahu apa yang kamu curigai, jadi dia tetap mengisi password. Satu kalimat di grup bisa menghentikannya.', 'You stayed out of it, and your account is safe. But Nando did not know what bothered you, so he typed his password. One sentence in the group could have stopped him.') },
    rebut: { result: 'nyaris', title: t('Akunmu sempat dipegang orang', 'Someone was in your account'),
      after: [m('arena', 'Password diganti. Semua HP lain sudah dikeluarkan.', 'Password changed. All other phones have been signed out.', undefined, 'notif'), m('admin', 'Kak? Kok passwordnya diganti?', 'Friend? Why did you change the password?')],
      ask: t('nyaris banget dirr. apa yg bikin kamu sadar?', 'that was so close. what gave it away?'),
      lesson: t('Begitu passwordnya kamu isi, akunmu sudah bisa dibuka orang lain. Kamu menggantinya lewat app asli sebelum dia mengunci kamu di luar. Kalau password itu dipakai di tempat lain, ganti juga di sana.', 'The moment you typed your password, someone else could open your account. You changed it in the real app before they locked you out. If you use that password anywhere else, change it there too.') },
    separuh: { result: 'nyaris', points: 15, title: t('Adminnya diblokir, akunmu tetap diambil', 'Admin blocked, account still taken'),
      after: [m('arena', 'Password akunmu baru saja diganti dari HP lain.', 'Your password was just changed on another phone.', undefined, 'notif'), umpan('dira')],
      ask: t('dirr akunmu nyebar2in tautan. kapan kamu sadar ada yg aneh?', 'your account is sending links to everyone. when did you notice something was off?'),
      lesson: t('Uangmu selamat, tapi passwordnya sudah di tangan mereka. Memblokir adminnya tidak mengambilnya kembali. Ganti password dulu lewat app asli, baru blokir.', 'Your money is safe, but they already had your password. Blocking the admin does not take it back. Change the password in the real app first, then block.') },
    rugi: { result: 'rugi', title: t('Sekarang akunmu yang menyebarkannya', 'Now your account is spreading it'),
      after: [m('arena', 'Password akunmu baru saja diganti dari HP lain.', 'Your password was just changed on another phone.', undefined, 'notif'), m('admin', 'Admin Hadiah Senja memblokir kamu.', 'Senja Rewards Admin has blocked you.', undefined, 'notif'), umpan('dira')],
      ask: t('ya ampun dirr.. kapan kamu sadar itu tipu? gara2 apa?', 'oh no dira.. when did you realise it was a scam? what gave it away?'),
      lesson: t('Lima puluh ribu itu bonus buat mereka. Yang dicari akunmu, supaya bisa menipu temanmu dengan kalimat yang sama. Kalau ini terjadi sungguhan, pulihkan akun lewat app resminya dan kabari semua orang di grup.', 'The fifty thousand was a bonus for them. They wanted your account, to trick your friends with the same words. If this happens for real, recover the account in the official app and warn everyone in the group.') },
  },
};
