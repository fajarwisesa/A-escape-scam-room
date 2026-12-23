import { describe, expect, test } from 'vitest';
import { cases, caseById } from '../src/cases/index.ts';
import { audit } from '../src/engine/audit.ts';
import { replay, replies, start, step } from '../src/engine/engine.ts';
import type { Action } from '../src/engine/engine.ts';
import type { CaseDef, Trail } from '../src/engine/schema.ts';
import { merge, TRAILS, trailsOf } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { act, begin, current, rewind } from '../src/store/play.ts';
import { KEY, loadSave } from '../src/store/save.ts';
import type { Save } from '../src/store/save.ts';
import { scam } from './samples.ts';

const rec = (trails?: Trail[]): CaseRecord => ({ score: 70, ending: 'x', result: 'aman', check: 0, calm: 0, slips: 0, lost: 0, plays: 1, ...(trails ? { trails } : {}) });
const fresh = (): Save => loadSave({ getItem: () => null, setItem: () => {} }, 'id');
const from = (data: unknown): Save => loadSave({ getItem: k => (k === KEY ? JSON.stringify(data) : null), setItem: () => {} }, 'id');
/** Kasus contoh yang satu balasannya baru muncul kalau pemain punya jejak rekening. */
const withTrail = (): CaseDef => {
  const c = structuredClone(scam), at = c.nodes[c.start];
  at.choices = [...at.choices.slice(0, 2), { ...at.choices.find(x => !x.slip)!, id: 'jejak', needs: { trail: 'rekening' } }];
  return c;
};

describe('jejak membuka balasan', () => {
  const c = withTrail(), ids = (trails?: Trail[]) => replies(c, start(c, trails)).map(x => x.id);
  test('tanpa jejak balasannya tidak ada, dan tidak bisa dipaksa', () => {
    expect(ids()).not.toContain('jejak');
    expect(ids(['situs'])).not.toContain('jejak');
    expect(step(c, start(c), { t: 'choose', id: 'jejak' })).toBeNull();
    expect(replay(c, [{ t: 'choose', id: 'jejak' }])).toBeNull();
  });
  test('dengan jejaknya, balasannya muncul dan bisa diulang dari daftar aksi', () => {
    expect(ids(['rekening'])).toContain('jejak');
    expect(replay(c, [{ t: 'choose', id: 'jejak' }], ['rekening'])!.turn).toBe(1);
  });
});

describe('jejak yang disimpan', () => {
  const otp = caseById('otp')!;
  const done = (path: string) => replay(otp, path.split(' ').map((id): Action => (id === '#' ? { t: 'block' } : { t: 'choose', id })))!;
  const kept = () => done('jadi bukan otp beku'), missed = () => done('siang #');
  test('tercatat kalau tandanya benar-benar terlihat', () => {
    expect(kept().notes).toContain('rahasia');
    expect(merge(undefined, otp, kept()).trails).toEqual(['skrip']);
    expect(missed().notes).not.toContain('rahasia');
    expect(merge(undefined, otp, missed()).trails).toEqual([]);
  });
  test('ulangan menambah jejak, tidak pernah menghapusnya, walau nilainya lebih rendah', () => {
    const a = merge(undefined, otp, kept()), b = merge(undefined, otp, missed());
    expect(merge(a, otp, missed()).trails).toEqual(['skrip']);
    expect(merge(b, otp, kept()).trails).toEqual(['skrip']);
  });
  test('dikumpulkan dari semua kasus tanpa kembar, dengan urutan tetap', () => {
    expect(trailsOf({ kerja: rec(['situs', 'rekening']), otp: rec(['skrip']), diamond: rec(['rekening']) })).toEqual(['skrip', 'rekening', 'situs']);
    expect(TRAILS).toHaveLength(4);
  });
  test('simpanan lama yang belum mencatat jejak tetap jalan', () => {
    expect(trailsOf({ otp: rec() })).toEqual([]);
    expect(merge(rec(), otp, kept()).trails).toEqual(['skrip']);
  });
});

describe('jejak ikut permainan yang sedang berjalan', () => {
  const save = (): Save => ({ ...fresh(), cases: { otp: rec(['skrip']), diamond: rec(['rekening']) } });
  test('dibekukan saat kasus dimulai, dan tetap ada waktu mengulang dari satu titik', () => {
    const s = begin(save(), 'resi', 1);
    expect(s.current!.trails).toEqual(['skrip', 'rekening']);
    expect(current(s)!.state.trails).toEqual(['skrip', 'rekening']);
    const first = caseById('resi')!.nodes[caseById('resi')!.start].choices[0].id;
    expect(rewind(act(s, { t: 'choose', id: first }, 0), 0, 2).current!.trails).toEqual(['skrip', 'rekening']);
  });
  test('isi simpanan yang rusak dibuang, permainannya tidak', () => {
    const s = from({ ...save(), cases: { otp: { ...rec(), trails: ['skrip', 'hantu', 7] }, resi: { ...rec(), trails: 'skrip' } }, current: { caseId: 'resi', seed: 1, retry: false, actions: [], trails: { a: 1 } } });
    expect(s.cases.otp.trails).toEqual(['skrip']);
    expect(trailsOf(s.cases)).toEqual(['skrip']);
    expect(current(s)!.state.trails).toEqual([]);
  });
});

describe('pemeriksa naskah ikut mencoba jejak', () => {
  test('jalur yang cuma terbuka dengan jejak ikut diperiksa', () => {
    const c = withTrail();
    expect(audit(c).errors).toEqual([]);
    c.nodes.khusus = structuredClone(c.nodes[c.start]);
    c.nodes.khusus.choices = c.nodes.khusus.choices.slice(0, 2);
    c.nodes[c.start].choices.find(x => x.id === 'jejak')!.go = { node: 'khusus' };
    expect(audit(c).errors.join('\n')).not.toMatch(/khusus tidak pernah tercapai/);
  });
  test('tanpa jejak pun nilai penuh harus tetap bisa', () => {
    const c = withTrail();
    for (const n of Object.values(c.nodes)) for (const x of n.choices) if (x.check === 'resmi') x.needs = { trail: 'rekening' };
    c.probes = c.probes.filter(p => p.check !== 'resmi');
    c.nodes[c.start].choices.find(x => x.id === 'jejak')!.check = 'resmi';
    expect(audit(c).errors.join('\n')).toMatch(/tanpa jejak/);
  });
});

test('jejak hanya dipakai di kasus akhir', () => {
  for (const c of cases) if (c.chapter < 4) for (const [k, n] of Object.entries(c.nodes)) for (const x of n.choices) expect(x.needs && 'trail' in x.needs, `${c.id}/${k}/${x.id}`).toBeFalsy();
});
