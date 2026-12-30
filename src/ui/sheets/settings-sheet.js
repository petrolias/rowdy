/* the one menu of picture buttons, the same from Home and in the pause, and the page about controls */

  /* ================= the menu ================= */

  // one button: a picture with a small word under it. on: true or false when it is chosen or switched on, or not.
  // A switch that is off is crossed out; one choice among others (pick) is not
  function tile(box, act, pic, word, fn, on, pick) {
    var b = button('btn tile' + (on ? ' ink' : '') + (on === false && !pick ? ' off' : ''), box);
    b.setAttribute('data-act', act);
    if (on !== undefined) b.setAttribute('aria-pressed', String(on));
    svg(b, pic);
    el('b', '', b, word);
    // a finger on the stage sends no click. Over a sheet it does, and a press answered sooner would let
    // that click fall through to whatever the next page shows under the finger
    if ($('stage').contains(box)) onPress(b, function () { fn(b); });
    else b.addEventListener('click', function () { fn(b); });
    return b;
  }

  // after(act): draws the place that holds the menu again, once a choice has changed
  function menuTiles(card, after) {
    var box = el('div', 'tiles', card);
    tile(box, 'sound', icon(settings.muted ? 'mute' : 'sound', 36), 'Sound', function () { toggleSound(); after('sound'); }, !settings.muted);
    tile(box, 'music', icon('music', 36), 'Music', function () { toggleMusic(); after('music'); }, settings.music);
    tile(box, 'ghost', icon('shadow', 36), 'Shadow', function () { settings.ghost = !settings.ghost; saveSettings(); after('ghost'); }, settings.ghost);
    tile(box, 'controls', icon('pad', 36), 'Controls', openControls);
    var lang = tile(box, 'languages', icon('globe', 36), '', openLanguages);
    el('b', 'tongue', lang).textContent = languageName();
    ariaLabel(lang, 'Language');
  }

  // a heading that is a picture; a screen reader hears the word
  function picTitle(card, name, word) {
    var h = el('h2', 'pic', card);
    h.id = 'sheetTitle';
    svg(h, icon(name, 34));
    el('span', 'sr', h, word);
    return h;
  }

  // focusAt: the sheet we are coming back from
  function openSettings(focusAt) {
    openSheet({ type: 'settings', opener: $('openSettings') });
    renderSettings(focusAt);
  }

  function renderSettings(focusAt) {
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card settings';
    closeX(card, picTitle(card, 'gear', 'Settings'));
    menuTiles(card, renderSettings);
    (card.querySelector('[data-act="' + focusAt + '"]') || card.querySelector('.close-x')).focus({ preventScroll: true });
  }

  /* ================= controls ================= */

  // from: the sheet we are coming back from, or the button that was pressed. back: where this page leads back to
  function openControls(from, back) {
    openSheet({ type: 'controls', back: back, opener: $('openSettings') });
    renderControls(typeof from === 'string' ? from : null);
  }

  function renderControls(focusAt) {
    var card = $('sheetCard'), now = session ? session.settings : settings;
    var players = session ? now.players : playersShown();
    card.textContent = '';
    card.className = 'card settings controls';
    var x = closeX(card, picTitle(card, 'pad', 'Controls'));
    function row() { return el('div', 'tiles', card); }
    function choose(key, value) { // the running match has its own copy of the settings
      settings[key] = value;
      if (session) { session.settings[key] = value; relayout(); }
      if (key === 'kind') chosen.kind = true;
      saveSettings();
      renderControls(key + value);
    }
    var box;
    if (!session) { // the buttons of a running match are already built
      box = row();
      [['touch', 'touch', 'Touch screen'], ['keys', 'keyboard', 'Keyboard']].forEach(function (k) {
        tile(box, 'kind' + k[0], icon(k[1], 36), k[2], function () { choose('kind', k[0]); }, settings.kind === k[0], true).setAttribute('data-kind', k[0]);
      });
    }
    // a shared window and Link Play lay themselves out
    if (players > 1 && (!session || (layout && ['row', 'facing', 'grid'].indexOf(layout.wanted) >= 0))) {
      var size = screenSize();
      var wanted = solveLayout({ w: size.w, h: size.h, players: players, kind: now.kind, arr: settings.arr, safe: safeArea(), item: now.skills !== false && now.goodies !== false, long: longSide() }).wanted;
      box = row();
      [['row', 'layoutRow', 'Side by side'], ['facing', 'layoutFacing', 'Face to face'], ['grid', 'layoutGrid', 'Two rows']].forEach(function (a) {
        tile(box, 'arr' + a[0], icon(a[1], 36), a[2], function () { choose('arr', a[0]); }, wanted === a[0], true).setAttribute('data-arr', a[0]);
      });
    }
    if (now.kind === 'touch') {
      // a right-handed player turns with the right thumb: arrows on the left. Left-handed is the mirror of that
      box = row();
      for (var i = 0; i < players; i++) (function (p) {
        var left = cleanPad(settings.pads && settings.pads[p]).side === 'right';
        var b = tile(box, 'lefty' + p, Art.symbol(p, 36), 'Left-handed', function () {
          settings.pads = [0, 1, 2, 3].map(function (i) { return cleanPad(settings.pads && settings.pads[i]); });
          settings.pads[p].side = left ? 'left' : 'right';
          saveSettings();
          if (session) relayout();
          renderControls('lefty' + p);
        }, left, true);
        b.setAttribute('data-lefty', p);
        ariaLabel(b, who(p) + ' is left-handed');
      })(i);
    }
    box = row();
    if (now.kind === 'keys') tile(box, 'keys', icon('keyboard', 36), 'Keys', openKeysSheet);
    else tile(box, 'pads', icon('swapkeys', 36), 'Buttons', openPadsSheet);
    tile(box, 'controllers', icon('pad', 36), 'Controllers', openControllers);
    if (now.kind === 'keys' && players >= 3) {
      el('p', 'note', card, 'Some keyboards miss keys when many are pressed at once. If yours does, plug in a second one.').id = 'kindNote';
    }
    var at = focusAt && (card.querySelector('[data-act="' + focusAt + '"]'));
    (at || x).focus({ preventScroll: true });
  }
