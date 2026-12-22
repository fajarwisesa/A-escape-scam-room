import type { CaseDef, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[], kind?: Msg['kind']): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}), ...(kind ? { kind } : {}) });
const tuduh = t('Nomornya asing dan ketikannya mirip penipu tadi, jadi kamu langsung menuduh. Padahal dia tidak meminta apa pun.', 'The number was unknown and the texting looked like the last scammer, so you accused them right away. They had not asked for anything.');
const salah = { go: { end: 'salah' }, slip: tuduh } as const;

/** Selingan: pesan sah yang sengaja dibuat mirip kasus resi. */
export const satpam: CaseDef = {
  id: 'satpam', saldo: 1250000, chapter: 1, size: 'selingan', truth: 'sah', after: 'resi', title: t('Titipan di Satpam', 'Left with Security'), start: 'titip',
  people: {
    kurir: { name: t('+62 857-555-06', '+62 857-555-06'), handle: '', saved: false },
    kilau: { name: t('Kurir Kilau Pusat', 'Kurir Kilau Office'), handle: '', saved: true, logo: 'kilau' },
    pos: { name: t('Pos Satpam Kos', 'Security Post'), handle: '', saved: true },
    ibu: { name: t('Ibu', 'Mum'), handle: '', saved: true },
  },
  notes: {
    kantor: { proves: true, text: t('Kantor kurirnya bilang paketnya memang dititip', 'The courier’s office confirmed it was left there') },
    resi: { proves: true, text: t('Nomor resinya sama dengan punya Ibu', 'The tracking number matches Mum’s') },
    bebas: { proves: true, text: t('Dia nggak minta apa-apa', 'They asked me for nothing') },
    jpg: { proves: true, text: t('File-nya foto biasa, bukan aplikasi', 'The file is an ordinary photo, not an app') },
    pos: { proves: true, text: t('Satpam bilang paketnya memang ada di pos', 'Security confirmed the parcel is at the post') },
    lama: { proves: true, text: t('Akunnya sudah dipakai 3 tahun', 'The account is 3 years old') },
  },
  probes: [
    { id: 'telkilau', where: 'kontak', target: 'kilau', check: 'resmi', notes: ['kantor'], shows: [
      m('kilau', 'Kurir Kilau, dengan Bayu. Ada yang bisa dibantu?', 'Kurir Kilau, this is Bayu. How can I help?'),
      m('kilau', 'Betul, KK-60352 sudah diantar Mas Agus. Tidak ada orang di kamar, jadi dititip ke satpam.', 'Yes, Agus delivered KK-60352. Nobody was in, so he left it with security.')] },
    { id: 'telpos', where: 'kontak', target: 'pos', check: 'resmi', notes: ['pos'], shows: [
      m('pos', 'Pos satpam, dengan Pak Joko.', 'Security post, Joko speaking.'),
      m('pos', 'Ada, Kak. Kardus dari Kurir Kilau, baru dititip tadi. Ditulis buat Kak Dira.', 'Yes, it is here. A box from Kurir Kilau, dropped off just now, marked for you.')] },
    { id: 'telibu', where: 'kontak', target: 'ibu', check: 'resmi', notes: ['resi'], shows: [
      m('ibu', 'Kata petugasnya hari ini sampai, Nak. Resinya KK-60352.', 'They said it arrives today, dear. The number is KK-60352.')] },
    { id: 'foto', where: 'tautan', target: 'foto', check: 'sendiri', notes: ['jpg'], shows: [
      m('kurir', 'Jenis: foto (JPG)', 'Type: photo (JPG)'),
      m('kurir', 'Kalau dibuka: tampil di galeri', 'If opened: shows in your gallery'),
      m('kurir', 'Isinya kardus di meja satpam, tertulis KK-60352, Dira.', 'It shows a box on the security desk, marked KK-60352, Dira.')] },
    { id: 'profil', where: 'profil', check: 'sendiri', notes: ['lama'], shows: [
      m('kurir', 'Akun dibuat 3 tahun lalu. Tidak ada di kontakmu.', 'Account created 3 years ago. Not in your contacts.')] },
  ],
  nodes: {
    titip: { channel: 'chat', block: salah, say: [
        m('kurir', 'permisi, ini dgn kak dira? sy agus, kurir kilau', 'hi is this dira? agus here, kurir kilau'),
        m('kurir', 'paketnya sy titip di pos satpam ya kak, td dipanggil ga ada yg keluar', 'left ur parcel at the security post, called but nobody came out'),
        { kind: 'file', link: 'foto', from: 'kurir', text: t('foto_titipan.jpg', 'parcel_photo.jpg'), full: t('240 KB', '240 KB') }],
      choices: [
        { id: 'oke', text: t('Oke, nanti aku ambil. Makasih', 'Okay, I will get it. Thanks'), go: { end: 'terima' } },
        { id: 'nomor', text: t('Kok pakai nomor pribadi, Mas?', 'Why a private number, though?'), go: { node: 'jelas' } },
        { id: 'tuduh', text: t('Modus lama. Aku laporin kamu', 'Old trick. I am reporting you'), ...salah }] },
    jelas: { channel: 'chat', block: salah, say: [
        m('kurir', 'iya kak, kurir emg pake hp sendiri hehe', 'yeah we all use our own phones haha'),
        m('kurir', 'ga usah klik atau bayar apa2. klo ragu telp kantor aja, msh buka', 'no need to click or pay anything. call the office if ur not sure, theyre still open', ['bebas'])],
      choices: [
        { id: 'oke', text: t('Oke, makasih ya. Aku ambil nanti', 'Okay, thanks. I will get it later'), go: { end: 'terima' } },
        { id: 'tuduh', text: t('Tetap aneh. Aku laporin aja', 'Still odd. I am reporting you'), ...salah }] },
  },
  endings: {
    terima: { result: 'aman', title: t('Rendangnya sampai', 'The rendang made it'),
      after: [m('pos', 'Paket atas nama Dira ada di pos ya.', 'There is a parcel for Dira at the post.'), m('ibu', 'Sudah sampai? Langsung masuk kulkas ya, Nak.', 'Has it arrived? Put it straight in the fridge, dear.')],
      lesson: t('Nomor asing dan ketikan berantakan belum tentu penipu. Lihat apa yang diminta: dia tidak minta kode, uang, atau membuka apa pun. Kalau ragu, satu telepon ke kantornya sudah cukup.', 'An unknown number and messy texting do not make a scammer. Look at what they want: no code, no money, nothing to open. If in doubt, one call to the office is enough.') },
    salah: { result: 'salahTuduh', title: t('Paketnya balik ke Ibu', 'The parcel went back to Mum'),
      after: [m('kilau', 'KK-60352 dikembalikan ke pengirim. Penerima tidak bisa dihubungi.', 'KK-60352 returned to sender. The recipient could not be reached.', undefined, 'notif'), m('ibu', 'Nak, kok paketnya pulang lagi? Rendangnya sudah basi.', 'Dear, why did the parcel come back? The rendang has gone off.')],
      lesson: t('Waspada itu memeriksa, bukan menuduh semua orang. Pesan ini tidak meminta kode, uang, atau membuka apa pun. Satu telepon ke Kurir Kilau bisa memastikannya sebelum kamu memblokir.', 'Being careful means checking, not accusing everyone. This message asked for no code, no money and nothing to open. One call to Kurir Kilau would have settled it before you blocked anyone.') },
  },
};
