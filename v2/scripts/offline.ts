import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/** Tidak ikut disimpan: video latar (hiasan, setengah MB), dan huruf format lama yang tidak dipakai browser sekarang. */
const SKIP = /\.(mp4|woff|map)$|^sw\.js$/;

/** Isi sw.js untuk satu hasil build. Versinya diambil dari isi semua file, jadi berubah kalau ada yang berubah. */
export function worker(dir: string): string {
  const files = (readdirSync(dir, { recursive: true, withFileTypes: true })).filter(f => f.isFile())
    .map(f => join(f.parentPath, f.name).slice(dir.length + 1).replaceAll('\\', '/')).filter(f => !SKIP.test(f)).sort();
  const code = readFileSync(new URL('../src/sw.js', import.meta.url), 'utf8'), hash = createHash('sha256').update(code);
  for (const f of files) hash.update(f).update(readFileSync(join(dir, f)));
  return code.replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(files.map(f => (f === 'index.html' ? './' : `./${f}`))));
}

export const offline = (): Plugin => ({
  name: 'offline', apply: 'build',
  writeBundle(options) { writeFileSync(join(options.dir!, 'sw.js'), worker(options.dir!)); },
});
