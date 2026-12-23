// Bagian tampilan HP yang bisa dites tanpa browser.
import { caseById, catalog } from '../cases/index.ts';
import { blocked, isPage, talkingTo } from '../engine/engine.ts';
import type { Entry, GameState } from '../engine/engine.ts';
import type { CaseDef, Msg, Trail, Txt } from '../engine/schema.ts';
import { average, chapterDone, RANK_MIN, RANKS, TRAILS, trailsOf } from '../engine/score.ts';
import type { CaseRecord } from '../engine/score.ts';
import { START, TRAIL, ui } from '../i18n.ts';
import type { Settings } from '../store/save.ts';

/** Isi Catatan: hanya yang ditemukan pemain dengan mengecek sendiri. Tanda lain baru muncul saat Rani bertanya. */
export function foundNotes(c: CaseDef, s: GameState): string[] {
  return [...new Set(s.probes.flatMap(id => c.probes.find(p => p.id === id)!.notes))];
}

/** Kalau bukan penipu yang memancing pemain, kesalahannya disebut kesalahan. Di kasus akhir yang dibujuk Ibu, bukan pemain. */
export const slipTitle = (c: Pick<CaseDef, 'truth'>): Txt => (c.truth === 'penipuan' ? ui.slipped : ui.accused);

/** Akun media sosial bukan nomor, jadi kalimat peringatannya dibedakan. */
export const strangerText = (p: { handle: string; group?: true }): Txt => (p.group ? ui.strangeGroup : p.handle.startsWith('@') ? ui.strangeAccount : ui.strangers);

/** Waktu di tulisan pembuka ending ("Besok paginya, 06.12"), dalam menit. Dibaca dari tulisannya, supaya jam dan cerita tidak bisa berbeda. */
export function storyTime(c: CaseDef, end: string): number | undefined {
  const [, h, m] = c.endings[end].after.find(x => x.kind === 'judul')?.text.id.match(/(\d\d)\.(\d\d)$/) ?? [];
  return h ? Number(h) * 60 + Number(m) : undefined;
}

/** Jam HP dalam menit: satu menit tiap langkah. `jumped`: tulisan waktunya sudah tampil, jadi jamnya ikut lompat. */
export function phoneTime(c: CaseDef, s: GameState, jumped: boolean): number {
  const told = jumped && s.end ? storyTime(c, s.end) : undefined;
  return told === undefined ? (c.clock ?? START) + s.turn : told + (s.reasons ? 1 : 0);
}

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

/** Dibulatkan ke bawah, supaya 79,6 tidak tertulis 80 padahal rank-nya belum didapat. */
export const averageShown = (records: Record<string, CaseRecord>): number => Math.floor(average(records, catalog));

export type Line = [Txt, Record<string, string | number | Txt[]>];

/** Kabar setelah satu bab tuntas: naik rank, berapa yang masih kurang, atau apa yang menunggu di pesan terakhir. Kosong kalau belum ada kabar. */
export function chapterNews(records: Record<string, CaseRecord>, chapter: CaseDef['chapter'], rank: number, rose?: number): Line[] {
  const missing = (goal: number) => ({ avg: averageShown(records), rank: RANKS[goal], need: RANK_MIN[goal] });
  if (chapterDone(records, catalog, 4)) {
    if (rose) return [[ui.finaleRose, { rank: RANKS[rose] }]];
    return rank < 3 ? [[ui.finaleShort, missing(rank + 1)]] : chapter === 4 ? [[ui.finaleDone, { rank: RANKS[rank] }]] : [];
  }
  const up: Line[] = rose ? [[ui.rose, { n: chapter, rank: RANKS[rose] }]] : [];
  if (chapter === 3 && chapterDone(records, catalog, 3)) {
    const kept = trailsOf(records);
    return [up[0] ?? [ui.lastOne, {}], kept.length ? [ui.haveTrails, { list: kept.map(k => TRAIL[k].name) }] : [ui.noTrails, {}]];
  }
  if (up.length) return up;
  return chapter < 3 && rank < chapter && chapterDone(records, catalog, chapter) ? [[ui.notYetRank, { n: chapter, ...missing(chapter) }]] : [];
}

/** Empat jenis jejak, dan kasus tempat ia ketemu. Yang belum ketemu cuma menunjuk kasus yang sudah dimainkan, supaya tidak membocorkan kasus lain. */
export function trailRows(records: Record<string, CaseRecord>): { id: Trail; found: boolean; cases: string[] }[] {
  const kept = trailsOf(records), played = Object.keys(records);
  return TRAILS.map(id => {
    const found = kept.includes(id);
    return { id, found, cases: played.filter(k => (found ? records[k].trails?.includes(id) : Object.values(caseById(k)?.notes ?? {}).some(n => n.trail === id))) };
  });
}
