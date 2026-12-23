import { describe, expect, test } from 'vitest';
import { available, caseById, cases, catalog } from '../src/cases/index.ts';
import { actionsAt, probeAt, replay, replies, talkingTo } from '../src/engine/engine.ts';
import type { Action, GameState } from '../src/engine/engine.ts';
import type { CaseDef } from '../src/engine/schema.ts';
import { merge, score } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { canBlock, members, threads } from '../src/phone/view.ts';

const def = (id: string): CaseDef => caseById(id)!;
/** 'x' memilih balasan, '?x' mengecek, '#' memblokir, '!' waktu habis. */
const acts = (path: string): Action[] => path.split(' ').filter(Boolean).map(x => (x === '#' ? { t: 'block' } : x === '!' ? { t: 'expire' } : x[0] === '?' ? { t: 'probe', id: x.slice(1) } : { t: 'choose', id: x }));
const run = (id: string, path: string): GameState => replay(def(id), acts(path))!;
const rec = (score: number): CaseRecord => ({ score, ending: 'x', result: 'aman', check: 0, calm: 0, slips: 0, lost: 0, plays: 1 });
const ids = (s: GameState, id: string) => replies(def(id), s).map(x => x.id);

test('Bab 2 lengkap: enam pesan', () => {
  const two = (list: { id: string; chapter: number }[]) => list.filter(c => c.chapter === 2).map(c => c.id).sort();
  expect(two(cases)).toEqual(two(catalog));
});

describe('premium: temannya asli, yang berbahaya barangnya', () => {
  test('memastikan Nando itu Nando tidak membuktikan apa-apa', () => {
    const s = run('premium', '?telbimo');
    expect(s.notes).toContain('nandoasli');
    expect(def('premium').notes.nandoasli.proves).toBe(false);
    expect(s.check).toBe(1);
  });
  test('bukti dari app gamenya atau alamat situsnya membuka jalan untuk menghentikan Nando', () => {
    expect(ids(run('premium', 'mana'), 'premium')).not.toContain('tahu');
    for (const p of ['?app', '?tautan']) expect(run('premium', `mana ${p} tahu`).end, p).toBe('aman');
    expect(run('premium', 'mana ragu lepas').end).toBe('diam');
  });
  test('uang baru keluar setelah pelindung HP dimatikan, bukan saat halamannya dibuka', () => {
    expect(run('premium', 'ikut unduh').saldo).toBe(1250000);
    expect(run('premium', 'ikut unduh batal jangan')).toMatchObject({ end: 'aman', saldo: 1250000 });
    expect(run('premium', 'ikut unduh matikan').saldo).toBe(750000);
  });
  test('menghapus appnya saja tidak menahan uangnya, menelepon bank menahannya', () => {
    expect(run('premium', 'ikut unduh matikan sadar hapus').end).toBe('separuh');
    expect(run('premium', 'ikut unduh matikan sadar bank').end).toBe('sempat');
    expect(run('premium', 'ikut unduh matikan beku').end).toBe('sempat');
    expect(run('premium', 'ikut unduh matikan cuek')).toMatchObject({ end: 'rugi', saldo: 50000 });
  });
});

describe('patungan: menagih uang, dan memang sah', () => {
  const total = (path: string) => score(def('patungan'), run('patungan', path)).total;
  test('bertanya ke Rani atau Bimo memberi nilai penuh, percaya ceritanya saja tidak', () => {
    expect(run('patungan', '?telrani bayar').end).toBe('lunas');
    expect(run('patungan', 'siapa ?telbimo bayar').end).toBe('lunas');
    expect(total('?telrani bayar')).toBe(100);
    expect(run('patungan', 'siapa ?struk bayar').end).toBe('asal');
    expect(total('siapa ?struk bayar')).toBeLessThan(50);
  });
  test('menuduh dan memblokir sama-sama membuat Laras menombok', () => {
    for (const p of ['#', 'tuduh', 'siapa #', 'siapa tuduh', '?telrani #']) expect(run('patungan', p).end, p).toBe('salah');
  });
  test('membayar utang yang benar bukan uang hilang', () => {
    const s = run('patungan', '?telrani bayar');
    expect(s.saldo).toBe(535000);
    expect(merge(undefined, def('patungan'), s).lost).toBe(0);
  });
});

