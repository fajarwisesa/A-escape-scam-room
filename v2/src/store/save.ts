import type { Action, Countdown } from '../engine/engine.ts';
import type { Trail } from '../engine/schema.ts';
import { TRAILS } from '../engine/score.ts';
import type { CaseRecord } from '../engine/score.ts';

export const KEY = 'cyberEscape_v2';
export const KEY_V1 = 'cyberEscape_v1';

export type Lang = 'id' | 'en';
export interface Settings {
  lang: Lang;
  sound: boolean;
  music: boolean;
  speed: 'santai' | 'normal' | 'cepat';
  contrast: boolean;
  motion: boolean;                  // true: kurangi gerak
  countdown: Countdown;
  all: boolean;                     // semua kasus bisa dipilih di Rapor, untuk dipakai di kelas
}
export interface Run { caseId: string; seed: number; retry: boolean; actions: Action[]; rose?: number; trails?: Trail[] } // rose: rank baru yang didapat dari permainan ini. trails: jejak yang dimiliki saat kasusnya dimulai
export interface Save {
  v: 2;
  settings: Settings;
  cases: Record<string, CaseRecord>;
  rank: number;
  v1: string[];                     // kasus yang pernah tuntas di versi lama
  current?: Run;
}
type Store = Pick<Storage, 'getItem' | 'setItem'>;
type Bag = Record<string, unknown>;

const bag = (x: unknown): Bag => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Bag) : {});
const one = <T extends string>(x: unknown, all: readonly T[], fallback: T): T => (all.includes(x as T) ? (x as T) : fallback);
const flag = (x: unknown, fallback: boolean) => (typeof x === 'boolean' ? x : fallback);
/** Jejak yang tidak dikenal dibuang. Simpanan lama tidak punya, dan itu tidak apa-apa. */
const known = <T extends object>(x: T & { trails?: unknown }): T => { const { trails, ...rest } = x; return (Array.isArray(trails) ? { ...rest, trails: TRAILS.filter(k => trails.includes(k)) } : rest) as T; };
const num = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);

function read(store: Store, key: string): Bag | null {
  try {
    const raw = store.getItem(key);
    return raw ? bag(JSON.parse(raw)) : null;
  } catch {
    return null;                    // diblokir atau rusak: anggap kosong
  }
}

function settings(x: unknown, base: Settings): Settings {
  const s = bag(x);
  return {
    lang: one(s.lang, ['id', 'en'], base.lang),
    sound: flag(s.sound, base.sound),
    music: flag(s.music, base.music),
    speed: one(s.speed, ['santai', 'normal', 'cepat'], base.speed),
    contrast: flag(s.contrast, base.contrast),
    motion: flag(s.motion, base.motion),
    countdown: one(s.countdown, ['normal', 'double', 'off'], base.countdown),
    all: flag(s.all, base.all),
  };
}

function record(x: unknown): CaseRecord | null {
  const r = bag(x);
  const ok = [r.score, r.calm, r.slips, r.lost, r.plays].every(num) && [0, 1, 2].includes(r.check as number)
    && typeof r.ending === 'string' && ['aman', 'nyaris', 'salahTuduh', 'rugi'].includes(r.result as string);
  return ok ? known(x as CaseRecord) : null;
}

function run(x: unknown): Run | undefined {
  const r = bag(x);
  const ok = typeof r.caseId === 'string' && num(r.seed) && typeof r.retry === 'boolean' && Array.isArray(r.actions)
    && r.actions.every(a => typeof bag(a).t === 'string' && (bag(a).t !== 'reasons' || Array.isArray(bag(a).ids)));
  return ok ? known(x as Run) : undefined;
}

/** Setelan versi lama dibawa, nilainya tidak, karena hitungannya berbeda. */
function fromV1(old: Bag, base: Settings): Pick<Save, 'settings' | 'v1'> {
  const s = bag(old.settings), speed = { slow: 'santai', fast: 'cepat' }[String(s.speed)] ?? 'normal';
  return {
    settings: settings({ lang: s.lang, sound: s.sound, music: s.music, contrast: s.dim, motion: s.motion, speed }, base),
    v1: Object.entries(bag(old.cases)).filter(([, r]) => bag(r).cleared === true).map(([id]) => id),
  };
}

export function loadSave(store: Store, browserLang: string): Save {
  const base: Settings = {
    lang: browserLang.toLowerCase().startsWith('en') ? 'en' : 'id',
    sound: true, music: true, speed: 'normal', contrast: false, motion: false, countdown: 'normal', all: false,
  };
  const now = read(store, KEY);
  if (now?.v === 2) {
    const cases = Object.fromEntries(Object.entries(bag(now.cases)).flatMap(([id, r]) => (record(r) ? [[id, record(r)!]] : [])));
    const current = run(now.current);
    return {
      v: 2, settings: settings(now.settings, base), cases, rank: num(now.rank) ? Math.min(3, Math.max(0, Math.floor(now.rank))) : 0,
      v1: Array.isArray(now.v1) ? now.v1.filter(x => typeof x === 'string') : [], ...(current ? { current } : {}),
    };
  }
  const old = read(store, KEY_V1);
  return { v: 2, settings: base, v1: [], ...(old ? fromV1(old, base) : {}), cases: {}, rank: 0 };
}

/** False kalau browser menolak menyimpan. Game tetap jalan. */
export function storeSave(store: Store, data: Save): boolean {
  try {
    store.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
