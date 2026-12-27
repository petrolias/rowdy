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

  // a collected skill flies from the window into the pocket
  function flyToPocket(p, id, now) {
    var mod = session.mods[p], win = screenOf(p);
    if (!mod || !mod.pocket || !layout || !layout.ok || !fx) return;
    var sr = $('stage').getBoundingClientRect(), from = win.win.getBoundingClientRect(), to = mod.pocket.getBoundingClientRect();
    fx.fly({
      x0: from.left + from.width / 2 - sr.left, y0: from.top + from.height * 0.7 - sr.top,
      x1: to.left + to.width / 2 - sr.left, y1: to.top + to.height / 2 - sr.top,
      kind: 'good', id: id, n: 1, player: p, now: now
    });
    session.fxLive = true;
  }

  // a heart, seconds or rows were taken: say it big on that window, so nobody misses it
  function loss(p, kind, label, left) {
    var mod = session.mods[p] || session.mods[0], win = screenOf(p);
    if (!mod || !win || !layout || !layout.ok) return;
    var sr = $('stage').getBoundingClientRect(), r = win.win.getBoundingClientRect();
    var box = el('div', 'loss ' + kind, $('stage'));
    box.style.left = (r.left + r.width / 2 - sr.left) + 'px';
    box.style.top = (r.top + r.height * 0.45 - sr.top) + 'px';
    var big = el('span', 'big', box);
    svg(big, icon(kind, 96));
    if (kind === 'heart') svg(big, icon(kind, 96));
    el('b', '', box, label);
    if (left !== undefined) {
      var row = el('span', 'left', box), slots = Math.max(session.match.hearts || 3, left);
      for (var h = 0; h < slots; h++) svg(row, icon(h < left ? 'heart' : 'heartEmpty', 30));
    }
    mod.root.classList.remove('hurt');
    void mod.root.offsetWidth; // start the shake again
    mod.root.classList.add('hurt');
    setTimeout(function () { box.remove(); mod.root.classList.remove('hurt'); }, 1800);
  }

  // after the funny scene, so that the heart is not hidden behind it
  function lostHeart(p, left) {
    if (session.match.mode === 'solo') return; // one try: there are no hearts to count
    var here = session, round = session.match, wait = here.skitUntil ? Math.max(0, here.skitUntil - ui.wall) : 0;
    setTimeout(function () { if (session === here && session.match === round) loss(p, 'heart', '\u22121', left); }, wait);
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
        case 'lock': Sound.play('lock'); break;
        case 'slam': Sound.play('slam'); break;
        case 'clear': Sound.play('clear', ev.n); if (ev.n >= 3) cheer(p); break;
        case 'sentRows':
          session.lastHit[ev.to] = p;
          Sound.play('throw');
          fly(p, ev.to, 'junk', ev.n, undefined, now);
          say(who(p) + ' sent ' + ev.n + (ev.n === 1 ? ' row' : ' rows') + ' to ' + who(ev.to) + '.');
          break;
        case 'attack':
          session.lastHit[ev.to] = p;
          if (ev.kind === 'time') {
            Sound.play('steal');
            fly(ev.to, p, 'steal', 1, undefined, now);
            loss(ev.to, 'clock', '\u2212' + Math.round(ev.amount / 60));
            say(who(p) + ' stole ' + Math.round(ev.amount / 60) + ' seconds from ' + who(ev.to) + '.');
          } else if (ev.kind === 'potato') {
            Sound.play('throw');
            fly(p, ev.to, 'bomb', 1, undefined, now);
            say(who(ev.to) + ' has the potato.');
          }
          break;
        case 'bombNew': Sound.play('prank'); say(who(p) + ' has the potato.'); break;
        case 'gotSkill':
          Sound.play('item');
          flyToPocket(p, ev.id, now);
          say(who(p) + ' got a ' + SKILL_WORDS[ev.id].toLowerCase() + '.');
          break;
        case 'useSkill':
          if (ev.id !== 'bomb') Sound.play(ev.id === 'clock' ? 'clockUp' : 'use');
          say(who(p) + ' used the ' + SKILL_WORDS[ev.id].toLowerCase() + '.');
          cheer(p);
          break;
        case 'bomb': Sound.play('bomb'); break;
        case 'effectStart':
          session.lastHit[p] = ev.from;
          Sound.play(ev.id);
          fly(ev.from, p, 'skill', 1, ev.id, now);
          break;
        case 'boomerang': // there and back again
          Sound.play('boomerang');
          fly(p, ev.to, 'skill', 1, 'boomerang', now);
          say(who(p) + ' sent it back!');
          cheer(p);
          break;
        case 'blocked': Sound.play('shield'); break;
        case 'lifeLost': playSkit(culprit(p), p); lostHeart(p, ev.left); Sound.play('lifeLost'); if (m.mode !== 'solo') say(who(p) + ' lost a life.'); cheer(p); break;
        case 'levelUp': renderMusic(); session.fasterUntil = ui.clock + 1200; say('Faster! Level ' + (ev.level + 1) + '.'); break;
        case 'coopLevel':
          Art.setLevel(ev.level);
          forgetDrawn();
          renderMusic();
          session.fasterUntil = ui.clock + 1200;
          Sound.play('lifeUp');
          say('Faster! Level ' + (ev.level + 1) + '.');
          cheer(0);
          break;
        case 'junkLand': Sound.play('drop'); break;
        case 'boom': if (ev.rows) loss(p, 'bomb', '+' + ev.rows); Sound.play('boom'); say('Boom! ' + who(p) + ' gets ' + ev.rows + ' rows.'); break;
        case 'squeezeStart':
          session.screens.forEach(function (mod) { mod.squeezeUntil = ui.clock + 3000; });
          say('Squeeze! The floor is rising.');
          break;
        case 'out': Sound.play('out'); say(who(p) + ' is out.'); renderShutters(); break;
      }
    });
  }
