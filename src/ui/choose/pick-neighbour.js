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
    kaseris: ['flip', 'dance']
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

  function openPicker(seat, opener) {
    if (!Cast) return;
    openSheet({ type: 'picker', seat: seat, opener: opener });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card picker p' + seat;
    var title = sheetTitle(card, 'Player ' + (seat + 1) + ', who are you?', 'sr'); // not seen: the faces need the room
    var x = closeX(card, title);
    // two sections: one neighbour for every brick, then the other neighbours
    var grids = {}, chosen = null;
    ['brick', 'other', 'mascot'].forEach(function (g) {
      grids[g] = el('div', 'faces live', card);
      grids[g].setAttribute('data-group', g);
    });
    var focus = null;
    pickOrder().forEach(function (c, i) {
      var b = button('face-pick', grids[c.group]);
      b.setAttribute('data-id', c.id);
      var pic = el('span', 'face', b);
      pic.innerHTML = Cast.portrait(c.id, c.id === settings.cast[seat] ? 'happy' : 'idle');
      b.style.setProperty('--i', i);
      var lock = lockOf('friend', c.id);
      // it perks up when you point at it
      b.addEventListener('pointerenter', function (e) {
        if (chosen || lock || e.pointerType !== 'mouse') return;
        pic.innerHTML = Cast.portrait(c.id, 'happy');
        pic.classList.add('peek');
      });
      b.addEventListener('pointerleave', function () {
        if (chosen || !pic.classList.contains('peek')) return;
        pic.classList.remove('peek');
        pic.innerHTML = Cast.portrait(c.id, c.id === settings.cast[seat] ? 'happy' : 'idle');
      });
      el('b', '', b, c.name);
      var other = settings.cast.indexOf(c.id);
      if (other === seat) { b.classList.add('mine'); b.setAttribute('aria-pressed', 'true'); focus = b; }
      else if (other >= 0 && other < settings.players) el('small', '', b, 'Player ' + (other + 1));
      if (lock) lock.dress(b, pic);
      b.addEventListener('click', function () {
        if (chosen) { chosen(); return; }               // a second tap does not wait for the show
        if (lock) { lock.tap(function () { closeSheet(); openPicker(seat, opener); }); return; }
        var mine = settings.cast[seat], at = settings.cast.indexOf(c.id);
        if (at >= 0) settings.cast[at] = mine;          // somebody has it: swap
        settings.cast[seat] = c.id;
        saveSettings();
        Sound.unlock(); Sound.play('ready');
        var here = sheet;
        chosen = function () {
          if (sheet !== here) return;
          closeSheet();
          land(seat);
        };
        Object.keys(grids).forEach(function (g) { grids[g].classList.add('chosen'); });
        b.classList.add('star', 'mine');
        if (focus && focus !== b) focus.classList.remove('mine');
        perform(pic, c.id, chosen);
      });
    });
    tellModules('friends');
    (focus || x).focus();
  }
