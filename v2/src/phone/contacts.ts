import type { Txt } from '../engine/schema.ts';

const t = (id: string, en: string): Txt => ({ id, en });

/** Kontak Dira. Selalu sama di tiap kasus dan selalu menjawab, supaya daftarnya tidak membocorkan jawaban. */
export const contacts: { id: string; name: Txt; about: Txt; logo?: 'arunika'; lines: Txt[] }[] = [
  { id: 'bank', name: t('Bank Arunika 24 Jam', 'Bank Arunika 24h'), about: t('Nomor di belakang kartu', 'The number on your card'), logo: 'arunika', lines: [
    t('Bank Arunika, dengan Sari. Ada yang bisa dibantu?', 'Bank Arunika, this is Sari. How can I help?'),
    t('Rekening Kakak aman. Tidak ada transaksi yang aneh.', 'Your account is fine. There is nothing unusual on it.')] },
  { id: 'ibu', name: t('Ibu', 'Mum'), about: t('HP', 'Mobile'), lines: [
    t('Halo, Nak. Ibu lagi masak. Nanti Ibu telepon balik, ya.', 'Hello dear. I am cooking. I will call you back later.')] },
  { id: 'rani', name: t('Rani', 'Rani'), about: t('HP', 'Mobile'), lines: [
    t('ih ngapain nelpon, kita kan lagi chatan wkwk', 'why are you calling, we are literally texting lol')] },
];
