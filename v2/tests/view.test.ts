import { describe, expect, test } from 'vitest';
import { cases } from '../src/cases/index.ts';
import { otp } from '../src/cases/otp.ts';
import { replay } from '../src/engine/engine.ts';
import type { Action } from '../src/engine/engine.ts';
import { clock, rupiah } from '../src/i18n.ts';
import { foundNotes, phoneTime, storyTime, threads, waitBefore, strangerText } from '../src/phone/view.ts';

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

describe('jam di layar akhir', () => {
  const blok = replay(otp, [{ t: 'choose', id: 'jadi' }, { t: 'block' }])!;
  const jam = (m: number) => clock(0, 'id', m);
  test('ikut lompat ke waktu di cerita, bersamaan dengan tulisannya', () => {
    expect(blok.end && otp.endings[blok.end].after[0].text.id).toBe('Besok paginya, 06.12');
    expect(jam(phoneTime(otp, blok, false))).toBe('19.44');
    expect(jam(phoneTime(otp, blok, true))).toBe('06.12');
  });
  test('membalas Rani menambah satu menit dari waktu di cerita', () => {
    expect(jam(phoneTime(otp, { ...blok, turn: blok.turn + 1, reasons: ['a', 'b'] }, true))).toBe('06.13');
  });
  test('tanpa lompatan waktu, jamnya tetap menghitung langkah', () => {
    const c = { ...otp, endings: { ...otp.endings, [blok.end!]: { ...otp.endings[blok.end!], after: [] } } };
    expect(jam(phoneTime(c, blok, true))).toBe('19.44');
  });
  const heads = cases.flatMap(c => Object.entries(c.endings).flatMap(([id, e]) => e.after.filter(m => m.kind === 'judul').map(m => ({ at: `${c.id}/${id}`, m, time: storyTime(c, id) }))));
  test('tiap tulisan waktu di ending terbaca, dan jamnya sama di kedua bahasa', () => {
    expect(heads.length).toBe(19);
    for (const { at, m, time } of heads) {
      expect(time, at).toBeDefined();
      expect(m.text.id, at).toContain(clock(0, 'id', time));
      expect(m.text.en, at).toContain(clock(0, 'en', time));
    }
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
