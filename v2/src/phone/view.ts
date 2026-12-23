// Bagian tampilan HP yang bisa dites tanpa browser.
import { blocked, isPage, talkingTo } from '../engine/engine.ts';
import type { Entry, GameState } from '../engine/engine.ts';
import type { CaseDef, Msg, Txt } from '../engine/schema.ts';
import { ui } from '../i18n.ts';
import type { Settings } from '../store/save.ts';

/** Isi Catatan: hanya yang ditemukan pemain dengan mengecek sendiri. Tanda lain baru muncul saat Rani bertanya. */
export function foundNotes(c: CaseDef, s: GameState): string[] {
  return [...new Set(s.probes.flatMap(id => c.probes.find(p => p.id === id)!.notes))];
}

/** Di kasus sah dan pemulihan tidak ada penipu yang memancing, jadi kesalahannya disebut kesalahan. */
export const slipTitle = (c: Pick<CaseDef, 'truth'>): Txt => (c.truth === 'sah' || c.truth === 'pemulihan' ? ui.accused : ui.slipped);

/** Akun media sosial bukan nomor, jadi kalimat peringatannya dibedakan. */
export const strangerText = (p: { handle: string; group?: true }): Txt => (p.group ? ui.strangeGroup : p.handle.startsWith('@') ? ui.strangeAccount : ui.strangers);

export interface Thread { id: string; last: Entry; index: number }

export function threads(s: GameState, shown: number): Thread[] {
  const byId = new Map<string, Thread>();
  s.log.slice(0, shown).forEach((last, index) => { if (!isPage(last.channel) && !s.gone.includes(last.thread)) byId.set(last.thread, { id: last.thread, last, index }); });
  return [...byId.values()].sort((a, b) => b.index - a.index);
}

/** Potongan pesan untuk notifikasi dan daftar. Di grup, nama pengirimnya ikut ditulis. */
export function preview(c: CaseDef, m: Pick<Entry, 'who' | 'thread' | 'text'>): Txt {
  if (m.who === m.thread || m.who === 'aku') return m.text;
  const { name } = c.people[m.who];
  return { id: `${name.id}: ${m.text.id}`, en: `${name.en}: ${m.text.en}` };
}
export const asEntry = (m: Msg) => ({ who: m.from, thread: m.in ?? m.from, text: m.text });

/** Alamat dibagi tiga: awalan, pemiliknya, lalu halamannya. Pemilik adalah dua kata terakhir sebelum garis miring, atau tiga untuk .co.id dan sejenisnya. */
export function splitUrl(url: string): [string, string, string] {
  const host = url.split('/')[0], words = host.split('.'), long = /\.(co|go|or|ac|sch|web|my)\.id$/.test(host);
  const owner = words.slice(long ? -3 : -2).join('.');
  return [host.slice(0, host.length - owner.length), owner, url.slice(host.length)];
}

/** Percakapan yang tombol blokirnya menghentikan cerita: penipunya sendiri, dan grup yang ia buat. */
export function canBlock(c: CaseDef, s: GameState, id: string): boolean {
  if (s.end || !c.nodes[s.node].block) return false;
  const mail = s.log.some(e => e.thread === id && e.channel === 'email');
  return blocked(c, s) === id || (!mail && !c.people[id].saved && !c.people[talkingTo(c, s.node)].saved);
}

/** Anggota grup, sesuai urutan bicaranya. */
export const members = (c: CaseDef, group: string): string[] => [...new Set(Object.values(c.nodes).flatMap(n => n.say).filter(m => m.in === group).map(m => m.from))];

const PACE: Record<Settings['speed'], number> = { santai: 1.6, normal: 1, cepat: 0.4 };

/** Jeda sebelum satu pesan tampil, seolah-olah sedang diketik. */
export function waitBefore(e: Entry, speed: Settings['speed']): number {
  if (e.who === 'aku' || isPage(e.channel)) return 0;
  const typing = e.kind === 'notif' || e.kind === 'email' ? 900 : Math.min(2400, Math.max(700, 350 + e.text.id.length * 20));
  return Math.round(typing * PACE[speed]);
}
