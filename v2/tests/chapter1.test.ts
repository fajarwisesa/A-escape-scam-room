import { describe, expect, test } from 'vitest';
import { available, caseById, cases, catalog } from '../src/cases/index.ts';
import { actionsAt, probeAt, replay, replies, talkingTo } from '../src/engine/engine.ts';
import type { Action, GameState } from '../src/engine/engine.ts';
import type { CaseDef } from '../src/engine/schema.ts';
import { habits, missed, score } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { preview, threads, waitBefore } from '../src/phone/view.ts';
import { act, begin, rewind } from '../src/store/play.ts';
import { loadSave } from '../src/store/save.ts';
import type { Save } from '../src/store/save.ts';

const def = (id: string): CaseDef => caseById(id)!;
/** 'x' memilih balasan, '?x' mengecek, '#' memblokir, '!' waktu habis. */
const acts = (path: string): Action[] => path.split(' ').filter(Boolean).map(x => (x === '#' ? { t: 'block' } : x === '!' ? { t: 'expire' } : x[0] === '?' ? { t: 'probe', id: x.slice(1) } : { t: 'choose', id: x }));
const run = (id: string, path: string): GameState => replay(def(id), acts(path))!;
const empty = loadSave({ getItem: () => null, setItem: () => {} }, 'id');
const rec = (score: number, more: Partial<CaseRecord> = {}): CaseRecord => ({ score, ending: 'x', result: 'aman', check: 0, calm: 0, slips: 0, lost: 0, plays: 1, ...more });
const finish = (save: Save, id: string, list: Action[]) => list.reduce((s, a) => act(s, a, s.current!.actions.length), begin(save, id, 1));

test('bab 1 lengkap: empat pesan', () => {
  expect(cases.filter(c => c.chapter === 1).map(c => c.id)).toEqual(catalog.filter(c => c.chapter === 1).map(c => c.id));
});

describe('grup chat', () => {
  const s = run('diamond', 'gas');
  test('semua anggota masuk ke satu percakapan, dan balasanku juga', () => {
    expect(talkingTo(def('diamond'), 'klaim')).toBe('grup');
    expect([...new Set(s.log.map(e => e.thread))]).toEqual(['grup']);
    expect([...new Set(s.log.map(e => e.who))].sort()).toEqual(['aku', 'bimo', 'nando']);
  });
  test('daftar pesan menyebut siapa yang bicara', () => {
    expect(preview(def('diamond'), s.log[0]).id).toMatch(/^Bimo: /);
    expect(preview(def('otp'), run('otp', '').log[0]).id).toMatch(/^dirr/);
  });
});

describe('tautan, file, dan halaman', () => {
  test('tautan dan file bisa diintip dulu, lalu dibuka dari sana', () => {
    for (const [id, path, link] of [['diamond', 'gas', 'klaim'], ['resi', 'makasih', 'resi']]) {
      const c = def(id), s = run(id, path);
      expect(s.log.some(e => e.link === link), id).toBe(true);
      expect(probeAt(c, s, 'tautan', link), id).toBeDefined();
      expect(actionsAt(c, s, `buka:${link}`), id).toHaveLength(1);
      expect(replies(c, s).some(x => x.at), id).toBe(false);
    }
  });
  test('yang belum dikirim belum bisa diintip', () => {
    expect(replay(def('resi'), acts('?file'))).toBeNull();
    expect(probeAt(def('diamond'), run('diamond', ''), 'tautan', 'klaim')).toBeUndefined();
  });
  test('mengintip file tidak memasang apa-apa', () => {
    const s = run('resi', 'makasih ?file');
    expect(s).toMatchObject({ node: 'masuk', check: 1, saldo: 1250000, slips: [] });
  });
  test('halaman web dan dialog izin tidak ikut masuk daftar pesan, dan tampil sekaligus', () => {
    const web = run('diamond', 'gas buka'), izin = run('resi', 'makasih buka');
    expect(web.log.at(-1)!.channel).toBe('web');
    expect(threads(web, web.log.length).map(x => x.id)).toEqual(['grup']);
    expect(threads(izin, izin.log.length).map(x => x.id)).toEqual(['kurir', 'ibu']);
    expect(waitBefore(web.log.at(-1)!, 'normal')).toBe(0);
  });
  test('rapor tahu mana yang diucapkan dan mana yang cuma ditekan', () => {
    expect(run('resi', 'makasih buka izin').slips.map(x => Boolean(x.tap))).toEqual([true, true]);
    expect(run('resi', 'makasih oke').slips.map(x => Boolean(x.tap))).toEqual([false]);
  });
});

