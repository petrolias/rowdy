/* Rowdy - art. Noisy neighbours: flat poster shapes, bottle-ink outlines, light from the top left.
   No gradients, no blur, no glow. See docs/game/AESTHETICS.md. */
(function () {
  'use strict';

  var INK = '#0E3B32', DAY = '#E4F3EC', SHADE = '#CFE6DB', WALL = '#F4A9B8', CARD = '#BF8F5E',
      SHUTTER = '#2F8F74', WHITE = '#FFFFFF', GHOST = '#2F6B5A', BRICK = '#2A5B4F';

  var Cast = (typeof globalThis !== 'undefined' && globalThis.RowdyCast) ||
    (typeof require === 'function' ? require('./cast.js') : null);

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

  /* ------------------------------------------------------------------ icons and symbols */

  // Icons are lists of paths on a 24 grid, filled with the even-odd rule.
  function symbolD(i) { return Cast.symbol((PLAYERS[i] || PLAYERS[0]).id).d; }

  function circ(x, y, r) {
    return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z';
  }
  function box(x, y, w, h) { return 'M' + x + ' ' + y + 'H' + (x + w) + 'V' + (y + h) + 'H' + x + 'Z'; }

  var SPEAKER = 'M2 8H6.5L13 2.5V21.5L6.5 16H2Z';

  var ICONS = {
    globe: ['M12 1.5A10.5 10.5 0 1 0 12 22.5A10.5 10.5 0 1 0 12 1.5ZM12 4C13.6 4 15.4 7 15.6 10.8H8.4C8.6 7 10.4 4 12 4ZM7.6 5.2C6.8 6.8 6.2 8.7 6 10.8H4.1C4.4 8.4 5.700 6.400 7.600 5.200ZM16.400 5.200C18.300 6.400 19.600 8.400 19.900 10.800H18C17.800 8.700 17.200 6.800 16.400 5.200ZM4.100 13.200H6C6.200 15.300 6.800 17.200 7.600 18.800C5.700 17.600 4.400 15.600 4.100 13.200ZM8.400 13.200H15.600C15.400 17 13.600 20 12 20C10.400 20 8.600 17 8.400 13.200ZM18 13.200H19.900C19.600 15.600 18.300 17.600 16.400 18.800C17.200 17.200 17.800 15.300 18 13.200Z'],
    home: ['M12 2.5L22 11.5H19V21H14V14.5H10V21H5V11.5H2Z'],
    left: ['M11.5 3L2.5 12L11.5 21V15.5H21.5V8.5H11.5Z'],
    right: ['M12.5 3L21.5 12L12.5 21V15.5H2.5V8.5H12.5Z'],
    down: ['M8.5 2.5H15.5V12.5H21L12 21.5L3 12.5H8.5Z'],
    slam: ['M8.8 1.5H15.2V7.5H20.5L12 16L3.5 7.5H8.8Z', box(2.5, 18.2, 19, 4.3)],
    turnl: ['M2.5 13.2A9.5 9.5 0 1 0 12 3.7V.8L4.2 6.2L12 11.6V8.7A4.5 4.5 0 1 1 7.5 13.2Z'],
    turn: ['M21.5 13.2A9.5 9.5 0 1 1 12 3.7V.8L19.8 6.2L12 11.6V8.7A4.5 4.5 0 1 0 16.5 13.2Z'],
    pause: [box(5, 3.5, 5, 17), box(14, 3.5, 5, 17)],
    play: ['M6 2.8L21 12L6 21.2Z'],
    sound: [SPEAKER, 'M15.2 7.6Q19.6 12 15.2 16.4L17.2 18.4Q23.6 12 17.2 5.6Z'],
    mute: [SPEAKER, 'M14.6 9.6L16.6 7.6L18.8 9.8L21 7.6L23 9.6L20.8 11.8L23 14L21 16L18.8 13.8L16.6 16L14.6 14L16.8 11.8Z'],
    full: ['M3 3H10V7H7V10H3Z', 'M14 3H21V10H17V7H14Z', 'M3 14H7V17H10V21H3Z', 'M17 14H21V21H14V17H17Z'],
    exitfull: ['M6 3H10V10H3V6H6Z', 'M14 3H18V6H21V10H14Z', 'M3 14H10V21H6V18H3Z', 'M14 14H21V18H18V21H14Z'],
    keyboard: ['M1.5 5.5H22.5V18.5H1.5Z' + box(4, 8, 3, 3) + box(8.5, 8, 3, 3) + box(13, 8, 3, 3) + box(17.5, 8, 2.5, 3) + box(6.5, 13.5, 11, 2.5)],
    touch: ['M8.5 10.5a2 2 0 0 1 4 0V14L18.5 15.2Q20.6 15.8 20.2 18L19.4 23H10.6L5 16.4Q4.8 14.4 6.8 14.4L8.5 15.8Z',
      'M4.2 10.6A6.4 6.4 0 1 1 16.8 10.6L14.4 10.6A4 4 0 0 0 6.6 10.6Z'],
    box: ['M2.5 5H9.8V12L12 10.4L14.2 12V5H21.5V21H2.5Z', box(2.5, 1.8, 7.3, 2), box(14.2, 1.8, 7.3, 2)],
    fuse: ['M3 15.5C2.4 11 6 8.4 9.8 9.2C11.8 9.6 13 8.6 15.2 9.2C19.4 10.4 20.8 15 18.4 18.4C16 21.8 11.6 20.6 8.4 21.6C5 22.6 3.4 19.4 3 15.5Z' + circ(8, 13.6, 1.3) + circ(14.4, 16.8, 1.3),
      'M13.4 8.4Q13.6 4.6 17.6 4.4L17.8 6.4Q15.6 6.6 15.4 8.8Z',
      'M19.8 1L20.8 3.6L23.4 4.6L20.8 5.6L19.8 8.2L18.8 5.6L16.6 4.6L18.8 3.6Z'],
    alarm: ['M12 5A8.6 8.6 0 1 1 11.9 5ZM10.7 8.6V14.9L15.6 17.2L16.8 14.9L13.3 13.3V8.6Z',
      'M2 6.6Q1.6 2.4 6.4 1.8L8 3.4L3.6 7.8Z', 'M22 6.6Q22.4 2.4 17.6 1.8L16 3.4L20.4 7.8Z',
      'M5.4 19.4L7.6 21L6 23L3.8 21.4Z', 'M18.6 19.4L16.4 21L18 23L20.2 21.4Z'],
    fog: ['M6 12Q1.8 12 2.2 8.4Q2.6 5.6 6 5.8Q7 2 11.4 2.2Q15 2.4 16 5.4Q21.6 4.6 21.8 8.8Q21.8 12 18 12Z',
      'M3 15Q6 13 9 15T15 15T21 15V18Q18 20 15 18T9 18T3 18Z', box(6, 20.4, 12, 2.4)],
    flip: ['M9 1.5L2 7.2L9 13V9.4H21V5H9Z', 'M15 11L22 16.8L15 22.5V19H3V14.6H15Z'],
    clunkers: ['M8 2H16V8H22V16H16V22H8V16H2V8H8Z' + box(10.2, 10.2, 3.6, 3.6)],
    target: ['M12 1.8A10.2 10.2 0 1 1 11.9 1.8ZM12 5.6A6.4 6.4 0 1 0 12.1 5.6Z', circ(12, 12, 3.4)],
    trophy: ['M7 3H17V9.5Q17 13.5 12 13.5Q7 13.5 7 9.5Z' +
      'M7 5H4.2Q4.2 10.2 7.9 11L7.3 8.7Q6.1 8.3 6.1 6.8H7Z' +
      'M17 5H19.8Q19.8 10.2 16.1 11L16.7 8.7Q17.9 8.3 17.9 6.8H17Z' +
      'M10.7 13.2H13.3V16.8H10.7Z' + box(7.2, 16.8, 9.6, 3.4) + box(5.4, 20.8, 13.2, 2) +
      'M12 5.2L12.9 7.1L15 7.3L13.4 8.7L13.9 10.7L12 9.6L10.1 10.7L10.6 8.7L9 7.3L11.1 7.1Z'],
    question: ['M6.2 8.4A5.9 5.9 0 1 1 17.9 8.4Q17.9 11.2 14.3 12.8Q12.9 13.4 12.9 15.2H9.5V13.5Q9.5 11.2 12.2 10.1Q14.7 9.1 14.7 7.8A2.7 2.7 0 1 0 9.3 8.4Z' + circ(11.2, 19, 2)],
    gear: ['M10 1.5H14L14.7 4.6L16.4 5.3L19.2 3.6L21.9 6.4L20.3 9.1L21 10.8L23 11V14L20.6 14.7L19.9 16.4L21.4 19.2L18.6 21.9L15.9 20.3L14.2 21L13.8 22.8H10L9.3 20.6L7.6 19.9L4.8 21.4L2.1 18.6L3.7 15.9L3 14.2L1 13.8V10L3.4 9.3L4.1 7.6L2.6 4.8L5.4 2.1L8.1 3.7L9.8 3ZM12 8a4 4 0 1 0 .1 0Z'],
    swapkeys: [box(1.5, 9, 9, 9), box(13.5, 9, 9, 9), 'M5 6.5Q12 -1 17 4.5L19 2.8L19.5 9L13.6 8L15.2 6.4Q11.5 2.8 7.5 8Z',
      'M19 20.5Q12 26 7 21L5 22.5L4.6 18.8L10.6 19L9 20.2Q12.5 23 16.5 19Z'],
    // little board arrangements
    layoutRow: [box(1, 5, 6, 14), box(9, 5, 6, 14), box(17, 5, 6, 14)],
    layoutFacing: ['M6.5 1H17.5V11H6.5ZM9 3V6L12 9L15 6V3Z', 'M6.5 13H17.5V23H6.5ZM9 21V18L12 15L15 18V21Z'],
    layoutGrid: [box(2, 1.5, 9, 9.5), box(13, 1.5, 9, 9.5), box(2, 13, 9, 9.5), box(13, 13, 9, 9.5)]
  };

  /* A skill's icon is in its look: layers on a 24 grid, [path, fill, outline width] (fill null = stroke only, in ink). */
  function looks() { return globalThis.RowdyLooks; }
  function skillLayers(id) { var all = looks().skill; return (all[id] || all[Object.keys(all)[0]]).icon; }
  function layersSvg(name) {
    return skillLayers(name).map(function (l) {
      if (l[1] === null) return L(l[0], INK, l[2]);
      if (l[1].indexOf('none:') === 0) return L(l[0], l[1].slice(5), l[2]);
      return '<path d="' + l[0] + '" fill="' + l[1] + '"' + (l[2] ? ' stroke="' + INK + '" stroke-width="' + l[2] + '" stroke-linejoin="round"' : '') + '/>';
    }).join('');
  }
  function skill(id, size) {
    var n = +size || 24;
    return svgOpen('0 0 24 24', n, n) + layersSvg(id) + '</svg>';
  }
  // paint a skill on canvas, size px square at x,y
  function paintSkill(g, id, x, y, size) {
    if (typeof Path2D !== 'function') return;
    var layers = skillLayers(id);
    g.save();
    g.translate(x, y);
    g.scale(size / 24, size / 24);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (var i = 0; i < layers.length; i++) {
      var l = layers[i], p = new Path2D(l[0]);
      var line = l[1] === null ? INK : l[1].indexOf('none:') === 0 ? l[1].slice(5) : null;
      if (line) { g.strokeStyle = line; g.lineWidth = l[2]; g.stroke(p); continue; }
      if (l[2]) { g.strokeStyle = INK; g.lineWidth = l[2]; g.stroke(p); }
      g.fillStyle = l[1];
      g.fill(p);
    }
    g.restore();
  }

  // one stroke, no fill
  function L(d, color, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  function pathsSvg(paths) {
    var s = '';
    for (var i = 0; i < paths.length; i++) s += '<path fill-rule="evenodd" d="' + paths[i] + '"/>';
    return s;
  }

  function svgOpen(vb, w, h, extra) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="' + w + '" height="' + h + '"' +
      (extra || '') + ' aria-hidden="true" focusable="false">';
  }

  function safeColor(c) {
    return typeof c === 'string' && /^[#a-zA-Z0-9(),.% -]+$/.test(c) ? c : 'currentColor';
  }

  function symbol(i, size, color) {
    var n = +size || 24;
    return svgOpen('0 0 24 24', n, n, ' fill="' + (color ? safeColor(color) : 'currentColor') + '"') +
      pathsSvg([symbolD(i)]) + '</svg>';
  }

  function potSvg(bloom) {
    var s = '';
    if (bloom) {
      s += '<path d="M12 13V8" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' +
        '<path d="M12 12Q7 12.5 6.5 8.5Q11 8 12 12Z" fill="#2F8F74" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<g fill="#F78FC4" stroke="' + INK + '" stroke-width="1.3">' +
        '<circle cx="12" cy="3.6" r="2.7"/><circle cx="15.2" cy="6" r="2.7"/><circle cx="14" cy="9.4" r="2.7"/>' +
        '<circle cx="10" cy="9.4" r="2.7"/><circle cx="8.8" cy="6" r="2.7"/></g>' +
        '<circle cx="12" cy="6.7" r="2.3" fill="#FFDD55" stroke="' + INK + '" stroke-width="1.2"/>';
    }
    s += '<g stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round">' +
      '<path d="M5.5 15.5H18.5L16.8 23H7.2Z" fill="#D9713F"/>' +
      '<path d="M4 12.2H20V15.8H4Z" fill="#EE9460"/></g>';
    return s;
  }

  function icon(name, size) {
    var n = +size || 24;
    if (name === 'pot' || name === 'bloom') {
      return svgOpen('0 0 24 24', n, n) + potSvg(name === 'bloom') + '</svg>';
    }
    // a skill may have a flat icon too: its own paths, or the name of one above
    var own = looks().skill[name], paths = own && own.flat ? (typeof own.flat === 'string' ? ICONS[own.flat] : own.flat) : ICONS[name];
    return svgOpen('0 0 24 24', n, n, ' fill="currentColor"') + pathsSvg(paths || ICONS.box) + '</svg>';
  }

  /* ------------------------------------------------------------------ awnings */

  function awning(i, w, h) {
    w = Math.max(20, +w || 170);
    h = Math.max(12, +h || 28);
    return scenes('awning').awning(themeId, (PLAYERS[i] || PLAYERS[0]).id, w, h);
  }

  /* ------------------------------------------------------------------ the street and the winner: the theme draws them */

  function facade(playerCount) {
    var n = Math.max(0, Math.min(4, playerCount | 0));
    return scenes('facade').facade(themeId, PLAYERS.slice(0, n).map(function (p) { return p.id; }));
  }

  function tenant(i) {
    i = i === 1 || i === 2 || i === 3 ? i : 0;
    return scenes('winner').winner(themeId, PLAYERS[i].id);
  }

  /* ------------------------------------------------------------------ canvas sprites */

  function fillSymbol(g, i, x, y, size, fill) {
    canvasPaths(g, [symbolD(i)], x, y, size, fill);
  }

  // what the theme and the cast give to the junk and solid cells
  function dress() {
    return { scenes: scenes(), theme: themeId, players: PLAYERS, ink: T().ink, symbol: symbolD };
  }

  function spriteCache() {
    var map = new Map();
    var S = 16, dpr = 1, gen = 0;
    function get(key, make) {
      var c = map.get(key);
      if (!c) { c = make(); map.set(key, c); }
      return c;
    }
    return {
      // forgets everything when the size, the theme or the cast changed, and never otherwise
      reset: function (s, d) {
        if (s !== S || d !== dpr || gen !== generation) { S = s; dpr = d; gen = generation; map.clear(); }
      },
      piece: function (type, mask, face) {
        return get(type * 1000 + (mask & 15) * 10 + face, function () { return Gfx.piece(type, mask & 15, face, S, dpr); });
      },
      long: function (code, sides) { return get('l' + code + '.' + sides, function () { return Gfx.long(code, sides, S, dpr, PLAYERS); }); },
      junk: function (code) { return get('j' + code, function () { return Gfx.junk(code, S, dpr, dress()); }); },
      good: function (kind) { return get('g' + kind, function () { return Gfx.goodie(S, dpr, function (g, x, y, size) { paintSkill(g, kind, x, y, size); }); }); },
      brick: function (col) { return get('b' + col, function () { return Gfx.solid(col, S, dpr, dress()); }); } // squeeze rows
    };
  }

  /* ------------------------------------------------------------------ piece geometry */

  // the board of the game, in cells; the top HID rows are never shown
  var Rules = typeof globalThis !== 'undefined' && globalThis.RowdyEngine || { W: 9, H: 21, HIDDEN: 4 };
  var COLS = Rules.W, FULL = Rules.H, HID = Rules.HIDDEN, ROWS = FULL - HID;

  function cellsOf(type, rot) { return globalThis.RowdyEngine.cellsOf(type, rot); }
  function eyeCell(type) { return globalThis.RowdyEngine.eyeCell(type); } // the cell that wears the face, in every rotation

  function fits(player, cells, x, y, COLS) {
    for (var i = 0; i < cells.length; i++) {
      var cx = x + cells[i][0], cy = y + cells[i][1];
      if (cx < 0 || cx >= COLS || cy >= FULL) return false;
      if (cy >= 0 && player.board[cy * COLS + cx]) return false;
    }
    return true;
  }

  function linkMasks(cells) {
    var has = {}, i;
    for (i = 0; i < cells.length; i++) has[cells[i][0] + ',' + cells[i][1]] = 1;
    return cells.map(function (c) {
      return (has[c[0] + ',' + (c[1] - 1)] ? 1 : 0) | (has[(c[0] + 1) + ',' + c[1]] ? 2 : 0) |
        (has[c[0] + ',' + (c[1] + 1)] ? 4 : 0) | (has[(c[0] - 1) + ',' + c[1]] ? 8 : 0);
    });
  }

  // another cell for the face when the usual one holds a goodie (first joined neighbour: up, right, down, left)
  function otherFace(masks, cells, i) {
    var step = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    for (var d = 0; d < 4; d++) {
      if (!(masks[i] & (1 << d))) continue;
      for (var j = 0; j < cells.length; j++) {
        if (cells[j][0] === cells[i][0] + step[d][0] && cells[j][1] === cells[i][1] + step[d][1]) return j;
      }
    }
    return -1;
  }

  // which board cells wear a face, as { index: true }
  function faceCells(player, COLS) {
    var out = {}, links = player.links, goods = player.goods, i, d;
    if (!links) return out;
    var step = [-COLS, 1, COLS, -1];
    for (i = 0; i < player.board.length; i++) {
      if (!(links[i] & 16)) continue;
      if (!goods || !goods[i]) { out[i] = true; continue; }
      for (d = 0; d < 4; d++) {
        var j = i + step[d];
        if ((links[i] & (1 << d)) && player.board[j] && !goods[j]) { out[j] = true; break; }
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------ the theme inside the window */

  var faint = {}; // theme id -> the images, made once

  function themeImage(markup, w, h) {
    var img = new window.Image();
    img.onload = function () { generation++; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      markup.replace('width="100%" height="100%"', 'width="' + w + '" height="' + h + '"'));
    return img;
  }
  function themeImages() {
    if (!scenes('picture') || typeof window === 'undefined' || !window.Image) return null;
    if (!faint[themeId]) {
      var S0 = scenes('picture');
      faint[themeId] = { street: themeImage(S0.picture(themeId), 480, 288), pet: S0.pet ? themeImage(S0.pet(themeId), 280, 240) : null };
    }
    return faint[themeId];
  }

  /* ------------------------------------------------------------------ board */

  // cols: how wide this window is (9, or the shared width in Together)
  function createBoard(canvas, cols) {
    var COLS = cols || Rules.W;
    var g = canvas.getContext('2d');
    var cache = spriteCache();
    var S = 0, dpr = 1;
    var stack = null, stackKey = '', stackBoard = null;
    var clearStart = null, riseStart = null, riseRows = 0, lookDir = 0, lookUntil = 0, lastSig = '';
    var falling = null, drawnGen = 0;
    var kept = {}; // what each skill keeps for this window: state stays, cache is emptied with the window

    // every skill that draws on a window, with what it may use
    function skillBoards(effects, now) {
      return Object.keys(looks().skill).filter(function (id) { return looks().skill[id].board; }).map(function (id) {
        var own = kept[id] || (kept[id] = { state: {}, cache: {} });
        return { board: looks().skill[id].board, c: {
          g: g, S: S, dpr: dpr, COLS: COLS, ROWS: ROWS, HID: HID, now: now, reduced: reduced, ceiling: 0, T: T, makeCanvas: makeCanvas,
          paint: function (skill, x, y, size) { paintSkill(g, skill, x, y, size); },
          effect: effects[id] || null, state: own.state, cache: own.cache
        } };
      });
    }
    function forget() { Object.keys(kept).forEach(function (id) { kept[id].cache = {}; }); }

    function resize(cell, ratio) {
      dpr = ratio || 1;
      S = Math.max(4, Math.round((cell || 20) * dpr));
      canvas.width = COLS * S;
      canvas.height = ROWS * S;
      if (canvas.style) {
        canvas.style.width = (COLS * S / dpr) + 'px';
        canvas.style.height = (ROWS * S / dpr) + 'px';
      }
      cache.reset(S, dpr);
      stack = makeCanvas(COLS * S, ROWS * S);
      stackKey = '';
      forget();
      lastSig = '';
    }

    function onEvents(events, p, now) {
      if (!events) return;
      for (var i = 0; i < events.length; i++) {
        var ev = events[i];
        if (p !== null && ev.p !== p) continue; // null: the shared window hears everybody
        skillBoards({}, now).forEach(function (s) { if (s.board.event) s.board.event(ev, s.c.state, now); });
        if (ev.type === 'clear') clearStart = now;
        else if (ev.type === 'move') { lookDir = ev.dx < 0 ? -1 : 1; lookUntil = now + 220; }
        else if (ev.type === 'junkLand') {
          if (!reduced && ev.cells) {
            if (!falling || now - falling.start > 20) falling = { start: now, cells: [] };
            falling.cells = falling.cells.concat(ev.cells);
          }
        } else if (ev.type === 'squeezeRow') {
          if (riseStart !== null && now - riseStart < 20) riseRows++;
          else riseRows = 1;
          riseStart = now;
        } else if (ev.type === 'spawn') { lookUntil = 0; }
        else if (ev.type === 'wipe') { falling = null; riseStart = null; clearStart = null; }
      }
    }

    // is this board cell one of the rows being cleared
    function cellSprite(player, idx, mask, faceState, faces) {
      var v = player.board[idx];
      if (v === 20) return cache.brick(idx % COLS);
      if (v > 20) return player.links && player.links[idx] & 10 ? cache.long(v, player.links[idx] & 10) : cache.junk(v);
      return cache.piece(v, mask, faces[idx] ? faceState : 0);
    }

    function drawCell(to, player, idx, mask, faceState, faces, x, y) {
      to.drawImage(cellSprite(player, idx, mask, faceState, faces), x, y);
      if (player.goods && player.goods[idx]) to.drawImage(cache.good(player.goods[idx]), x, y);
    }

    function rebuildStack(player, clearing, skip) {
      var sg = stack.getContext('2d');
      sg.clearRect(0, 0, stack.width, stack.height);
      var faces = faceCells(player, COLS);
      for (var y = HID; y < FULL; y++) {
        if (clearing[y]) continue;
        for (var x = 0; x < COLS; x++) {
          var idx = y * COLS + x;
          if (!player.board[idx] || skip[idx]) continue;
          var mask = player.links ? player.links[idx] & 15 : 0;
          if (clearing[y - 1]) mask &= ~1;
          if (clearing[y + 1]) mask &= ~4;
          drawCell(sg, player, idx, mask, 1, faces, x * S, (y - HID) * S);
        }
      }
    }

    function drawBackground() {
      g.fillStyle = T().boardA;
      g.fillRect(0, 0, COLS * S, ROWS * S);
      g.fillStyle = T().boardB;
      for (var x = 1; x < COLS; x += 2) g.fillRect(x * S, 0, S, ROWS * S);
      var art = themeImages();
      if (!art) return;
      var w = COLS * S, h = ROWS * S;
      g.save();
      g.globalAlpha = 0.2;
      if (art.street.complete && art.street.naturalWidth) { // the street along the bottom, cut at the sides
        var sh = Math.min(h * 0.42, w * 0.9);
        g.drawImage(art.street, (w - sh * 5 / 3) / 2, h - sh, sh * 5 / 3, sh);
      }
      if (art.pet && art.pet.complete && art.pet.naturalWidth) g.drawImage(art.pet, w * 0.12, h * 0.2, w * 0.76, w * 0.65);
      g.restore();
    }

    // Together: a ring in the owner's colour round the falling piece
    function drawOwner(cells, masks, piece, who) {
      var lw = Math.max(2 * dpr, Math.round(S * 0.16));
      [[INK, lw + 2 * dpr], [PLAYERS[who].color, lw]].forEach(function (ring) {
        g.fillStyle = ring[0];
        var w = ring[1];
        cells.forEach(function (c, i) {
          var x = (piece.x + c[0]) * S, y = (piece.y + c[1] - HID) * S;
          if (!(masks[i] & 1)) g.fillRect(x - w / 2, y - w / 2, S + w, w);
          if (!(masks[i] & 4)) g.fillRect(x - w / 2, y + S - w / 2, S + w, w);
          if (!(masks[i] & 8)) g.fillRect(x - w / 2, y - w / 2, w, S + w);
          if (!(masks[i] & 2)) g.fillRect(x + S - w / 2, y - w / 2, w, S + w);
        });
      });
    }

    // a flat shadow on whatever the piece will come to rest on, one strip per column
    function drawShadow(cells, px, gy) {
      var low = {}, h = Math.max(3 * dpr, Math.round(S * 0.24));
      cells.forEach(function (c) { if (low[c[0]] === undefined || c[1] > low[c[0]]) low[c[0]] = c[1]; });
      g.fillStyle = T().ghost;
      Object.keys(low).forEach(function (k) {
        var col = +k, x = (px + col) * S, y = (gy + low[k] - HID + 1) * S - h;
        var l = low[col - 1] === low[k] ? 0 : Math.round(S * 0.12), r = low[col + 1] === low[k] ? 0 : Math.round(S * 0.12);
        g.fillRect(x + l, y, S - l - r, h);
      });
    }

    function draw(match, p, now, opts) {
      if (!S || !match || !match.players || !match.players[p]) return false;
      var player = match.players[p], field = match.shared || player;
      var owners = match.shared ? match.players : [player];
      var effects = (!match.shared && player.effects) || {};
      var ghostOn = !opts || opts.ghost !== false;
      cache.reset(S, dpr);
      if (drawnGen !== generation) { drawnGen = generation; stackKey = ''; forget(); lastSig = ''; }
      var clearing = {}, i, y, x;
      var rows = field.clearRows || [];
      var isClearing = rows.length > 0 && (!!match.shared || player.state === 'clearing');
      if (isClearing) for (i = 0; i < rows.length; i++) clearing[rows[i]] = 1;

      var prog = 0;
      if (isClearing) {
        var base = Math.max(0, Math.min(1, (18 - field.timer) / 18));
        prog = clearStart === null ? base : Math.max(base, Math.min(base + 1 / 18, (now - clearStart) / 300));
        prog = Math.max(0, Math.min(1, prog));
      }

      var rise = 0;
      if (riseStart !== null) {
        var t = (now - riseStart) / 120;
        if (reduced || t >= 1 || t < 0) riseStart = null;
        else rise = Math.round(riseRows * S * (1 - t) * (1 - t));
      }
      // junk that just landed is drawn on its way down
      var fallT = falling ? (now - falling.start) / 260 : 1;
      if (fallT >= 1 || fallT < 0 || isClearing) falling = null;
      var skip = {};
      if (falling) falling.cells.forEach(function (c) { skip[c[1] * COLS + c[0]] = 1; });
      var skills = skillBoards(effects, now), ceiling = 0, skillSig = [], moving = false;
      skills.forEach(function (s) {
        var state = s.board.step(s.c);
        skillSig.push(state.sig);
        moving = moving || state.moving;
        ceiling = Math.max(ceiling, s.c.ceiling);
      });
      skills.forEach(function (s) { s.c.ceiling = ceiling; });
      function layer(name, a, b, c) { skills.forEach(function (s) { if (s.board[name]) s.board[name](s.c, a, b, c); }); }
      var look = lookUntil > now ? lookDir : 0;
      var pieces = owners.map(function (o) { return o.piece; });
      var sig = [generation, ghostOn, match.seed, p, field.boardRev, isClearing ? rows.join('.') : '',
        pieces.map(function (q) { return q ? [q.type, q.rot, q.x, q.y, q.good ? q.good.id + q.good.cell : ''].join(':') : ''; }).join(';'),
        skillSig.join(), look, S].join('|');
      var animating = isClearing || falling !== null || rise > 0 || riseStart !== null || moving;
      if (!animating && sig === lastSig && stackBoard === field.board) return look !== 0;
      lastSig = animating ? '' : sig;

      var key = [match.seed, p, field.boardRev, isClearing ? rows.join('.') : '', falling ? falling.start : '', S].join('|');
      if (key !== stackKey || stackBoard !== field.board) {
        stackKey = key;
        stackBoard = field.board;
        rebuildStack(field, clearing, skip);
      }

      drawBackground();
      if (rise > 0) g.drawImage(stack, 0, rise);
      else g.drawImage(stack, 0, 0);
      if (falling) falling.cells.forEach(function (c) {
        var at = c[1] * COLS + c[0], deep = c[1] - HID + 1;
        if (field.board[at] > 20) g.drawImage(cellSprite(field, at, 0, 0, {}), c[0] * S, Math.round((deep * fallT * fallT - 1) * S));
      });

      if (isClearing) {
        var slide = reduced ? 0 : Math.max(0, (prog - 0.3) / 0.7);
        slide = slide * slide;
        var faces = faceCells(field, COLS);
        for (i = 0; i < rows.length; i++) {
          y = rows[i];
          if (y < HID) continue;
          if (reduced && prog > 0.5) continue;
          var dir = i % 2 ? -1 : 1;
          var off = Math.round(dir * slide * (COLS + 0.5) * S);
          for (x = 0; x < COLS; x++) {
            var idx = y * COLS + x;
            if (!field.board[idx]) continue;
            var mask = field.links ? field.links[idx] & 15 : 0;
            if (!clearing[y - 1]) mask &= ~1;
            if (!clearing[y + 1]) mask &= ~4;
            drawCell(g, field, idx, mask, 5, faces, x * S + off, (y - HID) * S);
          }
        }
      }

      layer('pile');

      // danger: stack within four rows of the top of the window
      var danger = false;
      for (i = 0; i < 8 * COLS && !danger; i++) if (field.board[i] && !clearing[(i / COLS) | 0]) danger = true;
      if (danger && player.alive !== false) {
        var dw = Math.max(2, Math.round(S * 0.12));
        var dy = Math.max(2, Math.round(S * 0.16));
        g.fillStyle = INK;
        for (x = 0; x < COLS * S; x += S) g.fillRect(Math.round(x + S * 0.2), dy, Math.round(S * 0.6), dw);
      }

      owners.forEach(function (owner, who) {
        var piece = owner.piece;
        if (!piece) return;
        var cells = cellsOf(piece.type, piece.rot);
        var masks = linkMasks(cells);
        var gy = piece.y;
        while (fits(field, cells, piece.x, gy + 1, COLS)) gy++;
        if (ghostOn && gy !== piece.y) drawShadow(cells, piece.x, gy);
        layer('piece', cells, piece.x, piece.y);
        var fi = eyeCell(piece.type);
        var fs = look < 0 ? 3 : look > 0 ? 4 : 2;
        var gc = piece.good ? piece.good.cell : -1;
        if (gc === fi) fi = otherFace(masks, cells, fi);
        for (i = 0; i < cells.length; i++) {
          var cx = (piece.x + cells[i][0]) * S, cy = (piece.y + cells[i][1] - HID) * S;
          g.drawImage(cache.piece(piece.type, masks[i], i === fi ? fs : 0), cx, cy);
          if (i === gc) g.drawImage(cache.good(piece.good.id), cx, cy);
        }
        if (match.shared) drawOwner(cells, masks, piece, who);
      });

      layer('over');
      layer('top');

      return animating || look !== 0;
    }

    return { resize: resize, onEvents: onEvents, draw: draw };
  }

  /* ------------------------------------------------------------------ next previews */

  function createNext(canvas) {
    var g = canvas.getContext('2d');
    var W = 0, H = 0, dpr = 1;
    var caches = [spriteCache(), spriteCache()];
    var last = null, lastGoods = [];

    function resize(w, h, ratio) {
      dpr = ratio || 1;
      W = Math.max(1, Math.round(w * dpr));
      H = Math.max(1, Math.round(h * dpr));
      canvas.width = W;
      canvas.height = H;
      if (canvas.style) { canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; }
      if (last) draw(last, lastGoods);
    }

    function one(type, good, slot, bx, by, bw, bh, unit) {
      if (!type) return;
      var cells = cellsOf(type, 0), i;
      var minx = 9, miny = 9, maxx = 0, maxy = 0;
      for (i = 0; i < cells.length; i++) {
        minx = Math.min(minx, cells[i][0]); maxx = Math.max(maxx, cells[i][0]);
        miny = Math.min(miny, cells[i][1]); maxy = Math.max(maxy, cells[i][1]);
      }
      var cw = maxx - minx + 1, ch = maxy - miny + 1;
      var S = Math.max(3, Math.floor(Math.min(unit, bw / cw, bh / ch)));
      var cache = caches[slot];
      cache.reset(S, dpr);
      var masks = linkMasks(cells), fi = eyeCell(type);
      var ox = Math.round(bx + (bw - cw * S) / 2), oy = Math.round(by + (bh - ch * S) / 2);
      var gc = good ? good.cell : -1;
      if (gc === fi) fi = otherFace(masks, cells, fi);
      for (i = 0; i < cells.length; i++) {
        var x = ox + (cells[i][0] - minx) * S, y = oy + (cells[i][1] - miny) * S;
        g.drawImage(cache.piece(type, masks[i], i === fi ? 1 : 0), x, y);
        if (i === gc) g.drawImage(cache.good(good.id), x, y);
      }
    }

    function draw(types, nextGoods) {
      last = types ? types.slice(0, 2) : [];
      lastGoods = nextGoods ? nextGoods.slice(0, 2) : [];
      if (!W) return;
      g.clearRect(0, 0, W, H);
      if (W >= H * 1.3) {
        var w1 = Math.round(W * 0.6);
        var u = Math.floor(Math.min(w1 / 4.1, H / 2.15));
        one(last[0], lastGoods[0], 0, 0, 0, w1 - Math.round(W * 0.03), H, u);
        one(last[1], lastGoods[1], 1, w1 + Math.round(W * 0.03), 0, W - w1 - Math.round(W * 0.03), H, Math.floor(u * 0.72));
      } else {
        var h1 = Math.round(H * 0.6);
        var u2 = Math.floor(Math.min(W / 4.1, h1 / 2.2));
        one(last[0], lastGoods[0], 0, 0, 0, W, h1, u2);
        one(last[1], lastGoods[1], 1, 0, h1, W, H - h1, Math.floor(u2 * 0.72));
      }
    }

    return { resize: resize, draw: draw };
  }

  /* ------------------------------------------------------------------ flights */

  function canvasPaths(g, paths, x, y, size, fill) {
    if (typeof Path2D !== 'function') return;
    g.save();
    g.translate(x, y);
    g.scale(size / 24, size / 24);
    g.fillStyle = fill;
    for (var i = 0; i < paths.length; i++) g.fill(new Path2D(paths[i]), 'evenodd');
    g.restore();
  }

  function inkShape(g, d, fill, lw) {
    var p = new Path2D(d);
    g.fillStyle = fill;
    g.fill(p);
    if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p); }
  }

  // flying objects, drawn in a 40 unit box centred on 0,0
  function drawObject(g, f) {
    var who = PLAYERS[f.player] || PLAYERS[0];
    if (typeof Path2D !== 'function') return;
    if (f.kind === 'good' || f.kind === 'skill') {
      inkShape(g, circ(0, 0, 17), WHITE, 3);
      paintSkill(g, f.id, -13, -13, 26);
    } else if (f.kind === 'junk' && scenes('paintJunk')) {
      g.save();
      scenes('paintJunk').paintJunk(g, themeId, -16, -16, 32, who.color, new Path2D(symbolD(f.player)));
      g.restore();
    } else if (f.kind === 'junk') {
      inkShape(g, box(-16, -16, 32, 32), CARD, 3.4);
      g.fillStyle = '#D9B182';
      g.fillRect(-13.5, -13.5, 27, 4);
      inkShape(g, box(-16, -7, 32, 14), who.color, 2);
      fillSymbol(g, f.player, -6.5, -6.5, 13, who.ink);
    } else {
      // a mechanic's own flying thing
      Object.keys(looks().mechanic).forEach(function (id) {
        var own = (looks().mechanic[id].flights || {})[f.kind];
        if (own) own(g, { inkShape: inkShape, who: who });
      });
    }
  }

  function createFx(canvas) {
    var g = canvas.getContext('2d');
    var W = 0, H = 0, dpr = 1;
    var flights = [];
    var DUR = 450;

    function resize(w, h, ratio) {
      dpr = ratio || 1;
      W = w; H = h;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      if (canvas.style) { canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; }
    }

    function fly(o) {
      if (!o) return;
      var count = o.kind === 'junk' ? Math.max(1, Math.min(4, o.n | 0)) : 1;
      var now = o.now || 0;
      // control point: bulge upwards, or sideways when the flight is nearly vertical
      var mx = (o.x0 + o.x1) / 2, my = (o.y0 + o.y1) / 2;
      var dx = o.x1 - o.x0, dy = o.y1 - o.y0;
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / dist, ny = dx / dist;
      var lift = Math.min(dist * 0.42, 190);
      if (Math.abs(ny) < 0.35) {
        if ((mx + nx * lift > W / 2) !== (mx <= W / 2)) { nx = -nx; ny = -ny; }
        lift = Math.min(lift, 90);
      } else if (ny > 0) { nx = -nx; ny = -ny; }
      var cx = mx + nx * lift, cy = my + ny * lift;
      cx = Math.max(24, Math.min(W - 24, cx));
      cy = Math.max(24, Math.min(H - 24, cy));
      var gap = 45;
      for (var i = 0; i < count; i++) {
        flights.push({
          x0: o.x0, y0: o.y0, x1: o.x1, y1: o.y1, cx: cx, cy: cy, kind: o.kind, player: o.player | 0, id: o.id,
          index: i, count: count,
          start: now + (reduced ? 0 : i * gap),
          dur: o.kind === 'good' ? 350 : reduced ? 600 : DUR - (count - 1) * gap,
          still: reduced
        });
      }
      if (flights.length > 32) flights.splice(0, flights.length - 32);
    }

    function at(f, t) {
      var u = 1 - t;
      return [u * u * f.x0 + 2 * u * t * f.cx + t * t * f.x1, u * u * f.y0 + 2 * u * t * f.cy + t * t * f.y1];
    }

    function trail(f, t) {
      var who = PLAYERS[f.player] || PLAYERS[0];
      g.beginPath();
      if (f.still) {
        g.moveTo(f.x0, f.y0);
        g.lineTo(f.x1, f.y1);
      } else {
        var from = Math.max(0, t - 0.65);
        var p0 = at(f, from);
        g.moveTo(p0[0], p0[1]);
        for (var i = 1; i <= 16; i++) {
          var q = at(f, from + (t - from) * i / 16);
          g.lineTo(q[0], q[1]);
        }
      }
      g.lineCap = 'butt';
      g.lineJoin = 'round';
      g.setLineDash([14, 9]);
      g.strokeStyle = INK;
      g.lineWidth = 9;
      g.lineDashOffset = 1;
      g.setLineDash([14, 9]);
      g.stroke();
      g.setLineDash([12, 11]);
      g.lineDashOffset = 0;
      g.strokeStyle = who.color;
      g.lineWidth = 6;
      g.stroke();
      g.setLineDash([]);
    }

    function draw(now) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, canvas.width, canvas.height);
      flights = flights.filter(function (f) { return now - f.start < f.dur; });
      if (!flights.length) return false;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var scale = Math.max(0.7, Math.min(1.15, Math.min(W, H) / 600));
      var i, f, t;
      for (i = 0; i < flights.length; i++) {
        f = flights[i];
        if (f.index === 0 && f.kind !== 'good') {
          t = Math.max(0, Math.min(1, (now - f.start) / f.dur));
          trail(f, t);
        }
      }
      for (i = 0; i < flights.length; i++) {
        f = flights[i];
        t = (now - f.start) / f.dur;
        if (t < 0) continue;
        var pos = f.still ? [f.x1, f.y1] : at(f, t);
        if (f.kind === 'good' && f.still) continue;
        var ox = f.still ? (f.index - (f.count - 1) / 2) * 16 : 0;
        g.save();
        g.translate(pos[0] + ox, pos[1]);
        if (f.kind === 'good') g.scale(1.1 - 0.4 * Math.max(0, t), 1.1 - 0.4 * Math.max(0, t));
        else if (!f.still) g.rotate(((looks().skill[f.id] || {}).spin ? t * 14 : (t - 0.5) * (f.kind === 'junk' ? 3.2 : 1.4)) * (f.x1 >= f.x0 ? 1 : -1));
        g.scale(scale, scale);
        drawObject(g, f);
        g.restore();
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
      return true;
    }

    function clear() {
      flights = [];
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, canvas.width, canvas.height);
    }

    return { resize: resize, fly: fly, draw: draw, clear: clear };
  }

  var RowdyArt = {
    PLAYERS: PLAYERS,
    PALETTE: PALETTE,
    setReducedMotion: setReducedMotion,
    setTheme: setTheme,
    setCast: setCast,
    symbol: symbol,
    icon: icon,
    skill: skill,
    setLevel: setLevel,
    version: function () { return generation; },
    facade: facade,
    tenant: tenant,
    awning: awning,
    createBoard: createBoard,
    createNext: createNext,
    createFx: createFx
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdyArt = RowdyArt;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyArt;
})();
