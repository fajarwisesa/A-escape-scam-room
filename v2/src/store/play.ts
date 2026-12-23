import { caseById, catalog } from '../cases/index.ts';
import { replay, start, step } from '../engine/engine.ts';
import type { Action, GameState } from '../engine/engine.ts';
import type { CaseDef } from '../engine/schema.ts';
import { merge, rankFor, trailsOf } from '../engine/score.ts';
import type { Run, Save } from './save.ts';

export interface Current { run: Run; def: CaseDef; state: GameState }

/** Permainan yang sedang berjalan. Kalau aksinya tidak cocok lagi dengan naskah, kasusnya mulai dari awal. */
export function current(save: Save): Current | null {
  const run = save.current, def = run && caseById(run.caseId);
  if (!run || !def) return null;
  const state = replay(def, run.actions, run.trails);
  return state ? { run, def, state } : { run: { ...run, actions: [] }, def, state: start(def, run.trails) };
}

/** Kasusnya benar-benar selesai: Rani sudah dijawab, atau memang tidak bertanya. */
export const settled = (def: CaseDef, s: GameState): boolean => Boolean(s.end && (s.reasons || !def.endings[s.end].ask));

export function begin(save: Save, caseId: string, seed: number): Save {
  return { ...save, current: { caseId, seed, retry: Boolean(save.cases[caseId]), actions: [], trails: trailsOf(save.cases) } };
}

/** `turn` adalah giliran yang dilihat pemain saat mengeklik. Klik yang terlambat diabaikan, kecuali yang terjadi sejak itu cuma pengecekan atau senggolan Rani, karena ceritanya belum bergerak. */
export function act(save: Save, a: Action, turn: number): Save {
  const now = current(save);
  if (!now || turn > now.run.actions.length || now.run.actions.slice(turn).some(x => x.t !== 'probe' && x.t !== 'nudge')) return save;
  const { run, def, state } = now, next = step(def, state, a);
  if (!next) return save;
  const out: Save = { ...save, current: { ...run, actions: [...run.actions, a] } };
  if (!settled(def, next)) return out;
  const cases = { ...save.cases, [def.id]: merge(save.cases[def.id], def, next, run.retry) };
  const rank = rankFor(cases, catalog, save.rank);
  return { ...out, cases, rank, current: { ...out.current!, ...(rank > save.rank ? { rose: rank } : {}) } };
}

/** Kembali ke keadaan sebelum aksi ke-`at`. */
export function rewind(save: Save, at: number, seed: number): Save {
  const run = save.current;
  return run ? { ...save, current: { caseId: run.caseId, seed, retry: true, actions: run.actions.slice(0, at), trails: run.trails } } : save;
}

export function close(save: Save): Save {
  const { current: _done, ...rest } = save;
  return rest;
}
