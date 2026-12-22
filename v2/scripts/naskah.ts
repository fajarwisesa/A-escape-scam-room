import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { otp as c } from '../src/cases/otp.ts';
import { audit } from '../src/engine/audit.ts';
import type { Go, Msg } from '../src/engine/schema.ts';

// Membuat docs/naskah dari data kasus, supaya dokumen dan game tidak pernah berbeda. Jalankan: npm run naskah
const D = fileURLToPath(new URL('../../docs/naskah/', import.meta.url)), e = (s: string) => s.replace(/\|/g, '\\|');
const who: Record<string, string> = { rani: 'Rani', cs: 'CS', sms: 'SMS bank', bank: 'Bank' };
const goal = (g: Go): string => 'when' in g ? `sudah telepon bank: ${goal(g.then)}, belum: ${goal(g.else)}` : 'node' in g ? `\`${g.node}\`` : `**ending ${g.end}**`;
const row = (m: Msg) => `| ${who[m.from]}${m.kind === 'notif' ? ' (notif)' : m.kind === 'judul' ? ' (keterangan waktu)' : ''} | ${e(m.text.id)} | ${e(m.text.en)} |`;
const head: Record<string, string> = { rani: 'Chat santai dengan Rani', masuk: 'CS Bank Arunika masuk', yakin: '"Ini siapa?"', elak: 'Diminta bukti', cegah: 'Dilarang buka app', batal: 'Minta "kode pembatalan"', telepon: 'Dia menelepon', galak: 'Mulai galak', bujuk: 'Mendadak baik', mundur: 'Pura-pura pergi', kasih1: 'Kode pertama sudah diberikan', kasih2: 'Alasan berikutnya' };
const nodes = Object.entries(c.nodes).map(([k, n]) => {
  const hint = [n.channel === 'telepon' ? 'Lewat telepon, tampil sebagai teks.' : '', n.pressure ? `Hitungan mundur ${n.pressure.sec} detik. Kalau habis: ${goal(n.pressure.go)}.` : '', n.block ? `Kalau diblokir, ${goal(n.block.go)}.` : ''].filter(Boolean).join(' ');
  const at = n.choices.filter(x => x.at).map(x => `${x.text.id} / ${x.text.en} (${x.at!.startsWith('app') ? 'app bank' : 'Kontak'}): ${goal(x.go)}`).join('. ');
  return `### \`${k}\` ${head[k]}\n\n${hint ? hint + '\n\n' : ''}| | Indonesia | English |\n|---|---|---|\n${n.say.map(row).join('\n')}\n${n.nudge ? `| Rani, kalau diam ${n.nudge.afterSec} detik | ${e(n.nudge.msg.text.id)} | ${e(n.nudge.msg.text.en)} |\n` : ''}\n| Balasan | English | Lanjut ke |\n|---|---|---|\n${n.choices.filter(x => !x.at).map(x => `| ${e(x.text.id)} | ${e(x.text.en)} | ${goal(x.go)}${x.slip ? ', **terpancing**' : ''}${x.needs ? '. Muncul kalau sudah telepon bank' : ''} |`).join('\n')}\n${at ? `\nDi luar percakapan: ${at}.\n` : ''}`;
}).join('\n');
const slips = Object.entries(c.nodes).flatMap(([k, n]) => n.choices.filter(x => x.slip).map(x => `| \`${k}\` | ${e(x.slip!.id)} | ${e(x.slip!.en)} |`)).join('\n');
const src = (id: string) => { const p = c.probes.find(p => p.notes.includes(id)), n = Object.entries(c.nodes).find(([, n]) => n.say.some(m => m.notes?.includes(id))); return n ? `Percakapan, \`${n[0]}\`` : ({ profil: 'Profil pengirim', pesan: 'Buka SMS lengkap', app: 'App bank', kontak: 'Telepon bank' } as any)[p!.where]; };
const notes = (v: boolean) => Object.entries(c.notes).filter(([, n]) => n.proves === v).map(([k, n]) => v ? `| ${e(n.text.id)}${n.trail ? ' **(jejak: ' + n.trail + ')**' : ''} | ${e(n.text.en)} | ${src(k)} |` : `| ${e(n.text.id)} | ${e(n.text.en)} | ${e(n.why!.id)} | ${e(n.why!.en)} |`).join('\n');
const pr: Record<string, string> = { profil: 'Profil pengirim', sms: 'SMS lengkap', app: 'App Bank Arunika', telbank: 'Telepon Bank Arunika', telrani: 'Telepon Rani', telrani2: 'Telepon Rani, setelah kode pertama diberikan', app2: 'App bank, setelah kode pertama diberikan' };
const probes = c.probes.map(p => `**${pr[p.id]}** (${p.check === 'resmi' ? 'jalur resmi' : 'cek sendiri'})\n\n| Indonesia | English |\n|---|---|\n${(p.shows.length ? p.shows : c.nodes.masuk.say.filter(m => m.full).map(m => ({ ...m, text: m.full! }))).map(m => `| ${e(m.text.id)} | ${e(m.text.en)} |`).join('\n')}`).join('\n\n');
const nilai = Object.fromEntries(Object.entries(audit(c).endings).map(([k, r]) => [k, `${r.min}–${r.max}`]));
const ends = Object.entries(c.endings).map(([k, x]) => `### \`${k}\` ${x.title.id} / ${x.title.en}\n\nHasil: **${x.result === 'aman' ? 'aman' : x.result}**. Rentang nilai: ${nilai[k]}.\n\n| | Indonesia | English |\n|---|---|---|\n${x.after.map(row).join('\n')}\n| Rani | ${e(x.ask!.id)} | ${e(x.ask!.en)} |\n| Pelajaran | ${e(x.lesson.id)} | ${e(x.lesson.en)} |`).join('\n\n');
// Contoh main, diambil dari data
const T: string[] = []; const play = (k: string, pick: string) => { const n = c.nodes[k]; n.say.forEach(m => T.push(`${who[m.from]}: ${m.text.id}`)); const x = n.choices.find(x => x.id === pick)!; T.push(x.at ? `   [ buka app bank, ${x.text.id.toLowerCase()} ]` : `   Dira: ${x.text.id}`); };
play('rani', 'jadi'); play('masuk', 'bukan'); play('batal', 'kasih'); play('kasih1', 'kok'); play('kasih2', 'beku'); c.endings.nyaris.after.forEach(m => T.push(`${who[m.from]}: ${m.text.id}`)); T.push(`Rani: ${c.endings.nyaris.ask!.id}`);
const md = `# Naskah: Panggilan OTP (The OTP Call)

Tanggal: 22 Desember 2026. Status: **disetujui Fajar, 22 Desember 2026**, dan sudah dipakai di game. Bab 1, kasus dalam. Desainnya di [GAME_DESIGN.md](../GAME_DESIGN.md).

Dokumen ini dibuat otomatis dari [data kasus di game](../../v2/src/cases/otp.ts) dengan \`npm run naskah\`, jadi isinya selalu sama. Jangan diedit langsung.

## Ceritanya

Dira sedang janjian nonton dengan Rani. Tiba-tiba masuk SMS kode OTP yang **asli** dari Bank Arunika, untuk belanja yang tidak pernah ia lakukan. Beberapa detik kemudian, "Hendra dari Bank Arunika" menawarkan bantuan membatalkannya. Ia cuma butuh "kode pembatalan" dari SMS itu.

**Kenapa pemain bisa tergoda:** SMS-nya asli, belanjanya memang bukan punya Dira, dan Hendra datang sebagai penolong. Peringatan "JANGAN BERIKAN" ada di SMS yang sama, tapi terpotong di notifikasi. Pemain harus membukanya sendiri.

**Gaya Hendra:** formal, selalu "Bapak/Ibu". Saat ditolak ia menelepon, marah, mendadak baik, lalu pura-pura pergi.

## Contoh satu kali main

Jalur "hampir ketipu", ditulis utuh supaya terasa alurnya:

\`\`\`
${T.join('\n')}
\`\`\`

**Rapor untuk jalur ini:**

\`\`\`
PANGGILAN OTP                                    65
${c.endings.nyaris.title.id}

Hasil: nyaris                                    25
Cara cek: app bank                               30
Alasan ke Rani: 1 dari 2 kuat                    10

DI SINI KAMU TERPANCING
"582914 Pak. Tolong cepat dibatalin ya"
${c.nodes.batal.choices[0].slip!.id}
[ Ulang dari sini ]

BUKAN BUKTI
"${c.notes.nama.text.id}"
${c.notes.nama.why!.id}

TERLEWAT
${c.notes.smslarang.text.id} (SMS lengkap)
${c.notes.pending.text.id} (App bank)

${c.endings.nyaris.lesson.id}
\`\`\`

"Terlewat" menampilkan maksimal 2 hal yang bisa ditemukan dengan menyelidiki, sesuai urutan di tabel bukti.

## Peta cabang

\`\`\`
rani -> masuk --+-- "Bukan saya!" ----------> batal
                +-- "Ini siapa?" --> yakin --> batal / elak
                +-- "Cek app dulu" -> cegah --> batal / telepon

elak  -> batal / telepon
batal -> telepon (kalau bertanya)

telepon -> galak -> bujuk -> mundur -> ending lapor
   +-- waktu habis --^

Memberi kode, dari titik mana pun setelah batal:
   kasih1 -> kasih2 -> ending rugi / nyaris

Kapan saja: blokir, bekukan kartu, telepon bank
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
${notes(true)}

**Pengecoh** (benar, tapi tidak membuktikan apa-apa)

| Indonesia | English | Penjelasan di rapor | Explanation |
|---|---|---|---|
${notes(false)}

## Ending

${ends}

## Balasan Rani setelah pemain memilih 2 alasan

Dipakai di semua kasus.

| Alasan kuat | Indonesia | English |
|---|---|---|
| 2 | iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku | yeah that gives it away. saving this to warn my mom |
| 1 | yang satu iya. satunya lagi, bank beneran juga bisa gitu ga sih? | one of those yes. the other, couldnt a real bank do that too? |
| 0 | hmm bank beneran juga bisa gitu deh kayaknya | hmm pretty sure a real bank could do that too |

## Kalimat "Di sini kamu terpancing"

| Titik | Indonesia | English |
|---|---|---|
${slips}
`;
writeFileSync(D + 'otp-call.md', md.replace(/\n{3,}/g, '\n\n'));
const words = (s: string) => s.split(/\s+/).filter(Boolean).length; let ID = 0, EN = 0; const walk = (o: any) => { if (!o || typeof o !== 'object') return; if (typeof o.id === 'string' && typeof o.en === 'string') { ID += words(o.id); EN += words(o.en); return; } Object.values(o).forEach(walk); }; walk(c);
console.log('kata ID', ID, 'EN', EN, '| kata di contoh main', words(T.join(' ')));
