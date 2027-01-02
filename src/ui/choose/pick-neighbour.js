/* choosing a character, and the little show they give */

  function calm() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  // small copies of the character's sign that fly out from behind it
  function burst(id) {
    var c = Cast.get(id), s = '<svg class="burst" viewBox="0 0 120 120" aria-hidden="true">';
    for (var k = 0; k < 8; k++) {
      s += '<g style="--a:' + (k * 45 + 12) + 'deg"><path transform="translate(49.200 49.200) scale(.9)" d="' + Cast.symbol(id).d + '" fill="' + (k % 2 ? c.light : c.color) +
        '" fill-rule="evenodd" stroke="' + RowdyInk + '" stroke-width="2.4" stroke-linejoin="round"/></g>';
    }
    return s + '</svg>';
  }

  // Everybody has three moves: their own, and two more. Each tap shows the next one.
  var MORE_MOVES = {
    moon: ['flip', 'balloon'], volta: ['spin', 'moonwalk'], clover: ['triple', 'peekaboo'], fish: ['flip', 'dance'],
    yiayia: ['dance', 'spin'], robo: ['peekaboo', 'moonwalk'], yeti: ['balloon', 'triple'], spike: ['cartwheel', 'dance'],
    octi: ['spin', 'balloon'], donut: ['triple', 'peekaboo'], kiki: ['cartwheel', 'flip'], zumzo: ['peekaboo', 'spin'],
    bruno: ['moonwalk', 'cartwheel'], rita: ['dance', 'flip'], gus: ['balloon', 'moonwalk'], lola: ['cartwheel', 'triple'],
    tex: ['triple', 'spin'], tiny: ['flip', 'dance'], poop: ['peekaboo', 'dance'],
    zizela: ['balloon', 'dance'], mizabu: ['flip', 'peekaboo'], famimu: ['cartwheel', 'balloon'], klak: ['spin', 'triple'],
    kaseris: ['flip', 'dance'],
    pikilo: ['peekaboo', 'spin'], kaltsina: ['dance', 'triple'], pikpok: ['flip', 'cartwheel'],
    tokso: ['balloon', 'dance'], sbouro: ['cartwheel', 'moonwalk'], fotis: ['triple', 'peekaboo']
  }, taken = {};
  function moveOf(id) {
    taken[id] = taken[id] === undefined ? 0 : (taken[id] + 1) % 3;
    return taken[id] && MORE_MOVES[id] ? 'x-' + MORE_MOVES[id][taken[id] - 1] : id;
  }

  // the chosen neighbour does one of its moves, then `done` runs
  function perform(face, id, done) {
    if (calm()) { done(); return; }
    face.innerHTML = burst(id) + Cast.portrait(id, 'happy');
    face.classList.remove('peek');
    face.classList.add('perform');
    face.setAttribute('data-move', moveOf(id));
    setTimeout(done, 1250);
  }

  // somebody in the street on the first page was tapped
  function wake(e) {
    var who = e.target.closest ? e.target.closest('.lodger') : null;
    if (!who || who.classList.contains('perform')) return;
    Sound.unlock(); Sound.play('ready');
    if (calm()) return;
    var id = who.getAttribute('data-who') || who.getAttribute('data-move');
    who.setAttribute('data-who', id);
    who.setAttribute('data-move', moveOf(id));
    who.classList.add('perform');
    setTimeout(function () { who.classList.remove('perform'); }, 1250);
  }

  // The street of Home lives by itself: now and then one window shuts, or opens on a different neighbour.
  var street = { svg: null, ids: [], last: -1 };
  function stir() {
    var box = $('facade'), svg = box.firstElementChild;
    if (calm() || document.hidden || view.step >= 0 || !$('sheet').hidden || !svg || !svg.getBoundingClientRect().height || box.querySelector('.perform')) return;
    if (svg !== street.svg) { // drawn again: the players look out, as drawn
      street.svg = svg;
      street.ids = [0, 1, 2, 3].map(function (k) { return k < settings.players ? settings.cast[k] : null; });
    }
    var i = (street.last + 1 + Math.floor(Math.random() * 3)) % 4; // never the same window twice in a row
    var open = street.ids.filter(Boolean).length, win = svg.querySelectorAll('.win')[i];
    var others = Cast.LIST.map(function (c) { return c.id; }).filter(function (id) { return street.ids.indexOf(id) < 0 && !lockOf('friend', id); });
    var next = street.ids[i] && open > 2 && Math.random() < 0.3 ? null : others[Math.floor(Math.random() * others.length)];
    street.last = i;
    function change() {
      if (!win.isConnected) return;
      street.ids[i] = next;
      var fresh = document.createElement('div');
      fresh.innerHTML = Art.facade(street.ids);
      win.classList.toggle('down', !!next); // a new neighbour waits behind the shutter
      win.innerHTML = fresh.querySelectorAll('.win')[i].innerHTML;
      win.getBoundingClientRect();
      win.classList.remove('down'); // and up it rolls
    }
    if (!win.querySelector('.shut')) { change(); return; } // shut already
    win.classList.add('down');
    setTimeout(change, 550);
  }

  // back on the first page it drops into its window
  function land(seat) {
    var face = $('seats').querySelector('.p' + seat + ' .face');
    if (!face || calm()) return;
    face.classList.add('land');
    setTimeout(function () { face.classList.remove('land'); }, 700);
  }

  // the brick shaped neighbours first, in the order of the pieces (bar, square, step, corners, zigzags, mat, shelf,
  // bath, sofa, broom), then everybody else
  var PICK_ORDER = ['zizela', 'yeti', 'moon', 'tex', 'volta', 'clover', 'mizabu', 'bruno', 'fish', 'rita', 'gus', 'lola'];
  function pickOrder() {
    function at(c) { var i = PICK_ORDER.indexOf(c.id); return c.group === 'brick' && i >= 0 ? i : PICK_ORDER.length; }
    return Cast.LIST.slice().sort(function (a, b) { return at(a) - at(b); });
  }

  // A phone paints every moving drawing again at each frame. So only the faces in sight move, and they hold still
  // while their list scrolls (styles/08-motion.css)
  var inSight = window.IntersectionObserver ? new window.IntersectionObserver(function (seen) {
    seen.forEach(function (s) { s.target.classList.toggle('away', !s.isIntersecting); });
  }) : null;
  var scrollEnd = null, scrolled = null;
  document.addEventListener('scroll', function (e) {
    var list = e.target;
    if (!list.classList || !list.querySelector('.faces')) return;
    clearTimeout(scrollEnd);
    if (scrolled && scrolled !== list) scrolled.classList.remove('scrolling');
    scrolled = list;
    list.classList.add('scrolling');
    scrollEnd = setTimeout(function () { list.classList.remove('scrolling'); }, 160);
  }, { capture: true, passive: true });

  // the neighbours, group by group: one for every brick, then the others, then the mascots. `tap` is told which one
  // was tapped; `busy` says a show is on, so nobody else perks up
  function faceGrids(box, seat, tap, busy) {
    var grids = {}, chosen = null, people = oneNoCpu() ? 1 : settings.players;
    if (inSight) inSight.disconnect(); // one list of faces at a time
    ['brick', 'other', 'mascot'].forEach(function (g) {
      grids[g] = el('div', 'faces live', box);
      grids[g].setAttribute('data-group', g);
    });
    pickOrder().forEach(function (c, i) {
      var b = button('face-pick', grids[c.group]);
      b.setAttribute('data-id', c.id);
      b.setAttribute('data-at', 'face-' + c.id);
      var pic = el('span', 'face', b);
      pic.innerHTML = Cast.portrait(c.id, c.id === settings.cast[seat] ? 'happy' : 'idle');
      b.style.setProperty('--i', i);
      var lock = lockOf('friend', c.id);
      // it perks up when you point at it
      b.addEventListener('pointerenter', function (e) {
        if ((busy && busy()) || lock || e.pointerType !== 'mouse') return;
        pic.innerHTML = Cast.portrait(c.id, 'happy');
        pic.classList.add('peek');
      });
      b.addEventListener('pointerleave', function () {
        if ((busy && busy()) || !pic.classList.contains('peek')) return;
        pic.classList.remove('peek');
        pic.innerHTML = Cast.portrait(c.id, c.id === settings.cast[seat] ? 'happy' : 'idle');
      });
      el('b', '', b, c.name);
      var other = settings.cast.indexOf(c.id);
      if (other === seat) { b.classList.add('mine'); b.setAttribute('aria-pressed', 'true'); chosen = b; }
      else if (other >= 0 && other < people) el('small', '', b, 'Player ' + (other + 1));
      if (lock) lock.dress(b, pic);
      if (inSight) inSight.observe(b);
      b.addEventListener('click', function () { tap({ id: c.id, button: b, face: pic, lock: lock }); });
    });
    return { grids: grids, mine: chosen };
  }

  // the seat gets this neighbour; whoever had it gets the seat's old one
  function take(seat, id) {
    var mine = settings.cast[seat], at = settings.cast.indexOf(id);
    if (at >= 0) settings.cast[at] = mine;
    settings.cast[seat] = id;
    saveSettings();
    Sound.unlock(); Sound.play('ready');
  }

  // one player alone: the faces are on the first card itself. The chosen one grows, gets a tick and hops
  function soloFaces(box) {
    var here = el('div', 'one-faces', box);
    faceGrids(here, 0, function (t) {
      if (t.lock) { t.lock.tap(function () { closeSheet(); view.key = null; renderSetup(); }); return; }
      take(0, t.id);
      Array.prototype.forEach.call(here.querySelectorAll('.face-pick'), function (b) {
        var on = b === t.button;
        if (!on && b.classList.contains('mine')) {
          var id = b.getAttribute('data-id');
          b.querySelector('.face').innerHTML = Cast.portrait(id, 'idle');
        }
        b.classList.toggle('mine', on);
        b.classList.remove('hop');
        if (on) b.setAttribute('aria-pressed', 'true'); else b.removeAttribute('aria-pressed');
      });
      t.face.innerHTML = Cast.portrait(t.id, 'happy');
      t.button.getBoundingClientRect(); // so a second tap hops again
      t.button.classList.add('hop');
    });
    tellModules('friends');
  }

  function openPicker(seat, opener) {
    if (!Cast) return;
    openSheet({ type: 'picker', seat: seat, opener: opener });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card picker p' + seat;
    var title = sheetTitle(card, 'Player ' + (seat + 1) + ', who are you?', 'sr'); // not seen: the faces need the room
    var x = closeX(card, title);
    var chosen = null;
    var made = faceGrids(card, seat, function (t) {
      if (chosen) { chosen(); return; }               // a second tap does not wait for the show
      if (t.lock) { t.lock.tap(function () { closeSheet(); openPicker(seat, opener); }); return; }
      take(seat, t.id);
      var here = sheet;
      chosen = function () {
        if (sheet !== here) return;
        closeSheet();
        land(seat);
      };
      Object.keys(made.grids).forEach(function (g) { made.grids[g].classList.add('chosen'); });
      t.button.classList.add('star', 'mine');
      if (made.mine && made.mine !== t.button) made.mine.classList.remove('mine');
      perform(t.face, t.id, chosen);
    }, function () { return chosen; });
    tellModules('friends');
    (made.mine || x).focus();
  }
