import { available, unlocked } from '../cases/index.ts';
import { isPage } from '../engine/engine.ts';
import { Frame } from '../phone/parts.tsx';
import { asEntry, preview } from '../phone/view.ts';
import { clock, ui } from '../i18n.ts';
import { settled } from '../store/play.ts';
import type { Current } from '../store/play.ts';
import { useGame } from '../store/useGame.tsx';

export function Home({ now, onStart, onResume, onProgress }: { now: Current | null; onStart: (id: string) => void; onResume: () => void; onProgress: () => void }) {
  const { t, lang, save, canSave } = useGame();
  const running = now && !settled(now.def, now.state) ? now : null, waiting = running ? [] : available(save.cases);
  // Isi satu bab bebas urutannya, jadi semua pesan yang menunggu tampil sebagai notifikasi.
  const alerts = running
    ? [{ def: running.def, last: running.state.log.filter(e => e.who !== 'aku' && !isPage(e.channel)).at(-1)!, open: onResume }]
    : waiting.map(def => ({ def, last: asEntry(def.nodes[def.start].say[0]), open: () => onStart(def.id) }));
  const first = (running?.def ?? waiting[0])?.clock;
  const picks = !running && waiting.length > 0 && unlocked(save.settings.all, save.v1).some(c => !save.cases[c.id] && !waiting.includes(c));
  const [label, go] = running ? [ui.resume, onResume] : !waiting.length ? [ui.replay, onProgress] : [Object.keys(save.cases).length ? ui.next : ui.start, () => onStart(waiting[0].id)];
  return (
    <main className="home">
      <div className="home-text">
        <h1 tabIndex={-1}>{t(ui.headline).match(/[^.]+\./g)!.map(line => <span key={line}>{line.trim()} </span>)}</h1>
        <p>{t(ui.intro)}</p>
        <div className="home-go"><button className="btn primary big" onClick={go}>{t(label)}</button>{picks && <button className="btn" onClick={onProgress}>{t(ui.choose)}</button>}</div>
        {!alerts.length && <p className="muted">{t(ui.allDone)}</p>}
        {!canSave && <p className="muted" role="status">{t(ui.noSave)}</p>}
      </div>
      <div className={`home-phone ${alerts.length > 1 ? 'many' : ''}`}>
        <Frame turn={running?.state.turn ?? 0} start={first} className="locked">
          <p className="lock-clock" aria-hidden="true">{clock(running?.state.turn ?? 0, lang, first)}</p>
          {alerts.map(a => (
            <div className="alert" key={a.def.id}>
              <button className="alert-open" onClick={a.open}><b>{t(a.def.people[a.last.thread].name)}</b><span>{t(preview(a.def, a.last))}</span></button>
            </div>
          ))}
        </Frame>
      </div>
    </main>
  );
}
