import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Action } from '../engine/engine.ts';
import type { Txt } from '../engine/schema.ts';
import { fill } from '../i18n.ts';
import * as run from './play.ts';
import { loadSave, storeSave } from './save.ts';
import type { Lang, Save, Settings } from './save.ts';

export interface Game {
  save: Save;
  lang: Lang;
  canSave: boolean;
  calmMotion: boolean;              // gerak dikurangi, dari setelan game atau setelan perangkat
  t(x: Txt, values?: Record<string, string | number>): string;
  set(patch: Partial<Settings>): void;
  begin(caseId: string): void;
  act(a: Action, turn: number): void;
  rewind(at: number): void;
  close(): void;
  erase(): void;
}

const Ctx = createContext<Game | null>(null);
const nothing = { getItem: () => null, setItem: () => { throw new Error('tidak ada penyimpanan'); } };
const storage = (() => { try { return window.localStorage; } catch { return nothing; } })();
const seed = () => Math.floor(Math.random() * 2 ** 31);

function useDeviceCalm(): boolean {
  const query = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)'), []);
  const [on, setOn] = useState(query.matches);
  useEffect(() => {
    const f = () => setOn(query.matches);
    query.addEventListener('change', f);
    return () => query.removeEventListener('change', f);
  }, [query]);
  return on;
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState(() => loadSave(storage, navigator.language || 'id'));
  const [canSave, setCanSave] = useState(true);
  const calmMotion = useDeviceCalm() || save.settings.motion;
  const lang = save.settings.lang;

  useEffect(() => setCanSave(storeSave(storage, save)), [save]);
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.classList.toggle('calm', calmMotion);
    root.classList.toggle('contrast', save.settings.contrast);
  }, [lang, calmMotion, save.settings.contrast]);

  const t = useCallback((x: Txt, values?: Record<string, string | number>) => (values ? fill(x[lang], values) : x[lang]), [lang]);
  const game = useMemo<Game>(() => ({
    save, lang, canSave, calmMotion, t,
    set: patch => setSave(s => ({ ...s, settings: { ...s.settings, ...patch } })),
    begin: id => { const n = seed(); setSave(s => run.begin(s, id, n)); },
    act: (a, turn) => setSave(s => run.act(s, a, turn)),
    rewind: at => { const n = seed(); setSave(s => run.rewind(s, at, n)); },
    close: () => setSave(run.close),
    erase: () => setSave(s => ({ v: 2, settings: s.settings, cases: {}, rank: 0, v1: [] })),
  }), [save, lang, canSave, calmMotion, t]);
  return <Ctx.Provider value={game}>{children}</Ctx.Provider>;
}

export function useGame(): Game {
  const g = useContext(Ctx);
  if (!g) throw new Error('useGame dipakai di luar GameProvider');
  return g;
}
