export type Txt = { id: string; en: string };
export type Go = { node: string } | { end: string } | { when: string; then: Go; else: Go }; // when: catatan yang sudah dimiliki
export type Trail = 'rekening' | 'skrip' | 'situs' | 'data';

export type Logo = 'arunika' | 'kilau' | 'senja' | 'rona' | 'lirih';
export interface Person { name: Txt; handle: string; saved: boolean; logo?: Logo; group?: true }

export interface CaseDef {
  id: string;
  chapter: 1 | 2 | 3 | 4;           // 4 = kasus akhir
  size: 'dalam' | 'pendek' | 'selingan';
  truth: 'penipuan' | 'sah' | 'pemulihan' | 'campuran';
  after?: string;                   // baru muncul setelah kasus ini selesai, karena ceritanya menyambung ke sana
  real?: Txt;                       // pembanding di jawaban Rani, misalnya "bank beneran"
  title: Txt;                       // baru tampil setelah kasus selesai
  start: string;
  saldo: number;                    // saldo awal di tempat uang yang dipertaruhkan
  purse?: 'rona' | 'ibu';           // tempatnya. Kosong: Bank Arunika. 'ibu': tabungan Ibu, jadi tidak tampil di app mana pun
  clock?: number;                   // jam mulai di HP, dalam menit sejak tengah malam. Kosong: 19.42
  people: Record<string, Person>;
  notes: Record<string, Note>;
  probes: Probe[];
  nodes: Record<string, Node>;
  endings: Record<string, Ending>;
}
export interface Note {
  text: Txt;
  proves: boolean;                  // true: alasan kuat. false: benar, tapi tidak membuktikan apa-apa
  why?: Txt;                        // untuk pengecoh: kenapa ini bukan bukti. Tampil di rapor kalau dipilih
  trail?: Trail;                    // jejak untuk kasus akhir
}
export interface Msg {
  kind?: 'teks' | 'notif' | 'judul' | 'kolom' | 'file' | 'tautan' | 'email';
  from: string;
  in?: string;                      // grup tempat pesan ini ditulis. Kosong: percakapan dengan pengirimnya
  text: Txt;
  full?: Txt;                       // notif dan email: isi lengkapnya. file: ukurannya. kolom: isian yang sudah terisi
  button?: Txt;                     // email: tulisan di tombolnya. Alamatnya di `link` dan `url`
  link?: string;                    // id tautan atau file. Intipnya `probes` dengan where 'tautan', membukanya `choices` dengan at 'buka:<id>'
  url?: string;                     // alamat asli, hanya terlihat kalau diintip
  notes?: string[];                 // tanda yang dilihat pemain di pesan ini, dipakai saat Rani bertanya
}
export interface Node {
  channel: 'chat' | 'telepon' | 'web' | 'app';
  say: Msg[];
  choices: Choice[];
  block?: { go: Go; slip?: Txt; fx?: { saldo: number } }; // blokir, tutup, atau hapus emailnya. Wajib, kecuali pengirimnya kontak tersimpan
  pressure?: { sec: number; go: Go };
  nudge?: { afterSec: number; msg: Msg };
  rings?: true;                     // orang ini yang menelepon balik, padahal pemain masih di telepon lain
  offline?: true;                   // internet HP sedang mati: app resmi tidak bisa dibuka, telepon tetap bisa
}
export interface Choice {
  id: string;
  text: Txt;
  go: Go;
  at?: string;                      // muncul di app resmi, kontak, atau layar intip, bukan di percakapan. Contoh: bekukan kartu
  ask?: Txt;                        // pertanyaan konfirmasi untuk tombol di app resmi
  check?: 'sendiri' | 'resmi';      // pilihan ini sekaligus mengecek. Contoh: pinjam HP Rani, telepon bank
  notes?: string[];
  needs?: { note: string | string[] } | { trail: Trail }; // beberapa catatan: salah satu sudah cukup
  fx?: { saldo?: number; hapus?: true }; // hapus: email yang sedang dibahas ikut terhapus
  slip?: Txt;                       // diisi kalau pilihan ini keliru. Teksnya masuk rapor
}
export interface Probe {
  id: string;
  where: 'profil' | 'pesan' | 'tautan' | 'pengirim' | 'app' | 'kontak';
  target?: string;                  // app, kontak, atau pesan yang mana
  shows: Msg[];
  notes: string[];
  check?: 'sendiri' | 'resmi';      // resmi: lewat jalur yang tidak dikendalikan pengirimnya. Kosong: tidak memeriksa apa-apa, misalnya telepon yang tidak diangkat
  from?: string[];                  // kosong: tersedia sepanjang kasus
  locked?: true;                    // app resmi: baru layar masuknya, jadi saldo dan tombol biasanya tidak tampil
}
export interface Ending {
  result: 'aman' | 'nyaris' | 'salahTuduh' | 'rugi';
  points?: number;                  // nilai hasil khusus, kalau masih ada yang belum beres
  title: Txt;
  after: Msg[];                     // akibatnya, sebagai pesan atau notifikasi
  lesson: Txt;                      // maksimal 3 kalimat
  ask?: Txt;                        // pertanyaan Rani. Tidak ada di selingan
}
