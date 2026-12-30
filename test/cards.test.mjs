// The settings of the choice cards (src/ui/cards/): complete, and every key explained in the README
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL('../src/ui/cards/' + f, import.meta.url), 'utf8');
const all = JSON.parse(read('cards.json')), readme = read('README.md');

test('every card says its layout and columns for every screen, and a style that exists', () => {
  const screens = all.screens.map(s => s.name);
  const last = all.screens[all.screens.length - 1];
  assert.deepStrictEqual(Object.keys(last), ['name'], 'the last screen fits every window');
  for (const [name, card] of Object.entries(all.cards)) {
    assert.deepStrictEqual(Object.keys(card.layout).sort(), [...screens].sort(), name);
    assert.deepStrictEqual(Object.keys(card.columns).sort(), [...screens].sort(), name);
    assert.ok(Object.values(card.layout).every(l => l === 'carousel' || l === 'grid'), name);
    assert.ok(all.styles[card.style], name);
  }
});

test('every key of cards.json is explained in the README', () => {
  const keys = new Set();
  const walk = x => Array.isArray(x) ? x.forEach(walk) : x && typeof x === 'object' && Object.entries(x).forEach(([k, v]) => { keys.add(k); walk(v); });
  walk(all);
  for (const k of keys) assert.ok(readme.includes('`' + k + '`'), k);
});
