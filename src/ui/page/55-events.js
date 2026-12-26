/* what is heard, seen and said when something happens */

  /* ================= events: sound, flights, words ================= */

  function say(text, urgent) {
    if (!session) return;
    session.message = text;
    if (urgent) session.lastSaid = -10000;
  }

  function flushSpeech() {
    if (!session || !session.message || ui.wall - session.lastSaid < 1000) return;
    session.lastSaid = ui.wall;
    setText($('live'), session.message);
    session.message = null;
  }

  function fly(from, to, kind, n, id, now) {
    var a = session.mods[from], b = session.mods[to];
    if (!a || !b || !layout || !layout.ok || !fx) return;
    var sr = $('stage').getBoundingClientRect();
    var ra = a.win.getBoundingClientRect(), rb = b.awning.getBoundingClientRect();
    fx.fly({
      x0: ra.left + ra.width / 2 - sr.left, y0: ra.top + ra.height / 2 - sr.top,
      x1: rb.left + rb.width / 2 - sr.left, y1: rb.top + rb.height / 2 - sr.top,
      kind: kind, n: n, player: from, id: id, now: now
    });
    session.flights.push({ to: to, kind: kind, n: kind === 'junk' ? n : 1, until: ui.clock + FLIGHT_MS });
    session.fxLive = true;
  }

  // a collected goodie flies from its cell to where it is kept
  function flyGood(ev, now) {
    var mod = session.mods[ev.p];
    if (!mod || !layout || !layout.ok || !fx) return;
    var sr = $('stage').getBoundingClientRect(), box = mod.canvas.getBoundingClientRect();
    var cell = box.width / COLS, flip = mod.root.classList.contains('flip');
    var name = GOODS[ev.kind];
    var home = name === 'cherry' ? mod.cherries : name === 'heart' ? mod.lives : mod.buttons.item || mod.head;
    var to = home && home.offsetWidth ? home.getBoundingClientRect() : mod.head.getBoundingClientRect();
    var x = (ev.x + 0.5) * cell, y = (ev.y - Engine.HIDDEN + 0.5) * cell;
    fx.fly({
      x0: (flip ? box.right - x : box.left + x) - sr.left, y0: (flip ? box.bottom - y : box.top + y) - sr.top,
      x1: to.left + to.width / 2 - sr.left, y1: to.top + to.height / 2 - sr.top,
      kind: 'good', id: ev.kind, n: 1, player: ev.p, now: now
    });
    session.fxLive = true;
  }

  function handle(events, now) {
    if (!events.length) return;
    var m = session.match;
    session.mods.forEach(function (mod) {
      mod.board.onEvents(events, mod.p, now);
      mod.dirty = true;
    });
    events.forEach(function (ev) {
      var p = ev.p;
      switch (ev.type) {
        case 'move': if (ev.dx) Sound.play('move'); break;
        case 'turn': Sound.play('turn'); break;
        case 'lock': Sound.play('lock'); break;
        case 'slam': Sound.play('slam'); break;
        case 'clear': Sound.play('clear', ev.n); break;
        case 'attack':
          if (ev.p !== null && ev.to !== undefined) session.lastHit[ev.to] = ev.p;
          if (ev.kind === 'junk') {
            Sound.play('throw');
            fly(p, ev.to, 'junk', ev.amount, undefined, now);
            say(who(p) + (ev.back ? ' sent back ' : ' sent ') + ev.amount + (ev.amount === 1 ? ' row' : ' rows') + ' to ' + who(ev.to) + '.');
          } else if (ev.kind === 'prank') {
            Sound.play('prank');
            fly(p, ev.to, 'prank', 1, ev.id, now);
            say(who(p) + ' sent ' + PRANKS[ev.id] + ' to ' + who(ev.to) + '.');
          } else if (ev.kind === 'steal') {
            Sound.play('steal');
            fly(ev.to, p, 'steal', 1, undefined, now);
            say(who(p) + ' stole ' + Math.round(ev.amount / 60) + ' seconds from ' + who(ev.to) + '.');
          } else if (ev.kind === 'bomb') {
            Sound.play('throw');
            fly(p, ev.to, 'bomb', 1, undefined, now);
            say(who(ev.to) + ' has the potato.');
          }
          break;
        case 'prankStart':
          if (ev.id === 'flip') say(who(p) + ': left and right are swapped.');
          break;
        case 'bombNew': Sound.play('prank'); say(who(p) + ' has the potato.'); break;
        case 'good':
          Sound.play(GOODS[ev.kind] === 'cherry' ? 'cherry' : 'item');
          flyGood(ev, now);
          if (GOODS[ev.kind] !== 'cherry') say(who(p) + ' got a ' + GOOD_NAMES[GOODS[ev.kind]].toLowerCase() + '.');
          break;
        case 'use':
          Sound.play(GOODS[ev.kind] === 'umbrella' ? 'shield' : 'use');
          say(who(p) + ' used the ' + GOOD_NAMES[GOODS[ev.kind]].toLowerCase() + '.');
          break;
        case 'blocked': Sound.play('shield'); break;
        case 'blast': Sound.play('blast'); break;
        case 'lifeUp': Sound.play('lifeUp'); say(who(p) + ' gets a life.'); break;
        case 'lifeLost': playSkit(culprit(p), p); Sound.play('lifeLost'); say(who(p) + ' lost a life.'); break;
        case 'levelUp': renderMusic(); session.fasterUntil = ui.clock + 1200; say('Faster! Level ' + (ev.level + 1) + '.'); break;
        case 'junkLand': Sound.play('drop'); break;
        case 'boom': Sound.play('boom'); say('Boom! ' + who(p) + ' gets ' + ev.rows + ' rows.'); break;
        case 'squeezeStart':
          session.mods.forEach(function (mod) { mod.squeezeUntil = ui.clock + 3000; });
          say('Squeeze! The floor is rising.');
          break;
        case 'out': Sound.play('out'); say(who(p) + ' is out.'); renderShutters(); break;
      }
    });
    // one warning beat a second in the last moments
    if (m.bomb && m.bomb.live && m.bomb.fuse <= 300 && m.bomb.fuse % 60 === 0) Sound.play('tick');
  }
