// The rules of hidden worlds and mascots alone (src/modules/rewards/), with a made-up storage.
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';

const at = f => readFileSync(new URL('../src/modules/rewards/' + f, import.meta.url), 'utf8');
(0, eval)(at('rewards.js'));
const R = globalThis.RowdyRewards, set = JSON.parse(at('rewards.json'));
const storage = (start = {}) => ({ all: { ...start }, getItem(k) { return this.all[k] ?? null; }, setItem(k, v) { this.all[k] = String(v); } });
const castle = { id: 'castle', country: false }, city = { id: 'city', country: false }, japan = { id: 'japan', country: true }, greece = { id: 'greece', country: true };

test('hidden at the start: the listed worlds and the other countries, not the one of the language', () => {
  const s = R.read(storage(), set);
  assert.deepStrictEqual([castle, city, japan, greece].map(p => R.isOpen(set, s, p, 'en')), [false, true, false, true]);
  assert.strictEqual(R.isOpen(set, s, japan, 'ja'), true);
});

test('a finished game gives a star, and stars open a place for its price', () => {
  const s = storage();
  assert.strictEqual(R.unlock(s, set, castle), false);
  for (let i = 0; i < 13; i++) R.finish(s, set, 'city', 120);
  assert.strictEqual(R.unlock(s, set, castle), true);
  assert.strictEqual(R.unlock(s, set, japan), true);
  assert.strictEqual(R.read(s, set).stars, 0);
  assert.strictEqual(R.isOpen(set, R.read(s, set), castle, 'en'), true);
});

test('a game shorter than two minutes gives no star, but counts for the mascot', () => {
  const s = storage();
  assert.strictEqual(R.finish(s, set, 'city', 119.9).gained, 0);
  assert.strictEqual(R.finish(s, set, 'city', 120).gained, 1);
  assert.deepStrictEqual([R.read(s, set).stars, R.read(s, set).plays.city], [1, 2]);
});

test('the fifth game in a world reveals its mascot, once', () => {
  const s = storage(), said = [];
  for (let i = 1; i <= 7; i++) if (R.finish(s, set, 'city', 120).mascot) said.push(i);
  assert.deepStrictEqual(said, [set.mascotGames]);
  assert.strictEqual(R.mascotOpen(set, R.read(s, set), 'city'), true);
});

test('what was played before stays open and counts', () => {
  const s = storage({ 'rowdy.album': JSON.stringify({ have: { countries: ['japan'], pets: ['castle'] }, games: { pets: { castle: 6 } } }), 'rowdy.v1': JSON.stringify({ theme: 'poop' }) });
  const state = R.read(s, set);
  assert.deepStrictEqual([japan, castle, { id: 'poop', country: false }].map(p => R.isOpen(set, state, p, 'en')), [true, true, true]);
  assert.strictEqual(R.mascotOpen(set, state, 'castle'), true);
});

test('broken or missing storage starts anew', () => {
  assert.strictEqual(R.read(storage({ [R.KEY]: '{' }), set).stars, 0);
  const closed = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
  assert.strictEqual(R.finish(closed, set, 'city', 120).stars, 1);
});

test('the first group of characters is open, the others cost stars, and those played stay', () => {
  const s = storage(), yiayia = { id: 'yiayia', group: 'other' };
  assert.strictEqual(R.friendOpen(set, R.read(s, set), { id: 'moon', group: 'brick' }), true);
  assert.strictEqual(R.friendOpen(set, R.read(s, set), yiayia), false);
  for (let i = 0; i < set.price.friend; i++) R.finish(s, set, 'city', 120);
  assert.strictEqual(R.unlockFriend(s, set, yiayia), true);
  assert.strictEqual(R.friendOpen(set, R.read(s, set), yiayia), true);
  assert.strictEqual(R.read(s, set).stars, 0);
  const old = storage({ 'rowdy.v1': JSON.stringify({ cast: ['robo'] }), 'rowdy.album': JSON.stringify({ have: { friends: ['gus'] } }) });
  assert.deepStrictEqual(R.read(old, set).friends, ['gus', 'robo']);
});
