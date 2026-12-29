/* The album on the screen: the books, one book open, what was just won, and the goal before a game.
 * It reaches the game only through the "host" handed to it (ui/page/29-album.js). */
(function () {
  'use strict';
  var A = globalThis.RowdyAlbum, Art = globalThis.RowdyAlbumArt;
  var COLOURS = ['#FFD93D', '#F78FC4', '#7EE0C0', '#9FC4E8', '#FF9D86'], WAIT_MS = 1200;
  var card = null, chip = null, timer = 0;

  function still() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  // a burst of paper from the middle of a node; plain decoration, never in the way
  function confetti(node, howMany) {
    if (still() || !node.animate) return;
    var r = node.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (var i = 0; i < howMany; i++) {
      var bit = document.body.appendChild(document.createElement('i'));
      bit.className = 'confetti-bit';
      bit.setAttribute('aria-hidden', 'true');
      bit.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:' + COLOURS[i % COLOURS.length];
      var turn = i * 2.4, far = 50 + (i * 37) % 100, dx = Math.cos(turn) * far, dy = Math.sin(turn) * far - 60;
      var fly = bit.animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(220deg)', offset: 0.45 },
        { transform: 'translate(' + dx * 1.2 + 'px,' + (dy + 190) + 'px) rotate(520deg)', opacity: 0 }], { duration: 1100, easing: 'ease-out' });
      fly.onfinish = bit.remove.bind(bit);
    }
  }

  function hop(node) {
    node.classList.remove('hop');
    void node.offsetWidth;
    node.classList.add('hop');
  }

  function head(host, sheet, title) {
    var h = host.el('h2', '', sheet, title);
    h.id = 'sheetTitle';
    host.closeX(sheet, h);
  }

  function found(host, parent, n) { host.el('p', 'howmany', parent, 'Found ' + n.have + ' of ' + n.of); }

  /* ---------- the card over everything: a sticker, what it is, and one big button ---------- */

  function close() {
    clearTimeout(timer);
    if (card) card.remove();
    card = null;
  }

  // opt: { over, title, book, item, got, line, count, button, press }
  function show(host, opt) {
    close();
    card = host.el('div', 'album-card', opt.over);
    var box = host.el('div', 'box', card);
    box.setAttribute('role', 'dialog');
    host.el('h2', '', box, opt.title);
    var art = host.el('div', 'big ' + (opt.got ? 'stuck' : 'empty ' + opt.book.shadow), box);
    art.innerHTML = opt.item.art();
    host.el('b', 'name', box, opt.item.name);
    var where = host.el('p', 'where', box);
    host.el('span', '', where, opt.book.title);
    host.el('span', '', where, opt.count.have + ' / ' + opt.count.of);
    host.el('p', 'line', box, opt.line);
    var go = host.button('btn ink wide', box, opt.button);
    go.addEventListener('click', opt.press);
    go.focus({ preventScroll: true });
    return art;
  }

  // the stickers just won, one card each, so a child sees what it was and why
  function celebrate(host, won) {
    close();
    var at = 0;
    function next() {
      var w = won[at], state = A.read(host.storage), last = at === won.length - 1;
      var art = show(host, { over: document.body, title: 'New sticker!', book: w.book, item: w.item, got: true,
        line: w.book.why.replace('{0}', w.why), count: A.count(state, w.book, host.world()), button: last ? 'Got it' : 'Next',
        press: function () { at++; if (last) close(); else next(); } });
      confetti(art, 40);
      host.sound('win');
    }
    if (won.length) timer = setTimeout(next, WAIT_MS);
  }

  // a sticker that is still missing: how to win it, and a button that starts that very game
  function offer(host, b, item) {
    var state = A.read(host.storage);
    var art = show(host, { over: host.over(), title: 'Next goal', book: b, item: item, got: false, line: b.how,
      count: A.count(state, b, host.world()), button: 'Play', press: function () { close(); host.play(b.play, item.id); } });
    hop(art);
    card.addEventListener('click', function (e) { if (e.target === card) close(); });
  }

  /* ---------- the book pages ---------- */

  function sticker(host, parent, b, item, got, fresh) {
    var li = host.el('li', (got ? 'stuck' : 'empty ' + b.shadow) + (fresh ? ' fresh' : ''), parent);
    var tap = host.button('tap', li);
    var art = host.el('span', 'art', tap);
    art.innerHTML = item.art();
    host.el('b', '', tap, item.name);
    tap.addEventListener('click', function () {
      if (!got) { offer(host, b, item); return; }
      hop(art);
      confetti(art, 24);
      host.sound('item');
    });
  }

  // somebody peeks out of each book: the last one won, or the shadow of the first one
  function cover(host, parent, b, state, world) {
    var items = b.items(world), mine = items.filter(function (i) { return state.have[b.id].indexOf(i.id) >= 0; });
    var who = mine[mine.length - 1] || items[0];
    var box = host.el('span', 'cover', parent);
    if (who) host.el('span', 'peek' + (mine.length ? '' : ' empty ' + b.shadow), box).innerHTML = who.art();
    host.el('span', 'pages', box).innerHTML = Art.openBook(b.tint);
  }

  // the books side by side, each with how much is in it, and on top the one thing to go for
  function bookcase(host, sheet, at) {
    var world = host.world(), state = A.read(host.storage);
    close();
    sheet.textContent = '';
    head(host, sheet, 'Album');
    var all = A.books().map(function (b) { return A.count(state, b, world); });
    found(host, sheet, { have: all.reduce(function (s, n) { return s + n.have; }, 0), of: all.reduce(function (s, n) { return s + n.of; }, 0) });
    var goal = A.goal(state, world);
    if (goal) {
      var next = host.button('goal', sheet);
      host.el('span', 'art empty ' + goal.book.shadow, next).innerHTML = goal.item.art();
      var words = host.el('span', 'words', next);
      host.el('small', '', words, 'Next goal');
      host.el('b', '', words, goal.item.name);
      host.el('span', 'go', next, 'Play');
      next.addEventListener('click', function () { offer(host, goal.book, goal.item); });
    }
    var row = host.el('div', 'books', sheet), focus = null;
    A.books().forEach(function (b) {
      var n = A.count(state, b, world), open = host.button('book', row);
      open.setAttribute('data-book', b.id);
      cover(host, open, b, state, world);
      host.el('b', '', open, b.title);
      host.el('small', '', open, n.have + ' / ' + n.of);
      if (state.fresh[b.id].length) host.el('i', 'dot', open);
      open.addEventListener('click', function () { page(host, sheet, b); });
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
  }

  // before a game: a gift and the shadow of what this place gives, if it is still missing. No words, no press
  function goal(host, place) {
    if (chip) chip.remove();
    chip = null;
    if (!place) return;
    var world = host.world(), state = A.read(host.storage);
    A.books().filter(function (b) { return b.play === 'place'; }).forEach(function (b) {
      var item = b.items(world).filter(function (i) { return i.id === place; })[0];
      if (chip || !item || state.have[b.id].indexOf(place) >= 0) return;
      chip = host.el('div', 'album-goal', document.body);
      chip.setAttribute('aria-hidden', 'true');
      host.el('span', 'gift', chip).innerHTML = Art.gift;
      host.el('span', 'art empty ' + b.shadow, chip).innerHTML = item.art();
      host.el('b', '', chip, '?');
    });
  }

  globalThis.RowdyAlbumScreen = { open: open, celebrate: celebrate, goal: goal, close: close };
})();
