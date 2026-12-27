/* The pieces: seven plain shapes of four cells and five pieces of odd furniture.
 * The ids 1..12 are stable: the board keeps them as colours and the drawings follow them. */
(function () {
  'use strict';

  function piece(id, name, shape) { return { id: id, name: name, shape: shape, plain: id <= 7 }; }

  var LIST = [
    piece(1, 'BAR', ['....', 'XXXX', '....', '....']),
    piece(2, 'SQUARE', ['XX', 'XX']),
    piece(3, 'STEP', ['.X.', 'XXX', '...']),
    piece(4, 'CORNER_J', ['X..', 'XXX', '...']),
    piece(5, 'CORNER_L', ['..X', 'XXX', '...']),
    piece(6, 'ZIG_S', ['.XX', 'XX.', '...']),
    piece(7, 'ZIG_Z', ['XX.', '.XX', '...']),
    piece(8, 'MAT', ['...', 'XXX', '...']),
    piece(9, 'SHELF', ['X.', 'XX']),
    piece(10, 'BATH', ['X.X', 'XXX', '...']),
    piece(11, 'SOFA', ['XX.', 'XXX', '...']),
    piece(12, 'BROOM', ['X...', 'XXXX', '....', '....'])
  ];

  // The board and the pieces of the game. The rules work for any set shaped like this one.
  var GAME = {
    w: 9, h: 21, // the top 4 rows are hidden, 17 show
    pieces: LIST,
    shapes: LIST.map(function (p) { return p.shape; }),
    bags: {
      all: LIST.map(function (p) { return p.id; }),
      plain: LIST.filter(function (p) { return p.plain; }).map(function (p) { return p.id; })
    },
    awkward: [] // never the very first piece
  };

  // Turn offsets (x, up), tried in order. The last one lets the bar stand up from the floor.
  var KICKS = [[0, 0], [-1, 0], [1, 0], [0, -1], [-1, -1], [1, -1], [0, 1], [-1, 1], [1, 1], [-2, 0], [2, 0], [0, 2]];

  function add(K) {
    // ROTATIONS[type-1][rot] = [[dx,dy],...]. Cell i is the same physical cell in every rotation.
    var ROTATIONS = K.game.shapes.map(function (rows) {
      var size = rows.length, base = [];
      rows.forEach(function (row, y) {
        for (var x = 0; x < size; x++) if (row[x] === 'X') base.push([x, y]);
      });
      var all = [base];
      for (var r = 1; r < 4; r++) all.push(all[r - 1].map(function (c) { return [size - 1 - c[1], c[0]]; }));
      return all;
    });

    // The face sits on the best-connected cell (first one on a tie).
    K.FACE_CELL = ROTATIONS.map(function (all) {
      var cells = all[0], best = 0, bestCount = -1;
      cells.forEach(function (a, i) {
        var n = 0;
        cells.forEach(function (b) { if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1) n++; });
        if (n > bestCount) { bestCount = n; best = i; }
      });
      return best;
    });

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
