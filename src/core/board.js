/* The board: cells, rows, and the seeded numbers. A "field" is anything with board, links, goods and boardRev
 * (a player, or the shared window of Together, which also has cols). */
(function () {
  'use strict';

  function add(K) {
    var H = K.H, DOWN = 4, UP = 1;

    function colsOf(field) { return field.cols || K.W; }

    function collides(field, type, rot, x, y) {
      var cells = K.cellsRef(type, rot), board = field.board, W = colsOf(field);
      for (var i = 0; i < cells.length; i++) {
        var cx = x + cells[i][0], cy = y + cells[i][1];
        if (cx < 0 || cx >= W || cy < 0 || cy >= H || board[cy * W + cx] !== 0) return true;
      }
      return false;
    }

    // mulberry32 with its state kept in holder[key], so it survives JSON.
    function random(holder, key) {
      var a = (holder[key] + 0x6D2B79F5) >>> 0;
      holder[key] = a;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    function randomInt(holder, key, n) { return Math.floor(random(holder, key) * n); }

    function shuffle(list, holder, key) {
      for (var i = list.length - 1; i > 0; i--) {
        var j = randomInt(holder, key, i + 1), t = list[i];
        list[i] = list[j];
        list[j] = t;
      }
      return list;
    }

    function solidRowCount(field) {
      var n = 0, W = colsOf(field);
      while (n < H && field.board[(H - 1 - n) * W] === K.SOLID) n++;
      return n;
    }

    // the highest row with something in it; H when the board is empty
    function topRow(field) {
      var board = field.board;
      for (var i = 0; i < board.length; i++) if (board[i] !== 0) return Math.floor(i / colsOf(field));
      return H;
    }

    function fullRows(field) {
      var rows = [], W = colsOf(field);
      for (var y = 0; y < H; y++) {
        var full = true;
        for (var x = 0; x < W; x++) {
          var v = field.board[y * W + x];
          if (v === 0 || v === K.SOLID) { full = false; break; }
        }
        if (full) rows.push(y);
      }
      return rows;
    }

    function cutLinks(field, y, bit) {
      var W = colsOf(field);
      if (y < 0 || y >= H) return;
      for (var x = 0; x < W; x++) field.links[y * W + x] &= ~bit;
    }

    function removeRows(field, rows, stats) {
      var W = colsOf(field), i, x, y;
      for (i = 0; i < rows.length; i++) {
        cutLinks(field, rows[i] - 1, DOWN);
        cutLinks(field, rows[i] + 1, UP);
      }
      var board = [], links = [], goods = [];
      for (i = 0; i < rows.length * W; i++) { board.push(0); links.push(0); goods.push(0); }
      for (y = 0; y < H; y++) {
        var gone = rows.indexOf(y) >= 0; // a bombed row need not be full
        for (x = 0; x < W; x++) {
          var c = y * W + x;
          if (gone) {
            if (field.board[c] !== 0) stats.cellsRemoved++;
            continue;
          }
          board.push(field.board[c]);
          links.push(field.links[c]);
          goods.push(field.goods[c]);
        }
      }
      field.board = board;
      field.links = links;
      field.goods = goods;
      field.boardRev++;
    }

    // Put one row so that it ends up at y = at-1, pushing everything above it up by one.
    // Returns how many filled cells were pushed out of the top.
    function insertRow(field, at, values, stats) {
      var W = colsOf(field), lost = 0, x;
      for (x = 0; x < W; x++) if (field.board[x] !== 0) lost++;
      cutLinks(field, at - 1, DOWN);
      cutLinks(field, at, UP);
      var blank = values.map(function () { return 0; });
      [['board', values], ['links', blank], ['goods', blank]].forEach(function (part) {
        var list = field[part[0]];
        list.splice(0, W);
        Array.prototype.splice.apply(list, [(at - 1) * W, 0].concat(part[1]));
      });
      cutLinks(field, 0, UP);
      for (x = 0; x < W; x++) if (values[x] !== 0) stats.cellsAdded++;
      stats.cellsRemoved += lost;
      field.boardRev++;
      return lost;
    }

    // Empty everything above the solid rows and the few rows resting on them.
    function sweep(field, keepRows, stats) {
      var keep = Math.max(0, H - solidRowCount(field) - keepRows), W = colsOf(field);
      for (var c = 0; c < keep * W; c++) {
        if (field.board[c] !== 0) stats.cellsRemoved++;
        field.board[c] = 0;
        field.links[c] = 0;
        field.goods[c] = 0;
      }
      cutLinks(field, keep, UP);
      field.boardRev++;
    }

    K.colsOf = colsOf;
    K.collides = collides;
    K.random = random;
    K.randomInt = randomInt;
    K.shuffle = shuffle;
    K.solidRowCount = solidRowCount;
    K.topRow = topRow;
    K.fullRows = fullRows;
    K.removeRows = removeRows;
    K.insertRow = insertRow;
    K.sweep = sweep;
  }

  var RowdyCore = globalThis.RowdyCore = globalThis.RowdyCore || {};
  RowdyCore.board = add;
})();
