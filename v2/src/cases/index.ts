import type { CaseDef } from '../engine/schema.ts';
import type { CaseInfo } from '../engine/score.ts';
import { otp } from './otp.ts';

/** Kasus yang sudah bisa dimainkan. Menambah kasus cukup menambah satu file data dan mendaftarkannya di sini. */
export const cases: CaseDef[] = [otp];

const info = (id: string, chapter: CaseInfo['chapter'], size: CaseInfo['size']): CaseInfo => ({ id, chapter, size });

/** Semua pesan yang direncanakan. Rank baru naik kalau satu bab benar-benar tuntas. */
export const catalog: CaseInfo[] = [
  info('otp', 1, 'dalam'), info('resi', 1, 'dalam'), info('diamond', 1, 'pendek'), info('satpam', 1, 'selingan'),
  info('verifikasi', 2, 'pendek'), info('login', 2, 'pendek'), info('beku', 2, 'dalam'), info('premium', 2, 'pendek'), info('patungan', 2, 'selingan'),
  info('kerja', 3, 'dalam'), info('ai', 3, 'dalam'), info('lemot', 3, 'pendek'), info('ibu', 3, 'selingan'),
  info('telepon-ibu', 4, 'dalam'),
];

export const caseById = (id: string): CaseDef | undefined => cases.find(c => c.id === id);
