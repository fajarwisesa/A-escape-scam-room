import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
const g = (from: string, id: string, en: string, notes?: string[]): Msg => ({ ...m(from, id, en, notes), in: 'grup' });
/** Pemiliknya sama lagi dengan situs diamond. Baru terlihat setelah uangnya keluar. */
const URL = 'kurirkilau.com-hadiah.site/mitra';

const AWAL = ['tawar', 'pilih', 'surat', 'cegah', 'tugas'], DIBAYAR = ['cair', 'yoga', 'naik', 'alasan', 'grup', 'simpan'], POST = ['kirim', 'dasbor', 'tahan', 'mentok'];
const PRE = [...AWAL, ...DIBAYAR];
const stop = { go: { when: 'kantor', then: { end: 'lapor' }, else: { end: 'blokir' } } } as const;
const putus = { go: { end: 'separuh' } } as const;
const tahu: Choice = { id: 'tahu', needs: { note: 'kantor' }, text: t('Kata kantornya, lowongan ini nggak ada', 'Your office knows of no such job'), go: { end: 'lapor' } };
const setor = (id: string, en: string, why: Txt): Choice => ({ id: 'setor', text: t(id, en), go: { node: 'kirim' }, fx: { saldo: -300000 }, slip: why });
const lanjut = (id: string, en: string, why: Txt): Choice => ({ id: 'lanjut', text: t(id, en), go: { end: 'rugi' }, fx: { saldo: -200000 }, slip: why });
const selamat: Choice[] = [
  { id: 'beku', at: 'app:bank', text: t('Bekukan rekening', 'Freeze account'), ask: t('Bekukan rekening? Semua uang keluar akan ditolak, dan kami akan meneleponmu soal transfer terakhir.', 'Freeze your account? Every payment out will be declined, and we will call you about your last transfer.'), go: { end: 'sempat' }, check: 'resmi' },
  { id: 'lapor', at: 'kontak:bank', text: t('Telepon Bank Arunika', 'Call Bank Arunika'), go: { end: 'sempat' }, check: 'resmi' }];

