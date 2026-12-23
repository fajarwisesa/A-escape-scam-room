import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { offline } from './scripts/offline.ts';

export default defineConfig({
  base: './',
  build: { target: ['chrome100', 'edge100', 'firefox100', 'safari15.4'] }, // HP lama di kelas: iPhone berhenti di iOS 15
  plugins: [react(), offline()],
  test: { include: ['tests/**/*.test.ts'] },
});
