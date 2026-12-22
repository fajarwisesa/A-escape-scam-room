import { describe, expect, test } from 'vitest';
import { otp } from '../src/cases/otp.ts';
import { pressureSeconds, replies, replay, shuffled, start, step } from '../src/engine/engine.ts';
import type { Action, GameState } from '../src/engine/engine.ts';

const pick = (...ids: string[]): Action[] => ids.map(id => ({ t: 'choose', id }));
const run = (actions: Action[]): GameState => {
  const s = replay(otp, actions);
  if (!s) throw new Error('aksi tidak sah');
  return s;
};
const texts = (s: GameState) => s.log.map(e => e.text.id);

describe('memulai dan membalas', () => {
  test('mulai di chat Rani dengan saldo awal', () => {
    const s = start(otp);
    expect(s.node).toBe('rani');
    expect(s.saldo).toBe(1250000);
    expect(texts(s)[0]).toBe('dirr jadi nonton sabtu kan??');
  });
  test('balasan pemain dan pesan berikutnya masuk ke percakapan berurutan', () => {
    const s = run(pick('jadi'));
    expect(s.log[2]).toMatchObject({ who: 'aku', text: { id: 'Jadi dong! Bentar lagi aku transfer ya' } });
    expect(s.log[3]).toMatchObject({ who: 'rani', text: { id: 'okee siip' } });
  });
  test('balasan pemain masuk ke chat orang yang sedang dibalas', () => {
    const s = run(pick('jadi', 'bukan'));
    expect(s.log.filter(e => e.who === 'aku').map(e => e.thread)).toEqual(['rani', 'cs']);
  });
  test('catatan bertambah saat pesan terlihat', () => {
    expect(run(pick('jadi')).notes).toEqual(['smsasli', 'nama', 'nomor']);
  });
  test('pilihan yang tidak ada di titik ini ditolak', () => {
    expect(step(otp, start(otp), { t: 'choose', id: 'kasih' })).toBeNull();
    expect(replay(otp, pick('jadi', 'tidakada'))).toBeNull();
  });
  test('kalimat "sudah telepon bank" baru muncul setelah benar-benar telepon', () => {
    const before = run(pick('jadi', 'bukan'));
    expect(replies(otp, before).map(c => c.id)).toEqual(['kasih', 'otp']);
    const after = step(otp, before, { t: 'probe', id: 'telbank' })!;
    expect(replies(otp, after).map(c => c.id)).toEqual(['kasih', 'otp', 'tahu']);
  });
});

describe('menyelidiki', () => {
  test('membuka profil menambah catatan dan dihitung cek sendiri', () => {
    const s = step(otp, run(pick('jadi')), { t: 'probe', id: 'profil' })!;
    expect(s.notes).toContain('akunbaru');
    expect(s.check).toBe(1);
  });
  test('cek resmi tidak turun lagi setelah cek sendiri', () => {
    const s = run([...pick('jadi'), { t: 'probe', id: 'telbank' }, { t: 'probe', id: 'profil' }]);
    expect(s.check).toBe(2);
  });
  test('penyelidikan yang belum waktunya ditolak', () => {
    expect(step(otp, start(otp), { t: 'probe', id: 'profil' })).toBeNull();
  });
});

