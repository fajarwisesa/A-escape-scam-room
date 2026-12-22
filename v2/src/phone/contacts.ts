import type { Logo, Txt } from '../engine/schema.ts';

const t = (id: string, en: string): Txt => ({ id, en });

/** Kontak Dira. Selalu sama di tiap kasus dan selalu menjawab, supaya daftarnya tidak membocorkan jawaban. */
export const contacts: { id: string; name: Txt; about: Txt; logo?: Logo; lines: Txt[] }[] = [
  { id: 'bank', name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), about: t('Nomor di belakang kartu', 'The number on your card'), logo: 'arunika', lines: [
    t('Bank Arunika, dengan Sari. Ada yang bisa dibantu?', 'Bank Arunika, this is Sari. How can I help?'),
    t('Rekening Kakak aman. Tidak ada transaksi yang aneh.', 'Your account is fine. There is nothing unusual on it.')] },
  { id: 'rona', name: t('Dompet Rona 24 Jam', 'Dompet Rona 24h'), about: t('Nomor di app Dompet Rona', 'The number in the Dompet Rona app'), logo: 'rona', lines: [
    t('Dompet Rona, dengan Wulan. Ada yang bisa dibantu?', 'Dompet Rona, this is Wulan. How can I help?'),
    t('Akun Kakak aktif, dan cuma dibuka dari satu HP.', 'Your account is active, and only one phone is using it.')] },
  { id: 'kilau', name: t('Kurir Kilau Pusat', 'Kurir Kilau Office'), about: t('Nomor di struk kiriman', 'The number on your receipts'), logo: 'kilau', lines: [
    t('Kurir Kilau, dengan Bayu. Ada yang bisa dibantu?', 'Kurir Kilau, this is Bayu. How can I help?'),
    t('Belum ada paket atas nama Kak Dira di sistem kami.', 'There is no parcel under your name in our system yet.')] },
  { id: 'ibu', name: t('Ibu', 'Mum'), about: t('HP', 'Mobile'), lines: [
    t('Halo, Nak. Ibu lagi masak. Nanti Ibu telepon balik, ya.', 'Hello dear. I am cooking. I will call you back later.')] },
  { id: 'rani', name: t('Rani', 'Rani'), about: t('HP', 'Mobile'), lines: [
    t('ih ngapain nelpon, chat aja kali wkwk', 'why are you calling, just text me lol')] },
  { id: 'bimo', name: t('Bimo', 'Bimo'), about: t('HP', 'Mobile'), lines: [
    t('woi dir, gue lagi di jalan. chat aja ya', 'yo dir, im on the road. just text me')] },
  { id: 'pos', name: t('Pos Satpam Kos', 'Security Post'), about: t('Pak Joko', 'Joko'), lines: [
    t('Pos satpam, dengan Pak Joko. Belum ada titipan buat Kak Dira.', 'Security post, Joko speaking. Nothing here for you yet.')] },
];
