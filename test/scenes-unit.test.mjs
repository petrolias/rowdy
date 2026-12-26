/* RowdyScenes contract: node --test test/scenes-unit.test.mjs */
import { characters, themes } from '../src/files.mjs';
import test from 'node:test';
import assert from 'node:assert';
import fs from 'fs';
import vm from 'vm';

const win = vm.createContext({});
win.window = win;
for (const f of [...characters, ...themes]) vm.runInContext(fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8'), win);
const S = win.RowdyScenes, C = win.RowdyCast;

test('every place draws every picture, without ids or broken numbers', () => {
  for (const { id } of S.LIST) {
    const all = [S.facade(id, []), S.facade(id, C.DEFAULT), S.picture(id), S.backdrop(id),
      ...C.LIST.flatMap(c => [S.winner(id, c.id), S.awning(id, c.id, 170, 30)])];
    for (const svg of all) {
      assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'));
      assert.ok(!/NaN|undefined|Infinity|\sid=|<text|filter|Gradient/.test(svg), id);
    }
    assert.equal(Object.keys(S.tokens(id)).length, 19);
  }
});

test('an unknown place falls back to the city', () => {
  assert.equal(S.facade('nope', ['moon']), S.facade('city', ['moon']));
  assert.deepEqual(S.tokens(undefined), S.tokens('city'));
});
