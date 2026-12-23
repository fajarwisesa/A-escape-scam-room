// Pemeriksa naskah. Hanya dipakai di tes: tiap kasus dimainkan lewat semua cabang memakai engine yang asli.
import { replies, start, step } from './engine.ts';
import type { Action, GameState } from './engine.ts';
import type { CaseDef, Choice, Go } from './schema.ts';
import { reasonOptions, score, TRAILS } from './score.ts';

const LANGS = ['id', 'en'] as const;
const MAX_RATIO = 1.6, MAX_BIAS = 0.15;

export interface Report { errors: string[]; states: number; endings: Record<string, { min: number; max: number }> }

const talk = (list: Choice[]) => list.filter(x => !x.at);
const mean = (n: number[]) => n.reduce((a, b) => a + b, 0) / n.length;

function checkText(value: unknown, path: string, errors: string[]): void {
  if (!value || typeof value !== 'object') return;
  const keys = Object.keys(value);
  if (keys.length === 2 && 'id' in value && 'en' in value) {
    for (const l of LANGS) if (!String((value as Record<string, unknown>)[l]).trim()) errors.push(`${path}: teks ${l} kosong`);
    return;
  }
  for (const k of keys) checkText((value as Record<string, unknown>)[k], `${path}.${k}`, errors);
}

function checkData(c: CaseDef): string[] {
  const errors: string[] = [], deep = c.size !== 'selingan';
  const note = (at: string, ids: string[] = []) => ids.filter(id => !c.notes[id]).forEach(id => errors.push(`${at}: catatan ${id} tidak ada`));
  const goal = (at: string, g: Go): void => {
    if ('when' in g) { note(at, [g.when]); goal(at, g.then); goal(at, g.else); return; }
    if ('node' in g ? !c.nodes[g.node] : !c.endings[g.end]) errors.push(`${at}: tujuan tidak ada ${JSON.stringify(g)}`);
  };
  const losing = (g: Go): boolean => ('when' in g ? losing(g.then) || losing(g.else) : 'end' in g && c.endings[g.end]?.result === 'rugi');

  // Tautan dan file harus bisa diintip, dan yang diintip harus benar-benar dikirim.
  const said = Object.values(c.nodes).flatMap(n => n.say), links = new Set(said.flatMap(m => m.link ?? []));
  for (const m of said) if ((m.kind === 'tautan' || m.kind === 'file') && !m.link) errors.push(`tautan "${m.text.id}" tidak ada id-nya`);
  for (const id of links) if (!c.probes.some(p => p.where === 'tautan' && p.target === id)) errors.push(`tautan ${id}: tidak ada intipnya`);
  for (const p of c.probes) if (p.where === 'tautan' && !links.has(p.target ?? '')) errors.push(`${p.id}: tautan ${p.target} tidak ada`);

  // Tiap titik dikunjungi paling banyak sekali. Kalau tidak, orangnya mengulang kalimat yang sama persis.
  const nodesOf = (g: Go): string[] => ('when' in g ? [...nodesOf(g.then), ...nodesOf(g.else)] : 'node' in g ? [g.node] : []);
  const reach = (from: string, seen = new Set<string>()): Set<string> => {
    const n = c.nodes[from];
    for (const k of n ? [n.block, n.pressure, ...n.choices].flatMap(x => (x ? nodesOf(x.go) : [])) : []) if (!seen.has(k)) reach(k, seen.add(k));
    return seen;
  };
  for (const k of Object.keys(c.nodes)) if (reach(k).has(k)) errors.push(`${k}: bisa terulang, jadi pesannya muncul dua kali`);

  checkText(c, c.id, errors);
  if (!c.nodes[c.start]) errors.push(`awal: tujuan tidak ada ${c.start}`);

  for (const [k, n] of Object.entries(c.nodes)) {
    for (const m of [...n.say, ...(n.nudge ? [n.nudge.msg] : [])]) {
      if (!c.people[m.from]) errors.push(`${k}: orang ${m.from} tidak ada`);
      if (m.in && !c.people[m.in]?.group) errors.push(`${k}: grup ${m.in} tidak ada`);
      note(k, m.notes);
    }
    if (n.say.every(m => m.kind === 'email' || m.kind === 'notif')) errors.push(`${k}: tidak ada yang diajak bicara`);
    for (const m of n.say) if (m.kind === 'email') {
      if (!m.full) errors.push(`${k}: isi email tidak ada`);
      if (!c.probes.some(p => p.where === 'pengirim' && p.target === m.from)) errors.push(`email dari ${m.from}: alamat pengirimnya tidak bisa dicek`);
    }
    if (n.block) goal(k, n.block.go);
    else if (n.say.some(m => !c.people[m.from]?.saved)) errors.push(`${k}: orang asing tidak bisa diblokir`);
    if (n.pressure) {
      goal(k, n.pressure.go);
      if (losing(n.pressure.go)) errors.push(`${k}: waktu habis tidak boleh merugikan`);
    }
    for (const x of n.choices) {
      goal(k, x.go);
      note(k, x.notes);
      if (x.needs && 'note' in x.needs) note(k, [x.needs.note].flat());
    }
    const said = talk(n.choices);
    if (said.filter(x => !x.needs).length < 2 || said.length > 3) errors.push(`${k}: harus ada 2 atau 3 balasan`);
    for (const l of LANGS) {
      const len = said.map(x => x.text[l].length);
      if (Math.max(...len) / Math.min(...len) > MAX_RATIO) errors.push(`${k}: panjang pilihan ${l} timpang (${len.join(', ')})`);
    }
  }
  for (const p of c.probes) {
    note(p.id, p.notes);
    p.from?.filter(n => !c.nodes[n]).forEach(n => errors.push(`${p.id}: titik ${n} tidak ada`));
    p.shows.filter(m => !c.people[m.from]).forEach(m => errors.push(`${p.id}: orang ${m.from} tidak ada`));
  }
  for (const [k, e] of Object.entries(c.endings)) {
    if (deep && !e.ask) errors.push(`${k}: tidak ada pertanyaan Rani`);
    for (const l of LANGS) if (e.lesson[l].split(/[.!?]+(?:\s|$)/).filter(Boolean).length > 3) errors.push(`${k}: pelajaran ${l} lebih dari 3 kalimat`);
  }
  if (!deep) return errors;
  if (!c.real) errors.push('pembanding untuk jawaban Rani tidak ada');

  for (const [k, n] of Object.entries(c.notes)) if (!n.proves && !n.why) errors.push(`pengecoh ${k} tanpa penjelasan`);
  // Pemain tidak boleh bisa menebak jawaban aman dari panjangnya.
  const risky = Object.values(c.nodes).filter(n => n.choices.some(x => x.slip)).flatMap(n => talk(n.choices).filter(x => !x.needs));
  for (const l of LANGS) {
    const safe = mean(risky.filter(x => !x.slip).map(x => x.text[l].length)), bait = mean(risky.filter(x => x.slip).map(x => x.text[l].length));
    if (Math.abs(safe / bait - 1) > MAX_BIAS) errors.push(`panjang rata-rata ${l} membocorkan jawaban (aman ${safe.toFixed(0)}, keliru ${bait.toFixed(0)})`);
  }
  return errors;
}

