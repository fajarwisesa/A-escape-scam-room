import type { CaseDef, Choice, Go, Msg, Node, Probe, Trail, Txt } from './schema.ts';

export type Action =
  | { t: 'choose'; id: string }
  | { t: 'probe'; id: string }
  | { t: 'block' }
  | { t: 'expire' }                 // hitungan mundur habis
  | { t: 'nudge' }                  // Rani menyenggol pemain yang diam
  | { t: 'reasons'; ids: string[] };

export interface Entry {
  who: string;                      // 'aku' atau id orang
  thread: string;                   // percakapan tempat pesan ini muncul
  channel: Node['channel'] | 'email';
  kind: NonNullable<Msg['kind']>;
  text: Txt;
  full?: Txt;
  url?: string;
  link?: string;
  button?: Txt;
  node: string;
  turn: number;
}
export interface Slip { at: number; node: string; said?: Txt; tap?: true; why: Txt } // tap: tombol yang ditekan, bukan kalimat yang dikirim
export interface GameState {
  node: string;
  turn: number;                     // jumlah aksi yang sudah dijalankan
  saldo: number;
  notes: string[];
  probes: string[];
  path: string[];
  check: 0 | 1 | 2;                 // 0 belum mengecek, 1 cek sendiri, 2 jalur resmi
  calm: number;
  log: Entry[];
  slips: Slip[];
  nudged: string[];
  gone: string[];                   // email yang sudah dihapus
  trails: Trail[];                  // jejak dari kasus sebelumnya, tidak berubah selama kasus berjalan
  end?: string;
  reasons?: string[];
}
export type Countdown = 'normal' | 'double' | 'off';

const add = (list: string[], more: string[] = []): string[] => [...new Set([...list, ...more])];
const depth = (c?: 'sendiri' | 'resmi'): 0 | 1 | 2 => (c === 'resmi' ? 2 : c ? 1 : 0);
const deeper = (a: 0 | 1 | 2, b: 0 | 1 | 2) => (a > b ? a : b);

const threadOf = (m: Msg): string => m.in ?? m.from;
/** Halaman web dan dialog HP mengambil alih layar, dan isinya bukan percakapan. */
export const isPage = (channel: Entry['channel']): boolean => channel === 'web' || channel === 'app';

/** Percakapan yang sedang aktif di satu titik cerita: orang, grup, atau halaman. Email dan SMS otomatis tidak bisa diajak bicara. */
export function talkingTo(c: CaseDef, node: string): string {
  return threadOf(c.nodes[node].say.filter(m => m.kind !== 'notif' && m.kind !== 'email').at(-1)!);
}

const lastMail = (s: GameState): string | undefined => s.log.filter(e => e.channel === 'email' && !s.gone.includes(e.thread)).at(-1)?.thread;

/** Siapa yang diblokir atau dihapus oleh aksi `block`: orang asing yang sedang bicara, atau pengirim emailnya. */
export function blocked(c: CaseDef, s: GameState): string | undefined {
  const talker = talkingTo(c, s.node);
  return c.people[talker].saved ? lastMail(s) : talker;
}

function say(s: GameState, channel: Node['channel'], msgs: Msg[]): GameState {
  const log = msgs.map((m): Entry => ({
    who: m.from, thread: threadOf(m), channel: m.kind === 'email' ? 'email' : channel, kind: m.kind ?? 'teks', text: m.text, node: s.node, turn: s.turn,
    ...(m.full ? { full: m.full } : {}), ...(m.url ? { url: m.url } : {}), ...(m.link ? { link: m.link } : {}), ...(m.button ? { button: m.button } : {}),
  }));
  return { ...s, log: [...s.log, ...log], notes: add(s.notes, msgs.flatMap(m => m.notes ?? [])) };
}

function enter(c: CaseDef, s: GameState, node: string): GameState {
  return say({ ...s, node, path: add(s.path, [node]) }, c.nodes[node].channel, c.nodes[node].say);
}

function follow(c: CaseDef, s: GameState, go: Go): GameState {
  if ('when' in go) return follow(c, s, s.notes.includes(go.when) ? go.then : go.else);
  return 'end' in go ? { ...s, end: go.end } : enter(c, s, go.node);
}

const allowed = (s: GameState, x: Choice): boolean =>
  !x.needs || ('note' in x.needs ? [x.needs.note].flat().some(n => s.notes.includes(n)) : s.trails.includes(x.needs.trail));

export function start(c: CaseDef, trails: Trail[] = []): GameState {
  return enter(c, { node: c.start, turn: 0, saldo: c.saldo, notes: [], probes: [], path: [], check: 0, calm: 0, log: [], slips: [], nudged: [], gone: [], trails }, c.start);
}

