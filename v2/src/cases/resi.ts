import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
/** SMS kode: peringatannya terpotong di notifikasi, sama seperti di kasus OTP. */
const kode = (angka: string, id: string, en: string): Msg => ({
  kind: 'notif', from: 'sms',
  text: t(`Kode OTP: ${angka} utk ${id}. JAN...`, `OTP: ${angka} to ${en}. NEV...`),
  full: t(`Kode OTP: ${angka} utk ${id}. JANGAN BERIKAN kode ini ke SIAPA PUN, termasuk petugas bank.`, `OTP: ${angka} to ${en}. NEVER SHARE this code with ANYONE, including bank staff.`),
});
const PRE = ['masuk', 'siapa', 'alasan', 'desak', 'lunak', 'pasang'], POST = ['kuras', 'kilah'];
const stop = { go: { when: 'kantor', then: { end: 'lapor' }, else: { when: 'nomorresi', then: { end: 'lapor' }, else: { end: 'blokir' } } } } as const;
const buka: Choice = { id: 'buka', at: 'buka:resi', text: t('Buka file', 'Open file'), go: { node: 'pasang' }, slip: t('Kamu menunggu fotonya terbuka, padahal yang kamu tekan memasang aplikasi.', 'You expected a photo to open, but that tap installed an app.') };
const oke = (id: string, en: string, why: Txt): Choice => ({ id: 'oke', text: t(id, en), go: { node: 'pasang' }, slip: why });
const tahu: Choice = { id: 'tahu', needs: { note: 'kantor' }, text: t('Kata kantornya, paketku sampainya besok', 'Your office says my parcel comes tomorrow'), go: { end: 'lapor' } };
const selamat: Choice[] = [
  { id: 'beku', at: 'app:bank', text: t('Bekukan rekening', 'Freeze account'), ask: t('Bekukan rekening? Semua uang keluar akan ditolak.', 'Freeze your account? Every payment out will be declined.'), go: { end: 'sempat' }, check: 'resmi' },
  { id: 'lapor', at: 'kontak:bank', text: t('Telepon Bank Arunika', 'Call Bank Arunika'), go: { end: 'sempat' }, check: 'resmi' }];
const tunggu = (id: string, en: string, why: Txt): Choice => ({ id: 'tunggu', text: t(id, en), go: { end: 'rugi' }, fx: { saldo: -500000 }, slip: why });

