import { useEffect, useRef, useState } from 'react';
import { play } from '../audio.ts';
import { shuffled } from '../engine/engine.ts';
import { reasonOptions } from '../engine/score.ts';
import { Avatar } from '../Icon.tsx';
import { ui } from '../i18n.ts';
import type { Current } from '../store/play.ts';
import { useGame } from '../store/useGame.tsx';
import { Bar } from './parts.tsx';

export function AskRani({ now, onReport, focus }: { now: Current; onReport: () => void; focus: React.Ref<HTMLHeadingElement> }) {
  const { state: s, def, run } = now, { t, act, save } = useGame(), end = def.endings[s.end!];
  const options = shuffled(reasonOptions(def, s).map(id => ({ id })), run.seed, 'rani');
  const [picked, setPicked] = useState<string[]>([]), [answered, setAnswered] = useState(false), next = useRef<HTMLButtonElement>(null), log = useRef<HTMLDivElement>(null);
  const sent = s.reasons, strong = (sent ?? []).filter(id => def.notes[id].proves).length;
  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => { setAnswered(true); play('pesan'); }, 1300 * { santai: 1.5, normal: 1, cepat: 0.4 }[save.settings.speed]);
    return () => clearTimeout(id);
  }, [Boolean(sent)]);
  useEffect(() => { if (answered) next.current?.focus({ preventScroll: true }); }, [answered]);
  const toggle = (id: string) => setPicked(p => (p.includes(id) ? p.filter(x => x !== id) : p.length < 2 ? [...p, id] : p));
  return (
    <div className="screen chat">
      <Bar title="Rani" sub={sent && !answered ? t(ui.typing) : undefined} focus={focus}><Avatar name="Rani" /></Bar>
      <div className="log" ref={log} role="log" aria-live="polite" aria-label={t(ui.chatWith, { who: 'Rani' })} tabIndex={0}>
        <p className="bubble last"><span className="sr">Rani: </span>{t(end.ask!)}</p>
        {sent?.map(id => <p key={id} className="bubble mine last"><span className="sr">{t(ui.you)}: </span>{t(def.notes[id].text)}</p>)}
        {sent && !answered && <p className="bubble dots" aria-hidden="true"><i /><i /><i /></p>}
        {answered && <p className="bubble last"><span className="sr">Rani: </span>{t([ui.rani0, ui.rani1, ui.rani2][strong], { real: t(def.real!) })}</p>}
      </div>
      {!sent && (
        <fieldset className="reasons">
          <legend>{t(ui.pick2)}</legend>
          {options.map(({ id }) => (
            <label key={id} className={picked.includes(id) ? 'on' : ''}>
              <input type="checkbox" checked={picked.includes(id)} disabled={picked.length === 2 && !picked.includes(id)} onChange={() => toggle(id)} />
              <span>{t(def.notes[id].text)}</span>
            </label>
          ))}
          <div className="reasons-send">
            <span role="status">{t(ui.picked, { n: picked.length })}</span>
            <button className="btn primary" disabled={picked.length < 2} onClick={() => { log.current?.focus({ preventScroll: true }); play('kirim'); act({ t: 'reasons', ids: picked }, s.turn); }}>{t(ui.send)}</button>
          </div>
        </fieldset>
      )}
      {answered && <div className="replies"><button ref={next} className="btn primary wide" onClick={onReport}>{t(ui.seeReport)}</button></div>}
    </div>
  );
}
