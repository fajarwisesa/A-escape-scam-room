import type { CaseDef, Txt } from '../src/engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
export const scam: CaseDef = {
  id: 'contoh-resi', chapter: 1, size: 'pendek', truth: 'penipuan', real: t('kurir beneran', 'a real courier'), title: t('Contoh resi', 'Sample receipt'), start: 'a', saldo: 1000000,
  people: { kurir: { name: t('Kurir', 'Courier'), handle: '+62 812-555-01', saved: false } },
  notes: {
    apk: { text: t('File-nya APK, bukan foto', 'The file is an APK, not a photo'), proves: true },
    nomor: { text: t('Resmi: tidak ada paket atas namaku', 'Official: no parcel in my name'), proves: true },
    nama: { text: t('Dia tahu namaku', 'They know my name'), proves: false, trail: 'data', why: t('Nama gampang bocor.', 'Names leak easily.') },
    umur: { text: t('Akunnya dibuat kemarin', 'The account is one day old'), proves: true },
    logo: { text: t('Fotonya logo kurir', 'Profile photo is a courier logo'), proves: false, why: t('Logo bisa dipasang siapa saja.', 'Anyone can use a logo.') },
  },
  probes: [
    { id: 'p', where: 'profil', shows: [{ from: 'kurir', text: t('Akun dibuat kemarin', 'Account made yesterday') }], notes: ['umur'], check: 'sendiri' },
    { id: 'k', where: 'kontak', shows: [{ from: 'kurir', text: t('Tidak ada paket', 'No parcel') }], notes: ['nomor'], check: 'resmi' },
    { id: 'f', where: 'tautan', target: 'foto', shows: [{ from: 'kurir', text: t('Jenis: aplikasi', 'Type: app') }], notes: [], check: 'sendiri' },
  ],
  nodes: {
    a: { channel: 'chat', say: [{ from: 'kurir', text: t('kak ini paketnya', 'hi, your parcel'), notes: ['nama', 'logo'] }, { kind: 'file', link: 'foto', from: 'kurir', text: t('Foto_Paket.apk', 'Parcel_Photo.apk'), notes: ['apk'] }], block: { go: { end: 'aman' } },
      choices: [
        { id: '1', text: t('Oke kak, aku buka dulu ya', 'Ok, let me open it first'), go: { node: 'b' }, slip: t('File dibuka karena mengira itu foto.', 'You opened it thinking it was a photo.') },
        { id: '2', text: t('Paket apa ya kak? Dari mana?', 'What parcel? Who sent it?'), go: { node: 'c' } }] },
    b: { channel: 'chat', say: [{ from: 'kurir', text: t('klik izinkan ya kak', 'tap allow please') }], block: { go: { end: 'nyaris' } }, pressure: { sec: 40, go: { node: 'c' } },
      choices: [
        { id: '1', text: t('Udah aku izinkan nih kak', 'Done, I tapped allow on it'), go: { end: 'rugi' }, fx: { saldo: -750000 }, slip: t('Izin SMS diberikan.', 'SMS access was granted.') },
        { id: '2', text: t('Kok foto minta izin SMS?', 'Why would a photo need SMS?'), go: { node: 'c' } },
        { id: '3', at: 'app:bank', text: t('Bekukan kartu', 'Freeze card'), go: { end: 'nyaris' }, check: 'resmi' }] },
    c: { channel: 'chat', say: [{ from: 'kurir', text: t('mau diretur aja paketnya??', 'want it returned then??') }], block: { go: { end: 'aman' } },
      choices: [
        { id: '1', text: t('Jangan kak, aku buka sekarang', 'No, opening it right now'), go: { end: 'rugi' }, slip: t('Takut paket diretur.', 'Fear of losing the parcel.') },
        { id: '2', text: t('Aku cek ke kantor kurirnya dulu', 'I will check with the office'), go: { end: 'aman' } }] },
  },
  endings: {
    aman: { result: 'aman', title: t('Pergi', 'Gone'), after: [], ask: t('kok tau?', 'how did you know?'), lesson: t('Foto tidak pernah berakhiran APK.', 'A photo never ends in APK.') },
    nyaris: { result: 'nyaris', title: t('Nyaris', 'Close'), after: [], ask: t('kok tau?', 'how did you know?'), lesson: t('Kamu berhenti sebelum memberi izin.', 'You stopped before granting access.') },
    rugi: { result: 'rugi', title: t('Saldo berkurang', 'Money gone'), after: [], ask: t('kok tau?', 'how did you know?'), lesson: t('Izin SMS membuka kode bankmu.', 'SMS access exposes bank codes.') },
  },
};
export const legit: CaseDef = {
  id: 'contoh-ibu', chapter: 3, size: 'selingan', truth: 'sah', title: t('Nomor baru', 'New number'), start: 'a', saldo: 1000000,
  people: { ibu: { name: t('Nomor tak dikenal', 'Unknown number'), handle: '+62 813-555-02', saved: false } },
  notes: {
    suara: { text: t('Nomor lama Ibu diangkat Tante Sri', 'Aunt Sri answered Mum’s old number'), proves: true },
    minta: { text: t('Tidak minta uang sama sekali', 'Never asked for money'), proves: true },
    baru: { text: t('Nomornya tidak kukenal', 'I do not know the number'), proves: false },
  },
  probes: [{ id: 'k', where: 'kontak', shows: [{ from: 'ibu', text: t('HP Ibu jatuh, lagi diservis', 'Mum’s phone is being repaired') }], notes: ['suara'], check: 'resmi' }],
  nodes: { a: { channel: 'chat', say: [{ from: 'ibu', text: t('Nak ini Ibu, hp Ibu jatuh', 'Dear, it is Mum, I dropped my phone'), notes: ['baru'] }, { from: 'ibu', text: t('Nanti pulang jam berapa?', 'What time are you home?'), notes: ['minta'] }], block: { go: { end: 'salah' }, slip: t('Diblokir tanpa dicek.', 'Blocked without checking.') },
    choices: [{ id: '1', text: t('Jam lima Bu. HP-nya kenapa?', 'Five, Mum. What happened?'), go: { end: 'aman' } }, { id: '2', text: t('Penipu ya? Aku laporin nih', 'Scammer? I am reporting you'), go: { end: 'salah' } }] } },
  endings: {
    aman: { result: 'aman', title: t('Ibu lega', 'Mum is relieved'), after: [], lesson: t('Nomor baru bukan bukti penipuan.', 'A new number is not proof of a scam.') },
    salah: { result: 'salahTuduh', title: t('Ibu menunggu', 'Mum waited'), after: [], lesson: t('Telepon nomor lamanya dulu.', 'Call the old number first.') } },
};
