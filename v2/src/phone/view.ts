// Bagian tampilan HP yang bisa dites tanpa browser.
import type { Entry, GameState } from '../engine/engine.ts';
import type { CaseDef } from '../engine/schema.ts';
import type { Settings } from '../store/save.ts';

/** Isi Catatan: hanya yang ditemukan pemain dengan mengecek sendiri. Tanda lain baru muncul saat Rani bertanya. */
export function foundNotes(c: CaseDef, s: GameState): string[] {
  return [...new Set(s.probes.flatMap(id => c.probes.find(p => p.id === id)!.notes))];
}

export interface Thread { id: string; last: Entry; index: number }

export function threads(s: GameState, shown: number): Thread[] {
  const byId = new Map<string, Thread>();
  s.log.slice(0, shown).forEach((last, index) => byId.set(last.thread, { id: last.thread, last, index }));
  return [...byId.values()].sort((a, b) => b.index - a.index);
}

const PACE: Record<Settings['speed'], number> = { santai: 1.6, normal: 1, cepat: 0.4 };

/** Jeda sebelum satu pesan tampil, seolah-olah sedang diketik. */
export function waitBefore(e: Entry, speed: Settings['speed']): number {
  if (e.who === 'aku') return 0;
  const typing = e.kind === 'notif' ? 900 : Math.min(2400, Math.max(700, 350 + e.text.id.length * 20));
  return Math.round(typing * PACE[speed]);
}
