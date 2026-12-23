// Percakapan: chat dan telepon. Keduanya memakai data yang sama, hanya tampilannya yang beda.
import { useEffect, useRef } from 'react';
import type { Entry } from '../engine/engine.ts';
import type { CaseDef, Choice, Person } from '../engine/schema.ts';
import { Avatar, Icon } from '../Icon.tsx';
import { clock, ui } from '../i18n.ts';
import { useGame } from '../store/useGame.tsx';
import { Bar, Confirm, FileName } from './parts.tsx';
import { members, strangerText } from './view.ts';

export function Replies({ choices, onPick, deadline }: { choices: Choice[]; onPick: (id: string) => void; deadline?: string }) {
  const { t } = useGame();
  return (
    <div className="replies" role="group" aria-label={t(ui.replies)}>
      {deadline && <p className="deadline" aria-hidden="true">{deadline}</p>}
      {choices.map(c => <button key={c.id} className="reply" onClick={() => onPick(c.id)}>{t(c.text)}</button>)}
    </div>
  );
}

function useStickToEnd(count: number, typing: boolean) {
  const ref = useRef<HTMLDivElement>(null), { calmMotion } = useGame();
  useEffect(() => {
    const el = ref.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: calmMotion ? 'auto' : 'smooth' });
  }, [count, typing]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    const keep = new ResizeObserver(() => { el.scrollTop = el.scrollHeight; }); // balasan muncul: pesan terakhir jangan sampai tertutup
    keep.observe(el);
    return () => keep.disconnect();
  }, []);
  return ref;
}

/** Tombol balasan hilang setelah dipilih, jadi fokusnya dipindah ke percakapan. */
const keepFocus = (log: React.RefObject<HTMLDivElement | null>, onPick: (id: string) => void) => (id: string) => {
  log.current?.focus({ preventScroll: true });
  onPick(id);
};

interface TalkProps {
  person: Person;
  entries: Entry[];
  typing: boolean;
  choices: Choice[];
  onPick: (id: string) => void;
  onBlock?: () => void;
  onSkip: () => void;
  focus: React.Ref<HTMLHeadingElement>;
}

export function Chat({ def, id, entries, typist, choices, onPick, onBlock, onSkip, onBack, onProfile, onPeek, deadline, focus, elsewhere }: Omit<TalkProps, 'person' | 'typing'> & {
  def: CaseDef;
  id: string;
  typist: string | null;            // siapa yang sedang mengetik di percakapan ini
  deadline?: string;
  onPeek: (link: string) => void;
  onBack: () => void;
  onProfile: () => void;
  elsewhere?: { who: string; open: () => void };
}) {
  const { t, lang } = useGame(), person = def.people[id], name = t(person.name), log = useStickToEnd(entries.length, Boolean(typist));
  const nameOf = (who: string) => (who === 'aku' ? t(ui.you) : t(def.people[who].name));
  const sub = typist ? (person.group ? t(ui.typingWho, { who: nameOf(typist) }) : t(ui.typing)) : person.group ? t(ui.group, { who: members(def, id).map(nameOf).join(', ') }) : person.handle && person.handle !== name ? person.handle : undefined;
  const auto = entries.length > 0 && entries.every(e => e.kind === 'notif');
  return (
    <div className="screen chat">
      <Bar title={name} sub={sub} onBack={onBack} focus={focus}>
        <Avatar name={name} logo={person.logo} />
      </Bar>
      {!person.saved && (
        <div className="stranger">
          <p>{t(strangerText(person))}</p>
          <button className="btn small" onClick={onProfile}>{t(ui.profile)}</button>
          {onBlock && <Confirm className="btn small" label={t(person.group ? ui.leaveShort : ui.blockShort)} ask={t(person.group ? ui.leaveAsk : ui.blockAsk, { who: name })} yes={t(person.group ? ui.yesLeave : ui.yesBlock)} onYes={onBlock} />}
        </div>
      )}
      <div className="log" ref={log} role="log" aria-live="polite" aria-label={t(ui.chatWith, { who: name })} tabIndex={0} onClick={onSkip}>
        {entries.map((e, i) => {
          if (e.channel === 'telepon') return entries[i - 1]?.channel === 'telepon' ? null : <p key={i} className="event"><Icon name="phone" size={16} />{t(ui.callLine)}</p>;
          const mine = e.who === 'aku', last = entries[i + 1]?.who !== e.who || entries[i + 1]?.turn !== e.turn;
          const named = person.group && !mine && entries[i - 1]?.who !== e.who;
          return (
            <p key={i} className={`bubble ${mine ? 'mine' : ''} ${last ? 'last' : ''}`}>
              {named ? <b className="from">{nameOf(e.who)}<span className="sr">: </span></b> : <span className="sr">{nameOf(e.who)}: </span>}
              {e.link ? (
                <button className="attach" onClick={ev => { ev.stopPropagation(); onPeek(e.link!); }}>
                  <Icon name={e.kind === 'file' ? 'file' : 'link'} />
                  <span><b><FileName name={t(e.text)} /></b>{e.full && <span>{t(e.full)}</span>}</span>
                </button>
              ) : t(e.full ?? e.text)}
              {last && <time>{clock(e.turn, lang, def.clock)}</time>}
            </p>
          );
        })}
        {typist && <p className="bubble dots" aria-hidden="true"><i /><i /><i /></p>}
      </div>
      {choices.length > 0 && <Replies choices={choices} onPick={keepFocus(log, onPick)} deadline={deadline} />}
      {auto && <p className="foot">{t(ui.smsOnly)}</p>}
      {!auto && elsewhere && <button className="foot link" onClick={elsewhere.open}>{t(ui.waiting, { who: elsewhere.who })}</button>}
    </div>
  );
}

export function Call({ person, entries, typing, choices, onPick, onBlock, onSkip, focus, answered, onAnswer, deadline }: TalkProps & {
  answered: boolean;
  onAnswer: () => void;
  deadline?: string;
}) {
  const { t } = useGame(), name = t(person.name), log = useStickToEnd(entries.length, typing);
  return (
    <div className={`screen call ${answered ? '' : 'ringing'}`}>
      <div className="caller">
        <Avatar name={name} logo={person.logo} size={answered ? 44 : 92} />
        <div>
          <h2 ref={focus} tabIndex={-1}>{name}</h2>
          <p>{person.handle}</p>
          <p className="call-state">{t(answered ? ui.onCall : ui.incoming)}</p>
        </div>
      </div>
      {answered && (
        <div className="log voice" ref={log} role="log" aria-live="polite" aria-label={t(ui.chatWith, { who: name })} tabIndex={0} onClick={onSkip}>
          {entries.map((e, i) => <p key={i} className={e.who === 'aku' ? 'mine' : ''}><span className="sr">{e.who === 'aku' ? t(ui.you) : name}: </span>{t(e.text)}</p>)}
          {typing && <p className="dots" aria-hidden="true"><i /><i /><i /></p>}
        </div>
      )}
      {answered && choices.length > 0 && <Replies choices={choices} onPick={keepFocus(log, onPick)} deadline={deadline} />}
      <div className="call-actions">
        {!answered && <button className="btn answer" onClick={onAnswer}><Icon name="phone" />{t(ui.answer)}</button>}
        {onBlock && <Confirm className="btn hangup" icon={<Icon name="phone" />} label={t(ui.hangup)} ask={t(ui.hangupAsk, { who: name })} yes={t(ui.yesBlock)} onYes={onBlock} />}
      </div>
    </div>
  );
}
