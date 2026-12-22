import type { Logo, Txt } from '../engine/schema.ts';

const t = (id: string, en: string): Txt => ({ id, en });

export interface OfficialApp { id: string; name: string; logo: Logo; about: Txt; news: Txt; empty: Txt; act: Txt; ask: Txt; yes: Txt; no: Txt; site: string; idle?: number }

/** App resmi di HP Dira. Selalu ada di tiap kasus, dan tombolnya menolak dengan wajar kalau tidak ada masalah. `site`: alamat resminya, supaya alamat di pesan bisa dibandingkan. `idle`: saldo yang tampil kalau kasusnya tidak menyangkut app itu. */
export const apps: OfficialApp[] = [
  { id: 'bank', name: 'Bank Arunika', logo: 'arunika', site: 'bankarunika.co.id', idle: 1250000, about: t('Saldo dan kartu', 'Balance and card'),
    news: t('Aktivitas', 'Activity'), empty: t('Belum ada yang baru.', 'Nothing new.'),
    act: t('Bekukan kartu', 'Freeze card'), ask: t('Bekukan kartu? Semua belanja dengan kartu ini akan ditolak.', 'Freeze your card? Every purchase with it will be declined.'), yes: t('Ya, bekukan', 'Yes, freeze it'),
    no: t('Tidak ada transaksi mencurigakan, jadi kartumu tetap aktif.', 'There is nothing suspicious, so your card stays active.') },
  { id: 'rona', name: 'Dompet Rona', logo: 'rona', site: 'dompetrona.id', idle: 620000, about: t('Saldo dan HP yang masuk', 'Balance and signed-in phones'),
    news: t('Aktivitas akun', 'Account activity'), empty: t('Cuma HP ini yang masuk.', 'Only this phone is signed in.'),
    act: t('Keluarkan HP lain', 'Sign out other phones'), ask: t('Keluarkan semua HP lain dari akunmu?', 'Sign every other phone out of your account?'), yes: t('Ya, lanjutkan', 'Yes, go ahead'),
    no: t('Tidak ada HP lain di akunmu.', 'There is no other phone in your account.') },
  { id: 'arena', name: 'Arena Senja', logo: 'senja', site: 'arenasenja.com', about: t('Akun dan event', 'Account and events'),
    news: t('Kabar dan event', 'News and events'), empty: t('Belum ada yang baru.', 'Nothing new.'),
    act: t('Ganti password', 'Change password'), ask: t('Ganti password? Semua HP lain akan dikeluarkan dari akunmu.', 'Change your password? Every other phone will be signed out.'), yes: t('Ya, ganti', 'Yes, change it'),
    no: t('Tidak ada HP lain yang masuk ke akunmu, jadi passwordnya tetap.', 'No other phone is signed in, so your password stays the same.') },
];
