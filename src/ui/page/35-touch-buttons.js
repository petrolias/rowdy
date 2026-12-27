/* where the touch buttons go, and catching the key somebody wants */

  /* where the touch buttons go: tap two to swap them, tap the arrows to change their side */
  var PAD_WORDS = { slam: 'Slam', down: 'Down', turnl: 'Turn left', turn: 'Turn right', item: 'Item' };

  function openPadsSheet(opener) {
    openSheet({ type: 'pads', opener: opener, count: session ? session.settings.players : settings.players, picked: null, note: '' });
    renderPads('0inR');
  }

  function renderPads(focusAt) {
    var card = $('sheetCard'), top = card.scrollTop, focus = null;
    card.textContent = '';
    card.className = 'card keys pads';
    el('h2', '', card, 'Buttons').id = 'sheetTitle';
    el('p', 'keys-note', card, sheet.note || 'Tap two buttons to swap them. Tap the arrows to move them to the other side.')
      .setAttribute('role', 'status');
    var blocks = el('div', 'blocks', card);
    function change(p, fn, note, at) {
      var pads = [0, 1, 2, 3].map(function (i) { return cleanPad(settings.pads && settings.pads[i]); });
      fn(pads[p]);
      settings.pads = pads;
      sheet.picked = null;
      sheet.note = note;
      saveSettings();
      renderPads(at);
    }
    for (var i = 0; i < sheet.count; i++) (function (p) {
      var pad = cleanPad(settings.pads && settings.pads[p]);
      var block = el('div', 'block p' + p, blocks);
      var h = el('h3', '', block);
      svg(h, Art.symbol(p, 18)).classList.add('badge');
      el('span', '', h, who(p));
      var grid = el('div', 'padgrid arrows-' + pad.side, block);
      SLOTS.forEach(function (slot) {
        if (pad[slot] === 'item') return; // that place belongs to nobody: the pocket stands on its own
        var name = pad[slot], picked = sheet.picked && sheet.picked.p === p && sheet.picked.slot === slot;
        var b = button('bind s-' + slot + (picked ? ' waiting' : ''), grid);
        b.setAttribute('data-slot', p + slot);
        b.setAttribute('aria-pressed', String(!!picked));
        if (name !== 'item') svg(b, icon(name, 22));
        el('b', '', b, PAD_WORDS[name]);
        b.addEventListener('click', function () {
          var was = sheet.picked;
          if (was && was.p === p && was.slot !== slot) {
            var other = pad[was.slot];
            change(p, function (d) { d[slot] = other; d[was.slot] = name; }, PAD_WORDS[other] + ' and ' + PAD_WORDS[name] + ' are swapped.', p + slot);
            return;
          }
          sheet.picked = picked ? null : { p: p, slot: slot };
          sheet.note = picked ? '' : 'Now tap the button to swap with ' + PAD_WORDS[name] + '.';
          renderPads(p + slot);
        });
        if (focusAt === p + slot) focus = b;
      });
      var a = button('bind s-arrows', grid);
      a.setAttribute('data-slot', p + 'arrows');
      ariaLabel(a, who(p) + ' arrows, on the ' + pad.side);
      svg(a, icon('left', 22));
      svg(a, icon('right', 22));
      a.addEventListener('click', function () {
        var to = pad.side === 'left' ? 'right' : 'left';
        change(p, function (d) { d.side = to; }, who(p) + ': arrows on the ' + to + '.', p + 'arrows');
      });
      if (focusAt === p + 'arrows') focus = a;
    })(i);
    var row = el('div', 'actions row', card);
    var reset = button('btn', row, 'Reset buttons');
    reset.setAttribute('data-act', 'resetPads');
    reset.addEventListener('click', function () {
      settings.pads = null;
      sheet.picked = null;
      sheet.note = 'The buttons are back to how they were.';
      saveSettings();
      renderPads();
    });
    var done = button('btn ink', row, 'Done');
    done.setAttribute('data-act', 'padsDone');
    done.addEventListener('click', closeSheet);
    card.scrollTop = top;
    (focus || done).focus({ preventScroll: true });
  }

  function cancelCapture(why) {
    if (!sheet || !sheet.wait) return;
    var at = sheet.wait.set + sheet.wait.action;
    sheet.wait = null;
    sheet.note = why || 'Nothing changed.';
    renderKeys(at);
  }

  var swallowUp = null;      // the keyup of a key just taken must not press a button

  function sheetKeyDown(e) {
    if (!sheet) return;
    e.stopImmediatePropagation();
    if (sheet.type === 'controllers' && sheet.wait) { // a controller button is wanted, not a key
      if (e.code === 'Escape') { e.preventDefault(); sheet.wait = null; sheet.note = ''; renderControllers(); }
      return;
    }
    if (!sheet.wait) {
      if (e.code === 'Escape') { e.preventDefault(); if (!e.repeat) closeSheet(); }
      return;
    }
    e.preventDefault();
    if (e.repeat) return;
    var code = e.code;
    if (code === 'Escape') { swallowUp = code; cancelCapture(); return; }
    var modifier = /^(Meta|Control|Alt|OS)/.test(code);
    if (Input.refused(code) || modifier || e.ctrlKey || e.metaKey || e.altKey) {
      var name = code === 'KeyP' ? 'P (it pauses)' : code === 'Tab' ? 'Tab' : /^F\d/.test(code) ? code : 'That key';
      sheet.note = name + ' cannot be used. Press another key, or Escape to cancel.';
      renderKeys();
      return;
    }
    var sets = Input.copySets(settings.keys), wait = sheet.wait;
    var other = Input.assign(sets, wait.set, wait.action, code);
    settings.keys = sets;
    if (session) session.settings.keys = sets;
    saveSettings();
    var names = Input.setNames(sheet.count);
    sheet.wait = null;
    sheet.note = keyLabel(code) + ' is set.';
    if (other && names.indexOf(other.set) >= 0) {
      sheet.note = keyLabel(code) + ' is set. ' + who(names.indexOf(other.set)) + ': ' + ACTION_WORDS[other.action] +
        ' now uses ' + keyLabel(sets[other.set][other.action]) + '.';
    }
    swallowUp = code;
    renderKeys(wait.set + wait.action);
  }

  function sheetKeyUp(e) {
    if (e.code === swallowUp) { swallowUp = null; e.preventDefault(); e.stopImmediatePropagation(); }
    else if (sheet) e.stopImmediatePropagation();
  }

  function renderTools() {
    var soundIcon = Art.icon(settings.muted ? 'mute' : 'sound', 24);
    var fullIcon = Art.icon(document.fullscreenElement ? 'exitfull' : 'full', 24);
    var soundButtons = [$('setupSound'), session && session.soundButton];
    soundButtons.forEach(function (b) {
      if (!b || b.getAttribute('data-muted') === String(settings.muted)) return;
      b.setAttribute('data-muted', String(settings.muted));
      b.innerHTML = soundIcon;
      ariaLabel(b, settings.muted ? 'Turn sound on' : 'Turn sound off');
      hoverText(b, settings.muted ? 'Sound off' : 'Sound on');
    });
    var fulls = [$('setupFull'), session && session.fullButton];
    fulls.forEach(function (b) {
      if (!b) return;
      var key = String(!!document.fullscreenElement);
      if (b.getAttribute('data-full') === key) return;
      b.setAttribute('data-full', key);
      b.innerHTML = fullIcon;
      ariaLabel(b, document.fullscreenElement ? 'Leave full screen' : 'Full screen');
    });
  }

  function toggleSound() {
    settings.muted = !settings.muted;
    Sound.setMuted(settings.muted);
    if (!settings.muted) { Sound.unlock(); Sound.play('ready'); }
    if (session) renderMusic(); else if (settings.muted && Music) Music.stop();
    saveSettings();
    renderTools();
  }

  function toggleFull() {
    try {
      var p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
      if (p && p.catch) p.catch(function () {});
    } catch (e) { /* refused */ }
  }
