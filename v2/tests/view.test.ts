import { describe, expect, test } from 'vitest';
import { otp } from '../src/cases/otp.ts';
import { replay } from '../src/engine/engine.ts';
import type { Action } from '../src/engine/engine.ts';
import { clock, rupiah } from '../src/i18n.ts';
import { foundNotes, threads, waitBefore, strangerText } from '../src/phone/view.ts';

const run = (...ids: string[]) => replay(otp, ids.map((id): Action => ({ t: 'choose', id })))!;

describe('catatan', () => {
  const acts = (...list: (string | { probe: string })[]) => replay(otp, list.map((x): Action => (typeof x === 'string' ? { t: 'choose', id: x } : { t: 'probe', id: x.probe })))!;
  test('tanda yang lewat di percakapan tidak ditulis, supaya tidak membocorkan jawaban', () => {
    expect(foundNotes(otp, acts('jadi', 'bukan', 'otp'))).toEqual([]);
  });
  test('yang dicek sendiri ditulis, sesuai urutan menemukannya', () => {
    expect(foundNotes(otp, acts('jadi', { probe: 'telbank' }, { probe: 'sms' }))).toEqual(['bank', 'smslarang']);
  });
  test('temuan tetap ditulis walau tandanya sudah pernah lewat di percakapan', () => {
    expect(foundNotes(otp, acts('jadi', 'bukan', 'kasih', { probe: 'app2' }))).toEqual(['keluar']);
  });
});

test('daftar pesan: satu baris per orang, yang terbaru di atas, isinya pesan terakhir yang sudah tampil', () => {
  const s = run('jadi');
  expect(threads(s, 5).map(t => [t.id, t.last.text.id.slice(0, 9)])).toEqual([['sms', 'Kode OTP:'], ['rani', 'okee siip']]);
  expect(threads(s, 7).map(t => t.id)).toEqual(['cs', 'sms', 'rani']);
});

describe('jeda antar pesan', () => {
  const s = run('jadi');
  test('pesan pemain langsung tampil, pesan panjang diketik lebih lama', () => {
    expect(waitBefore(s.log[2], 'normal')).toBe(0);
    expect(waitBefore(s.log[6], 'normal')).toBeGreaterThan(waitBefore(s.log[3], 'normal'));
  });
  test('setelan kecepatan berpengaruh, dan jedanya tidak pernah berlebihan', () => {
    const w = (v: 'santai' | 'normal' | 'cepat') => waitBefore(s.log[6], v);
    expect(w('cepat')).toBeLessThan(w('normal'));
    expect(w('normal')).toBeLessThan(w('santai'));
    expect(w('santai')).toBeLessThanOrEqual(4000);
  });
});

test('angka dan jam ditulis sesuai bahasa', () => {
  expect(rupiah(1250000, 'id')).toBe('Rp1.250.000');
  expect(rupiah(1250000, 'en')).toBe('Rp1,250,000');
  expect(clock(0, 'id')).toBe('19.42');
  expect(clock(20, 'en')).toBe('20:02');
  expect(clock(3, 'id', 23 * 60 + 8)).toBe('23.11');
  expect(clock(60, 'en', 23 * 60 + 8)).toBe('00:08');
});

test('peringatan orang asing menyebut nomor, akun, atau grup sesuai pengirimnya', () => {
  expect(strangerText({ handle: '+62 838-555-12' }).id).toBe('Nomor ini tidak ada di kontakmu.');
  expect(strangerText({ handle: '@sahabatlirih' }).id).toBe('Akun ini tidak ada di kontakmu.');
  expect(strangerText({ handle: '', group: true }).id).toBe('Tidak ada anggotanya yang ada di kontakmu.');
});
