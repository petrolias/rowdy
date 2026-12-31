/* One person on a touch screen: the button places of two people at one screen, a board as big as the screen
   allows, and small windows for the others (Vs Computer, Link Play). Pure: numbers in, rectangles out. */
(function () {
  'use strict';

  var Rules = typeof window !== 'undefined' ? window.RowdyEngine : require('../core/engine.js'); // the layout test runs in node
  var COLS = Rules.W, ROWS = Rules.H - Rules.HIDDEN;
  var FRAME = 3, MIN_CELL = 10, BAR_W = 150;
  var AWNING = 28, SILL = 10, AROUND = AWNING + SILL + 2 * FRAME; // what a window takes besides its blocks
  var SMALL = 48 + 4; // what a small window takes besides its blocks: name, clock, awning, sill

  function rect(x, y, w, h) { return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }; }

  function mode(w, h) { return Math.min(w, h) >= 600 ? 'tablet' : h >= w ? 'upright' : 'sideways'; }

  // the small windows of k others in a box, side by side or stacked, whichever shows bigger blocks
  function smallWindows(box, k) {
    var best = null;
    for (var cols = 1; cols <= k; cols++) {
      var rows = Math.ceil(k / cols);
      var cell = Math.min(Math.floor((box.w / cols - 2 * FRAME) / COLS), Math.floor((box.h / rows - SMALL - 2 * FRAME) / ROWS), 11);
      if (!best || cell > best.cell) best = { cell: cell, cols: cols, rows: rows };
    }
    var c = Math.max(2, best.cell), ww = COLS * c + 2 * FRAME, wh = ROWS * c + 2 * FRAME, out = [];
    for (var i = 0; i < k; i++) {
      var col = i % best.cols, row = Math.floor(i / best.cols);
      var m = rect(box.x + col * box.w / best.cols + (box.w / best.cols - ww) / 2, box.y + row * (wh + SMALL), ww, wh + 48);
      m.cell = c;
      m.parts = { head: rect(0, 0, ww, 20), awning: rect(0, 32, ww, 12), win: rect(0, 44, ww, wh), sill: rect(0, 44 + wh, ww, 4) };
      out.push(m);
    }
    return out;
  }

  // the window and what hangs on it
  function screen(bx, by, cell) {
    var bw = COLS * cell + 2 * FRAME, bh = ROWS * cell + 2 * FRAME;
    return { awning: rect(bx, by, bw, AWNING), win: rect(bx, by + AWNING, bw, bh), sill: rect(bx, by + AWNING + bh, bw, SILL) };
  }

  function width(cell) { return COLS * cell + 2 * FRAME; }
  function height(cell) { return ROWS * cell + AROUND; }

  // two buttons next to each other, the one of inL always on the left
  function pair(parts, pad, x, y, w, h) {
    var half = Math.floor((w - 4) / 2);
    parts[pad.inL] = rect(x, y, half, h);
    parts[pad.inR] = rect(x + half + 4, y, w - half - 4, h);
  }

  // the three skills, one above the other, ending at `low`
  function pocketAt(x, low, w, slot) { return rect(x, low - (3 * slot + 8), w, 3 * slot + 8); }

  /* each arrangement returns { cell, parts, rivals: box, bar } in the module's own numbers. `own` = the side of
     the arrows, with the name and the pocket; the other side has the next pieces and the other buttons */

  // an upright phone: the arrows and the turns under the board, two narrow columns beside it
  function upright(mw, mh, pad, item, k) {
    var rowH = Math.round(Math.max(88, Math.min(164, mh * 0.22))), ah = mh - rowH - 8;
    var cell = Math.min(Math.floor((ah - AROUND) / ROWS), Math.floor((mw - 2 * 62 - 12) / COLS), 40);
    var bx = Math.floor((mw - width(cell)) / 2), by = ah - height(cell), col = bx - 3;
    var left = pad.side === 'left', ax = left ? 0 : mw - col, ox = left ? mw - col : 0;
    var half = Math.floor((mw - 8) / 2);
    var parts = screen(bx, by, cell);
    var slot = Math.min(62, Math.floor((ah - by - 56 - 16) / 3));
    var low = ah;
    if (item) { parts.pocket = pocketAt(ax, ah, col, slot); low = parts.pocket.y - 8; }
    parts.head = rect(ax, by, col, Math.min(110, low - by));
    parts.pad = rect(left ? 0 : mw - half, ah + 8, half, rowH);
    pair(parts, pad, left ? mw - half : 0, ah + 8, half, rowH);
    parts.next = rect(ox, by, col, 56);
    var free = ah - by - 64 - 8;      // for the others, and for mid and top, under the next pieces
    var other = k ? Math.max(0, Math.min([170, 250, 340][k - 1], free - 2 * 56)) : 0;
    var each = Math.min(170, Math.floor((free - other) / 2));
    parts[pad.mid] = rect(ox, ah - each, col, each);
    parts[pad.top] = rect(ox, ah - 2 * each - 8, col, each);
    return { cell: cell, parts: parts, box: rect(ox, by, col, other) };
  }

  // a phone held sideways: the board takes the whole height, two columns on each side of it
  function sideways(mw, mh, pad, item, k) {
    var cell = Math.min(Math.floor((mh - AROUND) / ROWS), Math.floor((mw - 2 * 188) / COLS), 40);
    var bw = width(cell), bx = Math.floor((mw - bw) / 2), room = bx - 8;
    var inner = Math.max(72, Math.min(120, Math.floor(room * 0.4))), outer = Math.min(220, room - inner - 8);
    var left = pad.side === 'left';
    var inX = function (onLeft) { return onLeft ? bx - 8 - inner : bx + bw + 8; };
    var outX = function (onLeft) { return onLeft ? 0 : mw - outer; };
    var parts = screen(bx, mh - height(cell), cell);
    var barW = BAR_W, bar = rect(left ? 0 : mw - barW, 0, barW, 44);
    var padH = Math.min(180, Math.floor(mh * 0.45));
    parts.pad = rect(outX(left), mh - padH, outer, padH);
    var headY = barW > outer ? 52 : 0, low = mh;
    if (item) {
      var slot = Math.min(56, Math.floor((mh - headY - 56 - 16) / 3));
      parts.pocket = pocketAt(inX(left), mh, inner, slot);
      low = parts.pocket.y - 8;
    }
    parts.head = rect(inX(left), headY, inner, Math.min(90, low - headY));
    var pairH = Math.min(132, Math.floor(mh * 0.42)), each = Math.min(90, Math.floor((mh - pairH - 16) / 2));
    pair(parts, pad, outX(!left), mh - pairH, outer, pairH);
    parts[pad.mid] = rect(outX(!left), mh - pairH - 8 - each, outer, each);
    parts[pad.top] = rect(outX(!left), mh - pairH - 16 - 2 * each, outer, each);
    parts.next = rect(inX(!left), 0, inner, 52);
    return { cell: cell, parts: parts, bar: bar, box: rect(inX(!left), 0, inner, mh - 60) };
  }

  // a tablet: one column on each side, as tall as the screen
  function tablet(mw, mh, pad, item) {
    var cell = Math.min(Math.floor((mh - AROUND) / ROWS), Math.floor((mw - 2 * 130 - 16) / COLS), 40);
    var bw = width(cell), bx = Math.floor((mw - bw) / 2), by = mh - height(cell);
    var col = Math.min(200, bx - 8), left = pad.side === 'left';
    var lx = Math.max(0, bx - 10 - col), rx = Math.min(mw - col, bx + bw + 10);
    var ax = left ? lx : rx, ox = left ? rx : lx;
    var parts = screen(bx, by, cell);
    var bot = Math.round(Math.min(210, mh * 0.24)), each = Math.round(Math.min(130, mh * 0.13));
    var low = mh - bot - 16;
    parts.pad = rect(ax, mh - bot, col, bot);
    if (item) {
      parts.pocket = pocketAt(ax, low, col, Math.min(80, Math.floor((mh - bot - 160) / 3)));
      low = parts.pocket.y - 8;
    }
    parts.head = rect(ax, by, col, Math.min(130, low - by));
    pair(parts, pad, ox, mh - bot, col, bot);
    parts[pad.mid] = rect(ox, mh - bot - 8 - each, col, each);
    parts[pad.top] = rect(ox, mh - bot - 16 - 2 * each, col, each);
    parts.next = rect(ox, by, col, 64);
    return { cell: cell, parts: parts, box: rect(ox, by, col, mh - bot - 24 - 2 * each - by - 72) };
  }

  // one person with a keyboard: the window in the middle of the screen, the card beside it
  function centred(out, panel) {
    var m = out.modules[0], P = m.parts, win = P.win;
    if (!m.panel || m.w + panel > out.w - 16) return out; // a narrow window keeps the two in the middle together
    var under = P.pocket && P.pocket.y > win.y + win.h;
    ['win', 'awning', 'sill', 'head', 'next', 'pocket'].forEach(function (k) {
      if (P[k] && !(k === 'pocket' && under)) P[k].x += panel; // as much room on the left as the card takes on the right
    });
    m.w += panel;
    m.x = Math.round((out.w - m.w) / 2);
    if (P.hints) P.hints.w = m.w;
    if (under) P.pocket.x = Math.floor((m.w - P.pocket.w) / 2);
    return out;
  }

  // o: w, h, safe, item (skills on), pad (a cleaned one), rivals (how many small windows)
  function solveOne(o) {
    var way = mode(o.w, o.h), k = o.rivals || 0;
    var L = Math.max(8, o.safe.left), R = Math.max(8, o.safe.right), T = Math.max(8, o.safe.top), B = Math.max(8, o.safe.bottom);
    var mw = o.w - L - R, top = way === 'sideways' ? T : T + 52, mh = o.h - top - B;
    var out = (way === 'upright' ? upright : way === 'sideways' ? sideways : tablet)(mw, mh, o.pad, o.item, k);
    var cell = Math.max(0, out.cell), bar = out.bar ? rect(L + out.bar.x, top + out.bar.y, out.bar.w, out.bar.h) : rect(L, T, mw, 44);
    var mine = rect(L, top, mw, mh);
    mine.p = 0; mine.flip = false; mine.arr = 'flank'; mine.cell = cell; mine.parts = out.parts;
    var rivals = k ? smallWindows(rect(L + out.box.x, top + out.box.y, out.box.w, out.box.h), k) : [];
    // the others stand above the next pieces
    rivals.forEach(function (r) { out.parts.next.y = Math.max(out.parts.next.y, r.y + r.h + 8 - top); });
    return { ok: cell >= MIN_CELL, kind: 'touch', arr: 'row', cell: cell, w: o.w, h: o.h, bar: bar, barVertical: false,
      modules: [mine], rivals: rivals };
  }

  var RowdyOneLayout = { solveOne: solveOne, centred: centred };
  if (typeof globalThis !== 'undefined') globalThis.RowdyOneLayout = RowdyOneLayout;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyOneLayout;
})();
