/* Rowdy layout: given a screen, players and buttons, where does everything go. Pure: numbers in, rectangles out. */
(function () {
  'use strict';

  /* ================= layout solver (pure: numbers in, rectangles out) ================= */

  var FRAME = 3;                 // ink outline around a window
  var MIN_CELL = 10;
  var Rules = typeof window !== 'undefined' ? window.RowdyEngine : require('../core/engine.js'); // the layout test runs in node
  var COLS = Rules.W, ROWS = Rules.H - Rules.HIDDEN;
  var ARRS = ['row', 'facing', 'grid'];

  function rect(x, y, w, h) { return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  // where each seat sits: column, row and which way it faces. rowCount = how many share that row.
  function seats(arr, n) {
    function s(col, row, rowCount, flip) { return { col: col, row: row, rowCount: rowCount, flip: !!flip }; }
    if (arr === 'row') {
      var out = [];
      for (var p = 0; p < n; p++) out.push(s(p, 0, n));
      return out;
    }
    var far = arr === 'facing';
    if (far) {
      // the near side is at the bottom; round the table from the near left corner
      if (n === 2) return [s(0, 1, 1), s(0, 0, 1, true)];
      if (n === 3) return [s(0, 1, 2), s(0, 0, 1, true), s(1, 1, 2)];
      return [s(0, 1, 2), s(0, 0, 2, true), s(1, 0, 2, true), s(1, 1, 2)];
    }
    if (n === 2) return [s(0, 0, 1), s(0, 1, 1)];
    if (n === 3) return [s(0, 0, 2), s(1, 0, 2), s(0, 1, 1)];
    return [s(0, 0, 2), s(1, 0, 2), s(0, 1, 2), s(1, 1, 2)];
  }

  // one module for keyboard play
  var PANEL = 124, PANEL_H = 276; // the card beside a board: character, level, score, next pieces
  function keysParts(mw, cell, hintsH, headH, awnH, sillH, pocketH, side, panel) {
    var bw = COLS * cell + 2 * FRAME, bh = ROWS * cell + 2 * FRAME;
    var bx = Math.floor((mw - bw - side - (panel ? PANEL : 0)) / 2) + (panel === 'left' ? PANEL : 0);
    var nw = Math.min(72, Math.floor(mw * 0.3)), top = headH + awnH;
    var parts = {
      head: rect(0, 0, mw - nw - 4, headH),
      next: rect(mw - nw, 2, nw, headH - 6),
      awning: rect(bx, headH, Math.min(mw, bw), awnH),
      win: rect(bx, top, bw, bh),
      sill: rect(Math.max(0, bx - 4), top + bh, Math.min(mw - Math.max(0, bx - 4), bw + 8), sillH)
    };
    if (pocketH) parts.pocket = rect(Math.floor((mw - Math.min(164, mw)) / 2), top + bh + sillH + 2, Math.min(164, mw), pocketH - 4);
    if (side) parts.pocket = rect(bx + bw + 4, top, side - 4, Math.min(bh, 3 * side));
    if (hintsH) parts.hints = rect(0, top + bh + sillH + pocketH, mw, hintsH);
    if (panel) {
      var px = panel === 'left' ? bx - PANEL : bx + bw + side + 8, high = Math.min(PANEL_H, bh);
      parts.head = rect(px + 4, top + 4, PANEL - 16, high - 68);
      parts.next = rect(px + 8, top + high - 62, PANEL - 24, 56);
    }
    return parts;
  }

  function solveKeys(w, h, n, arr, safe, item) {
    var padL = Math.max(8, safe.left), padR = Math.max(8, safe.right);
    var bar = rect(0, 0, w, 44 + safe.top);
    var top = bar.h, availH = h - top - Math.max(8, safe.bottom), availW = w - padL - padR;
    var gap = 12;
    var where = seats(arr, n);
    var cols = arr === 'row' ? n : (n === 2 ? 1 : 2), rows = arr === 'row' ? 1 : 2;
    var mwMax = Math.max(1, Math.min(340, Math.floor((availW - gap * (cols - 1)) / cols)));
    var rowH = Math.floor((availH - gap * (rows - 1)) / rows);
    var byW = Math.floor((mwMax - 12) / COLS);

    // roomy first, then thinner head, awning and sill for short windows
    function fit(headH, awnH, sillH, side, panel) {
      var pocketH = item && !side ? (headH < 48 ? 34 : 46) : 0, best = null, variants = [96, 52, 0];
      for (var i = 0; i < variants.length; i++) {
        var hints = variants[i];
        if (hints === 96 && mwMax < 132) continue;
        if (hints === 52 && mwMax < 216) continue;
        var byH = Math.floor((rowH - headH - awnH - sillH - pocketH - 2 * FRAME - hints) / ROWS);
        var wide = side || panel ? Math.floor((mwMax - 12 - (side || 0) - (panel ? PANEL : 0)) / COLS) : byW;
        var cand = { cell: Math.min(byH, wide, 36), hints: hints, headH: headH, awnH: awnH, sillH: sillH, pocketH: pocketH, side: side || 0 };
        if (cand.cell >= 13) return cand;
        if (!best || cand.cell > best.cell) best = cand;
      }
      return best;
    }
    var f = fit(48, 30, 12);
    if (f.cell < 13) f = fit(48, 22, 8);
    if (f.cell < 13) f = fit(36, 18, 6);
    // a window too short for a row of slots gets them in a column beside the board
    if (f.cell < MIN_CELL && item) f = fit(36, 18, 6, 34);

    // one or two people: a card beside each board, where that costs the blocks nothing
    var panel = false;
    if (n <= 2) {
      mwMax = Math.max(1, Math.min(340 + PANEL, Math.floor((availW - gap * (cols - 1)) / cols)));
      var beside = fit(0, 30, 12, 0, true);
      if (beside.cell >= Math.max(14, f.cell) && ROWS * beside.cell >= 190) { f = beside; panel = true; }
      else mwMax = Math.max(1, Math.min(340, Math.floor((availW - gap * (cols - 1)) / cols)));
    }
    var cell = Math.max(1, f.cell);
    var mw = Math.min(mwMax, Math.max(cell * COLS + 12 + f.side + (panel ? PANEL : 0), 260, item ? 164 : 0));
    var mh = f.headH + f.awnH + ROWS * cell + 2 * FRAME + f.sillH + f.pocketH + f.hints;
    var totalH = rows * mh + gap * (rows - 1);
    var y0 = top + Math.max(0, Math.floor((availH - totalH) / 2));
    var modules = where.map(function (s, p) {
      var rowW = s.rowCount * mw + (s.rowCount - 1) * gap;
      var m = rect(padL + Math.floor((availW - rowW) / 2) + s.col * (mw + gap), y0 + s.row * (mh + gap), mw, mh);
      m.p = p; m.flip = s.flip; m.arr = 'keys'; m.cell = cell;
      // side by side the two cards meet in the middle of the screen; else each card is on its owner's right
      var at = panel ? (arr === 'row' && n === 2 && p === 1 ? 'left' : 'right') : null;
      m.parts = keysParts(mw, cell, f.hints, f.headH, f.awnH, f.sillH, f.pocketH, f.side, at);
      if (panel) m.panel = at;
      return m;
    });
    var level = null;
    if (panel && arr === 'row' && n === 2) {
      var a = modules[0], head = a.parts.head, low = a.parts.next.y + a.parts.next.h;
      var mid = Math.round((a.x + a.w + modules[1].x) / 2);
      level = rect(mid - 56, a.y + low + 14, 112, 34);
      if (head.h < 90) level = null;
    }
    return { level: level, ok: f.cell >= MIN_CELL, kind: 'keys', arr: arr, cell: cell, w: w, h: h, bar: bar, barVertical: false, modules: modules };
  }

  // Where a player's touch buttons go. The arrows take the bottom of one side with one button above them (near);
  // the other side holds four more: a pair under the thumb (inL, always left of inR), then mid and top.
  var PAD = { side: 'left', near: 'item', top: 'slam', mid: 'down', inL: 'turnl', inR: 'turn' };
  var SLOTS = ['near', 'top', 'mid', 'inL', 'inR'];
  function cleanPad(d) {
    var ok = d && typeof d === 'object' && (d.side === 'left' || d.side === 'right') &&
      SLOTS.map(function (k) { return d[k]; }).sort().join() === 'down,item,slam,turn,turnl';
    var out = { side: d && (d.side === 'left' || d.side === 'right') ? d.side : PAD.side };
    SLOTS.forEach(function (k) { out[k] = (ok ? d : PAD)[k]; });
    // the old item button's place is left empty (the pocket stands on its own), so it is always the outer one
    SLOTS.forEach(function (k) { if (out[k] === 'item') { out[k] = out.near; out.near = 'item'; } });
    return out;
  }
  // the buttons of some slots. The old item button is now the pocket of three, placed on its own
  function inSlots(pad, slots) {
    return slots.map(function (k) { return pad[k]; }).filter(function (b) { return b !== 'item'; });
  }

  // the inside of one touch module, in its own upright coordinates
  function flankParts(w, h, tablet, item, pad) {
    var colMin = tablet && w >= 420 ? 124 : 94;
    if (tablet && w < 420) colMin = 98;
    var cell = Math.min(Math.floor((h - 44) / ROWS), Math.floor((w - 2 * colMin - 8) / COLS), 40);
    if (cell < 1 || h < 184) return { cell: 0 };
    var bw = COLS * cell + 2 * FRAME, bh = ROWS * cell + 2 * FRAME;
    var col = Math.min(180, Math.floor((w - bw) / 2) - 3);
    var lx, rx, bx = Math.floor((w - bw) / 2);
    if (tablet) {
      lx = Math.max(0, bx - 8 - col);
      rx = Math.min(w - col, bx + bw + 8);
    } else { lx = 0; rx = w - col; }
    var by = Math.floor((h - (28 + bh + 10)) / 2);
    var ax = pad.side === 'left' ? lx : rx, ox = pad.side === 'left' ? rx : lx;
    // the side with the arrows
    var near = inSlots(pad, ['near'])[0];
    var padH = Math.round(clamp(h * 0.3, 72, 140)), nearH = near ? Math.round(clamp(h * 0.18, 44, 84)) : 0, nearGap = near ? 14 : 0;
    var across = col >= 160, pocketH = 0, slot = 0;
    if (item) {
      var small = h < 300, least = small ? 40 : 48; // very small screens make do with a little less
      var room = h - padH - nearH - nearGap - 8 - (small ? 40 : 56); // what is left above the buttons, under a small head
      if (across) slot = 48; else slot = Math.floor(clamp((room - 8) / 3, 0, 56));
      if (slot < least || room < slot) return { cell: 0 };
      pocketH = across ? slot : 3 * slot + 8;
    }
    var parts = {
      head: rect(ax, 0, col, Math.min(176, h - padH - nearH - nearGap - 8 - (item ? pocketH + 8 : 0))),
      pad: rect(ax, h - padH, col, padH),
      awning: rect(bx, by, bw, 28),
      win: rect(bx, by + 28, bw, bh),
      sill: rect(bx, by + 28 + bh, bw, 10)
    };
    if (near) parts[near] = rect(ax, h - padH - nearGap - nearH, col, nearH);
    if (item) parts.pocket = rect(ax, h - padH - nearGap - nearH - pocketH - 8, col, pocketH);
    // the other side: 44 each at least, and the one under the thumb gets most of what is left
    var rest = [['inL', 'inR'], ['mid'], ['top']].map(function (s) { return inSlots(pad, s); })
      .filter(function (row) { return row.length; });
    var nextH = Math.round(clamp(h * 0.2 - 20, 20, 72));
    var spare = h - nextH - rest.length * (44 + 8), y = h;
    rest.forEach(function (row, i) {
      var bh_ = Math.floor(44 + spare * (i ? 0.5 / (rest.length - 1) : 0.5));
      bh_ = Math.min(bh_, i ? 120 : 170);
      y -= bh_;
      var each = Math.floor((col - 4 * (row.length - 1)) / row.length);
      row.forEach(function (name, j) { parts[name] = rect(ox + j * (each + 4), y, j ? col - each - 4 : each, bh_); });
      y -= 8;
    });
    parts.next = rect(ox, 0, col, nextH);
    return { cell: cell, parts: parts };
  }

  function underParts(w, h, tablet, item, pad) {
    // the arrows are three units wide when there is room, every other button one
    var count = 7, pocketH = item ? 56 : 0;
    var rowW = Math.min(w, 640), gap = w < 390 ? 4 : 6;
    var unit = (rowW - (count - 1) * gap) / count, padUnits = 3;
    // narrower: the arrows give up one unit, so the blocks do not have to shrink
    if (unit < 40) { padUnits = 2; count--; unit = (rowW - (count - 1) * gap) / count; }
    // narrower still: two rows, arrows and the pair below, the other three above
    var two = unit < 40;
    if (two) {
      if (w < 236) return { cell: 0 };
      unit = (rowW - 3 * gap) / 4;
    }
    var rowH = two ? (tablet ? 64 : 56) : (tablet ? 90 : 72);
    var keysH = two ? 2 * rowH + 8 : rowH;
    var cell = Math.min(Math.floor((h - 44 - 44 - keysH - pocketH - 8) / ROWS), Math.floor((w - 8) / COLS), 40);
    if (cell < 1) return { cell: 0 };
    var bw = COLS * cell + 2 * FRAME, bh = ROWS * cell + 2 * FRAME;
    var bx = Math.floor((w - bw) / 2);
    var stack = 44 + 28 + bh + 10 + pocketH;
    var y = Math.max(0, Math.floor((h - keysH - 8 - stack) / 2));
    var x0 = Math.floor((w - rowW) / 2);
    var ry = h - keysH;
    var headW = Math.min(w, Math.max(bw + 120, 280)), hx = Math.floor((w - headW) / 2);
    var nextW = Math.min(64, Math.floor(headW * 0.22));
    var parts = {
      head: rect(hx, y, headW - nextW - 4, 44),
      next: rect(hx + headW - nextW, y, nextW, 42),
      awning: rect(bx, y + 44, bw, 28),
      win: rect(bx, y + 72, bw, bh),
      sill: rect(Math.max(0, bx - 3), y + 72 + bh, Math.min(w, bw + 6), 10)
    };
    if (item) parts.pocket = rect(Math.floor((w - 164) / 2), y + 82 + bh + 4, 164, 48);
    var pair = inSlots(pad, ['inL', 'inR']), flip = pad.side === 'right';
    function row(names, y) {
      var at = 0;
      names.forEach(function (name) {
        var span = name === 'pad' ? padUnits : name === 'wide' ? 2 : 1;
        var key = name === 'wide' ? pad.near : name;
        // the item button is shorter than its neighbours, so a thumb resting next to it does not catch it
        if (key !== 'item') {
          parts[key] = rect(x0 + at * (unit + gap), y, Math.floor(unit * span + gap * (span - 1)), key === 'item' ? Math.max(44, rowH - 18) : rowH);
        }
        at += span;
      });
    }
    if (two) {
      padUnits = 2;
      row(flip ? pair.concat('pad') : ['pad'].concat(pair), ry + rowH + 8);
      row(flip ? ['mid', 'top', 'wide'].map(slot) : ['wide', 'mid', 'top'].map(slot), ry);
    } else {
      var line = ['pad'].concat(inSlots(pad, ['near', 'top', 'mid']));
      // mirrored, but the pair keeps inL on the left
      row(flip ? pair.concat(line.reverse()) : line.concat(pair), ry);
    }
    function slot(k) { return k === 'wide' ? k : pad[k]; }
    return { cell: cell, parts: parts };
  }

  // narrow boards: three keys under the arrows' thumb, four under the other one, and one slim line on top
  function splitParts(w, h, item, pad) {
    var headH = 26, awnH = 22, sillH = 6, tallyH = 44, colMin = 48, side = w < 230 ? 2 : 4;
    var cell = Math.min(Math.floor((h - headH - awnH - sillH - 2 * FRAME) / ROWS),
      Math.floor((w - 2 * (colMin + side) - 2 * FRAME) / COLS), 40);
    if (cell < 1) return { cell: 0 };
    var bw = COLS * cell + 2 * FRAME, bh = ROWS * cell + 2 * FRAME;
    var col = Math.min(96, Math.floor((w - bw) / 2) - side);
    var bx = Math.floor((w - bw) / 2), lx = 0, rx = w - col;
    var by = headH + Math.max(0, Math.floor((h - headH - awnH - bh - sillH) / 2));
    // the board moves up when the four keys need the height
    by = Math.max(headH, Math.min(by, h - 4 * 56 - 3 * 8 - 28));
    // the arrows' side keeps room above its keys for the score and level
    var near = inSlots(pad, ['near']), keys = 2 + near.length, gap = 8;
    var slot = 0, pocketH = 0;
    if (item) {
      slot = Math.min(52, Math.floor((h - by - keys * 48 - (keys - 1) * gap - 16 - 8) / 3));
      if (slot < (h < 300 ? 40 : 44) || col < 48) return { cell: 0 };
      pocketH = 3 * slot + 8 + 8;
    }
    var key = Math.min(90, Math.max(48, Math.floor((h - headH - 40 - 30 - pocketH) / keys)));
    key = Math.min(key, Math.floor((h - by - pocketH - tallyH - 6 - (keys - 1) * gap) / keys));
    if (key < 48 && item) key = Math.min(48, Math.floor((h - by - pocketH - (keys - 1) * gap) / keys));
    if (key < 44) { gap = 4; key = Math.min(44, Math.floor((h - by - pocketH - 4 - (keys - 1) * gap) / keys)); }
    var g4 = 8, k4 = Math.min(90, Math.floor((h - by - 3 * g4) / 4));
    if (k4 < 44) { g4 = 4; k4 = Math.min(44, Math.floor((h - by - 3 * g4) / 4)); }
    if (key < 40 || k4 < 40) return { cell: 0 };
    var withNext = Math.floor((h - by - 28 - 3 * g4) / 4);    // and the next piece above them, if that costs little
    if (withNext >= 52) k4 = Math.min(k4, withNext);
    var apart = Math.max(0, Math.min(14, h - by - pocketH - tallyH - 4 - keys * key - (keys - 1) * gap));    // extra air under the top button
    var ys = [h - key, h - 2 * key - gap, h - 3 * key - 2 * gap - apart];
    var keysTop = ys[keys - 1];
    var apart4 = Math.max(0, Math.min(14, h - by - 4 * k4 - 3 * g4));
    var ys4 = [0, 1, 2, 3].map(function (i) { return h - (i + 1) * k4 - i * g4 - (i === 3 ? apart4 : 0); });
    var ax = pad.side === 'left' ? lx : rx, ox = pad.side === 'left' ? rx : lx;
    var parts = {
      head: rect(0, by - headH, w, headH),

      awning: rect(bx, by, bw, awnH),
      win: rect(bx, by + awnH, bw, bh),
      sill: rect(bx, by + awnH + bh, bw, sillH)
    };
    var tall = Math.min(64, keysTop - pocketH - by - 2);
    if (tall >= 30) parts.tally = rect(ax, by, col, tall);
    if (item) parts.pocket = rect(ax, keysTop - pocketH, col, pocketH - 8);
    // too narrow for two arrows next to each other: they stand one above the other
    ['right', 'left'].concat(near).forEach(function (name, i) { parts[name] = rect(ax, ys[i], col, key); });
    inSlots(pad, ['inR', 'inL', 'mid', 'top']).forEach(function (name, i) { parts[name] = rect(ox, ys4[i], col, k4); });
    var free = ys4[3] - by - 4;
    if (free >= 24) parts.next = rect(ox, by + 2, col, Math.min(44, free));
    else {
      parts.head.w = w - 48;
      parts.next = rect(w - 44, by - headH, 44, headH);
    }
    return { cell: cell, parts: parts };
  }

  // arrows next to each other are worth one pixel of block, as long as the blocks are not tiny
  function rank(t) { return t.cell + (t.arr !== 'split' && t.cell >= 12 ? 1 : 0); }

  // A phone held sideways shows the other players in a column. It goes between the window and the right
  // thumb's keys, so those keys reach the edge of the screen. Widens `m` and returns the middle of the gap.
  function toEdge(m, side) {
    var left = m.parts.win.x, board = left + m.parts.win.w, at = m.w;
    Object.keys(m.parts).forEach(function (k) {
      var r = m.parts[k];
      if (r.x >= board) { at = Math.min(at, r.x); r.x += side; }
      else if (r.x < left && r.x + r.w > board) r.w += side; // the line on top spans the board
    });
    m.w += side;
    return Math.floor((board + at + side) / 2);
  }

  // block size and style do not depend on where a player likes the buttons, so everyone gets the same board
  function touchModule(w, h, tablet, item) {
    var f = flankParts(w, h, tablet, item, PAD), u = underParts(w, h, tablet, item, PAD), s = splitParts(w, h, item, PAD);
    var best = f, arr = 'flank';
    if (u.cell > best.cell) { best = u; arr = 'under'; }
    // split only for narrow boards: blocks that are already comfortable keep the wide buttons
    if (best.cell < 16 && s.cell > rank({ cell: best.cell, arr: arr })) { best = s; arr = 'split'; }
    return { cell: Math.max(0, best.cell), arr: arr, partsFor: function (pad) {
      return (arr === 'flank' ? flankParts(w, h, tablet, item, pad) : arr === 'under' ? underParts(w, h, tablet, item, pad) :
        splitParts(w, h, item, pad)).parts || {};
    } };
  }

  function arrangeTouch(w, h, n, arr, safe, item, pads) {
    // three or four side by side need every pixel of width
    var crowdRow = arr === 'row' && n > 2;
    var edge = crowdRow ? 4 : 8;
    var P = { l: Math.max(edge, safe.left), r: Math.max(edge, safe.right), t: Math.max(8, safe.top), b: Math.max(8, safe.bottom) };
    var iw = w - P.l - P.r, ih = h - P.t - P.b;
    var tablet = Math.min(w, h) >= 600;
    var where = seats(arr, n);
    var rows = arr === 'row' ? 1 : 2;
    var cols = arr === 'row' ? n : (n === 2 ? 1 : 2);
    var gap = crowdRow ? 4 : arr === 'row' ? 6 : 8;
    // where the pause strip goes; the one that leaves the biggest blocks wins
    var places = rows === 2 ? ['between', 'side'] : (n % 2 === 0 ? ['top', 'mid', 'side'] : ['top', 'side']);
    var best = null;
    places.forEach(function (where_) {
      var strip = where_ === 'between' ? (arr === 'facing' && n > 2 ? 56 : 44) : 0;
      var x0 = P.l, y0 = P.t, aw = iw, ah = ih - strip, bar, vertical = false;
      if (where_ === 'top') { y0 += 44; ah -= 44; bar = rect(P.l, P.t, iw, 44); }
      if (where_ === 'side') { x0 += 48; aw -= 48; bar = rect(P.l, P.t, 44, ih); vertical = true; }
      var mid = where_ === 'mid';
      if (mid) aw -= 48 - gap;
      var mw = Math.floor((aw - gap * (cols - 1)) / cols), mh = Math.floor(ah / rows);
      var t = touchModule(mw, mh, tablet, item);
      if (best && rank(t) <= rank(best.t)) return;
      if (mid) { bar = rect(P.l + (n / 2) * mw + (n / 2 - 1) * gap + 2, P.t, 44, ih); vertical = true; }
      if (where_ === 'between') bar = rect(x0, P.t + mh, aw, strip);
      best = { t: t, mw: mw, mh: mh, x0: x0, y0: y0, aw: aw, strip: strip, bar: bar, vertical: vertical, mid: mid };
    });
    var b = best;
    var modules = where.map(function (s, p) {
      var rowW = s.rowCount * b.mw + (s.rowCount - 1) * gap;
      var x = b.x0 + Math.floor((b.aw - rowW) / 2) + s.col * (b.mw + gap);
      if (b.mid) x = P.l + s.col * (b.mw + gap) + (s.col >= n / 2 ? 48 - gap : 0);
      var m = rect(x, b.y0 + s.row * (b.mh + b.strip), b.mw, b.mh);
      m.p = p; m.flip = s.flip; m.arr = b.t.arr; m.cell = b.t.cell; m.parts = b.t.partsFor(cleanPad(pads && pads[p]));
      return m;
    });
    return { ok: b.t.cell >= MIN_CELL, kind: 'touch', arr: arr, cell: b.t.cell, w: w, h: h, bar: b.bar, barVertical: b.vertical, modules: modules };
  }

  function defaultArr(kind, w, h) { return kind === 'touch' && h >= w ? 'facing' : 'row'; }

  function solveLayout(o) {
    var safe = Object.assign({ top: 0, right: 0, bottom: 0, left: 0 }, o.safe);
    var item = o.item !== false;
    var kind = o.kind === 'touch' ? 'touch' : 'keys';
    function solve(arr) {
      return kind === 'touch' ? arrangeTouch(o.w, o.h, o.players, arr, safe, item, o.pads) : solveKeys(o.w, o.h, o.players, arr, safe, item);
    }
    // one player has nobody to sit across from: one module, whatever was chosen for more
    var wanted = o.players === 1 ? 'row' : ARRS.indexOf(o.arr) >= 0 ? o.arr : defaultArr(kind, o.w, o.h);
    var out = solve(wanted);
    if (!out.ok && o.players > 1) {
      ARRS.forEach(function (a) {
        if (a === wanted) return;
        var other = solve(a);
        if (other.ok && (!out.ok || other.cell > out.cell)) out = other;
      });
    }
    out.wanted = wanted;
    out.fallback = out.arr !== wanted;
    return out;
  }

  // 'ok', 'rotate' (only the other way round) or 'none'. long = the screen's long side, if known: a
  // browser's own bars take height when upright, so turned sideways there is often more width than o.h.
  function fitState(o) {
    if (solveLayout(o).ok) return 'ok';
    var turned = o.h >= o.w ? { w: Math.max(o.h, o.long || 0), h: o.w } : { w: o.h, h: o.w };
    if (o.kind === 'touch' && solveLayout(Object.assign({}, o, turned)).ok) return 'rotate';
    return 'none';
  }

  var RowdyLayout = { solveLayout: solveLayout, fitState: fitState, defaultArr: defaultArr, cleanPad: cleanPad, toEdge: toEdge,
    COLS: COLS, ROWS: ROWS, FRAME: FRAME, SLOTS: SLOTS, clamp: clamp, rect: rect, seats: seats };
  if (typeof globalThis !== 'undefined') globalThis.RowdyLayout = RowdyLayout;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyLayout;
})();
