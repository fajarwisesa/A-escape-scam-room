import { describe, expect, test } from 'vitest';
import { available, caseById } from '../src/cases/index.ts';
import { audit } from '../src/engine/audit.ts';
import { actionsAt, blocked, probeAt, replay, replies, step, talkingTo } from '../src/engine/engine.ts';
import type { Action, GameState } from '../src/engine/engine.ts';
import type { CaseDef } from '../src/engine/schema.ts';
import { habits, score } from '../src/engine/score.ts';
import type { CaseRecord } from '../src/engine/score.ts';
import { apps } from '../src/phone/apps.ts';
import { threads, waitBefore } from '../src/phone/view.ts';

const def = (id: string): CaseDef => caseById(id)!;
/** 'x' memilih balasan, '?x' mengecek, '#' memblokir atau menghapus, '!' waktu habis. */
const acts = (path: string): Action[] => path.split(' ').filter(Boolean).map(x => (x === '#' ? { t: 'block' } : x === '!' ? { t: 'expire' } : x[0] === '?' ? { t: 'probe', id: x.slice(1) } : { t: 'choose', id: x }));
const run = (id: string, path: string): GameState => replay(def(id), acts(path))!;
const rec = (score: number, more: Partial<CaseRecord> = {}): CaseRecord => ({ score, ending: 'x', result: 'aman', check: 0, calm: 0, slips: 0, lost: 0, plays: 1, ...more });

describe('email', () => {
  const c = def('verifikasi'), s = run('verifikasi', '');
  test('emailnya datang duluan, tapi yang diajak bicara tetap Bimo', () => {
    expect(s.log[0]).toMatchObject({ kind: 'email', channel: 'email', thread: 'tim', link: 'verif' });
    expect(talkingTo(c, 'surat')).toBe('bimo');
    expect(threads(s, s.log.length).map(x => x.id).sort()).toEqual(['bimo', 'tim']);
  });
  test('email tidak pura-pura diketik', () => {
    expect(waitBefore(s.log[0], 'normal')).toBe(900);
  });
  test('alamat pengirim dan alamat tombolnya bisa dilihat sebelum dibuka', () => {
    expect(probeAt(c, s, 'pengirim', 'tim')).toMatchObject({ check: 'sendiri' });
    expect(probeAt(c, s, 'tautan', 'verif')).toMatchObject({ check: 'sendiri' });
    expect(actionsAt(c, s, 'buka:verif')).toHaveLength(1);
  });
  test('yang dihapus emailnya, bukan teman yang sedang diajak bicara', () => {
    expect(blocked(c, s)).toBe('tim');
    expect(blocked(def('beku'), run('beku', 'beres'))).toBe('mita');
    expect(blocked(def('otp'), run('otp', ''))).toBeUndefined();
  });
  test('kalau emailnya sudah dihapus, tidak ada lagi yang bisa dihapus', () => {
    const c = def('login'), sudah = { ...run('login', ''), gone: ['surat'] };
    expect(blocked(c, sudah)).toBeUndefined();
    expect(step(c, sudah, { t: 'block' })).toBeNull();
  });
  test('email yang sudah dihapus hilang dari daftar pesan', () => {
    for (const path of ['#', 'hapus']) {
      const t = run('login', path);
      expect(threads(t, t.log.length).map(x => x.id).sort(), path).toEqual(['bimo', 'sms']);
    }
  });
});

describe('verifikasi: Bimo berhenti kalau kamu bisa menyebutkan alasannya', () => {
  test('melarang tanpa bukti membuatnya bertanya balik, dengan bukti apa pun ia berhenti', () => {
    expect(run('verifikasi', 'beneran tahan')).toMatchObject({ node: 'yakin' });
    for (const p of ['?app', '?tautan', '?pengirim']) {
      expect(run('verifikasi', `beneran ${p} tahan`).end, p).toBe('aman');
      const s = run('verifikasi', `beneran tahan ${p}`);
      expect(replies(def('verifikasi'), s).map(x => x.id), p).toContain('cek');
      expect(run('verifikasi', `beneran tahan ${p} cek`).end, p).toBe('aman');
    }
    expect(replies(def('verifikasi'), run('verifikasi', 'beneran tahan')).map(x => x.id)).not.toContain('cek');
  });
  test('menghapus emailnya sendirian menyelamatkan kamu, tapi tidak Bimo', () => {
    expect(run('verifikasi', '#').end).toBe('diam');
  });
  test('setelah password diisi, menuruti "jangan buka app" berarti akun hilang', () => {
    expect(run('verifikasi', 'ikut masuk tunggu').end).toBe('rugi');
    expect(run('verifikasi', 'ikut masuk amankan').end).toBe('rebut');
  });
});

