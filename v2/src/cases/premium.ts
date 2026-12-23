import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
const g = (from: string, id: string, en: string, notes?: string[]): Msg => ({ ...m(from, id, en, notes), in: 'grup' });
/** Depannya beda, pemiliknya sama dengan situs diamond dan email verifikasi palsu. */
const URL = 'premium-arenasenja.com-hadiah.site';

const PRE = ['bagi', 'syarat', 'ragu', 'web', 'pelindung', 'balik'], POST = ['jalan', 'cabut'];
const buka: Choice = { id: 'buka', at: 'buka:unduh', text: t('Buka tautan', 'Open link'), go: { node: 'web' } };
const ikut = (id: string, en: string, why: Txt): Choice => ({ id: 'ikut', text: t(id, en), go: { node: 'web' }, slip: why });
const tahu: Choice = { id: 'tahu', needs: { note: ['harga', 'alamat'] }, text: t('Itu bukan dari gamenya. Hapus, Nan', 'That is not from the game. Delete it'), go: { end: 'aman' } };
const selamat: Choice[] = [
  { id: 'beku', at: 'app:bank', text: t('Bekukan rekening', 'Freeze account'), ask: t('Bekukan rekening? Semua uang keluar akan ditolak.', 'Freeze your account? Every payment out will be declined.'), go: { end: 'sempat' }, check: 'resmi' },
  { id: 'lapor', at: 'kontak:bank', text: t('Telepon Bank Arunika', 'Call Bank Arunika'), go: { end: 'sempat' }, check: 'resmi' }];

