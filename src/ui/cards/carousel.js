/* A carousel of choice cards: one in the middle, the one before and after at its sides. It knows nothing about what it shows (README.md). */
(function () {
  'use strict';

  var last = {}; // where each carousel stood, so a card drawn again still moves from there

  function make(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tag === 'button') e.type = 'button';
    if (parent) parent.appendChild(e);
    return e;
  }

  // how far card i is from the one in the middle, going the shorter way round; of two cards, each keeps its own side
  function offset(i, at, n) {
    var d = i - at;
    if (n < 3) return d;
    d = (d % n + n) % n;
    return d > n / 2 ? d - n : d;
  }

  function place(card, d, look, flat) {
    var side = d < 0 ? -1 : d > 0 ? 1 : 0, far = Math.abs(d) > 1;
    var t = 'translate(' + side * look.shift + '%,' + (side ? look.drop : 0) + 'px)';
    if (side && !flat) t += ' perspective(600px) rotateY(' + -side * look.turn + 'deg) rotate(' + side * look.spin + 'deg)';
    if (side) t += ' scale(' + look.scale + ')';
    card.style.transform = t;
    card.style.opacity = far ? 0 : side ? look.fade : 1;
    card.style.zIndex = far ? 0 : side ? 1 : 2;
    card.style.visibility = far ? 'hidden' : 'visible';
    var face = card.querySelector('.pickface') || card, panel = card.querySelector('.panel');
    face.tabIndex = side ? -1 : 0;
    face.setAttribute('aria-pressed', String(!side));
    if (panel) panel.inert = !!side; // at the side it is only seen: a tap brings the card to the middle
  }

  /* One card: a button. With add, its own controls stand on it under the face, so the card is a box that holds the button
   * (a button cannot hold buttons). Returns { card, face }. */
  function cardOf(parent, picture, name, add, under) {
    var card = make(add ? 'div' : 'button', add ? 'pick holds' : 'pick', parent), face = add ? make('button', 'pickface', card) : card;
    make('span', 'pic', face).innerHTML = picture;
    if (name) make('b', '', face).textContent = name;
    if (under) make('span', 'card-skills', face).innerHTML = under;
    if (add) add(make('div', 'panel', card));
    return { card: card, face: face };
  }
  function inPanel(e) { return !!e.target.closest('.panel'); }

  /* o: { name, items: [{ id, picture, label, add(panel) }], at: id, data: the attribute that says the id, look: a style of cards.json,
   *      motion, width, names, arrows, dots, labels: { prev, next }, move(id): another card came to the middle,
   *      tap(id): the middle card was tapped } */
  function carousel(parent, o) {
    var items = o.items, n = items.length, at = 0;
    items.forEach(function (item, i) { if (item.id === o.at) at = i; });
    var flat = !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var root = make('div', 'carousel ' + o.name + '-carousel', parent), stage = make('div', 'stage', root), dragged = false;
    stage.style.setProperty('--ms', (flat ? 0 : o.motion.ms) + 'ms');
    root.style.setProperty('--wide', o.width + 'px');
    var from = last[o.name] !== undefined && last[o.name] < n ? last[o.name] : at;
    last[o.name] = at;

    function step(by) { var to = items[(at + by + n) % n]; if (to.id !== items[at].id) o.move(to.id); }

    var cards = items.map(function (item, i) {
      var named = o.names && !item.noWord, made = cardOf(stage, item.picture, named ? item.label : '', item.add, item.under), b = made.card;
      made.face.setAttribute(o.data, item.id);
      made.face.setAttribute('data-at', item.id);
      if (!named) made.face.setAttribute('aria-label', item.label);
      place(b, offset(i, from, n), o.look, flat);
      b.addEventListener('click', function (e) {
        if (dragged || inPanel(e)) return;
        if (i === at) o.tap(item.id); else o.move(item.id);
      });
      b.addEventListener('keydown', function (e) {
        if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || inPanel(e)) return;
        e.preventDefault();
        e.stopPropagation();
        step(e.key === 'ArrowLeft' ? -1 : 1);
      });
      return b;
    });
    if (from !== at) {
      void stage.offsetWidth; // the old places are drawn first, then they move
      cards.forEach(function (b, i) { place(b, offset(i, at, n), o.look, flat); });
    }

    var x = null;
    stage.addEventListener('pointerdown', function (e) { x = e.clientX; dragged = false; });
    stage.addEventListener('pointercancel', function () { x = null; });
    stage.addEventListener('pointerup', function (e) {
      if (x === null) return;
      var by = e.clientX - x;
      x = null;
      if (Math.abs(by) < o.motion.swipe) return;
      dragged = true;
      step(by < 0 ? 1 : -1);
    });

    if (n < 2) return root;
    if (o.arrows) [['prev', -1, '\u2039'], ['next', 1, '\u203a']].forEach(function (a) {
      var b = make('button', 'arrow ' + a[0], root);
      b.textContent = a[2];
      b.setAttribute('aria-label', o.labels[a[0]]);
      b.setAttribute('data-at', o.name + '-' + a[0]);
      b.addEventListener('click', function () { step(a[1]); });
    });
    if (o.dots) {
      var dots = make('div', 'spots', root);
      items.forEach(function (item, i) { make('i', i === at ? 'on' : '', dots); });
    }
    return root;
  }

  carousel.card = cardOf; // a grid draws the same card
  globalThis.RowdyCarousel = carousel;
})();
