// Disalin apa adanya dari script.js versi 1 (data tim, urutan, dan gambar avatar). Jangan diubah tanpa persetujuan tim.
// tests/team.test.ts memastikan isinya tetap sama dengan versi 1.
export const TEAM = [
  { id: 'leads', name: { en: 'Project Leads', id: 'Pimpinan Proyek' }, members: [
    { name: 'Fajar Ilham Surya Wisesa', g: 'm', av: { hair: 'crew' }, role: { en: 'Project Manager', id: 'Manajer Proyek' }, ig: 'wise_esaa' },
    { name: 'Azizah Putri Susanto', g: 'f', av: { hair: 'hijab' }, role: { en: 'Vice Project Manager', id: 'Wakil Manajer Proyek' }, ig: 'azizahsusant' },
    { name: 'Keefi Almer Firdaus', g: 'm', av: { hair: 'crop' }, role: { en: 'Secretary', id: 'Sekretaris' }, ig: 'kklmfir' },
    { name: 'Risma Kartika', g: 'f', av: { hair: 'long' }, role: { en: 'Treasurer', id: 'Bendahara' }, ig: 'rismakartika04' }
  ] },
  { id: 'dev', name: { en: 'Developer', id: 'Pengembang' }, members: [
    { name: 'Fuaduzzaki', g: 'm', av: { hair: 'comma', glasses: 1 }, ig: 'fuaduzzaki_' },
    { name: 'M. Fattah F. Rohman P.', g: 'm', av: { hair: 'part', glasses: 1 }, ig: 'fadli_fattah' },
    { name: 'Muhammad Rafi Oktafian', g: 'm', av: { hair: 'boy' }, ig: 'm.rav109' },
    { name: 'Rafi Firli Brilian', g: 'm', av: { hair: 'crop', glasses: 1 }, ig: 'closviss' },
    { name: 'Zahran Kamil Muzaki', g: 'm', av: { hair: 'part' }, ig: 'zarankamil' }
  ] },
  { id: 'event', name: { en: 'Event Organizer', id: 'Penyelenggara Acara' }, members: [
    { name: 'Aliful Dafa Imtiyaz', g: 'm', av: { hair: 'curtain' }, ig: 'd.imtiyazz' },
    { name: 'Bona Rudra Hutomo', g: 'm', av: { hair: 'buzz' }, ig: 'bnhtomo' }
  ] },
  { id: 'docs', name: { en: 'Documentation & Design', id: 'Dokumentasi & Desain' }, members: [
    { name: 'Alycia Herman', g: 'f', av: { hair: 'long', v: 2 }, ig: 'ciahrmn_' },
    { name: 'Kyooshi Kirei Santoso', g: 'f', av: { hair: 'hijab', glasses: 1 }, ig: 'kyooshikirei' }
  ] },
  { id: 'logistic', name: { en: 'Logistic', id: 'Logistik' }, members: [
    { name: 'Rivendo Bremanata Sitepu', g: 'm', av: { hair: 'medium', glasses: 1 }, ig: 'rivenstp' },
    { name: 'Silvia Salsabila', g: 'f', av: { hair: 'hijab', v: 2 }, ig: 'sl.vi4' }
  ] }
];

/* ---------- team avatars: noir detective sketches ---------- */
const AV_HAIR = '#0a1e29';
const AV_HAT = '#0b2230';
const AV_SKIN = 'rgba(17,50,66,.92)';
const AV_INK = '#e8f6fd';

