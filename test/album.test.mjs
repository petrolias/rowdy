// The sticker album's logic alone (src/album/), with a made-up world and storage.
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';

const at = f => readFileSync(new URL('../src/modules/album/' + f, import.meta.url), 'utf8');
(0, eval)(at('album.js'));
const real = JSON.parse(at('album.json'));
// the books are tried with one game for a sticker; the steps of the real settings have their own tests below
globalThis.RowdyAlbumConfig = { ...real, levels: [{ games: 1 }] };
globalThis.RowdyAlbum.load(globalThis.RowdyAlbumConfig);
const A = globalThis.RowdyAlbum, art = () => '';
const world = {
  places: [{ id: 'land', name: 'Land', country: true, picture: art, pet: art }, { id: 'sea', name: 'Sea', country: false, picture: art, pet: art }],
  friends: [{ id: 'ann', name: 'Ann', figure: art }, { id: 'bob', name: 'Bob', figure: art }]
};
const storage = (start = {}) => ({ all: { ...start }, getItem(k) { return this.all[k] ?? null; }, setItem(k, v) { this.all[k] = String(v); } });
const won = list => list.filter(w => w.got).map(w => w.book.id + ':' + w.item.id);

test('a country goes to Countries, another place to Pets, the people to Friends', () => {
  const s = storage();
  assert.deepStrictEqual(won(A.finish(s, world, { place: 'land', friends: ['ann'] })), ['countries:land', 'friends:ann']);
  assert.deepStrictEqual(won(A.finish(s, world, { place: 'sea', friends: ['ann', 'bob'] })), ['pets:sea', 'friends:bob']);
});

test('nothing twice, nothing that does not exist, the same friend once', () => {
  const s = storage();
  assert.deepStrictEqual(won(A.finish(s, world, { place: 'moon', friends: ['bob', 'bob', 'who'] })), ['friends:bob']);
  assert.deepStrictEqual(won(A.finish(s, world, { place: 'moon', friends: ['bob'] })), []);
});

test('a sticker is new until its book is opened', () => {
  const s = storage();
  A.finish(s, world, { place: 'sea', friends: [] });
  assert.deepStrictEqual(A.look(s, 'pets'), ['sea']);
  assert.deepStrictEqual(A.look(s, 'pets'), []);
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
  assert.deepStrictEqual(won(A.finish(closed, world, { place: 'sea', friends: [] })), ['pets:sea']);
});

// no book lists a place or a friend of its own: what the game adds or removes is in the album at once
test('a new place or friend is in its book and in the total by itself', () => {
  const s = storage();
  A.finish(s, world, { place: 'sea', friends: [] });
  const bigger = { places: [...world.places, { id: 'new-land', name: 'N', country: true, picture: art, pet: art }, { id: 'new-hill', name: 'H', country: false, picture: art, pet: art }],
    friends: [...world.friends, { id: 'cy', name: 'Cy', figure: art }] };
  const counts = w => Object.fromEntries(A.books().map(b => [b.id, A.count(A.read(s), b, w)]));
  assert.deepStrictEqual(counts(bigger), { countries: { have: 0, of: 2 }, pets: { have: 1, of: 2 }, friends: { have: 0, of: 3 } });
  assert.deepStrictEqual(counts({ places: [], friends: [] }).pets, { have: 0, of: 0 });
  assert.deepStrictEqual(won(A.finish(s, bigger, { place: 'new-hill', friends: ['cy'] })), ['pets:new-hill', 'friends:cy']);
});

test('another book is only settings', () => {
  A.load({ books: [...globalThis.RowdyAlbumConfig.books, { id: 'hills', from: 'places', only: { group: 'high' }, art: 'pet' }] });
  const w = { places: [{ id: 'hill', name: 'H', group: 'high', country: false, pet: art }, { id: 'sea', name: 'S', group: 'low', country: false, pet: art }], friends: [] };
  assert.deepStrictEqual(won(A.finish(storage(), w, { place: 'hill', friends: [] })), ['pets:hill', 'hills:hill']);
  A.load(globalThis.RowdyAlbumConfig);
});

