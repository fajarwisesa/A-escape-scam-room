import { describe, expect, test } from 'vitest';
import { available, caseById, cases, catalog } from '../src/cases/index.ts';
import { audit } from '../src/engine/audit.ts';
import { actionsAt, probeAt, replay, replies } from '../src/engine/engine.ts';
import type { Action, GameState } from '../src/engine/engine.ts';
import type { CaseDef, Trail } from '../src/engine/schema.ts';
import { merge, score, TRAILS } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { TRAIL, ui } from '../src/i18n.ts';
import { chapterNews, slipTitle, trailRows } from '../src/phone/view.ts';

const c = caseById('telepon-ibu') as CaseDef;
const acts = (path: string): Action[] => path.split(' ').filter(Boolean).map(x => (x === '!' ? { t: 'expire' } : x[0] === '?' ? { t: 'probe', id: x.slice(1) } : { t: 'choose', id: x }));
const run = (path: string, trails: Trail[] = []): GameState => replay(c, acts(path), trails)!;
const ids = (path: string, trails: Trail[] = []) => replies(c, run(path, trails)).map(x => x.id);
const best = (s: GameState) => { const strong = s.notes.filter(n => c.notes[n].proves).slice(0, 2); return score(c, { ...s, reasons: strong }).total; };
const rec = (): CaseRecord => ({ score: 70, ending: 'x', result: 'aman', check: 0, calm: 0, slips: 0, lost: 0, plays: 1 });

test('semua kasus di rencana sekarang bisa dimainkan', () => {
  expect(cases.map(x => x.id)).toEqual(expect.arrayContaining(catalog.map(x => x.id)));
  expect(cases).toHaveLength(catalog.length);
});

test('muncul paling akhir, setelah ketiga bab tuntas', () => {
  const three = catalog.filter(x => x.chapter < 4).map(x => x.id), next = (list: string[]) => available(Object.fromEntries(list.map(id => [id, rec()]))).map(x => x.id);
  expect(next(three)).toEqual(['telepon-ibu']);
  expect(next(three.slice(0, -1))).not.toContain('telepon-ibu');
  expect(next([...three, 'telepon-ibu'])).toEqual([]);
});

describe('tanpa jejak masih bisa, tapi lebih sulit', () => {
  test('nilai penuh bisa dicapai tanpa satu jejak pun', () => {
    expect(audit(c).errors).toEqual([]);
    const s = run('kos tenang uji kios terima bank');
    expect(s).toMatchObject({ end: 'bank', saldo: c.saldo, slips: [] });
    expect(best(s)).toBe(100);
  });
  test('tiap jenis jejak membuka satu kalimat, tanpa harus salah dulu', () => {
    const where: Record<Trail, string> = { skrip: 'kos', rekening: 'kos tenang', data: 'kos tenang uji', situs: 'kos tenang uji kios terima' };
    for (const k of TRAILS) {
      expect(ids(where[k]), k).toHaveLength(2);
      expect(ids(where[k], [k]), k).toEqual(expect.arrayContaining([k]));
      expect(ids(where[k], [k]), k).toHaveLength(3);
    }
  });
  test('jejak skrip melewati titik yang berhitungan mundur', () => {
    expect(run('kos tenang').node).toBe('suara');
    expect(c.nodes.suara.pressure).toBeDefined();
    const s = run('kos skrip', ['skrip']);
    expect(c.nodes[s.node].pressure).toBeUndefined();
    expect(s.notes).toContain('rahasia');
  });
  test('jejak rekening langsung meyakinkan Ibu, bahkan setelah telepon ditutup', () => {
    for (const path of ['kos tenang rekening', 'kos tenang paket rekening', 'kos marah rekening']) expect(run(path, ['rekening']).node, path).toBe('yoga');
  });
  test('jejak situs membuka ending yang menghentikan pelakunya', () => {
    expect(run('kos tenang uji kios terima situs', ['situs']).end).toBe('tuntas');
    expect(best(run('kos tenang uji kios terima situs', ['situs']))).toBe(100);
  });
});

