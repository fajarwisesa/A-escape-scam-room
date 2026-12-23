import { describe, expect, test } from 'vitest';
import { cases } from '../src/cases/index.ts';
import { audit } from '../src/engine/audit.ts';
import { legit, scam } from './samples.ts';

describe('setiap kasus di game lolos pemeriksaan', () => {
  test.each(cases.map(c => [c.id, c] as const))('%s', (_id, c) => {
    const r = audit(c);
    expect(r.errors).toEqual([]);
    expect(Object.keys(r.endings).sort()).toEqual(Object.keys(c.endings).sort());
  });
});

test('contoh penipuan dan contoh pesan sah lolos', () => {
  expect(audit(scam).errors).toEqual([]);
  expect(audit(legit).errors).toEqual([]);
});

// Tiap kerusakan harus tertangkap dengan alasan yang tepat.
const breakIt: [string, RegExp, (c: any) => void][] = [
  ['teks Inggris kosong', /teks en kosong/, c => { c.nodes.a.choices[0].text.en = ' '; }],
  ['tujuan tidak ada', /tujuan tidak ada/, c => { c.nodes.a.choices[0].go = { node: 'zzz' }; }],
  ['ending yatim', /ending x tidak pernah tercapai/, c => { c.endings.x = structuredClone(c.endings.aman); }],
  ['percakapan yatim', /titik x tidak pernah tercapai/, c => { c.nodes.x = structuredClone(c.nodes.a); }],
  ['blokir yang tidak pernah bisa ditekan', /blokir tidak pernah bisa ditekan/, c => { for (const p of Object.values<any>(c.people)) p.saved = true; }],
  ['panjang pilihan timpang', /panjang pilihan id timpang/, c => { c.nodes.a.choices[1].text.id = 'Aku mau cek dulu ke kantor kurir resminya ya kak, soalnya ini aneh banget'; }],
  ['panjang membocorkan jawaban', /membocorkan jawaban/, c => { for (const n of Object.values<any>(c.nodes)) for (const x of n.choices) if (!x.slip && !x.at) x.text.id += ' ya kak'; }],
  ['waktu habis merugikan', /waktu habis tidak boleh merugikan/, c => { c.nodes.b.pressure.go = { end: 'rugi' }; }],
  ['tidak ada alasan kuat', /pilihan alasan kurang/, c => { c.notes.apk.proves = false; }],
  ['pengecoh kurang', /pilihan alasan kurang/, c => { delete c.nodes.a.say[0].notes; }],
  ['pengecoh tanpa penjelasan', /pengecoh nama tanpa penjelasan/, c => { delete c.notes.nama.why; }],
  ['pelajaran terlalu panjang', /lebih dari 3 kalimat/, c => { c.endings.aman.lesson.id = 'Satu. Dua. Tiga. Empat.'; }],
  ['cuma satu balasan', /2 atau 3 balasan/, c => { c.nodes.c.choices.pop(); }],
  ['nilai penuh mustahil', /nilai penuh mustahil/, c => { c.probes = c.probes.filter((p: any) => p.check !== 'resmi'); delete c.nodes.b.choices[2].check; }],
  ['orang asing tidak bisa diblokir', /tidak bisa diblokir/, c => { delete c.nodes.a.block; }],
  ['catatan tidak dikenal', /catatan hantu tidak ada/, c => { c.nodes.a.say[0].notes.push('hantu'); }],
  ['tautan tanpa intip', /tautan foto: tidak ada intipnya/, c => { c.probes = c.probes.filter((p: any) => p.id !== 'f'); }],
  ['intip tanpa tautan', /tautan foto tidak ada/, c => { delete c.nodes.a.say[1].link; delete c.nodes.a.say[1].kind; }],
  ['grup tidak dikenal', /grup kurir tidak ada/, c => { c.nodes.a.say[0].in = 'kurir'; }],
  ['tanpa pembanding untuk Rani', /pembanding/, c => { delete c.real; }],
  ['tanpa pertanyaan Rani', /pertanyaan Rani/, c => { delete c.endings.aman.ask; }],
];
test.each(breakIt)('menangkap: %s', (_name, pattern, damage) => {
  const c = structuredClone(scam);
  damage(c);
  expect(audit(c).errors.join('\n')).toMatch(pattern);
});
