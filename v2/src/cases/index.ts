import type { CaseDef } from '../engine/schema.ts';
import type { CaseInfo, CaseRecord } from '../engine/score.ts';
import { ai } from './ai.ts';
import { beku } from './beku.ts';
import { diamond } from './diamond.ts';
import { ibu } from './ibu.ts';
import { kerja } from './kerja.ts';
import { lemot } from './lemot.ts';
import { login } from './login.ts';
import { otp } from './otp.ts';
import { patungan } from './patungan.ts';
import { premium } from './premium.ts';
import { resi } from './resi.ts';
import { satpam } from './satpam.ts';
import { teleponIbu } from './telepon-ibu.ts';
import { verifikasi } from './verifikasi.ts';

/** Kasus yang sudah bisa dimainkan. Menambah kasus cukup menambah satu file data dan mendaftarkannya di sini. */
export const cases: CaseDef[] = [otp, resi, diamond, satpam, verifikasi, login, beku, premium, patungan, kerja, ai, ibu, lemot, teleponIbu];

const info = (id: string, chapter: CaseInfo['chapter'], size: CaseInfo['size'], sah = false): CaseInfo => ({ id, chapter, size, sah });

/** Semua pesan yang direncanakan. Rank baru naik kalau satu bab benar-benar tuntas. */
export const catalog: CaseInfo[] = [
  info('otp', 1, 'dalam'), info('resi', 1, 'dalam'), info('diamond', 1, 'pendek'), info('satpam', 1, 'selingan', true),
  info('verifikasi', 2, 'pendek'), info('login', 2, 'pendek', true), info('beku', 2, 'dalam'), info('premium', 2, 'pendek'), info('patungan', 2, 'selingan', true),
  info('kerja', 3, 'dalam'), info('ai', 3, 'dalam'), info('ibu', 3, 'selingan', true), info('lemot', 3, 'pendek'),
  info('telepon-ibu', 4, 'dalam'),
];

/** Pesan yang bisa dibuka sekarang. Kasus pertama dimainkan sendiri dulu, lalu isi satu bab bebas urutannya, kecuali yang ceritanya menyambung (`after`). */
export function available(done: Record<string, CaseRecord>): CaseDef[] {
  if (!done[cases[0].id]) return [cases[0]];
  const left = cases.filter(c => !done[c.id]), chapter = Math.min(...left.map(c => c.chapter));
  return left.filter(c => c.chapter === chapter && (!c.after || done[c.after]));
}

/** Nama kasus di versi lama. */
const V1: Record<string, string> = { otp: 'otp', resi: 'apk', diamond: 'diamonds', verifikasi: 'verifyemail', beku: 'dana', login: 'loginalert', premium: 'piracy', kerja: 'jobscam', ai: 'aifriend', lemot: 'malware' };

/** Kasus belum selesai yang boleh dipilih di luar giliran: semuanya kalau setelannya menyala, atau bab yang kasus sebelumnya sudah tuntas di versi lama. */
export function unlocked(all: boolean, v1: string[], done: Record<string, CaseRecord>): CaseDef[] {
  const left = cases.filter(c => !done[c.id]);
  if (all) return left;
  const reached = Math.min(4, ...cases.filter(c => V1[c.id] && !v1.includes(V1[c.id])).map(c => c.chapter));
  return reached > 1 ? left.filter(c => c.chapter <= reached && (!c.after || done[c.after])) : [];
}

export const caseById = (id: string): CaseDef | undefined => cases.find(c => c.id === id);
