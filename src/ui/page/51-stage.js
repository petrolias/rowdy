/* building the windows, starting and leaving a match */

  /* ================= building the stage ================= */

  function newSeed() {
    try {
      var a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      return a[0] >>> 0;
    } catch (e) { return (Date.now() ^ Math.floor(performance.now() * 1000)) >>> 0; }
  }

  function freshMatch() {
    var s = session.settings, players = [];
    for (var i = 0; i < s.players; i++) players.push({ easy: s.easy[i] && !(s.solo && i === 1) }); // the computer has levels of its own
    return Engine.createMatch({
      mode: s.mode, blocks: s.blocks, players: players, seed: newSeed(), goodies: s.goodies, lives: s.lives,
      handling: s.kind === 'touch' ? { das: 12, arr: 3 } : { das: 10, arr: 2 }
    });
  }

  var keyLabels = {};
  function keyLabel(code) {
    if (code.indexOf('Key') === 0) return keyLabels[code] || code.slice(3);
    if (code.indexOf('Digit') === 0) return code.slice(5);
    if (KEY_WORDS[code]) return KEY_WORDS[code];
    if (code.indexOf('Numpad') === 0) return 'Num ' + code.slice(6);
    return code;
  }
  function readLayoutMap() {
    try {
      if (!navigator.keyboard || !navigator.keyboard.getLayoutMap) return;
      navigator.keyboard.getLayoutMap().then(function (map) {
        map.forEach(function (label, code) {
          if (/^[a-z]$/i.test(label)) keyLabels[code] = label.toUpperCase();
        });
        if (session) session.mods.forEach(labelKeys);
      }).catch(function () {});
    } catch (e) { /* not allowed in this frame */ }
  }

  var HINTS = [['USE', 'box', 'Item'], ['TURNL', 'turnl', 'Turn'], ['TURN', 'turn', 'Turn'], ['SLAM', 'slam', 'Slam'], ['LEFT', 'left', 'Left'],
    ['SOFT', 'down', 'Down'], ['RIGHT', 'right', 'Right']];

  function labelKeys(mod) {
    if (!mod.chips.length) return;
    var s = session.settings;
    var set = Input.keysFor(s.players, s.keys)[mod.p];
    var spare = Input.keyMap(s.players, s.keys).Space;
    mod.chips.forEach(function (chip) {
      var code = set[chip.name], label = chip.label;
      var key = keyLabel(code);
      // Space helps player 1 in a two-player game, until somebody gives it another job
      var space = chip.name === 'SLAM' && code !== 'Space' && !!spare && spare.p === mod.p && spare.action === ACT.SLAM;
      var want = code + '|' + key + (space ? '+Space' : '');
      if (label.getAttribute('data-key') === want) return;
      label.setAttribute('data-key', want);
      label.textContent = '';
      var arrow = /^Arrow(Up|Down|Left|Right)$/.exec(code);
      if (arrow) svg(label, icon(arrow[1] === 'Up' ? 'down' : arrow[1].toLowerCase(), 18)).classList.toggle('flipy', arrow[1] === 'Up');
      else el('b', key.length > 2 ? 'long' : '', label, key);
      if (space) el('small', '', label, 'Space');
    });
  }

  function buildModule(p) {
    var s = session.settings;
    var root = el('div', 'mod p' + p + (s.solo && p === 1 ? ' cpu' : ''), $('mods'));
    var mod = { p: p, root: root, cache: {}, chips: [], buttons: {}, ready: false, resets: [] };

    mod.head = el('div', 'head', root);
    svg(mod.head, Art.symbol(p, 26)).classList.add('badge');
    var text = el('div', 'htext', mod.head);
    var r1 = el('div', 'r1', text), r2 = el('div', 'r2', text);
    mod.rows = [text, r1, r2];
    el('b', 'name', r1, who(p));
    mod.lives = el('span', 'lives', r1);
    mod.lives.setAttribute('role', 'img');
    if (s.goodies) {
      mod.cherries = el('span', 'cherries', r1);
      mod.cherries.setAttribute('role', 'img');
      svg(mod.cherries, icon('cherry', 12));
      mod.dots = [];
      for (var c = 0; c < CHERRIES; c++) mod.dots.push(el('i', '', mod.cherries));
    }
    var score = el('span', 'points', r2);
    el('small', '', score, 'Score ');
    mod.score = el('b', '', score, '0');
    mod.level = el('span', 'level', r2);
    el('small', 'lv-long', mod.level, 'Level ');
    el('small', 'lv-short', mod.level, 'Lv ');
    mod.levelNum = el('b', '', mod.level, '1');
    el('b', 'faster', mod.level, 'Faster!');
    mod.r1 = r1;
    mod.r2 = r2;
    mod.stats = [score, mod.level];
    // narrow boards have no room in the head: score and level move above the arrows
    mod.tally = el('div', 'tally', root);
    mod.tally.hidden = true;
    mod.pots = el('div', 'pots', r2);
    mod.potSpans = [];
    for (var i = 0; i < s.rounds; i++) mod.potSpans.push(svg(mod.pots, Art.icon('pot', 17)));
    mod.potNum = el('b', 'potnum', mod.pots);
    mod.pots.setAttribute('role', 'img');
    if (s.players > 2) {
      mod.tgt = el('div', 'tgt', r2);
      svg(mod.tgt, Art.icon('target', 15));
      mod.tgtSym = el('span', 'tgtsym', mod.tgt);
    }
    if (s.goodies && s.kind === 'keys') mod.mini = el('span', 'mini', r2);

    mod.nextCanvas = el('canvas', 'next', root);
    mod.nextCanvas.setAttribute('aria-hidden', 'true');
    mod.nextArt = Art.createNext(mod.nextCanvas);

    mod.awning = el('div', 'awning', root);
    mod.awnPic = el('div', 'awnpic', mod.awning);
    // only shown when the head had no room left for the symbol
    svg(mod.awning, Art.symbol(p, 14)).classList.add('badge', 'awnsym');
    mod.coming = el('div', 'coming' + (s.mode === 'pranks' ? ' pranks' : ''), mod.awning);
    if (s.mode === 'thief') mod.clock = el('div', 'clock', mod.awning);

    mod.win = el('div', 'win', root);
    mod.canvas = el('canvas', 'board', mod.win);
    mod.canvas.setAttribute('role', 'img');
    ariaLabel(mod.canvas, who(p) + '’s board');
    mod.board = Art.createBoard(mod.canvas);
    mod.squeeze = el('div', 'squeeze', mod.win, 'Squeeze! The floor is rising.');
    mod.squeeze.hidden = true;
    mod.count = el('div', 'count', mod.win);
    mod.count.hidden = true;
    buildWaiting(mod);
    mod.shutter = el('div', 'shutter', mod.win);
    mod.shutterText = el('div', 'shutter-text', mod.shutter);

    mod.sill = el('div', 'sill', root);

    if (s.kind === 'touch') buildControls(mod);
    else {
      mod.hints = el('div', 'hints' + (s.goodies ? '' : ' noitem'), root);
      HINTS.forEach(function (h) {
        if (h[0] === 'USE' && !s.goodies) return;
        var cap = el('div', 'cap k-' + h[0].toLowerCase(), mod.hints);
        var label = el('span', 'key', cap);
        var what = el('span', 'what', cap);
        var pic = svg(what, icon(h[1], 13));
        var word = el('span', 'word', what, h[2]);
        mod.chips.push({ name: h[0], node: cap, label: label, pic: pic, word: word, action: ACT[h[0]] });
      });
    }
    return mod;
  }

  function buildControls(mod) {
    var root = mod.root, p = mod.p;
    function ctl(cls, parent, name, label) {
      var b = button('ctl ' + cls, parent);
      b.tabIndex = -1;
      ariaLabel(b, who(p) + ' ' + label.toLowerCase());
      if (name) svg(b, Art.icon(name, 34));
      return b;
    }
    var pad = el('div', 'pad', root);
    mod.buttons.pad = pad;
    mod.buttons.left = ctl('left', pad, 'left', 'Left');
    mod.buttons.right = ctl('right', pad, 'right', 'Right');
    mod.buttons.down = ctl('down-b', root, 'down', 'Down');
    mod.buttons.slam = ctl('slam', root, 'slam', 'Slam');
    mod.buttons.turnl = ctl('turnl', root, 'turnl', 'Turn left');
    mod.buttons.turn = ctl('turn', root, 'turn', 'Turn right');
    el('span', 'lbl', mod.buttons.slam, 'Slam');
    el('span', 'lbl', mod.buttons.turnl, 'Turn');
    el('span', 'lbl', mod.buttons.turn, 'Turn');
    el('span', 'lbl', mod.buttons.down, 'Down');
    if (session.settings.goodies) {
      var item = mod.buttons.item = ctl('item empty', root, null, 'Use item');
      var pics = el('span', 'pocket', item);
      mod.itemBig = el('span', 'svg big', pics);
      mod.itemSmall = el('span', 'svg small', pics);
      mod.itemLbl = el('span', 'lbl', item, 'Item');
      hold(item, p, ACT.USE, mod);
    }

    // the pad is one piece so a finger can slide across it; on narrow boards Left and Right stand apart
    hold(pad, p, null, mod, false);
    hold(mod.buttons.left, p, ACT.LEFT, mod, true);
    hold(mod.buttons.right, p, ACT.RIGHT, mod, true);
    hold(mod.buttons.down, p, ACT.SOFT, mod);
    hold(mod.buttons.slam, p, ACT.SLAM, mod);
    hold(mod.buttons.turn, p, ACT.TURN, mod);
    hold(mod.buttons.turnl, p, ACT.TURNL, mod);
  }

  // press and hold, one source per finger
  function hold(node, p, action, mod, onlySplit) {
    var fingers = new Map();     // pointerId -> {action, shown}

    function paint() {
      if (action !== null) { setClass(node, 'down', fingers.size > 0); return; }
      var left = false, right = false;
      fingers.forEach(function (f) { if (f.action === ACT.LEFT) left = true; else right = true; });
      setClass(mod.buttons.left, 'down', left);
      setClass(mod.buttons.right, 'down', right);
    }
    // how far the finger is past the middle of the pad, towards the module's own right
    function sideOffset(x) {
      var l = mod.buttons.left.getBoundingClientRect(), r = mod.buttons.right.getBoundingClientRect();
      var cl = l.left + l.width / 2, cr = r.left + r.width / 2;
      return (x - (cl + cr) / 2) * (cr >= cl ? 1 : -1);
    }
    function end(e) {
      if (!fingers.has(e.pointerId)) return;
      fingers.delete(e.pointerId);
      if (session) session.input.release('ptr:' + e.pointerId);
      paint();
    }
    node.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || !session || ui.paused) return;
      if (onlySplit !== undefined && onlySplit !== (mod.arr === 'split')) return;
      e.preventDefault();
      Sound.unlock();
      try { node.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone */ }
      var a = action !== null ? action : (sideOffset(e.clientX) < 0 ? ACT.LEFT : ACT.RIGHT);
      fingers.set(e.pointerId, { action: a });
      session.input.press(p, a, 'ptr:' + e.pointerId);
      paint();
    });
    if (action === null) {
      node.addEventListener('pointermove', function (e) {
        var f = fingers.get(e.pointerId);
        if (!f || !session) return;
        var off = sideOffset(e.clientX);
        var want = f.action === ACT.LEFT && off > 6 ? ACT.RIGHT : f.action === ACT.RIGHT && off < -6 ? ACT.LEFT : f.action;
        if (want === f.action) return;
        f.action = want;
        session.input.release('ptr:' + e.pointerId);
        session.input.press(p, want, 'ptr:' + e.pointerId);
        paint();
      });
    }
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
    node.addEventListener('lostpointercapture', end);
    mod.resets.push(function () { fingers.clear(); paint(); });
  }

  function buildBar() {
    var bar = $('bar');
    bar.textContent = '';
    function mk(cls, icon, label, fn) {
      var b = button('btn ' + cls, bar);
      if (icon) svg(b, Art.icon(icon, 22));
      if (label) el('span', 'label', b, label);
      onPress(b, fn);
      return b;
    }
    session.backButton = mk('back', 'home', 'Home', goHome);
    ariaLabel(session.backButton, 'Home');
    session.startButton = mk('ink start', 'play', 'Start now', function () { if (ui.screen === 'ready' && !ui.paused) startCountdown(); });
    session.pauseButton = mk('icon pause-b', 'pause', '', function () { if (ui.paused) resume(); else pause('user'); });
    ariaLabel(session.pauseButton, 'Pause');
    el('span', 'spacer', bar);
    session.soundButton = mk('icon sound-b', null, '', toggleSound);
    session.fullButton = null;
    if (document.fullscreenEnabled) session.fullButton = mk('icon full-b', null, '', toggleFull);
  }

  // straight home when nothing would be lost, else ask first
  function goHome() {
    if (ui.screen === 'ready') return quit();
    if (ui.screen === 'matchEnd') return;
    ui.backToPlay = !ui.paused;
    if (!ui.paused) pause('user');
    ui.pauseReason = 'user';
    ui.confirm = 'quit';
    renderChrome();
  }

  function placeFor(round) {
    var t = session.settings.theme;
    if (t !== 'tour') return t;
    return PLACES.length ? PLACES[(round - 1) % PLACES.length].id : 'city';
  }

  function paintAwning(mod) {
    var a = mod.awnSize;
    if (!a) return;
    mod.awnPic.innerHTML = Art.awning(mod.p, a.w, a.h);
  }

  // a new place changes colours and pictures only: nothing moves, so nothing pauses
  function paintPlace() {
    if (!applyLook() && $('backdrop').getAttribute('data-place') === session.place) return;
    $('backdrop').setAttribute('data-place', session.place);
    $('backdrop').innerHTML = Scenes ? Scenes.backdrop(session.place) : '';
    session.mods.forEach(function (mod) {
      paintAwning(mod);
      mod.cache = {};
      mod.dirty = true;
    });
  }

  function makeInput() {
    var s = session.settings;
    session.input = Input.create({ players: s.players, kind: s.kind, keys: s.keys });
    session.input.attachKeys(window, { onKey: onKey });
  }

  function rebind() {
    session.input.detach();
    makeInput();
    session.mods.forEach(function (mod) { mod.cache = {}; labelKeys(mod); });
    renderChrome();
    render(performance.now());
  }

  function openStage(s) {
    closeStage();
    session = {
      settings: s, input: null, wins: [], scores: [], mods: [], match: null, flights: [], ready: [], skits: Math.floor(Math.random() * 4), skitUntil: 0, lastHit: {}, brain: {}, round: 0, place: null,
      best: readBest(s.mode), newBest: false, message: null, lastSaid: -10000
    };
    session.bestBefore = session.best;
    session.place = placeFor(1);
    for (var i = 0; i < s.players; i++) { session.wins.push(0); session.scores.push(0); session.ready.push(false); }
    show($('setup'), false);
    show($('stage'), true);
    $('stage').className = 'kind-' + s.kind + ' mode-' + s.mode;
    $('backdrop').removeAttribute('data-place');
    applyLook();
    buildBar();
    for (var p = 0; p < s.players; p++) session.mods.push(buildModule(p));
    paintPlace();
    makeInput();
    renderTools();
  }

  function closeStage() {
    if (!session) return;
    endHello(true);
    if (Music) Music.stop();
    session.input.detach();
    session.skitUntil = 0;
    show($('skit'), false);
    $('mods').textContent = '';
    $('bar').textContent = '';
    $('backdrop').textContent = '';
    show($('toast'), false);
    if (fx) fx.clear();
    session = null;
    layout = null;
  }

  function newRound() {
    session.match = freshMatch();
    session.flights = [];
    session.fasterUntil = 0;
    session.round++;
    session.place = placeFor(session.round);
    if (fx) fx.clear();
    session.mods.forEach(function (mod) {
      mod.cache = {};
      mod.squeezeUntil = 0;
      mod.dirty = true;
      mod.squeeze.hidden = true;
    });
    paintPlace();
  }

  function startStage() {
    var s = copy(settings);
    count('/play/' + s.mode + '/' + s.players + '-players-' + s.kind);
    openStage(s);
    newRound();
    ui.paused = false; ui.confirm = null;
    setScreen('ready');
    blurFocus();
    relayout(true);
    sayHello();
    if (s.kind === 'keys' && !document.hasFocus()) pause('focus');
  }

  function quit() {
    closeSheet();
    closeStage();
    ui.paused = false; ui.confirm = null; ui.pauseReason = null;
    show($('stage'), false);
    show($('veil'), false);
    show($('tooSmall'), false);
    show($('setup'), true);
    ui.screen = 'setup';
    renderSetup();
    $('play').focus({ preventScroll: true });
  }

  function restartMatch() {
    stopSkit();
    session.wins = session.wins.map(function () { return 0; });
    session.scores = session.scores.map(function () { return 0; });
    session.bestBefore = session.best;
    session.newBest = false;
    ui.paused = false; ui.confirm = null;
    newRound();
    startCountdown();
  }
