import test from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { checkHome } from '../tools/check-home.mjs';
import { existsSync } from 'node:fs';
import numbers from '../src/balance/read.js';

const home = () => numbers.parse(readFileSync(new URL('../src/ui/home/home.json', import.meta.url), 'utf8'));

test('home.json says only what it may, and names only modules that are there', () => {
  const rows = checkHome(home()).layouts.flatMap(l => l.rows).flatMap(r => r.carousel || r);
  for (const n of rows.filter(n => n.startsWith('module:'))) assert.ok(existsSync(new URL(`../src/modules/${n.slice(7)}`, import.meta.url)), n);
});

test('Play again may stand anywhere among the cards, or nowhere', () => {
  const h = home(), rows = h.layouts[h.layouts.length - 1].rows;
  rows.splice(rows.findIndex(r => r[0] === 'playAgain'), 1);
  checkHome(h);
  rows.find(r => r.includes('solo')).push('playAgain');
  checkHome(h);
});

test('a wrong home.json is refused', () => {
  const broken = (change) => { const h = home(); change(h.layouts[h.layouts.length - 1].rows, h); return () => checkHome(h); };
  assert.throws(broken(rows => rows.shift()), /"title" is missing/);
  assert.throws(broken(rows => rows.push(['solo'])), /twice/);
  assert.throws(broken(rows => rows.push(['nobody'])), /not a name/);
  assert.throws(broken(rows => rows[0].push('solo')), /twice|stand alone/);
  assert.throws(broken((rows, h) => { h.layouts[0] = { ...h.layouts[0], width: undefined, height: undefined }; }), /last/);
});
