export type Txt = { id: string; en: string };
export type Go = { node: string } | { end: string } | { when: string; then: Go; else: Go }; // when: catatan yang sudah dimiliki
export type Trail = 'rekening' | 'skrip' | 'situs' | 'data';

export interface CaseDef {
  id: string;
  chapter: 1 | 2 | 3 | 4;           // 4 = kasus akhir
  size: 'dalam' | 'pendek' | 'selingan';
  truth: 'penipuan' | 'sah' | 'pemulihan' | 'campuran';
  title: Txt;                       // baru tampil setelah kasus selesai
  start: string;
  saldo: number;                    // saldo awal di Bank Arunika
  people: Record<string, { name: Txt; handle: string; saved: boolean; logo?: 'arunika' }>;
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
  kind?: 'teks' | 'notif' | 'judul' | 'kolom' | 'file' | 'tautan';
  from: string;
  text: Txt;
  full?: Txt;                       // untuk notif: isi lengkapnya, terlihat kalau pesannya dibuka
  url?: string;                     // alamat asli, hanya terlihat kalau diintip
  notes?: string[];                 // tanda yang dilihat pemain di pesan ini, dipakai saat Rani bertanya
}
export interface Node {
  channel: 'chat' | 'telepon' | 'email' | 'web' | 'app';
  say: Msg[];
  choices: Choice[];
  block?: { go: Go; slip?: Txt };   // blokir, tutup, atau hapus. Wajib, kecuali pengirimnya kontak tersimpan
  pressure?: { sec: number; go: Go };
  nudge?: { afterSec: number; msg: Msg };
}
export interface Choice {
  id: string;
  text: Txt;
  go: Go;
  at?: string;                      // muncul di app resmi atau kontak, bukan di percakapan. Contoh: bekukan kartu
  check?: 'sendiri' | 'resmi';      // pilihan ini sekaligus mengecek. Contoh: pinjam HP Rani, telepon bank
  notes?: string[];
  needs?: { note: string } | { trail: Trail };
  fx?: { saldo?: number; akun?: 'diambil' | 'aman' };
  slip?: Txt;                       // diisi kalau pilihan ini keliru. Teksnya masuk rapor
}
export interface Probe {
  id: string;
  where: 'profil' | 'pesan' | 'tautan' | 'pengirim' | 'app' | 'kontak';
  target?: string;                  // app, kontak, atau pesan yang mana
  shows: Msg[];
  notes: string[];
  check: 'sendiri' | 'resmi';       // resmi: lewat jalur yang tidak dikendalikan pengirimnya
  from?: string[];                  // kosong: tersedia sepanjang kasus
}
export interface Ending {
  result: 'aman' | 'nyaris' | 'salahTuduh' | 'rugi';
  points?: number;                  // nilai hasil khusus, kalau masih ada yang belum beres
  title: Txt;
  after: Msg[];                     // akibatnya, sebagai pesan atau notifikasi
  lesson: Txt;                      // maksimal 3 kalimat
  ask?: Txt;                        // pertanyaan Rani. Tidak ada di selingan
}
