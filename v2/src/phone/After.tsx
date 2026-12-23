import { useEffect, useRef, useState } from 'react';
import { play } from '../audio.ts';
import { replay } from '../engine/engine.ts';
import { Icon } from '../Icon.tsx';
import { clock, rupiah, ui } from '../i18n.ts';
import type { Current } from '../store/play.ts';
import { useGame } from '../store/useGame.tsx';
import { asEntry, preview } from './view.ts';

/** Angka yang bergerak dari saldo lama ke saldo baru. Langsung ke hasil kalau gerak dikurangi. */
function useSlide(from: number, to: number, still: boolean): number {
  const [n, setN] = useState(still ? to : from);
  useEffect(() => {
    if (still || from === to) { setN(to); return; }
    let id = 0;
    const t0 = performance.now() + 500;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1100));
      setN(Math.round((from + (to - from) * (1 - (1 - p) ** 3)) / 1000) * 1000);
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [from, to, still]);
  return n;
}

/** Akibatnya, sebagai kejadian di layar HP. Tidak ada tulisan benar atau salah di sini. */
export function After({ now, time, onJump, onAsk, onReport, focus }: { now: Current; time: number; onJump: () => void; onAsk: () => void; onReport: () => void; focus: React.Ref<HTMLHeadingElement> }) {
  const { state: s, def, run } = now, { t, lang, save, calmMotion } = useGame();
  const end = def.endings[s.end!], total = end.after.length + 1, [n, setN] = useState(0);
  const before = useRef(replay(def, run.actions.slice(0, -1), run.trails)?.saldo ?? s.saldo).current;
  const saldo = useSlide(before, s.saldo, calmMotion);
  const pace = { santai: 1.5, normal: 1, cepat: 0.4 }[save.settings.speed];
  useEffect(() => {
    if (n >= total) return;
    const id = setTimeout(() => { setN(n + 1); onJump(); play('notif'); }, (n === total - 1 ? 1900 : 1200) * pace);
    return () => clearTimeout(id);
  }, [n, total, pace]);
  const head = end.after.find(m => m.kind === 'judul'), rows = end.after.map((m, i) => ({ m, i })).filter(({ m, i }) => m.kind !== 'judul' && i < n);
  return (
    <div className="screen after">
      <p className="after-clock" aria-hidden="true">{clock(0, lang, time)}</p>
      <h2 ref={focus} tabIndex={-1} className="after-balance"><span>{t(def.purse === 'ibu' ? ui.balanceMum : def.purse ? ui.balanceRona : ui.balance)}</span>{rupiah(saldo, lang)}</h2>
      <div className="after-list" role="log" aria-live="polite">
        {head && n > 0 && <p className="after-time">{t(head.text)}</p>}
        {rows.map(({ m, i }) => <div className="alert still" key={i}><p><b>{t(def.people[m.in ?? m.from].name)}</b><span>{t(preview(def, asEntry(m)))}</span></p></div>)}
        {n >= total && end.ask && (
          <div className="alert">
            <button className="alert-open" onClick={onAsk}><b>Rani</b><span>{t(end.ask)}</span></button>
            <button className="icon-btn" onClick={onAsk} aria-label={t(ui.open)}><Icon name="chat" size={20} /></button>
          </div>
        )}
      </div>
      {n >= total && !end.ask && <button className="btn primary wide after-next" onClick={onReport}>{t(ui.seeReport)}</button>}
    </div>
  );
}
