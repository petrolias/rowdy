/* The album on the screen: all its books, one book open, and the new stickers after a game.
 * It reaches the game only through the "host" handed to it (ui/page/29-album.js). */
(function () {
  'use strict';
  var A = globalThis.RowdyAlbum, SHOWN_MS = 4500, banner = null, timer = 0;

  function sticker(host, parent, item, got, shadow, fresh) {
    var li = host.el('li', (got ? 'stuck' : 'empty ' + shadow) + (fresh ? ' fresh' : ''), parent);
    host.el('span', 'art', li).innerHTML = item.art();
    host.el('b', '', li, item.name);
  }

  function head(host, card, title) {
    var h = host.el('h2', '', card, title);
    h.id = 'sheetTitle';
    host.closeX(card, h);
  }

  function found(host, card, n) { host.el('p', 'howmany', card, 'Found ' + n.have + ' of ' + n.of); }

  // the books side by side, each with how much is in it
  function bookcase(host, card, at) {
    var world = host.world(), state = A.read(host.storage);
    card.textContent = '';
    head(host, card, 'Album');
    var all = A.books().map(function (b) { return A.count(state, b, world); });
    found(host, card, { have: all.reduce(function (s, n) { return s + n.have; }, 0), of: all.reduce(function (s, n) { return s + n.of; }, 0) });
    var row = host.el('div', 'books', card), focus = null;
    A.books().forEach(function (b) {
      var n = A.count(state, b, world), cover = host.button('book', row);
      cover.setAttribute('data-book', b.id);
      host.el('span', 'cover', cover).innerHTML = b.cover;
      host.el('b', '', cover, b.title);
      host.el('small', '', cover, n.have + ' / ' + n.of);
      if (state.fresh[b.id].length) host.el('i', 'dot', cover);
      cover.addEventListener('click', function () { page(host, card, b); });
      if (b.id === at || !focus) focus = cover;
    });
    card.scrollTop = 0;
    focus.focus({ preventScroll: true });
  }

  // one book, open: what is in it in colour, the rest as shadows
  function page(host, card, b) {
    var world = host.world(), state = A.read(host.storage), n = A.count(state, b, world), fresh = A.look(host.storage, b.id);
    var items = b.items(world);
    if (b.byName) items.sort(function (x, y) { return host.compare(x.name, y.name); });
    card.textContent = '';
    head(host, card, b.title);
    var back = host.button('btn small back', card, 'Back');
    back.addEventListener('click', function () { bookcase(host, card, b.id); });
    found(host, card, n);
    var grid = host.el('ul', 'stickers' + (b.look ? ' ' + b.look : ''), card);
    items.forEach(function (i) { sticker(host, grid, i, state.have[b.id].indexOf(i.id) >= 0, b.shadow, fresh.indexOf(i.id) >= 0); });
    card.scrollTop = 0;
    back.focus({ preventScroll: true });
  }

  function open(host, opener) {
    var card = host.sheet(opener);
    card.className = 'card album';
    bookcase(host, card);
  }

  function clear() {
    clearTimeout(timer);
    if (banner) banner.remove();
    banner = null;
  }

  // the stickers just won drop in over the end screen; they take no press and leave by themselves
  function celebrate(host, won) {
    clear();
    if (!won.length) return;
    banner = host.el('div', 'album-won', document.body);
    banner.setAttribute('role', 'status');
    host.el('p', '', banner, 'New sticker!');
    var row = host.el('ul', 'stickers', banner);
    won.forEach(function (w) { sticker(host, row, w.item, true, w.book.shadow, false); });
    timer = setTimeout(clear, SHOWN_MS);
  }

  globalThis.RowdyAlbumScreen = { open: open, celebrate: celebrate, clear: clear };
})();
