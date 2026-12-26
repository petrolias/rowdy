/* the first page: who plays, which mode, which theme */

  /* ================= setup screen ================= */

  var setupKey = {};

  function changed(name, key) {
    if (setupKey[name] === key) return false;
    setupKey[name] = key;
    return true;
  }

  var BLOCK_NOTES = { plain: 'Six simple shapes.', all: 'The simple shapes plus a bath and a broom.' };
  // with the plain shapes only, pranks are won a little differently
  function ruleOf(mode, blocks) {
    return mode.id === 'pranks' && blocks === 'plain' ? 'One row speeds them up, two bring fog, three or more swap left and right.' : mode.rule;
  }

  function buildSetup() {
    var modes = $('modes');
    MODES.forEach(function (m) {
      var label = el('label', 'mode', modes);
      var input = el('input', '', label);
      input.type = 'radio'; input.name = 'mode'; input.value = m.id;
      var card = el('span', 'mode-card', label);
      el('span', 'pic', card);
      var text = el('span', 'mode-text', card);
      el('b', '', text, m.name);
      el('small', '', text, m.rule);
    });
    var places = $('places');
    show($('placeSet'), PLACES.length > 0);
    PLACES.concat(PLACES.length ? [{ id: 'tour', name: 'Tour' }] : []).forEach(function (s) {
      var label = el('label', 'place', places);
      var input = el('input', '', label);
      input.type = 'radio'; input.name = 'theme'; input.value = s.id;
      var card = el('span', 'place-card', label);
      var pic = el('span', 'pic', card);
      if (s.id === 'tour') {
        pic.classList.add('tour');
        PLACES.slice(1, 5).forEach(function (o) { svg(pic, Scenes.picture(o.id)); });
        hoverText(label, 'A new place every round');
      } else svg(pic, Scenes.picture(s.id));
      el('b', '', card, s.name);
    });
    var icons = document.querySelectorAll('[data-icon]');
    for (var i = 0; i < icons.length; i++) icons[i].innerHTML = icon(icons[i].getAttribute('data-icon'), 22);

    $('options').addEventListener('change', onOption);
    // also when the chosen one is tapped again: children do that a lot
    places.addEventListener('click', function (e) {
      var id = e.target.name === 'theme' ? e.target.value : null;
      if (id) setTimeout(function () { parade(id); tasteMusic(id); }, 0);
    });
    // a plain button: a sandboxed frame may refuse to submit forms
    $('options').addEventListener('submit', function (e) { e.preventDefault(); });
    $('play').addEventListener('click', function () {
      Sound.unlock();
      if (ui.screen === 'setup') startStage();
    });
    $('openKeys').addEventListener('click', function () { openKeysSheet(this); });
    $('openControllers').addEventListener('click', function () { openControllers(this); });
    $('openPads').addEventListener('click', function () { openPadsSheet(this); });
    $('facade').addEventListener('click', wake);
    $('setupLang').addEventListener('click', function () { openLanguages(this); });
    svg($('setupLang'), icon('globe', 22));
    el('b', 'tongue', $('setupLang'));
    $('setupSound').addEventListener('click', toggleSound);
    var full = $('setupFull');
    if (document.fullscreenEnabled) {
      full.hidden = false;
      full.addEventListener('click', toggleFull);
      document.addEventListener('fullscreenchange', renderTools);
    }
  }

  function onOption(e) {
    var t = e.target;
    if (t.name === 'players') {
      settings.solo = t.value === '1'; // one person plays against the computer in the second window
      settings.players = Math.max(2, Number(t.value));
      if (!chosen.rounds) settings.rounds = settings.players === 2 ? 3 : 2;
    } else if (t.name === 'kind') { settings.kind = t.value; chosen.kind = true; }
    else if (t.name === 'mode') settings.mode = t.value;
    else if (t.name === 'blocks') settings.blocks = t.value;
    else if (t.name === 'rounds') { settings.rounds = Number(t.value); chosen.rounds = true; }
    else if (t.name === 'arr') settings.arr = t.value;
    else if (t.name === 'theme') settings.theme = t.value;
    else if (t.name === 'ghost') settings.ghost = t.value === 'on';
    else if (t.name === 'music') { settings.music = t.value === 'on'; if (settings.music) tasteMusic(currentPlace()); else if (Music) Music.stop(); }
    else if (t.name === 'skits') settings.skits = t.value === 'on';
    else if (t.name === 'lefty') {
      settings.pads = [0, 1, 2, 3].map(function (i) { return cleanPad(settings.pads && settings.pads[i]); });
      settings.pads[Number(t.value)].side = t.checked ? 'right' : 'left';
    } else if (t.name === 'nexts') settings.nexts = Number(t.value);
    else if (t.name === 'goodies') settings.goodies = t.value === 'on';
    else if (t.name === 'lives') settings.lives = Number(t.value);
    else if (t.name === 'cpu') settings.cpu = t.value;
    else if (t.name === 'easy') settings.easy[Number(t.value)] = t.checked;
    saveSettings();
    renderSetup();
  }

  function renderSeats() {
    var box = $('seats');
    box.textContent = '';
    box.style.setProperty('--n', settings.players);
    box.classList.add('live');
    for (var p = 0; p < settings.players; p++) {
      var seat = el('div', 'seat p' + p, box);
      var card = button('who-card', seat);
      card.setAttribute('data-seat', p);
      ariaLabel(card, 'Player ' + (p + 1) + ': ' + who(p) + '. Change character');
      card.style.setProperty('--i', p * 2);
      var face = el('span', 'face', card);
      if (Cast) face.innerHTML = Cast.portrait(settings.cast[p], 'idle');
      else svg(face, Art.symbol(p, 40));
      var name = el('span', 'who-name', card);
      svg(name, Art.symbol(p, 14));
      el('b', '', name, who(p));
      if (settings.solo && p === 1) el('small', 'cpu-tag', seat, 'Computer');
      // a little hop first, then the others come out
      card.addEventListener('click', function () {
        var it = this, seat = Number(it.getAttribute('data-seat')), face = it.querySelector('.face');
        if (!Cast || calm()) { openPicker(seat, it); return; }
        if (face.classList.contains('peek')) return;
        face.innerHTML = Cast.portrait(settings.cast[seat], 'happy');
        face.classList.add('peek');
        setTimeout(function () {
          face.classList.remove('peek');
          if (!it.isConnected || sheet || session) return;
          face.innerHTML = Cast.portrait(settings.cast[seat], 'idle');
          openPicker(seat, it);
        }, 380);
      });
      if (!(settings.solo && p === 1)) { // the computer has its own four levels
        var label = el('label', 'easy', seat);
        var input = el('input', '', label);
        input.type = 'checkbox'; input.name = 'easy'; input.value = String(p);
        input.checked = settings.easy[p];
        ariaLabel(input, 'Easy for ' + who(p));
        el('span', '', label, 'Easy');
      }
      // a right-handed player turns with the right thumb: arrows on the left. Left-handed is the mirror of that
      if (settings.kind === 'touch' && !(settings.solo && p === 1)) {
        var hand = el('label', 'easy lefty', seat);
        var box2 = el('input', '', hand);
        box2.type = 'checkbox'; box2.name = 'lefty'; box2.value = String(p);
        box2.checked = cleanPad(settings.pads && settings.pads[p]).side === 'right';
        ariaLabel(box2, who(p) + ' is left-handed');
        el('span', '', hand, 'Left-handed');
      }
    }
  }

  function screenSize() { return { w: window.innerWidth, h: window.innerHeight }; }
  function longSide() { var sc = window.screen || {}; return Math.max(sc.width || 0, sc.height || 0); }

  function renderSetup() {
    applyLook();
    var form = $('options'), size = screenSize();
    function check(name, value) {
      var list = form.querySelectorAll('input[name="' + name + '"]');
      for (var i = 0; i < list.length; i++) list[i].checked = list[i].value === String(value);
    }
    var want = { w: size.w, h: size.h, players: settings.players, kind: settings.kind, arr: settings.arr, safe: safeArea(), item: settings.goodies, long: longSide() };
    var solved = solveLayout(want);
    check('players', settings.solo ? 1 : settings.players);
    check('cpu', settings.cpu);
    show($('cpuSet'), settings.solo);
    setText($('seatNote'), 'Tap a character to change it. Easy means slower blocks and gentler attacks.');
    check('kind', settings.kind);
    check('mode', settings.mode);
    check('blocks', settings.blocks);
    setText($('blocksNote'), BLOCK_NOTES[settings.blocks]);
    MODES.forEach(function (m, i) { setText(form.querySelectorAll('.mode small')[i], ruleOf(m, settings.blocks)); });
    check('theme', settings.theme);
    check('rounds', settings.rounds);
    check('arr', solved.wanted);
    check('ghost', settings.ghost ? 'on' : 'off');
    check('music', settings.music ? 'on' : 'off');
    check('skits', settings.skits ? 'on' : 'off');
    renderPadNote();
    check('nexts', settings.nexts);
    check('goodies', settings.goodies ? 'on' : 'off');
    check('lives', settings.lives);

    var crowd = '', count = COUNT_WORDS[settings.players], state = fitState(want);
    if (state === 'rotate') crowd = count + ' boards fit when the screen is turned ' + (size.h >= size.w ? 'sideways' : 'upright') + '. Press Play, then turn it.';
    else if (state === 'none') crowd = count + ' boards need a bigger screen. Use a tablet or a computer.';
    setText($('crowdNote'), crowd);
    show($('crowdNote'), !!crowd);

    var arrNote = solved.ok && solved.fallback ?
      'No room for boards ' + ARR_NAMES[solved.wanted] + ' here: they will be ' + ARR_NAMES[solved.arr] + '.' : '';
    setText($('arrNote'), arrNote);
    show($('arrNote'), !!arrNote);

    var note = settings.kind === 'keys' && settings.players >= 3 ?
      'Some keyboards miss keys when many are pressed at once. If yours does, plug in a second one.' : '';
    setText($('kindNote'), note);
    show($('openPads'), settings.kind === 'touch');
    show($('kindNote'), !!note);

    var look = shownPlace + '|' + shownCast;
    if (changed('seats', look + '|' + settings.players + '|' + settings.solo + '|' + settings.easy.join(',') + '|' + settings.kind + '|' + JSON.stringify(settings.pads))) renderSeats();
    if (changed('facade', look + '|' + settings.players)) {
      $('facade').innerHTML = Art.facade(settings.players);
    }
    if (changed('modes', look)) {
      var pics = $('modes').querySelectorAll('.pic');
      MODES.forEach(function (m, i) { pics[i].innerHTML = Art.modePicture(m.id); });
    }
    renderTools();
  }
