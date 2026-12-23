import { useEffect, useRef, useState } from 'react';
import { ui } from '../i18n.ts';
import { Icon } from '../Icon.tsx';
import { Confirm } from '../phone/parts.tsx';
import type { Settings as Values } from '../store/save.ts';
import { useGame } from '../store/useGame.tsx';

function Choice<K extends 'lang' | 'speed' | 'countdown'>({ k, label, options }: { k: K; label: string; options: [Values[K], string][] }) {
  const { save, set } = useGame();
  return (
    <fieldset className="set seg">
      <legend>{label}</legend>
      <div>
        {options.map(([v, name]) => (
          <label key={v}><input type="radio" name={k} checked={save.settings[k] === v} onChange={() => set({ [k]: v } as Partial<Values>)} /><span lang={k === 'lang' ? v : undefined}>{name}</span></label>
        ))}
      </div>
    </fieldset>
  );
}

function Switch({ k, label, hint }: { k: 'sound' | 'music' | 'contrast' | 'motion' | 'all'; label: string; hint?: string }) {
  const { save, set } = useGame();
  return <label className="set switch"><span>{label}{hint && <small id={`hint-${k}`}>{hint}</small>}</span><input type="checkbox" role="switch" aria-label={label} aria-describedby={hint && `hint-${k}`} checked={save.settings[k]} onChange={e => set({ [k]: e.target.checked })} /></label>;
}

export function Settings({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, erase } = useGame(), ref = useRef<HTMLDialogElement>(null);
  const [erased, setErased] = useState(false);
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) { setErased(false); d.showModal(); }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="settings" aria-labelledby="set-title" onClose={onClose} onClick={e => { if (e.target === ref.current) onClose(); }}>
      <div className="settings-in">
        <header><h2 id="set-title">{t(ui.settings)}</h2><button className="icon-btn" onClick={onClose} aria-label={t(ui.done)}><Icon name="close" /></button></header>
        <Choice k="lang" label={t(ui.language)} options={[['id', 'Indonesia'], ['en', 'English']]} />
        <Choice k="speed" label={t(ui.speed)} options={[['santai', t(ui.slow)], ['normal', t(ui.normal)], ['cepat', t(ui.fast)]]} />
        <Switch k="sound" label={t(ui.sound)} />
        <Switch k="music" label={t(ui.music)} />
        <Switch k="contrast" label={t(ui.contrast)} />
        <Switch k="motion" label={t(ui.motion)} />
        <h3>{t(ui.forClass)}</h3>
        <Choice k="countdown" label={t(ui.countdown)} options={[['normal', t(ui.normal)], ['double', t(ui.double)], ['off', t(ui.off)]]} />
        <Switch k="all" label={t(ui.all)} hint={t(ui.allHint)} />
        <div className="set erase" role="status">{erased ? <p tabIndex={-1} ref={el => el?.focus()}>{t(ui.erased)}</p> : <Confirm label={t(ui.erase)} ask={t(ui.eraseAsk)} yes={t(ui.eraseYes)} onYes={() => { erase(); setErased(true); }} />}</div>
      </div>
    </dialog>
  );
}
