// Every language pack: all the lines, the same gaps, nothing left behind.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { readdirSync, readFileSync } from 'node:fs';
const need = createRequire(import.meta.url), dir = new URL('../src/lang/', import.meta.url);
const L = need('../src/core/lang.js'), keys = JSON.parse(readFileSync(new URL('keys.json', dir), 'utf8'));
const gaps = s => (s.match(/\{\d\}/g) || []).sort().join('');
for (const f of readdirSync(dir).filter(f => f.endsWith('.js'))) test(f, () => {
  let pack = null;
  const add = L.add; L.add = (code, name, words) => { pack = { code, name, words }; add(code, name, words); };
  need('../src/lang/' + f); L.add = add;
  assert.strictEqual(f, pack.code + '.js');
  const missing = keys.filter(k => typeof pack.words[k] !== 'string' || !pack.words[k].trim());
  assert.deepStrictEqual(missing, [], 'missing');
  assert.deepStrictEqual(Object.keys(pack.words).filter(k => !keys.includes(k)), [], 'unknown keys');
  assert.deepStrictEqual(keys.filter(k => gaps(k) !== gaps(pack.words[k])), [], 'gaps differ');
  assert.ok(!/tetri[s]|[<>]/i.test(JSON.stringify(pack.words)));
  L.set(pack.code);
  assert.strictEqual(L.tr('Moon wins the round'), pack.words['{0} wins the round'].replace('{0}', 'Moon'));
});
test('English is first, and unknown lines stay English', () => {
  assert.deepStrictEqual(L.list()[0], { code: 'en', name: 'English' });
  L.set('en'); assert.strictEqual(L.tr('Play'), 'Play');
  L.set('nope'); assert.strictEqual(L.current(), 'en');
});