describe('yang membuat Ibu percaya', () => {
  test('hal yang pernah tertulis di chat tidak membuktikan apa-apa', () => {
    const s = run('kos tenang paket');
    expect(s.node).toBe('sama');
    expect(s.slips).toHaveLength(1);
    expect(c.notes.tahu.proves).toBe(false);
  });
  test('menghindari pertanyaan atau memaksa membuat Ibu menutup telepon', () => {
    for (const path of ['kos marah', 'kos tenang uji nanti', 'kos tenang paket kesal', 'kos tenang !']) expect(run(path).node, path).toBe('tutup');
  });
  test('Pak Joko bisa ditelepon selama Ibu belum percaya', () => {
    for (const path of ['kos', 'kos tenang', 'kos tenang uji', 'kos tenang paket', 'kos marah']) {
      const s = run(path);
      expect(actionsAt(c, s, 'kontak:pos').map(x => x.id), path).toEqual(['joko']);
      expect(run(`${path} joko kabar`), path).toMatchObject({ node: 'lihat', check: 2 });
    }
    expect(actionsAt(c, run('kos skrip', ['skrip']), 'kontak:pos')).toHaveLength(1);
  });
  test('memohon tanpa memberi cara memeriksa: uangnya terkirim', () => {
    const s = run('kos marah angkat');
    expect(s).toMatchObject({ end: 'rugi', saldo: c.saldo - 4500000 });
    expect(merge(undefined, c, s).lost).toBe(4500000);
  });
  test('waktu habis cuma menutup telepon, uangnya belum terkirim', () => {
    expect(run('kos tenang !')).toMatchObject({ saldo: c.saldo, slips: [], calm: 1 });
  });
});

describe('setelah Ibu percaya', () => {
  test('menyalahkan Ibu membuatnya diam waktu umpan kedua datang', () => {
    for (const [path, trails] of [['kos tenang uji kios salah', []], ['kos tenang joko kabar salah', []], ['kos tenang rekening salah', ['rekening']]] as [string, Trail[]][]) expect(run(path, trails), path).toMatchObject({ end: 'malu', saldo: c.saldo });
  });
  test('membalas pelakunya: uang aman, tapi buktinya hilang', () => {
    const s = run('kos tenang uji kios terima balas');
    expect(s.end).toBe('kabur');
    expect(best(s)).toBeLessThan(best(run('kos tenang uji kios terima bank')));
  });
});

describe('kontak lain tidak membantah ceritanya', () => {
  test('Ibu selalu punya jawaban yang cocok, dan tidak pernah bilang sedang masak', () => {
    expect(actionsAt(c, run(''), 'kontak:ibu')).toHaveLength(1);
    for (const path of ['kos', 'kos tenang', 'kos tenang uji', 'kos marah', 'kos marah joko', 'kos tenang uji kios', 'kos tenang uji kios terima']) expect(probeAt(c, run(path), 'kontak', 'ibu'), path).toBeDefined();
  });
  test('telepon yang tidak dijawab bukan mengecek', () => {
    const s = run('kos marah'), p = probeAt(c, s, 'kontak', 'ibu')!;
    expect(replay(c, [...acts('kos marah'), { t: 'probe', id: p.id }])!.check).toBe(0);
  });
  test('Rani dan bank tahu ceritanya', () => {
    for (const path of ['', 'kos', 'kos marah']) for (const who of ['rani', 'bank']) expect(probeAt(c, run(path), 'kontak', who), `${path} ${who}`).toBeDefined();
  });
});

test('kalimat di layar tidak membocorkan nama penerima sebelum pemain menebaknya', () => {
  for (const k of ['rani', 'maling', 'suara', 'kaget', 'sama', 'uji', 'tutup', 'pos', 'lihat']) for (const m of c.nodes[k].say) expect(m.text.id, k).not.toMatch(/yoga/i);
});