export const resi: CaseDef = {
  id: 'resi', saldo: 1250000, chapter: 1, size: 'dalam', truth: 'penipuan', real: t('kurir beneran', 'a real courier'), title: t('Resi Paket', 'The Package Receipt'), start: 'ibu',
  people: {
    ibu: { name: t('Ibu', 'Mum'), handle: '', saved: true },
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    kurir: { name: t('Kurir Kilau', 'Kurir Kilau'), handle: '+62 851-555-03', saved: false, logo: 'kilau' },
    kilau: { name: t('Kurir Kilau Pusat', 'Kurir Kilau Office'), handle: '', saved: true, logo: 'kilau' },
    bank: { name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), handle: '', saved: true, logo: 'arunika' },
    sms: { name: t('BANK ARUNIKA (SMS)', 'BANK ARUNIKA (SMS)'), handle: 'BANK ARUNIKA', saved: true, logo: 'arunika' },
    sistem: { name: t('Foto Resi', 'Receipt Photo'), handle: '', saved: true },
  },
  notes: {
    apk: { proves: true, text: t('Katanya foto, tapi nama file-nya berakhiran .apk', 'They said photo, but the file name ends in .apk') },
    izin: { proves: true, text: t('Buka foto kok minta izin baca SMS', 'A photo asked for permission to read my SMS') },
    kantor: { proves: true, text: t('Kantor kurirnya bilang nggak pernah kirim file lewat chat', 'The courier’s office said they never send files over chat') },
    nomorresi: { proves: true, text: t('Nomor resi dari Ibu beda sama punya dia', 'Mum’s tracking number is different from theirs') },
    halangi: { proves: true, text: t('Dia bilang percuma telepon kantornya', 'They said there was no point calling the office') },
    syarat: { proves: true, text: t('Paketnya nggak mau diantar kalau file-nya belum kubuka', 'They would not deliver until I opened the file') },
    gertak: { proves: true, text: t('Ancaman returnya ternyata cuma gertakan', 'The threat to return it turned out to be a bluff') },
    keluar: { proves: true, text: t('Habis kuizinkan, ada transfer yang bukan aku', 'Right after I allowed it, a transfer I never made went out') },
    janganmati: { proves: true, text: t('Dia nyuruh HP-ku jangan dimatikan', 'They told me not to turn off my phone') },
    larangapp: { proves: true, text: t('Dia melarang aku buka app bank', 'They told me not to open my bank app') },
    akunbaru: { proves: true, text: t('Akunnya baru dibuat 5 hari lalu', 'The account was only 5 days old') },
    nomorhp: { proves: false, text: t('Dia pakai nomor HP biasa', 'They used an ordinary mobile number'), why: t('Banyak kurir asli memakai HP sendiri. Nomornya saja belum membuktikan apa-apa.', 'Plenty of real couriers use their own phone. The number alone proves nothing.') },
    typo: { proves: false, text: t('Ketikannya banyak yang disingkat', 'Their texts were full of shortcuts'), why: t('Kurir asli juga mengetik buru-buru di jalan. Penipu yang ketikannya rapi pun banyak.', 'Real couriers type in a hurry too. And plenty of scammers write perfectly.') },
    nama: { proves: false, trail: 'data', text: t('Dia tahu nama lengkapku', 'They knew my full name'), why: t('Nama penerima tertulis di luar kardus. Siapa pun yang melihat paketnya bisa tahu.', 'The recipient’s name is printed on the box. Anyone who saw the parcel could know it.') },
    logo: { proves: false, text: t('Foto profilnya logo Kurir Kilau', 'Their profile photo was the Kurir Kilau logo'), why: t('Logo bisa disimpan dan dipasang siapa saja.', 'Anyone can save a logo and use it.') },
  },
  probes: [
    { id: 'file', where: 'tautan', target: 'resi', check: 'sendiri', notes: ['izin'], shows: [
      m('kurir', 'Jenis: aplikasi (APK)', 'Type: app (APK)'),
      m('kurir', 'Kalau dibuka: dipasang di HP ini', 'If opened: installs on this phone'),
      m('kurir', 'Izin yang diminta: membaca SMS', 'Permission it asks for: read SMS')] },
    { id: 'profil', where: 'profil', check: 'sendiri', from: [...PRE, ...POST], notes: ['akunbaru', 'logo'], shows: [
      m('kurir', 'Akun dibuat 5 hari lalu. Tidak ada di kontakmu.', 'Account created 5 days ago. Not in your contacts.')] },
    { id: 'telkilau', where: 'kontak', target: 'kilau', check: 'resmi', from: [...PRE, ...POST], notes: ['kantor'], shows: [
      m('kilau', 'Kurir Kilau, dengan Bayu. Ada yang bisa dibantu?', 'Kurir Kilau, this is Bayu. How can I help?'),
      m('kilau', 'Untuk Kak Dira ada satu, nomornya KK-60352. Masih di gudang, sampainya besok.', 'There is one for you, number KK-60352. It is still at the warehouse and arrives tomorrow.'),
      m('kilau', 'Kami tidak pernah kirim file lewat chat. Kalau ada yang kirim, jangan dibuka ya, Kak.', 'We never send files over chat. If someone does, please do not open it.')] },
    { id: 'telibu', where: 'kontak', target: 'ibu', check: 'resmi', from: PRE, notes: ['nomorresi'], shows: [
      m('ibu', 'Halo, Nak. Paketnya? Kata petugasnya besok sampai.', 'Hello dear. The parcel? They told me it arrives tomorrow.'),
      m('ibu', 'Nomor resinya KK-60352. Ibu tempel di kulkas ini.', 'The tracking number is KK-60352. I stuck it on the fridge.')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'sendiri', from: PRE, notes: [], shows: [
      m('rani', 'kurir ngirim file? aneh. telp kantornya aja, nomornya ada di kontakmu kan', 'a courier sending files? weird. just call their office, you have the number right')] },
    { id: 'app2', where: 'app', target: 'bank', check: 'resmi', from: POST, notes: ['keluar'], shows: [
      m('bank', 'Transfer Rp700.000 ke YOGA P. Berhasil.', 'Transfer Rp700,000 to YOGA P. Successful.'),
      m('bank', 'Akunmu dibuka dari HP lain.', 'Your account was opened on another phone.')] },
    { id: 'telibu2', where: 'kontak', target: 'ibu', check: 'sendiri', from: POST, notes: [], shows: [
      m('ibu', 'Ya ampun, Nak. Telepon bank dulu, nanti baru cerita ke Ibu.', 'Oh my goodness. Call the bank first, dear, then tell me everything.')] },
    { id: 'telrani2', where: 'kontak', target: 'rani', check: 'sendiri', from: POST, notes: [], shows: [
      m('rani', 'HAH kok bisa. telp bank dulu dirr!!', 'WHAT how. call the bank first!!')] },
  ],
  nodes: {
    ibu: { channel: 'chat', say: [
        m('ibu', 'Nak, Ibu kirim paket ya. Rendang sama kaus kaki.', 'Dear, I have sent you a parcel. Rendang and some socks.'),
        m('ibu', 'Pakai Kurir Kilau. Ditunggu saja.', 'It is with Kurir Kilau. Just wait for it.')],
      choices: [
        { id: 'makasih', text: t('Asyik, rendang! Makasih ya, Bu', 'Yes, rendang! Thank you, Mum'), go: { node: 'masuk' } },
        { id: 'banyak', text: t('Rendangnya yang banyak kan, Bu?', 'You sent plenty of it, right?'), go: { node: 'masuk' } }] },
    masuk: { channel: 'chat', block: stop, say: [
        m('ibu', 'Banyak. Bagi juga ke Rani, ya.', 'Plenty. Share some with Rani.'),
        m('kurir', 'malam kak, sy dr kurir kilau', 'evening, im from kurir kilau', ['nomorhp', 'typo']),
        m('kurir', 'ada paket a/n Dira Kirana. tlg dicek dl foto resinya, bener ga', 'got a parcel for Dira Kirana. pls check the receipt photo 1st, is it right', ['nama']),
        { kind: 'file', link: 'resi', from: 'kurir', text: t('Foto_Resi_KK88231.apk', 'Receipt_Photo_KK88231.apk'), full: t('5,8 MB', '5.8 MB'), notes: ['apk'] }],
      nudge: { afterSec: 40, msg: m('rani', 'dirr ibumu bilang ada rendang otw!! kalo kurirnya aneh telp kantornya aja, aku pernah', 'your mum says rendang is on the way!! if the courier acts weird just call the office, i did once') },
      choices: [
        oke('Oke Kak, aku buka dulu ya', 'Okay, let me open it', t('Kamu memang sedang menunggu paket, jadi file-nya terasa wajar.', 'You really were waiting for a parcel, so the file felt normal.')),
        { id: 'siapa', text: t('Paketnya dari siapa ya, Kak?', 'Who is the parcel from?'), go: { node: 'siapa' } },
        { id: 'biasa', text: t('Kirim fotonya biasa aja, Kak', 'Send a normal photo please'), go: { node: 'alasan' } }, buka] },
    siapa: { channel: 'chat', block: stop, say: [
        m('kurir', 'wah ga tau kak, adanya di resi', 'dunno, its on the receipt'),
        m('kurir', 'makanya dibuka dl file nya, biar keliatan siapa yg ngirim', 'thats why u open the file 1st, then u see who sent it')],
      choices: [
        oke('Oh iya. Bentar, aku buka ya', 'Oh right. Opening it now', t('Dia tidak menjawab pertanyaanmu, tapi jawabannya terdengar masuk akal.', 'They never answered your question, but it sounded reasonable.')),
        { id: 'nomor', text: t('Sebutin nomor resinya aja, Kak', 'Just tell me the number'), go: { node: 'alasan' } }, buka] },
    alasan: { channel: 'chat', block: stop, say: [
        m('kurir', 'ga bisa kak, skrg semuanya lwt file itu', 'cant, everything goes thru that file now'),
        m('kurir', 'klo blm dibuka paketnya ga bisa sy antar', 'if its not opened i cant deliver it', ['syarat'])],
      choices: [
        oke('Oh sistem baru. Oke, aku buka', 'Oh, a new system. Opening it', t('"Sekarang aturannya begini" sulit dibantah kalau kamu tidak tahu aturannya.', '"That is how it works now" is hard to argue with when you do not know the rules.')),
        { id: 'kantor', text: t('Aku tanya kantornya dulu deh', 'Let me ask your office first'), go: { node: 'desak' } }, buka] },
    desak: { channel: 'chat', block: stop, pressure: { sec: 60, go: { node: 'lunak' } }, say: [
        m('kurir', 'percuma kak, kantor udh tutup', 'no point, office is closed', ['halangi']),
        m('kurir', 'sy udh di jalan ini. 1 mnt lg blm dibuka, paketnya sy retur', 'im on the road already. not opened in 1 min, i return the parcel')],
      choices: [
        oke('Jangan diretur! Ini aku buka', 'Do not return it! Opening now', t('Takut rendang Ibu dikembalikan membuatmu berhenti memeriksa.', 'Fear of losing Mum’s rendang made you stop checking.')),
        { id: 'retur', text: t('Retur aja, nanti aku urus', 'Return it then, I will sort it'), go: { node: 'lunak' } }, tahu, buka] },
    lunak: { channel: 'chat', block: stop, say: [
        m('kurir', 'yah jgn kak, kasian yg ngirim', 'no dont, poor sender'),
        m('kurir', 'ya udh sy tungguin. tinggal klik file nya trs izinkan, gampang', 'ok fine ill wait. just tap the file then allow, easy', ['gertak'])],
      choices: [
        oke('Iya deh, kasihan. Aku buka ya', 'Okay, fine. I will open it', t('Dia ganti memakai rasa kasihan, dan kamu jadi tidak enak menolak.', 'They switched to pity, and saying no felt mean.')),
        { id: 'telepon', text: t('Nggak. Aku telepon kantornya', 'No. I am calling the office'), go: { end: 'lapor' }, check: 'resmi', notes: ['kantor'] }, tahu, buka] },
    pasang: { channel: 'app', say: [
        m('sistem', 'Izinkan Foto Resi membaca SMS?', 'Allow Receipt Photo to read your SMS?', ['izin'], 'judul'),
        m('sistem', 'Aplikasi ini baru saja dipasang.', 'This app was just installed.')],
      choices: [
        { id: 'tolak', text: t('Tolak', 'Deny'), go: { end: 'tolak' } },
        { id: 'izin', text: t('Izinkan', 'Allow'), go: { node: 'kuras' }, fx: { saldo: -700000 }, slip: t('Sejak kamu mengizinkan, semua SMS di HP-mu ikut terbaca olehnya. Termasuk kode dari bank.', 'From that tap on, they could read every SMS on your phone. That includes bank codes.') }] },
    kuras: { channel: 'chat', block: { go: { end: 'separuh' } }, say: [
        kode('661208', 'masuk Arunika di HP baru', 'sign in to Arunika on a new phone'),
        m('sms', 'Transfer Rp700.000 ke YOGA P. BERHASIL. Saldo Rp550.000.', 'Transfer Rp700,000 to YOGA P. SUCCESSFUL. Balance Rp550,000.', ['keluar'], 'notif'),
        m('kurir', 'mksh kak, resinya lg diproses', 'thx, receipt is processing'),
        m('kurir', 'hp nya jgn dimatiin dl ya, 5 mnt aja', 'dont turn off ur phone ok, just 5 min', ['janganmati'])],
      choices: [
        tunggu('Oke Kak, aku tungguin ya', 'Okay, I will wait then', t('Kamu menunggu dengan sopan, dan lima menit itu yang dia butuhkan.', 'You waited politely, and those five minutes were all they needed.')),
        { id: 'kok', text: t('Lho, kok ada transfer keluar?', 'Wait, what is this transfer?'), go: { node: 'kilah' } }, ...selamat] },
    kilah: { channel: 'chat', block: { go: { end: 'separuh' } }, say: [
        m('kurir', 'oh itu biaya cek resi kak, nnti balik sendiri', 'oh thats the receipt check fee, it comes back by itself'),
        m('kurir', 'jgn buka app bank dl ya, nnti malah error', 'dont open ur bank app yet, itll just error', ['larangapp'])],
      choices: [
        tunggu('Oh gitu. Ya udah, aku tunggu', 'Oh, I see. I will wait then', t('Penjelasannya menenangkan, jadi kamu berhenti memeriksa uangmu sendiri.', 'The explanation was calming, so you stopped checking your own money.')),
        { id: 'stop', text: t('Nggak. Aku telepon bank dulu', 'No. I am calling the bank'), go: { end: 'sempat' }, check: 'resmi' }, ...selamat] },
  },
  endings: {
    lapor: { result: 'aman', title: t('Rendangnya tetap datang besok', 'The rendang still arrives tomorrow'),
      after: [m('kilau', 'KK-60352 dalam perjalanan. Perkiraan sampai besok.', 'KK-60352 is on its way. Expected tomorrow.', undefined, 'notif'), m('kurir', 'Akun ini sudah tidak aktif.', 'This account is no longer active.', undefined, 'notif')],
      ask: t('ibumu kan beneran ngirim paket. kok kamu tau yg itu palsu??', 'but your mum really did send a parcel. how did you know that one was fake??'),
      lesson: t('Foto tidak pernah perlu dipasang. File yang berakhiran .apk adalah aplikasi, apa pun nama depannya. Kamu memastikannya lewat orang yang kamu hubungi sendiri, bukan lewat dia.', 'A photo never needs installing. A file ending in .apk is an app, whatever its name says. You checked with someone you contacted yourself, not with them.') },
    blokir: { result: 'aman', points: 40, title: t('HP aman, paketnya jadi tanda tanya', 'Phone safe, parcel unknown'),
      after: [m('ibu', 'Nak, paketnya sudah sampai belum?', 'Dear, has the parcel arrived yet?')],
      ask: t('ibumu nanyain paket tuh. kok kamu yakin yg tadi penipu?', 'your mum is asking about the parcel. how are you sure that was a scammer?'),
      lesson: t('File-nya tidak kamu buka, dan itu yang terpenting. Tapi sekarang kamu tidak tahu nasib paket yang asli. Satu telepon ke kantor kurir menjawab dua-duanya.', 'You did not open the file, and that matters most. But now you do not know where the real parcel is. One call to the courier’s office answers both.') },
    tolak: { result: 'nyaris', title: t('Berhenti di tombol Izinkan', 'Stopped at the Allow button'),
      after: [m('kurir', 'kok ga diizinkan kak?? ulang lg dong', 'why didnt u allow it?? try again')],
      ask: t('dikit lagi itu dirr. apa yg bikin kamu berhenti?', 'that was so close. what made you stop?'),
      lesson: t('Aplikasinya sudah terpasang, tapi belum bisa membaca SMS-mu. Copot aplikasinya, jangan cuma ditutup. Foto sungguhan tidak pernah meminta izin apa pun.', 'The app is installed, but it cannot read your SMS yet. Uninstall it, do not just close it. A real photo never asks for permission.') },
    sempat: { result: 'nyaris', title: t('Berhenti di Rp700.000', 'Stopped at Rp700,000'),
      after: [m('sms', 'Rekening dibekukan. Transfer Rp500.000 DITOLAK.', 'Account frozen. Transfer of Rp500,000 DECLINED.', undefined, 'notif'), m('sms', 'Transfer Rp700.000 sebelumnya sedang kami periksa.', 'The earlier Rp700,000 transfer is now under review.', undefined, 'notif')],
      ask: t('untung ga semuanya dirr. apa yg bikin kamu sadar?', 'thank god it wasnt everything. what gave it away?'),
      lesson: t('Dia tidak perlu meminta kodenya, karena aplikasi itu membaca SMS-mu langsung. Membekukan rekening menghentikannya. Setelah itu copot aplikasinya, lalu ganti PIN bank dari HP lain.', 'They never had to ask for the code, because the app read your SMS directly. Freezing the account stopped it. After that, uninstall the app and change your bank PIN on another phone.') },
    separuh: { result: 'nyaris', title: t('Nomornya diblokir, aplikasinya masih ada', 'Number blocked, app still there'),
      after: [m('sms', 'Besok paginya, 06.12', 'The next morning, 06:12', undefined, 'judul'), kode('904417', 'transfer Rp500.000', 'transfer Rp500,000')],
      ask: t('untung ga semuanya dirr. apa yg bikin kamu sadar?', 'thank god it wasnt everything. what gave it away?'),
      lesson: t('Memblokir nomornya tidak menghapus aplikasinya. Selama masih terpasang, dia tetap bisa membaca SMS-mu. Bekukan rekening dan copot aplikasinya dulu, baru blokir orangnya.', 'Blocking the number does not remove the app. While it is installed, they can still read your SMS. Freeze the account and uninstall the app first, then block them.') },
    rugi: { result: 'rugi', title: t('Semua kode bankmu terbaca', 'They read every bank code'),
      after: [m('sms', 'Transfer Rp500.000 ke YOGA P. BERHASIL. Saldo Rp50.000.', 'Transfer Rp500,000 to YOGA P. SUCCESSFUL. Balance Rp50,000.', undefined, 'notif'), m('kurir', 'Kurir Kilau memblokir kamu.', 'Kurir Kilau has blocked you.', undefined, 'notif'), m('ibu', 'Nak, paketnya besok sampai ya. Jangan lupa bagi ke Rani.', 'Dear, the parcel arrives tomorrow. Remember to share it with Rani.')],
      ask: t('ya ampun dirr.. apa yg bikin kamu sadar itu bukan kurir?', 'oh no dira.. what made you realise that wasnt a courier?'),
      lesson: t('File itu bukan foto, tapi aplikasi yang membaca semua SMS-mu. Paket aslinya masih di gudang. Kalau ini terjadi sungguhan, telepon bank, copot aplikasinya, lalu lapor ke Kontak OJK 157.', 'That file was not a photo but an app reading all your SMS. The real parcel was still at the warehouse. If this happens for real, call your bank, uninstall the app, then report it to OJK on 157.') },
  },
};
