import { describe, expect, test } from 'vitest';
import { available, caseById, cases, catalog } from '../src/cases/index.ts';
import { actionsAt, probeAt, replay, replies, talkingTo } from '../src/engine/engine.ts';
import type { Action, GameState } from '../src/engine/engine.ts';
import type { CaseDef } from '../src/engine/schema.ts';
import { merge, score } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { clock, ui } from '../src/i18n.ts';
import { apps } from '../src/phone/apps.ts';
import { canBlock, slipTitle } from '../src/phone/view.ts';

const def = (id: string): CaseDef => caseById(id)!;
/** 'x' memilih balasan, '?x' mengecek, '#' memblokir. */
const acts = (path: string): Action[] => path.split(' ').filter(Boolean).map(x => (x === '#' ? { t: 'block' } : x[0] === '?' ? { t: 'probe', id: x.slice(1) } : { t: 'choose', id: x }));
const run = (id: string, path: string): GameState => replay(def(id), acts(path))!;
const rec = (score: number): CaseRecord => ({ score, ending: 'x', result: 'aman', check: 0, calm: 0, slips: 0, lost: 0, plays: 1 });
const ids = (s: GameState, id: string) => replies(def(id), s).map(x => x.id);

test('semua bab sebelum kasus akhir lengkap', () => {
  expect(cases.filter(c => c.chapter < 4).map(c => c.id).sort()).toEqual(catalog.filter(c => c.chapter < 4).map(c => c.id).sort());
});

test('tiap jenis jejak muncul di minimal dua kasus', () => {
  const found: Record<string, string[]> = { rekening: [], skrip: [], situs: [], data: [] };
  for (const c of cases) for (const k of new Set(Object.values(c.notes).flatMap(n => n.trail ?? []))) found[k].push(c.id);
  for (const [k, list] of Object.entries(found)) expect(list.length, k).toBeGreaterThanOrEqual(2);
});

describe('ai: tidak pernah memaksa, dan tidak pernah meminta uang', () => {
  const c = def('ai');
  test('ia tahu soal paket yang tidak pernah diceritakan', () => {
    const s = run('ai', '');
    expect(s.notes).toEqual(expect.arrayContaining(['paket', 'ingat']));
    expect(c.notes.paket).toMatchObject({ proves: true, trail: 'data' });
    expect(c.notes.ingat.proves).toBe(false);
  });
  test('Rani dan bank sama-sama membuka jawaban di setiap titik sebelum nama Ibu diberikan', () => {
    for (const path of ['belum cerita', 'belum cerita buat', 'belum cerita buat apa', 'belum cerita buat apa ktp', 'belum cerita buat apa ktp pikir', 'belum cerita buat apa mau tutup']) for (const p of ['?telrani', '?telbank']) {
      const s = run('ai', `${path} ${p}`);
      expect(s.check, `${path} ${p}`).toBe(2);
      expect(ids(s, 'ai'), `${path} ${p}`).toContain('tahu');
      expect(run('ai', `${path} ${p} tahu`).end, `${path} ${p}`).toBe('lapor');
      expect(run('ai', `${path} ${p} #`).end, `${path} ${p}`).toBe('lapor');
    }
  });
  test('ingatannya tidak pernah benar-benar dihapus', () => {
    const s = run('ai', 'belum cerita buat apa ktp pikir biar');
    expect(s.end).toBe('ingat');
    expect(s.notes).toContain('gertak');
  });
  test('membuka halamannya belum merugikan, mengirim isinya baru merugikan', () => {
    expect(run('ai', 'belum cerita buat apa mau tutup kenalan').end).toBe('ingat');
    expect(run('ai', 'belum cerita buat apa mau kirim').end).toBe('rugi');
    expect(run('ai', 'belum cerita buat apa buka kirim').end).toBe('rugi');
  });
  test('setelah nama Ibu diberikan, menelepon Ibu lebih baik daripada cuma memblokir', () => {
    const s = run('ai', 'belum cerita kasih');
    expect(actionsAt(c, s, 'kontak:ibu')).toHaveLength(1);
    expect(run('ai', 'belum cerita kasih telibu').end).toBe('sempat');
    expect(run('ai', 'belum cerita kasih #').end).toBe('separuh');
    const at = (path: string) => score(c, run('ai', path)).total;
    expect(at('belum cerita kasih telibu')).toBeGreaterThan(at('belum cerita kasih #'));
  });
  test('uang di bank tidak pernah berubah', () => {
    for (const p of ['belum cerita buat apa mau kirim', 'belum cerita kasih nomor mau kirim']) expect(run('ai', p).saldo, p).toBe(c.saldo);
  });
  test('Lirih bisa diblokir, Rani tidak', () => {
    const s = run('ai', '');
    expect(talkingTo(c, s.node)).toBe('lirih');
    expect(['lirih', 'rani'].filter(id => canBlock(c, s, id))).toEqual(['lirih']);
  });
});

describe('ibu: persis pola "mama minta pulsa", dan memang sah', () => {
  const c = def('ibu'), total = (path: string) => score(c, run('ibu', path)).total;
  test('menelepon nomor lama memberi nilai penuh, menguji lewat chat lumayan, percaya saja rendah', () => {
    expect(run('ibu', '?telibu isi').end).toBe('cek');
    expect(total('?telibu isi')).toBe(100);
    expect(run('ibu', 'uji isi').end).toBe('cek');
    expect(total('uji isi')).toBe(75);
    expect(run('ibu', 'isi').end).toBe('percaya');
    expect(total('isi')).toBeLessThan(50);
  });
  test('menuduh dan memblokir membuat Ibu menunggu, walau tadi sudah menelepon', () => {
    for (const p of ['#', 'tuduh', 'uji #', 'uji tuduh', '?telibu #']) expect(run('ibu', p).end, p).toBe('salah');
  });
  test('pulsa buat Ibu bukan uang hilang', () => {
    const s = run('ibu', '?telibu isi');
    expect(s.saldo).toBe(c.saldo - 50000);
    expect(merge(undefined, c, s).lost).toBe(0);
  });
});

