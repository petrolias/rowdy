/* Together layout: one shared window and one module per player around it. Pure: numbers in, rectangles out. */
(function () {
  'use strict';

  var Layout = typeof window !== 'undefined' ? window.RowdyLayout : require('./layout.js');
  var rect = Layout.rect, FRAME = Layout.FRAME, ROWS = Layout.ROWS;

  // upright touch, full width: head, next and pocket on one line, buttons in two rows
  function uprightParts(iw, pocket, row) {
    var next = 52, pw = pocket ? 156 : 0;
    var parts = { head: rect(0, 0, iw - next - pw - 8, 48), next: rect(iw - next - pw - 4, 2, next, 44) };
    if (pocket) parts.pocket = rect(iw - pw, 0, pw, 48);
    var unit = Math.floor((iw - 2 * 8) / 3), y1 = 56, y2 = 56 + row + 8;
    parts.turnl = rect(0, y1, unit, row);
    parts.turn = rect(unit + 8, y1, unit, row);
    parts.slam = rect(2 * (unit + 8), y1, iw - 2 * (unit + 8), row);
    parts.pad = rect(0, y2, 2 * unit + 8, row);
    parts.down = rect(2 * (unit + 8), y2, iw - 2 * (unit + 8), row);
    return parts;
  }

  // upright touch, half width (three or four people): pocket under the head, buttons in two rows
  function uprightHalfParts(mw, pocket, row) {
    var parts = { head: rect(0, 0, mw - 56, 40), next: rect(mw - 52, 2, 52, 36) };
    var y = 44;
    if (pocket) { parts.pocket = rect(0, y, Math.min(156, mw), 44); y += 48; }
    var unit = Math.floor((mw - 2 * 8) / 3);
    parts.turnl = rect(0, y, unit, row);
    parts.turn = rect(unit + 8, y, unit, row);
    parts.slam = rect(2 * (unit + 8), y, mw - 2 * (unit + 8), row);
    parts.pad = rect(0, y + row + 8, 2 * unit + 8, row);
    parts.down = rect(2 * (unit + 8), y + row + 8, mw - 2 * (unit + 8), row);
    return parts;
  }

  // a side column module, as Together for two has always had it
  function sideParts(cw, availH, touch, pocket) {
    var head = 52;
    var parts = { head: rect(0, 0, cw - 68, head), next: rect(cw - 64, 2, 64, head - 4) };
    var y = head + 4, keys = 99;
    if (pocket) { parts.pocket = rect(Math.max(0, Math.floor((cw - 172) / 2)), y, Math.min(172, cw), 48); y += 56; }
    if (touch) {
      keys = Math.min(86, Math.floor((availH - y - 2 * 8) / 3));
      var half = Math.floor((cw - 8) / 2), y3 = availH - keys, y2 = y3 - keys - 8, y1 = y2 - keys - 8;
      parts.turnl = rect(0, y1, half, keys); parts.turn = rect(half + 8, y1, cw - half - 8, keys);
      parts.slam = rect(0, y2, half, keys); parts.down = rect(half + 8, y2, cw - half - 8, keys);
      parts.pad = rect(0, y3, cw, keys);
    } else if (availH - y >= 96) parts.hints = rect(0, availH - 96, cw, 96);
    return { parts: parts, keys: keys };
  }

  // a side module stacked with another one (three or four people): shorter head, buttons in two rows
  function sideStackParts(cw, mh, touch, pocket) {
    var tiny = mh < 190, headH = tiny ? 28 : 40;
    var parts = { head: rect(0, 0, cw - 56, headH), next: rect(cw - 52, 2, 52, headH - 4) };
    var y = headH + 4, keys = 99;
    if (pocket) {
      var ph = tiny ? 32 : 44;
      parts.pocket = rect(Math.max(0, Math.floor((cw - 156) / 2)), y, Math.min(156, cw), ph);
      y += ph + 4;
    }
    if (touch) {
      keys = Math.min(86, Math.floor((mh - y - 8) / 2));
      var unit = Math.floor((cw - 3 * 8) / 4), y1 = mh - 2 * keys - 8, y2 = mh - keys;
      parts.turnl = rect(0, y1, unit, keys);
      parts.turn = rect(unit + 8, y1, unit, keys);
      parts.slam = rect(2 * (unit + 8), y1, unit, keys);
      parts.down = rect(3 * (unit + 8), y1, cw - 3 * (unit + 8), keys);
      parts.pad = rect(0, y2, cw, keys);
    } else if (mh - y >= 52) parts.hints = rect(0, y, cw, mh - y);
    return { parts: parts, keys: keys };
  }

  // a phone held sideways, one person: held like a console. Arrows under the left thumb, turns under the right.
  function consoleParts(iw, cw, mh, pocket) {
    var next = 52, gap = 8, x = iw - cw, half = Math.floor((cw - gap) / 2);
    var turns = Math.min(140, Math.round((mh - next - 3 * gap) * 0.42));
    var keys = Math.min(92, Math.floor((mh - next - 3 * gap - turns) / 2));
    var y1 = mh - turns, y2 = y1 - keys - gap, y3 = y2 - keys - gap;
    var parts = { head: rect(0, 0, cw, next), next: rect(iw - 64, 0, 64, next - 4),
      pad: rect(0, y1, cw, turns), turnl: rect(x, y1, half, turns), turn: rect(x + half + gap, y1, cw - half - gap, turns),
      down: rect(x, y2, cw, keys), slam: rect(x, y3, cw, keys) };
    if (pocket) parts.pocket = rect(Math.max(0, Math.floor((cw - 172) / 2)), next + gap, Math.min(172, cw), 48);
    return { parts: parts, keys: Math.min(keys, turns) };
  }

  // upright phones: face to face with the window between. Everything else: columns at the sides.
  function solveTogether(o) {
    var safe = o.safe || { top: 0, right: 0, bottom: 0, left: 0 }, touch = o.kind === 'touch', pocket = o.item !== false;
    var cols = o.cols || 14, w = o.w, h = o.h, n = Math.max(1, Math.min(4, o.players || 2));
    var l = Math.max(8, safe.left), r = Math.max(8, safe.right), t = Math.max(8, safe.top), b = Math.max(8, safe.bottom);
    var upright = touch && h > w;
    var modules = [], bar, vertical = false, cell, area, row = 0, keys = 99;

    function cellFor(width, height) { return Math.min(36, Math.floor((width - 2 * FRAME) / cols), Math.floor((height - 24 - 10 - 2 * FRAME) / ROWS)); }
    function add(p, m, flip, parts) {
      m.p = p; m.flip = !!flip; m.arr = 'together'; m.cell = cell; m.parts = parts;
      modules.push(m);
    }

    if (upright) {
      var iw = w - l - r;
      row = h >= 700 ? 62 : 50;
      if (n <= 2) {
        var ch = 48 + 8 + 2 * row + 8;
        area = n === 2 ? rect(l + 48, t + ch + 6, iw - 48, h - t - b - 2 * ch - 12)
          : rect(l + 48, t + 6, iw - 48, h - t - b - ch - 12);
        cell = cellFor(area.w, area.h);
        bar = rect(l, area.y, 44, area.h);
        vertical = true;
        if (n === 2) {
          [1, 0].forEach(function (i) { // player 1 sits on the other side, upside down
            var p = i === 1 ? 0 : 1;
            add(p, rect(l, p === 0 ? h - b - ch : t, iw, ch), p === 1, uprightParts(iw, pocket, row));
          });
        } else add(0, rect(l, h - b - ch, iw, ch), false, uprightParts(iw, pocket, row));
      } else {
        row = h >= 700 ? 48 : 42;
        var ch2 = (pocket ? 92 : 44) + 2 * row + 8, mw = Math.floor((iw - 8) / 2);
        area = rect(l + 48, t + ch2 + 6, iw - 48, h - t - b - 2 * ch2 - 12);
        cell = cellFor(area.w, area.h);
        bar = rect(l, area.y, 44, area.h);
        vertical = true;
        var bottom = n === 3 ? [0, 2] : [0, 3], top = n === 3 ? [1] : [1, 2];
        bottom.forEach(function (p, i) {
          add(p, rect(l + i * (mw + 8), h - b - ch2, mw, ch2), false, uprightHalfParts(mw, pocket, row));
        });
        top.forEach(function (p, i) {
          var x = top.length === 1 ? l + Math.floor((iw - mw) / 2) : l + i * (mw + 8);
          add(p, rect(x, t, mw, ch2), true, uprightHalfParts(mw, pocket, row));
        });
      }
    } else if (touch && n === 1 && h < 600) {
      bar = rect(l, t, w - l - r, 44);
      var under = bar.y + bar.h + 4, room = h - under - b;
      cell = cellFor(w - l - r - 2 * 150 - 16, room);
      var col = Math.min(200, Math.floor((w - l - r - cols * Math.max(1, cell) - 2 * FRAME - 16) / 2));
      var held = consoleParts(w - l - r, col, room, pocket);
      keys = held.keys;
      area = rect(l, under, w - l - r, room);
      add(0, area, false, held.parts);
    } else {
      bar = rect(0, 0, w, 44 + safe.top);
      if (touch) bar = rect(l, t, w - l - r, 44);
      var topY = bar.y + bar.h + 4, availH = h - topY - b;
      var sides = n === 1 ? [[0], []] : n === 2 ? [[0], [1]] : n === 3 ? [[0, 2], [1]] : [[0, 2], [1, 3]];
      var colMin = n >= 3 ? 176 : 190, sideCols = n === 1 ? 1 : 2;
      cell = cellFor(w - l - r - sideCols * colMin - 16, availH);
      var bw = cols * Math.max(1, cell) + 2 * FRAME;
      var cw = Math.min(n >= 3 ? 240 : 320, Math.floor((w - l - r - bw - 16) / sideCols));
      area = rect(l, topY, w - l - r, availH);
      sides.forEach(function (list, side) {
        var count = list.length;
        if (!count) return;
        var mh = Math.floor((availH - 8 * (count - 1)) / count);
        list.forEach(function (p, i) {
          var x = side === 0 ? Math.max(l, Math.floor((w - bw) / 2) - 8 - cw)
            : Math.min(w - r - cw, Math.ceil((w + bw) / 2) + 8);
          if (n === 1) x = l;
          var made = count > 1 ? sideStackParts(cw, mh, touch, pocket) : sideParts(cw, mh, touch, pocket);
          if (touch) keys = Math.min(keys, made.keys);
          add(p, rect(x, topY + i * (mh + 8), cw, mh), false, made.parts);
        });
      });
    }
    modules.sort(function (a, c) { return a.p - c.p; });
    var bwidth = cols * Math.max(1, cell) + 2 * FRAME, bheight = ROWS * Math.max(1, cell) + 2 * FRAME;
    var wx;
    if (upright) wx = Math.floor(area.x + (area.w - bwidth) / 2);
    else if (n === 1 && !(touch && h < 600)) {
      var startX = modules[0].x + modules[0].w + 16;
      wx = Math.floor(startX + Math.max(0, (w - r - startX - bwidth) / 2));
    } else wx = Math.floor((w - bwidth) / 2);
    var wy = area.y + Math.max(0, Math.floor((area.h - bheight - 34) / 2));
    var shared = rect(wx, wy, bwidth, bheight + 34);
    shared.parts = { awning: rect(0, 0, bwidth, 24), win: rect(0, 24, bwidth, bheight), sill: rect(0, 24 + bheight, bwidth, 10) };
    var ok = cell >= 10 && (!touch || (upright ? row >= 42 && w >= 300 : keys >= 40));
    return { ok: ok, kind: touch ? 'touch' : 'keys', arr: 'together', cell: cell, w: w, h: h, bar: bar, barVertical: vertical, modules: modules, shared: shared, wanted: 'together', fallback: false };
  }

  var RowdyTogetherLayout = { solveTogether: solveTogether };
  if (typeof globalThis !== 'undefined') globalThis.RowdyTogetherLayout = RowdyTogetherLayout;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyTogetherLayout;
})();
