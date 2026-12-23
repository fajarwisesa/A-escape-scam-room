import type { ReactNode } from 'react';
import type { Logo as Brand } from './engine/schema.ts';

const PATHS = {
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  chat: 'M4 5.5h16v11H10l-4.5 3.5v-3.5H4z',
  people: 'M12 11.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zM5 20c.4-3.9 3.2-6 7-6s6.6 2.1 7 6',
  phone: 'M6.2 4h3l1.5 4-2 1.5a11.5 11.5 0 0 0 5.8 5.8l1.5-2 4 1.5v3A1.7 1.7 0 0 1 18.200 19.500 14.300 14.300 0 0 1 4.500 5.700 1.700 1.700 0 0 1 6.200 4z',
  note: 'M6 4h12v16H6zM9 9h6M9 12.500h6M9 16h3.500',
  sliders: 'M4 7.500h8.500M17 7.500h3M4 16.500h3M11.500 16.500H20M14.750 9.750a2.250 2.250 0 1 0 0-4.500 2.250 2.250 0 0 0 0 4.500zM9.250 18.750a2.250 2.250 0 1 0 0-4.500 2.250 2.250 0 0 0 0 4.500z',
  block: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM6 6l12 12',
  apps: 'M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z',
  file: 'M6.500 3.500H14l4 4v13H6.500zM14 3.500v4h4',
  mail: 'M4 6.500h16v11.500H4zM4.500 7l7.500 6 7.500-6',
  link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1',
} as const;

export function Icon({ name, size = 22 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Logo merek fiktif: matahari terbit, kilau, tanda naik peringkat, bulan yang berbisik, dan dompet. Penipunya memakai gambar yang sama. */
const LOGOS: Record<Brand, ReactNode> = {
  arunika: <><circle cx="20" cy="20" r="20" fill="#123a5a" /><path d="M9.500 25.500a10.500 10.500 0 0 1 21 0z" fill="#ff9e4f" /><path d="M7 29h26" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" /></>,
  kilau: <><circle cx="20" cy="20" r="20" fill="#f3c534" /><path d="M20 7.500l3.400 9.100 9.100 3.400-9.100 3.400L20 32.500l-3.400-9.100L7.500 20l9.100-3.400z" fill="#2c2206" /></>,
  senja: <><circle cx="20" cy="20" r="20" fill="#43207a" /><path d="M11 21.500l9-8.500 9 8.500M11 29.500l9-8.500 9 8.500" fill="none" stroke="#ff9cc0" strokeWidth="3.400" strokeLinecap="round" strokeLinejoin="round" /></>,
  lirih: <><circle cx="20" cy="20" r="20" fill="#0f4d52" /><path d="M25.500 26.500a9.500 9.500 0 1 1-5-16.500 7.600 7.600 0 0 0 5 16.500z" fill="#c9f2e4" /><path d="M27 14.500q2.600 2.200 0 4.400M30 12q4.600 4.700 0 9.400" fill="none" stroke="#c9f2e4" strokeWidth="2" strokeLinecap="round" /></>,
  rona: <><circle cx="20" cy="20" r="20" fill="#a5304a" /><path d="M11 15.500L25.500 10v5.500" fill="none" stroke="#ffd9c2" strokeWidth="2.600" strokeLinejoin="round" /><rect x="9.500" y="15.500" width="21" height="14" rx="3.200" fill="#ffd9c2" /><circle cx="25.500" cy="22.500" r="2.300" fill="#a5304a" /></>,
};
export function Logo({ name, size = 40 }: { name: Brand; size?: number }) {
  return <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className="logo">{LOGOS[name]}</svg>;
}

const TINT = ['#a8447e', '#2f6f8f', '#7a5ac2', '#8a6a2c'];
export function Avatar({ name, logo, size = 38 }: { name: string; logo?: Brand; size?: number }) {
  if (logo) return <Logo name={logo} size={size} />;
  const tint = TINT[name.length % TINT.length];
  return <span className="avatar" style={{ width: size, height: size, background: tint, fontSize: size * 0.42 }} aria-hidden="true">{name.charAt(0)}</span>;
}
