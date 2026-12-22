const PATHS = {
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  chat: 'M4 5.5h16v11H10l-4.5 3.5v-3.5H4z',
  people: 'M12 11.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zM5 20c.4-3.9 3.2-6 7-6s6.6 2.1 7 6',
  phone: 'M6.2 4h3l1.5 4-2 1.5a11.5 11.5 0 0 0 5.8 5.8l1.5-2 4 1.5v3A1.7 1.7 0 0 1 18.200 19.500 14.300 14.300 0 0 1 4.500 5.700 1.700 1.700 0 0 1 6.200 4z',
  note: 'M6 4h12v16H6zM9 9h6M9 12.500h6M9 16h3.500',
  sliders: 'M4 7.500h8.500M17 7.500h3M4 16.500h3M11.500 16.500H20M14.750 9.750a2.250 2.250 0 1 0 0-4.500 2.250 2.250 0 0 0 0 4.500zM9.250 18.750a2.250 2.250 0 1 0 0-4.500 2.250 2.250 0 0 0 0 4.500z',
  block: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM6 6l12 12',
  sun: 'M3 17.500h18M6.500 17.500a5.500 5.500 0 0 1 11 0M12 8V5M5.800 11.300 3.900 9.400M18.200 11.300l1.900-1.900',
} as const;

export function Icon({ name, size = 22 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Logo Bank Arunika: matahari terbit. Penipunya memakai gambar yang sama. */
export function BankLogo({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className="bank-logo">
      <circle cx="20" cy="20" r="20" fill="#123a5a" />
      <path d="M9.500 25.500a10.500 10.500 0 0 1 21 0z" fill="#ff9e4f" />
      <path d="M7 29h26" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" />
    </svg>
  );
}

const TINT = ['#a8447e', '#2f6f8f', '#7a5ac2', '#8a6a2c'];
export function Avatar({ name, logo, size = 38 }: { name: string; logo?: 'arunika'; size?: number }) {
  if (logo) return <BankLogo size={size} />;
  const tint = TINT[name.length % TINT.length];
  return <span className="avatar" style={{ width: size, height: size, background: tint, fontSize: size * 0.42 }} aria-hidden="true">{name.charAt(0)}</span>;
}
