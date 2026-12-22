import type { Txt } from '../engine/schema.ts';
import { useGame } from '../store/useGame.tsx';
import { memAvatar, TEAM } from './team-data.js';
import './team.css';

const text = {
  eyebrow: { en: 'Our Team', id: 'Tim Kami' },
  title: { en: 'The OTP', id: 'The OTP' },
  sub: {
    en: 'Fifteen students from President University built, tested and ran this project - grouped here by the division each of them worked in.',
    id: 'Lima belas mahasiswa President University membangun, menguji, dan menjalankan proyek ini - dikelompokkan sesuai divisi masing-masing.',
  },
} satisfies Record<string, Txt>;

interface Member { name: string; role?: Txt; ig: string }

export function Team() {
  const { t } = useGame();
  return (
    <main className="page">
      <div className="page-head">
        <img className="team-logo" src="./media/team.png" alt="The OTP" width="400" height="400" />
        <div className="eyebrow">{t(text.eyebrow)}</div>
        <h2>{t(text.title)}</h2>
        <p>{t(text.sub)}</p>
      </div>
      <div className="team-wrap">
        {TEAM.map(div => (
          <section className="team-div" key={div.id}>
            <h3 className="team-div-h"><span>{t(div.name)}</span><i>{div.members.length}</i></h3>
            <div className="team-grid">
              {(div.members as Member[]).map(m => (
                <article className="mem" key={m.name}>
                  <div className="mem-av" dangerouslySetInnerHTML={{ __html: memAvatar(m) }} />
                  <div className="mem-name">{m.name}</div>
                  {m.role && <div className="mem-role">{t(m.role)}</div>}
                  <a className="mem-ig" href={`https://instagram.com/${encodeURIComponent(m.ig)}`} target="_blank" rel="noopener noreferrer">@{m.ig}</a>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
