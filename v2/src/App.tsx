import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { setAudio, unlockAudio } from './audio.ts';
import { ui } from './i18n.ts';
import { Icon } from './Icon.tsx';
import { Play } from './phone/Play.tsx';
import { Report } from './phone/Report.tsx';
import { About } from './shell/About.tsx';
import { Home } from './shell/Home.tsx';
import { Progress } from './shell/Progress.tsx';
import { Settings } from './shell/Settings.tsx';
import { Team } from './shell/Team.tsx';
import { current, settled } from './store/play.ts';
import { useGame } from './store/useGame.tsx';

const ROUTES = ['', 'main', 'rapor', 'tim', 'tentang'] as const;
type Route = (typeof ROUTES)[number];
/** Klik biasa, bukan Ctrl+klik atau klik tengah yang berarti "buka di tab baru". */
const plain = (e: React.MouseEvent) => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey);
const read = (): Route => ROUTES.find(r => r === window.location.hash.slice(1)) ?? '';

function Backdrop({ still }: { still: boolean }) {
  // Video hanya dimuat di Beranda, dan tidak sama sekali kalau gerak dikurangi, pemain sedang hemat data, atau tidak ada internet.
  const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  return (
    <div className="backdrop" aria-hidden="true">
      {!still && !saving && navigator.onLine && <video autoPlay muted loop playsInline poster="./media/kota.webp" src="./media/kota.mp4" />}
    </div>
  );
}

export function App() {
  const game = useGame(), { save, t, lang, set, calmMotion } = game;
  const [route, setRoute] = useState<Route>(read), [settings, setSettings] = useState(false), [report, setReport] = useState(false);
  const now = current(save), playing = route === 'main' && now !== null;
  const finished = now !== null && settled(now.def, now.state);

  useEffect(() => unlockAudio(), []);
  useEffect(() => setAudio(save.settings.sound, save.settings.music && !playing), [save.settings.sound, save.settings.music, playing]);
  useEffect(() => {
    const f = () => setRoute(read());
    window.addEventListener('popstate', f);
    return () => window.removeEventListener('popstate', f);
  }, []);

  useEffect(() => {
    const page = { '': '', main: '', rapor: t(ui.report), tim: t(ui.team), tentang: t(ui.about) }[route];
    document.title = page ? `${page} | Cyber Escape` : 'Cyber Escape: Perangkap Digital';
  }, [route, t]);

  const move = (to: Route, change: () => void = () => {}) => {
    const run = () => {
      flushSync(() => { change(); setRoute(to); });
      if (to !== read()) window.history.pushState(null, '', to ? `#${to}` : window.location.pathname + window.location.search);
      window.scrollTo(0, 0);
      // Tombol yang tadi ditekan bisa hilang bersama halamannya. Jangan biarkan pemain keyboard mulai lagi dari atas.
      if (document.activeElement === document.body) document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    };
    if (calmMotion || !document.startViewTransition) return run();
    document.startViewTransition(run).ready.catch(() => {}); // dilewati kalau ada perpindahan baru atau tab sedang tersembunyi
  };
  const start = (id: string) => move('main', () => { setReport(false); game.begin(id); });
  const resume = () => move('main', () => setReport(false));
  const home = () => move('', () => { if (finished) game.close(); setReport(false); });

  // Rapor muncul setelah pemain membaca jawaban Rani, atau langsung kalau halamannya dibuka lagi.
  const [opened] = useState(finished ? now!.run.seed : null);
  const showReport = playing && finished && (report || now.run.seed === opened);

  const link = (to: Route, label: string) => <a href={`#${to}`} aria-current={route === to ? 'page' : undefined} onClick={e => { if (plain(e)) { e.preventDefault(); move(to); } }}>{label}</a>;
  return (
    <div className={`app ${playing && !showReport ? 'in-play' : ''}`} data-route={route}>
      <Backdrop still={calmMotion || route !== ''} />
      <header className="top">
        <a className="brand" href="#" onClick={e => { if (plain(e)) { e.preventDefault(); home(); } }}>
          <img src="./media/logo.png" alt="" width="40" height="40" />
          <span>Cyber Escape<small>Perangkap Digital</small></span>
        </a>
        <nav className="links" aria-label="Menu">{link('rapor', t(ui.report))}{link('tim', t(ui.team))}{link('tentang', t(ui.about))}</nav>
        <div className="tools">
          <button className="btn small" onClick={() => set({ lang: lang === 'id' ? 'en' : 'id' })} lang={lang === 'id' ? 'en' : 'id'}>{lang === 'id' ? 'English' : 'Indonesia'}</button>
          <button className="icon-btn" onClick={() => setSettings(true)} aria-label={t(ui.settings)}><Icon name="sliders" /></button>
        </div>
      </header>

      {showReport && <Report now={now!} onRetry={at => { setReport(false); game.rewind(at); }} onPlay={start} onHome={home} onProgress={() => move('rapor')} />}
      {playing && !showReport && <main className="play"><Play key={now.run.seed} now={now} paused={settings} menu={{ exit: home, settings: () => setSettings(true) }} onReport={() => setReport(true)} /></main>}
      {(route === '' || (route === 'main' && !now)) && <Home now={now} onStart={start} onResume={resume} onProgress={() => move('rapor')} />}
      {route === 'rapor' && <Progress onPlay={start} />}
      {route === 'tim' && <Team />}
      {route === 'tentang' && <About />}
      <Settings open={settings} onClose={() => setSettings(false)} />
    </div>
  );
}
