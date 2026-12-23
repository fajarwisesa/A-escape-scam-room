import type { CaseDef, Choice, Go, Msg, Txt } from '../engine/schema.ts';
const t = (id: string, en: string): Txt => ({ id, en });
const m = (from: string, id: string, en: string, notes?: string[]): Msg => ({ from, text: t(id, en), ...(notes ? { notes } : {}) });
const salah = { go: { end: 'salah' }, slip: t('Nomornya asing dan dia minta uang ke nama orang, jadi kamu langsung menuduh. Rani bisa menjawabnya dalam semenit.', 'The number was unknown and they wanted money sent to a person, so you accused them right away. Rani could have settled it in a minute.') } as const;
/** Membayar setelah bertanya ke orang yang juga ada di sana, atau membayar karena ceritanya terdengar benar. */
const lunas: Go = { when: 'rani', then: { end: 'lunas' }, else: { when: 'bimo', then: { end: 'lunas' }, else: { end: 'asal' } } };
const bayar = (id: string, en: string): Choice => ({ id: 'bayar', text: t(id, en), go: lunas, fx: { saldo: -85000 } });

/** Selingan: orang asing yang benar-benar menagih utang. Cirinya sama dengan Mita, kecuali satu: ia tidak keberatan dicek. */
export const patungan: CaseDef = {
  id: 'patungan', saldo: 620000, purse: 'rona', chapter: 2, size: 'selingan', truth: 'sah', after: 'beku', title: t('Tagihan Patungan', 'Splitting the Bill'), start: 'tagih',
  people: {
    laras: { name: t('+62 813-555-10', '+62 813-555-10'), handle: '', saved: false },
    rani: { name: t('Rani', 'Rani'), handle: '', saved: true },
    bimo: { name: t('Bimo', 'Bimo'), handle: '', saved: true },
  },
  notes: {
    rani: { proves: true, text: t('Kata Rani, Laras memang yang bayarin semua kemarin', 'Rani says Laras really did pay for everyone') },
    bimo: { proves: true, text: t('Bimo juga ingat Laras, yang numpahin popcorn', 'Bimo remembers Laras too, the one who spilled the popcorn') },
    struk: { proves: true, text: t('Struknya pas: Rp340.000 dibagi empat orang', 'The receipt adds up: Rp340,000 split four ways') },
    suruhcek: { proves: true, text: t('Dia sendiri yang nyuruh aku tanya Rani', 'They were the one who told me to ask Rani') },
    lama: { proves: true, text: t('Akunnya sudah dipakai 4 tahun', 'The account is 4 years old') },
  },
  probes: [
    { id: 'telrani', where: 'kontak', target: 'rani', check: 'resmi', notes: ['rani'], shows: [
      m('rani', 'iyaa itu laras, temen kuliahku. kartuku error di bioskop, jadi dia yg bayarin kita berempat', 'yess thats laras, from my class. my card failed at the cinema so she paid for all four of us'),
      m('rani', 'nomormu aku yg kasih, sori lupa bilang hehe', 'i gave her your number, sorry i forgot to tell you haha')] },
    { id: 'telbimo', where: 'kontak', target: 'bimo', check: 'resmi', notes: ['bimo'], shows: [
      m('bimo', 'laras? yg numpahin popcorn ke gue? iya, dia yg bayar', 'laras? the one who dumped popcorn on me? yeah she paid'),
      m('bimo', 'gue juga udah ditagih, 85rb', 'she asked me for 85k as well')] },
    { id: 'struk', where: 'tautan', target: 'struk', check: 'sendiri', notes: ['struk'], shows: [
      m('laras', 'Jenis: foto (JPG)', 'Type: photo (JPG)'),
      m('laras', 'Kalau dibuka: tampil di galeri', 'If opened: shows in your gallery'),
      m('laras', 'Isinya struk hari Sabtu: 4 tiket Rp200.000, makan Rp140.000.', 'It shows a receipt from Saturday: 4 tickets Rp200,000, food Rp140,000.')] },
    { id: 'profil', where: 'profil', check: 'sendiri', notes: ['lama'], shows: [
      m('laras', 'Akun dibuat 4 tahun lalu. Tidak ada di kontakmu.', 'Account created 4 years ago. Not in your contacts.')] },
  ],
  nodes: {
    tagih: { channel: 'chat', block: salah, say: [
        m('laras', 'haii dira, ini laras yg sabtu nonton bareng. dapet nomormu dari rani', 'hii dira, its laras from the movie on saturday. got your number from rani'),
        m('laras', 'bagianmu 85rb ya, tiket 50 makan 35. ke dompet rona 0813-555-10 a.n. Laras A. makasihh', 'your share is 85k, 50 for the ticket and 35 for food. dompet rona 0813-555-10, Laras A. thank youu')],
      choices: [
        bayar('Oke, 85 ribunya aku kirim sekarang', 'Okay, sending you the 85k now'),
        { id: 'siapa', text: t('Laras yang mana, ya? Aku agak lupa', 'Which Laras? I do not quite recall'), go: { node: 'jelas' } },
        { id: 'tuduh', text: t('Nggak kenal. Kamu penipu, kan?', 'I do not know you. Scammer, right?'), ...salah }] },
    jelas: { channel: 'chat', block: salah, say: [
        m('laras', 'yg duduk di sebelahmu, yg numpahin popcorn wkwk', 'i sat next to you, the one who spilled the popcorn lol'),
        { kind: 'file', link: 'struk', from: 'laras', text: t('struk_sabtu.jpg', 'saturday_receipt.jpg'), full: t('310 KB', '310 KB') },
        m('laras', 'tanya rani dulu aja gapapa. ga buru2 kok, minggu depan juga boleh', 'feel free to ask rani first. no rush, next week is fine too', ['suruhcek'])],
      choices: [
        bayar('Oh iya! Nih, 85 ribunya aku kirim', 'Oh right! Here, sending the 85k'),
        { id: 'tuduh', text: t('Ceritanya rapi. Tetap aku laporin', 'Nice story. I am still reporting you'), ...salah }] },
  },
  endings: {
    lunas: { result: 'aman', title: t('Lunas, nggak ada yang nombok', 'All settled, nobody left short'),
      after: [m('laras', 'udah masuk, makasih yaa', 'got it, thank youu'), m('rani', 'sori lupa bilang laras bakal chat kamu wkwk', 'sorry i forgot to say laras would text you lol')],
      lesson: t('Orang asing yang menagih uang tidak selalu penipu. Kamu memastikannya ke teman yang ada di sana, jadi jawabannya tidak bergantung pada Laras. Cara itu sama persis dengan yang kamu pakai untuk pesan palsu.', 'A stranger asking for money is not always a scammer. You checked with a friend who was there, so the answer did not depend on Laras. It is exactly how you would check a fake message.') },
    asal: { result: 'aman', points: 25, title: t('Untung kali ini Laras jujur', 'Lucky for you, Laras was honest'),
      after: [m('laras', 'udah masuk, makasih yaa', 'got it, thank youu'), m('rani', 'kamu langsung bayar?? kirain bakal nanya aku dulu', 'you paid right away?? i thought youd ask me first')],
      lesson: t('Uangnya sampai ke orang yang benar, tapi kamu baru tahu setelah terkirim. Cerita dan struk itu datang dari Laras sendiri, jadi belum bisa dipakai sebagai bukti. Satu telepon ke Rani sudah cukup untuk memastikannya lebih dulu.', 'The money reached the right person, but you only found out after sending it. The story and the receipt both came from Laras, so they could not prove anything yet. One call to Rani would have settled it beforehand.') },
    salah: { result: 'salahTuduh', title: t('Laras yang nombok', 'Laras was left paying for it'),
      after: [m('rani', 'dirr kok laras diblokir? dia yg nalangin kita semua', 'dira why did you block laras? she covered all of us'), m('rani', 'bagianmu aku bayarin dulu deh. ga enak sama dia', 'ill pay your share for now. i feel bad for her')],
      lesson: t('Curiga pada nomor asing yang minta uang itu wajar. Langkah berikutnya bertanya ke Rani, dan itu belum kamu lakukan. Selama ragu, uangnya boleh ditahan dulu tanpa menuduh siapa pun.', 'It is fair to be wary when an unknown number asks for money. The next step was to ask Rani, and you skipped it. While you are unsure, you can hold on to the money without accusing anyone.') },
  },
};
