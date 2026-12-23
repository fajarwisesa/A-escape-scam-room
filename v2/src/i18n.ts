import type { Trail, Txt } from './engine/schema.ts';
import type { Lang } from './store/save.ts';

const t = (id: string, en: string): Txt => ({ id, en });

export const rupiah = (n: number, lang: Lang): string => 'Rp' + n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US');

/** Jam di HP Dira. Bertambah semenit tiap kali pemain melakukan sesuatu. */
export const START = 19 * 60 + 42; // jam mulai kasus yang tidak menentukan jamnya sendiri
export function clock(turn: number, lang: Lang, start = START): string {
  const m = start + turn;
  return [Math.floor(m / 60) % 24, m % 60].map(n => String(n).padStart(2, '0')).join(lang === 'id' ? '.' : ':');
}

export const fill = (text: string, values: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (all, k: string) => String(values[k] ?? all));

/** "A, B, dan C" */
export const listing = (items: string[], lang: Lang): string => new Intl.ListFormat(lang, { type: 'conjunction' }).format(items);

export const ui = {
  // Beranda
  headline: t('Satu HP. Banyak pesan. Tidak semuanya jujur.', 'One phone. A lot of messages. Not all of them honest.'),
  intro: t('Kamu memegang HP Dira malam ini. Balas pesannya, cek yang mencurigakan, dan jaga uangnya.', 'You have Dira’s phone tonight. Reply to the messages, check anything odd, and keep the money safe.'),
  start: t('Mulai', 'Start'),
  resume: t('Lanjutkan', 'Continue'),
  again: t('Main lagi', 'Play again'),
  play: t('Main', 'Play'),
  choose: t('Pilih kasus', 'Choose a case'),
  allDone: t('Semua pesan sudah selesai. Kasus yang nilainya rendah masih bisa diulang.', 'You have finished every message. You can still replay the cases with low scores.'),
  next: t('Pesan berikutnya', 'Next message'),
  replay: t('Ulang satu kasus', 'Replay a case'),
  home: t('Beranda', 'Home'),
  report: t('Rapor', 'Progress'),
  team: t('Tim', 'Team'),
  about: t('Tentang', 'About'),
  settings: t('Setelan', 'Settings'),
  exit: t('Keluar', 'Leave'),
  noSave: t('Browser ini menolak menyimpan data. Kamu tetap bisa main, tapi progress hilang saat tab ditutup.', 'This browser refuses to save data. You can still play, but progress is lost when you close the tab.'),
  // HP
  phone: t('HP Dira', 'Dira’s phone'),
  messages: t('Pesan', 'Messages'),
  contacts: t('Kontak', 'Contacts'),
  apps: t('Aplikasi', 'Apps'),
  notes: t('Catatan', 'Notes'),
  back: t('Kembali', 'Back'),
  profile: t('Profil', 'Profile'),
  typing: t('mengetik…', 'typing…'),
  typingWho: t('{who} mengetik…', '{who} is typing…'),
  group: t('{who}, dan kamu', '{who} and you'),
  you: t('Kamu', 'You'),
  replies: t('Pilih balasan', 'Choose a reply'),
  chatWith: t('Percakapan dengan {who}', 'Conversation with {who}'),
  waiting: t('{who} menunggu balasanmu', '{who} is waiting for your reply'),
  open: t('Buka', 'Open'),
  dismiss: t('Tutup notifikasi', 'Dismiss notification'),
  unread: t('belum dibaca', 'unread'),
  strangers: t('Nomor ini tidak ada di kontakmu.', 'This number is not in your contacts.'),
  strangeAccount: t('Akun ini tidak ada di kontakmu.', 'This account is not in your contacts.'),
  strangeGroup: t('Tidak ada anggotanya yang ada di kontakmu.', 'Nobody in this group is in your contacts.'),
  leave: t('Keluar dan laporkan', 'Leave and report'),
  leaveShort: t('Keluar grup', 'Leave group'),
  leaveAsk: t('Keluar dari {who} dan laporkan? Percakapannya berhenti di sini.', 'Leave {who} and report it? The conversation ends here.'),
  yesLeave: t('Ya, keluar', 'Yes, leave'),
  inContacts: t('Ada di kontakmu.', 'In your contacts.'),
  smsOnly: t('Pesan otomatis. Tidak bisa dibalas.', 'Automated message. You cannot reply.'),
  callLine: t('Panggilan telepon', 'Phone call'),
  block: t('Blokir dan laporkan', 'Block and report'),
  blockShort: t('Blokir', 'Block'),
  blockAsk: t('Blokir {who}? Percakapannya berhenti di sini.', 'Block {who}? The conversation ends here.'),
  hangup: t('Tutup dan blokir', 'Hang up and block'),
  hangupAsk: t('Tutup telepon dan blokir {who}?', 'Hang up and block {who}?'),
  yesBlock: t('Ya, blokir', 'Yes, block'),
  cancel: t('Batal', 'Cancel'),
  // Email
  mail: t('Email', 'Email'),
  sender: t('Pengirim', 'Sender'),
  toMe: t('Kepada: Dira', 'To: Dira'),
  mailDelete: t('Hapus dan laporkan', 'Delete and report'),
  mailDeleteAsk: t('Hapus email dari {who} dan laporkan sebagai penipuan?', 'Delete this email from {who} and report it as a scam?'),
  yesDelete: t('Ya, hapus', 'Yes, delete'),
  // Tautan, file, dan halaman
  address: t('Alamat asli', 'Real address'),
  file: t('Isi file', 'About this file'),
  openLink: t('Buka', 'Open'),
  notYet: t('Jangan dulu', 'Not now'),
  autofill: t('Terisi otomatis dari HP Dira', 'Filled in from Dira’s phone'),
  hiddenText: t('tersembunyi', 'hidden'),
  pageWaits: t('Halaman tadi masih terbuka', 'That page is still open'),
  askWaits: t('Layar tadi masih menunggu', 'That screen is still waiting'),
  backThere: t('Kembali ke sana', 'Go back to it'),
  // Telepon
  incoming: t('Panggilan masuk', 'Incoming call'),
  onCall: t('Sedang menelepon', 'On a call'),
  onHold: t('{who} menunggu di telepon', '{who} is waiting on the line'),
  answer: t('Angkat', 'Answer'),
  backToCall: t('Kembali ke telepon', 'Back to the call'),
  timeLeft: t('"Waktunya tinggal {s}, ya."', '"You have {s} left."'),
  timeHang: t('{who} akan menutup telepon dalam {s}', '{who} will hang up in {s}'),
  timeChat: t('Dia menunggu {s} lagi', 'They will wait {s} more'),
  timeStart: t('{who} memberi waktu {n} detik.', '{who} gives you {n} seconds.'),
  timeSoon: t('Tinggal {n} detik.', '{n} seconds left.'),
  // App resmi
  balance: t('Saldo', 'Balance'),
  noNet: t('Tanpa internet', 'No internet'),
  appOffline: t('App ini butuh internet, dan internet HP-mu sedang mati.', 'This app needs the internet, and yours is off right now.'),
  officialSite: t('Alamat resmi kami: {site}', 'Our official address: {site}'),
  balanceMum: t('Tabungan Ibu', 'Mum’s savings'),
  balanceRona: t('Saldo Dompet Rona', 'Dompet Rona balance'),
  playerId: t('ID pemain', 'Player ID'),
  // Kontak
  call: t('Telepon', 'Call'),
  calling: t('Tersambung', 'Connected'),
  endCall: t('Tutup telepon', 'Hang up'),
  // Catatan
  notesEmpty: t('Yang kamu temukan saat mengecek sendiri akan tercatat di sini.', 'What you find by checking for yourself is written down here.'),
  fromBefore: t('Dari kasus sebelumnya', 'From earlier cases'),
  noted: t('Dicatat: {note}', 'Noted: {note}'),
  // Rani
  pick2: t('Pilih 2 alasan yang paling meyakinkan', 'Pick the 2 most convincing reasons'),
  picked: t('{n} dari 2 dipilih', '{n} of 2 picked'),
  send: t('Kirim', 'Send'),
  seeReport: t('Lihat rapor', 'See your report'),
  rani2: t('iya itu mah ketauan banget. aku simpen ya buat ngingetin mamaku', 'yeah that gives it away. saving this to warn my mom'),
  rani1: t('yang satu iya. satunya lagi, {real} juga bisa gitu ga sih?', 'one of those yes. the other, couldnt {real} do that too?'),
  rani0: t('hmm {real} juga bisa gitu deh kayaknya', 'hmm pretty sure {real} could do that too'),
  // Rapor kasus
  scoreOf: t('dari 100', 'out of 100'),
  best: t('Nilai terbaikmu {n}', 'Your best score is {n}'),
  capped: t('Nilai ulangan maksimal 80.', 'Replays score 80 at most.'),
  rowResult: t('Hasil', 'Outcome'),
  rowCheck: t('Cara mengecek', 'How you checked'),
  rowReasons: t('Alasan ke Rani', 'Reasons for Rani'),
  strongOf: t('{n} dari 2 kuat', '{n} of 2 strong'),
  slipped: t('Di sini kamu terpancing', 'This is where they got you'),
  accused: t('Di sini kamu keliru', 'This is where it went wrong'),
  tapped: t('Kamu menekan "{what}"', 'You tapped "{what}"'),
  rose: t('Bab {n} tuntas. Sekarang kamu {rank}.', 'Chapter {n} finished. You are now a {rank}.'),
  notYetRank: t('Bab {n} tuntas dengan rata-rata {avg}. Untuk jadi {rank} butuh {need}. Kasus yang nilainya rendah bisa diulang.', 'Chapter {n} finished with an average of {avg}. {rank} needs {need}. You can replay the cases with low scores.'),
  lastOne: t('Bab 3 tuntas. Tinggal satu pesan lagi.', 'Chapter 3 finished. One message left.'),
  haveTrails: t('Jejak yang kamu simpan: {list}. Semuanya berguna di pesan terakhir.', 'Trails you have kept: {list}. Every one of them helps in the last message.'),
  noTrails: t('Kamu belum menyimpan satu jejak pun. Pesan terakhir tetap bisa diselesaikan, hanya lebih sulit.', 'You have not kept a single trail. You can still finish the last message, but it will be harder.'),
  finaleRose: t('Semua pesan selesai. Sekarang kamu {rank}.', 'Every message is finished. You are now a {rank}.'),
  finaleShort: t('Semua pesan selesai dengan rata-rata {avg}. Untuk jadi {rank} butuh {need}. Kasus yang nilainya rendah bisa diulang.', 'Every message is finished, with an average of {avg}. {rank} needs {need}. You can replay the cases with low scores.'),
  finaleDone: t('Semua pesan selesai, dan kamu tetap {rank}.', 'Every message is finished, and you are still a {rank}.'),
  allCases: t('Lihat semua kasus', 'See all cases'),
  retryHere: t('Ulang dari sini', 'Replay from here'),
  notProof: t('Belum membuktikan apa-apa', 'Not proof of anything'),
  missed: t('Yang terlewat', 'What you missed'),
  lesson: t('Yang bisa kamu bawa', 'What to take with you'),
  // Rapor umum
  average: t('Rata-rata {n}', 'Average {n}'),
  nextRank: t('Berikutnya {rank}: tuntaskan {what}, rata-rata minimal {n}.', 'Next is {rank}: finish {what} with an average of at least {n}.'),
  chapter: t('Bab {n}', 'Chapter {n}'),
  everything: t('semua pesan', 'every message'),
  lost: t('Uang yang sempat hilang', 'Money lost along the way'),
  cases: t('Kasus', 'Cases'),
  openCases: t('Bisa langsung dimainkan', 'Ready to play'),
  openAll: t('Setelan "Buka semua kasus" sedang menyala.', '"Unlock all cases" is on in Settings.'),
  openOld: t('Terbuka karena kamu pernah menuntaskan bab sebelumnya di versi lama.', 'Unlocked because you finished the chapters before them in the old version.'),
  noCases: t('Belum ada kasus yang selesai.', 'No finished cases yet.'),
  moreLeft: t('{n} pesan belum dibuka.', '{n} messages still unopened.'),
  habits: t('Kebiasaan', 'Habits'),
  trails: t('Jejak', 'Trails'),
  trailsWhy: t('Penipunya berganti-ganti, tapi ada yang selalu sama. Ini berguna di pesan terakhir.', 'The scammers keep changing, but some things stay the same. These help in the last message.'),
  found: t('Ketemu', 'Found'),
  notFound: t('Belum ketemu', 'Not found yet'),
  foundIn: t('Ketemu di {list}.', 'Found in {list}.'),
  lookIn: t('Bisa dicari di {list}.', 'Look for it in {list}.'),
  // Setelan
  language: t('Bahasa', 'Language'),
  sound: t('Suara', 'Sound'),
  music: t('Musik di menu', 'Menu music'),
  speed: t('Kecepatan chat', 'Chat speed'),
  slow: t('Santai', 'Relaxed'),
  normal: t('Normal', 'Normal'),
  fast: t('Cepat', 'Fast'),
  contrast: t('Kontras tinggi', 'High contrast'),
  motion: t('Kurangi gerak', 'Reduce motion'),
  forClass: t('Untuk kelas', 'For the classroom'),
  all: t('Buka semua kasus', 'Unlock all cases'),
  allHint: t('Pilih kasusnya di halaman Rapor. Rank tetap butuh semua kasus di babnya.', 'Pick a case on the Progress page. Ranks still need every case in the chapter.'),
  countdown: t('Hitungan mundur', 'Countdown'),
  double: t('2x lebih lama', 'Twice as long'),
  off: t('Mati', 'Off'),
  erase: t('Hapus progress', 'Erase progress'),
  eraseAsk: t('Nilai, rank, dan kasus yang sedang berjalan akan hilang. Setelan tetap. Ini tidak bisa dibatalkan.', 'Your scores, rank and the case in progress will be gone. Settings stay. This cannot be undone.'),
  eraseYes: t('Ya, hapus', 'Yes, erase'),
  erased: t('Progress sudah dihapus.', 'Progress erased.'),
  done: t('Selesai', 'Done'),
} satisfies Record<string, Txt>;

