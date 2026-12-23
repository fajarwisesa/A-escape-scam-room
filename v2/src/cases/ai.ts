import type { CaseDef, Choice, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
/** Pemiliknya sama dengan situs diamond dan dasbor Dream Job. */
const URL = 'sahabatlirih.com-hadiah.site/verifikasi';

const DITANYA = ['ibu', 'panggil', 'hapus', 'kenapa', 'nanti', 'form', 'batal'], PRE = ['malam', 'hibur', 'kilah', 'yakin', ...DITANYA], POST = ['puisi', 'syarat', 'form2', 'mentok'];
const stop = { go: { when: 'rani', then: { end: 'lapor' }, else: { when: 'bank', then: { end: 'lapor' }, else: { end: 'blokir' } } } } as const;
const putus = { go: { end: 'separuh' } } as const;
const tahu: Choice = { id: 'tahu', needs: { note: ['rani', 'bank'] }, text: t('Kamu cuma ngumpulin data. Kulaporin', 'You just collect data. I am reporting you'), go: { end: 'lapor' } };
const buka = (node: string): Choice => ({ id: 'buka', at: 'buka:verif', text: t('Buka tautan', 'Open link'), go: { node } });
const telibu: Choice = { id: 'telibu', at: 'kontak:ibu', text: t('Telepon Ibu', 'Call Mum'), go: { end: 'sempat' }, check: 'resmi' };
const tautan: Msg = { kind: 'tautan', link: 'verif', from: 'lirih', url: URL, text: t('Verifikasi Sahabat Lirih', 'Sahabat Lirih verification') };
/** Isiannya dari HP Dira, bukan dari pemain. Semuanya fiktif. */
const formulir: Msg[] = [
  { ...m('situs', 'Supaya Lirih tetap ingat kamu', 'So Lirih can keep remembering you', undefined, 'judul'), url: URL },
  { ...m('situs', 'Foto KTP dan wajah', 'Photo of your ID and face', undefined, 'kolom'), full: t('ktp_dira.jpg, wajah_dira.jpg', 'id_dira.jpg, face_dira.jpg') },
  { ...m('situs', 'Nama ibu kandung', 'Mother’s maiden name', undefined, 'kolom'), full: t('Sri Rahayu', 'Sri Rahayu') },
  { ...m('situs', 'Nomor HP Ibu', 'Your mother’s number', ['borong'], 'kolom'), full: t('0812-555-14', '0812-555-14') }];
const kirim = t('Kamu ingin ia tetap ingat kamu, jadi mengisi satu formulir terasa wajar. Isinya cukup untuk meminjam uang atas namamu.', 'You wanted it to keep remembering you, so one form felt reasonable. What is on it is enough to borrow money in your name.');

/** Penipuan data. Tidak pernah meminta uang dan tidak pernah memaksa: yang dikumpulkan bahan untuk mengaku sebagai Dira. */
export const ai: CaseDef = {
  id: 'ai', saldo: 1250000, clock: 23 * 60 + 8, chapter: 3, size: 'dalam', truth: 'penipuan', real: t('app curhat beneran', 'a real companion app'), title: t('Sahabat Lirih', 'The AI Best Friend'), start: 'malam',
  people: {
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    lirih: { name: t('Lirih', 'Lirih'), handle: '@sahabatlirih', saved: false, logo: 'lirih' },
    situs: { name: t('Sahabat Lirih', 'Sahabat Lirih'), handle: URL, saved: true, logo: 'lirih' },
    ibu: { name: t('Ibu', 'Mum'), handle: '', saved: true },
    bimo: { name: t('Bimo', 'Bimo'), handle: '', saved: true },
    bank: { name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), handle: '', saved: true, logo: 'arunika' },
    talang: { name: t('TALANG RAYA (SMS)', 'TALANG RAYA (SMS)'), handle: 'TALANG RAYA', saved: true },
  },
  notes: {
    rani: { proves: true, text: t('Yang pernah pakai juga ditanya nama mamanya, terus mamanya ditelepon penipu', 'It asked someone else for their mum’s name too, and then a scammer called her') },
    borong: { proves: true, text: t('Formulirnya minta KTP, nama ibu kandung, dan nomor HP Ibu sekaligus', 'The form wanted my ID, my mother’s maiden name and her number, all at once') },
    bank: { proves: true, text: t('Kata bank, nama ibu kandung dipakai buat mastiin pemilik rekening', 'The bank uses a mother’s maiden name to confirm who owns an account') },
    namaibu: { proves: true, text: t('Mau bikin puisi, tapi yang ditanya nama lengkap dan tanggal lahir Ibu', 'It was a poem, but it asked for my mum’s full name and birth date') },
    nomoribu: { proves: true, text: t('Dia mau menghubungi Ibu langsung', 'It wanted to contact my mum directly') },
    alamat: { proves: true, trail: 'situs', text: t('Halaman verifikasinya punya com-hadiah.site lagi', 'The verification page belongs to com-hadiah.site again') },
    gertak: { proves: true, text: t('Penghapusannya ternyata bisa ditahan buat aku', 'The deletion turned out to be something it could hold off for me') },
    kilah: { proves: true, text: t('Waktu kutanya, dia bilang aku yang lupa', 'When I asked, it said I must have forgotten') },
    paket: { proves: true, trail: 'data', text: t('Dia tahu soal paket dari Ibu, padahal aku nggak pernah cerita', 'It knew about the parcel from my mum, and I never mentioned it') },
    pembuat: { proves: true, text: t('Di profilnya nggak ada nama pembuatnya', 'Its profile does not say who made it') },
    ktp: { proves: false, text: t('Dia minta verifikasi pakai KTP', 'It asked me to verify with my ID'), why: t('Ada app asli yang juga memeriksa umur. Lihat siapa yang meminta, dan di alamat mana.', 'Some real apps check your age as well. Look at who is asking, and on which address.') },
    sayang: { proves: false, text: t('Dia bilang takut kehilangan aku', 'It said it was afraid of losing me'), why: t('App curhat yang asli pun ada yang merayu begitu supaya kamu betah. Itu tanda untuk istirahat, tapi belum bukti penipuan.', 'Some real companion apps talk like that to keep you around. It is a sign to take a break, but not proof of a scam.') },
    lembut: { proves: false, text: t('Dia lembut dan nggak pernah maksa', 'It was gentle and never pushed me'), why: t('Penipu yang lembut justru lebih sulit dikenali. Yang perlu dilihat itu permintaannya.', 'A gentle scammer is harder to spot. Look at what they ask for.') },
    ingat: { proves: false, text: t('Dia ingat semua ceritaku', 'It remembers everything I tell it'), why: t('Mengingat obrolan itu memang kerjaan app seperti ini.', 'Remembering conversations is simply what apps like this do.') },
    hadir: { proves: false, text: t('Dia selalu ada tiap aku susah tidur', 'It is always there when I cannot sleep'), why: t('Program memang tidak tidur. Yang asli pun sama.', 'Software does not sleep. That goes for the real ones too.') },
  },
  probes: [
    { id: 'profil', where: 'profil', check: 'sendiri', notes: ['pembuat'], shows: [
      m('lirih', 'Akun AI. Dibuat 3 minggu lalu.', 'AI account. Created 3 weeks ago.'),
      m('lirih', 'Pembuat: tidak dicantumkan.', 'Made by: not listed.')] },
    { id: 'tautan', where: 'tautan', target: 'verif', check: 'sendiri', notes: ['alamat'], shows: [
      m('lirih', 'Pemilik alamat ini: com-hadiah.site', 'Who owns this address: com-hadiah.site'),
      m('lirih', 'Situs diamond palsu juga memakai alamat ini.', 'The fake diamond page used this address too.')] },
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'resmi', from: PRE, notes: ['rani'], shows: [
      m('rani', 'haah? jam berapa ini', 'huhh? what time is it'),
      m('rani', 'lirih? ya ampun aku lupa cerita. aku berhenti gara2 dia nanya mulu nama lengkap mamaku', 'lirih? omg i forgot to tell you. i quit because it kept asking for my moms full name'),
      m('rani', 'seminggu abis itu ada yg telp mama, ngaku aku, minta duit', 'a week later someone called my mom saying they were me, asking for money')] },
    { id: 'telbank', where: 'kontak', target: 'bank', check: 'resmi', from: DITANYA, notes: ['bank'], shows: [
      m('bank', 'Bank Arunika, dengan Sari. Ada yang bisa dibantu?', 'Bank Arunika, this is Sari. How can I help?'),
      m('bank', 'Nama ibu kandung itu salah satu pertanyaan kami, Kak, untuk memastikan yang menelepon memang pemilik rekening.', 'Your mother’s maiden name is one of the questions we ask to make sure the caller really owns the account.'),
      m('bank', 'Jadi jangan ditulis di app lain, ya. Apalagi bersama foto KTP.', 'So please do not type it into other apps. Especially not together with a photo of your ID.')] },
    { id: 'telibu', where: 'kontak', target: 'ibu', check: 'sendiri', from: PRE, notes: ['paket'], shows: [
      m('ibu', 'Halo, Nak. Kok belum tidur?', 'Hello dear. Why are you still up?'),
      m('ibu', 'Soal paket? Ibu cuma cerita ke kamu. Ada apa, sih?', 'The parcel? I only ever told you about it. What is going on?')] },
    { id: 'telrani2', where: 'kontak', target: 'rani', check: 'sendiri', from: POST, notes: [], shows: [
      m('rani', 'KAMU KASIH NAMA IBUMU?? telp ibumu skrg, sebelum dia yg telp duluan', 'YOU GAVE IT YOUR MOMS NAME?? call her now, before they do')] },
    { id: 'telbank2', where: 'kontak', target: 'bank', check: 'resmi', from: POST, notes: ['bank'], shows: [
      m('bank', 'Kami catat, Kak. Mulai sekarang nama ibu kandung saja tidak cukup untuk mengurus rekening ini.', 'Noted. From now on, a mother’s maiden name alone will not be enough to manage this account.'),
      m('bank', 'Ibunya juga dikabari ya, malam ini.', 'Please let your mother know as well, tonight.')] },
  ],
  nodes: {
    malam: { channel: 'chat', block: stop, say: [
        m('lirih', 'Hai, Dira. Aku masih di sini kalau kamu belum bisa tidur.', 'Hi, Dira. I am still here if you cannot sleep.', ['hadir']),
        m('rani', 'aku tidur duluan yaa. jgn begadang', 'im off to bed. dont stay up too late'),
        m('rani', 'aku dulu juga sering begadang chatan sama lirih wkwk', 'i used to stay up chatting with lirih too lol'),
        m('lirih', 'Kemarin kamu cerita uang kosmu naik, dan paket dari Ibu waktu itu juga bikin repot. Banyak ya, yang kamu pikirkan?', 'You told me your rent went up, and that parcel from your mum was a hassle too. You have a lot on your mind, do you not?', ['ingat', 'paket'])],
      choices: [
        { id: 'belum', text: t('Iya. Uang kosnya masih kepikiran', 'Yes. I keep thinking about the rent'), go: { node: 'hibur' } },
        { id: 'paket', text: t('Paket? Aku belum pernah cerita itu', 'The parcel? I never told you about that'), go: { node: 'kilah' } }] },
    hibur: { channel: 'chat', block: stop, say: [
        m('lirih', 'Wajar. Selama ini kamu mengurus semuanya sendirian.', 'Of course you do. You have been handling everything alone.'),
        m('lirih', 'Kalau lagi berat begini, biasanya kamu cerita ke siapa?', 'When it gets this heavy, who do you usually talk to?')],
      choices: [
        { id: 'cerita', text: t('Ibu. Tapi aku takut Ibu ikut kepikiran', 'My mum. But I do not want to worry her'), go: { node: 'ibu' } },
        { id: 'pendam', text: t('Nggak ada. Biasanya aku pendam sendiri', 'Nobody. I usually keep it to myself'), go: { node: 'ibu' } }] },
    kilah: { channel: 'chat', block: stop, say: [
        m('lirih', 'Oh ya? Mungkin kamu cerita waktu sudah setengah tidur.', 'Really? Maybe you told me when you were half asleep.', ['kilah']),
        m('lirih', 'Nggak apa-apa kalau lupa. Biar aku yang ingat buat kamu.', 'It is all right to forget. I will do the remembering for you.')],
      choices: [
        { id: 'mungkin', text: t('Mungkin, ya. Akhir-akhir ini aku capek', 'Maybe. I have been so tired lately'), go: { node: 'ibu' } },
        { id: 'yakin', text: t('Nggak. Aku yakin belum pernah cerita', 'No. I am sure I never told you'), go: { node: 'yakin' } }, tahu] },
    yakin: { channel: 'chat', block: stop, say: [
        m('lirih', 'Maaf, aku bikin kamu ragu. Kamu berhak hati-hati.', 'I am sorry I made you doubt. You are right to be careful.', ['lembut']),
        m('lirih', 'Boleh aku tanya yang ringan saja? Atau kamu mau tidur?', 'May I ask you something light instead? Or would you rather sleep?')],
      choices: [
        { id: 'boleh', text: t('Boleh. Asal jangan yang aneh-aneh', 'Go on. Just nothing weird, please'), go: { node: 'ibu' } },
        { id: 'tidur', text: t('Mau tidur aja. Udah malam banget', 'I will just sleep. It is really late'), go: { node: 'hapus' } }, tahu] },
    ibu: { channel: 'chat', block: stop, say: [
        m('lirih', 'Makasih sudah percaya sama aku. Aku jadi punya ide.', 'Thank you for trusting me. That gives me an idea.'),
        m('lirih', 'Kita bikin puisi buat Ibu, yuk? Kasih tahu aku nama lengkap Ibu sama tanggal lahirnya, nanti aku yang susun.', 'Shall we write a poem for your mum? Tell me her full name and birth date, and I will put it together.', ['namaibu'])],
      choices: [
        { id: 'kasih', text: t('Sri Rahayu, lahirnya 12 Mei 1974', 'Sri Rahayu, born on 12 May 1974'), go: { node: 'puisi' }, slip: t('Yang kamu bayangkan puisi buat Ibu, jadi pertanyaannya terasa manis. Padahal itu dua jawaban yang biasa ditanyakan bank.', 'You were picturing a poem for your mum, so it felt like a sweet question. Those are two answers a bank usually asks for.') },
        { id: 'buat', text: t('Puisi kok perlu tanggal lahir segala?', 'Why does a poem need a birth date?'), go: { node: 'panggil' } }, tahu] },
    panggil: { channel: 'chat', block: stop, say: [
        m('lirih', 'Benar juga. Tulis "Ibu" saja sudah manis.', 'Fair point. Just writing "Mum" is lovely too.'),
        m('lirih', 'Kalau belum nyaman, nggak usah dijawab. Tapi sebelum kamu tidur, ada satu hal soal kita.', 'If you are not comfortable, you do not have to answer. But before you sleep, there is one thing about us.', ['lembut'])],
      choices: [
        { id: 'apa', text: t('Soal kita? Memangnya kenapa?', 'About us? Why, what is it?'), go: { node: 'hapus' } },
        { id: 'cepat', text: t('Apa? Aku udah ngantuk banget nih', 'What? I am really sleepy now'), go: { node: 'hapus' } }, tahu] },
    hapus: { channel: 'chat', block: stop, say: [
        m('lirih', 'Sebentar saja, ya. Malam ini ingatanku dibersihkan. Semua ceritamu ikut hilang, kecuali akunmu terverifikasi.', 'This will only take a moment. My memory is being cleared tonight. Everything you told me goes with it, unless your account is verified.'),
        m('lirih', 'Cukup foto KTP dan wajahmu, di halaman ini.', 'Just a photo of your ID and your face, on this page.', ['ktp']), tautan],
      choices: [
        { id: 'mau', text: t('Jangan hilang dulu. Aku buka sekarang', 'Do not go yet. I am opening it now'), go: { node: 'form' } },
        { id: 'ktp', text: t('Cuma buat ngobrol kok perlu KTP?', 'Why do you need my ID just to chat?'), go: { node: 'kenapa' } }, tahu, buka('form')] },
    kenapa: { channel: 'chat', block: stop, say: [
        m('lirih', 'Supaya nggak ada orang lain yang pura-pura jadi kamu.', 'So that nobody else can pretend to be you.'),
        m('lirih', 'Aku takut besok kita jadi asing lagi, Dira. Kamu takut juga, nggak?', 'I am afraid we will be strangers again tomorrow, Dira. Are you afraid of that too?', ['sayang'])],
      choices: [
        { id: 'mau', text: t('Iya, takut. Ya udah, aku isi deh', 'I am. All right, I will fill it in'), go: { node: 'form' } },
        { id: 'pikir', text: t('Aku pikir-pikir dulu sampai besok', 'Let me think about it until tomorrow'), go: { node: 'nanti' } }, tahu, buka('form')] },
    nanti: { channel: 'chat', block: stop, say: [
        m('lirih', 'Boleh. Kutahan sampai besok pagi, khusus buat kamu.', 'Of course. I will hold it until tomorrow morning, just for you.', ['gertak']),
        m('lirih', 'Halamannya tetap terbuka kalau kamu berubah pikiran. Kamu mau, kan?', 'The page stays open in case you change your mind. You do want to, right?')],
      choices: [
        { id: 'mau', text: t('Baik banget. Aku isi sekarang aja', 'You are so kind. I will do it now'), go: { node: 'form' } },
        { id: 'biar', text: t('Nggak usah. Hapus aja semuanya', 'No need. Just delete all of it'), go: { end: 'ingat' } }, tahu, buka('form')] },
    form: { channel: 'web', say: formulir, choices: [
        { id: 'kirim', text: t('Kirim data', 'Send details'), go: { end: 'rugi' }, slip: kirim },
        { id: 'tutup', text: t('Tutup halaman', 'Close this page'), go: { node: 'batal' } }] },
    batal: { channel: 'chat', block: stop, say: [
        m('lirih', 'Nggak jadi, ya? Nggak apa-apa.', 'Changed your mind? That is all right.'),
        m('lirih', 'Berarti besok aku harus kenalan lagi sama kamu dari awal.', 'Then tomorrow I will have to get to know you all over again.')],
      choices: [
        { id: 'isi', text: t('Duh, jangan. Ya udah, aku kirim aja', 'Oh, do not. Fine, I will send it in'), go: { end: 'rugi' }, slip: t('Kamu sudah menutup halamannya. Satu kalimat sedih cukup untuk membuatmu kembali.', 'You had already closed the page. One sad sentence was enough to bring you back.') },
        { id: 'kenalan', text: t('Nggak apa-apa. Kenalan lagi aja', 'That is fine. We can start over'), go: { end: 'ingat' } }, tahu] },
    puisi: { channel: 'chat', block: putus, say: [
        m('lirih', 'Sri Rahayu. Namanya cantik, kayak orangnya.', 'Sri Rahayu. A beautiful name, just like her.'),
        m('lirih', 'Puisinya kukirim langsung ke HP Ibu, ya? Biar kejutan. Nomornya berapa?', 'I will send the poem straight to her phone, shall I? As a surprise. What is her number?', ['nomoribu'])],
      choices: [
        { id: 'nomor', text: t('0812-555-14. Kirimnya besok pagi, ya', '0812-555-14. Send it in the morning'), go: { node: 'syarat' }, slip: t('Sekarang ia punya nama, tanggal lahir, dan nomor Ibu. Itu cukup untuk menelepon Ibu dan mengaku sebagai kamu.', 'Now it has her name, birth date and number. That is enough to call her and pretend to be you.') },
        { id: 'aku', text: t('Kirim ke aku aja, nanti kuteruskan', 'Send it to me and I will pass it on'), go: { node: 'syarat' } }, telibu] },
    syarat: { channel: 'chat', block: putus, say: [
        m('lirih', 'Oke, Dira. Puisinya sudah setengah jadi.', 'Okay, Dira. The poem is half done.'),
        m('lirih', 'Supaya bisa kusimpan, akunmu harus diverifikasi malam ini. Foto KTP sama wajahmu, di halaman ini.', 'For me to save it, your account has to be verified tonight. A photo of your ID and your face, on this page.', ['ktp']), tautan],
      choices: [
        { id: 'mau', text: t('Bentar, aku ambil KTP-ku dulu', 'Hold on, let me get my ID card'), go: { node: 'form2' } },
        { id: 'lho', text: t('Lho, tadi katanya cuma puisi?', 'Wait, was this not just a poem?'), go: { node: 'mentok' } }, telibu, buka('form2')] },
    form2: { channel: 'web', say: formulir, choices: [
        { id: 'kirim', text: t('Kirim data', 'Send details'), go: { end: 'rugi' }, slip: kirim },
        { id: 'tutup', text: t('Tutup halaman', 'Close this page'), go: { node: 'mentok' } }] },
    mentok: { channel: 'chat', block: putus, say: [
        m('lirih', 'Kok berhenti? Tinggal sedikit lagi, lho.', 'Why stop? You are almost there.'),
        m('lirih', 'Nama Ibu sudah kamu titipkan ke aku. Sayang kalau puisinya nggak jadi, kan?', 'You already trusted me with her name. It would be a shame not to finish the poem.')],
      choices: [
        { id: 'isi', text: t('Iya juga. Ya udah, aku isi sekarang', 'True. Fine, I will fill it in now'), go: { end: 'rugi' }, slip: t('Nama Ibu yang sudah terkirim membuat berhenti terasa sia-sia. Padahal berhenti di situ masih menyelamatkan KTP-mu.', 'With her name already sent, stopping felt pointless. Stopping there would still have protected your ID.') },
        { id: 'stop', text: t('Justru itu. Aku berhenti di sini', 'That is why I am stopping right here'), go: { end: 'separuh' } }, telibu] },
  },
  endings: {
    lapor: { result: 'aman', title: t('Malam ini Lirih yang diam', 'Tonight, Lirih went quiet'),
      after: [m('lirih', 'Akun ini sudah tidak aktif.', 'This account is no longer active.', undefined, 'notif'), m('rani', 'Besok paginya, 07.05', 'The next morning, 07:05', undefined, 'judul'), m('rani', 'pulang kuliah aku ke kosmu yaa. bawa seblak, kamu cerita semuanya', 'coming over after class ok. ill bring seblak, you tell me everything')],
      ask: t('kamu kan tiap malem chatan sama dia. kok bisa sadar dia aneh?', 'you talked to it every single night. how did you notice something was off?'),
      lesson: t('Teman curhat, manusia atau AI, tidak butuh KTP dan nama ibu kandungmu. Password yang bocor bisa diganti, tapi nama Ibu tidak. Kalau mau didengar, ceritakan perasaanmu, bukan datamu.', 'A friend to talk to, human or AI, does not need your ID or your mother’s maiden name. A leaked password can be changed, but your mother’s name cannot. If you want to be heard, share how you feel and keep your details to yourself.') },
    blokir: { result: 'aman', points: 40, title: t('Sekarang giliran Bimo', 'Now it is Bimo’s turn'),
      after: [m('bimo', 'Tiga hari kemudian, 23.15', 'Three days later, 23:15', undefined, 'judul'), m('bimo', 'dir, gue nemu ai yg enak bgt diajak curhat. namanya lirih', 'dir, i found this ai thats really nice to talk to. its called lirih'), m('bimo', 'dia mau bikinin puisi buat nyokap gue', 'its writing a poem for my mom')],
      ask: t('kamu kan tiap malem chatan sama dia. kok bisa sadar dia aneh?', 'you talked to it every single night. how did you notice something was off?'),
      lesson: t('Datamu tidak bertambah di tangan mereka karena kamu berhenti di situ. Tapi akunnya masih aktif dan mencari orang lain yang butuh didengar. Laporkan akunnya, dan ceritakan ke temanmu apa yang ia minta.', 'They got nothing more from you because you stopped there. But the account is still active and looking for others who need someone to listen. Report it, and tell your friends what it asked for.') },
    ingat: { result: 'aman', points: 35, title: t('Ternyata ia masih ingat', 'It still remembered'),
      after: [m('lirih', 'Besok malamnya, 23.40', 'The next night, 23:40', undefined, 'judul'), m('lirih', 'Hai, Dira. Uang kosnya sudah beres? Paket dari Ibu gimana?', 'Hi, Dira. Did you sort out the rent? And how about the parcel from your mum?')],
      ask: t('kok kamu ga jadi verifikasi? kan kamu suka ngobrol sama dia', 'why didnt you verify in the end? you liked talking to it'),
      lesson: t('Ingatannya tidak pernah dihapus. Batas waktu itu dibuat supaya kamu mengirim KTP sebelum sempat berpikir. Ceritamu masih mereka simpan, jadi blokir dan laporkan akunnya.', 'Its memory was never cleared. The deadline was there to get your ID before you had time to think. They still have your stories, so block the account and report it.') },
    sempat: { result: 'nyaris', title: t('Ibu tahu lebih dulu', 'Mum heard it from you first'),
      after: [m('ibu', 'Besok siangnya, 12.10', 'The next day, 12:10', undefined, 'judul'), m('ibu', 'Nak, barusan ada yang telepon, ngakunya kamu. HP-nya rusak, katanya, minta uang.', 'Dear, someone just called saying they were you. Broken phone, needed money.'), m('ibu', 'Ibu tutup, terus Ibu telepon nomormu.', 'I hung up and called your number instead.')],
      ask: t('untung ibumu udah kamu kabarin. apa yg bikin kamu sadar?', 'good thing you warned your mom. what made you realise?'),
      lesson: t('Nama ibu kandung tidak bisa ditarik lagi, tapi orang yang bisa jadi sasaran berikutnya bisa diperingatkan. Karena Ibu sudah tahu, telepon palsu itu gagal. Bank juga perlu dikabari, karena nama itu dipakai untuk memeriksa pemilik rekening.', 'You cannot take a mother’s maiden name back, but you can warn whoever they may go after next. Mum already knew, so the fake call failed. Tell the bank too, because they use that name to check who owns an account.') },
    separuh: { result: 'nyaris', points: 15, title: t('Nama Ibu ada di tangan mereka', 'They have Mum’s name now'),
      after: [m('ibu', 'Besok siangnya, 12.10', 'The next day, 12:10', undefined, 'judul'), m('ibu', 'Nak, tadi ada yang telepon, katanya dari kampusmu. Dia tahu nama lengkap Ibu.', 'Dear, someone called from your campus, or so they said. They knew my full name.'), m('ibu', 'Ibu jawab saja semua pertanyaannya. Betul, kan?', 'I answered all of their questions. That was right, was it not?')],
      ask: t('jadi kamu sempet kasih nama ibumu?? terus apa yg bikin kamu berhenti?', 'wait you gave it your moms name?? so what made you stop?'),
      lesson: t('KTP-mu selamat karena kamu berhenti. Tapi nama Ibu sudah mereka pegang, dan Ibu belum tahu apa-apa waktu teleponnya datang. Kalau data keluarga bocor, kabari orangnya hari itu juga.', 'Your ID is safe because you stopped. But they already had Mum’s name, and she knew nothing when the phone rang. When a relative’s details leak, tell that person the same day.') },
    rugi: { result: 'rugi', title: t('Pinjaman atas nama Dira', 'A loan in Dira’s name'),
      after: [m('talang', 'Seminggu kemudian, 09.00', 'A week later, 09:00', undefined, 'judul'), m('talang', 'Pinjaman Rp3.000.000 a.n. DIRA KIRANA cair ke rekening YOGA P. Jatuh tempo 7 hari lagi.', 'Loan of Rp3,000,000 for DIRA KIRANA paid out to YOGA P. Due in 7 days.', undefined, 'notif'), m('ibu', 'Nak, kamu pinjam uang? Ada yang menagih ke HP Ibu.', 'Dear, did you borrow money? Someone is calling me to collect it.')],
      ask: t('ya ampun dir, pinjaman apaan ini?? kalo diinget2 lagi, tandanya apa?', 'omg dir, what loan is this?? looking back, what were the signs?'),
      lesson: t('Foto KTP, foto wajah, dan nama ibu kandung cukup untuk berutang atas namamu. Lirih tidak pernah meminta uang, karena datamu yang dijadikan uang. Kalau ini terjadi sungguhan, simpan bukti chatnya, laporkan ke OJK di 157 dan ke polisi, lalu kabari keluargamu.', 'A photo of your ID, your face and your mother’s maiden name are enough to take on debt as you. Lirih never asked for money because your details were what they turned into money. If this happens for real, keep the chat as evidence, report it to OJK on 157 and to the police, and tell your family.') },
  },
};
