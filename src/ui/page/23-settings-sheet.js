/* Settings: everything that is chosen rarely, on one sheet */

  /* ================= settings ================= */

  function segment(card, title, name, options, value) {
    var set = el('fieldset', '', card);
    el('legend', '', set, title);
    var row = el('div', 'seg', set);
    options.forEach(function (o) {
      var label = el('label', '', row);
      var input = el('input', '', label);
      input.type = 'radio'; input.name = name; input.value = String(o[0]);
      input.checked = String(value) === String(o[0]);
      el('span', '', label, o[1]);
    });
    return set;
  }

  function onOff(card, title, name, on) { segment(card, title, name, [['on', 'On'], ['off', 'Off']], on ? 'on' : 'off'); }

  function opensSheet(card, id, words_, fn) {
    var b = button('btn wide', card, words_);
    b.id = id;
    b.addEventListener('click', function () { fn(b); });
    return b;
  }

  // focusAt: the sheet we are coming back from
  function openSettings(focusAt) {
    openSheet({ type: 'settings', opener: $('openSettings') });
    renderSettings();
    var back = { keys: 'openKeys', controllers: 'openControllers', pads: 'openPads', languages: 'openLanguages' }[focusAt];
    ($(back) || $('settingsDone')).focus({ preventScroll: true });
  }

  function renderSettings() {
    var card = $('sheetCard'), top = card.scrollTop, at = document.activeElement;
    var keep = at && card.contains(at) && at.name ? 'input[name="' + at.name + '"][value="' + at.value + '"]' : null;
    card.textContent = '';
    card.className = 'card settings';
    el('h2', '', card, 'Settings').id = 'sheetTitle';

    onOff(card, 'Sound', 'sound', !settings.muted);
    onOff(card, 'Music', 'music', settings.music);
    var lang = opensSheet(card, 'openLanguages', '', function (b) { openLanguages(b); });
    svg(lang, icon('globe', 22));
    el('b', 'tongue', lang).textContent = languageName();
    ariaLabel(lang, 'Language');
    segment(card, 'Hearts', 'lives', [[1, '♥'], [2, '♥♥'], [3, '♥♥♥']], settings.lives);
    onOff(card, 'Skills', 'skills', settings.skills);
    onOff(card, 'Landing shadow', 'ghost', settings.ghost);
    segment(card, 'Show what comes next', 'nexts', [[0, 'Nothing'], [1, 'Next one'], [2, 'Next two']], settings.nexts);
    onOff(card, 'Funny scenes', 'skits', settings.skits);
    segment(card, 'Play with', 'kind', [['keys', 'Keyboard'], ['touch', 'Touch screen']], settings.kind);
    var size = screenSize();
    var solved = solveLayout({ w: size.w, h: size.h, players: settings.players, kind: settings.kind, arr: settings.arr, safe: safeArea(), item: settings.skills, long: longSide() });
    segment(card, 'Boards', 'arr', [['row', 'Side by side'], ['facing', 'Face to face'], ['grid', 'Two rows']], solved.wanted);

    if (settings.kind === 'touch') {
      // a right-handed player turns with the right thumb: arrows on the left. Left-handed is the mirror of that
      var set = el('fieldset', 'hands', card);
      el('legend', '', set, 'Hands');
      for (var p = 0; p < playersShown(); p++) {
        var hand = el('label', 'easy lefty p' + p, set);
        var box = el('input', '', hand);
        box.type = 'checkbox'; box.name = 'lefty'; box.value = String(p);
        box.checked = cleanPad(settings.pads && settings.pads[p]).side === 'right';
        ariaLabel(box, who(p) + ' is left-handed');
        var face = el('span', '', hand);
        svg(face, Art.symbol(p, 16));
        el('b', '', face, 'Left-handed');
      }
    } else if (settings.players >= 3) {
      el('p', 'note', card, 'Some keyboards miss keys when many are pressed at once. If yours does, plug in a second one.').id = 'kindNote';
    }

    if (settings.kind === 'keys') opensSheet(card, 'openKeys', 'Keys', openKeysSheet);
    else opensSheet(card, 'openPads', 'Touch buttons', openPadsSheet);
    opensSheet(card, 'openControllers', 'Controllers', openControllers);
    el('p', 'note', card).id = 'padNote';
    if (document.fullscreenEnabled) {
      var full = opensSheet(card, 'setupFull', '', toggleFull);
      full.classList.add('icon');
    }
    var done = button('btn ink wide', card, 'Close');
    done.id = 'settingsDone';
    done.addEventListener('click', closeSheet);

    card.onchange = onOption;
    renderPadNote();
    renderTools();
    card.scrollTop = top;
    if (keep && card.querySelector(keep)) card.querySelector(keep).focus({ preventScroll: true });
  }

  function onOption(e) {
    var t = e.target, on = t.value === 'on';
    if (t.name === 'sound') { if (settings.muted === on) toggleSound(); }
    else if (t.name === 'music') { settings.music = on; if (on) tasteMusic(currentPlace()); else if (Music) Music.stop(); }
    else if (t.name === 'kind') { settings.kind = t.value; chosen.kind = true; }
    else if (t.name === 'arr') settings.arr = t.value;
    else if (t.name === 'ghost') settings.ghost = on;
    else if (t.name === 'skits') settings.skits = on;
    else if (t.name === 'skills') settings.skills = on;
    else if (t.name === 'nexts') settings.nexts = Number(t.value);
    else if (t.name === 'lives') settings.lives = Number(t.value);
    else if (t.name === 'lefty') {
      settings.pads = [0, 1, 2, 3].map(function (i) { return cleanPad(settings.pads && settings.pads[i]); });
      settings.pads[Number(t.value)].side = t.checked ? 'right' : 'left';
    } else return;
    saveSettings();
    renderSettings();
  }
