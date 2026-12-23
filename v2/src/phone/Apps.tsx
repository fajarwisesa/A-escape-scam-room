// Layar lain di HP Dira: daftar pesan, profil, app resmi, kontak, dan catatan.
import { useEffect, useState } from 'react';
import type { CaseDef, Choice, Msg, Note, Trail, Txt } from '../engine/schema.ts';
import { Avatar, Icon, Logo } from '../Icon.tsx';
import { clock, rupiah, TRAIL, ui } from '../i18n.ts';
import { useGame } from '../store/useGame.tsx';
import { apps } from './apps.ts';
import { contacts } from './contacts.ts';
import { Bar, Confirm } from './parts.tsx';
import { preview, splitUrl, strangerText } from './view.ts';
import type { Thread } from './view.ts';

const PLAYER = 'dira.k34';
type Focus = { focus: React.Ref<HTMLHeadingElement> };

export function Inbox({ def, list, unread, onOpen, focus }: Focus & { def: CaseDef; list: Thread[]; unread: (x: Thread) => boolean; onOpen: (id: string) => void }) {
  const { t, lang } = useGame();
  return (
    <div className="screen">
      <Bar title={t(ui.messages)} focus={focus} />
      <ul className="rows">
        {list.map(x => {
          const p = def.people[x.id], name = t(p.name), fresh = unread(x);
          return (
            <li key={x.id}>
              <button className={`row ${fresh ? 'fresh' : ''}`} onClick={() => onOpen(x.id)}>
                <Avatar name={name} logo={p.logo} size={44} />
                <span className="row-text"><b>{name}</b><span>{x.last.channel === 'email' && <><Icon name="mail" size={16} /><span className="sr">{t(ui.mail)}: </span></>}{x.last.who === 'aku' ? `${t(ui.you)}: ` : ''}{t(preview(def, x.last))}</span></span>
                <span className="row-end"><time>{clock(x.last.turn, lang, def.clock)}</time>{fresh && <i className="dot"><span className="sr">{t(ui.unread)}</span></i>}</span>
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
        {facts.length > 0 ? facts.map((f, i) => <p key={i} className="fact">{t(f.text)}</p>) : <p className="fact">{t(person.saved ? ui.inContacts : strangerText(person))}</p>}
        {onBlock && <Confirm className="btn" icon={<Icon name="block" size={18} />} label={t(person.group ? ui.leave : ui.block)} ask={t(person.group ? ui.leaveAsk : ui.blockAsk, { who: name })} yes={t(person.group ? ui.yesLeave : ui.yesBlock)} onYes={onBlock} />}
      </div>
    </div>
  );
}

/** Alamat lengkap pengirim email. Nama yang tampil di email bisa ditulis siapa saja, jadi yang disorot pemilik alamatnya. */
export function Sender({ person, facts, onBack, focus }: Focus & { person: CaseDef['people'][string]; facts: Msg[]; onBack: () => void }) {
  const { t } = useGame(), [user, host] = person.handle.split('@'), [sub, owner] = splitUrl(host);
  return (
    <div className="screen peek">
      <Bar title={t(ui.sender)} onBack={onBack} focus={focus} />
      <div className="peek-body">
        <Avatar name={t(person.name)} logo={person.logo} size={64} />
        <h3>{t(person.name)}</h3>
        <p className="peek-name">{user}@<wbr />{sub}<mark>{owner}</mark></p>
        <ul>{facts.map((f, i) => <li key={i}>{t(f.text)}</li>)}</ul>
        <div className="peek-row"><button className="btn" onClick={onBack}>{t(ui.back)}</button></div>
      </div>
    </div>
  );
}

export function AppList({ onOpen, focus }: Focus & { onOpen: (id: string) => void }) {
  const { t } = useGame();
  return (
    <div className="screen">
      <Bar title={t(ui.apps)} focus={focus} />
      <ul className="rows">
        {apps.map(a => (
          <li key={a.id}>
            <button className={`row app-${a.id}`} onClick={() => onOpen(a.id)}>
              <Logo name={a.logo} size={44} />
              <span className="row-text"><b>{a.name}</b><span>{t(a.about)}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Satu tampilan untuk semua app resmi. `choice` ada kalau tombolnya memang mengubah cerita sekarang, `saldo` kalau uang di kasus ini ada di app itu. `locked`: baru layar masuknya, atau internetnya mati. */
export function OfficialApp({ id, saldo, rows, choice, locked, onAct, onBack, focus }: Focus & { id: string; saldo?: number; rows: Txt[]; choice?: Choice; locked?: boolean; onAct: (id: string) => void; onBack: () => void }) {
  const { t, lang } = useGame(), a = apps.find(x => x.id === id)!, [refused, setRefused] = useState(false);
  return (
    <div className={`screen official ${a.logo}`}>
      <header className="official-head">
        <button className="icon-btn" onClick={onBack} aria-label={t(ui.back)}><Icon name="back" /></button>
        <Logo name={a.logo} size={34} /><h2 ref={focus} tabIndex={-1}>{a.name}</h2>
      </header>
      {locked && (
        <div className="official-body">
          {rows.map((r, i) => <p key={i} className="official-lock">{t(r)}</p>)}
          {choice && <button className="btn official-btn" onClick={() => onAct(choice.id)}>{t(choice.text)}</button>}
          <p className="official-site">{t(ui.officialSite, { site: a.site })}</p>
        </div>
      )}
      {!locked && <div className="official-body">
        <p className="official-label">{t(a.idle ? ui.balance : ui.playerId)}</p>
        <p className="official-main">{a.idle ? rupiah(saldo ?? a.idle, lang) : PLAYER}</p>
        <h3>{t(a.news)}</h3>
        {rows.length ? <ul className="official-rows">{rows.map((r, i) => <li key={i}>{t(r)}</li>)}</ul> : <p className="official-empty">{t(a.empty)}</p>}
        <div role="status">{refused && <p className="official-note">{t(a.no)}</p>}</div>
        {!refused && <Confirm className="btn official-btn" label={t(choice?.text ?? a.act)} ask={t(choice?.ask ?? a.ask)} yes={t(a.yes)} onYes={() => (choice ? onAct(choice.id) : setRefused(true))} />}
        <p className="official-site">{t(ui.officialSite, { site: a.site })}</p>
      </div>}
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

/** `trails`: jejak yang dibawa dari kasus sebelumnya. Hanya ada di kasus akhir. */
export function NoteList({ notes, trails }: { notes: Note[]; trails: Trail[] }) {
  const { t } = useGame();
  return (
    <>
      {trails.length > 0 && <><h3 className="notes-head">{t(ui.fromBefore)}</h3><ul className="notes">{trails.map(k => <li key={k}>{t(TRAIL[k].text)}</li>)}</ul></>}
      {notes.length > 0 && <ul className="notes">{notes.map(n => <li key={n.text.id}>{t(n.text)}</li>)}</ul>}
      {!notes.length && !trails.length && <p className="notes-empty">{t(ui.notesEmpty)}</p>}
    </>
  );
}
