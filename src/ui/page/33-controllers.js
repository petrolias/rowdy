/* game controllers: reading them, and choosing their buttons */

  /* ---------- game controllers ---------- */

  // what each controller was doing at the last look. slots: which one is controller 1, 2, 3, 4 (null = unplugged)
  var pads = { list: [], slots: [], down: {}, masks: {} };

  function connected() {
    var all = [];
    try { all = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { /* not allowed in this frame */ }
    return Array.prototype.filter.call(all, function (gp) { return gp && gp.connected !== false; });
  }

  // the player holding the n-th controller, or -1
  function padPlayer(n) {
    var p = Input.cleanPadSeats(settings.padSeats).indexOf(n);
    if (session && session.settings.solo && p === 1) p = 0;
    return session && p >= session.settings.players ? -1 : p;
  }

  function plugged(slot) { return pads.slots[slot] !== undefined && pads.slots[slot] !== null; }

  function pollPads() {
    var list = connected(), ids = list.map(function (gp) { return gp.index; });
    if (ids.join() !== pads.list.join()) {
      var lost = false;
      pads.list.forEach(function (id) {
        if (ids.indexOf(id) >= 0) return;
        var slot = pads.slots.indexOf(id);
        if (session) for (var b = 1; b <= 64; b *= 2) session.input.release('pad' + id + ':' + b);
        delete pads.down[id]; delete pads.masks[id];
        pads.slots[slot] = null;
        if (padPlayer(slot) >= 0) lost = true;
      });
      ids.forEach(function (id) { // a new one takes the first empty place, so nobody else's controller changes hands
        if (pads.slots.indexOf(id) >= 0) return;
        var free = pads.slots.indexOf(null);
        pads.slots[free < 0 ? pads.slots.length : free] = id;
      });
      pads.list = ids;
      if (lost && session && !ui.paused && (ui.screen === 'play' || ui.screen === 'countdown')) pause('user');
      if (ui.screen === 'setup') renderPadNote();
      if (sheet && sheet.type === 'controllers') { sheet.wait = null; renderControllers(); }
    }
    var maps = list.length ? Input.cleanPadMaps(settings.padMaps) : null;
    list.forEach(function (gp) {
      var id = gp.index, n = pads.slots.indexOf(id), now = Input.padButtons(gp), was = pads.down[id] || [];
      var fresh = [];
      now.forEach(function (d, b) { if (d && !was[b]) fresh.push(b); });
      pads.down[id] = now;
      var p = padPlayer(n), mask = p < 0 ? 0 : Input.padMask(gp, maps[p]), before = pads.masks[id] || 0;
      pads.masks[id] = mask;
      if (sheet) {
        if (sheet.type === 'controllers' && sheet.wait && sheet.wait.p === p && fresh.length) bindPad(fresh[0]);
        return;
      }
      if (fresh.indexOf(Input.PAD_START) >= 0) { padStart(); return; }
      if (!session) return;
      if (ui.paused) return;
      for (var b = 1; b <= 64; b *= 2) {
        if ((mask & b) && !(before & b)) session.input.press(p, b, 'pad' + id + ':' + b);
        else if (!(mask & b) && (before & b)) session.input.release('pad' + id + ':' + b);
      }
    });
  }

  function padStart() {
    if (ui.screen === 'setup') { // Start presses what is marked, on Home and on the cards
      var on = document.activeElement;
      if (on && on.tagName === 'BUTTON' && $('setup').contains(on)) on.click(); else $(wayButton()).click();
    }
    else if (ui.screen === 'matchEnd') rematch();
    else if (ui.paused) resume();
    else pause('user');
  }

  function renderPadNote() {
    var n = pads.list.length;
    if (!$('padNote')) return; // it lives in Settings
    setText($('padNote'), n ? (n === 1 ? '1 controller is' : n + ' controllers are') + ' connected. Start begins the game and pauses it.' :
      'Controllers work too. Plug one in or pair it, then press any button on it.');
  }

  function openControllers(opener) {
    openSheet({ type: 'controllers', opener: opener, count: session ? session.settings.players : settings.players, wait: null, note: '' });
    renderControllers();
  }

  function renderControllers(focusAt) {
    var card = $('sheetCard'), top = card.scrollTop, focus = null;
    var maps = Input.cleanPadMaps(settings.padMaps), seats = Input.cleanPadSeats(settings.padSeats), n = pads.list.length;
    card.textContent = '';
    card.className = 'card keys controllers';
    el('h2', '', card, 'Controllers').id = 'sheetTitle';
    el('p', 'keys-note', card, sheet.note || (n ? 'Click an action, then press the button you want for it. The left stick moves too.' :
      'No controller yet. Plug one in or pair it, then press any button on it.')).setAttribute('role', 'status');
    var blocks = el('div', 'blocks', card), solo = (session ? session.settings : settings).solo;
    for (var i = 0; i < (solo ? 1 : sheet.count); i++) (function (p) {
      var block = el('div', 'block p' + p, blocks), h = el('h3', '', block);
      svg(h, Art.symbol(p, 18)).classList.add('badge');
      el('span', '', h, who(p));
      var pick = button('btn small padpick', block, 'Controller ' + (seats[p] + 1) + (plugged(seats[p]) ? '' : ' (not connected)'));
      pick.setAttribute('data-pad', p);
      ariaLabel(pick, who(p) + ' holds controller ' + (seats[p] + 1) + '. Change it');
      pick.addEventListener('click', function () { // take the next one; whoever had it gets this one
        var want = (seats[p] + 1) % Math.min(4, Math.max(2, pads.slots.length, sheet.count)), other = seats.indexOf(want);
        seats[other] = seats[p]; seats[p] = want;
        settings.padSeats = seats; sheet.wait = null; sheet.note = '';
        saveSettings(); renderControllers('pad' + p);
      });
      if (focusAt === 'pad' + p) focus = pick;
      var grid = el('div', 'keygrid', block);
      ACTION_ORDER.forEach(function (action) {
        var waiting = sheet.wait && sheet.wait.p === p && sheet.wait.action === action;
        var b = button('bind' + (waiting ? ' waiting' : ''), grid);
        b.setAttribute('data-padbind', p + action);
        el('small', '', b, ACTION_WORDS[action]);
        el('b', '', b, waiting ? 'Press a button' : Input.PAD_NAMES[maps[p][action]] || 'Button ' + (maps[p][action] + 1));
        b.addEventListener('click', function () {
          sheet.wait = waiting ? null : { p: p, action: action };
          sheet.note = waiting ? '' : plugged(seats[p]) ? 'Press the new button for ' + who(p) + ': ' + ACTION_WORDS[action] + '.' : who(p) + ' has no controller connected yet.';
          renderControllers(p + action);
        });
        if (focusAt === p + action) focus = b;
      });
    })(i);
    var row = el('div', 'actions row', card);
    var reset = button('btn', row, 'Reset');
    reset.setAttribute('data-act', 'resetControllers');
    reset.addEventListener('click', function () {
      settings.padMaps = settings.padSeats = null;
      sheet.wait = null; sheet.note = 'The controllers are back to how they were.';
      saveSettings(); renderControllers();
    });
    var done = button('btn ink', row, 'Done');
    done.setAttribute('data-act', 'controllersDone');
    done.addEventListener('click', closeSheet);
    card.scrollTop = top;
    (focus || done).focus({ preventScroll: true });
  }

  // the new button goes to this action; the action that had it gets the old one
  function bindPad(button) {
    var wait = sheet.wait, maps = Input.cleanPadMaps(settings.padMaps), map = maps[wait.p], old = map[wait.action];
    if (button === Input.PAD_START || button > 31) { sheet.note = 'Start always pauses. Pick another button.'; return renderControllers(wait.p + wait.action); }
    Object.keys(map).forEach(function (a) { if (map[a] === button) map[a] = old; });
    map[wait.action] = button;
    settings.padMaps = maps;
    sheet.wait = null;
    sheet.note = 'Saved.';
    saveSettings();
    renderControllers(wait.p + wait.action);
  }
