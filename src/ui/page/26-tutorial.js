/* the practice window: the real engine, one player, no rival. One thing to try at a time */

  /* ================= tutorial ================= */

  var LESSONS = [
    { words: 'Tap an arrow to move.', glow: ['left', 'right'], done: 'move' },
    { words: 'Now turn the piece.', glow: ['turn'], done: 'turn' },
    { words: 'Slam it down!', glow: ['slam'], done: 'slam' },
    { words: 'Fill the gap to clear the row.', glow: ['left', 'right', 'slam'], done: 'clear' }
  ];
  var TUT_BUTTONS = [['left', 'left', 'Left', ACT.LEFT], ['right', 'right', 'Right', ACT.RIGHT], ['turn', 'turn', 'Turn', ACT.TURN],
    ['slam', 'slam', 'Slam', ACT.SLAM]];
  var tut = null;

  // practice is played in the first game against a rival. A skill of it that has a lesson comes last
  var TUT_GAME = gameOf(firstGame('rivals'));
  var TUT_SKILL = SKILLS.filter(function (s) {
    return Looks.skill[s.id].lesson && TUT_GAME.skills[Engine.BLOCK_SETS[0].id].indexOf(s.id) >= 0;
  })[0];
  var TUT_LESSON = TUT_SKILL && Looks.skill[TUT_SKILL.id].lesson;
  if (TUT_SKILL) {
    LESSONS.push({ words: TUT_LESSON.words, glow: [TUT_SKILL.id], done: TUT_SKILL.id });
    TUT_BUTTONS.push([TUT_SKILL.id, TUT_SKILL.id, TUT_SKILL.name, 0]); // 0: it uses the pocket
  }
  function isSkillButton(name) { return !!TUT_SKILL && name === TUT_SKILL.id; }

  function practiceMatch() {
    var match = Engine.createMatch({ mode: TUT_GAME.id, blocks: Engine.BLOCK_SETS[0].id, players: [{}, {}], seed: 7, skills: false });
    var rest = match.players[1]; // nobody plays the other window
    rest.piece = null; rest.timer = 1e9;
    match.nextSqueezeTick = 1e9;
    return match;
  }

  function openTutorial(opener) {
    openSheet({ type: 'tutorial', opener: opener });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card tutorial';
    el('h2', 'sr', card, 'Practice').id = 'sheetTitle';
    var t = tut = { match: practiceMatch(), step: 0, pressed: 0, use: null, wait: 0, acc: 0, last: null, sheet: sheet, buttons: {} };
    t.win = el('div', 'tut-win', card);
    t.canvas = el('canvas', '', t.win);
    var side = el('div', 'tut-side', card);
    var bubble = el('div', 'tut-bubble', side);
    bubble.setAttribute('role', 'status');
    t.words = el('b', '', bubble);
    t.pet = el('div', 'tut-pet', side);
    if (Scenes) t.pet.innerHTML = Scenes.pet(currentPlace());
    var keys = el('div', 'tut-keys', side);
    TUT_BUTTONS.forEach(function (d) {
      var b = button('btn ' + d[0], keys);
      svg(b, icon(d[1], 30));
      ariaLabel(b, d[2]);
      b.addEventListener('pointerdown', function (e) { if (e.button > 0) return; e.preventDefault(); Sound.unlock(); tutPress(d[0]); });
      b.addEventListener('click', function (e) { if (e.detail === 0) { Sound.unlock(); tutPress(d[0]); } });
      t.buttons[d[0]] = b;
    });
    t.close = button('btn wide leave', side, 'Leave practice');
    t.close.addEventListener('click', closeSheet);

    var room = screenSize(), tall = room.h >= room.w;
    var cell = Math.max(10, Math.floor(Math.min((room.h - (tall ? 310 : 48)) / ROWS, (tall ? room.w - 56 : room.w / 2) / COLS, 30)));
    t.board = Art.createBoard(t.canvas);
    t.board.resize(cell, window.devicePixelRatio || 1);
    tutLesson(0);
    window.requestAnimationFrame(tutFrame);
  }

  function tutPress(name) {
    if (!tut || tut.step >= LESSONS.length) return;
    if (isSkillButton(name)) tut.use = 0;
    else TUT_BUTTONS.forEach(function (d) { if (d[0] === name) tut.pressed |= d[3]; });
  }

  function cells(match, fill) {
    var p = match.players[0], w = Engine.W;
    for (var i = 0; i < p.board.length; i++) {
      var on = fill(i % w, Math.floor(i / w));
      p.board[i] = on ? Engine.CELL.JUNK : 0;
      p.links[i] = 0;
      p.goods[i] = 0;
    }
    p.boardRev++;
  }

  // a new piece starts where it can be seen whole
  function lower(p) { if (p.piece) p.piece.y = Math.max(p.piece.y, Engine.HIDDEN + 1); }

  // sets the window up for a lesson; also after a miss
  function tutBoard() {
    var match = tut.match, p = match.players[0], lesson = LESSONS[tut.step], last = Engine.H - 1;
    lower(p);
    if (lesson.done === 'clear') {
      // a flat piece two steps to the right of the gap clears the bottom row
      cells(match, function (x, y) { return y === last && (x < 1 || x > 4); });
      if (p.piece) { p.piece.type = 1; p.piece.rot = 0; p.piece.x = 3; }
    } else if (isSkillButton(lesson.done)) {
      cells(match, function (x, y) { return TUT_LESSON.pile(x, y, last, Engine.W); });
      p.pocket.length = 0;
      p.pocket.push(TUT_SKILL.id);
    } else cells(match, function () { return false; });
  }

  function tutLesson(step) {
    tut.step = step;
    var lesson = LESSONS[step];
    TUT_BUTTONS.forEach(function (d) {
      var b = tut.buttons[d[0]], on = !!lesson && lesson.glow.indexOf(d[0]) >= 0;
      setClass(b, 'glow', on);
      show(b, !isSkillButton(d[0]) || (!!lesson && lesson.done === d[0]));
    });
    if (lesson) {
      words(tut.words, lesson.words);
      tut.fresh = true;
    } else {
      words(tut.words, 'Well done! Now you can play.');
      words(tut.close, 'Got it');
      tut.close.classList.add('ink');
      tut.close.focus({ preventScroll: true });
    }
  }

  function tutCheer() {
    Sound.play('win');
    tut.pet.classList.remove('yay');
    void tut.pet.offsetWidth;
    tut.pet.classList.add('yay');
  }

  function tutTick(now) {
    var t = tut;
    // a practice window that filled up starts again, on the same lesson
    if (t.match.over) { t.match = practiceMatch(); t.fresh = !t.wait && t.step < LESSONS.length; t.miss = 0; }
    var match = t.match, p = match.players[0];
    if (t.wait > 0) {
      t.wait--;
      if (!t.wait) tutLesson(t.step + 1);
    }
    // a lesson starts when there is a piece to try it with
    if (t.fresh && p.piece && !t.wait) { t.fresh = false; tutBoard(); }
    p.motion.fall = 0; // nothing falls by itself here
    p.motion.lock = 0;
    var events = Engine.step(match, [{ held: 0, pressed: t.pressed, use: t.use }, { held: 0, pressed: 0 }]);
    if (events.some(function (ev) { return ev.type === 'spawn' && ev.p === 0; })) lower(p);
    t.pressed = 0;
    t.use = null;
    t.board.onEvents(events, 0, now);
    var lesson = LESSONS[t.step];
    events.forEach(function (ev) {
      if (ev.p !== 0) return;
      if (ev.type === 'slam') Sound.play('slam');
      else if (ev.type === 'turn') Sound.play('turn');
      else if (ev.type === 'move' && ev.dx) Sound.play('move');
      else if (ev.type === 'clear') Sound.play('clear', ev.n);
      else if (TUT_SKILL && ev.type === TUT_SKILL.id) Sound.play(TUT_LESSON.heard);
      if (!lesson || t.wait) return;
      var done = ev.type === lesson.done && (ev.type !== 'move' || ev.dx);
      if (done) { t.wait = 45; tutCheer(); }
      else if (ev.type === 'lock' && lesson.done === 'clear') t.miss = 30;
    });
    if (t.miss && !t.wait) { t.miss--; if (!t.miss) t.fresh = true; }
    else if (t.wait) t.miss = 0;
  }

  function tutFrame(now) {
    var t = tut;
    if (!t || sheet !== t.sheet) { if (t && sheet !== t.sheet) tut = null; return; }
    t.acc += t.last === null ? 0 : Math.min(now - t.last, 100);
    t.last = now;
    while (t.acc >= STEP) { t.acc -= STEP; tutTick(now); }
    t.board.draw(t.match, 0, now, { ghost: true });
    window.requestAnimationFrame(tutFrame);
  }

  // registered before the sheet's own key listener, which stops every key from going further
  window.addEventListener('keydown', function (e) {
    if (!sheet || sheet.type !== 'tutorial' || e.repeat) return;
    var keys = Input.keysFor(2, settings.keys)[0], name = null;
    if (e.code === 'ArrowLeft' || e.code === keys.LEFT) name = 'left';
    else if (e.code === 'ArrowRight' || e.code === keys.RIGHT) name = 'right';
    else if (e.code === 'ArrowUp' || e.code === keys.TURN || e.code === keys.TURNL) name = 'turn';
    else if (e.code === 'ArrowDown' || e.code === 'Space' || e.code === keys.SLAM) name = 'slam';
    else if (TUT_SKILL && (e.code === keys.USE || e.code === TUT_LESSON.key)) name = TUT_SKILL.id;
    // Enter and Space keep working on the buttons themselves
    if (!name || (e.code === 'Space' && document.activeElement && document.activeElement.tagName === 'BUTTON')) return;
    e.preventDefault();
    Sound.unlock();
    tutPress(name);
  }, true);
