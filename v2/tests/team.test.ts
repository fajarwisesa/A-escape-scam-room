import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { memAvatar, TEAM } from '../src/shell/team-data.js';

// Halaman Tim adalah kredit bersama. Tes ini gagal kalau ada nama, peran, urutan, atau gambar yang berubah dari versi 1.
const v1 = readFileSync(new URL('../../script.js', import.meta.url), 'utf8');
const old = new Function(`${v1.slice(v1.indexOf('const TEAM = ['), v1.indexOf('function renderTeam()'))}; return { TEAM, memAvatar };`)() as { TEAM: typeof TEAM; memAvatar: typeof memAvatar };

const members = (TEAM as { members: { name: string }[] }[]).flatMap(d => d.members);

test('data tim sama persis dengan versi 1', () => {
  expect(TEAM).toEqual(old.TEAM);
  expect(members).toHaveLength(15);
});
test('gambar setiap anggota sama persis dengan versi 1', () => {
  for (const m of members) expect(memAvatar(m)).toBe(old.memAvatar(m));
});
