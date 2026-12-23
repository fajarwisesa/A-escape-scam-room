import { useEffect, useRef } from 'react';
import { available, catalog } from '../cases/index.ts';
import { average, chapterDone, missed, RANK_MIN, RANKS, score } from '../engine/score.ts';
import { CHECKED, PLACE, RESULT, ui } from '../i18n.ts';
import type { Current } from '../store/play.ts';
import { slipTitle } from './view.ts';
import { useGame } from '../store/useGame.tsx';

export function Report({ now, onRetry, onPlay, onHome, onProgress }: { now: Current; onRetry: (at: number) => void; onPlay: (id: string) => void; onHome: () => void; onProgress: () => void }) {
  const { state: s, def, run } = now, { t, save } = useGame(), end = def.endings[s.end!], title = useRef<HTMLHeadingElement>(null);
  const r = score(def, s, run.retry), best = save.cases[def.id]?.score ?? r.total;
  const weak = (s.reasons ?? []).filter(id => !def.notes[id].proves), gaps = missed(def, s), strong = (s.reasons ?? []).length - weak.length;
  useEffect(() => { title.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, []);
  const next = available(save.cases).find(c => c.id !== def.id);
  // Bab tuntas: naik rank, atau tahu berapa yang masih kurang.
  const goal = { 1: 1, 2: 2, 3: 3, 4: 3 }[def.chapter], short = save.rank < goal && chapterDone(save.cases, catalog, def.chapter === 3 ? 4 : def.chapter);
  const news = run.rose ? t(ui.rose, { n: def.chapter, rank: RANKS[run.rose] }) : short ? t(ui.notYetRank, { n: def.chapter, avg: Math.round(average(save.cases, catalog)), rank: RANKS[goal], need: RANK_MIN[goal] }) : '';
  const rows: [string, string, number][] = [
    [t(ui.rowResult), t(RESULT[end.result]), r.result],
    [t(ui.rowCheck), t(CHECKED[s.check]), r.check],
    ...(end.ask ? [[t(ui.rowReasons), t(ui.strongOf, { n: strong }), r.reasons] as [string, string, number]] : []),
  ];
  return (
    <main className="report" data-result={end.result}>
      <header>
        <p className="report-case">{t(def.title)}</p>
        <h1 ref={title} tabIndex={-1}>{t(end.title)}</h1>
      </header>

      {news && <section className={`chapter ${run.rose ? 'rose' : ''}`}><p>{news}</p><button className="btn small" onClick={onProgress}>{t(ui.allCases)}</button></section>}

      <section className="report-score">
        <p className="score"><b>{r.total}</b> <span>{t(ui.scoreOf)}</span></p>
        <dl>{rows.map(([k, v, n]) => <div key={k}><dt>{k}</dt><dd>{v}</dd><dd className="num">{n}</dd></div>)}</dl>
        {r.capped && <p className="muted">{t(ui.capped)}</p>}
        {best > r.total && <p className="muted">{t(ui.best, { n: best })}</p>}
      </section>

      <div className="report-body">
        <section className="lesson"><h2>{t(ui.lesson)}</h2><p>{t(end.lesson)}</p></section>
        {s.slips.length > 0 && (
          <section>
            <h2>{t(slipTitle(def))}</h2>
            {s.slips.map(x => (
              <div className="slip" key={x.at}>
                {x.said && (x.tap ? <p className="tapped">{t(ui.tapped, { what: t(x.said) })}</p> : <p className="bubble mine last">{t(x.said)}</p>)}
                <p>{t(x.why)}</p>
                <button className="btn" onClick={() => onRetry(x.at)}>{t(ui.retryHere)}</button>
              </div>
            ))}
          </section>
        )}
        {weak.length > 0 && <section><h2>{t(ui.notProof)}</h2><dl className="facts">{weak.map(id => <div key={id}><dt>{t(def.notes[id].text)}</dt><dd>{t(def.notes[id].why!)}</dd></div>)}</dl></section>}
        {gaps.length > 0 && <section><h2>{t(ui.missed)}</h2><dl className="facts">{gaps.map(g => <div key={g.note}><dt>{t(def.notes[g.note].text)}</dt><dd>{t(PLACE[g.where]).replace(/^./, c => c.toUpperCase())}.</dd></div>)}</dl></section>}
      </div>

      <footer>
        {next && <button className="btn primary" onClick={() => onPlay(next.id)}>{t(ui.next)}</button>}
        <button className={`btn ${next ? '' : 'primary'}`} onClick={() => onPlay(def.id)}>{t(ui.again)}</button>
        <button className="btn" onClick={onHome}>{t(ui.home)}</button>
        {!next && <p className="muted">{t(ui.more)}</p>}
      </footer>
    </main>
  );
}