/** Balasan yang bisa dikirim di percakapan sekarang. */
export function replies(c: CaseDef, s: GameState): Choice[] {
  return s.end ? [] : c.nodes[s.node].choices.filter(x => !x.at && allowed(s, x));
}

/** Tombol di app resmi atau kontak yang benar-benar mengubah cerita sekarang. */
export function actionsAt(c: CaseDef, s: GameState, at: string): Choice[] {
  return s.end ? [] : c.nodes[s.node].choices.filter(x => x.at === at && allowed(s, x));
}

/** Bisa dicek sekarang: titik ceritanya cocok, dan tautan atau file-nya sudah dikirim. */
const within = (s: GameState, p: Probe): boolean =>
  (!p.from || p.from.includes(s.node)) && (p.where !== 'tautan' || s.log.some(e => e.link === p.target));

export function probeAt(c: CaseDef, s: GameState, where: Probe['where'], target?: string): Probe | undefined {
  if (s.end) return undefined;
  return c.probes.find(p => p.where === where && p.target === target && within(s, p));
}

/** Satu aksi pemain. Mengembalikan null kalau aksinya tidak sah, dan tidak pernah mengubah `s`. */
export function step(c: CaseDef, s: GameState, a: Action): GameState | null {
  const node = c.nodes[s.node], next: GameState = { ...s, turn: s.turn + 1 };
  if (a.t === 'reasons') {
    const ok = s.end && !s.reasons && c.endings[s.end].ask && a.ids.length === 2 && a.ids[0] !== a.ids[1] && a.ids.every(id => s.notes.includes(id));
    return ok ? { ...next, reasons: a.ids } : null;
  }
  if (s.end) return null;

  switch (a.t) {
    case 'choose': {
      const x = node.choices.find(y => y.id === a.id);
      if (!x || !allowed(s, x)) return null;
      const said: Entry[] = x.at ? [] : [{ who: 'aku', thread: talkingTo(c, s.node), channel: node.channel, kind: 'teks', text: x.text, node: s.node, turn: next.turn }];
      return follow(c, {
        ...next,
        log: [...s.log, ...said],
        notes: add(s.notes, x.notes),
        check: deeper(s.check, depth(x.check)),
        saldo: s.saldo + (x.fx?.saldo ?? 0),
        gone: x.fx?.hapus ? add(s.gone, [lastMail(s)!]) : s.gone,
        slips: x.slip ? [...s.slips, { at: s.turn, node: s.node, said: x.text, ...(x.at || isPage(node.channel) ? { tap: true as const } : {}), why: x.slip }] : s.slips,
        calm: s.calm + (node.pressure && !x.slip ? 1 : 0),
      }, x.go);
    }
    case 'probe': {
      const p = c.probes.find(y => y.id === a.id);
      if (!p || s.probes.includes(p.id) || !within(s, p)) return null;
      return { ...next, probes: [...s.probes, p.id], notes: add(s.notes, p.notes), check: deeper(s.check, depth(p.check)) };
    }
    case 'block': {
      const who = blocked(c, s);
      if (!node.block || !who) return null;
      return follow(c, {
        ...next,
        saldo: s.saldo + (node.block.fx?.saldo ?? 0),
        gone: s.log.some(e => e.channel === 'email' && e.thread === who) ? add(s.gone, [who]) : s.gone,
        slips: node.block.slip ? [...s.slips, { at: s.turn, node: s.node, why: node.block.slip }] : s.slips,
        calm: s.calm + (node.pressure ? 1 : 0),
      }, node.block.go);
    }
    case 'expire':
      return node.pressure ? follow(c, { ...next, calm: s.calm + 1 }, node.pressure.go) : null;
    case 'nudge':
      if (!node.nudge || s.nudged.includes(s.node)) return null;
      return say({ ...next, nudged: [...s.nudged, s.node] }, 'chat', [node.nudge.msg]);
  }
}

/** Menjalankan ulang daftar aksi dari awal. Null kalau daftarnya tidak cocok lagi dengan naskah. */
export function replay(c: CaseDef, actions: Action[], trails: Trail[] = []): GameState | null {
  let s: GameState | null = start(c, trails);
  for (const a of actions) if (!(s = step(c, s, a))) return null;
  return s;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}

/** Urutan acak yang tetap sama selama satu permainan. */
export function shuffled<T extends { id: string }>(list: T[], seed: number, salt: string): T[] {
  const key = (x: T) => hash(`${seed}/${salt}/${x.id}`);
  return [...list].sort((a, b) => key(a) - key(b));
}

export function pressureSeconds(sec: number, mode: Countdown): number | null {
  return mode === 'off' ? null : mode === 'double' ? sec * 2 : sec;
}
