import type { Logo, Txt } from '../engine/schema.ts';

const t = (id: string, en: string): Txt => ({ id, en });

export interface OfficialApp { id: string; name: string; logo: Logo; about: Txt; news: Txt; empty: Txt; act: Txt; ask: Txt; yes: Txt; no: Txt }

/** App resmi di HP Dira. Selalu ada di tiap kasus, dan tombolnya menolak dengan wajar kalau tidak ada masalah. */
export const apps: OfficialApp[] = [
  { id: 'bank', name: 'Bank Arunika', logo: 'arunika', about: t('Saldo dan kartu', 'Balance and card'),
    news: t('Aktivitas', 'Activity'), empty: t('Belum ada yang baru.', 'Nothing new.'),
    act: t('Bekukan kartu', 'Freeze card'), ask: t('Bekukan kartu? Semua belanja dengan kartu ini akan ditolak.', 'Freeze your card? Every purchase with it will be declined.'), yes: t('Ya, bekukan', 'Yes, freeze it'),
    no: t('Tidak ada transaksi mencurigakan, jadi kartumu tetap aktif.', 'There is nothing suspicious, so your card stays active.') },
  { id: 'arena', name: 'Arena Senja', logo: 'senja', about: t('Akun dan event', 'Account and events'),
    news: t('Kabar dan event', 'News and events'), empty: t('Belum ada yang baru.', 'Nothing new.'),
    act: t('Ganti password', 'Change password'), ask: t('Ganti password? Semua HP lain akan dikeluarkan dari akunmu.', 'Change your password? Every other phone will be signed out.'), yes: t('Ya, ganti', 'Yes, change it'),
    no: t('Tidak ada HP lain yang masuk ke akunmu, jadi passwordnya tetap.', 'No other phone is signed in, so your password stays the same.') },
];
