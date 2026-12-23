import { caseById, catalog } from '../cases/index.ts';
import { habits, RANK_MIN, RANKS } from '../engine/score.ts';
import { HABITS, listing, RESULT, rupiah, TRAIL, ui } from '../i18n.ts';
import { averageShown, trailRows } from '../phone/view.ts';
import { useGame } from '../store/useGame.tsx';

export function Progress({ onPlay }: { onPlay: (id: string) => void }) {
  const { t, lang, save } = useGame();
  const done = Object.keys(save.cases).filter(id => caseById(id)), next = save.rank + 1, h = habits(save.cases, catalog), honest = catalog.filter(c => c.sah).length;
  const lost = Object.values(save.cases).reduce((n, r) => n + r.lost, 0), left = catalog.length - done.length;
  const habit: [keyof typeof HABITS, boolean, string][] = [
    ['resmi', h.resmi >= 5, `${Math.min(h.resmi, 5)}/5`], ['tenang', h.tenang >= 3, `${Math.min(h.tenang, 3)}/3`], ['adil', h.adil === honest, `${h.adil}/${honest}`], ['sadar', h.sadar, h.sadar ? '1/1' : '0/1'],
  ];
  return (
    <main className="prose progress">
      <h1 tabIndex={-1}>{RANKS[save.rank]}</h1>
      {done.length > 0 && <p className="lead">{t(ui.average, { n: averageShown(save.cases) })}</p>}
      {RANKS[next] && <p>{t(ui.nextRank, { rank: RANKS[next], what: next < 3 ? t(ui.chapter, { n: next }) : t(ui.everything), n: RANK_MIN[next] })}</p>}

      <h2>{t(ui.cases)}</h2>
      {done.length === 0 && <p>{t(ui.noCases)}</p>}
      <ul className="case-list">
        {done.map(id => {
          const r = save.cases[id], c = caseById(id)!;
          return (
            <li key={id}>
              <span><b>{t(c.title)}</b><span>{t(RESULT[r.result])}, {t(c.endings[r.ending]?.title ?? c.title)}</span></span>
              <b className="num">{r.score}</b>
              <button className="btn small" onClick={() => onPlay(id)}>{t(ui.again)}</button>
            </li>
          );
        })}
      </ul>
      {left > 0 && <p className="muted">{t(ui.moreLeft, { n: left })}</p>}
      {lost > 0 && <p className="lost">{t(ui.lost)} <b>{rupiah(lost, lang)}</b></p>}

      {done.length > 0 && (
        <>
          <h2>{t(ui.trails)}</h2>
          <p>{t(ui.trailsWhy)}</p>
          <ul className="habits trails">
            {trailRows(save.cases).map(r => {
              const list = listing(r.cases.map(id => t(caseById(id)!.title)), lang);
              return <li key={r.id} className={r.found ? 'got' : ''}><b>{t(TRAIL[r.id].name)}</b><span>{t(r.found ? ui.found : ui.notFound)}</span>{r.found && <p>{t(TRAIL[r.id].text)}</p>}{list && <p>{t(r.found ? ui.foundIn : ui.lookIn, { list })}</p>}</li>;
            })}
          </ul>
        </>
      )}

      <h2>{t(ui.habits)}</h2>
      <ul className="habits">
        {habit.map(([k, got, n]) => <li key={k} className={got ? 'got' : ''}><b>{t(HABITS[k].name)}</b><span className="num">{n}</span><p>{t(HABITS[k].how)}</p></li>)}
      </ul>
    </main>
  );
}