describe('lemot: yang diuji urutannya', () => {
  const c = def('lemot');
  test('internet mati, bank ditelepon dari HP Rani, HP dibersihkan, teman dikabari', () => {
    const s = run('lemot', 'bukan mati pinjam kena kabar');
    expect(s).toMatchObject({ end: 'tuntas', check: 2, saldo: c.saldo });
    expect(score(c, { ...s, reasons: ['bank', 'kode'] }).total).toBe(100);
  });
  test('HP yang panas dan boros baterai tidak membuktikan apa-apa', () => {
    for (const id of ['panas', 'baterai']) {
      expect(run('lemot', '').notes).toContain(id);
      expect(c.notes[id].proves, id).toBe(false);
    }
  });
  test('uang baru keluar setelah PIN diketik di HP yang kena', () => {
    expect(run('lemot', 'bukan saldo').saldo).toBe(c.saldo);
    expect(run('lemot', 'bukan saldo tutup mati').saldo).toBe(c.saldo);
    expect(run('lemot', 'bukan saldo masuk').saldo).toBe(c.saldo - 500000);
    expect(run('lemot', 'bukan saldo masuk ganti')).toMatchObject({ end: 'rugi', saldo: 50000 });
    expect(run('lemot', 'bukan saldo masuk putus pinjam')).toMatchObject({ end: 'sisa', saldo: c.saldo - 500000 });
  });
  test('reset membersihkan HP, tapi tidak mengamankan rekening', () => {
    for (const p of ['bukan hapus reset', 'bukan mati reset', 'bukan saldo masuk putus reset']) expect(run('lemot', p), p).toMatchObject({ end: 'reset', saldo: 50000 });
  });
  test('app bank di HP yang kena cuma bisa dibuka dengan PIN, dan layarnya direkam', () => {
    for (const path of ['', 'bukan', 'bukan saldo', 'bukan saldo tutup', 'bukan hapus']) {
      const s = run('lemot', path);
      expect(probeAt(c, s, 'app', 'bank'), path).toMatchObject({ locked: true, notes: ['rekam'] });
      expect(actionsAt(c, s, 'app:bank').map(x => x.id), path).toEqual(['pinapp']);
    }
    expect(run('lemot', 'bukan pinapp')).toMatchObject({ node: 'keluar', saldo: c.saldo - 500000 });
    expect(run('lemot', 'bukan pinapp beku').end).toBe('sisa');
  });
  test('selama internetnya mati, tidak ada app yang bisa dibuka', () => {
    for (const path of ['bukan mati', 'bukan mati pinjam', 'bukan mati pinjam kena', 'bukan saldo masuk putus']) {
      const s = run('lemot', path);
      expect(c.nodes[s.node].offline, path).toBe(true);
      for (const app of apps) expect([probeAt(c, s, 'app', app.id), ...actionsAt(c, s, `app:${app.id}`)], `${path} ${app.id}`).toEqual([undefined]);
    }
    expect(Object.entries(c.nodes).filter(([, n]) => n.offline).map(([k]) => k)).toEqual(['mati', 'bank', 'beres', 'mati2']);
  });
  test('internet dinyalakan lagi sebelum HP bersih: file-nya sampai ke Ibu', () => {
    expect(run('lemot', 'bukan mati pinjam kena nyala').end).toBe('sebar');
  });
  test('bank menyuruh pindah HP kalau ditelepon dari HP yang kena', () => {
    const s = run('lemot', 'bukan');
    expect(probeAt(c, s, 'kontak', 'bank')).toBeDefined();
    expect(actionsAt(c, s, 'kontak:bank')).toHaveLength(0);
  });
});

test('judul kesalahan di rapor mengikuti jenis kasusnya', () => {
  expect(slipTitle(def('otp'))).toBe(ui.slipped);
  for (const id of ['satpam', 'ibu', 'lemot']) expect(slipTitle(def(id)), id).toBe(ui.accused);
});

test('Bab 3: Ibu ganti nomor baru muncul setelah kasus AI', () => {
  const two = catalog.filter(c => c.chapter < 3).map(c => c.id);
  const next = (...done: string[]) => available(Object.fromEntries([...two, ...done].map(id => [id, rec(70)]))).map(c => c.id);
  expect(next()).toEqual(['kerja', 'ai', 'lemot']);
  expect(next('kerja')).toEqual(['ai', 'lemot']);
  expect(next('kerja', 'ai')).toEqual(['ibu', 'lemot']);
  expect(next('kerja', 'ai', 'ibu', 'lemot')).toEqual(['telepon-ibu']);
});

test('jam di HP cocok dengan ceritanya: Lirih larut malam, Ibu masih sore di pasar', () => {
  const jam = (id: string) => clock(0, 'id', def(id).clock);
  expect(['ai', 'ibu', 'lemot', 'otp'].map(jam)).toEqual(['23.08', '16.24', '20.51', '19.42']);
});

test('alasan dikirim ke Rani, jadi tidak menyebut namanya', () => {
  for (const c of cases) if (c.size !== 'selingan') for (const [k, n] of Object.entries(c.notes)) expect(`${n.text.id} ${n.text.en}`, `${c.id}/${k}`).not.toContain('Rani');
});
