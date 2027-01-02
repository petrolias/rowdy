/* the sheet of a set: which blocks are in it, and drawing a block of one's own */

  /* ================= set and block editor ================= */

  var COLORS = ['#C92F2F', '#F2882E', '#FFDD55', '#BDE665', '#0F7F63', '#3E7BF0', '#6B2E7E', '#F78FC4'];

  // a button with a picture and no word; the word is for a screen reader
  function picButton(parent, pic, word, cls) {
    var b = button(cls, parent);
    svg(b, icon(pic, 26));
    ariaLabel(b, word);
    return b;
  }

  // writes the store. lost: the places of the sets that go with it; the chosen set keeps its place among the others
  function changeStore(next, lost) {
    var at = settings.blocks === 'own' ? placeOfSet(ownSets(), settings.own) : -1;
    keepStore(next);
    if (at >= 0) {
      if (lost.indexOf(at) >= 0) { settings.blocks = Engine.BLOCK_SETS[0].id; delete settings.own; }
      else settings.own = ownUse(ownSets()[at - lost.filter(function (i) { return i < at; }).length]);
    }
    saveSettings();
  }

  // open: { ready: id } shows a set of the game; { place, def } edits one of the player's (place -1: a new one).
  // home: where its back button leads, when it was opened from the list of sets
  function openSets(opener, open, redraw, home) {
    if (!sheet || sheet.type !== 'sets') openSheet({ type: 'sets', opener: opener });
    var card = $('sheetCard');
    var draft = open.ready ? null : copy(open.def);
    var drawn = ownStore().blocks; // own blocks that can be picked

    // a title is seen only when it is the name of a set
    function page(title, back, named) {
      card.textContent = '';
      card.className = 'card sets';
      var h = sheetTitle(card, title, named ? '' : 'sr');
      closeX(card, h, back || home);
    }
    function leave() {
      if (home) home();
      else closeSheet();
      redraw();
    }
    function has(block) { return draft.blocks.some(function (b) { return sameSet(b, block); }); }
    function toggle(block) {
      var i = -1;
      draft.blocks.forEach(function (b, k) { if (sameSet(b, block)) i = k; });
      if (i >= 0) draft.blocks.splice(i, 1);
      else if (draft.blocks.length < Own.MOST) draft.blocks.push(block);
    }
    function grid(title, blocks, extra) {
      el('h3', 'sr', card, title);
      var box = el('div', 'blockbtns four', card);
      blocks.forEach(function (block) {
        var b = button('btn blockbtn', box);
        b.innerHTML = blockPicture(block, 12);
        ariaLabel(b, typeof block === 'string' ? 'The game\'s blocks' : 'My blocks');
        if (!draft) { b.disabled = true; return; }
        b.setAttribute('aria-pressed', String(has(block)));
        b.addEventListener('click', function () { Sound.play('tick'); toggle(block); list(); });
        if (typeof block === 'string') return;
        // an own block stands over its pencil: the one way to change or remove it
        var cell = el('div', 'ownblock', box);
        cell.appendChild(b);
        var edit = picButton(cell, 'pencil', 'Edit', 'btn blockbtn editblock');
        edit.addEventListener('click', function () { Sound.play('tick'); piece(block); });
      });
      if (extra) extra(box);
    }

    // before sets go: which ones, and the safe answer first
    function ask(places, yes) {
      var sets = ownSets();
      page('These sets go too', list, true);
      var shown = el('div', 'blockbtns', card);
      places.forEach(function (i) {
        var s = el('div', 'btn blockbtn', shown);
        s.innerHTML = setPicture(sets[i]);
        el('b', '', s, nameOf(sets[i], i));
      });
      var foot = el('div', 'setsfoot', card);
      var keep = button('btn ink', foot, 'Keep it');
      keep.setAttribute('data-sets', 'keep');
      keep.addEventListener('click', function () { Sound.play('tick'); list(); });
      var go = button('btn', foot, 'Delete');
      go.setAttribute('data-sets', 'yes');
      go.addEventListener('click', function () { Sound.play('tick'); yes(); });
    }
    function dropSet() {
      var all = ownSets();
      all.splice(open.place, 1);
      changeStore({ blocks: ownStore().blocks, sets: all }, [open.place]);
      leave();
    }
    // an own block leaves the list and every set; when the set on screen goes with it, so does its page
    function remove(block) {
      var store = ownStore(), places = Own.lost(store, block, readyShapes());
      function go() {
        changeStore(Own.swap(store, block, null, readyShapes()), places);
        if (places.indexOf(open.place) >= 0) { leave(); return; }
        open.place -= places.filter(function (i) { return i < open.place; }).length;
        drawn = ownStore().blocks;
        if (has(block)) toggle(block);
        list();
      }
      if (places.length) ask(places, go); else go();
    }

    function list() {
      if (!draft) {
        var set = Engine.setOf(open.ready);
        page('Which blocks?');
        grid(set.name, set.blocks.map(function (code) { return Object.keys(globalThis.RowdyBlocks)[code - 1]; }));
        return;
      }
      var top = card.scrollTop;
      if (open.place < 0) page('New set');
      else page(nameOf(open.def, open.place), null, true);
      grid('The game\'s blocks', Engine.READY);
      grid('My blocks', drawn, function (box) {
        // always one empty square: a tap on it draws a new block there
        var add = button('btn blockbtn newblock empty', box);
        add.textContent = '+';
        ariaLabel(add, 'New block');
        add.addEventListener('click', function () { Sound.play('tick'); piece(); });
      });
      var foot = el('div', 'setsfoot', card), fine = Own.set(draft, Engine.READY);
      el('span', 'ncount', foot).textContent = draft.blocks.length + ' / ' + Own.MOST;
      var done = picButton(foot, 'check', 'Done', 'btn ink');
      done.setAttribute('data-sets', 'done');
      var small = draft.blocks.length < Own.FEWEST;
      done.disabled = small ? open.place < 0 : !fine; // a kept set with too few blocks is deleted, after a question
      done.addEventListener('click', function () {
        if (small) { ask([open.place], dropSet); return; }
        var all = ownSets();
        if (fine.name === undefined) fine.name = newName(all);
        if (open.place >= 0) all[open.place] = fine; else all.push(fine);
        keepSets(all);
        newSetAt = false;
        settings.blocks = 'own';
        settings.own = ownUse(fine);
        saveSettings();
        leave();
      });
      if (small) el('p', 'hint', card, 'Pick at least 5 blocks');
      if (open.place >= 0) {
        var gone = picButton(foot, 'trash', 'Delete', 'btn');
        gone.setAttribute('data-sets', 'delete');
        gone.addEventListener('click', dropSet);
      }
      card.scrollTop = top;
    }

    // a tap fills an empty square (no more than the biggest block has) and empties a filled one; the face places itself
    // old: the own block that is changed; none for a new one
    function piece(old) {
      var cells = {}, color = COLORS[drawn.length % COLORS.length], mouth = Own.MOUTHS[0], eyes = Own.LOOKS[0], face = null;
      if (old) {
        color = old.color; mouth = old.mouth; eyes = old.look;
        old.shape.forEach(function (row, y) {
          for (var x = 0; x < row.length; x++) {
            if (row[x] !== '.') cells[x + ',' + y] = true;
            if (row[x] === 'E') face = x + ',' + y;
          }
        });
      }
      // a shape is there once, whatever its colour and face
      function taken(shape) {
        var f = Own.form(shape), ready = readyShapes();
        return Object.keys(ready).some(function (k) { return Own.form(ready[k]) === f; }) ||
          drawn.some(function (b) { return Own.form(b.shape) === f && !(old && sameSet(b, old)); });
      }
      function made() {
        var rows = [];
        for (var y = 0; y < Own.GRID; y++) {
          var row = '';
          for (var x = 0; x < Own.GRID; x++) row += !cells[x + ',' + y] ? '.' : face === x + ',' + y ? 'E' : 'X';
          rows.push(row);
        }
        return { shape: rows, color: color, look: eyes, mouth: mouth, sleep: 'o' };
      }
      function draw() {
        page(old ? 'My blocks' : 'New block', list);
        var board = el('div', 'cells', card), now = made(), fine = Own.piece(now);
        var twice = !!fine && taken(fine.shape);
        var Gfx = globalThis.RowdyGfx, dpr = window.devicePixelRatio || 1, S = Math.round(44 * dpr);
        Gfx.define(SCRATCH, { shape: ['XX', 'X.'], color: color, eyes: 'ink', look: eyes, mouth: mouth, sleep: 'o' });
        if (fine) Gfx.define(SCRATCH, { shape: fine.shape, color: color, eyes: fine.eyes, look: eyes, mouth: mouth, sleep: 'o' });
        for (var y = 0; y < Own.GRID; y++) for (var x = 0; x < Own.GRID; x++) (function (x, y) {
          var key = x + ',' + y, b = button('cell', board);
          b.setAttribute('data-cell', key);
          b.setAttribute('aria-label', (x + 1) + ', ' + (y + 1));
          b.setAttribute('aria-pressed', String(!!cells[key]));
          if (cells[key]) {
            var mask = (cells[x + ',' + (y - 1)] ? 1 : 0) | (cells[(x + 1) + ',' + y] ? 2 : 0) | (cells[x + ',' + (y + 1)] ? 4 : 0) | (cells[(x - 1) + ',' + y] ? 8 : 0);
            b.appendChild(Gfx.piece(SCRATCH, mask, face === key ? 2 : 0, S, dpr));
          }
          b.addEventListener('click', function () {
            var full = !cells[key] && Object.keys(cells).length >= Math.max.apply(null, Own.SIZES);
            Sound.play(full ? 'blocked' : 'tick');
            if (full) return;
            if (cells[key]) delete cells[key];
            else cells[key] = true;
            if (!cells[face]) face = Object.keys(cells)[0] || null;
            draw();
          });
        })(x, y);
        var colors = el('div', 'swatches', card);
        COLORS.forEach(function (c) {
          var b = button('swatch', colors);
          b.style.background = c;
          b.setAttribute('data-color', c);
          b.setAttribute('aria-label', c);
          b.setAttribute('aria-pressed', String(c === color));
          b.addEventListener('click', function () { Sound.play('tick'); color = c; draw(); });
        });
        // a row of faces for the eyes, one for the mouth
        function faces(list, now, mark, pick) {
          var row = el('div', 'blockbtns mouths', card);
          list.forEach(function (v) {
            var b = button('btn blockbtn', row), look = { look: eyes, mouth: mouth };
            look[mark] = v;
            b.appendChild(partPicture(mark === 'look' ? 'eyes' : 'mouth', look));
            b.setAttribute('data-' + mark, v);
            b.setAttribute('aria-label', v);
            b.setAttribute('aria-pressed', String(v === now));
            b.addEventListener('click', function () { Sound.play('tick'); pick(v); draw(); });
          });
        }
        faces(Own.LOOKS, eyes, 'look', function (v) { eyes = v; });
        faces(Own.MOUTHS, mouth, 'mouth', function (v) { mouth = v; });
        var foot = el('div', 'setsfoot', card);
        var done = picButton(foot, 'check', 'Done', 'btn ink');
        done.setAttribute('data-sets', 'made');
        done.disabled = !fine || twice;
        var count = Object.keys(cells).length;
        if (count && Own.SIZES.indexOf(count) < 0) { // a child reads the crossed out number
          var no = el('span', 'nosize', foot);
          no.textContent = count;
          no.setAttribute('role', 'img');
          ariaLabel(no, 'Not this many squares');
        }
        if (twice) el('p', 'hint', card, 'You already have this shape');
        done.addEventListener('click', function () {
          var store = ownStore();
          if (old) {
            changeStore(Own.swap(store, old, fine, readyShapes()), []);
            draft.blocks = draft.blocks.map(function (b) { return sameSet(b, old) ? fine : b; });
          } else {
            keepStore({ blocks: store.blocks.concat([fine]), sets: store.sets });
            toggle(fine);
          }
          drawn = ownStore().blocks;
          list();
        });
        if (old) {
          var gone = picButton(foot, 'trash', 'Delete', 'btn');
          gone.setAttribute('data-sets', 'delete');
          gone.addEventListener('click', function () { Sound.play('tick'); remove(old); });
        }
      }
      draw();
    }

    list();
  }

  // the player's sets, and one more to make: what Settings opens
  // direct: with no set yet there is nothing to list, so the editor opens at once
  openMySets = function (direct) {
    if (direct && !ownSets().length) {
      openSets($('openSettings'), { place: -1, def: { blocks: [] } }, function () {}, function () {
        if (ownSets().length) openMySets();
        else closeSheet();
      });
      return;
    }
    if (!sheet || sheet.type !== 'sets') openSheet({ type: 'sets', opener: $('openSettings') });
    var card = $('sheetCard');
    function again() { openMySets(); }
    card.textContent = '';
    card.className = 'card sets';
    closeX(card, sheetTitle(card, 'My blocks', 'sr'));
    var box = el('div', 'blockbtns', card), mine = ownSets();
    mine.forEach(function (def, i) {
      var b = button('btn blockbtn', box);
      b.innerHTML = setPicture(def);
      ariaLabel(b, nameOf(def, i));
      el('b', '', b, nameOf(def, i));
      b.addEventListener('click', function () { Sound.play('tick'); openSets(null, { place: i, def: def }, function () {}, again); });
    });
    if (mine.length >= Own.SETS) return;
    var add = button('btn blockbtn newblock', box);
    add.textContent = '+';
    add.setAttribute('data-sets', 'new');
    ariaLabel(add, 'New set');
    add.addEventListener('click', function () { Sound.play('tick'); openSets(null, { place: -1, def: { blocks: [] } }, function () {}, again); });
  };