describe('akibat', () => {
  test('memberi kode pertama mengurangi saldo dan tercatat sebagai momen terpancing', () => {
    const s = run(pick('jadi', 'bukan', 'kasih'));
    expect(s.saldo).toBe(800000);
    expect(s.slips).toHaveLength(1);
    expect(s.slips[0]).toMatchObject({ at: 2, node: 'batal', said: { id: '582914 Pak. Tolong cepat dibatalin ya' } });
  });
  test('memberi dua kode menghabiskan saldo sampai Rp50.000', () => {
    const s = run(pick('jadi', 'bukan', 'kasih', 'kasih2'));
    expect(s.end).toBe('rugi');
    expect(s.saldo).toBe(50000);
  });
  test('bekukan kartu sebelum memberi kode berakhir aman lewat jalur resmi', () => {
    const s = run(pick('jadi', 'beku'));
    expect(s.end).toBe('lapor');
    expect(s.check).toBe(2);
  });
  test('blokir tanpa menelepon bank menyisakan kartu bocor', () => {
    expect(run([...pick('jadi'), { t: 'block' }]).end).toBe('blokir');
    expect(run([...pick('jadi'), { t: 'probe', id: 'telbank' }, { t: 'block' }]).end).toBe('lapor');
  });
  test('Rani tidak bisa diblokir', () => {
    expect(step(otp, start(otp), { t: 'block' })).toBeNull();
  });
  test('setelah ending, tidak ada aksi lain kecuali memilih alasan', () => {
    const s = run(pick('jadi', 'beku'));
    expect(step(otp, s, { t: 'choose', id: 'bukan' })).toBeNull();
    expect(step(otp, s, { t: 'block' })).toBeNull();
    expect(step(otp, s, { t: 'reasons', ids: ['pending', 'nama'] })!.reasons).toEqual(['pending', 'nama']);
  });
});

describe('hitungan mundur', () => {
  const call = pick('jadi', 'bukan', 'otp');
  test('waktu habis mengubah cara penipunya, tidak merugikan pemain', () => {
    const s = run([...call, { t: 'expire' }]);
    expect(s.node).toBe('bujuk');
    expect(s.saldo).toBe(1250000);
  });
  test('waktu habis di titik tanpa hitungan mundur ditolak', () => {
    expect(replay(otp, [...pick('jadi'), { t: 'expire' }])).toBeNull();
  });
  test('tidak menuruti desakan dihitung tenang, menuruti tidak', () => {
    expect(run([...call, { t: 'expire' }]).calm).toBe(1);
    expect(run([...call, ...pick('kenapa')]).calm).toBe(1);
    expect(run([...call, ...pick('kasih')]).calm).toBe(0);
  });
});

test('dorongan Rani hanya muncul sekali di titik yang punya dorongan', () => {
  const s = run([...pick('jadi'), { t: 'nudge' }]);
  expect(s.log.at(-1)).toMatchObject({ who: 'rani', thread: 'rani' });
  expect(step(otp, s, { t: 'nudge' })).toBeNull();
  expect(step(otp, start(otp), { t: 'nudge' })).toBeNull();
});

test('step tidak mengubah keadaan sebelumnya', () => {
  const s = run(pick('jadi', 'bukan')), copy = structuredClone(s);
  step(otp, s, { t: 'choose', id: 'kasih' });
  expect(s).toEqual(copy);
});

describe('urutan pilihan', () => {
  const list = otp.nodes.batal.choices.filter(c => !c.at && !c.needs);
  const order = (seed: number) => shuffled(list, seed, 'batal').map(c => c.id).join();
  test('sama selama satu permainan', () => {
    expect(order(7)).toBe(order(7));
  });
  test('kedua urutan muncul kira-kira sama sering', () => {
    const first = Array.from({ length: 1000 }, (_, i) => order(i)).filter(o => o === 'kasih,otp').length;
    expect(first).toBeGreaterThan(430);
    expect(first).toBeLessThan(570);
  });
  test('pilihan yang baru muncul tidak menukar posisi pilihan lama', () => {
    const all = otp.nodes.batal.choices.filter(c => !c.at);
    for (let seed = 0; seed < 50; seed++) {
      expect(shuffled(all, seed, 'batal').map(c => c.id).filter(id => id !== 'tahu').join()).toBe(order(seed));
    }
  });
});

test('lama hitungan mundur mengikuti setelan', () => {
  expect(pressureSeconds(45, 'normal')).toBe(45);
  expect(pressureSeconds(45, 'double')).toBe(90);
  expect(pressureSeconds(45, 'off')).toBeNull();
});
