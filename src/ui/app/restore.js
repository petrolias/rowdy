/* coming back after a reload, and the hooks the tests use */

  /* ================= restore and test hooks ================= */

  function snapshot() {
    return copy({
      v: 1, settings: settings, screen: net ? 'setup' : ui.screen, stage: session && !net ? session.settings : null,
      wins: session ? session.wins : [], scores: session ? session.scores : [], round: session ? session.round : 0,
      match: session ? session.match : null
    });
  }

  function restore(data) {
    try {
      if (!data || data.v !== 1) return;
      takeSettings(data.settings);
      var s = data.stage;
      if (data.screen === 'setup' || !s || [1, 2, 3, 4].indexOf(s.players) < 0 || (s.kind !== 'keys' && s.kind !== 'touch')) return;
      if (Engine.MODES.indexOf(s.mode) < 0 || [1, 2, 3, 5].indexOf(s.rounds) < 0 || !Array.isArray(s.easy)) return;
      if (!validCast(s.cast) || !validTheme(s.theme)) return;
      if (s.keys) s.keys = Input.cleanSets(s.keys);
      if (!validMatch(data.match, s.players) || !Array.isArray(data.wins) || data.wins.length !== s.players) return;
      Engine.hash(data.match);
      if (data.match.own) ownUse(data.match.own);
      s.blocks = Engine.setId(s.blocks);
      openStage(copy(s));
      session.wins = data.wins.map(function (n) { return n | 0; });
      session.round = Math.max(0, (data.round | 0) - 1);
      if (Array.isArray(data.scores) && data.scores.length === s.players) session.scores = data.scores.map(function (n) { return n | 0; });
      newRound();
      session.match = Engine.upgrade(copy(data.match));
      Art.setLevel(session.match.shared ? session.match.level : 0);
      var screen = ['ready', 'countdown', 'play', 'roundEnd', 'matchEnd'].indexOf(data.screen) >= 0 ? data.screen : 'ready';
      if (screen === 'countdown') screen = 'play';
      if (screen === 'matchEnd' && session.match.winner === null) screen = 'ready';
      uiCarryOn();
      ui.matchEndAt = ui.wall;
      setScreen(screen);
      relayout(true);
      if (screen === 'play' || screen === 'roundEnd') pause('user');
    } catch (e) {
      quit();
    }
  }

  function installTestHook() {
    window.__rowdy = {
      errors: errors,
      state: function () {
        return copy({
          screen: ui.screen, settings: session ? session.settings : settings,
          wins: session ? session.wins : [], scores: session ? session.scores : [], best: session ? session.best : 0,
          place: currentPlace(), match: session ? session.match : null, paused: ui.paused
        });
      },
      start: function (s) {
        if (session) quit();
        takeSettings(s);
        renderSetup();
        if (s && s.players) settings.players = s.players;
        startStage();
      },
      manual: function (on) { ui.manual = !!on; ui.acc = 0; },
      tick: function (n) {
        for (var i = 0; i < (n === undefined ? 1 : n); i++) advance(STEP, performance.now());
        render(performance.now());
      },
      load: loadMatch,
      held: function () {
        var out = [];
        if (session) for (var p = 0; p < session.settings.players; p++) out.push(session.input.heldMask(p));
        return out;
      },
      layout: function () { return copy(layout); }
    };
  }
