// Menerjemahkan jalur main menjadi langkah di layar, langsung dari data kasus. Dipakai kit.py, jadi tes tidak menyalin naskah.
// node e2e/plan.ts <kasus> jalan <langkah ...>   satu jalur. 'x' = pilihan, '?x' = mengecek, '#' = memblokir, '!' = waktu habis
// node e2e/plan.ts <kasus> semua                 sekumpulan jalur yang bersama-sama menekan setiap tombol di naskah
import { caseById } from '../src/cases/index.ts';
import { blocked, probeAt, start, step, talkingTo } from '../src/engine/engine.ts';
import type { Action, GameState } from '../src/engine/engine.ts';
import { TRAILS } from '../src/engine/score.ts';

const c = caseById(process.argv[2])!, name = (id: string) => c.people[id].name;
const sender = (link: string) => { const m = Object.values(c.nodes).flatMap(n => n.say).find(x => x.link === link)!; return name(m.in ?? m.from); };
const begin = () => start(c, c.chapter === 4 ? TRAILS : []); // kasus akhir diuji dengan semua jejak, supaya balasan yang dibukanya ikut ditekan
const action = (x: string): Action => (x === '#' ? { t: 'block' } : x === '!' ? { t: 'expire' } : x[0] === '?' ? { t: 'probe', id: x.slice(1) } : { t: 'choose', id: x });

/** Tombol di app, kontak, dan tautan cuma bisa ditekan setelah layarnya terbuka, dan layar itu sendiri sudah dihitung mengecek. */
function press(s: GameState, x: string): GameState | null {
  const [kind, target] = (c.nodes[s.node].choices.find(y => y.id === x)?.at ?? '').split(':');
  const p = kind && probeAt(c, s, kind === 'buka' ? 'tautan' : (kind as 'app' | 'kontak'), target);
  return step(c, (p && step(c, s, { t: 'probe', id: p.id })) || s, action(x));
}

function look(s: GameState, x: string) {
  const n = c.nodes[s.node], base = { step: x, channel: n.channel, who: name(talkingTo(c, s.node)) };
  if (x === '#') { const who = blocked(c, s)!; return { ...base, do: 'block', who: name(who), mail: who !== talkingTo(c, s.node) }; }
  if (x === '!') return { ...base, do: 'expire', sec: n.pressure!.sec };
  const p = x[0] === '?' ? c.probes.find(y => y.id === x.slice(1))! : undefined, ch = n.choices.find(y => y.id === x);
  if (!p) return ch!.at ? { ...base, do: ch!.at.split(':')[0], sure: ch!.at.startsWith('app:') && !probeAt(c, s, 'app', ch!.at.split(':')[1])?.locked, target: ch!.at.split(':')[1], text: ch!.text, ...(ch!.at.startsWith('buka') ? { who: sender(ch!.at.split(':')[1]) } : {}) } : { ...base, do: 'reply', text: ch!.text };
  return { ...base, do: 'probe', where: p.where, target: p.target, shows: p.shows.map(m => m.text), ...(p.where === 'profil' ? { who: name(p.target ?? Object.keys(c.people).find(k => !c.people[k].saved)!) } : p.where === 'tautan' ? { who: sender(p.target!) } : p.where === 'pesan' || p.where === 'pengirim' ? { who: name(p.target!) } : {}) };
}

function plan(path: string[]) {
  let s = begin();
  const steps = path.map(x => { const out = look(s, x), next = press(s, x); if (!next) throw new Error(`${c.id}: ${x} tidak sah di ${s.node}`); s = next; return out; });
  return { path, steps, end: s.end, saldo: s.saldo, slips: s.slips.length, ask: Boolean(s.end && c.endings[s.end].ask), title: s.end && c.endings[s.end].title };
}

function every() {
  let seed = 7;
  const rnd = (n: number) => { seed = Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x6d2b79f5 | 0; return (seed >>> 0) % n; };
  const plays = Array.from({ length: 20000 }, () => {
    let s = begin();
    const path: string[] = [], hit: string[] = [];
    while (!s.end) {
      const can = [...c.nodes[s.node].choices.map(x => x.id), ...c.probes.map(p => `?${p.id}`), '#', '!'].filter(x => press(s, x));
      const x = can[rnd(can.length)];
      path.push(x);
      hit.push(x[0] === '?' ? x : `${s.node}/${x}`);
      s = press(s, x)!;
    }
    return { path, hit: [...hit, `ending ${s.end}`] };
  });
  const want = new Set([...Object.entries(c.nodes).flatMap(([k, n]) => [...n.choices.map(x => `${k}/${x.id}`), ...(n.block ? [`${k}/#`] : []), ...(n.pressure ? [`${k}/!`] : [])]), ...c.probes.map(p => `?${p.id}`), ...Object.keys(c.endings).map(k => `ending ${k}`)]);
  const picked: string[][] = [];
  for (;;) {
    const gain = (p: (typeof plays)[number]) => new Set(p.hit.filter(h => want.has(h))).size / (p.path.length + 4);
    const best = plays.reduce((a, b) => (gain(b) > gain(a) ? b : a));
    if (!gain(best)) break;
    best.hit.forEach(h => want.delete(h));
    picked.push(best.path);
  }
  return { plays: picked.map(plan), missing: [...want] };
}

console.log(JSON.stringify(process.argv[3] === 'semua' ? every() : plan(process.argv.slice(4))));
