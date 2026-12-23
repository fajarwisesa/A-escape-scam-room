import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { play, ring } from '../audio.ts';
import { actionsAt, isPage, pressureSeconds, probeAt, replies, shuffled, talkingTo } from '../engine/engine.ts';
import type { Action, Entry } from '../engine/engine.ts';
import { Icon } from '../Icon.tsx';
import { ui } from '../i18n.ts';
import type { Current } from '../store/play.ts';
import { useGame } from '../store/useGame.tsx';
import { After } from './After.tsx';
import { AppList, Contacts, Dial, Inbox, NoteList, OfficialApp, Profile, Sender } from './Apps.tsx';
import { AskRani } from './AskRani.tsx';
import { contacts } from './contacts.ts';
import { useCountdown, useFocusOn, usePlayback } from './hooks.ts';
import { Mail } from './Mail.tsx';
import { Page, Peek } from './Page.tsx';
import { Bar, Frame } from './parts.tsx';
import type { Menu } from './parts.tsx';
import { Call, Chat } from './Talk.tsx';
import { canBlock, foundNotes, phoneTime, preview, threads } from './view.ts';

type View =
  | { app: 'inbox' } | { app: 'chat'; id: string } | { app: 'profile'; id: string } | { app: 'call' } | { app: 'page' } | { app: 'peek'; id: string }
  | { app: 'contacts' } | { app: 'dial'; id: string } | { app: 'apps' } | { app: 'official'; id: string } | { app: 'notes' };