describe('penutup permainan', () => {
  const upTo = (n: number, score = 70, extra: Record<string, Partial<CaseRecord>> = {}) => Object.fromEntries(catalog.filter(x => x.chapter <= n).map(x => [x.id, { ...rec(), score, ...extra[x.id] }]));
  test('Bab 3 tuntas: diberi tahu tinggal satu pesan, dan jejak apa yang sudah dipegang', () => {
    expect(chapterNews(upTo(3), 3, 2)).toEqual([[ui.lastOne, {}], [ui.noTrails, {}]]);
    expect(chapterNews(upTo(3, 70, { otp: { trails: ['skrip'] } }), 3, 2)[1][0]).toBe(ui.haveTrails);
    expect(chapterNews(upTo(3, 70, { otp: { trails: ['skrip'] } }), 3, 2, 2).map(x => x[0])).toEqual([ui.rose, ui.haveTrails]);
  });
  test('kasus terakhir selesai: naik rank, atau tahu berapa yang kurang', () => {
    expect(chapterNews(upTo(4, 90), 4, 3, 3)).toEqual([[ui.finaleRose, { rank: 'Scam Investigator' }]]);
    expect(chapterNews(upTo(4, 70), 4, 2)).toEqual([[ui.finaleShort, { avg: 70, rank: 'Scam Investigator', need: 80 }]]);
    expect(chapterNews(upTo(4, 90), 4, 3)).toEqual([[ui.finaleDone, { rank: 'Scam Investigator' }]]);
    expect(chapterNews(upTo(4, 90), 1, 3)).toEqual([]);
  });
  test('setelah semuanya selesai, mengulang kasus mana pun memberi tahu jarak ke rank berikutnya', () => {
    expect(chapterNews(upTo(4, 70), 1, 2)).toEqual([[ui.finaleShort, { avg: 70, rank: 'Scam Investigator', need: 80 }]]);
    expect(chapterNews(upTo(4, 50), 4, 0)).toEqual([[ui.finaleShort, { avg: 50, rank: 'Digital Alert', need: 60 }]]);
  });
  test('rata-rata yang hampir cukup tidak dibulatkan jadi cukup', () => {
    const near = { ...upTo(4, 80), otp: { ...rec(), score: 75 } };
    expect(chapterNews(near, 4, 2)[0][1]).toMatchObject({ avg: 79, need: 80 });
  });
  test('Bab 1 dan 2 tetap seperti sebelumnya', () => {
    expect(chapterNews(upTo(1, 40), 1, 0)).toEqual([[ui.notYetRank, { n: 1, avg: 40, rank: 'Digital Alert', need: 60 }]]);
    expect(chapterNews(upTo(2, 75), 2, 2, 2)).toEqual([[ui.rose, { n: 2, rank: 'Cyber Defender' }]]);
    expect(chapterNews({ otp: rec() }, 1, 0)).toEqual([]);
  });
  test('daftar jejak menyebut kasus asalnya, tapi tidak membocorkan kasus yang belum dimainkan', () => {
    const rows = trailRows({ otp: { ...rec(), trails: ['skrip'] }, diamond: rec() });
    expect(rows.map(r => r.id)).toEqual(TRAILS);
    expect(rows[0]).toMatchObject({ found: true, cases: ['otp'] });
    expect(rows[1]).toMatchObject({ found: false, cases: ['diamond'] });
    expect(rows[3]).toMatchObject({ found: false, cases: [] });
    for (const k of TRAILS) expect(TRAIL[k].text.id).toBeTruthy();
  });
  test('jejak yang sudah ketemu hanya menyebut kasus tempat ia ketemu', () => {
    expect(trailRows({ diamond: { ...rec(), trails: ['rekening'] }, beku: rec() })[1]).toMatchObject({ found: true, cases: ['diamond'] });
  });
  test('kesalahan di kasus akhir bukan "terpancing", karena yang dibujuk kali ini Ibu', () => {
    expect(slipTitle(c)).toBe(ui.accused);
  });
});