/** Kebalikan kasus diamond: temannya asli dan jujur, yang berbahaya barangnya. Memastikan siapa pengirimnya tidak cukup. */
export const premium: CaseDef = {
  id: 'premium', saldo: 1250000, chapter: 2, size: 'pendek', truth: 'penipuan', after: 'verifikasi', real: t('app beneran', 'a real app'), title: t('Game Premium Gratis', 'The Free Premium Game'), start: 'bagi',
  people: {
    grup: { name: t('Skuad Mabar', 'Ranked Squad'), handle: '', saved: true, group: true },
    bimo: { name: t('Bimo', 'Bimo'), handle: '', saved: true },
    nando: { name: t('Nando', 'Nando'), handle: '', saved: true },
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    arena: { name: t('ARENA SENJA', 'ARENA SENJA'), handle: '', saved: true, logo: 'senja' },
    situs: { name: t('Arena Senja', 'Arena Senja'), handle: URL, saved: true, logo: 'senja' },
    sistem: { name: t('Pelindung HP', 'Phone Protection'), handle: '', saved: true },
    bank: { name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), handle: '', saved: true, logo: 'arunika' },
    sms: { name: t('BANK ARUNIKA (SMS)', 'BANK ARUNIKA (SMS)'), handle: 'BANK ARUNIKA', saved: true, logo: 'arunika' },
  },
  notes: {
    darihp: { proves: true, text: t('Transfernya dikirim dari HP-ku sendiri, padahal bukan aku', 'The transfer was sent from my own phone, and it was not me') },
    keluar: { proves: true, text: t('Habis kupasang, ada uangku yang keluar', 'Right after I installed it, money left my account') },
    gerak: { proves: true, text: t('HP yang dipasangi app itu mencet-mencet sendiri', 'Phones with that app started tapping by themselves') },
    harga: { proves: true, text: t('Di app gamenya, Premium cuma dijual di sana, Rp89.000', 'The game app says Premium is only sold there, for Rp89,000') },
    layar: { proves: true, text: t('App itu bisa baca layar dan mencet tombol tanpa aku', 'That app can read my screen and press buttons without me') },
    matikan: { proves: true, text: t('Aku disuruh matiin pelindung HP dulu', 'I was told to turn off my phone protection first') },
    alamat: { proves: true, trail: 'situs', text: t('Situs unduhannya punya com-hadiah.site lagi', 'The download page belongs to com-hadiah.site again') },
    nandoasli: { proves: false, text: t('Yang ngirim emang beneran Nando', 'It really was Nando who sent it'), why: t('Nando jujur, tapi dia cuma meneruskan. Orangnya sudah benar, file-nya yang belum dicek.', 'Nando was honest, but he was only passing it on. You had the right person and an unchecked file.') },
    jalan: { proves: false, text: t('Di HP Nando jalan dan aman-aman aja', 'It worked on Nando’s phone with no problems'), why: t('Aplikasi jahat sering benar-benar jalan, supaya tidak buru-buru dihapus.', 'Harmful apps often do work, so that nobody rushes to delete them.') },
    ramai: { proves: false, text: t('Katanya 12.480 orang udah masang', 'It said 12,480 people had installed it'), why: t('Angka di halaman itu ditulis oleh pembuatnya sendiri.', 'Whoever made that page wrote the number themselves.') },
  },
  probes: [
    { id: 'tautan', where: 'tautan', target: 'unduh', check: 'sendiri', notes: ['alamat'], shows: [
      m('nando', 'Pemilik alamat ini: com-hadiah.site', 'Who owns this address: com-hadiah.site'),
      m('nando', 'Isinya: aplikasi dari luar toko resmi', 'What it holds: an app from outside the official store')] },
    { id: 'app', where: 'app', target: 'arena', check: 'resmi', notes: ['harga'], shows: [
      m('arena', 'Status akunmu: biasa.', 'Your account: standard.'),
      m('arena', 'Premium Rp89.000 per bulan. Cuma dijual di app ini, dan tidak ada versi gratisnya.', 'Premium is Rp89,000 a month. It is only sold in this app, and there is no free version.')] },
    { id: 'telbimo', where: 'kontak', target: 'bimo', check: 'sendiri', from: PRE, notes: ['nandoasli'], shows: [
      m('bimo', 'gue barusan nelpon nando. emang dia yg ngirim, ga dibajak', 'i just called nando. he really did send it, his account is fine'),
      m('bimo', 'tapi dia juga dapet dari orang sih', 'but he got it from someone else too')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'sendiri', from: PRE, notes: [], shows: [
      m('rani', 'yg berbayar kok digratisin? liat aja di app gamenya, dijual berapa', 'why would they give away something they sell? look in the game app, see what it costs')] },
    { id: 'app2', where: 'app', target: 'bank', check: 'resmi', from: POST, notes: ['darihp'], shows: [
      m('bank', 'Transfer Rp500.000 ke YOGA P. Berhasil.', 'Transfer Rp500,000 to YOGA P. Successful.'),
      m('bank', 'Dikirim dari HP ini, barusan.', 'Sent from this phone, just now.')] },
  ],
  nodes: {
    bagi: { channel: 'chat', say: [
        g('nando', 'woyy ada arena senja premium GRATIS, skinnya kebuka semua', 'yooo free arena senja premium, every skin unlocked'),
        { kind: 'tautan', link: 'unduh', from: 'nando', in: 'grup', url: URL, text: t('Arena Senja Premium', 'Arena Senja Premium') },
        g('bimo', 'ini nando beneran kan? gue trauma', 'this is really nando right? im scarred'),
        g('nando', 'beneran gue wkwk, lo masih utang seblak ke gue. udah gue pake dari kemaren, aman', 'its me lol, you still owe me seblak. been using it since yesterday, its fine', ['nandoasli', 'jalan'])],
      choices: [
        ikut('Mau! Gue pasang sekarang juga', 'I want it! Installing it right now', t('Kali ini yang bilang memang Nando. Tapi teman yang jujur pun bisa membagikan file yang berbahaya.', 'This time it really was Nando. But an honest friend can still pass on a harmful file.')),
        { id: 'mana', text: t('Lo dapet itu dari mana, Nan?', 'Where did you get that, Nando?'), go: { node: 'syarat' } },
        { id: 'gratis', text: t('Kok gratis? Aslinya kan bayar', 'Why free? The real one costs'), go: { node: 'syarat' } }, buka] },
    syarat: { channel: 'chat', say: [
        g('nando', 'dari grup sebelah. katanya yg bikin mantan orang dalem', 'from another group. they say someone who used to work there made it'),
        g('nando', 'cuma pelindung hpnya matiin dulu, katanya suka salah deteksi', 'you just turn off your phone protection first, it gives false alarms apparently', ['matikan']),
        g('bimo', 'lo matiin nan??', 'you turned it OFF??')],
      choices: [
        ikut('Gampang. Gue matiin terus pasang', 'Easy. Turning it off and installing', t('Alasan "salah deteksi" terdengar wajar. Bisa jadi pelindung itu justru sedang benar.', '"False alarms" sounded reasonable. The protection may well have been right.')),
        { id: 'ragu', text: t('Kok harus dimatiin? Aneh, ah', 'Why turn it off? That is odd'), go: { node: 'ragu' } }, tahu, buka] },
    ragu: { channel: 'chat', say: [
        g('nando', 'yaelah takut amat. hp gue baik2 aja tuh', 'oh come on. my phone is perfectly fine', ['jalan']),
        g('bimo', 'gue ikut dira deh. dia pasang, gue pasang', 'ill do whatever dira does. if dir installs it so do i')],
      choices: [
        ikut('Ya udah deh, gue coba pasang ya', 'Fine, I will give it a try then', t('HP Nando belum kenapa-kenapa, dan itu terasa seperti bukti.', 'Nothing had happened to Nando’s phone yet, and that felt like proof.')),
        { id: 'lepas', text: t('Terserah kalian, gue nggak ikutan', 'Up to you two, I am staying out'), go: { end: 'diam' } }, tahu, buka] },
    web: { channel: 'web', say: [
        { ...m('situs', 'Arena Senja Premium', 'Arena Senja Premium', undefined, 'judul'), url: URL },
        m('situs', 'Semua skin terbuka. Tanpa iklan. Gratis selamanya.', 'Every skin unlocked. No ads. Free forever.'),
        m('situs', '12.480 orang sudah memasangnya.', '12,480 people have installed it.', ['ramai']),
        m('situs', 'Matikan pelindung HP sebelum memasang, supaya tidak salah deteksi.', 'Turn off your phone protection before installing, to avoid false alarms.', ['matikan'])],
      choices: [
        { id: 'unduh', text: t('Unduh sekarang', 'Download now'), go: { node: 'pelindung' }, slip: t('Halamannya menyuruh mematikan pelindung HP, dan kamu tetap mengunduhnya.', 'The page told you to turn off your protection, and you downloaded it anyway.') },
        { id: 'tutup', text: t('Tutup halaman', 'Close this page'), go: { node: 'balik' } }] },
    pelindung: { channel: 'app', say: [
        m('sistem', 'Pemasangan ditahan', 'Installation on hold', undefined, 'judul'),
        m('sistem', 'Aplikasi ini bukan dari toko aplikasi resmi.', 'This app is not from the official app store.'),
        m('sistem', 'Kalau dipasang, ia bisa membaca layar dan menekan tombol tanpa kamu.', 'If installed, it can read your screen and press buttons without you.', ['layar'])],
      choices: [
        { id: 'batal', text: t('Batalkan pemasangan', 'Cancel installation'), go: { node: 'balik' } },
        { id: 'matikan', text: t('Matikan pelindung', 'Turn off protection'), go: { node: 'jalan' }, fx: { saldo: -500000 }, slip: t('Kamu sudah diberi tahu pelindungnya akan protes. Jadi waktu ia benar-benar protes, kamu tidak membacanya.', 'You had been told the protection would complain. So when it did, you did not read what it said.') }] },
    balik: { channel: 'chat', say: [
        g('nando', 'gimana dir, udah kepasang?', 'so dir, is it on yet?'),
        g('bimo', 'gue nungguin lo nih', 'im waiting on you here')],
      choices: [
        { id: 'jangan', text: t('Jangan. Masa pelindungnya harus mati', 'Do not. It wants your protection off'), go: { end: 'aman' } },
        { id: 'skip', text: t('Nggak jadi, males gue nerusinnya', 'Never mind, could not be bothered'), go: { end: 'diam' } }] },
    jalan: { channel: 'chat', say: [
        m('sms', 'Rp500.000 terkirim ke YOGA P. Saldo Rp750.000. Bukan kamu? Hubungi Bank Arunika.', 'Rp500,000 sent to YOGA P. Balance Rp750,000. Not you? Contact Bank Arunika.', ['keluar'], 'notif'),
        g('nando', 'gimana, kebuka semua kan skinnya', 'so, all the skins unlocked right'),
        g('nando', 'tapi hp gue dari tadi mencet2 sendiri. lo juga?', 'my phone keeps tapping things by itself tho. yours too?', ['gerak'])],
      choices: [
        { id: 'cuek', text: t('Iya, sama. Kepanasan kali HP-nya', 'Yeah, same. Probably overheating'), go: { end: 'rugi' }, fx: { saldo: -700000 }, slip: t('Layar yang bergerak sendiri berarti ada yang sedang memakai HP-mu. Kamu mengiranya cuma panas.', 'A screen that moves by itself means someone is using your phone. You put it down to heat.') },
        { id: 'sadar', text: t('Nan, barusan uang gue keluar sendiri', 'Nando, money just left my account'), go: { node: 'cabut' } }, ...selamat] },
    cabut: { channel: 'chat', say: [
        g('nando', 'lah kok bisa? bentar gue liat saldo gue', 'what, how? hang on let me look at mine'),
        g('nando', 'PUNYA GUE JUGA ILANG 300RB. hapus appnya aja ya??', 'IM DOWN 300K TOO. just delete the app right??')],
      choices: [
        { id: 'hapus', text: t('Iya, hapus appnya. Harusnya beres', 'Yes, delete it. That should fix it'), go: { end: 'separuh' }, slip: t('Menghapus aplikasinya terasa seperti membereskan masalah. Uangnya masih berjalan, dan belum ada yang menahannya.', 'Deleting the app felt like fixing the problem. The money was still moving, and nobody was stopping it.') },
        { id: 'bank', text: t('Telepon bank dulu, baru urus appnya', 'Call the bank first, then the app'), go: { end: 'sempat' }, check: 'resmi' }, ...selamat] },
  },
  endings: {
    aman: { result: 'aman', title: t('Satu skuad batal pasang', 'The whole squad skipped it'),
      after: [g('nando', 'eh iya, di app gamenya 89rb. yg ini gue hapus deh, sekalian ganti pin bank', 'oh yeah, its 89k in the game app. deleting this one, and changing my bank pin'), g('bimo', 'untung gue nunggu lo dir', 'good thing i waited for you dir')],
      ask: t('bimo bilang nando nyaris bikin kalian pasang app aneh. kok kamu tau itu bahaya?', 'bimo says nando nearly got you all to install some weird app. how did you know it was dangerous?'),
      lesson: t('Nando memang jujur, tapi dia membagikan sesuatu yang belum dia cek. Ambil aplikasi cuma dari toko resmi, dan berhenti begitu ada yang menyuruhmu mematikan pelindung HP. Satu skuad ikut selamat karena kamu menyebutkan alasannya.', 'Nando was honest, but he shared something he had not checked. Get apps only from the official store, and stop the moment anyone tells you to turn off your protection. The whole squad stayed safe because you gave them a reason.') },
    diam: { result: 'aman', points: 40, title: t('HP Nando jalan sendiri', 'Nando’s phone had a life of its own'),
      after: [m('sms', 'Besok paginya, 07.10', 'The next morning, 07:10', undefined, 'judul'), g('nando', 'semalem hp gue mencet2 sendiri', 'my phone was tapping by itself all night'), g('nando', 'saldo gue abis', 'my balance is gone')],
      ask: t('saldo nando abis semalem gara2 app itu. kok kamu bisa ga ikutan pasang?', 'nando lost everything last night because of that app. how come you didnt install it?'),
      lesson: t('HP dan uangmu aman karena kamu tidak ikut memasangnya. Tapi Nando sudah memakainya, dan tidak ada yang bilang ke dia kenapa itu berbahaya. Kalau curiga, sebutkan alasannya, supaya teman yang telanjur juga sempat berhenti.', 'Your phone and money are safe because you never installed it. But Nando was already using it, and nobody told him why it was dangerous. When you are suspicious, say why, so a friend who already did it can still stop.') },
    sempat: { result: 'nyaris', title: t('HP-mu sempat dipakai orang', 'Someone else was using your phone'),
      after: [m('sms', 'Rekening dibekukan. Transfer Rp700.000 ke YOGA P. ditolak.', 'Account frozen. Transfer of Rp700,000 to YOGA P. declined.', undefined, 'notif'), g('nando', 'gue juga udah lapor bank. sori ya semua', 'i reported mine to the bank too. sorry everyone')],
      ask: t('hah uangmu keluar sendiri?? apa yg bikin kamu sadar?', 'wait your money left by itself?? what made you realise?'),
      lesson: t('Aplikasi itu bisa menekan tombol di HP-mu, jadi ia mengirim uang tanpa kamu. Membekukan rekening menghentikannya dari sisi bank, tempat yang tidak bisa ia sentuh. Kalau ini terjadi sungguhan, matikan internet HP-nya dan telepon bank, sebaiknya dari HP lain.', 'That app could press buttons on your phone, so it sent money without you. Freezing the account stopped it on the bank’s side, where it cannot reach. If this happens for real, turn off the phone’s internet and call the bank, from another phone if you can.') },
    separuh: { result: 'nyaris', points: 15, title: t('Appnya hilang, uangnya juga', 'The app is gone, and so is the money'),
      after: [m('sms', 'Transfer Rp500.000 ke YOGA P. sudah selesai.', 'Your transfer of Rp500,000 to YOGA P. is complete.', undefined, 'notif'), g('nando', 'udah gue hapus. terus duitnya gimana?', 'deleted it. so what about the money?')],
      ask: t('jadi kamu sempet pasang?? kapan kamu sadar ada yg aneh?', 'so you did install it?? when did you notice something was off?'),
      lesson: t('Menghapus aplikasinya mencegah pencurian berikutnya, tapi tidak mengejar uang yang sudah keluar. Telepon bank dulu, selagi transfernya masih mungkin ditahan. Setelah itu baru bersihkan HP-nya.', 'Deleting the app prevents the next theft, but it does not go after the money that already left. Call the bank first, while the transfer may still be stopped. Clean up the phone after that.') },
    rugi: { result: 'rugi', title: t('Premiumnya nggak gratis', 'Premium was not free after all'),
      after: [m('sms', 'Rp700.000 terkirim ke YOGA P. Saldo Rp50.000.', 'Rp700,000 sent to YOGA P. Balance Rp50,000.', undefined, 'notif'), g('nando', 'dir, saldo gue abis. lo gimana?', 'dir, my balance is gone. what about you?')],
      ask: t('ya ampun dirr.. kapan kamu sadar app itu jahat? gara2 apa?', 'oh no dira.. when did you realise that app was bad? what gave it away?'),
      lesson: t('Skinnya memang terbuka, dan bayarannya kendali atas HP-mu. Transfer yang kamu lihat di SMS itu dikirim dari HP-mu sendiri. Kalau ini terjadi sungguhan, matikan internetnya, telepon bank dari HP lain, dan jangan buka app bank di HP itu dulu.', 'The skins did unlock, and the price was control of your phone. The transfer in that SMS was sent from your own phone. If this happens for real, turn off the internet, call the bank from another phone, and do not open your bank app on this one yet.') },
  },
};
