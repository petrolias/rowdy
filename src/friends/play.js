/* phones on one Wi-Fi: one match on several devices. The starter's device puts everybody's presses in order and
   sends them on; every device runs the same repeatable engine with them, so all windows stay the same. */

  /* ================= playing together over the line ================= */

  var BATCH = 3; // ticks in one message
  var CHECK = 60; // ticks between two looks at whether the devices still show the same match

  function isGuest() { return !!(net && net.seat); }

  // the engine needs the same settings on every device; keys or touch is each device's own business
  function friendsStage(shared) {
    var s = copy(settings);
    Object.keys(shared).forEach(function (k) { s[k] = copy(shared[k]); });
    s.solo = false;
    return s;
  }

  function startFriends() {
    var now = castNow();
    if (now.n < 2 || net.seat) return;
    var shared = {
      mode: settings.mode, blocks: settings.blocks, theme: settings.theme, players: now.n, cast: now.cast, seats: now.seats,
      rounds: now.n === 2 ? 3 : 2, easy: [false, false, false, false], skills: settings.skills !== false, goodies: settings.goodies,
      handling: { das: 12, arr: 3 }, choices: copy(settings.choices)
    };
    net.line.send({ t: 'open', open: false });
    net.playing = true;
    closeSheet();
    openFriendsStage(friendsStage(shared));
    newRound();
    startCountdown();
    celebrate();
    relayout(true);
  }

  function openFriendsStage(s) {
    net.me = s.seats.indexOf(net.seat);
    uiCarryOn();
    openStage(s);
    resetLine();
    blurFocus();
  }

  function resetLine() {
    net.frames = [];  // ticks still to be played (guest) or to be sent (starter)
    net.queue = [];   // by player: presses that arrived and are not used yet
    net.held = [];
    net.sent = '';
    net.check = null; // the starter's: [tick, hash] waiting to be sent
    net.checks = {};  // a guest's: what the starter had, by tick
    net.asked = false;
  }

  // the starter has just dealt a round: everybody else gets the same one
  function shareRound() {
    if (!net || !net.playing || net.seat) return;
    var s = session.settings, shared = {};
    ['mode', 'blocks', 'theme', 'players', 'cast', 'seats', 'rounds', 'easy', 'skills', 'goodies', 'handling', 'choices'].forEach(function (k) { shared[k] = s[k]; });
    resetLine();
    net.line.send({ t: 'all', d: { k: 'round', s: shared, seed: net.seed, round: session.round, wins: session.wins, scores: session.scores } });
  }

  // a guest hears from the starter
  function netRound(d) {
    if (!net || !net.seat || !d) return;
    if (d.k === 'f') { takeFrames(d); return; }
    if (d.k === 'match') { takeMatch(d); return; }
    if (d.k !== 'round') return;
    var opening = !net.playing;
    if (opening) {
      net.playing = true;
      closeSheet();
      openFriendsStage(friendsStage(d.s));
    }
    stopSkit();
    resetLine();
    net.seed = d.seed;
    session.round = d.round - 1;
    session.wins = d.wins.slice();
    session.scores = d.scores.slice();
    newRound();
    startCountdown();
    if (opening) celebrate();
    relayout(true);
  }

  function takeFrames(d) {
    if (!net.playing) return;
    // the starter only sends while the match runs: if it is over here, this device is off
    if (session.match.over) askForMatch();
    net.frames.push.apply(net.frames, d.f);
    if (d.h) net.checks[d.h[0]] = d.h[1];
  }

  function checkMatch() {
    var tick = session.match.tick, want = net.checks[tick];
    if (want === undefined) return;
    delete net.checks[tick];
    if (Engine.hash(session.match) !== want) askForMatch();
  }

  function askForMatch() {
    if (net.asked) return;
    net.asked = true;
    net.line.send({ t: 'up', d: { k: 'off' } });
  }

  // the starter's match replaces the one of the device that asked
  function takeMatch(d) {
    if (!net.playing || d.to !== net.seat) return;
    resetLine(); // what waited is older than this match
    // over on both sides: the score is not counted a second time
    if (!(session.match.over && d.m.over) && !loadMatch(d.m)) return;
    session.wins = d.wins.slice();
    session.scores = d.scores.slice();
    renderChrome();
  }

  function sendMatch(seat) {
    sendFrames(); // the guest drops them; the others must have them first
    net.line.send({ t: 'all', d: { k: 'match', to: seat, m: session.match, wins: session.wins, scores: session.scores } });
  }

  function sendFrames() {
    if (!net.frames.length) return;
    var d = { k: 'f', f: net.frames.splice(0) };
    if (net.check) { d.h = net.check; net.check = null; }
    net.line.send({ t: 'all', d: d });
  }

  // the starter hears a guest's presses, or that a guest is off
  function netInput(seat, d) {
    if (!net || !net.playing || !d) return;
    var p = session.settings.seats.indexOf(seat);
    if (p < 1) return;
    if (d.k === 'off') { sendMatch(seat); return; }
    if (d.k !== 'in' || !Array.isArray(d.i)) return;
    var q = net.queue[p] || (net.queue[p] = []);
    q.push(d.i);
    if (q.length > 8) q.splice(0, q.length - 8);
  }

  function seatsChanged() {
    session.settings.seats.forEach(function (seat, p) {
      if (!net.seats[seat]) { net.queue[p] = []; net.held[p] = 0; }
    });
  }

  // what this device presses, from whichever keys, buttons or controller: [held, pressed, use]
  function ownInput() {
    var held = 0, pressed = 0;
    for (var i = 0; i < session.match.players.length; i++) {
      var got = session.input.take(i);
      held |= got.held;
      pressed |= got.pressed;
    }
    var input = { held: held, pressed: pressed };
    pocketInput(net.me, input);
    return [input.held, input.pressed, input.use];
  }

  function playTick(row, now) {
    runTick(row.map(function (i) { return { held: i[0], pressed: i[1], use: i[2] }; }), now);
    if (net && net.seat) checkMatch();
  }

  // one tick of the starter's clock
  function hostTick(now) {
    var row = [ownInput()];
    for (var p = 1; p < session.match.players.length; p++) {
      var got = net.queue[p] && net.queue[p].shift();
      if (got) net.held[p] = got[0];
      row.push([net.held[p] || 0, got ? got[1] : 0, got ? got[2] : null]);
    }
    net.frames.push(row);
    playTick(row, now);
    var m = session.match;
    if (m.tick % CHECK === 0 || m.over) net.check = [m.tick, Engine.hash(m)];
    if (net.frames.length >= BATCH || m.over) sendFrames();
  }

  function netAdvance(dt, now) {
    ui.acc += dt;
    while (net && ui.screen === 'play' && ui.acc >= STEP - 0.01) {
      ui.acc -= STEP;
      if (!net.seat) { hostTick(now); continue; }
      var mine = ownInput(), text = mine[0] + '|' + mine[1] + '|' + mine[2];
      if (mine[1] || mine[2] !== null || text !== net.sent) {
        net.sent = mine[0] + '|0|null';
        net.line.send({ t: 'up', d: { k: 'in', i: mine } });
      }
      if (net.frames.length) playTick(net.frames.shift(), now);
    }
    // a guest who fell behind catches up
    for (var i = 0; net && net.seat && ui.screen === 'play' && net.frames.length > 2 * BATCH && i < 600; i++) playTick(net.frames.shift(), now);
  }

  // this device's window big with its buttons, the others small in a column at the side
  function solveFriends(args) {
    var me = args.me, n = args.players, one = Object.assign({}, args, { players: 1, me: null });
    if (args.together) {
      var shared = solveTogether(one);
      shared.modules[0].p = me;
      return shared;
    }
    var side = clamp(Math.round(args.w * 0.2), 72, 190);
    one.w = args.w - side;
    var out = solveLayout(one);
    var mine = out.modules[0];
    mine.p = me;
    out.w = args.w;
    var top = out.barVertical ? 8 : out.bar.h + 4;
    var middle = args.w - side + Math.floor(side / 2);
    if (args.kind === 'touch' && args.w > args.h && args.h < 600 && mine.arr !== 'under') { // a phone held sideways
      var head = mine.parts.head, over = head.x + head.w > mine.parts.win.x && head.x < mine.parts.win.x;
      middle = mine.x + toEdge(mine, side);
      if (over) top = Math.max(top, mine.y + head.y + head.h + 4);
    }
    var each = Math.min(300, Math.floor((args.h - top - 8) / (n - 1)));
    var gap = 12; // room for the clock, so it does not hide the name above
    var cell = Math.max(2, Math.min(14, Math.floor((side - 14) / COLS), Math.floor((each - 40 - gap) / ROWS)));
    var w = cell * COLS + 2 * FRAME, h = cell * ROWS + 2 * FRAME, x = middle - Math.floor(w / 2), k = 0;
    for (var p = 0; p < n; p++) {
      if (p === me) continue;
      var m = rect(x, top + k++ * each, w, h + 36 + gap);
      m.p = p; m.flip = false; m.arr = 'mini'; m.mini = true; m.cell = cell;
      m.parts = { head: rect(0, 0, w, 20), awning: rect(0, 20 + gap, w, 12), win: rect(0, 32 + gap, w, h), sill: rect(0, 32 + gap + h, w, 4) };
      out.modules.push(m);
    }
    return out;
  }
