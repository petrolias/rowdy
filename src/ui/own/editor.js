/* the sheet of a set: which blocks are in it, and drawing a block of one's own */

  /* ================= set and block editor ================= */

  var COLORS = ['#C92F2F', '#F2882E', '#FFDD55', '#BDE665', '#0F7F63', '#3E7BF0', '#6B2E7E', '#F78FC4'];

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

    function page(title, back) {
      card.textContent = '';
      card.className = 'card sets';
      var h = sheetTitle(card, title);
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
      el('h3', 'setshead', card, title);
      var box = el('div', 'blockbtns', card);
      blocks.forEach(function (block) {
        var b = button('btn blockbtn', box);
        b.innerHTML = blockPicture(block, 16);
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
      page(open.place < 0 ? 'New set' : 'My set');
      grid('The game\'s blocks', Engine.READY);
      grid('My blocks', drawn, function (box) {
        var add = button('btn blockbtn newblock', box);
        add.textContent = '+';
        ariaLabel(add, 'New block');
        add.addEventListener('click', function () { Sound.play('tick'); piece(); });
      });
      var foot = el('div', 'setsfoot', card), fine = Own.set(draft, Engine.READY);
      el('span', 'ncount', foot).textContent = draft.blocks.length + ' / ' + Own.MOST;
      var done = button('btn ink', foot, 'Done');
      done.setAttribute('data-sets', 'done');
      done.disabled = !fine;
      done.addEventListener('click', function () {
        var all = ownSets();
        if (open.place >= 0) all[open.place] = fine; else all.push(fine);
        keepSets(all.slice(-Own.MOST));
        newSetAt = false;
        settings.blocks = 'own';
        settings.own = ownUse(fine);
        saveSettings();
        leave();
      });
      if (fine) {
        var link = button('btn', foot, 'Copy link');
        link.addEventListener('click', function () {
          var address = window.location.href.split(/[?#]/)[0] + '?set=' + Own.encode(fine);
          var shown = card.querySelector('.setlink') || el('input', 'setlink', card);
          shown.readOnly = true;
          shown.value = address;
          shown.select();
          if (navigator.clipboard) navigator.clipboard.writeText(address).then(function () { setText(link, 'Copied!'); }, function () { /* the address is shown */ });
        });
      }
      if (open.place >= 0) {
        var gone = button('btn', foot, 'Delete');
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
      var cells = {}, color = COLORS[drawn.length % COLORS.length], mouth = Own.MOUTHS[0], face = null;
      function made() {
        var rows = [];
        for (var y = 0; y < Own.GRID; y++) {
          var row = '';
          for (var x = 0; x < Own.GRID; x++) row += !cells[x + ',' + y] ? '.' : face === x + ',' + y ? 'E' : 'X';
          rows.push(row);
        }
        return { shape: rows, color: color, mouth: mouth, sleep: 'o' };
      }
      function draw() {
        page('New block', list);
        el('p', 'hint', card, '2, 3 or 5 squares that touch');
        var board = el('div', 'cells', card), now = made(), fine = Own.piece(now);
        var Gfx = globalThis.RowdyGfx, dpr = window.devicePixelRatio || 1, S = Math.round(44 * dpr);
        Gfx.define(SCRATCH, { shape: ['XX', 'X.'], color: color, eyes: 'ink', mouth: mouth, sleep: 'o' });
        if (fine) Gfx.define(SCRATCH, { shape: fine.shape, color: color, eyes: fine.eyes, mouth: mouth, sleep: 'o' });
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
        var mouths = el('div', 'blockbtns mouths', card);
        Own.MOUTHS.forEach(function (m) {
          var b = button('btn blockbtn', mouths);
          b.innerHTML = blockPicture({ shape: ['E'], color: color, eyes: Own.piece({ shape: ['EX'], color: color }).eyes, mouth: m, sleep: 'o' }, 40, 2);
          b.setAttribute('data-mouth', m);
          b.setAttribute('aria-label', m);
          b.setAttribute('aria-pressed', String(m === mouth));
          b.addEventListener('click', function () { Sound.play('tick'); mouth = m; draw(); });
        });
        var foot = el('div', 'setsfoot', card);
        el('span', 'ncount', foot).textContent = String(Object.keys(cells).length);
        var done = button('btn ink', foot, 'Done');
        done.setAttribute('data-sets', 'made');
        done.disabled = !fine;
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
  openMySets = function () {
    if (!sheet || sheet.type !== 'sets') openSheet({ type: 'sets', opener: $('openSettings') });
    var card = $('sheetCard');
    function again() { openMySets(); }
    card.textContent = '';
    card.className = 'card sets';
    closeX(card, sheetTitle(card, 'My blocks'));
    var box = el('div', 'blockbtns', card), mine = ownSets();
    mine.forEach(function (def, i) {
      var b = button('btn blockbtn', box);
      b.innerHTML = setPicture(def);
      ariaLabel(b, 'My set');
      b.addEventListener('click', function () { Sound.play('tick'); openSets(null, { place: i, def: def }, function () {}, again); });
    });
    var add = button('btn blockbtn newblock', box);
    add.textContent = '+';
    add.setAttribute('data-sets', 'new');
    ariaLabel(add, 'New set');
    add.disabled = mine.length >= Own.MOST;
    add.addEventListener('click', function () { Sound.play('tick'); openSets(null, { place: -1, def: { blocks: [] } }, function () {}, again); });
  };
