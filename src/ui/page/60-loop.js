/* the clock: one engine step every 60th of a second */

  /* ================= the loop ================= */

  function tickOnce(now) {
    var inputs = [], m = session.match;
    for (var i = 0; i < m.players.length; i++) inputs.push(session.input.take(i));
    if (session.settings.solo) {
      inputs[0] = { held: inputs[0].held | inputs[1].held, pressed: inputs[0].pressed | inputs[1].pressed }; // both key sets are yours
      session.brain.level = session.settings.cpu;
      pocketInput(0, inputs[0]);
      inputs[1] = window.RowdyBot.think(m, 1, session.brain);
    } else inputs.forEach(function (input, p) { pocketInput(p, input); });
    runTick(inputs, now);
  }

  function runTick(inputs, now) {
    var m = session.match;
    var events = Engine.step(m, inputs);
    handle(events, now);
    if (m.mode === 'clock' && m.tick % 60 === 0 && m.players.some(function (pl) { return pl.alive && pl.clock < 600; })) Sound.play('tick');
    if (m.mode === 'potato' && m.bomb && m.bomb.live && m.bomb.fuse <= 300 && m.bomb.fuse > 0 && m.bomb.fuse % 60 === 0) Sound.play('tick');
    if (m.over) endRound();
  }

  function advance(dt, now) {
    ui.wall += dt;
    if (!session) return;
    flushSpeech();
    if (session.toastUntil && ui.wall > session.toastUntil) { session.toastUntil = 0; show($('toast'), false); }
    if (ui.hello && ui.wall >= ui.hello) endHello();
    if (ui.paused) return;
    if (session.skitUntil) {
      if (ui.wall < session.skitUntil) return;
      stopSkit();
    }
    ui.clock += dt;
    session.flights = session.flights.filter(function (f) {
      if (f.until > ui.clock) return true;
      if (f.kind === 'junk') Sound.play('land');
      return false;
    });
    var screen = ui.screen;
    if (screen === 'ready') {
      if (layout && !layout.ok) { session.input.releaseAll(); return; }
      if (ui.hello) { // any key or button ends the welcome, and only that
        var skip = false;
        for (var q = 0; q < session.ready.length; q++) if (session.input.take(q).pressed) skip = true;
        if (skip) endHello();
        return;
      }
      var changed = false;
      for (var p = 0; p < session.ready.length; p++) {
        var got = session.input.take(p);
        if (session.settings.solo && p === 1) { // your other key set; the computer is ready when you are
          if (!session.ready[0] && (got.pressed & (ACT.TURN | ACT.TURNL))) { session.ready[0] = true; Sound.play('ready'); }
          changed = changed || session.ready[0] !== session.ready[1];
          session.ready[1] = session.ready[0];
          continue;
        }
        if (!session.ready[p] && (got.pressed & (ACT.TURN | ACT.TURNL))) { session.ready[p] = true; changed = true; Sound.play('ready'); }
      }
      if (changed) {
        renderShutters();
        if (session.ready.every(Boolean)) startCountdown();
      }
    } else if (screen === 'countdown') {
      ui.phaseT += dt;
      while (ui.screen === 'countdown' && ui.phaseT >= COUNT[ui.countStep][1]) {
        ui.phaseT -= COUNT[ui.countStep][1];
        if (ui.countStep === COUNT.length - 1) startPlay();
        else {
          ui.countStep++;
          Sound.play(ui.countStep === 3 ? 'go' : 'tick');
          renderChrome();
        }
      }
    } else if (screen === 'play' && net) netAdvance(dt, now);
    else if (screen === 'play') {
      ui.acc += dt;
      while (ui.screen === 'play' && !ui.paused && ui.acc >= STEP - 0.01) {
        ui.acc -= STEP;
        tickOnce(now);
      }
    } else if (screen === 'roundEnd') {
      var before = Math.ceil((3000 - ui.phaseT) / 1000);
      ui.phaseT += dt;
      if (ui.phaseT >= 3000 && !(net && net.seat)) { newRound(); startCountdown(); } // a guest waits for the starter
      else if (Math.ceil((3000 - ui.phaseT) / 1000) !== before) renderShutters();
    }
  }

  var lastFrame = null;
  function frame(now) {
    window.requestAnimationFrame(frame);
    var dt = lastFrame === null ? 0 : Math.max(0, Math.min(now - lastFrame, 100));
    lastFrame = now;
    pollPads();
    if (!session) { ui.wall += dt; return; }
    if (!ui.manual) advance(dt, now);
    render(now);
  }
