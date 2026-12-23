import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });

const NYALA = ['aneh', 'nando', 'pin', 'rekam', 'tolak'];
const reset = (saldo: number, id: string, en: string): Choice => ({ id: 'reset', text: t(id, en), go: { end: 'reset' }, fx: { saldo }, slip: t('HP yang bersih terasa seperti masalah yang selesai. Padahal PIN dan kodemu sudah dibawa keluar sebelum HP-nya direset.', 'A clean phone felt like a solved problem. Your PIN and codes had already left before you reset it.') });
const pin = { go: { node: 'keluar' }, fx: { saldo: -500000 }, slip: t('Kamu ingin memastikan uangmu masih ada. Tulisan di layar sudah memberi tahu bahwa PIN-mu ikut terekam.', 'You wanted to make sure your money was still there. The screen had already told you your PIN would be recorded too.') };
const pinapp: Choice = { id: 'pinapp', at: 'app:bank', text: t('Masukkan PIN', 'Enter my PIN'), ...pin };
const beku: Choice = { id: 'beku', at: 'app:bank', text: t('Bekukan rekening', 'Freeze account'), ask: t('Bekukan rekening? Semua uang keluar akan ditolak sampai kamu menghubungi kami.', 'Freeze your account? Every payment out will be declined until you contact us.'), go: { end: 'sisa' }, check: 'resmi' };
const lapor: Choice = { id: 'lapor', at: 'kontak:bank', text: t('Telepon Bank Arunika', 'Call Bank Arunika'), go: { end: 'sisa' }, check: 'resmi' };
const direkam = t('Layar ini sedang direkam oleh Layanan Sistem.', 'This screen is being recorded by System Service.');

