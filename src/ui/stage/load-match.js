/* putting a whole match on the open stage: after a reload, in a test, or from the starter of Link Play */

  /* ================= load a match ================= */

  function validField(f, cells) {
    return !!f && Array.isArray(f.board) && f.board.length === cells && Array.isArray(f.links) && f.links.length === cells &&
      Array.isArray(f.goods) && f.goods.length === cells && Array.isArray(f.pocket);
  }

  function validMatch(m, players) {
    return !!m && m.v === 2 && Array.isArray(m.players) && m.players.length === players &&
      Engine.MODES.indexOf(m.mode) >= 0 && typeof m.tick === 'number' &&
      (gameOf(m.mode).together ? !!m.shared && validField(m.shared, m.shared.cols * Engine.H) : !m.shared) &&
      m.players.every(function (p) {
        return p && (m.shared || validField(p, Engine.W * Engine.H)) && p.effects && Array.isArray(p.next) && p.stats;
      });
  }

  function loadMatch(m) {
    if (!session || !validMatch(m, session.settings.players)) return false;
    if (m.own) ownUse(m.own);
    session.match = Engine.upgrade(copy(m));
    session.settings.mode = m.mode;
    session.flights = [];
    if (fx) fx.clear();
    session.screens.forEach(function (mod) { mod.squeezeUntil = 0; });
    Art.setLevel(gameOf(m.mode).together ? m.level : 0);
    forgetDrawn();
    uiCarryOn();
    releaseEverything();
    setScreen('play');
    render(performance.now());
    if (session.match.over) endRound();
    return true;
  }
