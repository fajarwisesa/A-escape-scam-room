import { describe, expect, test } from 'vitest';
import { KEY, KEY_V1, loadSave, storeSave } from '../src/store/save.ts';

const mem = (init: Record<string, string> = {}) => {
  const d = { ...init };
  return { d, getItem: (k: string) => d[k] ?? null, setItem: (k: string, v: string) => { d[k] = v; }, removeItem: (k: string) => { delete d[k]; } };
};
const blocked = { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('QuotaExceededError'); }, removeItem() { throw new Error('SecurityError'); } };

describe('menyimpan', () => {
  test('pemain baru: bahasa mengikuti browser', () => {
    expect(loadSave(mem(), 'id-ID').settings.lang).toBe('id');
    expect(loadSave(mem(), 'en-US').settings.lang).toBe('en');
    expect(loadSave(mem(), 'fr-FR').settings.lang).toBe('id');
  });
  test('yang disimpan terbaca lagi sama persis', () => {
    const m = mem(), a = loadSave(m, 'id');
    a.settings.countdown = 'off';
    a.current = { caseId: 'otp', seed: 7, retry: false, actions: [{ t: 'choose', id: 'jadi' }] };
    expect(storeSave(m, a)).toBe(true);
    expect(loadSave(m, 'en')).toEqual(a);
  });
  test('penyimpanan diblokir: game tetap jalan', () => {
    const a = loadSave(blocked, 'id');
    expect(a.settings.lang).toBe('id');
    expect(storeSave(blocked, a)).toBe(false);
  });
  test.each(['{rusak', 'null', '[]', '"teks"', '{"v":2}', '{"v":2,"settings":null,"cases":[],"current":5}'])('data rusak %s kembali ke awal', raw => {
    const a = loadSave(mem({ [KEY]: raw }), 'id');
    expect(a.settings.speed).toBe('normal');
    expect(a.cases).toEqual({});
    expect(a.current).toBeUndefined();
  });
  test('nilai setelan yang tidak dikenal diganti bawaan', () => {
    const a = loadSave(mem({ [KEY]: '{"v":2,"settings":{"lang":"xx","countdown":"zzz","sound":"ya"},"cases":{}}' }), 'id');
    expect(a.settings).toMatchObject({ lang: 'id', countdown: 'normal', sound: true });
  });
  test('catatan kasus yang rusak dibuang, yang utuh dipertahankan', () => {
    const ok = { score: 65, ending: 'nyaris', result: 'nyaris', check: 2, calm: 0, slips: 1, lost: 450000, plays: 1 };
    const a = loadSave(mem({ [KEY]: JSON.stringify({ v: 2, settings: {}, cases: { otp: ok, rusak: { score: 'banyak' } } }) }), 'id');
    expect(a.cases).toEqual({ otp: ok });
  });
});

describe('progress v1', () => {
  const v1 = JSON.stringify({ settings: { sound: false, music: true, dim: true, motion: true, speed: 'slow', lang: 'en' }, achievements: { otp_sentinel: 'x' }, cases: { otp: { score: 120, cleared: true }, apk: { score: 90, cleared: true }, diamonds: { score: 100, cleared: true } } });
  test('setelan dibawa, nilai tidak, data lama tidak diubah', () => {
    const m = mem({ [KEY_V1]: v1 }), a = loadSave(m, 'id');
    expect(a.settings).toMatchObject({ sound: false, contrast: true, motion: true, speed: 'santai', lang: 'en' });
    expect(a.cases).toEqual({});
    expect(a.v1).toEqual(['otp', 'apk', 'diamonds']);
    storeSave(m, a);
    expect(m.d[KEY_V1]).toBe(v1);
  });
  test('format lama versi Juli tidak membuat game rusak', () => {
    const a = loadSave(mem({ [KEY_V1]: JSON.stringify({ completedCases: ['otp'], achievements: ['a'], settings: { soundEnabled: false, reducedMotion: true }, lang: 'id' }) }), 'en');
    expect(a.settings.speed).toBe('normal');
    expect(a.v1).toEqual([]);
  });
  test('save v2 lebih diutamakan daripada v1', () => {
    const m = mem({ [KEY_V1]: v1 }), a = loadSave(m, 'id');
    a.settings.lang = 'id';
    storeSave(m, a);
    expect(loadSave(m, 'en').settings.lang).toBe('id');
  });
});
