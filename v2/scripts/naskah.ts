import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { cases } from '../src/cases/index.ts';
import { audit } from '../src/engine/audit.ts';
import { start, step } from '../src/engine/engine.ts';
import type { Action } from '../src/engine/engine.ts';
import type { CaseDef, Go, Msg, Probe } from '../src/engine/schema.ts';
import { missed, score } from '../src/engine/score.ts';
import { CHECKED, PLACE, RESULT, TRAIL, clock, fill, ui } from '../src/i18n.ts';
import { apps } from '../src/phone/apps.ts';
import { contacts } from '../src/phone/contacts.ts';
import { slipTitle } from '../src/phone/view.ts';
import { stories } from './cerita.ts';

// Membuat docs/naskah dari data kasus, supaya dokumen dan game tidak pernah berbeda. Jalankan: npm run naskah
const DIR = fileURLToPath(new URL('../../docs/naskah/', import.meta.url));
const e = (s: string) => s.replace(/\|/g, '\\|');
const place = (kind: string, target = '') => kind === 'app' ? `App ${apps.find(a => a.id === target)!.name}` : kind === 'kontak' ? `Telepon ${contacts.find(c => c.id === target)!.name.id}` : kind === 'buka' ? 'Layar intip' : { profil: 'Profil pengirim', pesan: 'SMS lengkap', tautan: 'Layar intip', pengirim: 'Alamat pengirim' }[kind]!;
const act = (x: string): Action => (x === '#' ? { t: 'block' } : x[0] === '?' ? { t: 'probe', id: x.slice(1) } : { t: 'choose', id: x });

