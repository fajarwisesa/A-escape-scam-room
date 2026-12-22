import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
/** Pemiliknya sama dengan situs diamond palsu di Bab 1. */
const URL = 'arenasenja.com-hadiah.site/verifikasi';

const PRE = ['surat', 'desak', 'yakin', 'web', 'balik'], POST = ['proses', 'sadar'];
const BUKTI = ['kabar', 'pengirim', 'alamat'];
const hapus = { go: { end: 'diam' } } as const;
const buka: Choice = { id: 'buka', at: 'buka:verif', text: t('Buka tautan', 'Open link'), go: { node: 'web' } };
const ikut = (id: string, en: string, why: Txt): Choice => ({ id: 'ikut', text: t(id, en), go: { node: 'web' }, slip: why });
const tunggu = (id: string, en: string, why: Txt): Choice => ({ id: 'tunggu', text: t(id, en), go: { end: 'rugi' }, slip: why });
const amankan: Choice = { id: 'amankan', at: 'app:arena', text: t('Ganti password', 'Change password'), ask: t('Ganti password? Semua HP lain akan dikeluarkan dari akunmu.', 'Change your password? Every other phone will be signed out.'), go: { end: 'rebut' }, check: 'resmi' };

export const verifikasi: CaseDef = {
  id: 'verifikasi', saldo: 1250000, chapter: 2, size: 'pendek', truth: 'penipuan', real: t('email beneran', 'a real email'), title: t('Email Verifikasi', 'The Verification Email'), start: 'surat',
  people: {
    bimo: { name: t('Bimo', 'Bimo'), handle: '', saved: true },
    tim: { name: t('Arena Senja', 'Arena Senja'), handle: 'akun@arenasenja.com-hadiah.site', saved: false, logo: 'senja' },
    situs: { name: t('Arena Senja', 'Arena Senja'), handle: URL, saved: true, logo: 'senja' },
    arena: { name: t('ARENA SENJA', 'ARENA SENJA'), handle: '', saved: true, logo: 'senja' },
  },
  notes: {
    hplain: { proves: true, text: t('Habis kuisi password, ada HP lain yang masuk ke akunku', 'Right after I typed my password, another phone was in my account') },
    larang: { proves: true, text: t('Habis diisi, aku malah dilarang buka app gamenya', 'Once it was filled in, I was told not to open the game app') },
    kabar: { proves: true, text: t('Di app gamenya nggak ada yang perlu diverifikasi', 'The game app says there is nothing to verify') },
    alamat: { proves: true, trail: 'situs', text: t('Tombolnya ke com-hadiah.site, sama kayak situs diamond palsu itu', 'The button leads to com-hadiah.site, same as that fake diamond page') },
    pengirim: { proves: true, trail: 'situs', text: t('Alamat pengirimnya bukan punya Arena Senja', 'The sender’s address does not belong to Arena Senja') },
    password: { proves: true, text: t('Emailnya nyuruh ngisi password lewat tombol', 'The email wanted my password through a button') },
    nasihat: { proves: false, text: t('Emailnya malah ngingetin soal penipuan', 'The email even warned me about scams'), why: t('Penipu juga bisa menulis nasihat keamanan. Kalimat itu dipasang supaya kamu percaya.', 'Scammers can write safety advice too. That line is there to make you trust them.') },
    logo: { proves: false, text: t('Emailnya rapi dan ada logonya', 'The email looked neat and had the logo'), why: t('Logo dan susunannya bisa disalin dari email yang asli.', 'The logo and layout can be copied from a real email.') },
  },
  probes: [
    { id: 'pengirim', where: 'pengirim', target: 'tim', check: 'sendiri', notes: ['pengirim'], shows: [
      m('tim', 'Pemilik alamat ini: com-hadiah.site', 'Who owns this address: com-hadiah.site')] },
    { id: 'tautan', where: 'tautan', target: 'verif', check: 'sendiri', notes: ['alamat'], shows: [
      m('tim', 'Pemilik alamat ini: com-hadiah.site', 'Who owns this address: com-hadiah.site'),
      m('tim', 'Situs diamond palsu kemarin juga memakai alamat ini.', 'The fake diamond page used this address too.')] },
    { id: 'app', where: 'app', target: 'arena', check: 'resmi', from: PRE, notes: ['kabar'], shows: [
      m('arena', 'Status akunmu: aman. Tidak ada yang perlu diverifikasi.', 'Your account status: fine. There is nothing to verify.'),
      m('arena', 'Beredar tautan diamond palsu di grup. Hadiah asli cuma ada di app ini.', 'Fake diamond links are going around in groups. Real prizes are only in this app.')] },
    { id: 'app2', where: 'app', target: 'arena', check: 'resmi', from: POST, notes: ['hplain'], shows: [
      m('arena', 'Akunmu dibuka dari HP lain, barusan.', 'Your account was opened on another phone just now.')] },
  ],
  nodes: {
    surat: { channel: 'chat', block: hapus, say: [
        { kind: 'email', from: 'tim', link: 'verif', url: URL, notes: ['password', 'nasihat', 'logo'],
          text: t('Verifikasi akunmu sebelum tengah malam', 'Verify your account before midnight'), button: t('Verifikasi akun', 'Verify account'),
          full: t('Halo, Pemain.\nBanyak akun diambil orang lewat tautan diamond palsu. Untuk melindungi pemain lain, akun yang belum diverifikasi akan dihapus malam ini pukul 23.59.\nTekan tombol di bawah, lalu masukkan ID pemain dan password.\nWaspada penipuan. Jangan pernah memberikan password ke siapa pun.\nTim Keamanan Arena Senja',
            'Hello, Player.\nMany accounts have been stolen through fake diamond links. To protect other players, accounts that are not verified will be deleted tonight at 23:59.\nTap the button below, then enter your player ID and password.\nBeware of scams. Never give your password to anyone.\nArena Senja Security Team') },
        m('bimo', 'dir, lo dapet email dari arena senja ga?', 'dir did you get an email from arena senja?'),
        m('bimo', 'gue dapet. katanya yg belum verifikasi mau dihapus akunnya', 'i did. says accounts that arent verified get deleted')],
      choices: [
        ikut('Dapet juga. Gue verif sekarang deh', 'Got it too. Verifying mine now', t('Emailnya menyebut kejadian yang baru kamu alami, jadi rasanya pasti asli.', 'The email mentioned something you had just been through, so it felt real.')),
        { id: 'beneran', text: t('Dapet. Itu beneran dari gamenya?', 'Got it. Is it really from them?'), go: { node: 'desak' } },
        { id: 'kayak', text: t('Punya lo emailnya kayak gimana?', 'What does yours look like?'), go: { node: 'desak' } }, buka] },
    desak: { channel: 'chat', block: hapus, say: [
        m('bimo', 'ada logonya, rapi. malah diingetin jangan kasih password ke orang', 'its got the logo, looks proper. it even warns you not to share your password'),
        m('bimo', 'akun gue baru balik tadi pagi, masa ilang lagi. gue isi ya', 'i only got my account back this morning, im not losing it again. filling it in ok')],
      choices: [
        ikut('Ya udah, gue isi punya gue juga', 'Fine, I am filling mine in too', t('Bimo takut kehilangan akunnya lagi, dan takutnya menular.', 'Bimo was scared of losing his account again, and it rubbed off on you.')),
        { id: 'tahan', text: t('Tahan dulu, Bim. Itu kayaknya palsu', 'Hold on, Bim. I think it is fake'), go: { when: 'kabar', then: { end: 'aman' }, else: { when: 'pengirim', then: { end: 'aman' }, else: { when: 'alamat', then: { end: 'aman' }, else: { node: 'yakin' } } } } },
        { id: 'lepas', text: t('Terserah lo, gue nggak ikutan', 'Up to you, I am staying out'), go: { end: 'diam' } }, buka] },
    yakin: { channel: 'chat', block: hapus, say: [
        m('bimo', 'tau dari mana? perasaan lo doang?', 'how do you know? just a feeling?'),
        m('bimo', '4 jam lagi dihapus dir. gue ga mau ambil resiko', '4 hours left dir. im not risking it')],
      choices: [
        { id: 'cek', needs: { note: BUKTI }, text: t('Gue barusan cek. Itu bukan dari gamenya', 'I just checked. It is not from the game'), go: { end: 'aman' } },
        { id: 'firasat', text: t('Iya sih, baru perasaan gue doang', 'Yeah, honestly just a feeling'), go: { end: 'diam' } },
        ikut('Bener juga. Gue isi juga deh, Bim', 'Fair point. I will fill mine in too', t('Kamu sudah curiga, tapi belum punya buktinya, jadi kamu ikut.', 'You were already suspicious, but you had nothing to show for it, so you went along.')), buka] },
    web: { channel: 'web', say: [
        { ...m('situs', 'Verifikasi akun', 'Verify your account', undefined, 'judul'), url: URL },
        m('situs', 'Masuk untuk memastikan akun ini milikmu.', 'Sign in to confirm that this account is yours.'),
        { kind: 'kolom', from: 'situs', text: t('ID pemain', 'Player ID'), full: t('dira.k34', 'dira.k34') },
        { kind: 'kolom', from: 'situs', text: t('Password', 'Password'), full: t('••••••••', '••••••••') }],
      choices: [
        { id: 'masuk', text: t('Masuk dan verifikasi', 'Sign in and verify'), go: { node: 'proses' }, slip: t('Akunmu terasa terancam dan halamannya mirip yang asli, jadi kamu tidak membaca alamat di atasnya.', 'Your account felt at risk and the page looked real, so you did not read the address above it.') },
        { id: 'tutup', text: t('Tutup halaman', 'Close this page'), go: { node: 'balik' } }] },
    balik: { channel: 'chat', block: hapus, say: [
        m('bimo', 'gimana, punya lo udah?', 'so, is yours done?'),
        m('bimo', 'gue udah di halamannya nih, tinggal pencet', 'im on the page now, one tap left')],
      choices: [
        { id: 'jangan', text: t('Jangan dipencet, dia minta password', 'Do not tap. It wants your password'), go: { end: 'aman' } },
        { id: 'skip', text: t('Belum, tadi gue tutup halamannya', 'Not yet, I closed the page'), go: { end: 'diam' } }] },
    proses: { channel: 'chat', say: [
        m('arena', 'Akunmu baru saja dibuka dari HP lain. Bukan kamu? Ganti password lewat app.', 'Your account was just opened on another phone. Not you? Change your password in the app.', ['hplain'], 'notif'),
        m('bimo', 'gue juga udah', 'did mine too'),
        m('bimo', 'tulisannya tunggu 10 menit, jangan buka app dulu. punya lo juga?', 'it says wait 10 minutes and dont open the app. yours too?', ['larang'])],
      choices: [
        tunggu('Iya, sama. Kita tunggu aja dulu', 'Same here. Let us just wait', t('Sepuluh menit itu waktu yang mereka pakai untuk mengunci kamu di luar.', 'They used those ten minutes to lock you out.')),
        { id: 'aneh', text: t('Kok malah nggak boleh buka app?', 'Why can we not open the app?'), go: { node: 'sadar' } }, amankan] },
    sadar: { channel: 'chat', say: [
        m('bimo', 'katanya biar datanya ga bentrok. gue sih nurut aja', 'says its so the data doesnt clash. im just doing what it says')],
      choices: [
        tunggu('Oh gitu. Ya udah, tunggu bareng', 'Oh, okay. We wait together then', t('Alasannya terdengar teknis, padahal notifikasi dari gamenya menyuruh sebaliknya.', 'The reason sounded technical, while the game’s own notification told you the opposite.')),
        { id: 'ganti', text: t('Nggak. Ganti password lo sekarang', 'No. Change your password, now'), go: { end: 'rebut' }, check: 'resmi' }, amankan] },
  },
  endings: {
    aman: { result: 'aman', title: t('Bimo nggak kena dua kali', 'Bimo did not get hit twice'),
      after: [m('bimo', 'gila, bener. di app gamenya ga ada apa2', 'wow youre right. theres nothing in the game app'), m('bimo', 'nyaris ilang dua kali akun gue', 'nearly lost my account twice')],
      ask: t('bimo bilang dia nyaris kena lagi lewat email. kok kamu tau itu palsu?', 'bimo says he almost got hit again, by email. how did you know it was fake?'),
      lesson: t('Email itu memakai ketakutan yang baru kalian alami. Kabar penting soal akun bisa kamu lihat sendiri di app-nya, jadi tombol di email tidak perlu disentuh. Bimo berhenti karena kamu bisa menyebutkan alasannya.', 'That email used a fear you had both just been through. You can see important account news in the app itself, so you never need the button in an email. Bimo stopped because you could tell him why.') },
    diam: { result: 'aman', points: 40, title: t('Akunmu aman, akun Bimo hilang lagi', 'Yours is safe, Bimo’s is gone again'),
      after: [m('bimo', 'dir, gue ke-logout lagi', 'dir, i got logged out again'), m('bimo', 'email itu palsu ya?', 'that email was fake wasnt it')],
      ask: t('bimo kena lagi tuh. kok kamu bisa ga ikutan?', 'they got bimo again. how come you didnt fall for it?'),
      lesson: t('Kamu tidak mengisi apa-apa, dan akunmu selamat. Tapi Bimo sedang takut, dan orang yang takut butuh bukti. Semenit membuka app gamenya sudah cukup untuk itu.', 'You filled in nothing, and your account is safe. But Bimo was scared, and scared people need proof. One minute in the game app would have given you some.') },
    rebut: { result: 'nyaris', title: t('Password diganti tepat waktu', 'Password changed just in time'),
      after: [m('arena', 'Password diganti. Semua HP lain sudah dikeluarkan.', 'Password changed. All other phones have been signed out.', undefined, 'notif'), m('bimo', 'punya gue juga udah gue ganti. nyaris banget dir', 'changed mine too. that was so close dir')],
      ask: t('hah kamu sempet isi passwordnya?? apa yg bikin kamu sadar?', 'wait you actually typed your password?? what made you realise?'),
      lesson: t('Kamu dilarang membuka app karena di sanalah peringatan aslinya muncul. Kamu tetap membukanya dan mengganti password sebelum terkunci di luar. Kalau password itu dipakai di tempat lain, ganti juga di sana.', 'They told you to stay out of the app because that is where the real warning shows up. You opened it anyway and changed your password before they locked you out. If you use that password anywhere else, change it there too.') },
    rugi: { result: 'rugi', title: t('Sepuluh menit kemudian', 'Ten minutes later'),
      after: [m('arena', 'Password akunmu baru saja diganti dari HP lain.', 'Your password was just changed on another phone.', undefined, 'notif'), m('bimo', 'dir gue ke-logout. lo juga?', 'dir im logged out. you too?')],
      ask: t('ya ampun dirr.. kapan kamu sadar itu palsu? gara2 apa?', 'oh no dira.. when did you realise it was fake? what gave it away?'),
      lesson: t('Passwordmu sudah di tangan mereka sejak tombol itu ditekan. Sepuluh menit menunggu memberi mereka waktu untuk menggantinya. Kalau ini terjadi sungguhan, langsung buka app resminya, ganti password, atau pulihkan akunnya dari sana.', 'They had your password from the moment you tapped that button. Ten minutes of waiting gave them time to change it. If this happens for real, open the official app at once and change your password, or recover the account from there.') },
  },
};