function avHairShape(k) {
  switch (k) {
    /* --- covered --- */
    case 'hijab': return {
      back: 'M32 11.4c8.8 0 14.4 6.3 14.4 14.8 0 5.3-.6 10.2-1.7 14.4 4 1.9 6.8 4.6 8.4 8.3 1.5 3.5 2.1 7.5 2.1 10.1H10.8c0-2.6.6-6.6 2.1-10.1 1.6-3.7 4.4-6.4 8.4-8.3-1.1-4.2-1.7-9.1-1.7-14.4 0-8.5 5.6-14.8 14.4-14.8z',
      face: 'M32 14.8c6.9 0 11.5 5 11.5 12.3 0 8-5.2 14.6-11.5 14.6s-11.5-6.6-11.5-14.6c0-7.3 4.6-12.3 11.5-12.3z',
      noEars: true,
      noHatch: true
    };
    /* --- short --- */
    case 'boy': return {
      front: 'M19.8 26.6c-.8-10.7 25.4-10.7 24.6 0-.7-5.1-2.7-8.2-5.5-9.8-2.8-1.6-6.2-2.1-9.2-1.6-3.1.5-5.8 1.9-7.5 4.1-1.3 1.6-2.1 3.9-2.4 7.3z',
      line: 'M27.6 18.4c-2.1 1.5-3.8 3.4-5 5.7M33.8 18c-1.5 1.9-2.7 4-3.5 6.2'
    };
    case 'crew': return {
      front: 'M20.4 25.4c-.2-9.6 23.2-9.6 23.2 0-.6-4.4-1.4-6.4-2.6-7.4-2-1.6-5.2-2.2-9-2.2s-7 .6-9 2.2c-1.2 1-2 3-2.6 7.4z'
    };
    case 'crop': return {
      front: 'M19.4 26.9c-.8-10.8 26-10.8 25.2 0-1.7-5.7-7-8.7-12.6-8.7s-10.9 3-12.6 8.7z'
    };
    case 'buzz': return {
      front: 'M20 26.2c0-9.9 24-9.9 24 0-2-5.1-6.7-7.7-12-7.7s-10 2.6-12 7.7z',
      op: '.62',
      dots: [[24.4, 23.6], [28.6, 21], [33.6, 20.8], [38.2, 22.8], [41.2, 25.4], [22.6, 26.4]]
    };
    /* --- parted / swept --- */
    case 'part': return {
      front: 'M19.6 26.5c-.7-10.7 25.7-11.1 25 0-2.4-4.7-7.2-6.7-10.6-7-4.6-.4-9.4 1.5-14.4 7z',
      line: 'M28.6 19.8c-3.1 1.4-6.1 3.7-8.9 6.9'
    };
    case 'comma': return {
      front: 'M19.6 26.8c-1-10.8 25.6-10.8 24.8 0-1-4.8-3-7.8-6-9.2-3-1.4-6.6-1.6-10-.8-3.4.8-6 2.6-7.4 5.2-.8 1.4-1.3 3.1-1.4 4.8z',
      blobs: [[23.4, 23.2, 2.5]],
      line: 'M26.8 20.4c-2.4 1-4 2.6-4.8 4.8'
    };
    case 'curtain': return {
      front: 'M19.6 26.8c-.8-10.8 25.6-10.8 24.8 0-.4-3-1.2-5.4-2.4-7.2-1.8 3.4-4.4 5.6-7.6 6.6 1.4-2.4 2.2-5 2.4-7.8-1.6-.8-3.4-1.2-4.8-1.2s-3.2.4-4.8 1.2c.2 2.8 1 5.4 2.4 7.8-3.2-1-5.8-3.2-7.6-6.6-1.2 1.8-2 4.2-2.4 7.2z'
    };
    /* --- medium / longer (men) --- */
    case 'medium': return {
      front: 'M19.6 26.8c-.9-10.9 25.7-10.9 24.8 0-.7-5.4-2.4-8.8-5-10.4-2.6-1.6-6-2.2-9.6-1.6-3.4.6-6.2 2.2-8 4.6-1.4 1.9-2 4.4-2.2 7.4z',
      line: 'M20.8 27.6c-.4 3 .2 5.7 1.7 8M43.2 27.6c.4 3-.2 5.7-1.7 8'
    };
    case 'longish': return {
      back: 'M19 26.8c-.4-11 26-11 25.6 0 .8 5.4.8 10.6-.4 15.2-1.8-.6-3-1.8-3.6-3.4.8-3.8.6-7.6-.6-10.6-1.9-4.6-5.4-7-9.2-7s-7.3 2.4-9.2 7c-1.2 3-1.4 6.8-.6 10.6-.6 1.6-1.8 2.8-3.6 3.4-1.2-4.6-1.2-9.8-.4-15.2z',
      line: 'M21.4 24.4c2.6-4.2 6.2-6.3 10.6-6.3 4.3 0 7.9 2.1 10.6 6.3',
      noEars: true
    };
    /* --- textured --- */
    case 'curly': return {
      front: 'M19.6 26.7c-1-10.5 25.8-10.5 24.8 0',
      blobs: [[22.4, 22.2, 3], [26.6, 18.8, 3.2], [31.6, 17.4, 3.3], [36.4, 18.6, 3.2], [40.6, 21.6, 3], [42.6, 25, 2.6], [21.4, 25.6, 2.6]]
    };
    case 'spiky': return {
      front: 'M20 26.4C19.4 20 20 17.6 22 15.6l2.5-5.1 2.5 4.5 2.5-5.5 2.5 5 2.5-5 2.5 5.5 2.5-4.5 2.5 5.1c2 2 2.6 4.4 2 10.8-1.7-5.7-7-8.7-12.5-8.7s-10.8 3-12.5 8.7z'
    };
    case 'wavy': return {
      front: 'M19.6 26.9c-.8-10.9 25.6-10.9 24.8 0-1.4-2.9-3.4-3.5-5.2-2.2-1.8 1.2-3.5.2-4.7-1.5-1.4 2.2-3.4 2.7-5.2 1.5-1.8-1.2-3.6-.6-4.7 1.2-1.4-1.7-3.4-1.2-5.2 1z'
    };
    case 'afro': return {
      back: 'M32 10.8c8.6 0 14.2 5.8 14.2 13.2 0 3.9-1.3 6.7-2.9 8.2.7-8.7-2.9-14.1-11.3-14.1s-12 5.4-11.3 14.1c-1.6-1.5-2.9-4.3-2.9-8.2C17.8 16.6 23.4 10.8 32 10.8z',
      blobs: [[22.8, 17.6, 2.6], [27.2, 14.2, 2.8], [32, 13, 2.9], [36.8, 14.2, 2.8], [41.2, 17.6, 2.6], [44.4, 21.6, 2.3], [19.6, 21.6, 2.3]]
    };
    /* --- long (women) --- */
    case 'long': return {
      back: 'M18.6 27.1c-.4-10.9 26.2-10.9 25.8 0 1.4 6.7 1.8 14.6 1.2 21.7-2.4-1.6-4.5-3.5-5.3-6.3 1.8-5.5 2-11.2.8-15.8-2-5.1-5.7-7.7-9.3-7.7s-7.3 2.6-9.3 7.7c-1.2 4.6-1 10.3.8 15.8-.8 2.8-2.9 4.7-5.3 6.3-.6-7.1-.2-15 1.2-21.7z'
    };
    case 'shoulder': return {
      back: 'M18.8 27.5c-.4-11.1 26.4-11.1 26 0 1 5.7 1 11.5-.4 16.8-2-1-3.4-2.6-4-4.8 1.2-4.5 1-9.1-.4-12.8-2-4.9-5.5-7.3-9.2-7.3s-7.2 2.4-9.2 7.3c-1.4 3.7-1.6 8.3-.4 12.8-.6 2.2-2 3.8-4 4.8-1.4-5.3-1.4-11.1-.4-16.8z',
      wave: 'M20.6 36.6c1.7 1.9 1.9 4.3.7 6.6M43.4 36.6c-1.7 1.9-1.9 4.3-.7 6.6'
    };
    case 'bob': return {
      back: 'M19 27.1c-.4-11.1 26.4-11.1 26 0 .6 4.9.6 9.5-.4 13.8-1.8-.8-3-2.2-3.4-4 .8-4.1.6-8.1-.6-11.3-2-4.7-5.5-7.1-9.6-7.1s-7.6 2.4-9.6 7.1c-1.2 3.2-1.4 7.2-.6 11.3-.4 1.8-1.6 3.2-3.4 4-1-4.3-1-8.9-.4-13.8z',
      line: 'M20.8 25.8c2.6-4.3 6.5-6.5 11.2-6.5 4.1 0 7.5 1.6 9.6 4.5'
    };
    case 'pony': return {
      back: 'M44.2 24.4c3.7 1.4 6.2 4.7 6.6 8.8.4 4.1-1.2 7.8-4.1 9.8-1.6-1-2.6-2.7-2.8-4.7 1.6-1.6 2.4-3.9 2-6.3-.4-2.5-1.8-4.5-3.9-5.6z',
      front: 'M19.8 26.6c-.7-10.7 25.4-10.7 24.6 0-1.8-5.5-7-8.4-12.4-8.4s-10.5 2.9-12.2 8.4z',
      tie: [44.6, 27.4]
    };
    case 'bun': return {
      front: 'M19.8 26.5c-.6-10.5 25-10.5 24.4 0-1.4-5.7-6.7-8.7-12.2-8.7s-10.8 3-12.2 8.7z',
      bun: [32, 11.2, 4.7]
    };
  }
  return { front: 'M19.4 26.9c-.8-10.8 26-10.8 25.2 0-1.7-5.7-7-8.7-12.6-8.7s-10.9 3-12.6 8.7z' };
}

