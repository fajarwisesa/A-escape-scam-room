import { describe, expect, test } from 'vitest';
import { otp } from '../src/cases/otp.ts';
import type { CaseDef } from '../src/engine/schema.ts';
import { replay } from '../src/engine/engine.ts';
import type { Action } from '../src/engine/engine.ts';
import { habits, merge, missed, rankFor, reasonOptions, score } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { legit } from './samples.ts';

const pick = (...ids: string[]): Action[] => ids.map(id => ({ t: 'choose', id }));
const why = (...ids: string[]): Action => ({ t: 'reasons', ids });
const s = (...a: Action[]) => replay(otp, a)!;

describe('nilai kasus', () => {
  test('jalur contoh di naskah bernilai 65', () => {
    const r = score(otp, s(...pick('jadi', 'bukan', 'kasih', 'kok', 'beku'), why('mintakode', 'nama')));
    expect(r).toMatchObject({ result: 25, check: 30, reasons: 10, total: 65 });
  });
  test('cek ke bank, dua alasan kuat: 100', () => {
    expect(score(otp, s(...pick('jadi'), { t: 'probe', id: 'telbank' }, { t: 'block' }, why('bank', 'nomor'))).total).toBe(100);
  });
  test('cuma memblokir bernilai 40, bukan 50, karena kartunya masih bocor', () => {
    expect(score(otp, s(...pick('jadi'), { t: 'block' }, why('nama', 'smsasli'))).total).toBe(40);
  });
  test('kalau rugi, nilai cara cek maksimal 10', () => {
    const r = score(otp, s(...pick('jadi', 'bukan'), { t: 'probe', id: 'telbank' }, ...pick('kasih', 'kasih2'), why('nama', 'smsasli')));
    expect(r).toMatchObject({ result: 0, check: 10, total: 10 });
  });
  test('ulangan dibatasi 80', () => {
    const g = s(...pick('jadi'), { t: 'probe', id: 'telbank' }, { t: 'block' }, why('bank', 'nomor'));
    expect(score(otp, g, true)).toMatchObject({ total: 80, capped: true });
  });
  test('selingan disetarakan ke 100 tanpa pertanyaan Rani', () => {
    const g = replay(legit, [{ t: 'probe', id: 'k' }, ...pick('1')])!;
    expect(score(legit, g).total).toBe(100);
  });
});

describe('alasan ke Rani', () => {
  test('selalu ada 1-2 alasan kuat dan minimal 2 pengecoh, maksimal 4', () => {
    for (const a of [[...pick('jadi'), { t: 'block' }], pick('jadi', 'bukan', 'kasih', 'kasih2'), pick('jadi', 'beku')] as Action[][]) {
      const o = reasonOptions(otp, s(...a)), strong = o.filter(id => otp.notes[id].proves).length;
      expect(strong).toBeGreaterThanOrEqual(1);
      expect(strong).toBeLessThanOrEqual(2);
      expect(o.length - strong).toBeGreaterThanOrEqual(2);
      expect(o.length).toBeLessThanOrEqual(4);
    }
  });
  test('hanya menawarkan hal yang sudah dilihat pemain', () => {
    const g = s(...pick('jadi'), { t: 'block' });
    expect(reasonOptions(otp, g).every(id => g.notes.includes(id))).toBe(true);
  });
});

test('yang terlewat: maksimal 2, sesuai urutan bukti, dengan tempatnya', () => {
  expect(missed(otp, s(...pick('jadi', 'bukan', 'kasih', 'kok', 'beku')))).toEqual([{ note: 'smslarang', where: 'pesan' }, { note: 'pending', where: 'app' }]);
  expect(missed(otp, s(...pick('jadi'), { t: 'probe', id: 'sms' }, { t: 'block' })).map(m => m.note)).toEqual(['pending', 'bank']);
});

