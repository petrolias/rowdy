/* The sticker album: what a finished game counts and collects, and how it is kept. No page, no game: only a storage and a "world" that are handed in. */
(function (root) {
  'use strict';
  var KEY = 'rowdy.album', books = [];

  // a book is data (album.json): from which list of the world, which of them, and which drawing of each
  function makeBook(c) {
    return {
      id: c.id, title: c.title, cover: c.cover, look: c.look, shadow: c.shadow, byName: c.byName, legacy: c.legacy, why: c.why, how: c.how, effect: c.effect,
      kind: c.from === 'friends' ? 'friend' : 'place',
      items: function (world) {
        return world[c.from].filter(function (x) {
          return Object.keys(c.only || {}).every(function (k) { return x[k] === c.only[k]; });
        }).map(function (x) { return { id: x.id, name: x.name, group: x.group, art: x[c.art] }; });
      },
      earned: function (game) { return c.from === 'friends' ? game.friends : [game.place]; }
    };
  }
  var set = { win: [], special: [] };
  function load(config) { books = config.books.map(makeBook); set = config; }

  // the steps of a sticker (album.json: levels): the first wins it, each later one gives it a frame
  function levels() { return set.levels && set.levels.length ? set.levels : [{ games: 1 }]; }
  // where a sticker with this many games stands: its frame, the next step (or nothing) and whether that step is near
  function step(games) {
    var all = levels(), at = 0;
    while (at < all.length && games >= all[at].games) at++;
    var next = all[at];
    return { frame: at ? all[at - 1].frame || '' : '', next: next, near: !!next && next.games - games <= (set.near || 0) };
  }

  // "when" of a rule: every key it names fits. A list means one of these
  function fits(when, now) {
    return Object.keys(when || {}).every(function (k) { return [].concat(when[k]).indexOf(now[k]) >= 0; });
  }
  // how a sticker is won here and now ({place, group, mode}): the rules that fit, the later over the earlier
  function rule(now) {
    var out = { finish: true, onlyWinner: false, rows: 0 };
    (set.win || []).forEach(function (r) { if (fits(r.when, now)) Object.keys(r.then).forEach(function (k) { out[k] = r.then[k]; }); });
    return out;
  }
  // the places whose sticker is had, in any book of places
  function wonPlaces(storage) {
    var state = read(storage);
    return books.filter(function (b) { return b.kind === 'place'; }).reduce(function (all, b) { return all.concat(state.have[b.id]); }, []);
  }
  // the places of this world whose sticker is still to be won
  function missingPlaces(storage, world) {
    var won = wonPlaces(storage);
    return books.filter(function (b) { return b.kind === 'place'; })
      .reduce(function (all, b) { return all.concat(b.items(world).map(function (i) { return i.id; })); }, [])
      .filter(function (id) { return won.indexOf(id) < 0; });
  }
  // the sign on a special place, or nothing
  function symbol(now) {
    var found = (set.special || []).filter(function (r) { return fits(r.when, now); })[0];
    return found ? found.symbol : '';
  }

  function stored(storage, key) {
    try { return JSON.parse(storage.getItem(key)); } catch (e) { return null; }
  }
  function list(x) { return Array.isArray(x) ? x.slice() : []; }

  // have: what was collected; fresh: collected and not yet looked at; games: how many games each one has counted
  function read(storage) {
    var raw = stored(storage, KEY) || {}, state = { have: {}, fresh: {}, games: {} };
    books.forEach(function (b) {
      var have = raw.have && raw.have[b.id];
      // a device from before the album keeps what it had (legacy: the old key)
      if (!Array.isArray(have) && b.legacy) have = stored(storage, b.legacy);
      state.have[b.id] = list(have);
      state.fresh[b.id] = list(raw.fresh && raw.fresh[b.id]);
      var games = state.games[b.id] = {}, kept = (raw.games && raw.games[b.id]) || {};
      Object.keys(kept).forEach(function (id) { if (kept[id] > 0) games[id] = Math.floor(kept[id]); });
      // a sticker had from before the counting is never below the games that win it
      state.have[b.id].forEach(function (id) { games[id] = Math.max(games[id] || 0, levels()[0].games); });
    });
    return state;
  }

  function write(storage, state) {
    try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage is not available here */ }
  }

  // what a game counts. game: { place, group, mode, friends: [the people who played on this device], won: one of them won,
  // road: true when the end of the road was reached during the game, counted: true when the road already counted the place }
  // Returns one entry for every sticker counted: { book, item, games, got: won now, framed: a new frame now, news: worth a card }
  function finish(storage, world, game) {
    var state = read(storage), out = [], r = rule(game);
    if (!game.road && (!r.finish || (r.onlyWinner && !game.won))) return out;
    books.forEach(function (b) {
      if (game.counted && b.kind === 'place') return;
      var items = b.items(world);
      b.earned(game).filter(function (id, i, all) { return all.indexOf(id) === i; }).forEach(function (id) {
        var item = items.filter(function (i) { return i.id === id; })[0];
        if (!item) return;
        var had = state.have[b.id].indexOf(id) >= 0, before = step(state.games[b.id][id] || 0);
        var games = state.games[b.id][id] = (state.games[b.id][id] || 0) + 1, now = step(games);
        var got = !had && games >= levels()[0].games, framed = had && now.frame !== before.frame;
        if (got) { state.have[b.id].push(id); state.fresh[b.id].push(id); }
        out.push({ book: b, item: item, games: games, got: got, framed: framed, news: got || framed || games === 1 || now.near });
      });
    });
    if (out.length) write(storage, state);
    return out;
  }

  // the stickers of a book that are new since it was last opened; after this they are not
  function look(storage, id) {
    var state = read(storage), fresh = state.fresh[id] || [];
    if (fresh.length) { state.fresh[id] = []; write(storage, state); }
    return fresh;
  }

  // how much of a book is collected; only what exists today counts
  function count(state, book, world) {
    var items = book.items(world);
    return { have: items.filter(function (i) { return state.have[book.id].indexOf(i.id) >= 0; }).length, of: items.length };
  }

  root.RowdyAlbum = { load: load,  KEY: KEY, books: function () { return books.slice(); }, read: read, finish: finish, step: step, look: look, count: count, rule: rule, symbol: symbol, wonPlaces: wonPlaces, missingPlaces: missingPlaces };
})(globalThis);
