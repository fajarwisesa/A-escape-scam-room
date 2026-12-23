import { Fragment, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon.tsx';
import { clock, ui } from '../i18n.ts';
import { useGame } from '../store/useGame.tsx';

/** Di layar kecil HP-nya memenuhi layar, jadi tombol keluar dan setelan pindah ke baris statusnya. */
export interface Menu { exit: () => void; settings: () => void }

/** Badan HP. `mood` mengatur warna cahaya di tepinya. */
export function Frame({ turn, start, offline, mood = 'calm', className = '', menu, children }: { turn: number; start?: number; offline?: boolean; mood?: 'calm' | 'press'; className?: string; menu?: Menu; children: ReactNode }) {
  const { t, lang } = useGame();
  return (
    <section className={`phone ${className}`} data-mood={mood} aria-label={t(ui.phone)}>
      <div className="phone-status">
        {menu && <button className="only-small" onClick={menu.exit}>{t(ui.exit)}</button>}
        <span>{clock(turn, lang, start)}{offline && <b className="offline">{t(ui.noNet)}</b>}</span><span className="owner">Dira</span>
        {menu && <button className="only-small" onClick={menu.settings}>{t(ui.settings)}</button>}
      </div>
      {children}
    </section>
  );
}

/** Nama file boleh patah di garis bawah, supaya akhirannya (.apk, .jpg) selalu utuh. */
export const FileName = ({ name }: { name: string }) => <>{name.split('_').map((w, i) => (i ? <Fragment key={i}>_<wbr />{w}</Fragment> : w))}</>;

export function Bar({ title, sub, onBack, focus, children }: { title: string; sub?: string; onBack?: () => void; focus?: React.Ref<HTMLHeadingElement>; children?: ReactNode }) {
  const { t } = useGame();
  return (
    <header className="bar">
      {onBack && <button className="icon-btn" onClick={onBack} aria-label={t(ui.back)}><Icon name="back" /></button>}
      {children}
      <div className="bar-text">
        <h2 ref={focus} tabIndex={-1}>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
    </header>
  );
}

/** Tombol yang tidak bisa dibatalkan akibatnya, jadi bertanya sekali lagi di tempat yang sama. */
export function Confirm({ label, ask, yes, onYes, icon, className = 'btn' }: { label: string; ask: string; yes: string; onYes: () => void; icon?: ReactNode; className?: string }) {
  const { t } = useGame(), [open, setOpen] = useState(false), box = useRef<HTMLDivElement>(null), opener = useRef<HTMLButtonElement>(null), was = useRef(false);
  useEffect(() => {
    if (open) box.current?.focus();
    else if (was.current) opener.current?.focus();
    was.current = open;
  }, [open]);
  if (!open) return <button ref={opener} className={className} onClick={() => setOpen(true)}>{icon}{label}</button>;
  return (
    <div className="confirm" role="group" aria-label={ask} tabIndex={-1} ref={box} onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } }}>
      <p>{ask}</p>
      <div className="confirm-row">
        <button className="btn danger" onClick={onYes}>{yes}</button>
        <button className="btn" onClick={() => setOpen(false)}>{t(ui.cancel)}</button>
      </div>
    </div>
  );
}
