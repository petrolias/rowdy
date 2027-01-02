/* The album on the screen: the books, one book open, the road to a sticker during a game, and what was won.
 * It reaches the game only through the "host" handed to it (ui/app/modules.js); the effects are the app's own. */
(function () {
  'use strict';
  var A = globalThis.RowdyAlbum, Art = globalThis.RowdyAlbumArt, WAIT_MS = 1200;
  var card = null, road = null, chip = null, timer = 0;

  // back: inside a book the X goes back to the books, not out of the album
  function head(host, sheet, title, back) {
    return host.closeX(sheet, host.sheetTitle(sheet, title), back);
  }

  function found(host, parent, n) { host.el('p', 'howmany', parent, 'Found ' + n.have + ' of ' + n.of); }

  /* ---------- the big card: a sticker, what it is, and one button ---------- */

  function close() {
    clearTimeout(timer);
    if (card) card.remove();
    if (chip) chip.remove();
    card = chip = null;
  }

  // the frame a sticker has earned, on the box that holds its picture
  function frame(host, art, id) {
    if (!id) return;
    art.classList.add('lv-' + id);
    if (id !== 'sparkle') return;
    var sparks = host.el('i', 'sparks', art);
    for (var i = 0; i < 4; i++) host.el('i', '', sparks).innerHTML = Art.spark;
  }

  // what is still needed for the next step, in words
  function need(host, parent, games) {
    var s = A.step(games);
    if (s.next) host.el('p', 'need', parent, s.next.need.replace('{0}', s.next.games - games));
  }

  // the way to the next step of a sticker: a small bar and the count. Nothing at the last step.
  // With words, what is needed is also said
  function progress(host, parent, games, words) {
    var s = A.step(games);
    if (!s.next) return;
    var box = host.el('span', 'album-progress', parent), track = host.el('span', 'meter', box);
    host.el('i', '', track).style.width = games / s.next.games * 100 + '%';
    host.el('small', '', box, games + ' / ' + s.next.games);
    if (words) need(host, parent, games);
  }

  // the same on the big card, for a child who does not read: a ring that fills, the next frame in it, and the
  // two numbers. The words of what is needed are kept for a screen reader. Nothing at the last step
  function goal(host, parent, games) {
    var s = A.step(games);
    if (!s.next) return;
    var box = host.el('div', 'album-goal', parent), ring = host.el('span', 'ring', box);
    ring.style.setProperty('--part', games / s.next.games * 100 + '%');
    host.el('i', s.next.frame ? 'lv-' + s.next.frame : '', ring).textContent = '\u2605';
    var count = host.el('span', 'goal-count', box);
    host.el('b', '', count, String(games));
    host.el('small', '', count, '/ ' + s.next.games);
    need(host, box, games);
  }

  function gamesOf(host, b, item) { return A.read(host.storage).games[b.id][item.id] || 0; }

  // the sign of a special place, on its sticker
  function mark(host, parent, b, item) {
    var sign = b.kind === 'place' ? A.symbol({ place: item.id, group: item.group }) : '';
    if (sign) host.el('i', 'mark', parent, sign);
  }

  // opt: { over, title, book, item, missing, line, button, quiet, press }. missing: still to be won, so a shadow and no
  // cheering. quiet: the button is not seen (a tap beside the card closes it), only keys and a screen reader meet it
  function show(host, opt) {
    close();
    card = host.el('div', 'popcard album-card', opt.over);
    var box = host.el('div', 'popbox album-box frame-window', card);
    box.setAttribute('role', 'dialog');
    host.popIn(box);
    if (opt.title) host.el('h2', '', box, opt.title);
    var art = host.el('div', 'big frame-window' + (opt.missing ? ' missing ' + opt.book.shadow : ''), box);
    art.innerHTML = opt.item.art();
    var games = gamesOf(host, opt.book, opt.item);
    frame(host, art, A.step(games).frame);
    mark(host, box, opt.book, opt.item);
    host.el('b', 'name', box, opt.item.name);
    goal(host, box, games);
    if (opt.line) host.el('p', 'line', box, opt.line);
    var go = host.button('btn ink wide' + (opt.quiet ? ' quiet' : ''), box, opt.button);
    go.addEventListener('click', function () { opt.press(art); });
    go.focus({ preventScroll: true });
    if (opt.book.effect && !opt.missing) host.effect(opt.book.effect, art, 24);
    host.sound(opt.missing ? 'tick' : 'win');
    return art;
  }

  // the last sticker flies into the album's own button, so a child learns where it went
  function intoTheAlbum(host, art) {
    var from = art.cloneNode(true);
    art.parentNode.replaceChild(from, art);
    var target = host.el('div', 'album-chip frame-window', document.body);
    target.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true">' + Art.button + '</svg>';
    host.fly(from, target, function () {
      host.hop(target);
      host.confetti(40);
      setTimeout(function () { if (chip === target) { target.remove(); chip = null; } }, 900);
    });
    if (card) card.remove();
    card = null;
    chip = target;
  }

  // one card for all that moved on and won nothing yet: how far each one is from its next step
  function closer(host, list) {
    close();
    card = host.el('div', 'popcard album-card', document.body);
    var box = host.el('div', 'popbox album-box frame-window', card);
    box.setAttribute('role', 'dialog');
    host.popIn(box);
    host.el('h2', '', box, 'Getting closer!');
    var rows = host.el('ul', 'closer', box), state = A.read(host.storage);
    list.forEach(function (w) {
      var had = state.have[w.book.id].indexOf(w.item.id) >= 0, li = host.el('li', had ? '' : 'missing ' + w.book.shadow, rows);
      var art = host.el('span', 'mini', li);
      art.innerHTML = w.item.art();
      if (had) frame(host, art, A.step(w.games).frame);
      var text = host.el('span', 'text', li);
      host.el('b', '', text, w.item.name);
      progress(host, text, w.games, true);
    });
    var go = host.button('btn ink wide', box, 'Got it');
    go.addEventListener('click', close);
    go.focus({ preventScroll: true });
    host.sound('tick');
  }

  // after a game: a card for each new sticker or frame, so a child sees what it was and why, and one for what is near.
  // done: the entries of RowdyAlbum.finish, each with "why"
  function celebrate(host, done) {
    close();
    var won = done.filter(function (w) { return w.got || w.framed; });
    var near = done.filter(function (w) { return !w.got && !w.framed && w.news; });
    var at = 0;
    function next() {
      var w = won[at];
      if (!w) return closer(host, near);
      var last = at === won.length - 1 && !near.length;
      host.balloons(9);
      var n = A.count(A.read(host.storage), w.book, host.world());
      var art = show(host, { over: document.body, title: w.got ? 'New sticker!' : 'New frame!', book: w.book, item: w.item, line: w.book.why.replace('{0}', w.why),
        button: last ? 'Got it' : 'Next', press: function (shown) {
          at++;
          if (last) intoTheAlbum(host, shown); else next();
        } });
      host.confetti(90);
      if (w.got && n.have >= n.of) host.effect(host.fullBookEffect, art, 36);
    }
    if (won.length || near.length) timer = setTimeout(next, WAIT_MS);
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

  // part: 0 to 1 of the way. At the end reach() is called once; it returns the entry of the place that was counted
  function walk(host, part, reach) {
    if (!road || road.done) return;
    var p = Math.min(1, part);
    road.fill.style.width = p * 100 + '%';
    road.who.style.left = 'calc(' + p + ' * (100% - ' + road.who.offsetWidth + 'px))';
    if (p > 0) host.hop(road.who);
    if (p < 1) return;
    road.done = true;
    var w = reach();
    if (!w) return;
    if (w.got) host.confetti(60);
    host.sound(w.got ? 'item' : 'tick');
    if (w.got) host.el('b', 'said', road.box, 'New sticker!');
    else host.el('b', 'said', road.box, w.games + ' / ' + A.step(w.games).next.games);
  }

  /* ---------- the books ---------- */

  function sticker(host, parent, b, item, got, fresh, games) {
    var li = host.el('li', (got ? 'stuck' : 'empty ' + b.shadow) + (fresh ? ' fresh' : ''), parent);
    var tap = host.button('tap', li);
    var art = host.el('span', 'art', tap);
    art.innerHTML = item.art();
    if (got) frame(host, art, A.step(games).frame);
    host.el('b', '', tap, item.name);
    if (games) progress(host, tap, games);
    mark(host, li, b, item);
    if (fresh) host.popIn(art);
    // a tap opens the big card: a sticker you have, or a shadow with how to win it
    tap.addEventListener('click', function () {
      show(host, { over: host.over(), book: b, item: item, missing: !got, line: got ? '' : b.how, button: 'Close', quiet: true, press: close });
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
      host.el('span', 'cover', open).innerHTML = Art.covers[b.cover](b.items(world));
      host.el('b', '', open, b.title);
      var how = host.el('span', 'album-tally', open);
      // any sticker at all is seen on the bar, however big the book
      host.el('i', '', host.el('span', 'meter', how)).style.width = (n.have ? Math.max(6, n.have / n.of * 100) : 0) + '%';
      host.el('small', '', how, n.have + ' / ' + n.of);
      if (state.fresh[b.id].length) host.el('i', 'dot', open);
      open.addEventListener('click', function () { host.confetti(45); page(host, sheet, b); });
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
    var x = head(host, sheet, b.title, function () { bookcase(host, sheet, b.id); });
    found(host, sheet, n);
    var grid = host.el('ul', 'stickers' + (b.look ? ' ' + b.look : ''), sheet);
    items.forEach(function (i) { sticker(host, grid, b, i, state.have[b.id].indexOf(i.id) >= 0, fresh.indexOf(i.id) >= 0, state.games[b.id][i.id] || 0); });
    sheet.scrollTop = 0;
    // a book listed A to Z gets the letters beside it, as the countries of "Where?" do
    if (b.byName) host.letterBar(sheet, grid.children, items.map(function (i) { return i.name; }));
    x.focus({ preventScroll: true });
  }

  function open(host, opener) {
    var sheet = host.sheet(opener);
    sheet.className = 'card album';
    bookcase(host, sheet);
    host.confetti(45);
  }

  globalThis.RowdyAlbumScreen = { open: open, celebrate: celebrate, startRoad: startRoad, walk: walk, endRoad: endRoad, close: close };
})();
