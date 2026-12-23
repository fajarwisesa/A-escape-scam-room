import { describe, expect, test } from 'vitest';
import { available, cases, unlocked } from '../src/cases/index.ts';
import { rankFor } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { catalog } from '../src/cases/index.ts';
import { begin } from '../src/store/play.ts';
import { KEY, KEY_V1, loadSave } from '../src/store/save.ts';

const ids = (all: boolean, v1: string[] = [], done = {}) => unlocked(all, v1, done).map(c => c.id);
const rec = (): CaseRecord => ({ score: 90, ending: 'x', result: 'aman', check: 0, calm: 0, slips: 0, lost: 0, plays: 1 });
const BAB1 = ['otp', 'apk', 'diamonds'], BAB2 = ['verifyemail', 'dana', 'loginalert', 'piracy'], BAB3 = ['jobscam', 'aifriend', 'malware'];
const mem = (d: Record<string, string>) => ({ getItem: (k: string) => d[k] ?? null, setItem: (k: string, v: string) => { d[k] = v; } });

describe('Buka semua kasus', () => {
  test('mati: tidak ada yang dibuka di luar giliran', () => expect(ids(false)).toEqual([]));
  test('menyala: semua kasus, termasuk kasus akhir', () => expect(ids(true)).toEqual(cases.map(c => c.id)));
  test('yang sudah selesai tidak ditawarkan lagi', () => expect(ids(true, [], { otp: rec(), 'telepon-ibu': rec() })).not.toContain('otp'));
  test('awalnya mati, dan pilihannya tersimpan', () => {
    expect(loadSave(mem({}), 'id').settings.all).toBe(false);
    expect(loadSave(mem({ [KEY]: JSON.stringify({ v: 2, settings: { all: true }, cases: {} }) }), 'id').settings.all).toBe(true);
    expect(loadSave(mem({ [KEY]: JSON.stringify({ v: 2, settings: { all: 'ya' }, cases: {} }) }), 'id').settings.all).toBe(false);
  });
  test('melompat ke kasus lain tidak mengubah giliran di Beranda dan tidak memberi rank', () => {
    expect(available({ 'telepon-ibu': rec() }).map(c => c.id)).toEqual(['otp']);
    expect(rankFor({ 'telepon-ibu': rec(), kerja: rec() }, catalog)).toBe(0);
    expect(begin(loadSave(mem({}), 'id'), 'telepon-ibu', 1).current).toMatchObject({ caseId: 'telepon-ibu', trails: [] });
  });
});

describe('progress versi lama membuka bab', () => {
  const chapters = (v1: string[]) => [...new Set(unlocked(false, v1, {}).map(c => c.chapter))];
  test('Bab 1 belum tuntas: tidak ada bedanya dengan pemain baru', () => expect(ids(false, ['otp', 'apk'])).toEqual([]));
  test('Bab 1 tuntas membuka Bab 2, dan seterusnya sampai kasus akhir', () => {
    expect(chapters(BAB1)).toEqual([1, 2]);
    expect(chapters([...BAB1, ...BAB2])).toEqual([1, 2, 3]);
    expect(ids(false, [...BAB1, ...BAB2, ...BAB3])).toContain('telepon-ibu');
  });
  test('cerita yang menyambung tetap menunggu sambungannya', () => {
    expect(ids(false, BAB1)).toEqual(['otp', 'resi', 'diamond', 'verifikasi']);
    expect(ids(false, BAB1, { resi: rec(), verifikasi: rec() })).toEqual(['otp', 'diamond', 'satpam', 'login', 'premium']);
  });
  test('kasus lama yang tuntas tapi babnya terlewat tidak membuka apa-apa', () => expect(ids(false, [...BAB2, 'otp'])).toEqual([]));
  test('hanya kasus yang benar-benar tuntas di versi lama yang dihitung', () => {
    const old = JSON.stringify({ cases: { otp: { score: 100, cleared: true }, apk: { score: 0, cleared: false }, diamonds: { score: 10 } } });
    expect(loadSave(mem({ [KEY_V1]: old }), 'id').v1).toEqual(['otp']);
  });
});
