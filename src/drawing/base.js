/* What every drawing shares: the colours, who plays, the theme, and the drawings the theme makes itself. */
(function () {
  'use strict';

  var INK = globalThis.RowdyInk, DAY = '#E4F3EC', SHADE = '#CFE6DB', WALL = '#F4A9B8', CARD = '#BF8F5E',
      SHUTTER = '#2F8F74', WHITE = '#FFFFFF', GHOST = '#2F6B5A', BRICK = '#2A5B4F';

  var Cast = (typeof globalThis !== 'undefined' && globalThis.RowdyCast);

  // index = player id. The same array and objects for the whole life of the page; setCast refills them.
  var PLAYERS = [{}, {}, {}, {}];
  var castKey = '';
  function fillPlayers(ids) {
    for (var i = 0; i < 4; i++) {
      var c = Cast.get((ids && ids[i]) || Cast.DEFAULT[i]);
      var p = PLAYERS[i];
      p.id = c.id; p.name = c.name; p.color = c.color; p.ink = c.ink; p.light = c.light; p.pattern = c.pattern;
    }
    return PLAYERS.map(function (q) { return q.id; }).join(',');
  }
  castKey = fillPlayers();

  // the block cells are painted by graphics/blocks/; their colours are filled in place when the level turns them
  var Gfx = globalThis.RowdyGfx, makeCanvas = Gfx.kit.canvas, roundPath = Gfx.kit.roundPath;
  var PC = Gfx.colors.main;
  var Fx = globalThis.RowdyFx; // the effects of src/effects/, e.g. the row slide
  function setLevel(level) { if (Gfx.setShade(level)) generation++; }

  var PALETTE = {
    wall: WALL, ink: INK, day: DAY, shade: SHADE, cardboard: CARD, shutter: SHUTTER, white: WHITE,
    ghost: GHOST, brick: BRICK, pieces: PC
  };

  var reduced = false;

  function setReducedMotion(v) { reduced = !!v; }

  /* ------------------------------------------------------------------ theme and cast */

  // today's look, used when there is no scenes.js
  var BASE = {
    wall: WALL, wallLine: '#E3899C', wallInk: INK, ink: INK, boardA: DAY, boardB: SHADE, ghost: GHOST,
    shutterA: SHUTTER, shutterB: '#48A78B', junk: CARD, junkEdge: '#9D7044', solidA: INK, solidB: BRICK,
    fog: '#F7FBF9', button: WHITE, buttonInk: INK, chosen: INK, chosenInk: WHITE, dark: false
  };
  var themeId = firstPlace();
  var generation = 1;               // goes up when theme or cast change: sprite caches follow it
  var tokenCache = null, tokenFrom = null, tokenGen = 0;

  function firstPlace() {
    var S0 = typeof globalThis !== 'undefined' ? globalThis.RowdyScenes : null;
    return S0 && S0.LIST.length ? S0.LIST[0].id : '';
  }

  function scenes(fn) {
    var S0 = typeof globalThis !== 'undefined' ? globalThis.RowdyScenes : null;
    return S0 && (!fn || typeof S0[fn] === 'function') ? S0 : null;
  }

  function T() {
    var S0 = scenes('tokens');
    if (tokenCache && tokenFrom === S0 && tokenGen === generation) return tokenCache;
    var out = {}, k, t = S0 ? S0.tokens(themeId) : null;
    for (k in BASE) out[k] = t && t[k] !== undefined ? t[k] : BASE[k];
    tokenCache = out; tokenFrom = S0; tokenGen = generation;
    PALETTE.wall = out.wall; PALETTE.day = out.boardA; PALETTE.shade = out.boardB; PALETTE.ghost = out.ghost;
    return out;
  }

  function setTheme(id) {
    id = id || firstPlace();
    if (id !== themeId) { themeId = id; generation++; }
    T();
  }

  function setCast(ids) {
    var before = castKey;
    castKey = fillPlayers(ids);
    if (castKey !== before) generation++;
  }

  function symbolD(i) { return Cast.symbol((PLAYERS[i] || PLAYERS[0]).id).d; }

  /* ------------------------------------------------------------------ awnings */

  function awning(i, w, h) {
    w = Math.max(20, +w || 170);
    h = Math.max(12, +h || 28);
    return scenes('awning').awning(themeId, (PLAYERS[i] || PLAYERS[0]).id, w, h);
  }

  /* ------------------------------------------------------------------ the street and the winner: the theme draws them */

  // who: how many of the players look out, or the ids of the four windows themselves (null: shut)
  function facade(who) {
    var ids = Array.isArray(who) ? who : PLAYERS.slice(0, Math.max(0, Math.min(4, who | 0))).map(function (p) { return p.id; });
    return scenes('facade').facade(themeId, ids);
  }

  function tenant(i) {
    i = i === 1 || i === 2 || i === 3 ? i : 0;
    return scenes('winner').winner(themeId, PLAYERS[i].id);
  }


  /* ------------------------------------------------------------------ for the other files of drawing/ */

  globalThis.RowdyArtKit = {
    INK: INK, WHITE: WHITE, CARD: CARD, Cast: Cast, Gfx: Gfx, Fx: Fx, PLAYERS: PLAYERS, PALETTE: PALETTE,
    T: T, scenes: scenes, symbolD: symbolD, setLevel: setLevel, setTheme: setTheme, setCast: setCast,
    setReducedMotion: setReducedMotion, facade: facade, tenant: tenant, awning: awning,
    themeId: function () { return themeId; },
    reduced: function () { return reduced; },
    version: function () { return generation; },
    // everything drawn before is out of date (a picture of the theme has loaded)
    changed: function () { generation++; }
  };
})();
