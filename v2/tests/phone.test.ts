import { describe, expect, test } from 'vitest';
import { caseById, cases, catalog } from '../src/cases/index.ts';
import { chapterDone } from '../src/engine/score.ts';
import { apps } from '../src/phone/apps.ts';
import { contacts } from '../src/phone/contacts.ts';
import { members, splitUrl } from '../src/phone/view.ts';

describe('setiap jalan di naskah punya tombol di HP', () => {
  const have = { kontak: contacts.map(c => c.id), app: apps.map(a => a.id) };
  test.each(cases.map(c => [c.id, c] as const))('%s', (_id, c) => {
    for (const p of c.probes) if (p.where === 'kontak' || p.where === 'app') expect(have[p.where], p.id).toContain(p.target);
    for (const n of Object.values(c.nodes)) for (const x of n.choices) if (x.at) {
      const [where, target] = x.at.split(':');
      if (where === 'buka') expect(n.say.concat(...Object.values(c.nodes).map(y => y.say)).some(m => m.link === target), x.at).toBe(true);
      else expect(have[where as 'app'], x.at).toContain(target);
    }
  });
});

test('orang yang tersimpan memakai nama yang sama dengan di Kontak', () => {
  for (const c of cases) for (const k of contacts) if (c.people[k.id]?.saved) expect(c.people[k.id].name, `${c.id}/${k.id}`).toEqual(k.name);
});

test('pemilik alamat adalah dua kata terakhir, bukan nama yang ditaruh di depan', () => {
  expect(splitUrl('arenasenja.com-hadiah.site')).toEqual(['arenasenja.', 'com-hadiah.site', '']);
  expect(splitUrl('masuk.contoh.test/arenasenja.com')).toEqual(['masuk.', 'contoh.test', '/arenasenja.com']);
  expect(splitUrl('www.contoh.co.id/masuk')).toEqual(['www.', 'contoh.co.id', '/masuk']);
});

test('alamat resmi di app bisa dipakai membandingkan: yang asli cocok, yang palsu tidak', () => {
  const official = new Set(apps.map(a => a.site)), owner = (url: string) => splitUrl(url.split('@').at(-1)!)[1];
  expect([...official].map(owner)).toEqual([...official]);
  for (const c of cases) for (const m of Object.values(c.nodes).flatMap(n => n.say)) if (m.url && m.kind !== 'file') {
    expect(official.has(owner(m.url)), `${c.id}: ${m.url}`).toBe(c.truth === 'sah');
    if (m.kind === 'email') expect(official.has(owner(c.people[m.from].handle)), `${c.id}: ${c.people[m.from].handle}`).toBe(c.truth === 'sah');
  }
});

test('Rani cuma menyenggol di dua kasus pertama, sesuai desain', () => {
  expect(cases.filter(c => Object.values(c.nodes).some(n => n.nudge)).map(c => c.id)).toEqual(['otp', 'resi']);
});

test('anggota grup diambil dari yang bicara di dalamnya', () => {
  expect(members(caseById('diamond')!, 'grup')).toEqual(['bimo', 'nando']);
});

test('bab tuntas kalau semua pesan sampai bab itu selesai', () => {
  const done = (n: number) => Object.fromEntries(catalog.filter(c => c.chapter <= n).map(c => [c.id, {} as never]));
  expect(chapterDone(done(1), catalog, 1)).toBe(true);
  expect(chapterDone(done(1), catalog, 2)).toBe(false);
  expect(chapterDone({}, catalog, 1)).toBe(false);
});
