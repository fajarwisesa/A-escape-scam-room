// Yang terbuka dari tautan atau file: layar intip, halaman web, dan dialog izin HP. Tidak ada yang membuka situs sungguhan.
import type { Entry } from '../engine/engine.ts';
import type { CaseDef, Choice, Msg, Node } from '../engine/schema.ts';
import { Icon, Logo } from '../Icon.tsx';
import { ui } from '../i18n.ts';
import { useGame } from '../store/useGame.tsx';
import { Bar, FileName } from './parts.tsx';
import { splitUrl } from './view.ts';

type Focus = { focus: React.Ref<HTMLHeadingElement> };

export function Peek({ item, facts, open, onOpen, onBack, focus }: Focus & { item: Entry; facts: Msg[]; open?: Choice; onOpen: (id: string) => void; onBack: () => void }) {
  const { t } = useGame(), url = item.url && splitUrl(item.url);
  return (
    <div className="screen peek">
      <Bar title={t(url ? ui.address : ui.file)} onBack={onBack} focus={focus} />
      <div className="peek-body">
        <Icon name={url ? 'link' : 'file'} size={44} />
        {url ? <p className="peek-name">{url[0]}<mark>{url[1]}</mark>{url[2]}</p> : <p className="peek-name"><FileName name={t(item.text)} /></p>}
        <ul>{facts.map((f, i) => <li key={i}>{t(f.text)}</li>)}</ul>
        <div className="peek-row">
          {open && <button className="btn" onClick={() => onOpen(open.id)}>{t(url ? ui.openLink : open.text)}</button>}
          <button className="btn" onClick={onBack}>{t(open ? ui.notYet : ui.back)}</button>
        </div>
      </div>
    </div>
  );
}

export function Page({ def, node, choices, onPick, focus }: Focus & { def: CaseDef; node: Node; choices: Choice[]; onPick: (id: string) => void }) {
  const { t } = useGame(), web = node.channel === 'web', head = node.say.find(m => m.kind === 'judul')!, logo = def.people[head.from].logo;
  const fields = node.say.filter(m => m.kind === 'kolom'), lines = node.say.filter(m => !m.kind);
  return (
    <div className={`screen ${web ? `web ${logo}` : 'dialog'}`}>
      {web && <p className="web-address">{head.url}</p>}
      <div className="page-body">
        {logo && <Logo name={logo} size={44} />}
        <h2 ref={focus} tabIndex={-1}>{t(head.text)}</h2>
        {lines.map((m, i) => <p key={i}>{t(m.text)}</p>)}
        {fields.length > 0 && (
          <>
            <dl>{fields.map((m, i) => { const v = t(m.full!), dots = v.startsWith('•'); return <div key={i}><dt>{t(m.text)}</dt><dd>{dots ? <><span aria-hidden="true">{v}</span><span className="sr">{t(ui.hiddenText)}</span></> : v}</dd></div>; })}</dl>
            <p className="autofill">{t(ui.autofill)}</p>
          </>
        )}
        <div className="page-row">{choices.map(c => <button key={c.id} className={`btn page-${c.id}`} onClick={() => onPick(c.id)}>{t(c.text)}</button>)}</div>
      </div>
    </div>
  );
}
