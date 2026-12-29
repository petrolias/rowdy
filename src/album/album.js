/* The sticker album: what a finished game collects and how it is kept. No page, no game: only a storage and a "world" that are handed in. */
(function (root) {
  'use strict';
  var KEY = 'rowdy.album', books = [];

  // a book: { id, title, look, tint, play, why, how, shadow, byName, legacy, items(world), earned(game) }. See README.md
  function addBook(book) { books.push(book); }

  function stored(storage, key) {
    try { return JSON.parse(storage.getItem(key)); } catch (e) { return null; }
  }
  function list(x) { return Array.isArray(x) ? x.slice() : []; }

  // have: what was collected; fresh: collected and not yet looked at
  function read(storage) {
    var raw = stored(storage, KEY) || {}, state = { have: {}, fresh: {} };
    books.forEach(function (b) {
      var have = raw.have && raw.have[b.id];
      // a device from before the album keeps what it had (legacy: the old key)
      if (!Array.isArray(have) && b.legacy) have = stored(storage, b.legacy);
      state.have[b.id] = list(have);
      state.fresh[b.id] = list(raw.fresh && raw.fresh[b.id]);
    });
    return state;
  }

  function write(storage, state) {
    try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage is not available here */ }
  }

  // called when a game is finished. game: { place, friends: [ids of the people who played on this device] }
  function finish(storage, world, game) {
    var state = read(storage), won = [];
    books.forEach(function (b) {
      var items = b.items(world);
      b.earned(game).forEach(function (id) {
        var item = items.filter(function (i) { return i.id === id; })[0];
        if (!item || state.have[b.id].indexOf(id) >= 0) return;
        state.have[b.id].push(id);
        state.fresh[b.id].push(id);
        won.push({ book: b, item: item });
      });
    });
    if (won.length) write(storage, state);
    return won;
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

  // the one sticker to go for now: the first missing one of the book that is nearest to full. null: nothing is missing
  function goal(state, world) {
    var best = null, part = -1;
    books.forEach(function (b) {
      var n = count(state, b, world);
      if (n.have >= n.of || n.have / n.of <= part) return;
      part = n.have / n.of;
      best = { book: b, item: b.items(world).filter(function (i) { return state.have[b.id].indexOf(i.id) < 0; })[0] };
    });
    return best;
  }

  root.RowdyAlbum = { goal: goal,  KEY: KEY, addBook: addBook, books: function () { return books.slice(); }, read: read, finish: finish, look: look, count: count };
})(globalThis);