export const RESULT = {
  aman: t('Aman', 'Safe'),
  nyaris: t('Nyaris', 'Close call'),
  salahTuduh: t('Salah tuduh', 'Wrongly accused'),
  rugi: t('Rugi', 'Damage done'),
};
export const CHECKED = [t('Tidak dicek', 'Not checked'), t('Cek sendiri', 'Your own look'), t('Lewat jalur resmi', 'Through an official channel')];
export const PLACE = {
  profil: t('ada di profil pengirim', 'on the sender’s profile'),
  pesan: t('ada di isi SMS lengkapnya', 'in the full SMS'),
  tautan: t('terlihat kalau tautan atau file-nya diketuk', 'shown when you tap the link or file'),
  pengirim: t('ada di alamat pengirim', 'in the sender’s address'),
  app: t('ada di app resminya', 'in the official app'),
  kontak: t('bisa ditanyakan lewat telepon', 'one phone call away'),
};
/** Hal yang selalu sama di balik penipu yang berbeda-beda. */
export const TRAIL: Record<Trail, { name: Txt; text: Txt }> = {
  skrip: { name: t('Skrip', 'Script'), text: t('Selalu disuruh jangan cerita ke siapa-siapa.', 'You are always told not to tell anyone.') },
  rekening: { name: t('Rekening', 'Account'), text: t('Uangnya selalu ke Yoga P.', 'The money always goes to Yoga P.') },
  situs: { name: t('Situs', 'Website'), text: t('Alamatnya selalu milik com-hadiah.site.', 'The address always belongs to com-hadiah.site.') },
  data: { name: t('Data', 'Details'), text: t('Data pribadimu sudah ada di tangan mereka.', 'They already have your personal details.') },
};
export const HABITS = {
  resmi: { name: t('Jalur Resmi', 'Official Channel'), how: t('Mengecek lewat jalur resmi di 5 kasus', 'Check through an official channel in 5 cases') },
  tenang: { name: t('Tenang', 'Calm'), how: t('3 kali tidak menuruti desakan saat ada hitungan mundur', 'Resist the pressure of a countdown 3 times') },
  adil: { name: t('Adil', 'Fair'), how: t('Semua pesan sah selesai tanpa salah tuduh', 'Finish every honest message without a wrong accusation') },
  sadar: { name: t('Cepat Sadar', 'Quick Recovery'), how: t('Sempat terpancing, lalu berhenti sebelum semuanya hilang', 'Fall for it, then stop before everything is gone') },
};
