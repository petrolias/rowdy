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

  // open: { ready: id } shows a set of the game; { place, def } edits one of the player's (place -1: a new one).
  // home: where its back button leads, when it was opened from the list of sets
  function openSets(opener, open, redraw, home) {
    if (!sheet || sheet.type !== 'sets') openSheet({ type: 'sets', opener: opener });
    var card = $('sheetCard');
    var draft = open.ready ? null : copy(open.def);
    var drawn = []; // own blocks that can be picked
    ownSets().concat(draft ? [draft] : []).forEach(function (s) {
      s.blocks.forEach(function (b) { if (typeof b !== 'string' && !drawn.some(function (d) { return sameSet(d, b); })) drawn.push(b); });
    });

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
      });
      if (extra) extra(box);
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
        // an empty square for every block the player can still draw: a tap on one draws it there
        for (var k = drawn.length; k < Own.MINE; k++) {
          var add = button('btn blockbtn newblock empty', box);
          add.textContent = '+';
          ariaLabel(add, 'New block');
          add.addEventListener('click', function () { Sound.play('tick'); piece(); });
        }
      });
      var foot = el('div', 'setsfoot', card), fine = Own.set(draft, Engine.READY);
      el('span', 'ncount', foot).textContent = draft.blocks.length + ' / ' + Own.MOST;
      var done = picButton(foot, 'check', 'Done', 'btn ink');
      done.setAttribute('data-sets', 'done');
      done.disabled = !fine;
      done.addEventListener('click', function () {
        var all = ownSets();
        if (fine.name === undefined) fine.name = newName(all);
        if (open.place >= 0) all[open.place] = fine; else all.push(fine);
        keepSets(all.slice(-Own.MOST));
        newSetAt = false;
        settings.blocks = 'own';
        settings.own = ownUse(fine);
        saveSettings();
        leave();
      });
      if (!fine) el('p', 'hint', card, 'Pick at least 3 blocks');
      if (open.place >= 0) {
        var gone = picButton(foot, 'trash', 'Delete', 'btn');
        gone.setAttribute('data-sets', 'delete');
        gone.addEventListener('click', function () {
          var all = ownSets();
          all.splice(open.place, 1);
          keepSets(all);
          if (settings.blocks === 'own' && sameSet(settings.own, open.def)) settings.blocks = Engine.BLOCK_SETS[0].id;
          saveSettings();
          leave();
        });
      }
      card.scrollTop = top;
    }

    // a tap on an empty square fills it, on a filled one gives it the face, on the face empties it
    function piece() {
      var cells = {}, color = COLORS[drawn.length % COLORS.length], mouth = Own.MOUTHS[0], eyes = Own.LOOKS[0], face = null;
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
        page('New block', list);
        var board = el('div', 'cells', card), now = made(), fine = Own.piece(now);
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
            Sound.play('tick');
            if (!cells[key]) { cells[key] = true; if (!face) face = key; }
            else if (face !== key) face = key;
            else { delete cells[key]; face = Object.keys(cells)[0] || null; }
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
        el('span', 'ncount', foot).textContent = Object.keys(cells).length + ' \u2192 ' + Own.SIZES.join(' \u00b7 ');
        var done = picButton(foot, 'check', 'Done', 'btn ink');
        done.setAttribute('data-sets', 'made');
        done.disabled = !fine;
        if (!fine) el('p', 'hint', card, '2, 3 or 5 squares that touch');
        done.addEventListener('click', function () {
          drawn.push(fine);
          toggle(fine);
          list();
        });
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
    var add = button('btn blockbtn newblock', box);
    add.textContent = '+';
    add.setAttribute('data-sets', 'new');
    ariaLabel(add, 'New set');
    add.disabled = mine.length >= Own.MOST;
    add.addEventListener('click', function () { Sound.play('tick'); openSets(null, { place: -1, def: { blocks: [] } }, function () {}, again); });
  };