/** Pemulihan: HP-nya sudah kena sejak awal, dan bukan salah Dira. Yang diuji urutannya. */
export const lemot: CaseDef = {
  id: 'lemot', saldo: 1250000, clock: 20 * 60 + 51, chapter: 3, size: 'pendek', truth: 'pemulihan', real: t('HP yang memorinya penuh', 'a phone that is full'), title: t('HP Lemot', 'The Slow Phone'), start: 'aneh',
  people: {
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    bimo: { name: t('Bimo', 'Bimo'), handle: '', saved: true },
    ibu: { name: t('Ibu', 'Mum'), handle: '', saved: true },
    sms: { name: t('BANK ARUNIKA (SMS)', 'BANK ARUNIKA (SMS)'), handle: 'BANK ARUNIKA', saved: true, logo: 'arunika' },
    bank: { name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), handle: '', saved: true, logo: 'arunika' },
    cs: { name: t('Bank Arunika, dari HP Rani', 'Bank Arunika, on Rani’s phone'), handle: '', saved: true, logo: 'arunika' },
    login: { name: t('Bank Arunika', 'Bank Arunika'), handle: '', saved: true, logo: 'arunika' },
    hp: { name: t('Info HP', 'Phone info'), handle: '', saved: true },
  },
  notes: {
    bank: { proves: true, trail: 'data', text: t('Kata bank, ada HP lain yang mencoba masuk pakai dataku', 'The bank said another phone was trying to sign in with my details') },
    keluar: { proves: true, text: t('Uangku keluar habis aku ngetik PIN', 'Money left my account right after I typed my PIN') },
    rekam: { proves: true, text: t('Layarku direkam waktu mau ngetik PIN', 'My screen was being recorded when I went to type my PIN') },
    admin: { proves: true, text: t('App-nya nggak bisa dihapus', 'The app could not be deleted') },
    kode: { proves: true, text: t('Ada kode masuk yang nggak pernah kuminta', 'I got a sign-in code I never asked for') },
    kirim: { proves: true, text: t('Nomorku ngirim undangan sendiri, tanpa kupencet', 'My number sent out an invite by itself') },
    asing: { proves: true, text: t('Ada app yang bukan aku yang pasang', 'There was an app I did not install') },
    panas: { proves: false, text: t('HP-ku panas', 'My phone was hot'), why: t('HP juga panas kalau dicas sambil dipakai.', 'Phones also get hot when you use them while charging.') },
    baterai: { proves: false, text: t('Baterainya cepat habis', 'The battery was draining fast'), why: t('Baterai yang sudah tua juga begitu. Ini alasan untuk memeriksa, belum bukti.', 'Old batteries do that too. It is a reason to check, not proof.') },
  },
  probes: [
    { id: 'app', where: 'app', target: 'bank', check: 'sendiri', from: NYALA, locked: true, notes: ['rekam'], shows: [
      m('bank', 'Masukkan PIN untuk melihat saldo.', 'Enter your PIN to see your balance.'),
      { from: 'bank', text: direkam }] },
    { id: 'app2', where: 'app', target: 'bank', check: 'resmi', from: ['keluar'], notes: ['keluar'], shows: [
      m('bank', 'Rp500.000 terkirim ke YOGA P., barusan.', 'Rp500,000 sent to YOGA P. just now.'),
      m('bank', 'Dikirim dari HP ini.', 'Sent from this phone.')] },
    { id: 'telbank', where: 'kontak', target: 'bank', check: 'resmi', from: [...NYALA, 'mati'], notes: [], shows: [
      m('bank', 'Bank Arunika, dengan Sari. Ini dari HP yang bermasalah, Kak?', 'Bank Arunika, this is Sari. Are you calling from the phone with the problem?'),
      m('bank', 'Matikan internetnya dulu, lalu telepon lagi dari HP lain. App jahat bisa ikut membaca kode yang kami kirim ke HP ini.', 'Turn off its internet first, then call again from another phone. A malicious app can read any code we send to this one.')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'sendiri', from: [...NYALA, 'keluar'], notes: [], shows: [
      m('rani', 'kok bunyinya kresek2. matiin internetnya dulu ga sih, biar dia ga bisa ngirim2 lagi', 'youre all crackly. maybe turn off the internet first so it cant send anything else')] },
    { id: 'telbank2', where: 'kontak', target: 'bank', check: 'resmi', from: ['bank', 'beres'], notes: [], shows: [
      m('bank', 'Kakak sedang bicara dengan kami dari HP lain. Lanjutkan di sana saja, ya.', 'You are already talking to us on another phone. Please carry on there.')] },
    { id: 'telrani2', where: 'kontak', target: 'rani', check: 'sendiri', from: ['mati', 'mati2', 'bank', 'beres'], notes: [], shows: [
      m('rani', 'dir ini aku loh, ngapain ditelpon lagi wkwk', 'dir its me, why are you calling me again lol')] },
  ],
  nodes: {
    aneh: { channel: 'chat', say: [
        m('hp', 'HP-mu panas. Baterai 12% dan turun cepat.', 'Your phone is hot. Battery 12% and dropping fast.', ['panas', 'baterai'], 'notif'),
        m('sms', 'Kode masuk untuk HP baru: 771204. Jangan berikan ke siapa pun, termasuk petugas kami.', 'Sign-in code for a new phone: 771204. Do not share it with anyone, including our staff.', ['kode'], 'notif'),
        m('rani', 'dirr kamu ngirim aku undangan_nikah.apk?? siapa yg nikah', 'dira did you just send me wedding_invite.apk?? whos getting married', ['kirim']),
        m('rani', 'ga kubuka sih. hp kamu kenapa?', 'i didnt open it. whats up with your phone?')],
      choices: [
        { id: 'bukan', text: t('Bukan aku yang ngirim! HP-ku panas banget', 'That was not me! My phone is really hot'), go: { node: 'nando' } },
        { id: 'lemot', text: t('Hah? Dari tadi pagi HP-ku emang lemot', 'What? It has been slow since this morning'), go: { node: 'nando' } }, pinapp] },
    nando: { channel: 'chat', say: [
        m('bimo', 'dir, nando baru ngaku. waktu minjem hp lo minggu lalu dia masang app premium itu di situ juga', 'dir, nando just confessed. when he borrowed your phone last week he put that premium app on it too'),
        m('bimo', 'ikonnya ga ada, namanya jadi "layanan sistem"', 'it has no icon, and it calls itself "system service"', ['asing']),
        m('rani', 'ya ampun. trs kamu mau ngapain dulu?', 'omg. so what are you doing first?')],
      choices: [
        { id: 'saldo', text: t('Cek saldo dulu di app bank', 'Check my balance in the bank app'), go: { node: 'pin' } },
        { id: 'hapus', text: t('Hapus dulu app Layanan Sistem itu', 'Delete that System Service app'), go: { node: 'tolak' } },
        { id: 'mati', text: t('Matiin dulu internet HP-nya', 'Turn off the phone’s internet'), go: { node: 'mati' } }, pinapp] },
    pin: { channel: 'app', say: [
        m('login', 'Masukkan PIN Bank Arunika', 'Enter your Bank Arunika PIN', undefined, 'judul'),
        { from: 'login', text: direkam, notes: ['rekam'] }],
      choices: [
        { id: 'tutup', text: t('Tutup app bank', 'Close the app'), go: { node: 'rekam' } },
        { id: 'masuk', text: t('Masukkan PIN', 'Enter my PIN'), ...pin }, pinapp] },
    rekam: { channel: 'chat', say: [
        m('rani', 'gimana, saldonya masih aman?', 'so, is the money still there?')],
      choices: [
        { id: 'hapus', text: t('Belum kubuka, layarnya direkam. Kuhapus app-nya', 'Did not look, it records me. Deleting the app'), go: { node: 'tolak' } },
        { id: 'mati', text: t('Belum kubuka, layarnya direkam. Kumatiin internetnya', 'Did not look, it records me. Turning off the internet'), go: { node: 'mati' } }, pinapp] },
    tolak: { channel: 'app', say: [
        m('hp', 'Layanan Sistem tidak bisa dihapus', 'System Service cannot be deleted', undefined, 'judul'),
        m('hp', 'App ini mengatur HP-mu. Izinnya: membaca layar, membaca SMS, dan menekan tombol.', 'This app manages your phone. It can read your screen, read your messages and press buttons.', ['admin'])],
      choices: [
        { id: 'mati', text: t('Matikan internet', 'Turn off internet'), go: { node: 'mati' } },
        reset(-1200000, 'Reset HP sekarang', 'Reset phone now'), pinapp] },
    mati: { channel: 'telepon', offline: true, say: [
        m('rani', 'dir? chat kamu centang satu, jadi aku telpon', 'dir? my texts werent going through so i called'),
        m('rani', 'oh internetnya udah mati. bagus. terus?', 'oh the internets off. good. now what?')],
      choices: [
        { id: 'pinjam', text: t('Ke kosku, ya? Aku pinjam HP-mu buat telepon bank', 'Can you come over? I need your phone to call the bank'), go: { node: 'bank' }, check: 'resmi' },
        reset(-1200000, 'Udah aman kok. Tinggal kureset aja HP-nya habis ini', 'It is safe now. I will just reset the phone after this')] },
    bank: { channel: 'telepon', offline: true, say: [
        m('cs', 'Bank Arunika, dengan Sari. Ada yang bisa dibantu?', 'Bank Arunika, this is Sari. How can I help?')],
      choices: [
        { id: 'kena', text: t('HP-ku kemasukan app jahat. Tolong bekukan rekeningku', 'There is a malicious app on my phone. Please freeze my account'), go: { node: 'beres' } },
        { id: 'kode', text: t('Aku dapat kode masuk yang nggak kuminta. Rekeningku aman?', 'I got a sign-in code I never asked for. Is my account safe?'), go: { node: 'beres' } }] },
    beres: { channel: 'telepon', offline: true, say: [
        m('cs', 'Rekeningnya sudah kami bekukan, dan uangnya utuh. Memang ada HP lain yang mencoba masuk, barusan.', 'Your account is frozen and the money is all there. Another phone was indeed trying to sign in just now.', ['bank']),
        m('cs', 'PIN-nya diganti dari HP yang bersih, atau di cabang. Ada lagi yang bisa kami bantu?', 'Please change your PIN from a clean phone, or at a branch. Is there anything else?')],
      choices: [
        { id: 'kabar', text: t('Cukup. HP-nya mau kureset, terus kukabarin semua orang', 'That is all. I will reset the phone and warn everyone'), go: { end: 'tuntas' } },
        { id: 'nyala', text: t('Cukup. Berarti internet HP-ku udah boleh kunyalain', 'That is all. So I can turn the internet back on now'), go: { end: 'sebar' }, slip: t('Rekeningnya sudah aman, jadi HP-nya terasa aman juga. Padahal app-nya masih di sana.', 'Your account was safe, so the phone felt safe too. The app was still on it.') }] },
    keluar: { channel: 'chat', say: [
        m('sms', 'Rp500.000 terkirim ke YOGA P. Saldo Rp750.000. Bukan kamu? Hubungi Bank Arunika.', 'Rp500,000 sent to YOGA P. Balance Rp750,000. Not you? Contact Bank Arunika.', ['keluar'], 'notif'),
        m('rani', 'dir?? kok diem. saldonya gimana', 'dir?? you went quiet. hows the balance')],
      choices: [
        { id: 'ganti', text: t('Kurang 500 ribu! PIN-nya kuganti sekarang', '500k is gone! I am changing my PIN now'), go: { end: 'rugi' }, fx: { saldo: -700000 }, slip: t('Mengganti PIN itu benar, tapi bukan di HP ini. PIN barunya ikut terekam seperti yang lama.', 'Changing your PIN was right, but not on this phone. The new one was recorded just like the old one.') },
        { id: 'putus', text: t('Kurang 500 ribu! Internetnya kumatiin', '500k is gone! Turning off the internet'), go: { node: 'mati2' } }, beku, lapor] },
    mati2: { channel: 'telepon', offline: true, say: [
        m('rani', 'dir? chat kamu centang satu, jadi aku telpon', 'dir? my texts werent going through so i called'),
        m('rani', '500 ribu tuh gimana ceritanya?? terus skrg apa', 'how did you lose 500k?? what do we do now')],
      choices: [
        { id: 'pinjam', text: t('Ke kosku, ya? Aku pinjam HP-mu buat telepon bank', 'Can you come over? I need your phone to call the bank'), go: { end: 'sisa' }, check: 'resmi' },
        reset(-700000, 'Internetnya udah mati. HP-nya kureset aja biar beres', 'The internet is off. I will reset the phone and be done'), lapor] },
  },
  endings: {
    tuntas: { result: 'aman', title: t('HP bersih, uangnya utuh', 'Clean phone, nothing lost'),
      after: [m('bimo', 'Dua jam kemudian, 22.58', 'Two hours later, 22:58', undefined, 'judul'), m('bimo', 'untung lo kabarin. hampir gue buka undangannya, kirain lo beneran nikah', 'good thing you told us. i almost opened that invite, thought you were actually getting married'), m('ibu', 'Ibu juga dapat, Nak. Tidak Ibu buka.', 'I got one too, dear. I did not open it.')],
      ask: t('hp lemot kan bisa aja penuh doang. kok kamu yakin itu kemasukan app jahat?', 'a slow phone could just be full. how were you sure it was a bad app?'),
      lesson: t('Urutannya: matikan internet, telepon bank dari HP lain, baru bersihkan HP-nya. Dengan begitu mereka berhenti menerima datamu sebelum sempat memakainya. Setelah itu ganti PIN dari HP yang bersih, dan kabari orang yang dapat pesan dari nomormu.', 'The order is: turn off the internet, call the bank from another phone, then clean up yours. That way they stop receiving your data before they can use it. After that, change your PIN from a clean phone and warn anyone who got messages from your number.') },
    sebar: { result: 'nyaris', title: t('Undangannya sampai ke Ibu', 'Mum got the invitation'),
      after: [m('ibu', 'Setengah jam kemudian, 21.28', 'Half an hour later, 21:28', undefined, 'judul'), m('ibu', 'Nak, undangan siapa ini? Ibu pencet kok malah minta izin macam-macam.', 'Dear, whose invitation is this? I tapped it and now it wants all kinds of permissions.')],
      ask: t('kok yg dapet file dari kamu nambah lagi?? emang kamu tau dari mana hp kamu kena?', 'why are more people getting files from you?? how did you know your phone had it anyway?'),
      lesson: t('Rekeningmu aman, tapi app-nya masih di HP dan kembali mengirim file begitu internet menyala. Reset HP-nya dulu sebelum disambungkan lagi. Lalu kabari semua orang di kontakmu supaya tidak membuka file dari nomormu.', 'Your account is safe, but the app was still on the phone and went back to sending files the moment it was online. Reset the phone before you connect it again. Then tell everyone in your contacts not to open files from your number.') },
    sisa: { result: 'nyaris', title: t('Sisanya masih selamat', 'The rest is safe'),
      after: [m('sms', 'Rekening dibekukan. Saldo Rp750.000 tetap ada.', 'Account frozen. Your Rp750,000 is still there.', undefined, 'notif'), m('sms', 'Laporan transfer Rp500.000 ke YOGA P. kami terima. Kami hubungi bank penerimanya.', 'We received your report about the Rp500,000 sent to YOGA P. We are contacting the receiving bank.', undefined, 'notif')],
      ask: t('jadi kamu sempet ngetik pin di hp itu? terus kapan sadarnya?', 'so you typed your pin on that phone? when did it hit you?'),
      lesson: t('Ingin segera mengecek saldo itu wajar, dan app jahat menunggu saat itu. Telepon ke bank menahan sisanya, dan laporan yang cepat memperbesar peluang uangnya kembali. Lain kali cek saldonya dari HP lain, atau tanyakan ke bank.', 'Wanting to check your balance is natural, and that is the moment the app waits for. Calling the bank saved the rest, and a quick report improves the odds of getting the money back. Next time, check from another phone or ask the bank.') },
    reset: { result: 'rugi', title: t('HP-nya bersih, rekeningnya kosong', 'Clean phone, empty account'),
      after: [m('sms', 'Akunmu dibuka dari HP baru. Saldo Rp50.000.', 'Your account was opened on a new phone. Balance Rp50,000.', undefined, 'notif'), m('rani', 'hp kamu udah cepet lagi? trs kata bank gimana?', 'is your phone fast again? what did the bank say?')],
      ask: t('loh hp-nya kan udah bersih. emang dari awal tandanya apa aja?', 'but the phone is clean now. what were the signs from the start?'),
      lesson: t('Reset membersihkan HP, tapi tidak menarik kembali PIN dan kode yang sudah mereka baca. Selama bank belum tahu, rekeningmu masih bisa dibuka dari HP lain. Telepon bank dulu, baru reset HP-nya.', 'A reset cleans the phone, but it does not take back the PIN and codes they already read. Until the bank knows, your account can still be opened on another phone. Call the bank first, then reset.') },
    rugi: { result: 'rugi', title: t('PIN barunya juga terbaca', 'They read the new PIN too'),
      after: [m('sms', 'PIN berhasil diganti.', 'Your PIN has been changed.', undefined, 'notif'), m('sms', 'Rp700.000 terkirim ke YOGA P. Saldo Rp50.000.', 'Rp700,000 sent to YOGA P. Balance Rp50,000.', undefined, 'notif')],
      ask: t('kok bisa abis lagi?? padahal pin-nya udah diganti. tandanya apa aja sih?', 'how is it gone again?? you changed the pin. what were the signs?'),
      lesson: t('Selama app itu ada di HP-mu, semua yang kamu ketik bisa mereka baca, termasuk PIN baru. Kalau ini terjadi sungguhan, matikan internetnya dan telepon bank dari HP lain untuk membekukan rekening. Setelah itu laporkan ke polisi dan ke OJK di 157.', 'As long as that app is on your phone, they can read everything you type, including a new PIN. If this happens for real, turn off the internet and call the bank from another phone to freeze the account. Then report it to the police and to OJK on 157.') },
  },
};
