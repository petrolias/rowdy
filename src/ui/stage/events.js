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
    var a = screenOf(from), b = screenOf(to);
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

  // the character by a window smiles or frowns for a moment
  function react(p, mood) {
    var mod = session.mods[p];
    if (!Cast || !mod || !mod.face || calm()) return;
    clearTimeout(mod.moodEnd);
    var id = session.settings.cast[p]; // the game may be gone when the moment ends
    mod.face.innerHTML = Cast.portrait(id, mood);
    mod.moodEnd = setTimeout(function () { mod.face.innerHTML = Cast.portrait(id, 'idle'); }, 1200);
  }

  // paper out of the window for cleared rows (src/effects/lineParty.js)
  function party(p, rows) {
    var win = screenOf(p);
    if (!win || !layout || !layout.ok) return;
    globalThis.RowdyFx.get('lineParty').show(win.win, rows, Scenes ? Scenes.pet(session.place) : '');
  }

  // junk landed on a window: its owner huffs, and the window shakes (src/effects/grumpy.js)
  function grumpy(p) {
    var win = screenOf(p), mod = session.mods[p];
    if (!win || !mod || !Cast || !layout || !layout.ok) return;
    globalThis.RowdyFx.get('grumpy').show(win.win, Cast.portrait(session.settings.cast[p], 'sad'));
    globalThis.RowdyFx.get('boardShake').start(mod.root, 500);
  }

  // a collected skill flies from the window into the pocket
  function flyToPocket(p, id, now) {
    var mod = session.mods[p], win = screenOf(p);
    if (!mod || !mod.pocket || mod.root.classList.contains('mini') || !layout || !layout.ok || !fx) return;
    var sr = $('stage').getBoundingClientRect(), from = win.win.getBoundingClientRect(), to = mod.pocket.getBoundingClientRect();
    fx.fly({
      x0: from.left + from.width / 2 - sr.left, y0: from.top + from.height * 0.7 - sr.top,
      x1: to.left + to.width / 2 - sr.left, y1: to.top + to.height / 2 - sr.top,
      kind: 'good', id: id, n: 1, player: p, now: now
    });
    session.fxLive = true;
  }

  // seconds or rows were taken: say it big on that window, so nobody misses it
  function loss(p, kind, picture, label) {
    var mod = session.mods[p] || session.mods[0], win = screenOf(p);
    if (!mod || !win || !layout || !layout.ok) return;
    var sr = $('stage').getBoundingClientRect(), r = win.win.getBoundingClientRect();
    var box = el('div', 'loss ' + kind, $('stage'));
    box.style.left = (r.left + r.width / 2 - sr.left) + 'px';
    box.style.top = (r.top + r.height * 0.45 - sr.top) + 'px';
    var big = el('span', 'big', box);
    svg(big, icon(picture, 96));
    el('b', '', box, label);
    globalThis.RowdyFx.get('boardShake').start(mod.root, 1800);
    setTimeout(function () { box.remove(); }, 1800);
  }

  // what the looks of the skills and mechanics may do on the stage
  function onStage(now) {
    return {
      now: now, Art: Art, Sound: Sound, el: el, svg: svg, show: show, setClass: setClass, hoverText: hoverText,
      who: who, say: say, fly: fly, loss: loss, cheer: cheer, inFlight: inFlight, renderMusic: renderMusic, forgetDrawn: forgetDrawn,
      screens: function () { return session.screens; },
      clock: function () { return ui.clock; },
      faster: function () { session.fasterUntil = ui.clock + 1200; },
      playing: function () { return ui.screen === 'play' && !ui.paused; }
    };
  }
  // the parts of a mechanic look that a window is built with
  function atMechanics(mode, hook, mod) {
    mechanicLooks(mode).forEach(function (look) { if (look[hook]) look[hook](mod, onStage(0)); });
  }
  function windowName(mode) {
    return mechanicLooks(mode).map(function (look) { return look.label; }).filter(Boolean)[0];
  }

  function handle(events, now) {
    if (!events.length) return;
    var m = session.match;
    session.screens.forEach(function (mod) {
      mod.board.onEvents(events, m.shared ? null : mod.p, now);
      mod.dirty = true;
    });
    events.forEach(function (ev) {
      var p = ev.p;
      switch (ev.type) {
        case 'move': if (ev.dx) Sound.play('move'); break;
        case 'turn': Sound.play('turn'); break;
        case 'lock':
          Sound.play('lock');
          if (globalThis.RowdyFlags.get('demoLineParty')) party(p, (session.partyTry = (session.partyTry || 0) % 4 + 1));
          if (globalThis.RowdyFlags.get('demoGrumpy')) grumpy(p);
          break;
        case 'slam': Sound.play('slam'); break;
        case 'clear': Sound.play('clear', ev.n); tellModules('rows'); if (globalThis.RowdyFlags.get('featureLineParty')) party(p, ev.n); if (ev.n >= 3) { cheer(p); if (!m.shared) react(p, 'happy'); } break;
        case 'sentRows':
          session.lastHit[ev.to] = p;
          Sound.play('throw');
          fly(p, ev.to, 'junk', ev.n, undefined, now);
          say(who(p) + ' sent ' + ev.n + (ev.n === 1 ? ' row' : ' rows') + ' to ' + who(ev.to) + '.');
          break;
        case 'attack': session.lastHit[ev.to] = p; break;
        case 'gotSkill':
          Sound.play('item');
          flyToPocket(p, ev.id, now);
          say(who(p) + ' got a ' + skillOf(ev.id).name.toLowerCase() + '.');
          break;
        case 'useSkill':
          var sound = Looks.skill[ev.id].useSound;
          if (sound !== null) Sound.play(sound || 'use');
          say(who(p) + ' used the ' + skillOf(ev.id).name.toLowerCase() + '.');
          cheer(p);
          break;
        case 'effectStart':
          session.lastHit[p] = ev.from;
          Sound.play(ev.id);
          fly(ev.from, p, 'skill', 1, ev.id, now);
          break;
        case 'blocked': Sound.play('blocked'); break;
        case 'levelUp': renderMusic(); session.fasterUntil = ui.clock + 1200; say(m.players[0].goal ? 'Faster!' : 'Faster! Level ' + (ev.level + 1) + '.'); break; // own levels: the number would mislead
        case 'junkLand': Sound.play('drop'); react(p, 'sad'); if (globalThis.RowdyFlags.get('featureGrumpy')) grumpy(p); break;
        case 'out':
          Sound.play('out');
          say(who(p) + ' is out.');
          if (!m.over) playSkit(culprit(p), p); // at the end of the game the winner has a scene of its own
          cheer(p);
          renderShutters();
          break;
      }
      // then the skill of that name, and what the mechanics of this game show
      if (Looks.skill[ev.type] && Looks.skill[ev.type].event) Looks.skill[ev.type].event(ev, onStage(now));
      var key = ev.type === 'attack' ? 'attack:' + ev.kind : ev.type;
      mechanicLooks(m.mode).forEach(function (look) { if (look.events && look.events[key]) look.events[key](ev, onStage(now)); });
    });
  }
