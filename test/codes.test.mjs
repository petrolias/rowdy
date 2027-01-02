// The secret codes alone (src/modules/codes/), with a made-up storage.
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';

const at = f => readFileSync(new URL('../src/modules/codes/' + f, import.meta.url), 'utf8');
(0, eval)(at('codes.js'));
const C = globalThis.RowdyCodes, set = JSON.parse(at('codes.json'));
const storage = (start = {}) => ({ all: { ...start }, getItem(k) { return this.all[k] ?? null; }, setItem(k, v) { this.all[k] = String(v); } });

test('a code is found by its four faces, in their order', () => {
  assert.deepStrictEqual(C.find(set, ['octi', 'moon', 'donut', 'clover']).flags, ['demoAlbumFull']);
  assert.strictEqual(C.find(set, ['clover', 'donut', 'moon', 'octi']), null);
});

test('codes add up, are kept, and one switches all off', () => {
  const s = storage();
  let on = C.use(C.read(s), C.find(set, ['clover', 'robo', 'octi', 'donut']));
  on = C.use(on, C.find(set, ['donut', 'clover', 'fish', 'octi']));
  C.write(s, on);
  assert.deepStrictEqual(C.read(s), ['demoStars', 'demoWorldsOpen']);
  assert.deepStrictEqual(C.use(C.read(s), C.find(set, ['yeti', 'fish', 'moon', 'volta'])), []);
  assert.deepStrictEqual(C.read(storage({ [C.KEY]: 'broken' })), []);
});