function write(c: CaseDef): void {
  const story = stories[c.id], name = (m: Msg) => (m.kind === 'judul' ? '' : c.people[m.from].name.id) + (({ notif: ' (notif)', judul: 'Judul', file: ' (file)', tautan: ' (tautan)', kolom: ' (isian)', email: ' (email)' } as Record<string, string>)[m.kind ?? ''] ?? '');
  const goal = (g: Go): string => {
    if (!('when' in g)) return 'node' in g ? `\`${g.node}\`` : `**ending ${g.end}**`;
    const known = [c.notes[g.when].text.id], then = goal(g.then);
    let rest = g.else;
    while ('when' in rest && goal(rest.then) === then) { known.push(c.notes[rest.when].text.id); rest = rest.else; }
    return `${then} kalau sudah tahu ${known.map(x => `"${x}"`).join(' atau ')}, selain itu ${goal(rest)}`;
  };
  const br = (s: string) => e(s).replace(/\n/g, '<br>');
  const row = (m: Msg) => `| ${name(m)} | ${e(m.text.id)} | ${e(m.text.en)} |` + (m.full && (m.kind === 'notif' || m.kind === 'email') ? `\n| ... isi lengkapnya | ${br(m.full.id)} | ${br(m.full.en)} |` : '') + (m.button ? `\n| ... tombolnya | ${e(m.button.id)} | ${e(m.button.en)} |` : '');

  const nodes = Object.entries(c.nodes).map(([k, n]) => {
    const hint = [{ telepon: 'Lewat telepon, tampil sebagai teks.', web: `Halaman web tiruan.${n.say.some(m => m.kind === 'kolom') ? ' Isiannya sudah terisi, pemain tidak mengetik apa pun.' : ''}`, app: 'Dialog dari HP.' }[n.channel as string], n.offline && 'Internet HP sedang mati, jadi tidak ada app yang bisa dibuka.', n.pressure && `Hitungan mundur ${n.pressure.sec} detik. Kalau habis: ${goal(n.pressure.go)}.`, n.block && `Kalau ${n.say.concat(c.nodes[c.start].say).some(m => m.kind === 'email') ? 'emailnya dihapus' : 'diblokir'}: ${goal(n.block.go)}${n.block.slip ? ', **terpancing**' : ''}.`].filter(Boolean).join(' ');
    const at = n.choices.filter(x => x.at).map(x => `${x.text.id} / ${x.text.en} (${place(x.at!.split(':')[0], x.at!.split(':')[1])}): ${goal(x.go)}${x.slip ? ', **terpancing**' : ''}`).join('. ');
    return `### \`${k}\` ${story.heads[k]}\n\n${hint ? hint + '\n\n' : ''}| | Indonesia | English |\n|---|---|---|\n${n.say.map(row).join('\n')}\n${n.nudge ? `| Rani, kalau diam ${n.nudge.afterSec} detik | ${e(n.nudge.msg.text.id)} | ${e(n.nudge.msg.text.en)} |\n` : ''}\n| Balasan | English | Lanjut ke |\n|---|---|---|\n${n.choices.filter(x => !x.at).map(x => `| ${e(x.text.id)} | ${e(x.text.en)} | ${goal(x.go)}${x.slip ? ', **terpancing**' : ''}${x.needs && 'trail' in x.needs ? `. Muncul kalau punya jejak ${TRAIL[x.needs.trail].name.id.toLowerCase()} dari kasus lain` : ''}${x.needs && 'note' in x.needs ? `. Muncul kalau sudah tahu "${[x.needs.note].flat().map(k => c.notes[k].text.id).join('" atau "')}"` : ''} |`).join('\n')}\n${at ? `\nDi luar percakapan: ${at}.\n` : ''}`;
  }).join('\n');

  const shows = (p: Probe): Msg[] => p.shows.length ? p.shows : Object.values(c.nodes).flatMap(n => n.say).filter(m => m.from === p.target && m.full).slice(0, 1).map(m => ({ ...m, text: m.full! }));
  const probes = c.probes.map(p => `**${place(p.where, p.target)}** (${p.check === 'resmi' ? 'jalur resmi' : p.check ? 'cek sendiri' : 'tidak dihitung mengecek'}${p.from && p.from.length < 5 ? `, selama ${p.from.map(n => `\`${n}\``).join(', ')}` : ''})\n\n| Indonesia | English |\n|---|---|\n${shows(p).map(m => `| ${e(m.text.id)} | ${e(m.text.en)} |`).join('\n')}`).join('\n\n');
  const source = (id: string) => { const n = Object.entries(c.nodes).find(([, y]) => y.say.some(m => m.notes?.includes(id))), p = c.probes.find(y => y.notes.includes(id)); return n ? `Percakapan, \`${n[0]}\`` : place(p!.where, p!.target); };
  const strong = Object.entries(c.notes).filter(([, n]) => n.proves).map(([k, n]) => `| ${e(n.text.id)}${n.trail ? ` **(jejak: ${n.trail})**` : ''} | ${e(n.text.en)} | ${source(k)} |`).join('\n');
  const weak = Object.values(c.notes).filter(n => !n.proves).map(n => `| ${e(n.text.id)}${n.trail ? ` **(jejak: ${n.trail})**` : ''} | ${e(n.text.en)} | ${e(n.why!.id)} | ${e(n.why!.en)} |`).join('\n');
  const range = audit(c).endings;
  const ends = Object.entries(c.endings).map(([k, x]) => `### \`${k}\` ${x.title.id} / ${x.title.en}\n\nHasil: **${RESULT[x.result].id.toLowerCase()}**. Rentang nilai: ${range[k].min}–${range[k].max}.\n\n| | Indonesia | English |\n|---|---|---|\n${x.after.map(row).join('\n')}\n${x.ask ? `| Rani | ${e(x.ask.id)} | ${e(x.ask.en)} |\n` : ''}| Pelajaran | ${e(x.lesson.id)} | ${e(x.lesson.en)} |`).join('\n\n');
  const slips = Object.entries(c.nodes).flatMap(([k, n]) => [...n.choices.map(x => x.slip), n.block?.slip].filter(x => x !== undefined).map(x => `| \`${k}\` | ${e(x.id)} | ${e(x.en)} |`)).filter((x, i, all) => all.indexOf(x) === i).join('\n');

  // Contoh main dan rapornya dijalankan lewat engine, jadi angkanya angka sungguhan.
  let s = start(c, story.trails), seen = 0;
  const T: string[] = [], tell = () => { for (const m of s.log.slice(seen)) T.push(m.who === 'aku' ? `   Dira: ${m.text.id}` : `${c.people[m.who].name.id}${m.channel === 'email' ? ' (email)' : ''}: ${m.text.id}`, ...(m.channel === 'email' ? [...m.full!.id.split('\n'), `[ ${m.button!.id} ]`].map(x => `   | ${x}`) : [])); seen = s.log.length; };
  tell();
  for (const x of story.play.split(' ')) {
    const p = c.probes.find(y => `?${y.id}` === x), ch = c.nodes[s.node].choices.find(y => y.id === x), page = c.nodes[s.node].channel;
    if (p) T.push(`   [ ${place(p.where, p.target)} ]`, ...shows(p).map(m => `   ${m.text.id}`));
    else if (ch!.at) T.push(`   [ ${place(ch!.at.split(':')[0], ch!.at.split(':')[1])}: ${ch!.text.id} ]`);
    else if (page === 'web' || page === 'app') T.push(`   [ ${ch!.text.id} ]`);
    s = step(c, s, act(x))!;
    if (ch && !ch.at && (page === 'web' || page === 'app')) seen += 1; // tombol di halaman, bukan kalimat yang dikirim
    tell();
  }
  const end = c.endings[s.end!];
  end.after.forEach(m => T.push(`${c.people[m.from].name.id}: ${m.text.id}`));
  if (end.ask) { T.push(`Rani: ${end.ask.id}`); s = step(c, s, { t: 'reasons', ids: story.picks })!; }
  const r = score(c, s), line = (k: string, v: string, n: number) => `${`${k}: ${v}`.padEnd(48)} ${n}`;
  const bad = (s.reasons ?? []).filter(id => !c.notes[id].proves), gaps = missed(c, s);
  const report = [`${c.title.id.toUpperCase().padEnd(48)} ${r.total}`, end.title.id, '',
    line(ui.rowResult.id, RESULT[end.result].id, r.result), line(ui.rowCheck.id, CHECKED[s.check].id, r.check), ...(end.ask ? [line(ui.rowReasons.id, fill(ui.strongOf.id, { n: 2 - bad.length }), r.reasons)] : []),
    '', ui.lesson.id.toUpperCase(), end.lesson.id,
    ...(s.slips.length ? ['', slipTitle(c).id.toUpperCase(), ...s.slips.flatMap(x => [x.tap ? fill(ui.tapped.id, { what: x.said!.id }) : `"${x.said!.id}"`, x.why.id, `[ ${ui.retryHere.id} ]`])] : []),
    ...(bad.length ? ['', ui.notProof.id.toUpperCase(), ...bad.flatMap(id => [c.notes[id].text.id, c.notes[id].why!.id])] : []),
    ...(gaps.length ? ['', ui.missed.id.toUpperCase(), ...gaps.map(g => `${c.notes[g.note].text.id} (${PLACE[g.where].id})`)] : [])].join('\n');
  const rani = ([ui.rani2, ui.rani1, ui.rani0] as const).map((x, i) => `| ${2 - i} | ${e(fill(x.id, { real: c.real?.id ?? '' }))} | ${e(fill(x.en, { real: c.real?.en ?? '' }))} |`).join('\n');

  const md = `# Naskah: ${c.title.id} (${story.en})

Tanggal: ${story.date ?? '22 Desember 2026'}. Status: ${story.status}. Bab ${c.chapter}, ${{ dalam: 'kasus dalam', pendek: 'kasus pendek', selingan: 'selingan' }[c.size]}. Jam di HP saat mulai: ${clock(0, 'id', c.clock)}. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/${c.id}.ts) dengan \`npm run naskah\`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

${story.intro}

**${c.size === 'selingan' ? 'Kenapa ada selingan ini' : c.truth === 'sah' ? 'Kenapa ada kasus ini' : c.truth === 'campuran' ? 'Kenapa pemain bisa keliru' : 'Kenapa pemain bisa tergoda'}:** ${story.tempt}

${story.style}

## Contoh satu kali main

${story.about}, ditulis utuh supaya terasa alurnya:

\`\`\`
${T.join('\n')}
\`\`\`

**Rapor untuk jalur ini:**

\`\`\`
${report}
\`\`\`

## Peta cabang

\`\`\`
${story.map}
\`\`\`

## Naskah per titik

Urutan balasan diacak tiap kali main. Tulisan "terpancing" hanya untuk kita, tidak tampil di game.

${nodes}
## Yang bisa diselidiki

${probes}

## Bukti

**Alasan kuat**

| Indonesia | English | Ketemu di |
|---|---|---|
${strong}

${weak ? `**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
${weak}
` : ''}
## Ending

${ends}

${c.size === 'selingan' ? 'Selingan tidak memakai pertanyaan Rani.' : `## Balasan Rani setelah pemain memilih 2 alasan

| Alasan kuat | Indonesia | English |
|---|---|---|
${rani}`}

## Kalimat "${slipTitle(c).id}"

| Titik | Indonesia | English |
|---|---|---|
${slips}
`;
  writeFileSync(`${DIR}${story.file}.md`, md.replace(/\n{3,}/g, '\n\n'));
  const words = (x: string) => x.split(/\s+/).filter(Boolean).length;
  let id = 0, en = 0;
  const walk = (o: unknown): void => {
    if (!o || typeof o !== 'object') return;
    if ('id' in o && 'en' in o) { id += words(String(o.id)); en += words(String(o.en)); } else Object.values(o).forEach(walk);
  };
  walk(c);
  console.log(`${story.file}: ${id} kata ID, ${en} kata EN, ${Object.keys(c.endings).length} ending, contoh main ${words(T.join(' '))} kata`);
}
cases.forEach(write);