const incoming = (e: Entry) => e.who !== 'aku' && (e.channel === 'chat' || e.channel === 'email');
const minutes = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Satu permainan. Komponen ini dipasang ulang tiap kali kasus dimulai atau diulang. */
export function Play({ now, paused, menu, onReport }: { now: Current; paused: boolean; menu: Menu; onReport: () => void }) {
  const { state: s, def, run } = now, { act, t, save } = useGame();
  const node = def.nodes[s.node], talker = talkingTo(def, s.node), onCall = node.channel === 'telepon', onPage = isPage(node.channel);
  const stage = onCall ? 'call' : onPage ? 'page' : 'chat'; // telepon dan halaman mengambil alih layar
  const resumed = useRef(run.actions.length > 0).current;

  const [view, setView] = useState<View>(stage === 'chat' ? { app: 'chat', id: resumed ? talker : s.log[0].thread } : { app: stage }); // kasus baru dibuka dari pesan pertamanya, yang bisa berupa email
  const [answered, setAnswered] = useState(onCall);
  const [asking, setAsking] = useState(false);
  const [jumped, setJumped] = useState(false); // ceritanya sudah lompat ke "Besok paginya"
  const ringing = onCall && !answered;
  const { shown, done, typing, skip } = usePlayback(s.log, resumed ? s.log.length : 1, save.settings.speed, ringing || Boolean(s.end));
  const go = useCallback((a: Action) => act(a, s.turn), [act, s.turn]);

  // Telepon, halaman, dan lawan bicara baru langsung tampil. Setelah selesai, kembali ke chat.
  const line = onCall ? talker : stage, was = useRef({ stage, line }), dialed = useRef(false); // dialed: pemain yang menelepon, jadi HP-nya tidak berdering
  useLayoutEffect(() => {
    const before = was.current, byMe = dialed.current;
    was.current = { stage, line };
    dialed.current = false;
    if (line === before.line) return;
    setAnswered(byMe || (stage === before.stage && !node.rings));
    setView(v => (stage !== 'chat' ? { app: stage } : v.app === 'call' || v.app === 'page' ? { app: 'chat', id: talker } : v));
  }, [line, s.turn]);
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
  const alerts = list.filter(x => incoming(x.last) && unread(x) && x.index > (hidden[x.id] ?? -1)).slice(0, 3).reverse();
  const hideAlerts = () => setHidden(h => ({ ...h, ...Object.fromEntries(list.map(x => [x.id, x.index])) }));

  const heard = useRef(shown);
  useEffect(() => {
    const e = s.log[shown - 1];
    if (shown > heard.current && e && incoming(e)) play(e.thread === openChat ? 'pesan' : 'notif');
    heard.current = shown;
  }, [shown]);

  // Menyelidiki: membuka tempatnya sudah cukup, tidak ada tombol "periksa".
  const probe = (where: Parameters<typeof probeAt>[2], target?: string) => probeAt(def, s, where, target);
  const isMail = 'id' in view && s.log.some(e => e.thread === view.id && e.channel === 'email');
  const here = view.app === 'chat' ? probe('pesan', view.id) : view.app === 'profile' ? (isMail ? probe('pengirim', view.id) : probe('profil', view.id) ?? probe('profil'))
    : view.app === 'official' ? probe('app', view.id) : view.app === 'dial' ? probe('kontak', view.id) : view.app === 'peek' ? probe('tautan', view.id) : undefined;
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
  const deadline = ticking && left !== null ? t(!onCall ? ui.timeChat : def.people[talker].saved ? ui.timeHang : ui.timeLeft, { s: minutes(left), who: t(def.people[talker].name) }) : undefined;
  const spoken = !ticking || left === null || total === null ? '' : left <= 10 && left > 0 ? t(ui.timeSoon, { n: 10 }) : left > total - 5 ? t(ui.timeStart, { who: t(def.people[talker].name), n: total }) : '';
  // Rani menyenggol pemain yang lama diam.
  const quiet = node.nudge && done && !s.end && !paused && !s.nudged.includes(s.node) ? node.nudge.afterSec : null;
  useCountdown(quiet, quiet !== null, `${s.turn}-${view.app}`, () => go({ t: 'nudge' }));

  const title = useFocusOn<HTMLHeadingElement>(`${viewKey}${answered}${s.end ?? ''}${asking}`);
  const pick = (id: string) => { hideAlerts(); setNoted([]); play('kirim'); go({ t: 'choose', id }); };
  const blockOn = (id: string) => (canBlock(def, s, id) ? () => { go({ t: 'block' }); if (isMail) setView({ app: 'chat', id: talker }); } : undefined);
  const choices = !done || ringing ? [] : onPage ? replies(def, s) : shuffled(replies(def, s), run.seed, s.node); // tombol di halaman punya tempat tetap
  const notes = foundNotes(def, s).map(id => def.notes[id]), trails = def.chapter === 4 ? s.trails : [];
  const mood = node.pressure && !ringing ? 'press' : 'calm';

  if (s.end) {
    const time = phoneTime(def, s, jumped);
    return (
      <Frame turn={0} start={time} className="solo" menu={menu}>
        {asking ? <AskRani now={now} focus={title} onReport={onReport} /> : <After now={now} time={time} onJump={() => setJumped(true)} focus={title} onAsk={() => setAsking(true)} onReport={onReport} />}
      </Frame>
    );
  }

  const dial = (id: string) => {
    const act = actionsAt(def, s, `kontak:${id}`)[0];
    if (act) { dialed.current = true; go({ t: 'choose', id: act.id }); }
    else setView({ app: 'dial', id });
  };
  const linked = view.app === 'peek' ? s.log.find(e => e.link === view.id)! : undefined;
  const chatLog = (id: string) => s.log.slice(0, shown).filter(e => e.thread === id);
  const dock: { view: View; label: string; icon: 'chat' | 'people' | 'apps' | 'note'; badge?: number }[] = [
    { view: { app: 'inbox' }, label: t(ui.messages), icon: 'chat', badge: list.filter(x => incoming(x.last) && unread(x)).length },
    { view: { app: 'contacts' }, label: t(ui.contacts), icon: 'people' },
    { view: { app: 'apps' }, label: t(ui.apps), icon: 'apps' },
    { view: { app: 'notes' }, label: t(ui.notes), icon: 'note', badge: notes.length + trails.length },
  ];
  const active = { inbox: 'inbox', chat: 'inbox', profile: 'inbox', peek: 'inbox', call: '', page: '', contacts: 'contacts', dial: 'contacts', apps: 'apps', official: 'apps', notes: 'notes' }[view.app];

  return (
    <div className="desk">
      <Frame turn={s.turn} start={def.clock} offline={node.offline} mood={mood} menu={menu}>
        <div className="alerts" role="status">
          {onCall && view.app !== 'call' && (
            <button className="on-hold" onClick={() => setView({ app: 'call' })}>
              <Icon name="phone" size={18} />
              <span><b>{ringing ? t(ui.incoming) : t(ui.onHold, { who: t(def.people[talker].name) })}</b><span aria-hidden="true">{deadline ?? t(ui.backToCall)}</span></span>
            </button>
          )}
          {onPage && view.app !== 'page' && (
            <button className="on-hold still" onClick={() => setView({ app: 'page' })}>
              <span><b>{t(node.channel === 'web' ? ui.pageWaits : ui.askWaits)}</b><span>{t(ui.backThere)}</span></span>
            </button>
          )}
          {alerts.map(x => {
            const p = def.people[x.id];
            return (
              <div className="alert" key={x.id}>
                <button className="alert-open" onClick={() => setView({ app: 'chat', id: x.id })}><b>{t(p.name)}</b><span>{t(preview(def, x.last))}</span></button>
                <button className="icon-btn" aria-label={t(ui.dismiss)} onClick={() => setHidden(h => ({ ...h, [x.id]: x.index }))}><Icon name="close" size={18} /></button>
              </div>
            );
          })}
        </div>
        <div className="noted" role="status">{noted.map(id => <p key={id}>{t(ui.noted, { note: t(def.notes[id].text) })}</p>)}</div>

        {view.app === 'inbox' && <Inbox def={def} list={list} unread={unread} focus={title} onOpen={id => setView({ app: 'chat', id })} />}
        {view.app === 'chat' && isMail && (
          <Mail def={def} id={view.id} entries={chatLog(view.id)} focus={title} onPeek={id => setView({ app: 'peek', id })} onBack={() => setView({ app: 'inbox' })} onSender={() => setView({ app: 'profile', id: view.id })} onDelete={blockOn(view.id)}
            elsewhere={stage === 'chat' && done ? { who: t(def.people[talker].name), open: () => setView({ app: 'chat', id: talker }) } : undefined} />
        )}
        {view.app === 'chat' && !isMail && (
          <Chat key={view.id} def={def} id={view.id} entries={chatLog(view.id)} typist={typing?.thread === view.id && !onCall ? typing.who : null} choices={stage === 'chat' && view.id === talker ? choices : []} deadline={deadline}
            focus={title} onPick={pick} onSkip={skip} onPeek={id => setView({ app: 'peek', id })} onBack={() => setView({ app: 'inbox' })} onProfile={() => setView({ app: 'profile', id: view.id })} onBlock={blockOn(view.id)}
            elsewhere={stage === 'chat' && done && view.id !== talker ? { who: t(def.people[talker].name), open: () => setView({ app: 'chat', id: talker }) } : undefined} />
        )}
        {view.app === 'profile' && isMail && <Sender person={def.people[view.id]} facts={here?.shows ?? []} focus={title} onBack={() => setView({ app: 'chat', id: view.id })} />}
        {view.app === 'profile' && !isMail && <Profile person={def.people[view.id]} facts={facts?.shows ?? []} focus={title} onBack={() => setView({ app: 'chat', id: view.id })} onBlock={blockOn(view.id)} />}
        {view.app === 'call' && (
          <Call person={def.people[talker]} entries={chatLog(talker).filter(e => e.channel === 'telepon')} typing={typing?.thread === talker} choices={choices} answered={answered} deadline={deadline}
            focus={title} onAnswer={() => setAnswered(true)} onPick={pick} onSkip={skip} onBlock={blockOn(talker)} />
        )}
        {view.app === 'contacts' && <Contacts focus={title} onCall={dial} />}
        {view.app === 'dial' && <Dial id={view.id} lines={here?.shows.map(m => m.text) ?? contacts.find(c => c.id === view.id)!.lines} focus={title} onEnd={() => setView({ app: 'contacts' })} />}
        {view.app === 'apps' && <AppList focus={title} onOpen={id => setView({ app: 'official', id })} />}
        {view.app === 'official' && <OfficialApp key={view.id} id={view.id} saldo={view.id === (def.purse ?? 'bank') ? s.saldo : undefined} locked={node.offline ?? here?.locked} rows={node.offline ? [ui.appOffline] : here?.shows.map(m => m.text) ?? []} choice={actionsAt(def, s, `app:${view.id}`)[0]} focus={title} onAct={id => go({ t: 'choose', id })} onBack={() => setView({ app: 'apps' })} />}
        {linked && <Peek item={linked} facts={here?.shows ?? []} open={actionsAt(def, s, `buka:${linked.link}`)[0]} focus={title} onBack={() => setView({ app: 'chat', id: linked.thread })} onOpen={id => { setView({ app: 'chat', id: linked.thread }); pick(id); }} />}
        {view.app === 'page' && onPage && <Page def={def} node={node} choices={choices} focus={title} onPick={pick} />}
        {view.app === 'notes' && <div className="screen"><Bar title={t(ui.notes)} focus={title} /><NoteList notes={notes} trails={trails} /></div>}

        <p className="sr" role="status">{spoken}</p>
        <nav className="dock" aria-label={t(ui.phone)}>
          {dock.map(d => (
            <button key={d.view.app} className={`dock-${d.view.app}`} aria-current={active === d.view.app ? 'page' : undefined} onClick={() => setView(d.view)}>
              <Icon name={d.icon} /><span>{d.label}</span>{Boolean(d.badge) && <i className="badge">{d.badge}</i>}
            </button>
          ))}
        </nav>
      </Frame>
      <aside className="side" aria-labelledby="side-title"><h2 id="side-title">{t(ui.notes)}</h2><NoteList notes={notes} trails={trails} /></aside>
    </div>
  );
}
