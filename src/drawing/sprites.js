/* The canvas sprites and the piece geometry that the board and the next previews share, and the theme's pictures inside a window. */
(function () {
  'use strict';

  var K = globalThis.RowdyArtKit, Gfx = K.Gfx, PLAYERS = K.PLAYERS, T = K.T, scenes = K.scenes, symbolD = K.symbolD, paintSkill = K.paintSkill;

  /* ------------------------------------------------------------------ canvas sprites */

  // what the theme and the cast give to the junk and solid cells
  function dress() {
    return { scenes: scenes(), theme: K.themeId(), players: PLAYERS, ink: T().ink, symbol: symbolD };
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
        if (s !== S || d !== dpr || gen !== K.version()) { S = s; dpr = d; gen = K.version(); map.clear(); }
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
    img.onload = function () { K.changed(); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      markup.replace('width="100%" height="100%"', 'width="' + w + '" height="' + h + '"'));
    return img;
  }
  function themeImages() {
    if (!scenes('picture') || typeof window === 'undefined' || !window.Image) return null;
    var themeId = K.themeId();
    if (!faint[themeId]) {
      var S0 = scenes('picture');
      faint[themeId] = { street: themeImage(S0.picture(themeId), 480, 288), pet: S0.pet ? themeImage(S0.pet(themeId), 280, 240) : null };
    }
    return faint[themeId];
  }

  K.spriteCache = spriteCache; K.themeImages = themeImages;
  K.COLS = COLS; K.FULL = FULL; K.HID = HID; K.ROWS = ROWS;
  K.cellsOf = cellsOf; K.eyeCell = eyeCell; K.fits = fits; K.linkMasks = linkMasks; K.otherFace = otherFace; K.faceCells = faceCells;
})();