describe('login: peringatannya asli', () => {
  test('mengecek di app menyelamatkan uangnya, dan dua bukti membuat nilainya penuh', () => {
    const s = run('login', '?app keluarkan');
    expect(s).toMatchObject({ end: 'aman', saldo: 620000, check: 2 });
    expect(score(def('login'), { ...run('login', '?app ?tautan keluarkan'), reasons: ['app', 'alamat'] }).total).toBe(100);
  });
  test('email yang tidak minta password belum tentu asli, karena halamannya masih bisa minta', () => {
    expect(def('login').notes.emaildiam.proves).toBe(false);
    expect(run('login', '').notes).toContain('emaildiam');
    expect(run('login', '').notes.filter(n => def('login').notes[n].proves)).toEqual([]);
  });
  test('menghapusnya membuat uang keluar, lewat tombol maupun lewat balasan', () => {
    expect(run('login', '#')).toMatchObject({ node: 'susul', saldo: 370000 });
    expect(run('login', 'hapus')).toMatchObject({ node: 'susul', saldo: 370000 });
    expect(run('login', '# hapus')).toMatchObject({ end: 'salah', saldo: 0 });
    expect(run('login', '# keluarkan')).toMatchObject({ end: 'telat', saldo: 370000 });
  });
  test('asal percaya selamat kali ini, tapi nilainya jauh lebih rendah daripada mengecek alamatnya', () => {
    const lucky = run('login', 'satu beda klik keluarkan'), seen = run('login', '?tautan buka keluarkan');
    expect(lucky).toMatchObject({ end: 'untung', check: 0 });
    expect(seen).toMatchObject({ end: 'aman', check: 1 });
    const best = (s: GameState) => score(def('login'), { ...s, reasons: ['halaman'] }).total;
    expect(best(seen) - best(lucky)).toBeGreaterThanOrEqual(30);
  });
});

describe('beku: akunnya tidak pernah dibekukan', () => {
  test('telepon ke nomor resmi membuka jawaban di setiap titik sebelum uang dikirim', () => {
    for (const path of ['beres chat', 'beres asli pelaku', 'beres uang', 'beres uang orang', 'beres uang orang cerita', 'beres uang orang cerita biar']) {
      const s = run('beku', `${path} ?telrona`);
      expect(replies(def('beku'), s).map(x => x.id), path).toContain('tahu');
      expect(run('beku', `${path} ?telrona tahu`).end, path).toBe('lapor');
    }
  });
  test('uangnya keluar bertahap, dan berhenti di tengah menyelamatkan sisanya', () => {
    expect(run('beku', 'beres uang kirim').saldo).toBe(220000);
    expect(run('beku', 'beres uang kirim bekukan')).toMatchObject({ end: 'telat', saldo: 220000 });
    expect(run('beku', 'beres uang kirim #')).toMatchObject({ end: 'separuh', saldo: 220000 });
    expect(run('beku', 'beres uang kirim lanjut')).toMatchObject({ end: 'rugi', saldo: 0 });
  });
  test('waktu habis cuma membuktikan bekunya bohong', () => {
    const s = run('beku', 'beres uang orang cerita !');
    expect(s).toMatchObject({ node: 'lewat', calm: 1 });
    expect(s.notes).toContain('gertak');
  });
  test('larangannya sama persis dengan Hendra, jadi jejaknya bisa dikenali', () => {
    const said = (id: string, node: string) => def(id).nodes[node].say.map(m => m.text);
    for (const l of ['id', 'en'] as const) {
      const words = { id: 'jangan cerita ke siapa-siapa dulu, termasuk keluarga', en: 'please do not tell anyone yet, not even family' }[l];
      expect(said('otp', 'telepon').some(x => x[l].includes(words))).toBe(true);
      expect(said('beku', 'kenapa').some(x => x[l].includes(words))).toBe(true);
    }
    expect(def('beku').notes.rahasia.trail).toBe('skrip');
  });
});

test('uang yang dipertaruhkan di login dan beku ada di Dompet Rona, bukan di bank', () => {
  expect([def('login').purse, def('beku').purse, def('otp').purse]).toEqual(['rona', 'rona', undefined]);
  expect(apps.map(a => a.id)).toEqual(['bank', 'rona', 'arena']);
});

test('Bab 2 berurutan: palsu, asli yang mirip, lalu palsu yang memanfaatkan yang asli', () => {
  const done = ['otp', 'resi', 'diamond', 'satpam'], ids = () => available(Object.fromEntries(done.map(id => [id, rec(70)]))).map(c => c.id);
  for (const id of ['verifikasi', 'login', 'beku']) { expect(ids()[0]).toBe(id); done.push(id); }
  expect(ids()).not.toContain('beku');
});

test('Cepat Sadar tidak diberikan karena salah menuduh pesan yang asli', () => {
  const all = [{ id: 'login', chapter: 2 as const, size: 'pendek' as const, sah: true }, { id: 'otp', chapter: 1 as const, size: 'dalam' as const }];
  expect(habits({ login: rec(20, { slips: 2, result: 'salahTuduh' }) }, all).sadar).toBe(false);
  expect(habits({ otp: rec(50, { slips: 1, result: 'nyaris' }) }, all).sadar).toBe(true);
});

describe('pemeriksa naskah untuk email', () => {
  const base = def('verifikasi');
  test('percakapan tidak boleh kembali ke titik lama, karena pesannya akan muncul dua kali', () => {
    const c = def('login'), web = { ...c.nodes.web, choices: c.nodes.web.choices.map(x => (x.id === 'tutup' ? { ...x, go: { node: 'tanya' } } : x)) };
    expect(audit({ ...c, nodes: { ...c.nodes, web } }).errors).toContain('tanya: bisa terulang, jadi pesannya muncul dua kali');
  });
  test('alamat pengirimnya harus bisa dicek', () => {
    expect(audit({ ...base, probes: base.probes.filter(p => p.where !== 'pengirim') }).errors).toContain('email dari tim: alamat pengirimnya tidak bisa dicek');
  });
  test('email saja tidak cukup, harus ada yang diajak bicara', () => {
    const surat = { ...base.nodes.surat, say: base.nodes.surat.say.slice(0, 1) };
    expect(audit({ ...base, nodes: { ...base.nodes, surat } }).errors).toContain('surat: tidak ada yang diajak bicara');
  });
});
