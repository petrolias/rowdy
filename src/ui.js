/* Rowdy screens: setup, the stage, the loop. One object owns which screen is up and whether it is paused. */
(function () {
  'use strict';

  /* ================= layout solver (pure: numbers in, rectangles out) ================= */

  var FRAME = 3;                 // ink outline around a window
  var MIN_CELL = 10;
  var Rules = typeof window !== 'undefined' ? window.RowdyEngine : require('./engine.js'); // the layout test runs in node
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
  function keysParts(mw, cell, hintsH, headH, awnH, sillH) {
    var bw = COLS * cell + 2 * FRAME, bh = ROWS * cell + 2 * FRAME;
    var bx = Math.floor((mw - bw) / 2);
    var nw = Math.min(72, Math.floor(mw * 0.3)), top = headH + awnH;
    var parts = {
      head: rect(0, 0, mw - nw - 4, headH),
      next: rect(mw - nw, 2, nw, headH - 6),
      awning: rect(bx, headH, Math.min(mw, bw), awnH),
      win: rect(bx, top, bw, bh),
      sill: rect(Math.max(0, bx - 4), top + bh, Math.min(mw, bw + 8), sillH)
    };
    if (hintsH) parts.hints = rect(0, top + bh + sillH, mw, hintsH);
    return parts;
  }

  function solveKeys(w, h, n, arr, safe) {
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
    function fit(headH, awnH, sillH) {
      var best = null, variants = [96, 52, 0];
      for (var i = 0; i < variants.length; i++) {
        var hints = variants[i];
        if (hints === 96 && mwMax < 132) continue;
        if (hints === 52 && mwMax < 216) continue;
        var byH = Math.floor((rowH - headH - awnH - sillH - 2 * FRAME - hints) / ROWS);
        var cand = { cell: Math.min(byH, byW, 36), hints: hints, headH: headH, awnH: awnH, sillH: sillH };
        if (cand.cell >= 13) return cand;
        if (!best || cand.cell > best.cell) best = cand;
      }
      return best;
    }
    var f = fit(48, 30, 12);
    if (f.cell < MIN_CELL) f = fit(48, 22, 8);
    if (f.cell < MIN_CELL) f = fit(36, 18, 6);

    var cell = Math.max(1, f.cell);
    var mw = Math.min(mwMax, Math.max(cell * COLS + 12, 260));
    var mh = f.headH + f.awnH + ROWS * cell + 2 * FRAME + f.sillH + f.hints;
    var totalH = rows * mh + gap * (rows - 1);
    var y0 = top + Math.max(0, Math.floor((availH - totalH) / 2));
    var modules = where.map(function (s, p) {
      var rowW = s.rowCount * mw + (s.rowCount - 1) * gap;
      var m = rect(padL + Math.floor((availW - rowW) / 2) + s.col * (mw + gap), y0 + s.row * (mh + gap), mw, mh);
      m.p = p; m.flip = s.flip; m.arr = 'keys'; m.cell = cell;
      m.parts = keysParts(mw, cell, f.hints, f.headH, f.awnH, f.sillH);
      return m;
    });
    return { ok: f.cell >= MIN_CELL, kind: 'keys', arr: arr, cell: cell, w: w, h: h, bar: bar, barVertical: false, modules: modules };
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
    return out;
  }
  // the buttons of some slots, without the item button when there are no goodies
  function inSlots(pad, slots, item) {
    return slots.map(function (k) { return pad[k]; }).filter(function (b) { return item || b !== 'item'; });
  }

  // the inside of one touch module, in its own upright coordinates
  function flankParts(w, h, tablet, item, pad) {
    var colMin = tablet && w >= 420 ? 124 : 94;
    if (tablet && w < 420) colMin = 98;
    var cell = Math.min(Math.floor((h - 44) / ROWS), Math.floor((w - 2 * colMin - 8) / COLS), 40);
    if (cell < 1 || h < (item ? 242 : 184)) return { cell: 0 };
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
    var near = inSlots(pad, ['near'], item)[0];
    var padH = Math.round(clamp(h * 0.3, 72, 140)), nearH = near ? Math.round(clamp(h * 0.18, 44, 84)) : 0, nearGap = near ? 14 : 0;
    var parts = {
      head: rect(ax, 0, col, Math.min(176, h - padH - nearH - nearGap - 8)),
      pad: rect(ax, h - padH, col, padH),
      awning: rect(bx, by, bw, 28),
      win: rect(bx, by + 28, bw, bh),
      sill: rect(bx, by + 28 + bh, bw, 10)
    };
    if (near) parts[near] = rect(ax, h - padH - nearGap - nearH, col, nearH);
    // the other side: 44 each at least, and the one under the thumb gets most of what is left
    var rest = [['inL', 'inR'], ['mid'], ['top']].map(function (s) { return inSlots(pad, s, item); })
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
    var count = item ? 8 : 7;
    var rowW = Math.min(w, 640), gap = w < 390 ? 4 : 6;
    var unit = (rowW - (count - 1) * gap) / count, padUnits = 3;
    // narrower: the arrows give up one unit, so the blocks do not have to shrink
    if (unit < 40) { padUnits = 2; count--; unit = (rowW - (count - 1) * gap) / count; }
    // narrower still: two rows, arrows and the pair below, the other three above
    var two = unit < 40;
    if (two) {
      if (w < (item ? 260 : 236)) return { cell: 0 };
      unit = (rowW - 3 * gap) / 4;
    }
    var rowH = two ? (tablet ? 64 : 56) : (tablet ? 90 : 72);
    var keysH = two ? 2 * rowH + 8 : rowH;
    var cell = Math.min(Math.floor((h - 44 - 44 - keysH - 8) / ROWS), Math.floor((w - 8) / COLS), 40);
    if (cell < 1) return { cell: 0 };
    var bw = COLS * cell + 2 * FRAME, bh = ROWS * cell + 2 * FRAME;
    var bx = Math.floor((w - bw) / 2);
    var stack = 44 + 28 + bh + 10;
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
    var pair = inSlots(pad, ['inL', 'inR'], item), flip = pad.side === 'right';
    function row(names, y) {
      var at = 0;
      names.forEach(function (name) {
        var span = name === 'pad' ? padUnits : name === 'wide' ? 2 : 1;
        var key = name === 'wide' ? pad.near : name;
        // the item button is shorter than its neighbours, so a thumb resting next to it does not catch it
        if (item || key !== 'item') {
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
      var line = ['pad'].concat(inSlots(pad, ['near', 'top', 'mid'], item));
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
    var key = Math.min(90, Math.max(48, Math.floor((h - headH - 40 - 30) / 3))), gap = 8;
    key = Math.min(key, Math.floor((h - by - tallyH - 6 - 2 * gap) / 3));
    if (key < 44) { gap = 4; key = Math.min(44, Math.floor((h - by - tallyH - 4 - 2 * gap) / 3)); }
    var g4 = 8, k4 = Math.min(90, Math.floor((h - by - 3 * g4) / 4));
    if (k4 < 44) { g4 = 4; k4 = Math.min(44, Math.floor((h - by - 3 * g4) / 4)); }
    if (key < 40 || k4 < 40) return { cell: 0 };
    var withNext = Math.floor((h - by - 28 - 3 * g4) / 4);    // and the next piece above them, if that costs little
    if (withNext >= 52) k4 = Math.min(k4, withNext);
    var apart = Math.max(0, Math.min(14, h - by - tallyH - 4 - 3 * key - 2 * gap));    // extra air under the top button
    var ys = [h - key, h - 2 * key - gap, h - 3 * key - 2 * gap - apart];
    var apart4 = Math.max(0, Math.min(14, h - by - 4 * k4 - 3 * g4));
    var ys4 = [0, 1, 2, 3].map(function (i) { return h - (i + 1) * k4 - i * g4 - (i === 3 ? apart4 : 0); });
    var ax = pad.side === 'left' ? lx : rx, ox = pad.side === 'left' ? rx : lx;
    var parts = {
      head: rect(0, by - headH, w, headH),
      tally: rect(ax, by, col, Math.min(64, ys[2] - by - 2)),
      awning: rect(bx, by, bw, awnH),
      win: rect(bx, by + awnH, bw, bh),
      sill: rect(bx, by + awnH + bh, bw, sillH)
    };
    // too narrow for two arrows next to each other: they stand one above the other
    ['right', 'left'].concat(inSlots(pad, ['near'], item)).forEach(function (name, i) { parts[name] = rect(ax, ys[i], col, key); });
    inSlots(pad, ['inR', 'inL', 'mid', 'top'], item).forEach(function (name, i) { parts[name] = rect(ox, ys4[i], col, k4); });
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
      return kind === 'touch' ? arrangeTouch(o.w, o.h, o.players, arr, safe, item, o.pads) : solveKeys(o.w, o.h, o.players, arr, safe);
    }
    var wanted = ARRS.indexOf(o.arr) >= 0 ? o.arr : defaultArr(kind, o.w, o.h);
    var out = solve(wanted);
    if (!out.ok) {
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

  var RowdyUI = { solveLayout: solveLayout, fitState: fitState, defaultArr: defaultArr, cleanPad: cleanPad };
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyUI;
  if (typeof document === 'undefined') return;
  window.RowdyUI = RowdyUI;

  /* ================= the page ================= */

  var Engine = window.RowdyEngine, Art = window.RowdyArt, Sound = window.RowdySound, Input = window.RowdyInput;
  var Cast = typeof window.RowdyCast === 'object' ? window.RowdyCast : null;
  var Scenes = typeof window.RowdyScenes === 'object' ? window.RowdyScenes : null;
  var ACT = Input.ACTION;
  var TESTING = window.__ROWDY_TEST__ === true;
  var errors = [];
  window.addEventListener('error', function (e) { errors.push(String(e.message)); });
  window.addEventListener('unhandledrejection', function (e) { errors.push(String(e.reason)); });

  // bare usage counts on the hosted build (build.mjs adds window.va there and nowhere else)
  function count(path) {
    try {
      if (!TESTING && window.va) window.va('pageview', { path: path, route: path });
    } catch (e) { /* counting is never worth an error */ }
  }

  var STORE = 'rowdy.v1';
  var STEP = 1000 / 60;
  var COUNT = [['3', 700], ['2', 700], ['1', 700], ['Shove!', 500]];
  var FLIGHT_MS = 450;
  var MODES = [
    { id: 'junk', name: 'Junk', rule: 'Rows you clear land next door as boxes.' },
    { id: 'pranks', name: 'Pranks', rule: 'One row speeds them up, two bring fog, three swap left and right, four send clunkers.' },
    { id: 'thief', name: 'Time thief', rule: 'Every row steals seconds from the richest clock. Run out and you’re out.' },
    { id: 'potato', name: 'Hot potato', rule: 'Clear a row to throw the potato next door before it blows.' }
  ];
  var GOODS = ['', 'cherry', 'tnt', 'umbrella', 'boomerang', 'heart'];
  var GOOD_NAMES = { cherry: 'Cherry', tnt: 'Dynamite', umbrella: 'Umbrella', boomerang: 'Boomerang', heart: 'Heart' };
  var BEST = 'rowdy.best';
  var PLACES = Scenes ? Scenes.LIST : [];
  var CAST_IDS = Cast ? Cast.LIST.map(function (c) { return c.id; }) : ['moon', 'bolt', 'clover', 'fish'];
  var ARR_NAMES = { row: 'side by side', facing: 'face to face', grid: 'in two rows' };
  var COUNT_WORDS = { 2: 'Two', 3: 'Three', 4: 'Four' };
  var CHERRIES = Engine.CHERRIES_PER_LIFE || 5;
  var PRANKS = { rush: 'Rush', fog: 'Fog', flip: 'Flipped', clunkers: 'Clunkers' };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) words(e, text);
    if (parent) parent.appendChild(e);
    return e;
  }
  function button(cls, parent, text) {
    var b = el('button', cls, parent, text);
    b.type = 'button';
    return b;
  }
  // svg strings from our own art file only
  function svg(parent, markup) {
    var s = el('span', 'svg', parent);
    s.innerHTML = markup;
    return s;
  }
  // every word on the page goes through here: the code speaks English, Lang turns it into the player's language
  var Lang = window.RowdyLang || { tr: function (t) { return t; }, current: function () { return 'en'; }, list: function () { return []; }, set: function () {}, guess: function () { return 'en'; } };
  function words(node, text) {
    node.textContent = Lang.tr(String(text));
    if (node.firstChild) node.firstChild.english = String(text);
  }
  function setText(node, text) { if (node.textContent !== Lang.tr(text)) words(node, text); }
  function ariaLabel(node, text) { node.englishLabel = text; node.setAttribute('aria-label', Lang.tr(text)); }
  function hoverText(node, text) { node.englishTitle = text; node.title = Lang.tr(text); }

  // remembers the English of what shell.html says, once, and says everything again in the chosen language
  function relang() {
    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), n;
    while ((n = walk.nextNode())) {
      if (n.nodeType === 3) {
        if (n.parentNode.nodeName === 'SCRIPT' || n.parentNode.nodeName === 'STYLE') continue;
        if (n.english === undefined && n.nodeValue.trim()) n.english = n.nodeValue;
        if (n.english !== undefined) n.nodeValue = Lang.tr(n.english);
      } else {
        if (n.englishLabel === undefined && n.hasAttribute('aria-label')) n.englishLabel = n.getAttribute('aria-label');
        if (n.englishLabel !== undefined) n.setAttribute('aria-label', Lang.tr(n.englishLabel));
        if (n.englishTitle !== undefined) hoverText(n, Lang.tr(n.englishTitle));
      }
    }
    document.documentElement.lang = Lang.current();
  }
  function setClass(node, name, on) { if (node.classList.contains(name) !== on) node.classList.toggle(name, on); }
  function show(node, on) { if (node.hidden === on) node.hidden = !on; }
  function place(node, r) {
    var s = node.style;
    s.left = r.x + 'px'; s.top = r.y + 'px'; s.width = r.w + 'px'; s.height = r.h + 'px';
  }
  function copy(v) { return v === undefined ? v : JSON.parse(JSON.stringify(v)); }
  function castOf() { return (session ? session.settings : settings).cast; }
  function who(p) { return Cast ? Cast.get(castOf()[p]).name : Art.PLAYERS[p].name; }
  function points(n) { return Math.floor(n || 0).toLocaleString('en-US'); }
  // icons that an older drawing file does not have yet come out empty, never as an error
  function icon(name, size) {
    try { return Art.icon(name, size) || ''; } catch (e) { return ''; }
  }
  function ordinal(n) { return n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'); }

  /* ---------- settings ---------- */

  var settings = {
    v: 2, players: 2, solo: false, cpu: 'normal', kind: 'keys', mode: 'junk', blocks: 'all', rounds: 3, easy: [false, false, false, false], arr: null, muted: false,
    theme: 'city', ghost: true, nexts: 2, skits: true, padMaps: null, padSeats: null, lang: null, goodies: true, lives: 1, cast: CAST_IDS.slice(0, 4), keys: null, pads: null
  };
  var chosen = { kind: false, rounds: false };

  function validTheme(id) { return id === 'tour' || id === 'city' || PLACES.some(function (s) { return s.id === id; }); }
  function validCast(list) {
    return Array.isArray(list) && list.length === 4 && list.every(function (id, i) {
      return CAST_IDS.indexOf(id) >= 0 && list.indexOf(id) === i;
    });
  }

  function takeSettings(data) {
    if (!data || typeof data !== 'object') return;
    if ([2, 3, 4].indexOf(data.players) >= 0) settings.players = data.players;
    if (window.RowdyBot.LEVELS.indexOf(data.cpu) >= 0) settings.cpu = data.cpu;
    if (typeof data.solo === 'boolean') settings.solo = data.solo && settings.players === 2;
    if (data.kind === 'keys' || data.kind === 'touch') { settings.kind = data.kind; chosen.kind = true; }
    if (Engine.MODES.indexOf(data.mode) >= 0) settings.mode = data.mode;
    if (data.blocks === 'plain' || data.blocks === 'all') settings.blocks = data.blocks;
    if ([1, 2, 3, 5].indexOf(data.rounds) >= 0) { settings.rounds = data.rounds; chosen.rounds = true; }
    if (Array.isArray(data.easy)) settings.easy = [0, 1, 2, 3].map(function (i) { return data.easy[i] === true; });
    if (data.arr === null || data.arr === 'row' || data.arr === 'facing' || data.arr === 'grid') settings.arr = data.arr;
    // version 1 called the two arrangements "seating"
    else if (data.seating === 'face') settings.arr = 'facing';
    else if (data.seating === 'side') settings.arr = 'row';
    if (typeof data.muted === 'boolean') settings.muted = data.muted;
    if (validTheme(data.theme)) settings.theme = data.theme;
    if (typeof data.ghost === 'boolean') settings.ghost = data.ghost;
    if (typeof data.lang === 'string') settings.lang = data.lang;
    if (typeof data.skits === 'boolean') settings.skits = data.skits;
    if (data.padMaps) settings.padMaps = Input.cleanPadMaps(data.padMaps);
    if (data.padSeats) settings.padSeats = Input.cleanPadSeats(data.padSeats);
    if ([0, 1, 2].indexOf(data.nexts) >= 0) settings.nexts = data.nexts;
    if (typeof data.goodies === 'boolean') settings.goodies = data.goodies;
    if ([0, 1, 2, 3].indexOf(data.lives) >= 0) settings.lives = data.lives;
    if (validCast(data.cast)) settings.cast = data.cast.slice();
    if (data.keys && typeof data.keys === 'object') settings.keys = Input.cleanSets(data.keys);
    if (Array.isArray(data.pads)) settings.pads = [0, 1, 2, 3].map(function (i) { return cleanPad(data.pads[i]); });
  }

  function loadSettings() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE));
      if (data) {
        var keep = { kind: data.kindChosen !== false, rounds: data.roundsChosen !== false };
        takeSettings(data);
        chosen.kind = chosen.kind && keep.kind;
        chosen.rounds = chosen.rounds && keep.rounds;
      }
    } catch (e) { /* storage is not available here */ }
  }

  function saveSettings() {
    try {
      window.localStorage.setItem(STORE, JSON.stringify(Object.assign({ kindChosen: chosen.kind, roundsChosen: chosen.rounds }, settings)));
    } catch (e) { /* storage is not available here */ }
  }

  function readBest(mode) {
    try {
      var n = JSON.parse(window.localStorage.getItem(BEST))[mode];
      return typeof n === 'number' && n > 0 ? Math.floor(n) : 0;
    } catch (e) { return 0; }
  }
  function writeBest(mode, n) {
    try {
      var all = null;
      try { all = JSON.parse(window.localStorage.getItem(BEST)); } catch (e) { /* start again */ }
      if (!all || typeof all !== 'object') all = {};
      all[mode] = n;
      window.localStorage.setItem(BEST, JSON.stringify(all));
    } catch (e2) { /* storage is not available here */ }
  }

  /* ---------- the place and the people ---------- */

  var shownPlace = null, shownCast = '';
  var TOKENS = [['--wall', 'wall'], ['--wall-deep', 'wallLine'], ['--wall-ink', 'wallInk'], ['--ink', 'ink'], ['--day', 'boardA'],
    ['--day-b', 'boardB'], ['--shutter', 'shutterA'], ['--shutter-b', 'shutterB'], ['--card', 'junk'], ['--button', 'button'],
    ['--button-ink', 'buttonInk'], ['--chosen', 'chosen'], ['--chosen-ink', 'chosenInk']];

  function currentPlace() {
    if (session) return session.place;
    return settings.theme === 'tour' ? (PLACES[0] ? PLACES[0].id : 'city') : settings.theme;
  }

  // colours, drawing and people; true when anything changed
  function applyLook() {
    var id = currentPlace(), cast = castOf(), key = cast.join(',');
    if (id === shownPlace && key === shownCast) return false;
    shownPlace = id; shownCast = key;
    var root = document.documentElement.style;
    if (Scenes) {
      var t = Scenes.tokens(id);
      TOKENS.forEach(function (pair) { if (t[pair[1]]) root.setProperty(pair[0], t[pair[1]]); });
      root.setProperty('--title-shadow', t.dark ? t.ink : t.button);
      root.setProperty('--brick', 'url("data:image/svg+xml,' + encodeURIComponent(
        "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='64'><path d='M8 16h30M70 16h18M40 48h24M96 48h20' stroke='" +
        t.wallLine + "' stroke-width='4' stroke-linecap='round'/></svg>") + '")');
    }
    if (typeof Art.setTheme === 'function') Art.setTheme(id);
    if (typeof Art.setCast === 'function') Art.setCast(cast.slice());
    if (Cast) cast.forEach(function (c, p) {
      var who_ = Cast.get(c);
      root.setProperty('--c' + p, who_.color);
      root.setProperty('--on' + p, who_.ink);
    });
    return true;
  }

  /* ---------- state ---------- */

  var ui = {
    screen: 'setup',
    paused: false,
    pauseReason: null,         // 'user' | 'focus' | 'hidden' | 'moved' | 'small'
    confirm: null,             // 'restart' | 'quit'
    clock: 0,                  // game-screen milliseconds, stops while paused
    wall: 0,                   // milliseconds that never stop (match-end guard)
    acc: 0,
    phaseT: 0,
    countStep: 0,
    matchEndAt: 0,
    manual: false
  };
  var session = null;          // everything that belongs to one open stage
  var layout = null;
  var fx = null;

  /* ================= setup screen ================= */

  var setupKey = {};

  function changed(name, key) {
    if (setupKey[name] === key) return false;
    setupKey[name] = key;
    return true;
  }

  var BLOCK_NOTES = { plain: 'Six simple shapes.', all: 'The simple shapes plus a bath and a broom.' };
  // with the plain shapes only, pranks are won a little differently
  function ruleOf(mode, blocks) {
    return mode.id === 'pranks' && blocks === 'plain' ? 'One row speeds them up, two bring fog, three or more swap left and right.' : mode.rule;
  }

  function buildSetup() {
    var modes = $('modes');
    MODES.forEach(function (m) {
      var label = el('label', 'mode', modes);
      var input = el('input', '', label);
      input.type = 'radio'; input.name = 'mode'; input.value = m.id;
      var card = el('span', 'mode-card', label);
      el('span', 'pic', card);
      var text = el('span', 'mode-text', card);
      el('b', '', text, m.name);
      el('small', '', text, m.rule);
    });
    var places = $('places');
    show($('placeSet'), PLACES.length > 0);
    PLACES.concat(PLACES.length ? [{ id: 'tour', name: 'Tour' }] : []).forEach(function (s) {
      var label = el('label', 'place', places);
      var input = el('input', '', label);
      input.type = 'radio'; input.name = 'theme'; input.value = s.id;
      var card = el('span', 'place-card', label);
      var pic = el('span', 'pic', card);
      if (s.id === 'tour') {
        pic.classList.add('tour');
        PLACES.slice(1, 5).forEach(function (o) { svg(pic, Scenes.picture(o.id)); });
        hoverText(label, 'A new place every round');
      } else svg(pic, Scenes.picture(s.id));
      el('b', '', card, s.name);
    });
    var icons = document.querySelectorAll('[data-icon]');
    for (var i = 0; i < icons.length; i++) icons[i].innerHTML = icon(icons[i].getAttribute('data-icon'), 22);

    $('options').addEventListener('change', onOption);
    // a plain button: a sandboxed frame may refuse to submit forms
    $('options').addEventListener('submit', function (e) { e.preventDefault(); });
    $('play').addEventListener('click', function () {
      Sound.unlock();
      if (ui.screen === 'setup') startStage();
    });
    $('openKeys').addEventListener('click', function () { openKeysSheet(this); });
    $('openControllers').addEventListener('click', function () { openControllers(this); });
    $('openPads').addEventListener('click', function () { openPadsSheet(this); });
    $('facade').addEventListener('click', wake);
    $('setupLang').addEventListener('click', function () { openLanguages(this); });
    svg($('setupLang'), icon('globe', 22));
    el('b', 'tongue', $('setupLang'));
    $('setupSound').addEventListener('click', toggleSound);
    var full = $('setupFull');
    if (document.fullscreenEnabled) {
      full.hidden = false;
      full.addEventListener('click', toggleFull);
      document.addEventListener('fullscreenchange', renderTools);
    }
  }

  function onOption(e) {
    var t = e.target;
    if (t.name === 'players') {
      settings.solo = t.value === '1'; // one person plays against the computer in the second window
      settings.players = Math.max(2, Number(t.value));
      if (!chosen.rounds) settings.rounds = settings.players === 2 ? 3 : 2;
    } else if (t.name === 'kind') { settings.kind = t.value; chosen.kind = true; }
    else if (t.name === 'mode') settings.mode = t.value;
    else if (t.name === 'blocks') settings.blocks = t.value;
    else if (t.name === 'rounds') { settings.rounds = Number(t.value); chosen.rounds = true; }
    else if (t.name === 'arr') settings.arr = t.value;
    else if (t.name === 'theme') settings.theme = t.value;
    else if (t.name === 'ghost') settings.ghost = t.value === 'on';
    else if (t.name === 'skits') settings.skits = t.value === 'on';
    else if (t.name === 'lefty') {
      settings.pads = [0, 1, 2, 3].map(function (i) { return cleanPad(settings.pads && settings.pads[i]); });
      settings.pads[Number(t.value)].side = t.checked ? 'right' : 'left';
    } else if (t.name === 'nexts') settings.nexts = Number(t.value);
    else if (t.name === 'goodies') settings.goodies = t.value === 'on';
    else if (t.name === 'lives') settings.lives = Number(t.value);
    else if (t.name === 'cpu') settings.cpu = t.value;
    else if (t.name === 'easy') settings.easy[Number(t.value)] = t.checked;
    saveSettings();
    renderSetup();
  }

  function renderSeats() {
    var box = $('seats');
    box.textContent = '';
    box.style.setProperty('--n', settings.players);
    box.classList.add('live');
    for (var p = 0; p < settings.players; p++) {
      var seat = el('div', 'seat p' + p, box);
      var card = button('who-card', seat);
      card.setAttribute('data-seat', p);
      ariaLabel(card, 'Player ' + (p + 1) + ': ' + who(p) + '. Change character');
      card.style.setProperty('--i', p * 2);
      var face = el('span', 'face', card);
      if (Cast) face.innerHTML = Cast.portrait(settings.cast[p], 'idle');
      else svg(face, Art.symbol(p, 40));
      var name = el('span', 'who-name', card);
      svg(name, Art.symbol(p, 14));
      el('b', '', name, who(p));
      if (settings.solo && p === 1) el('small', 'cpu-tag', seat, 'Computer');
      // a little hop first, then the others come out
      card.addEventListener('click', function () {
        var it = this, seat = Number(it.getAttribute('data-seat')), face = it.querySelector('.face');
        if (!Cast || calm()) { openPicker(seat, it); return; }
        if (face.classList.contains('peek')) return;
        face.innerHTML = Cast.portrait(settings.cast[seat], 'happy');
        face.classList.add('peek');
        setTimeout(function () {
          face.classList.remove('peek');
          if (!it.isConnected || sheet || session) return;
          face.innerHTML = Cast.portrait(settings.cast[seat], 'idle');
          openPicker(seat, it);
        }, 380);
      });
      if (!(settings.solo && p === 1)) { // the computer has its own four levels
        var label = el('label', 'easy', seat);
        var input = el('input', '', label);
        input.type = 'checkbox'; input.name = 'easy'; input.value = String(p);
        input.checked = settings.easy[p];
        ariaLabel(input, 'Easy for ' + who(p));
        el('span', '', label, 'Easy');
      }
      // a right-handed player turns with the right thumb: arrows on the left. Left-handed is the mirror of that
      if (settings.kind === 'touch' && !(settings.solo && p === 1)) {
        var hand = el('label', 'easy lefty', seat);
        var box2 = el('input', '', hand);
        box2.type = 'checkbox'; box2.name = 'lefty'; box2.value = String(p);
        box2.checked = cleanPad(settings.pads && settings.pads[p]).side === 'right';
        ariaLabel(box2, who(p) + ' is left-handed');
        el('span', '', hand, 'Left-handed');
      }
    }
  }

  function screenSize() { return { w: window.innerWidth, h: window.innerHeight }; }
  function longSide() { var sc = window.screen || {}; return Math.max(sc.width || 0, sc.height || 0); }

  function renderSetup() {
    applyLook();
    var form = $('options'), size = screenSize();
    function check(name, value) {
      var list = form.querySelectorAll('input[name="' + name + '"]');
      for (var i = 0; i < list.length; i++) list[i].checked = list[i].value === String(value);
    }
    var want = { w: size.w, h: size.h, players: settings.players, kind: settings.kind, arr: settings.arr, safe: safeArea(), item: settings.goodies, long: longSide() };
    var solved = solveLayout(want);
    check('players', settings.solo ? 1 : settings.players);
    check('cpu', settings.cpu);
    show($('cpuSet'), settings.solo);
    setText($('seatNote'), 'Tap a character to change it. Easy means slower blocks and gentler attacks.');
    check('kind', settings.kind);
    check('mode', settings.mode);
    check('blocks', settings.blocks);
    setText($('blocksNote'), BLOCK_NOTES[settings.blocks]);
    MODES.forEach(function (m, i) { setText(form.querySelectorAll('.mode small')[i], ruleOf(m, settings.blocks)); });
    check('theme', settings.theme);
    check('rounds', settings.rounds);
    check('arr', solved.wanted);
    check('ghost', settings.ghost ? 'on' : 'off');
    check('skits', settings.skits ? 'on' : 'off');
    renderPadNote();
    check('nexts', settings.nexts);
    check('goodies', settings.goodies ? 'on' : 'off');
    check('lives', settings.lives);

    var crowd = '', count = COUNT_WORDS[settings.players], state = fitState(want);
    if (state === 'rotate') crowd = count + ' boards fit when the screen is turned ' + (size.h >= size.w ? 'sideways' : 'upright') + '. Press Play, then turn it.';
    else if (state === 'none') crowd = count + ' boards need a bigger screen. Use a tablet or a computer.';
    setText($('crowdNote'), crowd);
    show($('crowdNote'), !!crowd);

    var arrNote = solved.ok && solved.fallback ?
      'No room for boards ' + ARR_NAMES[solved.wanted] + ' here: they will be ' + ARR_NAMES[solved.arr] + '.' : '';
    setText($('arrNote'), arrNote);
    show($('arrNote'), !!arrNote);

    var note = settings.kind === 'keys' && settings.players >= 3 ?
      'Some keyboards miss keys when many are pressed at once. If yours does, plug in a second one.' : '';
    setText($('kindNote'), note);
    show($('openPads'), settings.kind === 'touch');
    show($('kindNote'), !!note);

    var look = shownPlace + '|' + shownCast;
    if (changed('seats', look + '|' + settings.players + '|' + settings.solo + '|' + settings.easy.join(',') + '|' + settings.kind + '|' + JSON.stringify(settings.pads))) renderSeats();
    if (changed('facade', look + '|' + settings.players)) {
      $('facade').innerHTML = Art.facade(settings.players);
    }
    if (changed('modes', look)) {
      var pics = $('modes').querySelectorAll('.pic');
      MODES.forEach(function (m, i) { pics[i].innerHTML = Art.modePicture(m.id); });
    }
    renderTools();
  }

  /* ================= the sheet: character picker and keys ================= */

  var sheet = null;          // {type, opener, seat, count, wait:{set, action}|null, note, swallow}

  function openSheet(data) {
    sheet = data;
    show($('sheet'), true);
    $('setup').inert = true;
    $('stage').inert = true;
  }

  function closeSheet() {
    if (!sheet) return;
    var was = sheet;
    sheet = null;
    show($('sheet'), false);
    $('sheetCard').textContent = '';
    $('setup').inert = false;
    $('stage').inert = false;
    if (session) {
      rebind();
      if (was.type === 'pads') relayout();
      var again = $('panel').querySelector('[data-act=' + was.type + ']');
      if (again) again.focus();
    } else {
      renderSetup();
      var back = was.type === 'picker' ? $('seats').querySelector('[data-seat="' + was.seat + '"]') : was.opener;
      if (back) back.focus();
    }
  }

  function calm() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  // small copies of the character's sign that fly out from behind it
  function burst(id) {
    var c = Cast.get(id), s = '<svg class="burst" viewBox="0 0 120 120" aria-hidden="true">';
    for (var k = 0; k < 8; k++) {
      s += '<g style="--a:' + (k * 45 + 12) + 'deg"><path transform="translate(49.200 49.200) scale(.9)" d="' + Cast.symbol(id).d + '" fill="' + (k % 2 ? c.light : c.color) +
        '" fill-rule="evenodd" stroke="#0E3B32" stroke-width="2.4" stroke-linejoin="round"/></g>';
    }
    return s + '</svg>';
  }

  // the chosen neighbour does its own move, then `done` runs
  function perform(face, id, done) {
    if (calm()) { done(); return; }
    face.innerHTML = burst(id) + Cast.portrait(id, 'happy');
    face.classList.remove('peek');
    face.classList.add('perform');
    face.setAttribute('data-move', id);
    setTimeout(done, 1250);
  }

  // somebody in the street on the first page was tapped
  function wake(e) {
    var who = e.target.closest ? e.target.closest('.lodger') : null;
    if (!who || who.classList.contains('perform')) return;
    Sound.unlock(); Sound.play('ready');
    if (calm()) return;
    who.classList.add('perform');
    setTimeout(function () { who.classList.remove('perform'); }, 1250);
  }

  // back on the first page it drops into its window
  function land(seat) {
    var face = $('seats').querySelector('.p' + seat + ' .face');
    if (!face || calm()) return;
    face.classList.add('land');
    setTimeout(function () { face.classList.remove('land'); }, 700);
  }

  function openPicker(seat, opener) {
    if (!Cast) return;
    openSheet({ type: 'picker', seat: seat, opener: opener });
    var card = $('sheetCard');
    card.textContent = '';
    card.className = 'card picker p' + seat;
    el('h2', '', card, 'Player ' + (seat + 1) + ', who are you?').id = 'sheetTitle';
    var grid = el('div', 'faces live', card), chosen = null;
    var focus = null;
    Cast.LIST.forEach(function (c, i) {
      var b = button('face-pick', grid);
      b.setAttribute('data-id', c.id);
      var pic = el('span', 'face', b);
      pic.innerHTML = Cast.portrait(c.id, c.id === settings.cast[seat] ? 'happy' : 'idle');
      b.style.setProperty('--i', i);
      // it perks up when you point at it
      b.addEventListener('pointerenter', function (e) {
        if (chosen || e.pointerType !== 'mouse') return;
        pic.innerHTML = Cast.portrait(c.id, 'happy');
        pic.classList.add('peek');
      });
      b.addEventListener('pointerleave', function () {
        if (chosen || !pic.classList.contains('peek')) return;
        pic.classList.remove('peek');
        pic.innerHTML = Cast.portrait(c.id, c.id === settings.cast[seat] ? 'happy' : 'idle');
      });
      el('b', '', b, c.name);
      var other = settings.cast.indexOf(c.id);
      if (other === seat) { b.classList.add('mine'); b.setAttribute('aria-pressed', 'true'); focus = b; }
      else if (other >= 0 && other < settings.players) el('small', '', b, 'Player ' + (other + 1));
      b.addEventListener('click', function () {
        if (chosen) { chosen(); return; }               // a second tap does not wait for the show
        var mine = settings.cast[seat], at = settings.cast.indexOf(c.id);
        if (at >= 0) settings.cast[at] = mine;          // somebody has it: swap
        settings.cast[seat] = c.id;
        saveSettings();
        Sound.unlock(); Sound.play('ready');
        var here = sheet;
        chosen = function () {
          if (sheet !== here) return;
          closeSheet();
          land(seat);
        };
        grid.classList.add('chosen');
        b.classList.add('star', 'mine');
        if (focus && focus !== b) focus.classList.remove('mine');
        perform(pic, c.id, chosen);
      });
    });
    var done = button('btn wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    (focus || done).focus();
  }

  var KEY_WORDS = {
    Space: 'Space', Enter: 'Enter', NumpadEnter: 'Num Enter', Slash: '/', Backslash: '\\', Period: '.', Comma: ',', Semicolon: ';',
    Quote: '\'', BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Backquote: '`', Backspace: 'Bksp', ShiftLeft: 'L Shift',
    ShiftRight: 'R Shift', ArrowLeft: 'Left arrow', ArrowRight: 'Right arrow', ArrowUp: 'Up arrow', ArrowDown: 'Down arrow'
  };
  var ACTION_WORDS = { LEFT: 'Left', RIGHT: 'Right', SOFT: 'Down', SLAM: 'Slam', TURNL: 'Turn left', TURN: 'Turn right', USE: 'Use item' };
  var ACTION_ORDER = ['TURNL', 'TURN', 'SLAM', 'USE', 'LEFT', 'SOFT', 'RIGHT'];

  function keySets() { return settings.keys || Input.copySets(); }

  function openKeysSheet(opener) {
    openSheet({ type: 'keys', opener: opener, count: session ? session.settings.players : settings.players, wait: null, note: '' });
    renderKeys('TURN');
  }

  function renderKeys(focusAt) {
    var card = $('sheetCard'), sets = keySets(), top = card.scrollTop;
    card.textContent = '';
    card.className = 'card keys';
    el('h2', '', card, 'Keys').id = 'sheetTitle';
    var note = el('p', 'keys-note', card, sheet.note || 'Click an action, then press the key you want for it.');
    note.setAttribute('role', 'status');
    var blocks = el('div', 'blocks', card);
    var focus = null;
    Input.setNames(sheet.count).forEach(function (set, p) {
      var block = el('div', 'block p' + p, blocks);
      var h = el('h3', '', block);
      svg(h, Art.symbol(p, 18)).classList.add('badge');
      el('span', '', h, who(p));
      var grid = el('div', 'keygrid', block);
      ACTION_ORDER.forEach(function (action) {
        var waiting = sheet.wait && sheet.wait.set === set && sheet.wait.action === action;
        var b = button('bind' + (waiting ? ' waiting' : ''), grid);
        b.setAttribute('data-set', set);
        b.setAttribute('data-bind', action);
        el('small', '', b, ACTION_WORDS[action]);
        el('b', '', b, waiting ? 'Press a key' : keyLabel(sets[set][action]));
        b.addEventListener('click', function () {
          sheet.wait = { set: set, action: action };
          sheet.note = 'Press the new key for ' + who(p) + ': ' + ACTION_WORDS[action] + '. Escape cancels.';
          renderKeys();
        });
        if (waiting || (!focus && focusAt === action) || (focusAt === set + action)) focus = b;
      });
    });
    var row = el('div', 'actions row', card);
    var reset = button('btn', row, 'Reset keys');
    reset.setAttribute('data-act', 'resetKeys');
    reset.addEventListener('click', function () {
      settings.keys = null;
      if (session) session.settings.keys = null;
      sheet.wait = null;
      sheet.note = 'The keys are back to how they were.';
      saveSettings();
      renderKeys();
    });
    var done = button('btn ink', row, 'Done');
    done.setAttribute('data-act', 'keysDone');
    done.addEventListener('click', closeSheet);
    card.scrollTop = top;
    (focus || done).focus({ preventScroll: !!sheet.wait });
  }

  /* ---------- game controllers ---------- */

  // what each controller was doing at the last look. slots: which one is controller 1, 2, 3, 4 (null = unplugged)
  var pads = { list: [], slots: [], down: {}, masks: {} };

  function connected() {
    var all = [];
    try { all = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { /* not allowed in this frame */ }
    return Array.prototype.filter.call(all, function (gp) { return gp && gp.connected !== false; });
  }

  // the player holding the n-th controller, or -1
  function padPlayer(n) {
    var p = Input.cleanPadSeats(settings.padSeats).indexOf(n);
    if (session && session.settings.solo && p === 1) p = 0;
    return session && p >= session.settings.players ? -1 : p;
  }

  function plugged(slot) { return pads.slots[slot] !== undefined && pads.slots[slot] !== null; }

  function pollPads() {
    var list = connected(), ids = list.map(function (gp) { return gp.index; });
    if (ids.join() !== pads.list.join()) {
      var lost = false;
      pads.list.forEach(function (id) {
        if (ids.indexOf(id) >= 0) return;
        var slot = pads.slots.indexOf(id);
        if (session) for (var b = 1; b <= 64; b *= 2) session.input.release('pad' + id + ':' + b);
        delete pads.down[id]; delete pads.masks[id];
        pads.slots[slot] = null;
        if (padPlayer(slot) >= 0) lost = true;
      });
      ids.forEach(function (id) { // a new one takes the first empty place, so nobody else's controller changes hands
        if (pads.slots.indexOf(id) >= 0) return;
        var free = pads.slots.indexOf(null);
        pads.slots[free < 0 ? pads.slots.length : free] = id;
      });
      pads.list = ids;
      if (lost && session && !ui.paused && (ui.screen === 'play' || ui.screen === 'countdown')) pause('user');
      if (ui.screen === 'setup') renderPadNote();
      if (sheet && sheet.type === 'controllers') { sheet.wait = null; renderControllers(); }
    }
    var maps = list.length ? Input.cleanPadMaps(settings.padMaps) : null;
    list.forEach(function (gp) {
      var id = gp.index, n = pads.slots.indexOf(id), now = Input.padButtons(gp), was = pads.down[id] || [];
      var fresh = [];
      now.forEach(function (d, b) { if (d && !was[b]) fresh.push(b); });
      pads.down[id] = now;
      var p = padPlayer(n), mask = p < 0 ? 0 : Input.padMask(gp, maps[p]), before = pads.masks[id] || 0;
      pads.masks[id] = mask;
      if (sheet) {
        if (sheet.type === 'controllers' && sheet.wait && sheet.wait.p === p && fresh.length) bindPad(fresh[0]);
        return;
      }
      if (fresh.indexOf(Input.PAD_START) >= 0) { padStart(); return; }
      if (!session) return;
      if (ui.paused) return;
      for (var b = 1; b <= 64; b *= 2) {
        if ((mask & b) && !(before & b)) session.input.press(p, b, 'pad' + id + ':' + b);
        else if (!(mask & b) && (before & b)) session.input.release('pad' + id + ':' + b);
      }
    });
  }

  function padStart() {
    if (ui.screen === 'setup') startStage();
    else if (ui.screen === 'matchEnd') rematch();
    else if (ui.paused) resume();
    else pause('user');
  }

  function renderPadNote() {
    var n = pads.list.length;
    setText($('padNote'), n ? (n === 1 ? '1 controller is' : n + ' controllers are') + ' connected. Start begins the game and pauses it.' :
      'Controllers work too. Plug one in or pair it, then press any button on it.');
  }

  /* ---------- languages ---------- */

  // English is always first and always spelled English, so there is a way back from any language
  function openLanguages(opener) {
    openSheet({ type: 'languages', opener: opener });
    var card = $('sheetCard'), here = null;
    card.textContent = '';
    card.className = 'card languages';
    var h = el('h2', '', card, 'Language');
    h.id = 'sheetTitle';
    if (Lang.current() !== 'en') h.textContent += ' / Language';
    var grid = el('div', 'tongues', card);
    Lang.list().forEach(function (l) {
      var b = button('btn' + (l.code === Lang.current() ? ' ink' : ''), grid);
      b.textContent = l.name;
      b.lang = l.code;
      b.setAttribute('data-lang', l.code);
      if (l.code === Lang.current()) { b.setAttribute('aria-pressed', 'true'); here = b; }
      b.addEventListener('click', function () {
        settings.lang = l.code;
        saveSettings();
        speak();
        closeSheet();
      });
    });
    var done = button('btn wide', card, 'Close');
    done.addEventListener('click', closeSheet);
    (here || done).focus();
  }

  function speak() {
    Lang.set(settings.lang || Lang.guess(navigator.languages || [navigator.language]));
    relang();
    var name = Lang.list().filter(function (l) { return l.code === Lang.current(); })[0];
    var b = $('setupLang'), text = b.querySelector('.tongue');
    text.textContent = name ? name.name : 'English';
    b.setAttribute('aria-label', 'Language: ' + text.textContent);
  }

  function openControllers(opener) {
    openSheet({ type: 'controllers', opener: opener, count: session ? session.settings.players : settings.players, wait: null, note: '' });
    renderControllers();
  }

  function renderControllers(focusAt) {
    var card = $('sheetCard'), top = card.scrollTop, focus = null;
    var maps = Input.cleanPadMaps(settings.padMaps), seats = Input.cleanPadSeats(settings.padSeats), n = pads.list.length;
    card.textContent = '';
    card.className = 'card keys controllers';
    el('h2', '', card, 'Controllers').id = 'sheetTitle';
    el('p', 'keys-note', card, sheet.note || (n ? 'Click an action, then press the button you want for it. The left stick moves too.' :
      'No controller yet. Plug one in or pair it, then press any button on it.')).setAttribute('role', 'status');
    var blocks = el('div', 'blocks', card), solo = (session ? session.settings : settings).solo;
    for (var i = 0; i < (solo ? 1 : sheet.count); i++) (function (p) {
      var block = el('div', 'block p' + p, blocks), h = el('h3', '', block);
      svg(h, Art.symbol(p, 18)).classList.add('badge');
      el('span', '', h, who(p));
      var pick = button('btn small padpick', block, 'Controller ' + (seats[p] + 1) + (plugged(seats[p]) ? '' : ' (not connected)'));
      pick.setAttribute('data-pad', p);
      ariaLabel(pick, who(p) + ' holds controller ' + (seats[p] + 1) + '. Change it');
      pick.addEventListener('click', function () { // take the next one; whoever had it gets this one
        var want = (seats[p] + 1) % Math.min(4, Math.max(2, pads.slots.length, sheet.count)), other = seats.indexOf(want);
        seats[other] = seats[p]; seats[p] = want;
        settings.padSeats = seats; sheet.wait = null; sheet.note = '';
        saveSettings(); renderControllers('pad' + p);
      });
      if (focusAt === 'pad' + p) focus = pick;
      var grid = el('div', 'keygrid', block);
      ACTION_ORDER.forEach(function (action) {
        var waiting = sheet.wait && sheet.wait.p === p && sheet.wait.action === action;
        var b = button('bind' + (waiting ? ' waiting' : ''), grid);
        b.setAttribute('data-padbind', p + action);
        el('small', '', b, ACTION_WORDS[action]);
        el('b', '', b, waiting ? 'Press a button' : Input.PAD_NAMES[maps[p][action]] || 'Button ' + (maps[p][action] + 1));
        b.addEventListener('click', function () {
          sheet.wait = waiting ? null : { p: p, action: action };
          sheet.note = waiting ? '' : plugged(seats[p]) ? 'Press the new button for ' + who(p) + ': ' + ACTION_WORDS[action] + '.' : who(p) + ' has no controller connected yet.';
          renderControllers(p + action);
        });
        if (focusAt === p + action) focus = b;
      });
    })(i);
    var row = el('div', 'actions row', card);
    var reset = button('btn', row, 'Reset');
    reset.setAttribute('data-act', 'resetControllers');
    reset.addEventListener('click', function () {
      settings.padMaps = settings.padSeats = null;
      sheet.wait = null; sheet.note = 'The controllers are back to how they were.';
      saveSettings(); renderControllers();
    });
    var done = button('btn ink', row, 'Done');
    done.setAttribute('data-act', 'controllersDone');
    done.addEventListener('click', closeSheet);
    card.scrollTop = top;
    (focus || done).focus({ preventScroll: true });
  }

  // the new button goes to this action; the action that had it gets the old one
  function bindPad(button) {
    var wait = sheet.wait, maps = Input.cleanPadMaps(settings.padMaps), map = maps[wait.p], old = map[wait.action];
    if (button === Input.PAD_START || button > 31) { sheet.note = 'Start always pauses. Pick another button.'; return renderControllers(wait.p + wait.action); }
    Object.keys(map).forEach(function (a) { if (map[a] === button) map[a] = old; });
    map[wait.action] = button;
    settings.padMaps = maps;
    sheet.wait = null;
    sheet.note = 'Saved.';
    saveSettings();
    renderControllers(wait.p + wait.action);
  }

  /* ---------- funny scenes ---------- */

  var SKITS = [['bed', 'Bonk!', 1900], ['kick', 'Off you go!', 1600], ['pot', 'Plop!', 1900], ['balloon', 'Pffft!', 1950]];

  // the winner does something silly to the loser in the middle of the screen, and the game waits
  function playSkit(winner, loser) {
    if (!settings.skits || !Cast || !session || winner === null || loser === null || winner === loser) return;
    var pick = SKITS[session.skits++ % SKITS.length], box = $('skit'), cast = session.settings.cast;
    function body(p, cls, was, now) {
      var svg = '<svg viewBox="-6 -6 132 132" class="';
      return '<div class="doll ' + cls + '">' + svg + 'was">' + Cast.figure(cast[p], was) + '</svg>' + svg + 'now">' + Cast.figure(cast[p], now) + '</svg></div>';
    }
    box.innerHTML = '<div class="scene ' + pick[0] + (calm() ? ' still' : '') + '"><b class="shout">' + Lang.tr(pick[1]) + '</b>' +
      body(winner, 'hero', 'idle', 'happy') + body(loser, 'goof', 'idle', 'sad') + '<i class="prop"></i>' +
      '<svg class="pow" viewBox="-6 -6 112 112"><path d="M50 0L61 28L88 12L78 41L100 50L78 59L88 88L61 72L50 100L39 72L12 88L22 59L0 50L22 41L12 12L39 28Z"/></svg></div>';
    show(box, true);
    session.skitUntil = ui.wall + pick[2];
    session.input.flush();
  }

  function stopSkit() {
    if (!session || !session.skitUntil) return;
    session.skitUntil = 0;
    show($('skit'), false);
    $('skit').textContent = '';
    session.input.flush();
    if (ui.screen === 'matchEnd') { ui.matchEndAt = ui.wall; renderChrome(); }
  }

  // who to thank for a lost life: the last one to attack, else somebody still in the game
  function culprit(p) {
    var by = session.lastHit[p], alive = session.match.players;
    if (by !== undefined && by !== p && alive[by].alive) return by;
    for (var k = 1; k < alive.length; k++) if (alive[(p + k) % alive.length].alive) return (p + k) % alive.length;
    return null;
  }

  /* where the touch buttons go: tap two to swap them, tap the arrows to change their side */
  var PAD_WORDS = { slam: 'Slam', down: 'Down', turnl: 'Turn left', turn: 'Turn right', item: 'Item' };

  function openPadsSheet(opener) {
    openSheet({ type: 'pads', opener: opener, count: session ? session.settings.players : settings.players, picked: null, note: '' });
    renderPads('0inR');
  }

  function renderPads(focusAt) {
    var card = $('sheetCard'), top = card.scrollTop, focus = null;
    card.textContent = '';
    card.className = 'card keys pads';
    el('h2', '', card, 'Buttons').id = 'sheetTitle';
    el('p', 'keys-note', card, sheet.note || 'Tap two buttons to swap them. Tap the arrows to move them to the other side.')
      .setAttribute('role', 'status');
    var blocks = el('div', 'blocks', card);
    function change(p, fn, note, at) {
      var pads = [0, 1, 2, 3].map(function (i) { return cleanPad(settings.pads && settings.pads[i]); });
      fn(pads[p]);
      settings.pads = pads;
      sheet.picked = null;
      sheet.note = note;
      saveSettings();
      renderPads(at);
    }
    for (var i = 0; i < sheet.count; i++) (function (p) {
      var pad = cleanPad(settings.pads && settings.pads[p]);
      var block = el('div', 'block p' + p, blocks);
      var h = el('h3', '', block);
      svg(h, Art.symbol(p, 18)).classList.add('badge');
      el('span', '', h, who(p));
      var grid = el('div', 'padgrid arrows-' + pad.side, block);
      SLOTS.forEach(function (slot) {
        var name = pad[slot], picked = sheet.picked && sheet.picked.p === p && sheet.picked.slot === slot;
        var b = button('bind s-' + slot + (picked ? ' waiting' : ''), grid);
        b.setAttribute('data-slot', p + slot);
        b.setAttribute('aria-pressed', String(!!picked));
        if (name !== 'item') svg(b, icon(name, 22));
        el('b', '', b, PAD_WORDS[name]);
        b.addEventListener('click', function () {
          var was = sheet.picked;
          if (was && was.p === p && was.slot !== slot) {
            var other = pad[was.slot];
            change(p, function (d) { d[slot] = other; d[was.slot] = name; }, PAD_WORDS[other] + ' and ' + PAD_WORDS[name] + ' are swapped.', p + slot);
            return;
          }
          sheet.picked = picked ? null : { p: p, slot: slot };
          sheet.note = picked ? '' : 'Now tap the button to swap with ' + PAD_WORDS[name] + '.';
          renderPads(p + slot);
        });
        if (focusAt === p + slot) focus = b;
      });
      var a = button('bind s-arrows', grid);
      a.setAttribute('data-slot', p + 'arrows');
      ariaLabel(a, who(p) + ' arrows, on the ' + pad.side);
      svg(a, icon('left', 22));
      svg(a, icon('right', 22));
      a.addEventListener('click', function () {
        var to = pad.side === 'left' ? 'right' : 'left';
        change(p, function (d) { d.side = to; }, who(p) + ': arrows on the ' + to + '.', p + 'arrows');
      });
      if (focusAt === p + 'arrows') focus = a;
    })(i);
    var row = el('div', 'actions row', card);
    var reset = button('btn', row, 'Reset buttons');
    reset.setAttribute('data-act', 'resetPads');
    reset.addEventListener('click', function () {
      settings.pads = null;
      sheet.picked = null;
      sheet.note = 'The buttons are back to how they were.';
      saveSettings();
      renderPads();
    });
    var done = button('btn ink', row, 'Done');
    done.setAttribute('data-act', 'padsDone');
    done.addEventListener('click', closeSheet);
    card.scrollTop = top;
    (focus || done).focus({ preventScroll: true });
  }

  function cancelCapture(why) {
    if (!sheet || !sheet.wait) return;
    var at = sheet.wait.set + sheet.wait.action;
    sheet.wait = null;
    sheet.note = why || 'Nothing changed.';
    renderKeys(at);
  }

  var swallowUp = null;      // the keyup of a key just taken must not press a button

  function sheetKeyDown(e) {
    if (!sheet) return;
    e.stopImmediatePropagation();
    if (sheet.type === 'controllers' && sheet.wait) { // a controller button is wanted, not a key
      if (e.code === 'Escape') { e.preventDefault(); sheet.wait = null; sheet.note = ''; renderControllers(); }
      return;
    }
    if (!sheet.wait) {
      if (e.code === 'Escape') { e.preventDefault(); if (!e.repeat) closeSheet(); }
      return;
    }
    e.preventDefault();
    if (e.repeat) return;
    var code = e.code;
    if (code === 'Escape') { swallowUp = code; cancelCapture(); return; }
    var modifier = /^(Meta|Control|Alt|OS)/.test(code);
    if (Input.refused(code) || modifier || e.ctrlKey || e.metaKey || e.altKey) {
      var name = code === 'KeyP' ? 'P (it pauses)' : code === 'Tab' ? 'Tab' : /^F\d/.test(code) ? code : 'That key';
      sheet.note = name + ' cannot be used. Press another key, or Escape to cancel.';
      renderKeys();
      return;
    }
    var sets = Input.copySets(settings.keys), wait = sheet.wait;
    var other = Input.assign(sets, wait.set, wait.action, code);
    settings.keys = sets;
    if (session) session.settings.keys = sets;
    saveSettings();
    var names = Input.setNames(sheet.count);
    sheet.wait = null;
    sheet.note = keyLabel(code) + ' is set.';
    if (other && names.indexOf(other.set) >= 0) {
      sheet.note = keyLabel(code) + ' is set. ' + who(names.indexOf(other.set)) + ': ' + ACTION_WORDS[other.action] +
        ' now uses ' + keyLabel(sets[other.set][other.action]) + '.';
    }
    swallowUp = code;
    renderKeys(wait.set + wait.action);
  }

  function sheetKeyUp(e) {
    if (e.code === swallowUp) { swallowUp = null; e.preventDefault(); e.stopImmediatePropagation(); }
    else if (sheet) e.stopImmediatePropagation();
  }

  function renderTools() {
    var soundIcon = Art.icon(settings.muted ? 'mute' : 'sound', 24);
    var fullIcon = Art.icon(document.fullscreenElement ? 'exitfull' : 'full', 24);
    var soundButtons = [$('setupSound'), session && session.soundButton];
    soundButtons.forEach(function (b) {
      if (!b || b.getAttribute('data-muted') === String(settings.muted)) return;
      b.setAttribute('data-muted', String(settings.muted));
      b.innerHTML = soundIcon;
      ariaLabel(b, settings.muted ? 'Turn sound on' : 'Turn sound off');
      hoverText(b, settings.muted ? 'Sound off' : 'Sound on');
    });
    var fulls = [$('setupFull'), session && session.fullButton];
    fulls.forEach(function (b) {
      if (!b) return;
      var key = String(!!document.fullscreenElement);
      if (b.getAttribute('data-full') === key) return;
      b.setAttribute('data-full', key);
      b.innerHTML = fullIcon;
      ariaLabel(b, document.fullscreenElement ? 'Leave full screen' : 'Full screen');
    });
  }

  function toggleSound() {
    settings.muted = !settings.muted;
    Sound.setMuted(settings.muted);
    if (!settings.muted) { Sound.unlock(); Sound.play('ready'); }
    saveSettings();
    renderTools();
  }

  function toggleFull() {
    try {
      var p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
      if (p && p.catch) p.catch(function () {});
    } catch (e) { /* refused */ }
  }

  /* ================= stage buttons: touch, mouse and keyboard, never twice ================= */

  function onPress(b, fn) {
    var id = null;
    b.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      id = e.pointerId;
      b.classList.add('down');
      Sound.unlock();
    });
    b.addEventListener('pointerup', function (e) {
      if (id !== e.pointerId) return;
      id = null;
      b.classList.remove('down');
      // a mouse click leaves the focus behind, and Enter or Space are slam keys
      b.blur();
      var r = b.getBoundingClientRect();
      if (e.clientX >= r.left - 8 && e.clientX <= r.right + 8 && e.clientY >= r.top - 8 && e.clientY <= r.bottom + 8) fn();
    });
    b.addEventListener('pointercancel', function () { id = null; b.classList.remove('down'); });
    // a click with no pointer behind it came from Enter or Space
    b.addEventListener('click', function (e) { if (e.detail === 0) { Sound.unlock(); fn(); } });
  }

  function blurFocus() {
    var a = document.activeElement;
    if (a && a !== document.body && a.blur) a.blur();
  }

  /* ================= building the stage ================= */

  function newSeed() {
    try {
      var a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      return a[0] >>> 0;
    } catch (e) { return (Date.now() ^ Math.floor(performance.now() * 1000)) >>> 0; }
  }

  function freshMatch() {
    var s = session.settings, players = [];
    for (var i = 0; i < s.players; i++) players.push({ easy: s.easy[i] && !(s.solo && i === 1) }); // the computer has levels of its own
    return Engine.createMatch({
      mode: s.mode, blocks: s.blocks, players: players, seed: newSeed(), goodies: s.goodies, lives: s.lives,
      handling: s.kind === 'touch' ? { das: 12, arr: 3 } : { das: 10, arr: 2 }
    });
  }

  var keyLabels = {};
  function keyLabel(code) {
    if (code.indexOf('Key') === 0) return keyLabels[code] || code.slice(3);
    if (code.indexOf('Digit') === 0) return code.slice(5);
    if (KEY_WORDS[code]) return KEY_WORDS[code];
    if (code.indexOf('Numpad') === 0) return 'Num ' + code.slice(6);
    return code;
  }
  function readLayoutMap() {
    try {
      if (!navigator.keyboard || !navigator.keyboard.getLayoutMap) return;
      navigator.keyboard.getLayoutMap().then(function (map) {
        map.forEach(function (label, code) {
          if (/^[a-z]$/i.test(label)) keyLabels[code] = label.toUpperCase();
        });
        if (session) session.mods.forEach(labelKeys);
      }).catch(function () {});
    } catch (e) { /* not allowed in this frame */ }
  }

  var HINTS = [['USE', 'box', 'Item'], ['TURNL', 'turnl', 'Turn'], ['TURN', 'turn', 'Turn'], ['SLAM', 'slam', 'Slam'], ['LEFT', 'left', 'Left'],
    ['SOFT', 'down', 'Down'], ['RIGHT', 'right', 'Right']];

  function labelKeys(mod) {
    if (!mod.chips.length) return;
    var s = session.settings;
    var set = Input.keysFor(s.players, s.keys)[mod.p];
    var spare = Input.keyMap(s.players, s.keys).Space;
    mod.chips.forEach(function (chip) {
      var code = set[chip.name], label = chip.label;
      var key = keyLabel(code);
      // Space helps player 1 in a two-player game, until somebody gives it another job
      var space = chip.name === 'SLAM' && code !== 'Space' && !!spare && spare.p === mod.p && spare.action === ACT.SLAM;
      var want = code + '|' + key + (space ? '+Space' : '');
      if (label.getAttribute('data-key') === want) return;
      label.setAttribute('data-key', want);
      label.textContent = '';
      var arrow = /^Arrow(Up|Down|Left|Right)$/.exec(code);
      if (arrow) svg(label, icon(arrow[1] === 'Up' ? 'down' : arrow[1].toLowerCase(), 18)).classList.toggle('flipy', arrow[1] === 'Up');
      else el('b', key.length > 2 ? 'long' : '', label, key);
      if (space) el('small', '', label, 'Space');
    });
  }

  function buildModule(p) {
    var s = session.settings;
    var root = el('div', 'mod p' + p + (s.solo && p === 1 ? ' cpu' : ''), $('mods'));
    var mod = { p: p, root: root, cache: {}, chips: [], buttons: {}, ready: false, resets: [] };

    mod.head = el('div', 'head', root);
    svg(mod.head, Art.symbol(p, 26)).classList.add('badge');
    var text = el('div', 'htext', mod.head);
    var r1 = el('div', 'r1', text), r2 = el('div', 'r2', text);
    mod.rows = [text, r1, r2];
    el('b', 'name', r1, who(p));
    mod.lives = el('span', 'lives', r1);
    mod.lives.setAttribute('role', 'img');
    if (s.goodies) {
      mod.cherries = el('span', 'cherries', r1);
      mod.cherries.setAttribute('role', 'img');
      svg(mod.cherries, icon('cherry', 12));
      mod.dots = [];
      for (var c = 0; c < CHERRIES; c++) mod.dots.push(el('i', '', mod.cherries));
    }
    var score = el('span', 'points', r2);
    el('small', '', score, 'Score ');
    mod.score = el('b', '', score, '0');
    mod.level = el('span', 'level', r2);
    el('small', 'lv-long', mod.level, 'Level ');
    el('small', 'lv-short', mod.level, 'Lv ');
    mod.levelNum = el('b', '', mod.level, '1');
    el('b', 'faster', mod.level, 'Faster!');
    mod.r1 = r1;
    mod.r2 = r2;
    mod.stats = [score, mod.level];
    // narrow boards have no room in the head: score and level move above the arrows
    mod.tally = el('div', 'tally', root);
    mod.tally.hidden = true;
    mod.pots = el('div', 'pots', r2);
    mod.potSpans = [];
    for (var i = 0; i < s.rounds; i++) mod.potSpans.push(svg(mod.pots, Art.icon('pot', 17)));
    mod.potNum = el('b', 'potnum', mod.pots);
    mod.pots.setAttribute('role', 'img');
    if (s.players > 2) {
      mod.tgt = el('div', 'tgt', r2);
      svg(mod.tgt, Art.icon('target', 15));
      mod.tgtSym = el('span', 'tgtsym', mod.tgt);
    }
    if (s.goodies && s.kind === 'keys') mod.mini = el('span', 'mini', r2);

    mod.nextCanvas = el('canvas', 'next', root);
    mod.nextCanvas.setAttribute('aria-hidden', 'true');
    mod.nextArt = Art.createNext(mod.nextCanvas);

    mod.awning = el('div', 'awning', root);
    mod.awnPic = el('div', 'awnpic', mod.awning);
    // only shown when the head had no room left for the symbol
    svg(mod.awning, Art.symbol(p, 14)).classList.add('badge', 'awnsym');
    mod.coming = el('div', 'coming' + (s.mode === 'pranks' ? ' pranks' : ''), mod.awning);
    if (s.mode === 'thief') mod.clock = el('div', 'clock', mod.awning);

    mod.win = el('div', 'win', root);
    mod.canvas = el('canvas', 'board', mod.win);
    mod.canvas.setAttribute('role', 'img');
    ariaLabel(mod.canvas, who(p) + '’s board');
    mod.board = Art.createBoard(mod.canvas);
    mod.squeeze = el('div', 'squeeze', mod.win, 'Squeeze! The floor is rising.');
    mod.squeeze.hidden = true;
    mod.count = el('div', 'count', mod.win);
    mod.count.hidden = true;
    mod.shutter = el('div', 'shutter', mod.win);
    mod.shutterText = el('div', 'shutter-text', mod.shutter);

    mod.sill = el('div', 'sill', root);

    if (s.kind === 'touch') buildControls(mod);
    else {
      mod.hints = el('div', 'hints' + (s.goodies ? '' : ' noitem'), root);
      HINTS.forEach(function (h) {
        if (h[0] === 'USE' && !s.goodies) return;
        var cap = el('div', 'cap k-' + h[0].toLowerCase(), mod.hints);
        var label = el('span', 'key', cap);
        var what = el('span', 'what', cap);
        var pic = svg(what, icon(h[1], 13));
        var word = el('span', 'word', what, h[2]);
        mod.chips.push({ name: h[0], node: cap, label: label, pic: pic, word: word, action: ACT[h[0]] });
      });
    }
    return mod;
  }

  function buildControls(mod) {
    var root = mod.root, p = mod.p;
    function ctl(cls, parent, name, label) {
      var b = button('ctl ' + cls, parent);
      b.tabIndex = -1;
      ariaLabel(b, who(p) + ' ' + label.toLowerCase());
      if (name) svg(b, Art.icon(name, 34));
      return b;
    }
    var pad = el('div', 'pad', root);
    mod.buttons.pad = pad;
    mod.buttons.left = ctl('left', pad, 'left', 'Left');
    mod.buttons.right = ctl('right', pad, 'right', 'Right');
    mod.buttons.down = ctl('down-b', root, 'down', 'Down');
    mod.buttons.slam = ctl('slam', root, 'slam', 'Slam');
    mod.buttons.turnl = ctl('turnl', root, 'turnl', 'Turn left');
    mod.buttons.turn = ctl('turn', root, 'turn', 'Turn right');
    el('span', 'lbl', mod.buttons.slam, 'Slam');
    el('span', 'lbl', mod.buttons.turnl, 'Turn');
    el('span', 'lbl', mod.buttons.turn, 'Turn');
    el('span', 'lbl', mod.buttons.down, 'Down');
    if (session.settings.goodies) {
      var item = mod.buttons.item = ctl('item empty', root, null, 'Use item');
      var pics = el('span', 'pocket', item);
      mod.itemBig = el('span', 'svg big', pics);
      mod.itemSmall = el('span', 'svg small', pics);
      mod.itemLbl = el('span', 'lbl', item, 'Item');
      hold(item, p, ACT.USE, mod);
    }

    // the pad is one piece so a finger can slide across it; on narrow boards Left and Right stand apart
    hold(pad, p, null, mod, false);
    hold(mod.buttons.left, p, ACT.LEFT, mod, true);
    hold(mod.buttons.right, p, ACT.RIGHT, mod, true);
    hold(mod.buttons.down, p, ACT.SOFT, mod);
    hold(mod.buttons.slam, p, ACT.SLAM, mod);
    hold(mod.buttons.turn, p, ACT.TURN, mod);
    hold(mod.buttons.turnl, p, ACT.TURNL, mod);
  }

  // press and hold, one source per finger
  function hold(node, p, action, mod, onlySplit) {
    var fingers = new Map();     // pointerId -> {action, shown}

    function paint() {
      if (action !== null) { setClass(node, 'down', fingers.size > 0); return; }
      var left = false, right = false;
      fingers.forEach(function (f) { if (f.action === ACT.LEFT) left = true; else right = true; });
      setClass(mod.buttons.left, 'down', left);
      setClass(mod.buttons.right, 'down', right);
    }
    // how far the finger is past the middle of the pad, towards the module's own right
    function sideOffset(x) {
      var l = mod.buttons.left.getBoundingClientRect(), r = mod.buttons.right.getBoundingClientRect();
      var cl = l.left + l.width / 2, cr = r.left + r.width / 2;
      return (x - (cl + cr) / 2) * (cr >= cl ? 1 : -1);
    }
    function end(e) {
      if (!fingers.has(e.pointerId)) return;
      fingers.delete(e.pointerId);
      if (session) session.input.release('ptr:' + e.pointerId);
      paint();
    }
    node.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || !session || ui.paused) return;
      if (onlySplit !== undefined && onlySplit !== (mod.arr === 'split')) return;
      e.preventDefault();
      Sound.unlock();
      try { node.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone */ }
      var a = action !== null ? action : (sideOffset(e.clientX) < 0 ? ACT.LEFT : ACT.RIGHT);
      fingers.set(e.pointerId, { action: a });
      session.input.press(p, a, 'ptr:' + e.pointerId);
      paint();
    });
    if (action === null) {
      node.addEventListener('pointermove', function (e) {
        var f = fingers.get(e.pointerId);
        if (!f || !session) return;
        var off = sideOffset(e.clientX);
        var want = f.action === ACT.LEFT && off > 6 ? ACT.RIGHT : f.action === ACT.RIGHT && off < -6 ? ACT.LEFT : f.action;
        if (want === f.action) return;
        f.action = want;
        session.input.release('ptr:' + e.pointerId);
        session.input.press(p, want, 'ptr:' + e.pointerId);
        paint();
      });
    }
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
    node.addEventListener('lostpointercapture', end);
    mod.resets.push(function () { fingers.clear(); paint(); });
  }

  function buildBar() {
    var bar = $('bar');
    bar.textContent = '';
    function mk(cls, icon, label, fn) {
      var b = button('btn ' + cls, bar);
      if (icon) svg(b, Art.icon(icon, 22));
      if (label) el('span', 'label', b, label);
      onPress(b, fn);
      return b;
    }
    session.backButton = mk('back', 'home', 'Home', goHome);
    ariaLabel(session.backButton, 'Home');
    session.startButton = mk('ink start', 'play', 'Start now', function () { if (ui.screen === 'ready' && !ui.paused) startCountdown(); });
    session.pauseButton = mk('icon pause-b', 'pause', '', function () { if (ui.paused) resume(); else pause('user'); });
    ariaLabel(session.pauseButton, 'Pause');
    el('span', 'spacer', bar);
    session.soundButton = mk('icon sound-b', null, '', toggleSound);
    session.fullButton = null;
    if (document.fullscreenEnabled) session.fullButton = mk('icon full-b', null, '', toggleFull);
  }

  // straight home when nothing would be lost, else ask first
  function goHome() {
    if (ui.screen === 'ready') return quit();
    if (ui.screen === 'matchEnd') return;
    ui.backToPlay = !ui.paused;
    if (!ui.paused) pause('user');
    ui.pauseReason = 'user';
    ui.confirm = 'quit';
    renderChrome();
  }

  function placeFor(round) {
    var t = session.settings.theme;
    if (t !== 'tour') return t;
    return PLACES.length ? PLACES[(round - 1) % PLACES.length].id : 'city';
  }

  function paintAwning(mod) {
    var a = mod.awnSize;
    if (!a) return;
    mod.awnPic.innerHTML = Art.awning(mod.p, a.w, a.h);
  }

  // a new place changes colours and pictures only: nothing moves, so nothing pauses
  function paintPlace() {
    if (!applyLook() && $('backdrop').getAttribute('data-place') === session.place) return;
    $('backdrop').setAttribute('data-place', session.place);
    $('backdrop').innerHTML = Scenes ? Scenes.backdrop(session.place) : '';
    session.mods.forEach(function (mod) {
      paintAwning(mod);
      mod.cache = {};
      mod.dirty = true;
    });
  }

  function makeInput() {
    var s = session.settings;
    session.input = Input.create({ players: s.players, kind: s.kind, keys: s.keys });
    session.input.attachKeys(window, { onKey: onKey });
  }

  function rebind() {
    session.input.detach();
    makeInput();
    session.mods.forEach(function (mod) { mod.cache = {}; labelKeys(mod); });
    renderChrome();
    render(performance.now());
  }

  function openStage(s) {
    closeStage();
    session = {
      settings: s, input: null, wins: [], scores: [], mods: [], match: null, flights: [], ready: [], skits: Math.floor(Math.random() * 4), skitUntil: 0, lastHit: {}, brain: {}, round: 0, place: null,
      best: readBest(s.mode), newBest: false, message: null, lastSaid: -10000
    };
    session.bestBefore = session.best;
    session.place = placeFor(1);
    for (var i = 0; i < s.players; i++) { session.wins.push(0); session.scores.push(0); session.ready.push(false); }
    show($('setup'), false);
    show($('stage'), true);
    $('stage').className = 'kind-' + s.kind + ' mode-' + s.mode;
    $('backdrop').removeAttribute('data-place');
    applyLook();
    buildBar();
    for (var p = 0; p < s.players; p++) session.mods.push(buildModule(p));
    paintPlace();
    makeInput();
    renderTools();
  }

  function closeStage() {
    if (!session) return;
    session.input.detach();
    session.skitUntil = 0;
    show($('skit'), false);
    $('mods').textContent = '';
    $('bar').textContent = '';
    $('backdrop').textContent = '';
    show($('toast'), false);
    if (fx) fx.clear();
    session = null;
    layout = null;
  }

  function newRound() {
    session.match = freshMatch();
    session.flights = [];
    session.fasterUntil = 0;
    session.round++;
    session.place = placeFor(session.round);
    if (fx) fx.clear();
    session.mods.forEach(function (mod) {
      mod.cache = {};
      mod.squeezeUntil = 0;
      mod.dirty = true;
      mod.squeeze.hidden = true;
    });
    paintPlace();
  }

  function startStage() {
    var s = copy(settings);
    count('/play/' + s.mode + '/' + s.players + '-players-' + s.kind);
    openStage(s);
    newRound();
    ui.paused = false; ui.confirm = null;
    setScreen('ready');
    blurFocus();
    relayout(true);
    if (s.kind === 'keys' && !document.hasFocus()) pause('focus');
  }

  function quit() {
    closeSheet();
    closeStage();
    ui.paused = false; ui.confirm = null; ui.pauseReason = null;
    show($('stage'), false);
    show($('veil'), false);
    show($('tooSmall'), false);
    show($('setup'), true);
    ui.screen = 'setup';
    renderSetup();
    $('play').focus({ preventScroll: true });
  }

  function restartMatch() {
    stopSkit();
    session.wins = session.wins.map(function () { return 0; });
    session.scores = session.scores.map(function () { return 0; });
    session.bestBefore = session.best;
    session.newBest = false;
    ui.paused = false; ui.confirm = null;
    newRound();
    startCountdown();
  }

  /* ================= the one place that changes screens ================= */

  function setScreen(name) {
    ui.screen = name;
    ui.acc = 0;
    ui.phaseT = 0;
    $('stage').setAttribute('data-screen', name);
    renderChrome();
  }

  function releaseEverything() {
    if (!session) return;
    session.input.releaseAll();
    session.mods.forEach(function (mod) { (mod.resets || []).forEach(function (f) { f(); }); });
  }

  function startCountdown() {
    show($('toast'), false);
    releaseEverything();
    ui.countStep = 0;
    setScreen('countdown');
    blurFocus();
    Sound.play('tick');
  }

  function startPlay() {
    session.input.flush();         // a Turn tapped before the start must not turn the first piece
    setScreen('play');
    blurFocus();
  }

  function pause(reason) {
    if (!session || ui.screen === 'setup') return;
    if (ui.screen === 'matchEnd') return;
    if (ui.screen === 'ready' && reason !== 'focus') { releaseEverything(); return; }
    if (ui.paused) return;
    ui.paused = true;
    ui.pauseReason = reason;
    ui.confirm = null;
    releaseEverything();
    blurFocus();
    renderChrome();
  }

  function resume() {
    if (!ui.paused || !session) return;
    if (layout && !layout.ok) return;
    ui.paused = false;
    ui.confirm = null;
    releaseEverything();
    blurFocus();
    if (ui.screen === 'play' || ui.screen === 'countdown') startCountdown();
    else renderChrome();
  }

  function endRound() {
    var m = session.match;
    releaseEverything();
    if (m.winner !== null) session.wins[m.winner]++;
    m.players.forEach(function (pl, p) { session.scores[p] += pl.score || 0; });
    var top = Math.max.apply(null, session.settings.solo ? [session.scores[0]] : session.scores);
    if (top > session.best) { session.best = top; writeBest(session.settings.mode, top); }
    session.newBest = session.best > session.bestBefore;
    var champion = m.winner !== null && session.wins[m.winner] >= session.settings.rounds;
    winSkit();
    if (champion) {
      ui.matchEndAt = ui.wall;
      count('/finished/' + session.settings.mode);
      setScreen('matchEnd');
      say(who(m.winner) + ' wins the match', true);
    } else {
      setScreen('roundEnd');
      say(m.winner === null ? 'Nobody wins this round' : who(m.winner) + ' wins the round', true);
    }
    Sound.play('win');
  }

  // the one who went out last meets the winner
  function winSkit() {
    var m = session.match, loser = null;
    m.players.forEach(function (pl, p) { if (p !== m.winner && (loser === null || pl.place < m.players[loser].place)) loser = p; });
    playSkit(m.winner, loser);
  }

  function rematch() {
    if (ui.screen !== 'matchEnd' || session.skitUntil || ui.wall - ui.matchEndAt < 600) return;
    count('/rematch');
    restartMatch();
  }

  /* ---------- shutters, panel, bar ---------- */

  function shutterLines(mod, cls, lines) {
    var key = cls + '|' + lines.join('|');
    if (mod.cache.shutter !== key) {
      mod.cache.shutter = key;
      mod.shutter.className = 'shutter ' + cls;
      if (lines.length) {
        mod.shutterText.textContent = '';
        lines.forEach(function (line, i) {
          var more = Array.isArray(line);
          el(i === 0 ? 'strong' : 'span', 'line' + i + (more ? ' ' + line[0] : ''), mod.shutterText, more ? line[1] : line);
        });
      }
    }
  }

  function renderShutters() {
    var m = session.match, s = session.settings;
    var mode = MODES[Engine.MODES.indexOf(s.mode)];
    session.mods.forEach(function (mod) {
      var p = mod.p, pl = m.players[p];
      var verb = s.kind === 'touch' ? 'Tap' : 'Press';
      var sums = [['sum', 'Points: ' + points(session.scores[p])], ['sum', 'Best on this device: ' + points(session.best)]];
      if (ui.paused && ui.screen !== 'ready') shutterLines(mod, 'full', ['Paused']);
      else if (ui.screen === 'ready') {
        // small windows keep to the rule; the goodies line is also on the setup page
        var roomy = (mod.cell || 0) >= 15;
        var lines = [mode.name, ruleOf(mode, s.blocks)];
        if (s.goodies && roomy) lines.push(['howto', 'Clear rows with goodies in them. Use item when you are under attack.']);
        lines.push(['go', s.solo && p === 1 ? 'Computer' : session.ready[p] ? 'Ready' : verb + ' Turn when you’re ready']);
        shutterLines(mod, (session.ready[p] ? 'half ready' : 'half'), lines);
      } else if (ui.screen === 'roundEnd') {
        var left = Math.max(1, Math.ceil((3000 - ui.phaseT) / 1000));
        shutterLines(mod, 'full result', [m.winner === null ? 'Nobody wins this round' : who(m.winner) + ' wins the round',
          'Next round in ' + left].concat(sums));
      } else if (ui.screen === 'matchEnd') {
        shutterLines(mod, 'full result', [who(m.winner) + ' wins the match', m.winner === p ? 'That’s you!' : 'Good game'].concat(sums));
      } else if (!pl.alive) {
        shutterLines(mod, 'full out', ['Out', pl.place ? ordinal(pl.place) + ' place' : '']);
      } else shutterLines(mod, 'up', []);
      setClass(mod.root, 'is-out', !pl.alive && ui.screen === 'play');
    });
  }

  function renderBar() {
    var ready = ui.screen === 'ready';
    show(session.backButton, ui.screen !== 'matchEnd');
    setClass(session.backButton, 'icon', !ready);
    show(session.startButton, ready);
    show(session.pauseButton, !ready && ui.screen !== 'matchEnd');
    if (session.fullButton) show(session.fullButton, !(layout && layout.kind === 'touch' && (ready || layout.barVertical)));
    setClass(session.startButton, 'waiting', ready);
  }

  function panelButtons(panel, list) {
    var row = el('div', 'actions', panel);
    list.forEach(function (it) {
      var b = button('btn ' + (it.cls || ''), row, it.label);
      b.setAttribute('data-act', it.act);
      onPress(b, it.fn);
    });
  }

  var panelKey = '';

  function renderPanel() {
    var veil = $('veil'), panel = $('panel');
    var small = !!(layout && !layout.ok);
    var key = '';
    if (!small && ui.screen === 'matchEnd' && !session.skitUntil) key = 'match|' + session.match.winner + '|' + session.wins.join(',');
    else if (!small && ui.paused) key = 'pause|' + ui.pauseReason + '|' + ui.confirm + '|' + ui.screen + '|' + settings.ghost;
    if (small) renderSmall();
    show($('tooSmall'), small);
    show(veil, !!key);
    if (key === panelKey) return;
    panelKey = key;
    panel.textContent = '';
    panel.className = 'card';
    veil.className = '';
    if (!key) return;
    var title;
    if (ui.screen === 'matchEnd') {
      var w = session.match.winner;
      // face to face: keep it short, so both players can read their own shutter above and below it
      panel.className = 'card match p' + w + (layout && layout.seating === 'face' ? ' faceoff' : '');
      var hero = el('div', 'hero', panel);
      svg(hero, Art.symbol(w, 56)).classList.add('badge');
      if (typeof Art.tenant === 'function') svg(hero, Art.tenant(w)).classList.add('tenant');
      title = el('h2', '', panel, who(w) + ' wins the match');
      var score = el('div', 'score', panel);
      session.wins.forEach(function (n, p) {
        var row = el('div', 'row p' + p, score);
        svg(row, Art.symbol(p, 18)).classList.add('badge');
        el('b', '', row, who(p));
        var pots = el('span', 'pots', row);
        for (var i = 0; i < session.settings.rounds; i++) svg(pots, Art.icon(i < n ? 'bloom' : 'pot', 17));
        ariaLabel(pots, n + ' rounds won');
        el('span', 'points', row, points(session.scores[p]));
      });
      el('p', 'best', panel, 'Level reached: ' + ((session.match.level || 0) + 1) + '. Best on this device: ' + points(session.best) + (session.newBest ? ' (new!)' : ''));
      panelButtons(panel, [{ label: 'Rematch', act: 'rematch', cls: 'ink', fn: rematch },
        { label: 'Home', act: 'setup', fn: function () { if (ui.wall - ui.matchEndAt >= 600) quit(); } }]);
    } else if (ui.confirm) {
      var restart = ui.confirm === 'restart';
      title = el('h2', '', panel, (restart ? 'Restart this match?' : 'Leave this match?'));
      el('p', '', panel, 'Round wins will be lost.');
      panelButtons(panel, [
        { label: restart ? 'Restart match' : 'Go home', act: 'yes', cls: 'ink', fn: restart ? restartMatch : quit },
        { label: 'Keep playing', act: 'no', fn: function () {
          var play = ui.backToPlay;
          ui.confirm = null; ui.backToPlay = false;
          if (play) resume(); else renderChrome();
        } }]);
    } else if (ui.pauseReason === 'focus' || ui.pauseReason === 'blur') {
      var atStart = ui.screen === 'ready';
      panel.className = 'card focus';
      veil.className = 'clickable';
      title = el('h2', '', panel, atStart ? 'Click here to use the keyboard' : 'Paused. Click here to carry on.');
      var acts = [{ label: atStart ? 'Use the keyboard' : 'Carry on', act: 'resume', cls: 'ink', fn: resume }];
      if (!atStart) acts.push({ label: 'Home', act: 'quit', fn: function () { ui.confirm = 'quit'; ui.backToPlay = false; renderChrome(); } });
      panelButtons(panel, acts);
    } else {
      title = el('h2', '', panel, 'Paused');
      var list = [{ label: 'Resume', act: 'resume', cls: 'ink', fn: resume },
        { label: 'Restart match', act: 'restart', fn: function () { ui.confirm = 'restart'; ui.backToPlay = false; renderChrome(); } },
        { label: 'Home', act: 'quit', fn: function () { ui.confirm = 'quit'; ui.backToPlay = false; renderChrome(); } },
        { label: 'Landing shadow: ' + (settings.ghost ? 'on' : 'off'), act: 'ghost', cls: 'small', fn: toggleGhost }];
      list.push({ label: 'Controllers', act: 'controllers', cls: 'small', fn: function () { openControllers(null); } });
      if (session.settings.kind === 'keys') list.push({ label: 'Keys', act: 'keys', cls: 'small', fn: function () { openKeysSheet(null); } });
      else list.push({ label: 'Buttons', act: 'pads', cls: 'small', fn: function () { openPadsSheet(null); } });
      panelButtons(panel, list);
    }
    title.id = 'panelTitle';
  }

  function toggleGhost() {
    settings.ghost = !settings.ghost;
    saveSettings();
    session.mods.forEach(function (mod) { mod.dirty = true; });
    renderChrome();
    render(performance.now());
    var b = $('panel').querySelector('[data-act=ghost]');
    if (b) b.focus();
  }

  function fitArgs(w, h) {
    var s = session.settings;
    return { w: w, h: h, players: s.players, kind: s.kind, arr: s.arr, safe: safeArea(), item: s.goodies, long: longSide(), pads: settings.pads };
  }

  function renderSmall() {
    var w = layout.w, h = layout.h, n = session.settings.players;
    var turn = fitState(fitArgs(w, h)) === 'rotate';
    show($('turnPic'), turn);
    setText($('smallText'), turn ? 'Turn your phone ' + (h >= w ? 'sideways' : 'upright') :
      n > 2 ? COUNT_WORDS[n] + ' boards need a bigger screen. Use a tablet or a computer.' : 'Make this window bigger or turn the screen.');
  }

  // worked out from layout positions, so a shutter that is still sliding does not matter
  function clearUnderPanel() {
    var open = !$('veil').hidden;
    var pr = open ? $('panel').getBoundingClientRect() : null;
    session.mods.forEach(function (mod) {
      var text = mod.shutterText, hidden = false;
      if (open && layout) {
        var wr = mod.win.getBoundingClientRect(), flip = mod.root.classList.contains('flip');
        var y = text.offsetTop + FRAME, h = text.offsetHeight;
        var top = flip ? wr.bottom - y - h : wr.top + y;
        hidden = h > 0 && wr.left < pr.right && wr.right > pr.left && top < pr.bottom + 8 && top + h > pr.top;
      }
      var want = hidden ? 'hidden' : '';
      if (text.style.visibility !== want) text.style.visibility = want;
    });
  }

  function renderChrome() {
    if (!session || !session.match) return;
    renderBar();
    renderShutters();
    renderPanel();
    session.mods.forEach(function (mod) {
      show(mod.count, ui.screen === 'countdown' && !ui.paused);
      if (ui.screen === 'countdown') setText(mod.count, COUNT[ui.countStep][0]);
      setClass(mod.count, 'word', ui.screen === 'countdown' && ui.countStep === 3);
    });
    setClass($('stage'), 'is-paused', ui.paused);
    clearUnderPanel();
  }

  /* ================= layout on screen ================= */

  function safeArea() {
    var cs = window.getComputedStyle($('safe'));
    return {
      top: parseFloat(cs.paddingTop) || 0, right: parseFloat(cs.paddingRight) || 0,
      bottom: parseFloat(cs.paddingBottom) || 0, left: parseFloat(cs.paddingLeft) || 0
    };
  }

  function relayout(first) {
    if (!session) return;
    var stage = $('stage'), s = session.settings;
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    var old = layout;
    layout = solveLayout(fitArgs(w, h));
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var moved = !first && old && old.ok && (old.cell !== layout.cell || (old.w > old.h) !== (w > h) || old.arr !== layout.arr);

    place($('bar'), layout.bar);
    $('bar').className = (layout.barVertical ? 'vertical ' : '') + (layout.kind === 'keys' ? 'top' : 'strip');
    setClass($('mods'), 'small', !layout.ok);
    setClass($('bar'), 'away', !layout.ok);

    layout.modules.forEach(function (m) {
      var mod = session.mods[m.p], parts = m.parts;
      place(mod.root, m);
      setClass(mod.root, 'flip', m.flip && !session.settings.solo); // nobody sits behind the computer
      ['keys', 'flank', 'under', 'split'].forEach(function (a) { setClass(mod.root, 'arr-' + a, m.arr === a); });
      mod.arr = m.arr;
      mod.cell = m.cell;
      setClass(mod.root, 'tiny-cell', m.cell < 14);
      if (!layout.ok || !parts) return;
      show(mod.nextCanvas, !!parts.next);
      place(mod.head, parts.head);
      show(mod.tally, !!parts.tally);
      if (parts.tally) {
        place(mod.tally, parts.tally);
        mod.stats.forEach(function (node) { mod.tally.appendChild(node); });
        setClass(mod.tally, 'slim', parts.tally.w < 60);
      } else for (var k = mod.stats.length - 1; k >= 0; k--) mod.r2.insertBefore(mod.stats[k], mod.r2.firstChild);
      place(mod.awning, parts.awning);
      place(mod.win, parts.win);
      place(mod.sill, parts.sill);
      // the next previews, on whole device pixels
      var nw = parts.next.w, nh = Math.min(parts.next.h, 56);
      place(mod.nextCanvas, rect(parts.next.x, parts.next.y, nw, nh));
      mod.nextArt.resize(nw, nh, dpr);
      // whole device pixels per cell
      var cell = Math.max(1, Math.floor(m.cell * dpr)) / dpr;
      mod.board.resize(cell, dpr);
      mod.canvas.style.width = COLS * cell + 'px';
      mod.canvas.style.height = ROWS * cell + 'px';
      mod.awnSize = { w: parts.awning.w, h: parts.awning.h };
      paintAwning(mod);
      var box = Math.max(8, Math.min(18, Math.floor((parts.awning.w - 30) / 9) - 2));
      mod.root.style.setProperty('--box', box + 'px');
      mod.root.style.setProperty('--cell', m.cell + 'px');
      setClass(mod.root, 'thin-awning', parts.awning.w < 150);
      setClass(mod.root, 'tiny-awning', parts.awning.w < 122);
      if (mod.hints) {
        show(mod.hints, !!parts.hints);
        setClass(mod.root, 'no-hints', !parts.hints);
        if (parts.hints) {
          place(mod.hints, parts.hints);
          setClass(mod.hints, 'oneline', parts.hints.h < 90);
          setClass(mod.hints, 'narrow', parts.hints.w < 260);
        }
        labelKeys(mod);
      }
      if (mod.buttons.pad) {
        var split = m.arr === 'split';
        place(mod.buttons.pad, split ? rect(0, 0, m.w, m.h) : parts.pad);
        ['left', 'right'].forEach(function (name) {
          if (split) place(mod.buttons[name], parts[name]);
          else mod.buttons[name].style.cssText = '';
        });
        ['down', 'slam', 'turnl', 'turn', 'item'].forEach(function (name) {
          if (mod.buttons[name] && parts[name]) place(mod.buttons[name], parts[name]);
        });
      }
      mod.cache = {};
      mod.dirty = true;
    });

    if (!fx) fx = Art.createFx($('fx'));
    fx.resize(w, h, dpr);
    fx.clear();
    session.flights = [];
    $('fx').style.width = w + 'px';
    $('fx').style.height = h + 'px';

    if (!layout.ok) {
      releaseEverything();
      if (ui.screen !== 'ready' && ui.screen !== 'matchEnd') { ui.paused = true; ui.pauseReason = 'small'; ui.confirm = null; }
    } else if (moved && (ui.screen === 'play' || ui.screen === 'countdown')) {
      pause('moved');
    }
    panelKey = '';
    renderChrome();
    render(performance.now());
    if (layout.ok && layout.fallback && ui.screen === 'ready') {
      setText($('toast'), 'No room for boards ' + ARR_NAMES[layout.wanted] + ' here: they will be ' + ARR_NAMES[layout.arr] + '.');
      show($('toast'), true);
      session.toastUntil = ui.wall + 5000;
    } else show($('toast'), false);
  }

  var resizeTimer = null;
  function queueRelayout() {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      resizeTimer = null;
      if (session) {
        var st = $('stage');
        var cur = layout;
        if (!cur || cur.w !== st.clientWidth || cur.h !== st.clientHeight) relayout(false);
      } else renderSetup();
    }, 150);
  }

  /* ================= HUD: only write what changed ================= */

  function inFlight(p, kind) {
    var n = 0;
    session.flights.forEach(function (f) { if (f.to === p && f.kind === kind) n += f.n; });
    return n;
  }

  function fmtClock(ticks) {
    if (ticks < 600) return (Math.floor(ticks / 6) / 10).toFixed(1);
    var s = Math.ceil(ticks / 60);
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }

  function renderComing(mod) {
    var m = session.match, pl = m.players[mod.p], mode = m.mode, key = '', data = null;
    if (pl.alive && (mode === 'junk' || mode === 'potato')) {
      var rows = [];
      pl.queue.forEach(function (q) { for (var i = 0; i < q.rows; i++) rows.push(q.from); });
      var shown = Math.max(0, rows.length - inFlight(mod.p, 'junk'));
      rows = rows.slice(0, shown);
      var bomb = m.bomb && m.bomb.live && m.bomb.holder === mod.p && !inFlight(mod.p, 'bomb');
      if (bomb) { data = { bomb: Math.ceil(m.bomb.fuse / 60) }; key = 'b' + data.bomb; }
      else if (rows.length) { data = { rows: rows }; key = 'r' + rows.join(','); }
    }
    if (mod.cache.coming === key) return;
    mod.cache.coming = key;
    mod.coming.textContent = '';
    mod.coming.removeAttribute('title');
    if (!data) return;
    if (data.rows) {
      data.rows.slice(0, 8).forEach(function (from) {
        var box = el('i', 'box ' + (from === null ? 'from-bomb' : 'from' + from), mod.coming);
        el('i', 'tape', box);
      });
      if (data.rows.length > 8) el('b', 'many', mod.coming, String(data.rows.length));
      hoverText(mod.coming, data.rows.length + (data.rows.length === 1 ? ' row' : ' rows') + ' on the way');
    } else {
      var potato = el('span', 'potato', mod.coming);
      svg(potato, Art.icon('bomb', 24));
      el('b', '', potato, String(data.bomb));
      hoverText(mod.coming, 'You have the potato');
    }
  }

  // pranks: the one in force on the left of the awning, the one on its way on the right; never over the board
  function renderPranks(mod) {
    var m = session.match, pl = m.players[mod.p];
    var now = pl.alive ? pl.prank : null;
    var next = pl.alive && pl.prankNext && !inFlight(mod.p, 'prank') ? pl.prankNext : null;
    var key = (now ? now.id + (now.id === 'clunkers' ? now.left : '') : '') + '|' + (next ? next.id + next.from : '');
    if (mod.cache.coming !== key) {
      mod.cache.coming = key;
      mod.cache.bar = null;
      mod.bar = null;
      mod.coming.textContent = '';
      if (now) {
        var sign = el('span', 'sign ' + now.id, mod.coming);
        var top = el('span', 'sign-top', sign);
        svg(top, Art.icon(now.id, 15));
        el('b', '', top, PRANKS[now.id] + (now.id === 'clunkers' && now.left !== null ? ' ' + now.left : ''));
        if (now.end !== null && now.end !== undefined) mod.bar = el('i', 'shrink', el('span', 'track', sign));
        hoverText(sign, now.id === 'flip' ? 'Left and right are swapped' : PRANKS[now.id]);
      }
      if (next) {
        var wait = el('span', 'waiting from' + next.from, mod.coming);
        svg(wait, Art.icon(next.id, 17));
        svg(wait, Art.symbol(next.from, 11)).classList.add('badge', 'from' + next.from);
        hoverText(wait, PRANKS[next.id] + ' from ' + who(next.from) + ' is on its way');
      }
    }
    if (now && mod.bar) {
      var part = clamp(Math.round(100 * (now.end - m.tick) / Math.max(1, now.total)), 0, 100);
      if (mod.cache.bar !== part) {
        mod.cache.bar = part;
        mod.bar.style.transform = 'scaleX(' + part / 100 + ')';
      }
    }
  }

  function renderHud(mod) {
    var m = session.match, pl = m.players[mod.p], c = mod.cache;
    var wins = session.wins[mod.p], refit = false;
    var score = points(pl.score);
    if (c.score !== score) {
      refit = c.score === undefined || c.score.length !== score.length;
      c.score = score;
      mod.score.textContent = score;
    }
    var faster = session.fasterUntil > ui.clock;
    var level = (m.level || 0) + 1 + (faster ? '!' : '');
    if (c.level !== level) {
      c.level = level;
      refit = true;
      mod.levelNum.textContent = (m.level || 0) + 1;
      ariaLabel(mod.level, 'Level ' + ((m.level || 0) + 1));
      setClass(mod.level, 'is-faster', faster);
    }
    var have = pl.lives || 0, slots = Math.max(session.settings.lives, have);
    if (c.lives !== have + '/' + slots) {
      c.lives = have + '/' + slots;
      refit = true;
      mod.lives.textContent = '';
      for (var h = 0; h < slots; h++) svg(mod.lives, icon(h < have ? 'heart' : 'heartEmpty', 14));
      ariaLabel(mod.lives, have + (have === 1 ? ' life' : ' lives'));
      show(mod.lives, slots > 0);
    }
    if (mod.cherries) {
      var got = (pl.cherries || 0) % CHERRIES;
      if (c.cherries !== got) {
        c.cherries = got;
        mod.dots.forEach(function (d, i) { setClass(d, 'on', i < got); });
        ariaLabel(mod.cherries, got + ' of ' + CHERRIES + ' cherries');
      }
    }
    renderPocket(mod, pl);
    if (c.wins !== wins) {
      c.wins = wins;
      refit = true;
      mod.potSpans.forEach(function (span, i) { span.innerHTML = Art.icon(i < wins ? 'bloom' : 'pot', 17); });
      mod.potNum.textContent = wins + '/' + session.settings.rounds;
      ariaLabel(mod.pots, wins + ' of ' + session.settings.rounds + ' rounds won');
    }
    if (mod.tgt) {
      var t = pl.alive && pl.target !== null ? pl.target : -1;
      if (c.target !== t) {
        c.target = t;
        mod.tgtSym.textContent = '';
        if (t >= 0) svg(mod.tgtSym, Art.symbol(t, 15)).classList.add('badge', 'from' + t);
        hoverText(mod.tgt, t >= 0 ? 'Aiming at ' + who(t) : '');
      }
    }
    if (mod.clock && pl.clock !== null) {
      var text = fmtClock(Math.max(0, pl.clock));
      if (c.clock !== text) { c.clock = text; mod.clock.textContent = text; setClass(mod.clock, 'low', pl.clock < 600); }
    }
    var next = pl.next.join(',') + JSON.stringify(pl.nextGoods || '');
    if (c.next !== next) { c.next = next; mod.nextArt.draw(pl.alive ? pl.next.slice(0, settings.nexts) : [], pl.alive ? pl.nextGoods.slice(0, settings.nexts) : undefined); }
    if (refit) fitHead(mod);
    if (m.mode === 'pranks') renderPranks(mod);
    else renderComing(mod);
    var squeezing = mod.squeezeUntil > ui.clock && pl.alive && ui.screen === 'play' && !ui.paused;
    show(mod.squeeze, squeezing);
    if (mod.chips.length) {
      var mask = session.input.heldMask(mod.p);
      if (c.held !== mask) {
        c.held = mask;
        mod.chips.forEach(function (chip) { setClass(chip.node, 'on', (mask & chip.action) !== 0); });
      }
    }
  }

  function renderPocket(mod, pl) {
    var c = mod.cache, ready = ui.screen === 'ready';
    var pocket = pl.alive && pl.pocket ? pl.pocket : [];
    var key = pocket.join(',') + (ready ? '|r' : '');
    if (c.pocket === key) return;
    c.pocket = key;
    var first = GOODS[pocket[0]], second = GOODS[pocket[1]];
    var says = first ? 'Use ' + GOOD_NAMES[first].toLowerCase() + (second ? ', then ' + GOOD_NAMES[second].toLowerCase() : '') : 'No item yet';
    if (mod.buttons.item) {
      mod.itemBig.innerHTML = first ? icon(first, 28) : '';
      mod.itemSmall.innerHTML = second ? icon(second, 16) : '';
      setText(mod.itemLbl, ready ? 'Use item' : first ? GOOD_NAMES[first] : 'Item');
      setClass(mod.buttons.item, 'empty', !first && !ready);
      setClass(mod.buttons.item, 'none', !first);
      setClass(mod.buttons.item, 'ready', ready);
      ariaLabel(mod.buttons.item, who(mod.p) + ' use item. ' + says);
    }
    mod.chips.forEach(function (chip) {
      if (chip.name !== 'USE') return;
      chip.pic.innerHTML = first ? icon(first, 15) + (second ? icon(second, 11) : '') : icon('box', 13);
      setText(chip.word, ready ? 'Use item' : 'Item');
      setClass(chip.node, 'empty', !first && !ready);
      hoverText(chip.node, says);
    });
    if (mod.mini) {
      mod.mini.innerHTML = first ? icon(first, 15) + (second ? icon(second, 11) : '') : '';
      hoverText(mod.mini, says);
    }
  }

  // drop things from the head until what is left fits, the cherry counter first
  var SQUEEZE = ['nocherry', 'compact', 'shortlv', 'nobadge', 'noname', 'tinypots', 'notgt'];
  function fitHead(mod) {
    var head = mod.head;
    SQUEEZE.forEach(function (c) { head.classList.remove(c); });
    if (mod.level.parentNode === mod.r1) mod.r2.insertBefore(mod.level, mod.stats[0].nextSibling);
    function over() {
      if (head.scrollWidth > head.clientWidth + 1 || head.scrollHeight > head.clientHeight + 1) return true;
      return mod.rows.some(function (r) { return r.clientWidth > 0 && r.scrollWidth > r.clientWidth + 1; });
    }
    for (var i = 0; i < SQUEEZE.length && over(); i++) head.classList.add(SQUEEZE[i]);
    // the narrowest heads: the level goes up beside the lives
    if (mod.level.parentNode === mod.r2 && over()) mod.r1.appendChild(mod.level);
    setClass(mod.root, 'sym-away', head.classList.contains('nobadge'));
  }

  function render(now) {
    if (!session || !session.match || !layout || !layout.ok) return;
    var m = session.match;
    var view = m;
    if (ui.screen === 'ready') {
      view = Object.assign({}, m, { players: m.players.map(function (pl) { return Object.assign({}, pl, { piece: null }); }) });
    }
    session.mods.forEach(function (mod) {
      renderHud(mod);
      var pl = m.players[mod.p], pc = pl.piece;
      var sig = (view === m ? '' : 'ready|') + pl.boardRev + '|' + pl.state + '|' +
        (pc ? pc.type + ',' + pc.rot + ',' + pc.x + ',' + pc.y + (pc.tnt ? 't' : '') + (pc.good ? 'g' : '') : '') +
        '|' + (pl.prank ? pl.prank.id : '') + '|' + (pl.alive ? 1 : 0) + '|' + (m.tick < pl.shieldUntil ? 's' : '');
      if (mod.dirty || mod.animating || mod.sig !== sig) {
        mod.sig = sig;
        mod.dirty = false;
        mod.animating = !!mod.board.draw(view, mod.p, now, { ghost: settings.ghost });
      }
    });
    if (fx) {
      if (session.fxLive || session.flights.length) session.fxLive = !!fx.draw(now);
    }
  }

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
    var a = session.mods[from], b = session.mods[to];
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

  // a collected goodie flies from its cell to where it is kept
  function flyGood(ev, now) {
    var mod = session.mods[ev.p];
    if (!mod || !layout || !layout.ok || !fx) return;
    var sr = $('stage').getBoundingClientRect(), box = mod.canvas.getBoundingClientRect();
    var cell = box.width / COLS, flip = mod.root.classList.contains('flip');
    var name = GOODS[ev.kind];
    var home = name === 'cherry' ? mod.cherries : name === 'heart' ? mod.lives : mod.buttons.item || mod.head;
    var to = home && home.offsetWidth ? home.getBoundingClientRect() : mod.head.getBoundingClientRect();
    var x = (ev.x + 0.5) * cell, y = (ev.y - Engine.HIDDEN + 0.5) * cell;
    fx.fly({
      x0: (flip ? box.right - x : box.left + x) - sr.left, y0: (flip ? box.bottom - y : box.top + y) - sr.top,
      x1: to.left + to.width / 2 - sr.left, y1: to.top + to.height / 2 - sr.top,
      kind: 'good', id: ev.kind, n: 1, player: ev.p, now: now
    });
    session.fxLive = true;
  }

  function handle(events, now) {
    if (!events.length) return;
    var m = session.match;
    session.mods.forEach(function (mod) {
      mod.board.onEvents(events, mod.p, now);
      mod.dirty = true;
    });
    events.forEach(function (ev) {
      var p = ev.p;
      switch (ev.type) {
        case 'move': if (ev.dx) Sound.play('move'); break;
        case 'turn': Sound.play('turn'); break;
        case 'lock': Sound.play('lock'); break;
        case 'slam': Sound.play('slam'); break;
        case 'clear': Sound.play('clear', ev.n); break;
        case 'attack':
          if (ev.p !== null && ev.to !== undefined) session.lastHit[ev.to] = ev.p;
          if (ev.kind === 'junk') {
            Sound.play('throw');
            fly(p, ev.to, 'junk', ev.amount, undefined, now);
            say(who(p) + (ev.back ? ' sent back ' : ' sent ') + ev.amount + (ev.amount === 1 ? ' row' : ' rows') + ' to ' + who(ev.to) + '.');
          } else if (ev.kind === 'prank') {
            Sound.play('prank');
            fly(p, ev.to, 'prank', 1, ev.id, now);
            say(who(p) + ' sent ' + PRANKS[ev.id] + ' to ' + who(ev.to) + '.');
          } else if (ev.kind === 'steal') {
            Sound.play('steal');
            fly(ev.to, p, 'steal', 1, undefined, now);
            say(who(p) + ' stole ' + Math.round(ev.amount / 60) + ' seconds from ' + who(ev.to) + '.');
          } else if (ev.kind === 'bomb') {
            Sound.play('throw');
            fly(p, ev.to, 'bomb', 1, undefined, now);
            say(who(ev.to) + ' has the potato.');
          }
          break;
        case 'prankStart':
          if (ev.id === 'flip') say(who(p) + ': left and right are swapped.');
          break;
        case 'bombNew': Sound.play('prank'); say(who(p) + ' has the potato.'); break;
        case 'good':
          Sound.play(GOODS[ev.kind] === 'cherry' ? 'cherry' : 'item');
          flyGood(ev, now);
          if (GOODS[ev.kind] !== 'cherry') say(who(p) + ' got a ' + GOOD_NAMES[GOODS[ev.kind]].toLowerCase() + '.');
          break;
        case 'use':
          Sound.play(GOODS[ev.kind] === 'umbrella' ? 'shield' : 'use');
          say(who(p) + ' used the ' + GOOD_NAMES[GOODS[ev.kind]].toLowerCase() + '.');
          break;
        case 'blocked': Sound.play('shield'); break;
        case 'blast': Sound.play('blast'); break;
        case 'lifeUp': Sound.play('lifeUp'); say(who(p) + ' gets a life.'); break;
        case 'lifeLost': playSkit(culprit(p), p); Sound.play('lifeLost'); say(who(p) + ' lost a life.'); break;
        case 'levelUp': session.fasterUntil = ui.clock + 1200; say('Faster! Level ' + (ev.level + 1) + '.'); break;
        case 'junkLand': Sound.play('drop'); break;
        case 'boom': Sound.play('boom'); say('Boom! ' + who(p) + ' gets ' + ev.rows + ' rows.'); break;
        case 'squeezeStart':
          session.mods.forEach(function (mod) { mod.squeezeUntil = ui.clock + 3000; });
          say('Squeeze! The floor is rising.');
          break;
        case 'out': Sound.play('out'); say(who(p) + ' is out.'); renderShutters(); break;
      }
    });
    // one warning beat a second in the last moments
    if (m.bomb && m.bomb.live && m.bomb.fuse <= 300 && m.bomb.fuse % 60 === 0) Sound.play('tick');
  }

  /* ================= the loop ================= */

  function tickOnce(now) {
    var inputs = [], m = session.match;
    for (var i = 0; i < m.players.length; i++) inputs.push(session.input.take(i));
    if (session.settings.solo) {
      inputs[0] = { held: inputs[0].held | inputs[1].held, pressed: inputs[0].pressed | inputs[1].pressed }; // both key sets are yours
      session.brain.level = session.settings.cpu;
      inputs[1] = window.RowdyBot.think(m, 1, session.brain);
    }
    var events = Engine.step(m, inputs);
    handle(events, now);
    if (m.mode === 'thief' && m.tick % 60 === 0 && m.players.some(function (pl) { return pl.alive && pl.clock < 600; })) Sound.play('tick');
    if (m.mode === 'potato' && m.bomb && m.bomb.live && m.bomb.fuse <= 300 && m.bomb.fuse > 0 && m.bomb.fuse % 60 === 0) Sound.play('tick');
    if (m.over) endRound();
  }

  function advance(dt, now) {
    ui.wall += dt;
    if (!session) return;
    flushSpeech();
    if (session.toastUntil && ui.wall > session.toastUntil) { session.toastUntil = 0; show($('toast'), false); }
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
    } else if (screen === 'play') {
      ui.acc += dt;
      while (ui.screen === 'play' && ui.acc >= STEP - 0.01) {
        ui.acc -= STEP;
        tickOnce(now);
      }
    } else if (screen === 'roundEnd') {
      var before = Math.ceil((3000 - ui.phaseT) / 1000);
      ui.phaseT += dt;
      if (ui.phaseT >= 3000) { newRound(); startCountdown(); }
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

  /* ================= keys and window events ================= */

  function onKey(e, down) {
    if (ui.screen === 'setup' || !session) return 'pass';
    var code = e.code;
    var panelOpen = ui.paused || ui.screen === 'matchEnd' || (layout && !layout.ok);
    if (code === 'Escape' || code === 'KeyP') {
      if (down && !e.repeat) {
        Sound.unlock();
        if (ui.paused) {
          if (ui.confirm) { ui.confirm = null; renderChrome(); }
          else resume();
        } else if (ui.screen !== 'ready' && ui.screen !== 'matchEnd') pause('user');
      }
      return 'eaten';
    }
    if (down) Sound.unlock();
    var onButton = document.activeElement && document.activeElement.tagName === 'BUTTON';
    var activates = code === 'Enter' || code === 'NumpadEnter' || code === 'Space';
    if (panelOpen) {
      if (ui.screen === 'matchEnd' && activates && ui.wall - ui.matchEndAt < 600) return 'eaten';
      return 'pass';
    }
    // someone tabbed to a button before the game: let Enter and Space work it
    if (ui.screen === 'ready' && onButton && activates) return 'pass';
    return undefined;
  }

  function wireWindow() {
    var stage = $('stage');
    // registered before any game listens, so the sheet always sees a key first
    window.addEventListener('keydown', sheetKeyDown, true);
    window.addEventListener('keyup', sheetKeyUp, true);
    $('sheet').addEventListener('pointerdown', function (e) { if (e.target === this) closeSheet(); });
    function block(e) { e.preventDefault(); }
    ['touchstart', 'touchmove'].forEach(function (t) { stage.addEventListener(t, block, { passive: false }); });
    ['gesturestart', 'dblclick', 'contextmenu', 'selectstart', 'dragstart'].forEach(function (t) { stage.addEventListener(t, block); });

    // a panel that says "click here" means anywhere on it
    $('veil').addEventListener('pointerup', function (e) {
      if (this.className === 'clickable' && !(e.target.closest && e.target.closest('button'))) {
        try { window.focus(); } catch (err) { /* not allowed */ }
        resume();
      }
    });
    onPress($('tooSmall').querySelector('button'), quit);

    window.addEventListener('blur', function () {
      swallowUp = null;
      cancelCapture('Nothing changed: the window lost the keyboard.');
      releaseEverything();
      if (session && session.settings.kind === 'keys') pause(ui.screen === 'ready' ? 'focus' : 'blur');
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelCapture(); releaseEverything(); pause('hidden'); }
    });
    window.addEventListener('pagehide', function () { releaseEverything(); pause('hidden'); });
    window.addEventListener('resize', queueRelayout);
    window.addEventListener('orientationchange', queueRelayout);
    if (window.ResizeObserver) new window.ResizeObserver(queueRelayout).observe(stage);

    // first pointer anywhere tells us what people are holding
    window.addEventListener('pointerdown', function (e) {
      Sound.unlock();
      if (!chosen.kind && ui.screen === 'setup' && (e.pointerType === 'touch' || e.pointerType === 'mouse')) {
        var kind = e.pointerType === 'touch' ? 'touch' : 'keys';
        chosen.kind = true;
        var onKindControl = e.target.closest && e.target.closest('input[name="kind"], label');
        if (kind !== settings.kind && !onKindControl) { settings.kind = kind; renderSetup(); }
      }
    }, true);
    window.addEventListener('keydown', function () { Sound.unlock(); });

    var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    function applyMotion() {
      var on = !!(motion && motion.matches);
      Art.setReducedMotion(on);
      setClass(document.body, 'reduced', on);
    }
    if (motion) {
      if (motion.addEventListener) motion.addEventListener('change', applyMotion);
      else if (motion.addListener) motion.addListener(applyMotion);
    }
    applyMotion();
  }

  /* ================= restore and test hooks ================= */

  function validMatch(m, players) {
    return !!m && m.v === 1 && Array.isArray(m.players) && m.players.length === players &&
      Engine.MODES.indexOf(m.mode) >= 0 && typeof m.tick === 'number' &&
      m.players.every(function (p) {
        return p && Array.isArray(p.board) && p.board.length === Engine.W * Engine.H && Array.isArray(p.links) && p.links.length === Engine.W * Engine.H &&
          Array.isArray(p.queue) && Array.isArray(p.next) && p.stats && Array.isArray(p.pocket) && Array.isArray(p.goods);
      });
  }

  function loadMatch(m) {
    if (!session || !validMatch(m, session.settings.players)) return false;
    session.match = copy(m);
    session.settings.mode = m.mode;
    session.flights = [];
    if (fx) fx.clear();
    session.mods.forEach(function (mod) { mod.cache = {}; mod.dirty = true; mod.squeezeUntil = 0; });
    ui.paused = false; ui.confirm = null;
    releaseEverything();
    setScreen('play');
    render(performance.now());
    if (session.match.over) endRound();
    return true;
  }

  function snapshot() {
    return copy({
      v: 1, settings: settings, screen: ui.screen, stage: session ? session.settings : null,
      wins: session ? session.wins : [], scores: session ? session.scores : [], round: session ? session.round : 0,
      match: session ? session.match : null
    });
  }

  function restore(data) {
    try {
      if (!data || data.v !== 1) return;
      takeSettings(data.settings);
      var s = data.stage;
      if (data.screen === 'setup' || !s || [2, 3, 4].indexOf(s.players) < 0 || (s.kind !== 'keys' && s.kind !== 'touch')) return;
      if (Engine.MODES.indexOf(s.mode) < 0 || [1, 2, 3, 5].indexOf(s.rounds) < 0 || !Array.isArray(s.easy)) return;
      if (!validCast(s.cast) || !validTheme(s.theme)) return;
      if (s.keys) s.keys = Input.cleanSets(s.keys);
      if (!validMatch(data.match, s.players) || !Array.isArray(data.wins) || data.wins.length !== s.players) return;
      Engine.hash(data.match);
      openStage(copy(s));
      session.wins = data.wins.map(function (n) { return n | 0; });
      session.round = Math.max(0, (data.round | 0) - 1);
      if (Array.isArray(data.scores) && data.scores.length === s.players) session.scores = data.scores.map(function (n) { return n | 0; });
      newRound();
      session.match = copy(data.match);
      var screen = ['ready', 'countdown', 'play', 'roundEnd', 'matchEnd'].indexOf(data.screen) >= 0 ? data.screen : 'ready';
      if (screen === 'countdown') screen = 'play';
      if (screen === 'matchEnd' && session.match.winner === null) screen = 'ready';
      ui.paused = false;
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

  /* ================= start ================= */

  function start(data) {
    loadSettings();
    if (!chosen.kind) {
      settings.kind = window.matchMedia && window.matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys';
    }
    if (!chosen.rounds) settings.rounds = settings.players === 2 ? 3 : 2;
    applyLook();
    Sound.setMuted(settings.muted);
    buildSetup();
    speak();
    wireWindow();
    renderSetup();
    readLayoutMap();
    if (TESTING) { installTestHook(); settings.skits = window.__ROWDY_SKITS__ === true; }
    count('/');
    restore(data);
    window.requestAnimationFrame(frame);
  }

  try {
    var hot = window.claude && window.claude.hot;
    if (hot && hot.snapshot) hot.snapshot(snapshot);
    if (hot && hot.ready) hot.ready(start);
    else start((hot && hot.data) || {});
  } catch (e) {
    errors.push(String(e && e.message));
    throw e;
  }
})();
