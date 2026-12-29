// The sticker album's logic alone (src/album/), with a made-up world and storage.
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { album } from '../src/files.mjs';

for (const f of album.filter(f => f === 'album/album.js' || f.startsWith('album/books/'))) (0, eval)(readFileSync(new URL('../src/' + f, import.meta.url), 'utf8'));
const A = globalThis.RowdyAlbum, art = () => '';
const world = {
  places: [{ id: 'land', name: 'Land', country: true, picture: art, pet: art }, { id: 'sea', name: 'Sea', country: false, picture: art, pet: art }],
  friends: [{ id: 'ann', name: 'Ann', figure: art }, { id: 'bob', name: 'Bob', figure: art }]
};
const storage = (start = {}) => ({ all: { ...start }, getItem(k) { return this.all[k] ?? null; }, setItem(k, v) { this.all[k] = String(v); } });
const won = list => list.map(w => w.book.id + ':' + w.item.id);

test('a country goes to Countries, another place to Places, the people to Friends', () => {
  const s = storage();
  assert.deepStrictEqual(won(A.finish(s, world, { place: 'land', friends: ['ann'] })), ['countries:land', 'friends:ann']);
  assert.deepStrictEqual(won(A.finish(s, world, { place: 'sea', friends: ['ann', 'bob'] })), ['places:sea', 'friends:bob']);
});

test('nothing twice, nothing that does not exist, the same friend once', () => {
  const s = storage();
  assert.deepStrictEqual(won(A.finish(s, world, { place: 'moon', friends: ['bob', 'bob', 'who'] })), ['friends:bob']);
  assert.deepStrictEqual(A.finish(s, world, { place: 'moon', friends: ['bob'] }), []);
});

test('a sticker is new until its book is opened', () => {
  const s = storage();
  A.finish(s, world, { place: 'sea', friends: [] });
  assert.deepStrictEqual(A.look(s, 'places'), ['sea']);
  assert.deepStrictEqual(A.look(s, 'places'), []);
});

test('the stamps of the old passport stay', () => {
  const s = storage({ 'rowdy.passport': '["land"]' });
  assert.deepStrictEqual(A.read(s).have.countries, ['land']);
  A.finish(s, world, { place: 'sea', friends: [] });
  assert.deepStrictEqual(JSON.parse(s.all[A.KEY]).have.countries, ['land']);
});

test('broken or missing storage starts an empty album', () => {
  assert.deepStrictEqual(A.read(storage({ [A.KEY]: '{' })).have.friends, []);
  const closed = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
  assert.deepStrictEqual(won(A.finish(closed, world, { place: 'sea', friends: [] })), ['places:sea']);
});
