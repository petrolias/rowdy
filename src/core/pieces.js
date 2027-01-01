/* The pieces: what src/blocks/blocks.json lists (seven plain shapes of four cells and five pieces of odd furniture).
 * The id is the position of the key there, from 1: the board keeps it as the colour and the drawings follow it. */
(function () {
  'use strict';

  var BLOCKS = globalThis.RowdyBlocks || require('../blocks/blocks.json');
  var KEYS = Object.keys(BLOCKS);
  var LIST = KEYS.map(function (key, i) {
    var shape = BLOCKS[key].shape.map(function (row) { return row.replace('E', 'X'); });
    return { id: i + 1, name: key.toUpperCase(), shape: shape };
  });

  // The board and the pieces of the game. The rules work for any set shaped like this one.
  var GAME = {
    w: 9, h: 21, // the top 4 rows are hidden, 17 show
    pieces: LIST,
    keys: KEYS, // the names balance.json uses in its block sets
    shapes: KEYS.map(function (key) { return BLOCKS[key].shape; }), // 'E' marks the cell of the face
    awkward: [] // never the very first piece
  };

  // Turn offsets (x, up), tried in order. The last one lets the bar stand up from the floor.
  var KICKS = [[0, 0], [-1, 0], [1, 0], [0, -1], [-1, -1], [1, -1], [0, 1], [-1, 1], [1, 1], [-2, 0], [2, 0], [0, 2]];

  function add(K) {
    // ROTATIONS[type-1][rot] = [[dx,dy],...]. Cell i is the same physical cell in every rotation.
    var ROTATIONS = [], SIZE = [];
    K.FACE_CELL = [];

    // the shape of a board code: its turns, its size and the cell of its face ('E'; without one, the best-connected cell)
    K.define = function (code, rows) {
      var size = rows.length, base = [], marked = -1;
      rows.forEach(function (row, y) {
        for (var x = 0; x < size; x++) {
          if (row[x] === 'E') marked = base.length;
          if (row[x] === 'X' || row[x] === 'E') base.push([x, y]);
        }
      });
      var all = [base];
      for (var r = 1; r < 4; r++) all.push(all[r - 1].map(function (c) { return [size - 1 - c[1], c[0]]; }));
      if (marked < 0) {
        var bestCount = -1;
        base.forEach(function (a, i) {
          var n = 0;
          base.forEach(function (b) { if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1) n++; });
          if (n > bestCount) { bestCount = n; marked = i; }
        });
      }
      ROTATIONS[code - 1] = all;
      SIZE[code - 1] = size;
      K.FACE_CELL[code - 1] = marked;
    };
    K.game.shapes.forEach(function (rows, i) { K.define(i + 1, rows); });
    K.sizeOf = function (code) { return SIZE[code - 1]; };

    K.KICKS = KICKS;
    K.cellsRef = function (type, rot) { return ROTATIONS[type - 1][((rot % 4) + 4) % 4]; };
    K.cellsOf = function (type, rot) { return K.cellsRef(type, rot).map(function (c) { return [c[0], c[1]]; }); };
    K.bottomRow = function (type, rot, y) {
      var cells = K.cellsRef(type, rot), low = 0;
      for (var i = 0; i < cells.length; i++) if (cells[i][1] > low) low = cells[i][1];
      return y + low;
    };
  }

  var RowdyCore = globalThis.RowdyCore = globalThis.RowdyCore || {};
  RowdyCore.GAME = GAME;
  RowdyCore.pieces = add;
})();
