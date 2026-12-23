// Satu email. Yang asli dan yang palsu memakai tampilan yang sama persis, jadi bedanya cuma di alamat dan isinya.
import type { Entry } from '../engine/engine.ts';
import type { CaseDef } from '../engine/schema.ts';
import { Avatar, Icon } from '../Icon.tsx';
import { clock, ui } from '../i18n.ts';
import { useGame } from '../store/useGame.tsx';
import { Bar, Confirm } from './parts.tsx';

export function Mail({ def, id, entries, onPeek, onSender, onDelete, onBack, elsewhere, focus }: {
  def: CaseDef;
  id: string;
  entries: Entry[];
  onPeek: (link: string) => void;
  onSender: () => void;
  onDelete?: () => void;
  onBack: () => void;
  elsewhere?: { who: string; open: () => void };
  focus: React.Ref<HTMLHeadingElement>;
}) {
  const { t, lang } = useGame(), person = def.people[id], name = t(person.name);
  return (
    <div className="screen mail">
      <Bar title={t(ui.mail)} onBack={onBack} focus={focus} />
      <div className="mail-scroll" tabIndex={0} role="group" aria-label={`${t(ui.mail)}: ${name}`}>
        {entries.map((e, i) => (
          <article key={i}>
            <h3>{t(e.text)}</h3>
            <div className="mail-from">
              <Avatar name={name} logo={person.logo} />
              <p><b>{name}</b><span>{t(ui.toMe)}, <time>{clock(e.turn, lang, def.clock)}</time></span></p>
              <button className="btn small" onClick={onSender}>{t(ui.sender)}</button>
            </div>
            <div className={`mail-paper official ${person.logo ?? ''}`}>
              {t(e.full!).split('\n').map((line, n) => <p key={n}>{line}</p>)}
              {e.link && <button className="btn mail-open" onClick={() => onPeek(e.link!)}>{t(e.button!)}</button>}
            </div>
          </article>
        ))}
        {onDelete && <Confirm className="btn" icon={<Icon name="block" size={18} />} label={t(ui.mailDelete)} ask={t(ui.mailDeleteAsk, { who: name })} yes={t(ui.yesDelete)} onYes={onDelete} />}
      </div>
      {elsewhere && <button className="foot link" onClick={elsewhere.open}>{t(ui.waiting, { who: elsewhere.who })}</button>}
    </div>
  );
}