describe('resi paket', () => {
  test('memberi izin menguras saldo, dan membekukan rekening menghentikannya', () => {
    expect(run('resi', 'makasih buka izin').saldo).toBe(550000);
    expect(run('resi', 'makasih buka izin beku')).toMatchObject({ end: 'sempat', saldo: 550000 });
    expect(run('resi', 'makasih buka izin tunggu')).toMatchObject({ end: 'rugi', saldo: 50000 });
  });
  test('memblokir tanpa mengecek menyisakan pertanyaan, dan mengecek ke Ibu atau kantor sama-sama menjawabnya', () => {
    expect(run('resi', 'makasih #').end).toBe('blokir');
    expect(run('resi', 'makasih ?telkilau #').end).toBe('lapor');
    expect(run('resi', 'makasih ?telibu #').end).toBe('lapor');
  });
});

describe('selingan', () => {
  const c = def('satpam');
  test('nilainya setara 100, dan rinciannya berjumlah sama dengan totalnya', () => {
    for (const path of ['oke', '?foto oke', '?telkilau oke', '#', '?telkilau #']) {
      const r = score(c, run('satpam', path));
      expect(r.result + r.check + r.reasons, path).toBe(r.total);
    }
    expect(score(c, run('satpam', '?telkilau oke')).total).toBe(100);
    expect(run('satpam', '#').end).toBe('salah');
  });
  test('kalau sudah dicek lewat jalur resmi, cara cek lainnya tidak dihitung terlewat', () => {
    expect(missed(c, run('satpam', '?telpos oke'))).toEqual([]);
    expect(missed(c, run('satpam', 'oke')).length).toBeGreaterThan(0);
  });
  test('nilai tersimpan tanpa menunggu pertanyaan Rani, sekali saja', () => {
    const done = finish(empty, 'satpam', acts('?telkilau oke'));
    expect(done.cases.satpam).toMatchObject({ score: 100, ending: 'terima', plays: 1 });
    expect(act(done, { t: 'block' }, done.current!.actions.length)).toBe(done);
  });
});

describe('urutan pesan', () => {
  const ids = (...done: string[]) => available(Object.fromEntries(done.map(id => [id, rec(70)]))).map(c => c.id);
  test('pemain baru mulai dari OTP, lalu bebas memilih, dan titipan satpam datang setelah kasus resi', () => {
    expect(ids()).toEqual(['otp']);
    expect(ids('otp')).toEqual(['resi', 'diamond']);
    expect(ids('otp', 'diamond')).toEqual(['resi']);
    expect(ids('otp', 'resi')).toEqual(['diamond', 'satpam']);
    expect(ids('otp', 'resi', 'diamond', 'satpam')).toEqual(['verifikasi']);
  });
});

describe('naik rank', () => {
  const before: Save = { ...empty, cases: { otp: rec(70), resi: rec(70), diamond: rec(70) } };
  test('ditandai di permainan yang menuntaskan bab, dan hilang saat diulang', () => {
    const done = finish(before, 'satpam', acts('?telkilau oke'));
    expect(done).toMatchObject({ rank: 1, current: { rose: 1 } });
    expect(rewind(done, 0, 2).current!.rose).toBeUndefined();
  });
  test('tidak ditandai kalau rata-ratanya belum cukup', () => {
    const low: Save = { ...empty, cases: { otp: rec(30), resi: rec(30), diamond: rec(30) } };
    expect(finish(low, 'satpam', acts('oke')).current!.rose).toBeUndefined();
  });
});

test('kebiasaan Adil menghitung pesan sah yang selesai tanpa salah tuduh', () => {
  expect(habits({ satpam: rec(60), otp: rec(90) }, catalog).adil).toBe(1);
  expect(habits({ satpam: rec(10, { result: 'salahTuduh' }) }, catalog).adil).toBe(0);
});