test('yang terlewat hanya dari tempat yang memang bisa dibuka saat itu', () => {
  const g = s(...pick('jadi'), { t: 'probe', id: 'sms' }, { t: 'probe', id: 'telbank' }, { t: 'probe', id: 'app' }, { t: 'block' });
  expect(missed(otp, g)).toEqual([{ note: 'akunbaru', where: 'profil' }]); // bukan "uangnya keluar", karena kodenya tidak pernah diberikan
});

describe('menyimpan nilai terbaik', () => {
  const good = s(...pick('jadi'), { t: 'probe', id: 'telbank' }, { t: 'block' }, why('bank', 'nomor'));
  const near = s(...pick('jadi', 'bukan', 'kasih', 'kok', 'beku'), why('mintakode', 'nama'));
  const lost = s(...pick('jadi', 'bukan', 'kasih', 'kasih2'), why('nama', 'smsasli'));
  test('main pertama', () => {
    expect(merge(undefined, otp, near)).toEqual({ score: 65, ending: 'nyaris', result: 'nyaris', check: 2, calm: 0, slips: 1, lost: 450000, plays: 1, trails: [] });
  });
  test('ulangan lebih baik menggantikan nilai, tapi uang yang sempat hilang tetap tercatat', () => {
    const r = merge(merge(undefined, otp, lost), otp, good, true);
    expect(r).toMatchObject({ score: 80, ending: 'lapor', lost: 1200000, plays: 2 });
  });
  test('ulangan lebih buruk tidak menurunkan nilai', () => {
    expect(merge(merge(undefined, otp, good), otp, lost, true)).toMatchObject({ score: 100, ending: 'lapor', result: 'aman', plays: 2 });
  });
  test('kebiasaan yang sudah didapat tidak hilang karena ulangan', () => {
    expect(habits({ otp: merge(merge(undefined, otp, near), otp, good, true) }).sadar).toBe(true);
    expect(habits({ otp: merge(merge(undefined, otp, lost), otp, good, true) }).sadar).toBe(false);
  });
});

describe('rank dan kebiasaan', () => {
  const def = (id: string, chapter: 1 | 2 | 3 | 4, size: CaseDef['size'] = 'dalam') => ({ id, chapter, size });
  const defs = [def('a', 1), def('b', 1, 'selingan'), def('c', 2), def('d', 3), def('e', 4)];
  const rec = (score: number, extra: Partial<CaseRecord> = {}): CaseRecord => ({ score, ending: 'x', result: 'aman', check: 2, calm: 0, slips: 0, lost: 0, plays: 1, ...extra });
  test('naik setelah bab tuntas dan rata-ratanya cukup', () => {
    expect(rankFor({ a: rec(100) }, defs)).toBe(0);
    expect(rankFor({ a: rec(60), b: rec(60) }, defs)).toBe(1);
    expect(rankFor({ a: rec(59), b: rec(59) }, defs)).toBe(0);
    expect(rankFor({ a: rec(70), b: rec(70), c: rec(70) }, defs)).toBe(2);
    expect(rankFor({ a: rec(80), b: rec(80), c: rec(80), d: rec(80), e: rec(80) }, defs)).toBe(3);
  });
  test('selingan berbobot seperlima', () => {
    expect(rankFor({ a: rec(70), b: rec(10) }, defs)).toBe(1); // (70 + 10*0.2) / 1.2 = 60
    expect(rankFor({ a: rec(70), b: rec(0) }, defs)).toBe(0);
  });
  test('rank tidak pernah turun', () => {
    expect(rankFor({ a: rec(0), b: rec(0) }, defs, 2)).toBe(2);
  });
  test('kebiasaan dihitung dari cara bermain', () => {
    const h = habits({ a: rec(65, { result: 'nyaris', slips: 1, calm: 1 }), c: rec(80, { calm: 2 }) });
    expect(h).toEqual({ resmi: 2, tenang: 3, sadar: true, adil: 0 });
    expect(habits({ a: rec(0, { result: 'rugi', slips: 2, check: 0 }) })).toEqual({ resmi: 0, tenang: 0, sadar: false, adil: 0 });
  });
});
