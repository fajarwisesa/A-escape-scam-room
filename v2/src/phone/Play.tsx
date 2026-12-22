import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { play, ring } from '../audio.ts';
import { actionsAt, pressureSeconds, probeAt, replies, shuffled, talkingTo } from '../engine/engine.ts';
import type { Action } from '../engine/engine.ts';
import { Icon } from '../Icon.tsx';
import { ui } from '../i18n.ts';
import type { Current } from '../store/play.ts';
import { useGame } from '../store/useGame.tsx';
import { After } from './After.tsx';
import { Bank, Contacts, Dial, Inbox, NoteList, Profile } from './Apps.tsx';
import { AskRani } from './AskRani.tsx';
import { contacts } from './contacts.ts';
import { useCountdown, useFocusOn, usePlayback } from './hooks.ts';
import { Bar, Frame } from './parts.tsx';
import type { Menu } from './parts.tsx';
import { Call, Chat } from './Talk.tsx';
import { foundNotes, threads } from './view.ts';

type View =
  | { app: 'inbox' } | { app: 'chat'; id: string } | { app: 'profile'; id: string } | { app: 'call' }
  | { app: 'contacts' } | { app: 'dial'; id: string } | { app: 'bank' } | { app: 'notes' };

const minutes = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Satu permainan. Komponen ini dipasang ulang tiap kali kasus dimulai atau diulang. */
export function Play({ now, paused, menu, onReport }: { now: Current; paused: boolean; menu: Menu; onReport: () => void }) {
  const { state: s, def, run } = now, { act, t, save } = useGame();
  const node = def.nodes[s.node], talker = talkingTo(def, s.node), onCall = node.channel === 'telepon';
  const resumed = useRef(run.actions.length > 0).current;

  const [view, setView] = useState<View>(onCall ? { app: 'call' } : { app: 'chat', id: talker });
  const [answered, setAnswered] = useState(onCall);
  const [asking, setAsking] = useState(false);
  const ringing = onCall && !answered;
  const { shown, done, typing, skip } = usePlayback(s.log, resumed ? s.log.length : 1, save.settings.speed, ringing || Boolean(s.end));
  const go = useCallback((a: Action) => act(a, s.turn), [act, s.turn]);

  // Telepon mengambil alih layar, dan setelah selesai kembali ke chat.
  const wasCall = useRef(onCall);
  useEffect(() => {
    if (onCall === wasCall.current) return;
    wasCall.current = onCall;
    setAnswered(false);
    setView(v => (onCall ? { app: 'call' } : v.app === 'call' ? { app: 'chat', id: talker } : v));
  }, [onCall, talker]);
  useEffect(() => (ringing && !s.end ? ring() : undefined), [ringing, s.end]);

  // Pesan yang sudah dibaca, dan notifikasi yang sudah ditutup.
  const list = useMemo(() => threads(s, shown), [s, shown]);
  const [read, setRead] = useState<Record<string, number>>(() => Object.fromEntries(resumed ? list.map(x => [x.id, x.index]) : []));
  const [hidden, setHidden] = useState(read);
  const openChat = view.app === 'chat' ? view.id : null;
  useEffect(() => {
    const x = list.find(y => y.id === openChat);
    if (x) setRead(r => (r[x.id] === x.index ? r : { ...r, [x.id]: x.index }));
  }, [openChat, list]);
  const unread = (x: { id: string; index: number }) => x.id !== openChat && x.index > (read[x.id] ?? -1);
  const alerts = list.filter(x => x.last.channel === 'chat' && x.last.who !== 'aku' && unread(x) && x.index > (hidden[x.id] ?? -1)).slice(0, 3).reverse();
  const hideAlerts = () => setHidden(h => ({ ...h, ...Object.fromEntries(list.map(x => [x.id, x.index])) }));

  const heard = useRef(shown);
  useEffect(() => {
    const e = s.log[shown - 1];
    if (shown > heard.current && e && e.who !== 'aku' && e.channel === 'chat') play(e.thread === openChat ? 'pesan' : 'notif');
    heard.current = shown;
  }, [shown]);

  // Menyelidiki: membuka tempatnya sudah cukup, tidak ada tombol "periksa".
  const probe = (where: Parameters<typeof probeAt>[2], target?: string) => probeAt(def, s, where, target);
  const here = view.app === 'chat' ? probe('pesan', view.id) : view.app === 'profile' ? probe('profil', view.id) ?? probe('profil')
    : view.app === 'bank' ? probe('app', 'bank') : view.app === 'dial' ? probe('kontak', view.id) : undefined;
  const facts = view.app === 'profile' && def.people[view.id].saved ? undefined : here;
  const [noted, setNoted] = useState<string[]>([]);
  const viewKey = `${view.app}${'id' in view ? view.id : ''}`;
  useEffect(() => setNoted([]), [viewKey]);
  useEffect(() => {
    if (!facts || s.probes.includes(facts.id)) return;
    const fresh = facts.notes.filter(n => !s.notes.includes(n));
    go({ t: 'probe', id: facts.id });
    if (fresh.length) { setNoted(fresh); play('catat'); }
  }, [facts?.id, s.turn]);

  // Waktu yang mendesak hanya berjalan setelah penipunya selesai bicara.
  const total = node.pressure ? pressureSeconds(node.pressure.sec, save.settings.countdown) : null;
  const ticking = Boolean(node.pressure) && done && !ringing && !s.end && !paused;
  const left = useCountdown(total, ticking, s.node, () => go({ t: 'expire' }));
  const deadline = ticking && left !== null ? t(ui.timeLeft, { s: minutes(left) }) : undefined;
  const spoken = !ticking || left === null || total === null ? '' : left <= 10 && left > 0 ? t(ui.timeSoon, { n: 10 }) : left > total - 5 ? t(ui.timeStart, { who: t(def.people[talker].name), n: total }) : '';
  // Rani menyenggol pemain yang lama diam.
  const quiet = node.nudge && done && !s.end && !paused && !s.nudged.includes(s.node) ? node.nudge.afterSec : null;
  useCountdown(quiet, quiet !== null, `${s.turn}-${view.app}`, () => go({ t: 'nudge' }));

  const title = useFocusOn<HTMLHeadingElement>(`${viewKey}${answered}${s.end ?? ''}${asking}`);
  const pick = (id: string) => { hideAlerts(); setNoted([]); play('kirim'); go({ t: 'choose', id }); };
  const block = node.block && !s.end ? () => go({ t: 'block' }) : undefined;
  const mayBlock = block && !def.people[talker].saved ? block : undefined;
  const choices = done && !ringing ? shuffled(replies(def, s), run.seed, s.node) : [];
  const notes = foundNotes(def, s).map(id => def.notes[id]);
  const mood = node.pressure && !ringing ? 'press' : 'calm';

  if (s.end) {
    return (
      <Frame turn={s.turn} className="solo" menu={menu}>
        {asking ? <AskRani now={now} focus={title} onReport={onReport} /> : <After now={now} focus={title} onAsk={() => setAsking(true)} />}
      </Frame>
    );
  }

  const dial = (id: string) => {
    const act = actionsAt(def, s, `kontak:${id}`)[0];
    if (act) go({ t: 'choose', id: act.id });
    else setView({ app: 'dial', id });
  };
  const freeze = actionsAt(def, s, 'app:bank')[0];
  const chatLog = (id: string) => s.log.slice(0, shown).filter(e => e.thread === id);
  const dock: { view: View; label: string; icon: 'chat' | 'people' | 'sun' | 'note'; badge?: number }[] = [
    { view: { app: 'inbox' }, label: t(ui.messages), icon: 'chat', badge: list.filter(x => x.last.channel === 'chat' && unread(x)).length },
    { view: { app: 'contacts' }, label: t(ui.contacts), icon: 'people' },
    { view: { app: 'bank' }, label: t(ui.bank), icon: 'sun' },
    { view: { app: 'notes' }, label: t(ui.notes), icon: 'note', badge: notes.length },
  ];
  const active = { inbox: 'inbox', chat: 'inbox', profile: 'inbox', call: '', contacts: 'contacts', dial: 'contacts', bank: 'bank', notes: 'notes' }[view.app];

  return (
    <div className="desk">
      <Frame turn={s.turn} mood={mood} menu={menu}>
        <div className="alerts" role="status">
          {onCall && view.app !== 'call' && (
            <button className="on-hold" onClick={() => setView({ app: 'call' })}>
              <Icon name="phone" size={18} />
              <span><b>{ringing ? t(ui.incoming) : t(ui.onHold, { who: t(def.people[talker].name) })}</b><span aria-hidden="true">{deadline ?? t(ui.backToCall)}</span></span>
            </button>
          )}
          {alerts.map(x => {
            const p = def.people[x.id];
            return (
              <div className="alert" key={x.id}>
                <button className="alert-open" onClick={() => setView({ app: 'chat', id: x.id })}><b>{t(p.name)}</b><span>{t(x.last.text)}</span></button>
                <button className="icon-btn" aria-label={t(ui.dismiss)} onClick={() => setHidden(h => ({ ...h, [x.id]: x.index }))}><Icon name="close" size={18} /></button>
              </div>
            );
          })}
        </div>
        <div className="noted" role="status">{noted.map(id => <p key={id}>{t(ui.noted, { note: t(def.notes[id].text) })}</p>)}</div>

        {view.app === 'inbox' && <Inbox people={def.people} list={list} unread={unread} focus={title} onOpen={id => setView({ app: 'chat', id })} />}
        {view.app === 'chat' && (
          <Chat key={view.id} person={def.people[view.id]} entries={chatLog(view.id)} typing={typing === view.id && !onCall} choices={!onCall && view.id === talker ? choices : []}
            focus={title} onPick={pick} onSkip={skip} onBack={() => setView({ app: 'inbox' })} onProfile={() => setView({ app: 'profile', id: view.id })} onBlock={view.id === talker ? mayBlock : undefined}
            elsewhere={!onCall && done && view.id !== talker ? { who: t(def.people[talker].name), open: () => setView({ app: 'chat', id: talker }) } : undefined} />
        )}
        {view.app === 'profile' && <Profile person={def.people[view.id]} facts={facts?.shows ?? []} focus={title} onBack={() => setView({ app: 'chat', id: view.id })} onBlock={view.id === talker ? mayBlock : undefined} />}
        {view.app === 'call' && (
          <Call person={def.people[talker]} entries={chatLog(talker).filter(e => e.channel === 'telepon')} typing={typing === talker} choices={choices} answered={answered} deadline={deadline}
            focus={title} onAnswer={() => setAnswered(true)} onPick={pick} onSkip={skip} onBlock={mayBlock} />
        )}
        {view.app === 'contacts' && <Contacts focus={title} onCall={dial} />}
        {view.app === 'dial' && <Dial id={view.id} lines={here?.shows.map(m => m.text) ?? contacts.find(c => c.id === view.id)!.lines} focus={title} onEnd={() => setView({ app: 'contacts' })} />}
        {view.app === 'bank' && <Bank saldo={s.saldo} rows={here?.shows ?? []} focus={title} onFreeze={freeze ? () => go({ t: 'choose', id: freeze.id }) : undefined} />}
        {view.app === 'notes' && <div className="screen"><Bar title={t(ui.notes)} focus={title} /><NoteList notes={notes} /></div>}

        <p className="sr" role="status">{spoken}</p>
        <nav className="dock" aria-label={t(ui.phone)}>
          {dock.map(d => (
            <button key={d.view.app} className={`dock-${d.view.app}`} aria-current={active === d.view.app ? 'page' : undefined} onClick={() => setView(d.view)}>
              <Icon name={d.icon} /><span>{d.label}</span>{Boolean(d.badge) && <i className="badge">{d.badge}</i>}
            </button>
          ))}
        </nav>
      </Frame>
      <aside className="side" aria-labelledby="side-title"><h2 id="side-title">{t(ui.notes)}</h2><NoteList notes={notes} /></aside>
    </div>
  );
}
