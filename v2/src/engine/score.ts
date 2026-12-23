import type { GameState } from './engine.ts';
import type { CaseDef, Ending, Probe, Trail } from './schema.ts';

export interface CaseRecord {
  score: number;
  ending: string;
  result: Ending['result'];
  check: 0 | 1 | 2;
  calm: number;
  slips: number;                    // berapa kali terpancing, di permainan yang akhirnya selamat
  lost: number;                     // uang terbanyak yang pernah hilang di kasus ini
  plays: number;
  trails?: Trail[];                 // jejak pelaku yang pernah terlihat di kasus ini. Simpanan lama belum punya
}
export type CaseInfo = Pick<CaseDef, 'id' | 'chapter' | 'size'> & { sah?: boolean };

const RESULT = { aman: 50, nyaris: 25, salahTuduh: 10, rugi: 0 };
const CHECK = [0, 10, 30];
const RETRY_MAX = 80;

export const TRAILS: Trail[] = ['skrip', 'rekening', 'situs', 'data'];
const ordered = (list: (Trail | undefined)[]): Trail[] => TRAILS.filter(k => list.includes(k));
/** Semua jejak yang sudah disimpan pemain. Dipakai di kasus akhir. */
export const trailsOf = (records: Record<string, CaseRecord>): Trail[] => ordered(Object.values(records).flatMap(r => r.trails ?? []));

export function score(c: CaseDef, s: GameState, retry = false) {
  const e = c.endings[s.end!];
  const result = e.points ?? RESULT[e.result];
  const check = e.result === 'rugi' ? Math.min(10, CHECK[s.check]) : CHECK[s.check];
  const reasons = 10 * (s.reasons ?? []).filter(id => c.notes[id].proves).length;
  const full = e.ask ? result + check + reasons : Math.round((result + check) * 100 / 80);
  const capped = retry && full > RETRY_MAX;
  // Selingan tidak punya bagian alasan, jadi dua bagian lainnya dibesarkan supaya jumlahnya tetap 100.
  const shown = e.ask ? result : Math.round(result * 100 / 80);
  return { result: shown, check: e.ask ? check : full - shown, reasons, total: capped ? RETRY_MAX : full, capped };
}

/** Pilihan alasan untuk Rani: maksimal 2 yang kuat dan 2 pengecoh, semuanya sudah dilihat pemain. */
export function reasonOptions(c: CaseDef, s: GameState): string[] {
  const seen = Object.keys(c.notes).filter(id => s.notes.includes(id));
  return [...seen.filter(id => c.notes[id].proves).slice(0, 2), ...seen.filter(id => !c.notes[id].proves).slice(0, 2)];
}

/** Bukti kuat yang sebenarnya bisa ditemukan, tapi tempatnya tidak dibuka. */
export function missed(c: CaseDef, s: GameState): { note: string; where: Probe['where'] }[] {
  if (s.check === 2 && !c.endings[s.end!].ask) return []; // selingan: satu cara cek yang benar sudah cukup
  const reachable = c.probes.filter(p => !p.from || p.from.some(n => s.path.includes(n)));
  return Object.keys(c.notes).flatMap(note => {
    const p = reachable.find(q => q.notes.includes(note));
    return p && c.notes[note].proves && !s.notes.includes(note) ? [{ note, where: p.where }] : [];
  }).slice(0, 2);
}

/** Menggabungkan permainan yang baru selesai dengan catatan lama. Yang disimpan nilai terbaik. */
export function merge(old: CaseRecord | undefined, c: CaseDef, s: GameState, retry = false): CaseRecord {
  const result = c.endings[s.end!].result;
  // Kalau berakhir aman, uang yang keluar memang dibayarkan dengan sadar, dan uang yang masuk bukan kerugian minus.
  const lost = result === 'aman' ? 0 : Math.max(0, c.saldo - s.saldo);
  const now: CaseRecord = {
    score: score(c, s, retry).total, ending: s.end!, result, check: s.check, calm: s.calm,
    slips: result === 'rugi' ? 0 : s.slips.length, lost, plays: 1, trails: ordered(s.notes.map(id => c.notes[id].trail)),
  };
  if (!old) return now;
  const best = now.score > old.score ? now : old;
  return {
    ...best, plays: old.plays + 1,
    check: now.check > old.check ? now.check : old.check,
    calm: Math.max(now.calm, old.calm), slips: Math.max(now.slips, old.slips), lost: Math.max(now.lost, old.lost),
    trails: ordered([...(old.trails ?? []), ...now.trails!]),
  };
}

export function average(records: Record<string, CaseRecord>, all: CaseInfo[]): number {
  let sum = 0, weight = 0;
  for (const c of all) if (records[c.id]) {
    const w = c.size === 'selingan' ? 1 : 5;
    sum += records[c.id].score * w;
    weight += w;
  }
  return weight ? sum / weight : 0;
}

export const RANKS = ['Digital Rookie', 'Digital Alert', 'Cyber Defender', 'Scam Investigator'];
export const RANK_MIN = [0, 60, 70, 80];

/** Indeks rank. Tidak pernah lebih rendah dari `held`. */
export function rankFor(records: Record<string, CaseRecord>, all: CaseInfo[], held = 0): number {
  const done = (chapters: number[]) => all.filter(c => chapters.includes(c.chapter)).every(c => records[c.id]);
  const gates = [true, done([1]), done([1, 2]), done([1, 2, 3, 4])], avg = average(records, all);
  const earned = gates.reduce((top, open, i) => (open && avg >= RANK_MIN[i] ? i : top), 0);
  return Math.max(held, earned);
}

/** Semua pesan sampai bab ini sudah selesai. */
export const chapterDone = (records: Record<string, CaseRecord>, all: CaseInfo[], chapter: number): boolean => all.every(c => c.chapter > chapter || records[c.id]);

export function habits(records: Record<string, CaseRecord>, all: CaseInfo[] = []): { resmi: number; tenang: number; sadar: boolean; adil: number } {
  const done = Object.values(records);
  return {
    resmi: done.filter(r => r.check === 2).length,
    tenang: done.reduce((n, r) => n + r.calm, 0),
    adil: all.filter(c => c.sah && records[c.id] && records[c.id].result !== 'salahTuduh').length,
    sadar: Object.entries(records).some(([id, r]) => r.slips > 0 && r.result !== 'rugi' && !all.some(c => c.id === id && c.sah)), // salah tuduh bukan terpancing
  };
}