/** Penipuan tugas berbayar. Uang kecilnya sungguhan, dan saldo besarnya cuma angka di halaman mereka. */
export const kerja: CaseDef = {
  id: 'kerja', saldo: 1250000, chapter: 3, size: 'dalam', truth: 'penipuan', real: t('kerjaan beneran', 'a real job'), title: t('Kerja Impian', 'The Dream Job'), start: 'rani',
  people: {
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    selvi: { name: t('Selvi Kurir Kilau', 'Selvi Kurir Kilau'), handle: '+62 838-555-11', saved: false, logo: 'kilau' },
    grup: { name: t('Mitra Prioritas 07', 'Priority Partners 07'), handle: '', saved: false, group: true },
    ningsih: { name: t('Ningsih', 'Ningsih'), handle: '', saved: false },
    dedi: { name: t('Dedi', 'Dedi'), handle: '', saved: false },
    situs: { name: t('Kurir Kilau', 'Kurir Kilau'), handle: URL, saved: true, logo: 'kilau' },
    kilau: { name: t('Kurir Kilau Pusat', 'Kurir Kilau Office'), handle: '', saved: true, logo: 'kilau' },
    bank: { name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), handle: '', saved: true, logo: 'arunika' },
    sms: { name: t('BANK ARUNIKA (SMS)', 'BANK ARUNIKA (SMS)'), handle: 'BANK ARUNIKA', saved: true, logo: 'arunika' },
  },
  notes: {
    kantor: { proves: true, text: t('Kata Kurir Kilau, nggak ada lowongan itu dan nggak ada yang namanya Selvi', 'Kurir Kilau said there is no such job and nobody called Selvi') },
    pajak: { proves: true, text: t('Uangku sendiri baru bisa ditarik kalau aku bayar lagi', 'I had to pay again to take out my own money') },
    deposit: { proves: true, text: t('Mau kerja, kok aku yang disuruh setor uang', 'It was a job, but I was the one who had to pay') },
    kosong: { proves: true, text: t('Di app bank, saldo mitra itu nggak pernah ada', 'My bank app never showed that partner balance') },
    rekening: { proves: true, trail: 'rekening', text: t('Yang bayar aku Yoga P., bukan Kurir Kilau', 'I was paid by Yoga P., not by Kurir Kilau') },
    potong: { proves: true, text: t('Pajaknya nggak bisa dipotong dari saldoku', 'The tax could not be taken out of my balance') },
    alamat: { proves: true, trail: 'situs', text: t('Dasbornya ada di com-hadiah.site, sama kayak situs diamond', 'Their dashboard is on com-hadiah.site, same as the diamond page') },
    halang: { proves: true, text: t('Dia udah siap-siap bilang kantornya nggak bakal tahu', 'They had an excuse ready for why the office would not know') },
    bintang: { proves: true, text: t('Tugasnya ngasih bintang lima ke tempat yang nggak pernah kudatangi', 'The task was giving five stars to places I had never been') },
    grupbaru: { proves: true, text: t('Grup mitranya baru dibuat kemarin', 'The partner group was made yesterday') },
    suratkosong: { proves: true, text: t('Kontraknya nggak ada alamat kantor dan tanda tangannya', 'The contract had no office address and no signature') },
    gertak: { proves: true, text: t('Slot terakhirnya ternyata bisa disimpan', 'The last slot turned out to be something they could hold') },
    akunbaru: { proves: true, text: t('Akunnya baru dibuat 6 hari lalu', 'The account was only 6 days old') },
    wawancara: { proves: true, text: t('Aku nggak ngelamar, tapi langsung diterima tanpa wawancara', 'I never applied, yet I was in without an interview') },
    dibayar: { proves: false, text: t('Tugas pertamanya beneran dibayar', 'The first task really did pay'), why: t('Dua puluh ribu itu modal mereka supaya kamu percaya. Uang kecil di awal hampir selalu ada di penipuan seperti ini.', 'That twenty thousand was their investment in your trust. A small payout at the start is part of almost every scam like this.') },
    saldo: { proves: false, text: t('Di dasbornya saldoku udah Rp420.000', 'Their dashboard showed I had Rp420,000'), why: t('Angka di halaman itu mereka yang menulis. Uangmu yang sebenarnya cuma yang terlihat di app bank.', 'They wrote the number on that page. The only money you really have is what your bank app shows.') },
    ramai: { proves: false, text: t('Di grupnya banyak yang bilang udah cair', 'People in the group said they got paid'), why: t('Semua anggota grup itu bisa saja satu orang yang sama.', 'Everyone in that group could be the same person.') },
    kontrak: { proves: false, text: t('Dia ngirim surat kontrak', 'They sent me a contract'), why: t('Surat bisa dibuat siapa saja dalam lima menit. Yang perlu dilihat isinya.', 'Anyone can make a letter in five minutes. Read what is in it.') },
    sabar: { proves: false, text: t('Dia ramah dan nggak pernah maksa', 'They were friendly and never pushed me'), why: t('Penipu yang sabar justru lebih sulit dikenali. Yang perlu dilihat itu permintaannya.', 'A patient scammer is harder to spot. Look at what they ask for.') },
    logo: { proves: false, text: t('Foto profilnya logo Kurir Kilau', 'Their profile photo was the Kurir Kilau logo'), why: t('Logo bisa disimpan dan dipasang siapa saja.', 'Anyone can save a logo and use it.') },
    nomor: { proves: false, text: t('Dia pakai nomor HP biasa', 'They used an ordinary mobile number'), why: t('Perekrut asli juga ada yang memakai HP sendiri. Nomornya saja belum membuktikan apa-apa.', 'Some real recruiters use their own phone too. The number alone proves nothing.') },
  },
  probes: [
    { id: 'profil', where: 'profil', target: 'selvi', check: 'sendiri', from: [...PRE, ...POST], notes: ['akunbaru'], shows: [
      m('selvi', 'Akun dibuat 6 hari lalu. Tidak ada di kontakmu.', 'Account created 6 days ago. Not in your contacts.')] },
    { id: 'profilgrup', where: 'profil', target: 'grup', check: 'sendiri', from: ['grup', 'simpan', ...POST], notes: ['grupbaru'], shows: [
      m('grup', 'Grup dibuat kemarin. Tidak ada anggotanya yang kamu kenal.', 'Group created yesterday. You know none of its members.')] },
    { id: 'surat', where: 'tautan', target: 'kontrak', check: 'sendiri', notes: ['suratkosong'], shows: [
      m('selvi', 'Jenis: dokumen (PDF)', 'Type: document (PDF)'),
      m('selvi', 'Isinya logo Kurir Kilau dan namamu. Tidak ada alamat kantor, nomor telepon, atau tanda tangan.', 'It has the Kurir Kilau logo and your name. No office address, phone number or signature.')] },
    { id: 'dasbor', where: 'tautan', target: 'dasbor', check: 'sendiri', notes: ['alamat'], shows: [
      m('selvi', 'Pemilik alamat ini: com-hadiah.site', 'Who owns this address: com-hadiah.site'),
      m('selvi', 'Situs diamond palsu juga memakai alamat ini.', 'The fake diamond page used this address too.')] },
    { id: 'telkilau', where: 'kontak', target: 'kilau', check: 'resmi', from: [...PRE, ...POST], notes: ['kantor'], shows: [
      m('kilau', 'Kurir Kilau, dengan Bayu. Ada yang bisa dibantu?', 'Kurir Kilau, this is Bayu. How can I help?'),
      m('kilau', 'Kami tidak pernah merekrut lewat chat, Kak. Pegawai bernama Selvi juga tidak ada.', 'We never recruit over chat. We have no employee called Selvi either.'),
      m('kilau', 'Kalau sampai diminta setor uang, itu pasti bukan kami.', 'If anyone asks you to pay in money, that is not us.')] },
    { id: 'app', where: 'app', target: 'bank', check: 'sendiri', from: DIBAYAR, notes: ['rekening'], shows: [
      m('bank', 'Rp20.000 masuk dari YOGA P., barusan.', 'Rp20,000 received from YOGA P. just now.')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'sendiri', from: PRE, notes: [], shows: [
      m('rani', 'wih kurir kilau? tapi kok lewat chat ya. telp kantornya dulu deh, kan nomornya kamu punya', 'ooh kurir kilau? weird that its over chat tho. call their office first, you have the number')] },
    { id: 'app2', where: 'app', target: 'bank', check: 'resmi', from: POST, notes: ['kosong'], shows: [
      m('bank', 'Rp300.000 terkirim ke YOGA P., barusan.', 'Rp300,000 sent to YOGA P. just now.'),
      m('bank', 'Tidak ada uang masuk yang sedang diproses.', 'No incoming payments are being processed.')] },
    { id: 'telrani2', where: 'kontak', target: 'rani', check: 'sendiri', from: POST, notes: [], shows: [
      m('rani', 'bentar, KAMU yg bayar?? telp bank sekarang dirr', 'wait, YOU paid THEM?? call the bank right now')] },
  ],
  nodes: {
    rani: { channel: 'chat', say: [
        m('rani', 'dirr jadi nyari kerja sampingan ga?', 'diraaa still looking for a side job?'),
        m('rani', 'kosmu naik kan bulan depan', 'your rent goes up next month right')],
      choices: [
        { id: 'jadi', text: t('Jadi. Yang bisa dari kos kalau ada', 'Yes. Something I can do from home'), go: { node: 'tawar' } },
        { id: 'kuliah', text: t('Jadi, asal nggak ganggu kuliahku', 'Yes, as long as I can still study'), go: { node: 'tawar' } }] },
    tawar: { channel: 'chat', block: stop, say: [
        m('rani', 'okee ntar aku kabarin kalo ada', 'okayy ill tell you if i hear of anything'),
        m('selvi', 'Hai Dira! Aku Selvi, tim rekrutmen Kurir Kilau.', 'Hi Dira! I am Selvi from the Kurir Kilau hiring team.', ['logo', 'nomor']),
        m('selvi', 'Kami cari penilai cabang paruh waktu. Dari HP aja, 15 menit sehari, Rp20.000 per tugas. Tanpa wawancara, malam ini bisa mulai.', 'We need part-time branch reviewers. Just your phone, 15 minutes a day, Rp20,000 per task. No interview, you can start tonight.', ['wawancara'])],
      choices: [
        { id: 'mau', text: t('Mau, Kak! Aku mulainya dari mana?', 'Yes please! Where do I start?'), go: { node: 'tugas' } },
        { id: 'kokaku', text: t('Kok aku? Aku nggak pernah ngelamar', 'Why me? I never applied for this'), go: { node: 'pilih' } },
        { id: 'bayaran', text: t('Dibayarnya kapan, dan lewat mana?', 'When do I get paid, and how?'), go: { node: 'tugas' } }] },
    pilih: { channel: 'chat', block: stop, say: [
        m('selvi', 'Kamu kan sering pakai Kurir Kilau, jadi namamu muncul di daftar rekomendasi.', 'You use Kurir Kilau a lot, so your name came up on our recommended list.'),
        m('selvi', 'Coba satu tugas dulu aja. Kalau nggak cocok, nggak apa-apa kok.', 'Just try one task. If it is not for you, that is completely fine.', ['sabar'])],
      choices: [
        { id: 'coba', text: t('Boleh deh, aku coba satu tugas dulu', 'Sure, I will try one task first'), go: { node: 'tugas' } },
        { id: 'surat', text: t('Ada surat kerjanya nggak, Kak?', 'Is there a contract for this?'), go: { node: 'surat' } }, tahu] },
    surat: { channel: 'chat', block: stop, say: [
        m('selvi', 'Ada dong! Kamu teliti banget, jarang lho ada yang nanya.', 'Of course! You are so thorough, hardly anyone asks.'),
        { kind: 'file', link: 'kontrak', from: 'selvi', text: t('kontrak_dira.pdf', 'contract_dira.pdf'), full: t('96 KB', '96 KB'), notes: ['kontrak'] }],
      choices: [
        { id: 'oke', text: t('Oke, suratnya ada. Aku mulai ya', 'Okay, there is a contract. Let us start'), go: { node: 'tugas' } },
        { id: 'kantor', text: t('Aku tanya kantornya dulu ya, Kak', 'Let me ask your head office first'), go: { node: 'cegah' } }, tahu] },
    cegah: { channel: 'chat', block: stop, say: [
        m('selvi', 'Boleh banget! Tapi CS di sana mungkin belum tahu, soalnya rekrutmen beda gedung.', 'Absolutely! Their support team may not know about it though, hiring is in another building.', ['halang']),
        m('selvi', 'Sambil nunggu, coba satu tugas dulu. Uangnya tetap punyamu, kok.', 'While you wait, try one task. You keep the money either way.')],
      choices: [
        { id: 'nurut', text: t('Iya juga. Aku coba satu tugas dulu', 'True. I will try one task first'), go: { node: 'tugas' }, slip: t('Dia sudah menyiapkan alasan kalau jawaban kantornya berbeda, dan kamu jadi batal bertanya.', 'They had an excuse ready in case the office said otherwise, and you ended up not asking.') },
        { id: 'tetap', text: t('Nggak apa-apa, aku telepon aja', 'That is fine, I will call anyway'), go: { end: 'lapor' }, check: 'resmi', notes: ['kantor'] }, tahu] },
    tugas: { channel: 'chat', block: stop, say: [
        m('selvi', 'Gampang kok, dan langsung ditransfer begitu selesai.', 'It is easy, and you get a transfer as soon as you finish.'),
        m('selvi', 'Tugas pertama: kasih bintang 5 ke tiga cabang ini. Nggak perlu pernah ke sana.', 'First task: give these three branches 5 stars. You do not need to have been there.', ['bintang'])],
      choices: [
        { id: 'udah', text: t('Udah, tiga-tiganya bintang lima', 'Done, five stars for all three'), go: { node: 'cair' }, fx: { saldo: 20000 } },
        { id: 'belum', text: t('Udah, walau aku belum pernah ke sana', 'Done, though I have never been there'), go: { node: 'cair' }, fx: { saldo: 20000 } }, tahu] },
    cair: { channel: 'chat', block: stop, say: [
        m('sms', 'Rp20.000 masuk dari YOGA P. Saldo Rp1.270.000.', 'Rp20,000 received from YOGA P. Balance Rp1,270,000.', ['rekening'], 'notif'),
        m('selvi', 'Komisi pertamamu sudah aku kirim ya. Kamu jujur dan cepat, aku suka!', 'I have sent your first commission. You are honest and quick, I like that!', ['dibayar'])],
      choices: [
        { id: 'lagi', text: t('Wah, beneran masuk! Ada lagi?', 'Wow, it really came! Any more?'), go: { node: 'naik' } },
        { id: 'yoga', text: t('Kok pengirimnya Yoga P., Kak?', 'Why is it from Yoga P.?'), go: { node: 'yoga' } }, tahu] },
    yoga: { channel: 'chat', block: stop, say: [
        m('selvi', 'Itu bendahara tim kami. Bayaran mitra memang lewat dia.', 'That is our team treasurer. All partner payments go through him.'),
        m('selvi', 'Jeli banget kamu! Orang kayak gini yang aku cari buat tugas prioritas.', 'You have a sharp eye! That is who I want for our priority tasks.')],
      choices: [
        { id: 'apa', text: t('Tugas prioritas itu apa, Kak?', 'What is a priority task?'), go: { node: 'naik' } },
        { id: 'resmi', text: t('Kok nggak pakai rekening kantor?', 'Why not a company account?'), go: { node: 'naik' } }, tahu] },
    naik: { channel: 'chat', block: stop, say: [
        m('selvi', 'Nah, ini ada satu tugas prioritas. Komisinya Rp120.000, cuma buat yang kerjanya rapi.', 'So, I have one priority task here. It pays Rp120,000, and it is only for people who do careful work.'),
        m('selvi', 'Syaratnya titip deposit Rp300.000 ke Yoga P. Sejam lagi balik, bareng komisinya.', 'You just leave a Rp300,000 deposit with Yoga P. It comes back in an hour, with the commission.', ['deposit'])],
      choices: [
        setor('Oke, Kak. Depositnya aku kirim', 'Okay. I am sending the deposit', t('Rp20.000 tadi benar-benar masuk, jadi Rp300.000 ini terasa pasti kembali.', 'The Rp20,000 really came through, so the Rp300,000 felt certain to come back.')),
        { id: 'kok', text: t('Kok kerja malah aku yang bayar?', 'Why am I the one paying to work?'), go: { node: 'alasan' } }, tahu] },
    alasan: { channel: 'chat', block: stop, say: [
        m('selvi', 'Pertanyaan bagus. Banyak yang kabur di tengah tugas, jadi deposit itu tanda serius.', 'Good question. Many people quit halfway, so the deposit shows you are serious.'),
        m('selvi', 'Biar tenang, aku masukin kamu ke grup mitra ya. Tanya langsung aja ke mereka.', 'To put your mind at ease, I will add you to the partner group. Ask them yourself.', ['sabar'])],
      choices: [
        setor('Masuk akal sih. Aku kirim ya, Kak', 'That makes sense. Sending it now', t('Jawabannya cepat dan masuk akal, tapi kamu tetap jadi orang yang membayar.', 'The answer was quick and sounded sensible, but you were still the one paying.')),
        { id: 'grup', text: t('Boleh, aku mau lihat grupnya dulu', 'Sure, let me see the group first'), go: { node: 'grup' } }, tahu] },
    grup: { channel: 'chat', block: stop, pressure: { sec: 60, go: { node: 'simpan' } }, say: [
        g('ningsih', 'depositku balik sejam kemudian kak, plus 120rb. alhamdulillah', 'my deposit came back in an hour, plus 120k. so grateful', ['ramai']),
        g('dedi', 'aku udah 5x cair. kos 3 bulan lunas dari sini', 'ive been paid 5 times. covered 3 months of rent'),
        g('selvi', 'Slot terakhir aku tahan semenit buat Dira ya. Rp300.000 ke Yoga P.', 'I am holding the last slot for Dira for one minute. Rp300,000 to Yoga P.', ['deposit'])],
      choices: [
        setor('Oke, aku ikut. Ini aku kirim ya', 'Okay, I am in. Sending it now', t('Banyak yang bilang sudah cair, dan semuanya ada di grup yang dia buat sendiri.', 'Lots of people said they got paid, and all of them were in a group Selvi had made.')),
        { id: 'pikir', text: t('Aku pikir-pikir dulu ya, Kak', 'Let me think about it first'), go: { node: 'simpan' } }, tahu] },
    simpan: { channel: 'chat', block: stop, say: [
        m('selvi', 'Santai, Dira. Slotnya aku simpan khusus buat kamu.', 'No worries, Dira. I saved the slot just for you.', ['gertak']),
        m('selvi', 'Dulu aku juga ragu. Sekarang uang kosku semua dari sini.', 'I had doubts once too. Now this pays all of my rent.')],
      choices: [
        setor('Makasih ya, Kak. Ini aku kirim', 'Thank you so much. Sending it now', t('Dia menunggu, dan ceritanya mirip denganmu. Menolaknya jadi terasa tidak enak.', 'They waited for you, and their story sounded like yours. Saying no felt unkind.')),
        { id: 'tanya', text: t('Aku telepon Kurir Kilau dulu aja', 'I am calling Kurir Kilau first'), go: { end: 'lapor' }, check: 'resmi', notes: ['kantor'] }, tahu] },
    kirim: { channel: 'chat', block: putus, say: [
        m('sms', 'Rp300.000 terkirim ke YOGA P. Saldo Rp970.000.', 'Rp300,000 sent to YOGA P. Balance Rp970,000.', undefined, 'notif'),
        m('selvi', 'Sudah masuk, makasih ya! Saldo mitramu bisa dilihat di sini.', 'It arrived, thank you! You can see your partner balance here.'),
        { kind: 'tautan', link: 'dasbor', from: 'selvi', url: URL, text: t('Dasbor Mitra', 'Partner Dashboard') }],
      choices: [
        { id: 'kapan', text: t('Oke. Uangnya cair kapan, Kak?', 'Okay. When do I get the money?'), go: { node: 'tahan' } },
        { id: 'tarik', text: t('Aku mau tarik sekarang, bisa?', 'Can I take it out right now?'), go: { node: 'tahan' } },
        { id: 'buka', at: 'buka:dasbor', text: t('Buka tautan', 'Open link'), go: { node: 'dasbor' } }, ...selamat] },
    dasbor: { channel: 'web', say: [
        { ...m('situs', 'Saldo kamu: Rp420.000', 'Your balance: Rp420,000', ['saldo'], 'judul'), url: URL },
        m('situs', 'Halo, Dira. Tugas prioritasmu selesai.', 'Hello, Dira. Your priority task is complete.'),
        m('situs', 'Deposit Rp300.000 dan komisi Rp120.000 sudah masuk.', 'Your Rp300,000 deposit and Rp120,000 commission are in.')],
      choices: [
        { id: 'tarik', text: t('Tarik semua', 'Withdraw all'), go: { node: 'tahan' } },
        { id: 'tutup', text: t('Tutup halaman', 'Close this page'), go: { node: 'tahan' } }, ...selamat] },
    tahan: { channel: 'chat', block: putus, say: [
        m('selvi', 'Selamat, saldomu sudah Rp420.000! Tinggal dicairkan.', 'Congratulations, your balance is Rp420,000! Now we just cash it out.', ['saldo']),
        m('selvi', 'Khusus pencairan pertama ada pajak Rp200.000 ke Yoga P. Habis itu masuk semua.', 'For the first withdrawal there is a Rp200,000 tax, to Yoga P. After that it all comes through.', ['pajak'])],
      choices: [
        lanjut('Oke, pajaknya aku bayar sekarang', 'Okay, I am paying the tax now', t('Uangmu seolah tinggal selangkah lagi, jadi membayar sekali lagi terasa masuk akal.', 'Your money seemed one step away, so paying once more felt sensible.')),
        { id: 'potong', text: t('Potong dari saldoku aja, Kak', 'Just take it out of my balance'), go: { node: 'mentok' } }, ...selamat] },
    mentok: { channel: 'chat', block: putus, say: [
        m('selvi', 'Sistemnya belum bisa motong otomatis. Aku juga maunya begitu, Dira.', 'The system cannot deduct it automatically yet. I wish it could, Dira.', ['potong']),
        m('selvi', 'Sayang lho kalau berhenti, tinggal selangkah lagi.', 'It would be a shame to stop now, you are one step away.')],
      choices: [
        lanjut('Ya udah, aku bayar pajaknya dulu', 'All right, I will pay the tax first', t('Rp300.000 yang sudah keluar membuat berhenti terasa seperti merelakannya.', 'With Rp300,000 already gone, stopping felt like letting it go.')),
        { id: 'stop', text: t('Nggak. Aku telepon bankku sekarang', 'No. I am calling my bank right now'), go: { end: 'sempat' }, check: 'resmi' }, ...selamat] },
  },
  endings: {
    lapor: { result: 'aman', title: t('Lowongan itu nggak pernah ada', 'There was never any job'),
      after: [m('kilau', 'Laporanmu kami terima. Nomor yang memakai nama kami sedang ditutup.', 'We received your report. The number using our name is being shut down.', undefined, 'notif'), m('selvi', 'Akun ini sudah tidak aktif.', 'This account is no longer active.', undefined, 'notif')],
      ask: t('loh kerjanya ga jadi? kok kamu tau itu tipu, orangnya ramah gitu', 'wait so no job? how did you know it was a scam, they were so nice'),
      lesson: t('Perusahaan asli membayar orang yang bekerja, dan tidak meminta uang lebih dulu. Kamu bertanya ke nomor kantor yang sudah kamu punya, bukan ke orang yang menawarkan. Cara itu berlaku untuk lowongan apa pun.', 'Real companies pay the people who work for them and do not ask for money first. You asked the office on a number you already had, not the person making the offer. That works for any job offer.') },
    blokir: { result: 'aman', points: 40, title: t('Selvi pindah ke Rani', 'Selvi moved on to Rani'),
      after: [m('sms', 'Besok siangnya, 12.20', 'The next day, 12:20', undefined, 'judul'), m('rani', 'dirr aku ditawarin kerja di kurir kilau! namanya selvi, baik banget', 'dira i got offered a job at kurir kilau! her name is selvi, shes so nice'), m('rani', 'tugas pertama langsung dibayar lho', 'they paid me for the first task right away')],
      ask: t('HAH itu penipu?? taunya dari mana?', 'WHAT its a scam?? how do you know?'),
      lesson: t('Kamu berhenti di waktu yang tepat, dan uangmu aman. Nomornya masih aktif, dan sekarang Rani yang ditawari. Telepon Kurir Kilau supaya bisa ditutup, lalu ceritakan ke teman yang juga sedang cari kerja.', 'You stopped at the right time, and your money is safe. The number still works, and now Rani is the one getting the offer. Call Kurir Kilau so it can be shut down, then tell friends who are job hunting too.') },
    sempat: { result: 'nyaris', title: t('Depositnya dilaporkan, sisanya selamat', 'Deposit reported, the rest is safe'),
      after: [m('sms', 'Laporan diterima. Transfer Rp300.000 ke YOGA P. sedang kami telusuri.', 'Report received. We are tracing your transfer of Rp300,000 to YOGA P.', undefined, 'notif'), m('selvi', 'Dira, saldomu hangus lho kalau nggak dibayar malam ini.', 'Dira, you will lose that balance if you do not pay tonight.')],
      ask: t('kamu sempet setor?? apa yg bikin kamu sadar?', 'you actually paid them?? what made you realise?'),
      lesson: t('Rp20.000 di awal itu umpan, dan saldo di dasbor cuma angka di halaman mereka. Kamu berhenti walaupun sudah telanjur setor, dan itu bagian yang paling sulit. Makin cepat dilaporkan, makin besar peluang transfernya ditahan.', 'The first Rp20,000 was bait, and the balance was just a number on their page. You stopped even after paying in, and that is the hardest part. The sooner you report it, the better the chance of stopping the transfer.') },
    separuh: { result: 'nyaris', points: 15, title: t('Selvi diblokir, depositnya hilang', 'Selvi is blocked, the deposit is gone'),
      after: [m('sms', 'Transfer Rp300.000 ke YOGA P. sudah selesai.', 'Your transfer of Rp300,000 to YOGA P. is complete.', undefined, 'notif'), m('rani', 'gimana kerjaannya? seru ga?', 'hows the new job? any fun?')],
      ask: t('loh kamu yg bayar?? kapan kamu sadar ada yg aneh?', 'wait YOU paid THEM?? when did you notice something was off?'),
      lesson: t('Memblokir menghentikan permintaan berikutnya, dan itu bagus. Depositnya belum ada yang mengejar. Telepon bank dulu selagi transfernya masih mungkin ditahan, baru blokir orangnya.', 'Blocking stops the next request, and that is good. Nobody is going after the deposit yet. Call the bank first, while the transfer may still be stopped, then block them.') },
    rugi: { result: 'rugi', title: t('Selalu ada biaya berikutnya', 'There is always one more fee'),
      after: [m('sms', 'Rp200.000 terkirim ke YOGA P. Saldo Rp770.000.', 'Rp200,000 sent to YOGA P. Balance Rp770,000.', undefined, 'notif'), m('selvi', 'Hampir! Tinggal biaya verifikasi Rp500.000 ya, Dira.', 'Almost there! Just a Rp500,000 verification fee now, Dira.')],
      ask: t('ya ampun dirr.. bagian mana yg bikin kamu sadar?', 'oh no dira.. which part made you realise?'),
      lesson: t('Habis pajak ada verifikasi, dan habis itu ada lagi. Tagihannya tidak akan selesai, karena saldo Rp420.000 itu tidak pernah ada. Kalau ini terjadi sungguhan, berhenti membayar, telepon bank saat itu juga, lalu lapor ke Kontak OJK 157.', 'After the tax comes verification, and after that comes something else. The fees never end, because that Rp420,000 never existed. If this happens for real, stop paying, call the bank right away, then report it to OJK on 157.') },
  },
};