export function audit(c: CaseDef): Report {
  const errors = new Set(checkData(c)), endings: Report['endings'] = {};
  if ([...errors].some(e => /tidak ada|harus ada|tidak bisa dicek/.test(e))) return { errors: [...errors], states: 0, endings };

  const seen = new Set<string>(), nodes = new Set<string>(), blockable = new Set<string>();
  const useTrails = Object.values(c.nodes).some(n => n.choices.some(x => x.needs && 'trail' in x.needs));
  const queue: GameState[] = [start(c), ...(useTrails ? [start(c, TRAILS)] : [])]; // jejak cuma menambah balasan, jadi dua keadaan ini sudah mencakup semuanya
  let bare = 0;                       // nilai tertinggi tanpa jejak sama sekali
  while (queue.length) {
    const s = queue.pop()!, key = JSON.stringify([s.node, s.end, s.check, [...s.notes].sort(), [...s.probes].sort(), s.trails.length]);
    if (seen.has(key)) continue;
    seen.add(key);
    nodes.add(s.node);

    if (s.end) {
      const options = reasonOptions(c, s), strong = options.filter(id => c.notes[id].proves);
      if (c.endings[s.end].ask && (!strong.length || options.length - strong.length < 2)) errors.add(`ending ${s.end}: pilihan alasan kurang (${options.join(', ')})`);
      const low = score(c, s).total, high = score(c, { ...s, reasons: strong }).total, r = endings[s.end];
      if (!s.trails.length) bare = Math.max(bare, high);
      endings[s.end] = { min: Math.min(low, r?.min ?? 100), max: Math.max(high, r?.max ?? 0) };
      continue;
    }
    const actions: Action[] = [
      ...c.nodes[s.node].choices.map((x): Action => ({ t: 'choose', id: x.id })),
      ...c.probes.map((p): Action => ({ t: 'probe', id: p.id })),
      { t: 'block' }, { t: 'expire' },
    ];
    for (const a of actions) {
      const next = step(c, s, a);
      if (!next) continue;
      queue.push(next);
      if (a.t === 'block') blockable.add(s.node);
    }
    if (!replies(c, s).length) errors.add(`${s.node}: pemain tidak punya balasan`);
  }

  for (const k in c.nodes) if (!nodes.has(k)) errors.add(`titik ${k} tidak pernah tercapai`);
  for (const k of nodes) if (c.nodes[k].block && !blockable.has(k)) errors.add(`${k}: blokir tidak pernah bisa ditekan`);
  for (const k in c.endings) if (!endings[k]) errors.add(`ending ${k} tidak pernah tercapai`);
  const top = Math.max(0, ...Object.values(endings).map(e => e.max));
  if (top < 100) errors.add(`nilai penuh mustahil, tertinggi ${top}`);
  else if (bare < 100) errors.add(`nilai penuh mustahil tanpa jejak, tertinggi ${bare}`);
  return { errors: [...errors], states: seen.size, endings };
}
