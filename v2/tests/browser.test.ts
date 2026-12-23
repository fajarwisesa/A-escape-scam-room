import { build } from 'vite';
import { beforeAll, describe, expect, test } from 'vitest';

// Build sungguhan, tanpa menulis ke disk. Yang diperiksa kode yang sampai ke HP pemain, bukan sumbernya.
let js = '', css = '';
beforeAll(async () => {
  const out = await build({ configFile: new URL('../vite.config.ts', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'), root: new URL('..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1').replaceAll('%20', ' '), logLevel: 'silent', build: { write: false } });
  for (const f of (Array.isArray(out) ? out : [out]).flatMap(o => ('output' in o ? o.output : []))) {
    if (f.type === 'chunk') js += f.code;
    else if (f.fileName.endsWith('.css')) css += f.source;
  }
}, 60000);

describe('jalan di HP lama (iOS 15.4, Chrome 100)', () => {
  test('ada kode dan gaya yang diperiksa', () => { expect(js.length).toBeGreaterThan(200000); expect(css.length).toBeGreaterThan(10000); });
  test('tanpa lookbehind: di iOS sebelum 16.4 satu saja membuat layar kosong', () => expect(js.match(/\(\?<[=!]/g)).toBeNull());
  test('tanpa fungsi yang belum ada', () => expect(js.match(/Object\.groupBy|\.toSorted\(|\.toReversed\(|Promise\.withResolvers/g)).toBeNull());
  test('ukuran layar ditulis dengan cara lama', () => expect(css.match(/@media[^{]*[<>]=?[^{]*\{/g)).toBeNull());
  test('dvh selalu punya cadangan vh', () => {
    for (const rule of css.match(/\{[^{}]*dvh[^{}]*\}/g) ?? []) for (const [, prop] of rule.matchAll(/([\w-]+):[^;}]*dvh/g)) expect(rule, prop).toMatch(new RegExp(`[{;]${prop}:[^;}]*\\dvh`));
  });
  test('color-mix selalu punya cadangan', () => {
    for (const rule of css.match(/\{[^{}]*color-mix[^{}]*\}/g) ?? []) for (const [, prop] of rule.matchAll(/([\w-]+):[^;}]*color-mix/g)) expect(rule.split(`${prop}:`).length, prop).toBeGreaterThan(2);
  });
});
