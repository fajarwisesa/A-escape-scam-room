import { cases } from '../cases/index.ts';
import { ui } from '../i18n.ts';
import { Frame } from '../phone/parts.tsx';
import { clock } from '../i18n.ts';
import type { Current } from '../store/play.ts';
import { useGame } from '../store/useGame.tsx';

export function Home({ now, onStart, onResume }: { now: Current | null; onStart: (id: string) => void; onResume: () => void }) {
  const { t, lang, save, canSave } = useGame();
  const running = now && !now.state.reasons ? now : null;
  const next = cases.find(c => !save.cases[c.id]), first = running?.def ?? next ?? cases[0];
  const go = running ? onResume : () => onStart(first.id);
  const last = running ? running.state.log.filter(e => e.who !== 'aku').at(-1)! : undefined, opening = first.nodes[first.start].say[0];
  const teaser = running || next ? { name: first.people[last?.who ?? opening.from].name, text: last?.text ?? opening.text } : undefined;
  return (
    <main className="home">
      <div className="home-text">
        <h1>{t(ui.headline).split(/(?<=\.)\s/).map(line => <span key={line}>{line} </span>)}</h1>
        <p>{t(ui.intro)}</p>
        <button className="btn primary big" onClick={go}>{t(running ? ui.resume : next ? ui.start : ui.again)}</button>
        {!running && !next && <p className="muted">{t(ui.more)}</p>}
        {!canSave && <p className="muted" role="status">{t(ui.noSave)}</p>}
      </div>
      <div className="home-phone">
        <Frame turn={running?.state.turn ?? 0} className="locked">
          <p className="lock-clock" aria-hidden="true">{clock(running?.state.turn ?? 0, lang)}</p>
          {teaser && <div className="alert"><button className="alert-open" onClick={go}><b>{t(teaser.name)}</b><span>{t(teaser.text)}</span></button></div>}
        </Frame>
      </div>
    </main>
  );
}