export function memAvatar(m) {
  const c = m.av || {}, f = (m.g === 'f'), h = avHairShape(c.hair || 'crop');
  let s = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">';
  s += '<g fill="none" stroke="' + AV_INK + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">';
  /* trench coat shoulders + lapels */
  s += '<path d="M6.4 64c1.5-10 8.7-16.4 20.1-19.4M57.6 64c-1.5-10-8.7-16.4-20.1-19.4"/>';
  s += '<path d="M26.5 44.6 32 50.4l5.5-5.8M32 50.4V64"/>';
  /* neck */
  s += '<path d="M27.6 39c0 3.1-.4 4.8-1.1 5.8M36.4 39c0 3.1.4 4.8 1.1 5.8"/>';
  /* hair mass behind the head */
  if (h.back) s += '<path d="' + h.back + '" fill="' + AV_HAIR + '"/>';
  if (h.tie) s += '<circle cx="' + h.tie[0] + '" cy="' + h.tie[1] + '" r="2" fill="' + AV_HAIR + '"/>';
  /* head */
  s += '<path d="' + (h.face || 'M32 12.6c7.8 0 12.9 5.5 12.9 13.5 0 8.8-5.8 16-12.9 16s-12.9-7.2-12.9-16c0-8 5.1-13.5 12.9-13.5z') + '" fill="' + AV_SKIN + '"/>';
  /* ears */
  if (!h.noEars) s += '<path d="M19.3 27.4c-2-.7-3.4.9-2.7 2.9.5 1.6 1.9 2.4 3.1 2.4M44.7 27.4c2-.7 3.4.9 2.7 2.9-.5 1.6-1.9 2.4-3.1 2.4"/>';
  /* noir cross-hatch shading on one cheek */
  if (!h.noHatch) s += '<g opacity=".4" stroke-width="1"><path d="M39.6 31.4l2.8-1.5M39.9 34.4l2.9-1.7M39.2 37.2l2.7-1.6"/></g>';
  /* brows */
  s += f
    ? '<path stroke-width="1.3" d="M24.9 22.5c1.9-1.6 4.4-1.5 6.1.2M33 22.7c1.7-1.7 4.2-1.8 6.1-.2"/>'
    : '<path stroke-width="2.2" d="M25 22.7c1.9-1.3 4.3-1.2 6 .2M33 22.9c1.7-1.4 4.1-1.5 6-.2"/>';
  /* eyes */
  const er = f ? '1.8' : '1.6';
  s += '<circle cx="27.2" cy="27.2" r="' + er + '" fill="' + AV_INK + '" stroke="none"/>';
  s += '<circle cx="36.8" cy="27.2" r="' + er + '" fill="' + AV_INK + '" stroke="none"/>';
  if (f) s += '<path stroke-width="1.1" d="M24.6 25.6l-1.5-1M39.4 25.6l1.5-1"/>';
  /* nose */
  s += '<path d="M32 28.6v3.6c0 1-.8 1.6-1.9 1.5"/>';
  /* mouth */
  s += f
    ? '<path d="M28.9 36c1.1-.9 2.1-.5 3.1-.1 1-.4 2-.8 3.1.1-.9 1.7-5.3 1.7-6.2 0z" fill="rgba(232,246,253,.45)"/>'
    : '<path d="M28.7 36.6c1.9 1.3 4.7 1.3 6.6 0"/>';
  /* facial hair */
  if (c.beard) s += '<path d="M24.6 32.8c.5 5.7 3.5 9.2 7.4 9.2s6.9-3.5 7.4-9.2c1 3.2.8 6.4-.5 9-1.6 3.1-3.9 4.6-6.9 4.6s-5.3-1.5-6.9-4.6c-1.3-2.6-1.5-5.8-.5-9z" fill="' + AV_HAIR + '"/><path stroke-width="1.3" d="M28 34.8c1.2-1.1 2.7-1.1 4 0 1.3-1.1 2.8-1.1 4 0"/>';
  if (c.mustache) s += '<path d="M28 34.6c1.2-1.2 2.7-1.2 4 0 1.3-1.2 2.8-1.2 4 0-1 1.8-2.4 2.4-4 2.4s-3-.6-4-2.4z" fill="' + AV_HAIR + '"/>';
  if (c.stubble) {
    s += '<g opacity=".5" fill="' + AV_INK + '" stroke="none">';
    [[27, 39.4], [30, 40.6], [33.4, 40.8], [36.6, 39.6], [25.6, 36.8], [38.2, 36.6]].forEach(p => {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r=".6"/>';
    });
    s += '</g>';
  }
  /* hat or hair on top */
  if (c.hat) {
    s += '<path d="M22.6 18.6c-.8-9.2 3.6-13.8 9.4-13.8s10.2 4.6 9.4 13.8c-2.6-1.6-5.8-2.4-9.4-2.4s-6.8.8-9.4 2.4z" fill="' + AV_HAT + '"/>';
    s += '<path d="M13.4 19.4c0-2.5 8.3-4.5 18.6-4.5s18.6 2 18.6 4.5-8.3 4.5-18.6 4.5-18.6-2-18.6-4.5z" fill="' + AV_HAT + '"/>';
    s += '<path stroke="#33e6f2" stroke-width="1.5" opacity=".85" d="M20.8 17.6c6.8-1.9 14.6-1.9 21.4 0"/>';
  } else {
    if (h.front) s += '<path d="' + h.front + '" fill="' + AV_HAIR + '"' + (h.op ? ' opacity="' + h.op + '"' : '') + '/>';
    if (h.blobs) h.blobs.forEach(b => {
      s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="' + AV_HAIR + '"/>';
    });
    if (h.dots) {
      s += '<g opacity=".55" fill="' + AV_INK + '" stroke="none">';
      h.dots.forEach(p => { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r=".6"/>'; });
      s += '</g>';
    }
    if (h.bun) s += '<circle cx="' + h.bun[0] + '" cy="' + h.bun[1] + '" r="' + h.bun[2] + '" fill="' + AV_HAIR + '"/>';
    if (h.line) s += '<path d="' + h.line + '"/>';
    if (h.wave) s += '<path d="' + h.wave + '"/>';
  }
  if (c.v === 2) {
    if (c.hair === 'long') s += '<path d="M31.9 13.6c-2.5 1.6-4.3 3.7-5.5 6.1M32.1 13.6c2.5 1.6 4.3 3.7 5.5 6.1"/>';
    if (c.hair === 'hijab') s += '<path d="M19.8 48.6c3.9 2.5 8 3.7 12.2 3.7s8.3-1.2 12.2-3.7"/>';
  }
  /* accessories */
  if (c.glasses) {
    s += '<g stroke-width="1.4">' +
      '<rect x="22.6" y="24" width="8.2" height="6.6" rx="2.2"/>' +
      '<rect x="33.2" y="24" width="8.2" height="6.6" rx="2.2"/>' +
      '<path d="M30.8 26.8h2.4M22.6 26.2l-3.1-1.1M41.4 26.2l3.1-1.1"/></g>';
  }
  if (c.earring) s += '<circle cx="18.2" cy="33.6" r="1.2" fill="#33e6f2" stroke="none"/>';
  s += '</g></svg>';
  return s;
}
