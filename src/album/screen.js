/* The album on the screen: the books, one book open, the road to a sticker during a game, and what was won.
 * It reaches the game only through the "host" handed to it (ui/page/29-album.js); the effects are the app's own. */
(function () {
  'use strict';
  var A = globalThis.RowdyAlbum, Art = globalThis.RowdyAlbumArt, WAIT_MS = 1200;
  var card = null, road = null, chip = null, timer = 0;

  function head(host, sheet, title) {
    var h = host.el('h2', '', sheet, title);
    h.id = 'sheetTitle';
    host.closeX(sheet, h);
  }

  function found(host, parent, n) { host.el('p', 'howmany', parent, 'Found ' + n.have + ' of ' + n.of); }

  /* ---------- the big card: a sticker, what it is, and one button ---------- */

  function close() {
    clearTimeout(timer);
    if (card) card.remove();
    if (chip) chip.remove();
    card = chip = null;
  }

  // the sign of a special place, on its sticker
  function mark(host, parent, b, item) {
    var sign = b.kind === 'place' ? A.symbol({ place: item.id, group: item.group }) : '';
    if (sign) host.el('i', 'mark', parent, sign);
  }

  // opt: { over, title, book, item, line, button, press }
  function show(host, opt) {
    close();
    card = host.el('div', 'album-card', opt.over);
    var box = host.el('div', 'album-box', card);
    box.setAttribute('role', 'dialog');
    host.popIn(box);
    if (opt.title) host.el('h2', '', box, opt.title);
    var art = host.el('div', 'big', box);
    art.innerHTML = opt.item.art();
    mark(host, box, opt.book, opt.item);
    host.el('b', 'name', box, opt.item.name);
    var n = A.count(A.read(host.storage), opt.book, host.world()), where = host.el('p', 'where', box);
    host.el('span', '', where, opt.book.title);
    host.el('span', '', where, n.have + ' / ' + n.of);
    if (opt.line) host.el('p', 'line', box, opt.line);
    var go = host.button('btn ink wide', box, opt.button);
    go.addEventListener('click', function () { opt.press(art); });
    go.focus({ preventScroll: true });
    if (opt.book.effect) host.effect(opt.book.effect, art, 24);
    host.sound('win');
    return art;
  }

  // the last sticker flies into the album's own button, so a child learns where it went
  function intoTheAlbum(host, art) {
    var from = art.cloneNode(true);
    art.parentNode.replaceChild(from, art);
    var target = host.el('div', 'album-chip', document.body);
    target.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true">' + Art.button + '</svg>';
    host.fly(from, target, function () {
      host.hop(target);
      host.confetti(target, 16);
      setTimeout(function () { if (chip === target) { target.remove(); chip = null; } }, 900);
    });
    if (card) card.remove();
    card = null;
    chip = target;
  }

  // the stickers just won, one card each, so a child sees what it was and why. won: [{ book, item, why }]
  function celebrate(host, won) {
    close();
    var at = 0;
    function next() {
      var w = won[at], last = at === won.length - 1;
      host.balloons(9);
      var n = A.count(A.read(host.storage), w.book, host.world());
      var art = show(host, { over: document.body, title: 'New sticker!', book: w.book, item: w.item, line: w.book.why.replace('{0}', w.why),
        button: last ? 'Got it' : 'Next', press: function (shown) { at++; if (last) intoTheAlbum(host, shown); else next(); } });
      host.confetti(art, 40);
      if (n.have >= n.of) host.effect(host.fullBookEffect, art, 36);
    }
    if (won.length) timer = setTimeout(next, WAIT_MS);
  }

  /* ---------- the road during a game ---------- */

  function endRoad() {
    if (road) road.box.remove();
    road = null;
  }

  // the sticker of this place, if it is still to be won: it walks towards its frame as rows are cleared
  function startRoad(host, place) {
    if (road && road.place === place && road.box.isConnected) return;
    endRoad();
    var world = host.world(), state = A.read(host.storage);
    A.books().filter(function (b) { return b.kind === 'place'; }).forEach(function (b) {
      var item = b.items(world).filter(function (i) { return i.id === place; })[0];
      if (road || !item || state.have[b.id].indexOf(place) >= 0) return;
      var box = host.el('div', 'album-road', host.roadAt());
      box.setAttribute('aria-hidden', 'true');
      road = { place: place, box: box, done: false, fill: host.el('i', 'fill', box), who: host.el('span', 'who', box) };
      road.who.innerHTML = item.art();
      host.el('span', 'end', box).innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' + Art.button + '</svg>';
    });
  }

  // part: 0 to 1 of the way. At the end win() is called once; true from it means the sticker was won now
  function walk(host, part, win) {
    if (!road || road.done) return;
    var p = Math.min(1, part);
    road.fill.style.width = p * 100 + '%';
    road.who.style.left = 'calc(' + p + ' * (100% - 34px))';
    if (p > 0) host.hop(road.who);
    if (p < 1) return;
    road.done = true;
    if (!win()) return;
    host.confetti(road.who, 30);
    host.sound('item');
    host.el('b', 'said', road.box, 'New sticker!');
  }

  /* ---------- the books ---------- */

  function sticker(host, parent, b, item, got, fresh) {
    var li = host.el('li', (got ? 'stuck' : 'empty ' + b.shadow) + (fresh ? ' fresh' : ''), parent);
    var tap = host.button('tap', li);
    var art = host.el('span', 'art', tap);
    art.innerHTML = item.art();
    var name = host.el('b', '', tap, item.name);
    mark(host, li, b, item);
    if (fresh) host.popIn(art);
    tap.addEventListener('click', function () {
      if (!got) { // the shadow answers: how to win it
        host.wiggle(art);
        host.setText(name, b.how);
        host.sound('tick');
        return;
      }
      show(host, { over: host.over(), book: b, item: item, button: 'Close', press: close });
      card.addEventListener('click', function (e) { if (e.target === card) close(); });
    });
  }

  // the books side by side, each with how much is in it
  function bookcase(host, sheet, at) {
    var world = host.world(), state = A.read(host.storage);
    close();
    sheet.textContent = '';
    head(host, sheet, 'Album');
    var all = A.books().map(function (b) { return A.count(state, b, world); });
    found(host, sheet, { have: all.reduce(function (s, n) { return s + n.have; }, 0), of: all.reduce(function (s, n) { return s + n.of; }, 0) });
    var row = host.el('div', 'books', sheet), focus = null;
    A.books().forEach(function (b) {
      var n = A.count(state, b, world), open = host.button('book', row);
      open.setAttribute('data-book', b.id);
      host.el('span', 'cover', open).innerHTML = Art.covers[b.cover];
      host.el('b', '', open, b.title);
      host.el('small', '', open, n.have + ' / ' + n.of);
      if (state.fresh[b.id].length) host.el('i', 'dot', open);
      open.addEventListener('click', function () { host.confetti(open, 30); page(host, sheet, b); });
      if (b.id === at || !focus) focus = open;
    });
    sheet.scrollTop = 0;
    focus.focus({ preventScroll: true });
  }

  // one book, open: what is in it in colour, the rest as shadows
  function page(host, sheet, b) {
    var world = host.world(), state = A.read(host.storage), n = A.count(state, b, world), fresh = A.look(host.storage, b.id);
    var items = b.items(world);
    host.changed();
    if (b.byName) items.sort(function (x, y) { return host.compare(x.name, y.name); });
    sheet.textContent = '';
    head(host, sheet, b.title);
    var back = host.button('btn small back', sheet, 'Back');
    back.addEventListener('click', function () { bookcase(host, sheet, b.id); });
    found(host, sheet, n);
    var grid = host.el('ul', 'stickers' + (b.look ? ' ' + b.look : ''), sheet);
    items.forEach(function (i) { sticker(host, grid, b, i, state.have[b.id].indexOf(i.id) >= 0, fresh.indexOf(i.id) >= 0); });
    sheet.scrollTop = 0;
    back.focus({ preventScroll: true });
  }

  function open(host, opener) {
    var sheet = host.sheet(opener);
    sheet.className = 'card album';
    bookcase(host, sheet);
    host.confetti(sheet.querySelector('h2'), 30);
  }

  globalThis.RowdyAlbumScreen = { open: open, celebrate: celebrate, startRoad: startRoad, walk: walk, endRoad: endRoad, close: close };
})();
