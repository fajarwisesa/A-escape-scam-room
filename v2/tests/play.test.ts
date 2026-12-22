import { describe, expect, test } from 'vitest';
import { caseById } from '../src/cases/index.ts';
import type { Action } from '../src/engine/engine.ts';
import { act, begin, close, current, rewind } from '../src/store/play.ts';
import { loadSave } from '../src/store/save.ts';
import type { Save } from '../src/store/save.ts';

const empty = { getItem: () => null, setItem: () => {} };
const fresh = () => begin(loadSave(empty, 'id'), 'otp', 1);
const pick = (...ids: string[]): Action[] => ids.map(id => ({ t: 'choose', id }));
const play = (save: Save, actions: Action[]) => actions.reduce((s, a) => act(s, a, s.current!.actions.length), save);
const near = [...pick('jadi', 'bukan', 'kasih', 'kok', 'beku'), { t: 'reasons', ids: ['mintakode', 'nama'] } as Action];

describe('menjalankan kasus', () => {
  test('klik ganda tidak melewati satu titik cerita', () => {
    const a = act(fresh(), { t: 'choose', id: 'jadi' }, 0);
    expect(act(a, { t: 'choose', id: 'bukan' }, 0)).toBe(a);
    expect(current(a)!.state.node).toBe('masuk');
  });
  test('aksi yang tidak sah tidak mengubah apa-apa', () => {
    const a = fresh();
    expect(act(a, { t: 'choose', id: 'kasih' }, 0)).toBe(a);
  });
  test('nilai baru tersimpan setelah menjawab Rani, sekali saja', () => {
    const before = play(fresh(), near.slice(0, -1));
    expect(before.cases).toEqual({});
    const after = play(before, near.slice(-1));
    expect(after.cases.otp).toMatchObject({ score: 65, plays: 1 });
    expect(act(after, near.at(-1)!, after.current!.actions.length)).toBe(after);
  });
  test('satu kasus tuntas belum cukup untuk naik rank', () => {
    expect(play(fresh(), near).rank).toBe(0);
  });
});

describe('mengulang', () => {
  test('ulang dari momen terpancing, bukan dari awal', () => {
    const again = rewind(play(fresh(), near), 2, 9);
    expect(current(again)!.state).toMatchObject({ node: 'batal', saldo: 1250000 });
    expect(again.current).toMatchObject({ retry: true, seed: 9 });
  });
  test('main lagi dari awal juga dihitung ulangan', () => {
    const done = close(play(fresh(), near));
    expect(done.current).toBeUndefined();
    expect(begin(done, 'otp', 2).current).toMatchObject({ retry: true, actions: [] });
    expect(fresh().current!.retry).toBe(false);
  });
  test('ulangan yang sempurna tetap tersimpan 80', () => {
    const again = rewind(play(fresh(), near), 2, 9);
    const done = play(again, [{ t: 'probe', id: 'telbank' }, { t: 'block' }, { t: 'reasons', ids: ['bank', 'mintakode'] }]);
    expect(done.cases.otp).toMatchObject({ score: 80, ending: 'lapor', plays: 2 });
  });
});

test('permainan tersimpan yang tidak cocok dengan naskah baru mulai dari awal', () => {
  const a = fresh();
  const old = { ...a, current: { ...a.current!, actions: pick('jadi', 'pilihanyangsudahdihapus') } };
  expect(current(old)!.state).toMatchObject({ node: 'rani', turn: 0 });
  expect(current(old)!.run.actions).toEqual([]);
  expect(act(old, { t: 'choose', id: 'jadi' }, 0).current!.actions).toEqual(pick('jadi'));
  expect(current({ ...a, current: { ...a.current!, caseId: 'tidakada' } })).toBeNull();
});

describe('klik yang bersamaan dengan hal yang terjadi sendiri', () => {
  const at = (id: string) => begin(fresh(), id, 1);
  test('mengecek tidak membuang klik pemain yang datang di saat yang sama', () => {
    let s = act(at('verifikasi'), { t: 'probe', id: 'tautan' }, 0);
    s = act(s, { t: 'choose', id: 'buka' }, 0); // layarnya belum sempat tahu bahwa pengecekan sudah tercatat
    expect(s.current!.actions).toEqual([{ t: 'probe', id: 'tautan' }, { t: 'choose', id: 'buka' }]);
  });
  test('senggolan Rani juga tidak membuang balasan pemain', () => {
    const c = caseById('otp')!, id = c.nodes[c.start].choices[0].id;
    const s = act(at('otp'), { t: 'choose', id }, 0), node = current(s)!.state.node;
    expect(c.nodes[node].nudge).toBeDefined();
    const reply = c.nodes[node].choices.find(x => !x.at && !x.needs)!.id;
    expect(act(act(s, { t: 'nudge' }, 1), { t: 'choose', id: reply }, 1).current!.actions).toHaveLength(3);
  });
  test('klik kedua di tombol yang sama tetap diabaikan', () => {
    const s = act(at('verifikasi'), { t: 'choose', id: 'beneran' }, 0);
    expect(act(s, { t: 'choose', id: 'tahan' }, 0)).toBe(s);
    expect(act(at('verifikasi'), { t: 'choose', id: 'beneran' }, 3).current!.actions).toEqual([]);
  });
});
