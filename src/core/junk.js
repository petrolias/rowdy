/* Junk: rows waiting to fall on a player, and how they land. One row is one cell short of the width,
 * made of short things that fall from the top, with one gap. */
(function () {
  'use strict';

  function add(K) {
    var junkMaxWidth = K.common.junkMaxWidth, H = K.H, HIDDEN = K.HIDDEN, RIGHT_LINK = 2, LEFT_LINK = 8;

    function queuedRows(player) {
      var n = 0;
      for (var i = 0; i < player.queue.length; i++) n += player.queue[i].rows;
      return n;
    }

    function queueJunk(player, rows, from, ready) {
      player.queue.push({ rows: rows, from: from, ready: ready });
    }

    function overflow(player) {
      player.motion.doomed = true;
    }

    // Where a thing of this width comes to rest when it falls from the top with its left end in column x.
    function restRow(player, x, width) {
      var W = K.W;
      for (var y = 0; y < H; y++) {
        for (var i = 0; i < width; i++) if (player.board[y * W + x + i] !== 0) return y - 1;
      }
      return H - 1;
    }

    function wouldFill(player, x, y, width) {
      var W = K.W;
      for (var i = 0; i < W; i++) if ((i < x || i >= x + width) && player.board[y * W + i] === 0) return false;
      return true;
    }

    // One thing falls on the pile. It never completes a row (it loses its last cell instead)
    // and never stops above the window: then the pile is over the top.
    function throwThing(player, code, x, width, cells) {
      var W = K.W, y = restRow(player, x, width);
      var roof = HIDDEN + (player.ceiling || 0);
      while (width > 0 && y >= roof && wouldFill(player, x, y, width)) y = restRow(player, x, --width);
      if (!width) return;
      if (y < roof) { overflow(player); return; }
      for (var i = 0; i < width; i++) {
        var c = y * W + x + i;
        player.board[c] = code;
        player.links[c] = (i > 0 ? LEFT_LINK : 0) | (i < width - 1 ? RIGHT_LINK : 0);
        player.goods[c] = 0;
        cells.push([x + i, y]);
      }
      player.stats.cellsAdded += width;
      player.boardRev++;
    }

    // [x, width] of the things of one row: everything but one gap, in widths of 1 to junkMaxWidth
    function rowThings(player) {
      var W = K.W, gap = K.randomInt(player, 'rngHole', W), things = [];
      [[0, gap], [gap + 1, W]].forEach(function (part) {
        var widths = [], left = part[1] - part[0], x = part[0];
        while (left > 0) {
          var w = Math.min(left, junkMaxWidth);
          if (left - w === 1 && w > 2) w--;
          widths.push(w);
          left -= w;
        }
        K.shuffle(widths, player, 'rngHole').forEach(function (width) {
          things.push([x, width]);
          x += width;
        });
      });
      return K.shuffle(things, player, 'rngHole');
    }

    // Ready junk falls, oldest first, a few rows at most. A blast (from null) ignores that limit.
    function dropJunk(match, player, events) {
      var budget = K.RULES[match.mode].dropAtOnce(), waiting = [];
      for (var i = 0; i < player.queue.length; i++) {
        var entry = player.queue[i];
        var fromBlast = entry.from === null;
        var rows = entry.ready > match.tick ? 0 : fromBlast ? entry.rows : Math.min(entry.rows, budget);
        if (rows > 0) {
          var cells = [];
          for (var k = 0; k < rows; k++) {
            rowThings(player).forEach(function (thing) {
              if (!player.motion.doomed) throwThing(player, fromBlast ? K.BLAST_JUNK : K.JUNK_BASE + entry.from, thing[0], thing[1], cells);
            });
          }
          if (!fromBlast) budget -= rows;
          entry.rows -= rows;
          player.stats.landed += rows;
          events.push({ type: 'junkLand', p: player.id, rows: rows, from: entry.from, cells: cells });
        }
        if (entry.rows > 0) waiting.push(entry);
      }
      player.queue = waiting;
    }

    K.queuedRows = queuedRows;
    K.queueJunk = queueJunk;
    K.overflow = overflow;
    K.dropJunk = dropJunk;
  }

  var RowdyCore = globalThis.RowdyCore = globalThis.RowdyCore || {};
  RowdyCore.junk = add;
})();