describe('kerja: uang kecilnya sungguhan', () => {
  const c = def('kerja'), sampai = 'jadi mau udah';
  test('tugas pertama benar-benar menambah saldo, dan pengirimnya sudah dikenal', () => {
    const s = run('kerja', sampai);
    expect(s.saldo).toBe(1270000);
    expect(s.notes).toEqual(expect.arrayContaining(['dibayar', 'rekening']));
    expect(c.notes.dibayar.proves).toBe(false);
    expect(c.notes.rekening.trail).toBe('rekening');
  });
  test('untung kecil tidak dicatat sebagai uang hilang yang minus', () => {
    expect(merge(undefined, c, { ...run('kerja', `${sampai} #`), reasons: ['rekening', 'dibayar'] }).lost).toBe(0);
    expect(merge(undefined, c, { ...run('kerja', `${sampai} lagi setor #`), reasons: ['rekening', 'dibayar'] }).lost).toBe(280000);
  });
  test('telepon ke kantor membuka jawaban di setiap titik sebelum uang keluar', () => {
    for (const path of ['jadi kokaku', 'jadi kokaku surat', 'jadi kokaku surat kantor', 'jadi mau', sampai, `${sampai} yoga`, `${sampai} lagi`, `${sampai} lagi kok`, `${sampai} lagi kok grup`, `${sampai} lagi kok grup pikir`]) {
      const s = run('kerja', `${path} ?telkilau`);
      expect(ids(s, 'kerja'), path).toContain('tahu');
      expect(run('kerja', `${path} ?telkilau tahu`).end, path).toBe('lapor');
    }
  });
  test('saldo di dasbor cuma angka: uang di bank tidak ikut bertambah', () => {
    const s = run('kerja', `${sampai} lagi setor buka`);
    expect(s).toMatchObject({ node: 'dasbor', saldo: 970000 });
    expect(c.notes.saldo.proves).toBe(false);
    expect(probeAt(c, s, 'app', 'bank')!.notes).toEqual(['kosong']);
    expect(actionsAt(c, s, 'app:bank')).toHaveLength(1);
  });
  test('membayar pajaknya cuma mendatangkan biaya berikutnya', () => {
    expect(run('kerja', `${sampai} lagi setor kapan lanjut`)).toMatchObject({ end: 'rugi', saldo: 770000 });
    expect(run('kerja', `${sampai} lagi setor kapan potong stop`)).toMatchObject({ end: 'sempat', saldo: 970000 });
    expect(run('kerja', `${sampai} lagi setor #`).end).toBe('separuh');
  });
  test('waktu habis cuma membuktikan slotnya tidak pernah terakhir', () => {
    const s = run('kerja', `${sampai} lagi kok grup !`);
    expect(s).toMatchObject({ node: 'simpan', calm: 1 });
    expect(s.notes).toContain('gertak');
  });
  test('grupnya percakapan sendiri, dan isinya orang asing semua', () => {
    const s = run('kerja', `${sampai} lagi kok grup`);
    expect(talkingTo(c, 'grup')).toBe('grup');
    expect(members(c, 'grup')).toEqual(['ningsih', 'dedi', 'selvi']);
    expect(threads(s, s.log.length).map(x => x.id)).toEqual(['grup', 'selvi', 'sms', 'rani']);
    expect(probeAt(c, s, 'profil', 'grup')!.notes).toEqual(['grupbaru']);
    expect(probeAt(c, s, 'profil', 'selvi')!.notes).toEqual(['akunbaru']);
  });
});

test('selama ditawari di grup, Selvi maupun grupnya bisa diblokir, tapi teman tidak', () => {
  const c = def('kerja'), s = run('kerja', 'jadi mau udah lagi kok grup');
  expect(['selvi', 'grup', 'rani', 'sms'].filter(id => canBlock(c, s, id))).toEqual(['selvi', 'grup']);
  const mail = def('login'), surat = run('login', '');
  expect(['surat', 'bimo'].filter(id => canBlock(mail, surat, id))).toEqual(['surat']);
  expect(canBlock(def('otp'), run('otp', ''), 'rani')).toBe(false);
  expect(canBlock(c, run('kerja', 'jadi mau #'), 'selvi')).toBe(false);
});

test('Bab 2: premium menyusul email verifikasi, patungan menutup bab, lalu Dream Job membuka Bab 3', () => {
  const next = (...done: string[]) => available(Object.fromEntries(['otp', 'resi', 'diamond', 'satpam', ...done].map(id => [id, rec(70)]))).map(c => c.id);
  expect(next()).toEqual(['verifikasi']);
  expect(next('verifikasi')).toEqual(['login', 'premium']);
  expect(next('verifikasi', 'premium')).toEqual(['login']);
  expect(next('verifikasi', 'login', 'beku')).toEqual(['premium', 'patungan']);
  expect(next('verifikasi', 'login', 'beku', 'premium', 'patungan')).toEqual(['kerja']);
});
