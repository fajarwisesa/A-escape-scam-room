import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { worker } from '../scripts/offline.ts';

let dir = '';
const put = (name: string, text: string) => writeFileSync(join(dir, name), text);
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'ce-offline-'));
  for (const d of ['assets', 'media']) mkdirSync(join(dir, d));
  put('index.html', '<p>satu</p>'); put('assets/index-a.js', 'a'); put('assets/huruf.woff2', 'h'); put('assets/huruf.woff', 'h');
  put('media/logo.png', 'l'); put('media/kota.mp4', 'v'); put('sw.js', 'yang lama');
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));
const files = (code: string) => JSON.parse(code.match(/FILES = (\[.*?\])/)![1]) as string[];
const version = (code: string) => code.match(/cyber-escape-([0-9a-f]{12})'/)![1];

describe('file untuk dimainkan tanpa internet', () => {
  test('semua yang dipakai game, tanpa video latar dan huruf format lama', () => {
    expect(files(worker(dir)).sort()).toEqual(['./', './assets/huruf.woff2', './assets/index-a.js', './media/logo.png']);
  });
  test('isinya berubah sedikit saja, versinya ikut berubah', () => {
    const a = version(worker(dir));
    expect(version(worker(dir))).toBe(a);
    put('media/logo.png', 'baru');
    expect(version(worker(dir))).not.toBe(a);
  });
  test('halaman v2 membawa tanda yang dicari, halaman v1 tidak', () => {
    const mark = worker(dir).match(/MARK = '(.+?)'/)![1];
    expect(readFileSync(new URL('../index.html', import.meta.url), 'utf8')).toContain(mark);
    expect(readFileSync(new URL('../../index.html', import.meta.url), 'utf8')).not.toContain(mark);
  });
});