test('the rules of a win: per game or place, the later over the earlier', () => {
  A.load({ ...globalThis.RowdyAlbumConfig, win: [{ then: { finish: true, rows: 5 } }, { when: { mode: 'hard' }, then: { onlyWinner: true } }, { when: { place: ['sea'] }, then: { finish: false, rows: 9 } }],
    special: [{ when: { place: ['sea'] }, symbol: '*' }] });
  assert.deepStrictEqual(A.rule({ place: 'land', mode: 'easy' }), { finish: true, onlyWinner: false, rows: 5 });
  assert.deepStrictEqual(A.rule({ place: 'sea', mode: 'hard' }), { finish: false, onlyWinner: true, rows: 9 });
  assert.deepStrictEqual(A.finish(storage(), world, { place: 'land', mode: 'hard', won: false, friends: ['ann'] }), []);
  assert.deepStrictEqual(won(A.finish(storage(), world, { place: 'land', mode: 'hard', won: true, friends: [] })), ['countries:land']);
  assert.deepStrictEqual(A.finish(storage(), world, { place: 'sea', mode: 'easy', friends: [] }), []);
  assert.deepStrictEqual(won(A.finish(storage(), world, { place: 'sea', mode: 'easy', road: true, friends: [] })), ['pets:sea']);
  assert.strictEqual(A.symbol({ place: 'sea' }), '*');
  assert.strictEqual(A.symbol({ place: 'land' }), '');
  A.load(globalThis.RowdyAlbumConfig);
});

test('the won places, for the check marks', () => {
  const s = storage();
  A.finish(s, world, { place: 'land', friends: ['ann'] });
  assert.deepStrictEqual(A.wonPlaces(s), ['land']);
  const missing = A.missingPlaces(s, world);
  assert.ok(missing.length && !missing.includes('land'));
  assert.strictEqual(missing.length + 1, world.places.length);
});

test('a sticker is won and framed at the games of the settings', () => {
  A.load(real);
  const s = storage(), seen = [];
  for (let n = 1; n <= 51; n++) {
    const [e] = A.finish(s, world, { place: 'sea', friends: [] });
    if (e.got) seen.push(n + ' sticker');
    if (e.framed) seen.push(n + ' ' + A.step(e.games).frame);
  }
  assert.deepStrictEqual(seen, ['5 sticker', '15 gold', '30 rainbow', '50 sparkle']);
  assert.strictEqual(A.step(51).next, undefined);
  A.load(globalThis.RowdyAlbumConfig);
});

test('a card for the first game and when a step is near, none between', () => {
  A.load(real);
  const s = storage(), news = [];
  for (let n = 1; n <= 15; n++) if (A.finish(s, world, { place: 'sea', friends: [] })[0].news) news.push(n);
  assert.deepStrictEqual(news, [1, 3, 4, 5, 13, 14, 15]);
  A.load(globalThis.RowdyAlbumConfig);
});

test('a sticker had from before the counting is kept, and counts from the games that win it', () => {
  A.load(real);
  const s = storage({ 'rowdy.passport': '["land"]' });
  assert.strictEqual(A.read(s).games.countries.land, 5);
  assert.strictEqual(A.finish(s, world, { place: 'land', friends: [] })[0].games, 6);
  assert.deepStrictEqual(A.read(s).have.countries, ['land']);
  A.load(globalThis.RowdyAlbumConfig);
});

test('a game counted on the road is not counted again when it ends', () => {
  const s = storage();
  A.finish(s, world, { place: 'sea', road: true, friends: [] });
  A.finish(s, world, { place: 'sea', counted: true, friends: ['ann'] });
  assert.strictEqual(A.read(s).games.pets.sea, 1);
  assert.strictEqual(A.read(s).games.friends.ann, 1);
});
