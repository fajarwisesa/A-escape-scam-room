// Layar lain di HP Dira: daftar pesan, profil, app bank, kontak, dan catatan.
import { useEffect, useState } from 'react';
import type { CaseDef, Msg, Note, Txt } from '../engine/schema.ts';
import { Avatar, BankLogo, Icon } from '../Icon.tsx';
import { clock, rupiah, ui } from '../i18n.ts';
import { useGame } from '../store/useGame.tsx';
import { contacts } from './contacts.ts';
import { Bar, Confirm } from './parts.tsx';
import type { Thread } from './view.ts';

type Focus = { focus: React.Ref<HTMLHeadingElement> };

export function Inbox({ people, list, unread, onOpen, focus }: Focus & { people: CaseDef['people']; list: Thread[]; unread: (x: Thread) => boolean; onOpen: (id: string) => void }) {
  const { t, lang } = useGame();
  return (
    <div className="screen">
      <Bar title={t(ui.messages)} focus={focus} />
      <ul className="rows">
        {list.map(x => {
          const p = people[x.id], name = t(p.name), fresh = unread(x);
          return (
            <li key={x.id}>
              <button className={`row ${fresh ? 'fresh' : ''}`} onClick={() => onOpen(x.id)}>
                <Avatar name={name} logo={p.logo} size={44} />
                <span className="row-text"><b>{name}</b><span>{x.last.who === 'aku' ? `${t(ui.you)}: ` : ''}{t(x.last.text)}</span></span>
                <span className="row-end"><time>{clock(x.last.turn, lang)}</time>{fresh && <i className="dot"><span className="sr">{t(ui.unread)}</span></i>}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Profile({ person, facts, onBack, onBlock, focus }: Focus & { person: CaseDef['people'][string]; facts: Msg[]; onBack: () => void; onBlock?: () => void }) {
  const { t } = useGame(), name = t(person.name);
  return (
    <div className="screen">
      <Bar title={t(ui.profile)} onBack={onBack} focus={focus} />
      <div className="profile">
        <Avatar name={name} logo={person.logo} size={96} />
        <h3>{name}</h3>
        <p className="muted">{person.handle}</p>
        {facts.length > 0 ? facts.map((f, i) => <p key={i} className="fact">{t(f.text)}</p>) : <p className="fact">{t(person.saved ? ui.inContacts : ui.strangers)}</p>}
        {onBlock && <Confirm className="btn" icon={<Icon name="block" size={18} />} label={t(ui.block)} ask={t(ui.blockAsk, { who: name })} yes={t(ui.yesBlock)} onYes={onBlock} />}
      </div>
    </div>
  );
}

export function Bank({ saldo, rows, onFreeze, focus }: Focus & { saldo: number; rows: Msg[]; onFreeze?: () => void }) {
  const { t, lang } = useGame(), [refused, setRefused] = useState(false);
  return (
    <div className="screen bankapp">
      <header className="bank-head"><BankLogo size={34} /><h2 ref={focus} tabIndex={-1}>Bank Arunika</h2></header>
      <div className="bank-body">
        <p className="bank-label">{t(ui.balance)}</p>
        <p className="bank-balance">{rupiah(saldo, lang)}</p>
        <h3>{t(ui.activity)}</h3>
        {rows.length ? <ul className="bank-rows">{rows.map((r, i) => <li key={i}>{t(r.text)}</li>)}</ul> : <p className="bank-empty">{t(ui.noActivity)}</p>}
        <div role="status">{refused && <p className="bank-note">{t(ui.freezeNo)}</p>}</div>
        {!refused && <Confirm className="btn bank-btn" label={t(ui.freeze)} ask={t(ui.freezeAsk)} yes={t(ui.freezeYes)} onYes={onFreeze ?? (() => setRefused(true))} />}
      </div>
    </div>
  );
}

export function Contacts({ onCall, focus }: Focus & { onCall: (id: string) => void }) {
  const { t } = useGame();
  return (
    <div className="screen">
      <Bar title={t(ui.contacts)} focus={focus} />
      <ul className="rows">
        {contacts.map(c => (
          <li key={c.id} className="row">
            <Avatar name={t(c.name)} logo={c.logo} size={44} />
            <span className="row-text"><b>{t(c.name)}</b><span>{t(c.about)}</span></span>
            <button className="btn small" onClick={() => onCall(c.id)} aria-label={`${t(ui.call)} ${t(c.name)}`}>{t(ui.call)}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Dial({ id, lines, onEnd, focus }: Focus & { id: string; lines: Txt[]; onEnd: () => void }) {
  const { t, save } = useGame(), who = contacts.find(c => c.id === id)!, [n, setN] = useState(0);
  const pace = { santai: 1.6, normal: 1, cepat: 0.4 }[save.settings.speed];
  useEffect(() => {
    if (n >= lines.length) return;
    const wait = setTimeout(() => setN(n + 1), (n ? 700 + lines[n - 1].id.length * 24 : 900) * pace);
    return () => clearTimeout(wait);
  }, [n, lines.length, pace]);
  return (
    <div className="screen call">
      <div className="caller">
        <Avatar name={t(who.name)} logo={who.logo} size={44} />
        <div><h2 ref={focus} tabIndex={-1}>{t(who.name)}</h2><p>{t(who.about)}</p><p className="call-state">{t(ui.calling)}</p></div>
      </div>
      <div className="log voice" role="log" aria-live="polite" aria-label={t(who.name)} tabIndex={0} onClick={() => setN(lines.length)}>
        {lines.slice(0, n).map((l, i) => <p key={i}>{t(l)}</p>)}
        {n < lines.length && <p className="dots" aria-hidden="true"><i /><i /><i /></p>}
      </div>
      <div className="call-actions"><button className="btn hangup" onClick={onEnd}><Icon name="phone" />{t(ui.endCall)}</button></div>
    </div>
  );
}

export function NoteList({ notes }: { notes: Note[] }) {
  const { t } = useGame();
  return notes.length ? <ul className="notes">{notes.map(n => <li key={n.text.id}>{t(n.text)}</li>)}</ul> : <p className="notes-empty">{t(ui.notesEmpty)}</p>;
}
