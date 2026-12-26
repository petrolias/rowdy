/* Rowdy bot: the computer in the other window. It only presses the same buttons a person has.
 * think(match, p, brain) is called once a tick, before the engine's step, and returns {held, pressed}.
 * brain is a plain object the caller keeps; start with { level: 'normal' }. */
(function () {
  'use strict';

  var root = typeof globalThis !== 'undefined' ? globalThis : window;
  // All times are in ticks (60 a second), as [shortest, longest]; every piece draws its own.
  // look: before the first move. press: between two presses. check: a last look before letting go.
  // wobble: how far off its judgement may be. slip: chance to go one column too far and come back.
  // miss: chance to drop it one column off. slam: chance to slam, else it holds Down.
  // notice: how long it takes to see trouble. next: also thinks about the piece after this one.
  var LEVELS = {
    easy: { look: [30, 62], press: [13, 22], check: [14, 34], wobble: 6, slip: 0.16, miss: 0.06, slam: 0.1, dream: 0.12, notice: 110, next: false, hold: false, greed: 0 },
    normal: { look: [15, 34], press: [8, 13], check: [7, 18], wobble: 2.4, slip: 0.07, miss: 0.012, slam: 0.55, dream: 0.05, notice: 55, next: false, hold: true, greed: 0 },
    hard: { look: [8, 19], press: [5, 9], check: [3, 9], wobble: 0.7, slip: 0.025, miss: 0, slam: 0.85, dream: 0.015, notice: 26, next: true, hold: true, greed: 2 },
    expert: { look: [3, 8], press: [3, 5], check: [1, 4], wobble: 0, slip: 0, miss: 0, slam: 1, dream: 0, notice: 10, next: true, hold: true, greed: 3 }
  };

  // cheap noise that repeats for the same match, so a round can be replayed
  function noise(a, b, c) {
    var t = Math.imul(a ^ (b * 374761393), 668265263) ^ Math.imul(c + 1, 1274126177);
    t = Math.imul(t ^ (t >>> 13), 1103515245);
    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  }

  // the board after a piece lands, with its full rows gone
  function land(E, board, cells, x, y) {
    var W = E.W, b = board.slice(), rows = 0, i, cx, cy;
    for (i = 0; i < cells.length; i++) b[(y + cells[i][1]) * W + x + cells[i][0]] = 1;
    for (cy = E.H - 1; cy >= 0; cy--) {
      var n = 0;
      for (cx = 0; cx < W; cx++) if (b[cy * W + cx] !== 0 && b[cy * W + cx] !== 10) n++;
      if (n === W) { rows++; b.splice(cy * W, W); for (i = 0; i < W; i++) b.unshift(0); cy++; }
    }
    return { board: b, rows: rows };
  }

  // how good the pile looks: low, flat, no covered gaps
  function judge(E, b) {
    var W = E.W, H = E.H, tall = 0, sum = 0, gaps = 0, rough = 0, last = -1;
    for (var cx = 0; cx < W; cx++) {
      var top = 0;
      while (top < H && b[top * W + cx] === 0) top++;
      for (var cy = top + 1; cy < H; cy++) if (b[cy * W + cx] === 0) gaps++;
      var h = H - top;
      sum += h;
      tall = Math.max(tall, h);
      if (last >= 0) rough += Math.abs(h - last);
      last = h;
    }
    return -sum * 0.51 - gaps * 5 - rough * 1.8 - (tall > H - E.HIDDEN - 4 ? tall * 3 : 0);
  }

  function height(E, b) {
    for (var i = 0; i < b.length; i++) if (b[i] !== 0) return E.H - Math.floor(i / E.W);
    return 0;
  }

  // every spot a piece can be dropped into from row y0
  function spots(E, board, type, y0) {
    var free = function (cells, x, y) {
      for (var i = 0; i < cells.length; i++) {
        var cx = x + cells[i][0], cy = y + cells[i][1];
        if (cx < 0 || cx >= E.W || cy >= E.H || (cy >= 0 && board[cy * E.W + cx] !== 0)) return false;
      }
      return true;
    };
    var list = [];
    for (var rot = 0; rot < 4; rot++) {
      var cells = E.cellsOf(type, rot);
      for (var x = -3; x < E.W; x++) {
        var y = y0;
        if (!free(cells, x, y)) continue;
        while (free(cells, x, y + 1)) y++;
        list.push({ rot: rot, x: x, y: y, cells: cells });
      }
    }
    return list;
  }

  // the best spot, and how close the second best came (a close call takes a person longer)
  function choose(E, match, p, level, wobble) {
    var me = match.players[p], piece = me.piece;
    var pay = function (rows) { return rows * 7.6 + (rows > 1 ? (rows - 1) * (rows - 1) * level.greed : 0); };
    var list = spots(E, me.board, piece.type, piece.y);
    list.forEach(function (s) {
      var after = land(E, me.board, s.cells, s.x, s.y);
      s.board = after.board;
      s.paid = pay(after.rows);
      s.score = s.paid + judge(E, after.board) - Math.min(s.rot, 4 - s.rot) * 0.1 + wobble * noise(match.seed + p, me.stats.pieces, s.rot * 32 + s.x);
    });
    list.sort(function (a, b) { return b.score - a.score; });
    if (level.next && me.next.length) {
      list = list.slice(0, 7);
      list.forEach(function (s) {
        var best = -999;
        spots(E, s.board, me.next[0], 0).forEach(function (t) {
          var after = land(E, s.board, t.cells, t.x, t.y);
          best = Math.max(best, pay(after.rows) + judge(E, after.board));
        });
        s.score = s.paid + best;
      });
      list.sort(function (a, b) { return b.score - a.score; });
    }
    if (!list.length) return null;
    return { rot: list[0].rot, x: list[0].x, close: list.length > 1 && list[0].score - list[1].score < 1.5 };
  }

  // is this the moment for the item it holds?
  function wantsItem(E, match, me, p, level) {
    var kind = me.pocket[0], tall = height(E, me.board);
    if (!kind) return false;
    if (kind === E.GOODS.TNT) return !me.piece.tnt && tall >= (level.next ? 8 : 10);
    return me.queue.length > 0 || !!me.prankNext || !!me.prank || !!(match.bomb && match.bomb.live && match.bomb.holder === p);
  }

  function think(match, p, brain) {
    var E = root.RowdyEngine, A = E.ACTION, me = match.players[p], out = { held: 0, pressed: 0 };
    var level = LEVELS[brain.level] || LEVELS.normal;
    if (!me || !me.alive || !me.piece) { brain.piece = -1; return out; }
    var piece = me.piece, n = me.stats.pieces;
    var luck = function (salt) { return noise(match.seed + p * 7919, n, salt); };
    var span = function (range, salt) { return Math.round((range[0] + (range[1] - range[0]) * luck(salt)) * brain.mood); };

    if (brain.piece !== n || brain.rev !== me.boardRev || brain.seed !== match.seed) {
      var fresh = brain.piece !== n || brain.seed !== match.seed, tall = height(E, me.board);
      brain.piece = n; brain.rev = me.boardRev; brain.seed = match.seed;
      // a tall pile makes everybody but the best hurry and misjudge
      var scared = tall > E.H - E.HIDDEN - 6 && level.wobble > 0;
      brain.mood = scared ? 0.75 : 1;
      brain.goal = choose(E, match, p, level, level.wobble * (scared ? 1.4 : 1) + (me.prank && me.prank.id === 'fog' ? level.wobble : 0));
      brain.tries = 0;
      brain.step = 0;
      brain.sure = false;
      brain.slide = brain.again = 0;
      brain.down = false;
      if (fresh) {
        brain.wait = span(level.look, 901);
        if (brain.goal && brain.goal.close) brain.wait = Math.round(brain.wait * 1.35);
        if (n < 2) brain.wait += level.look[0];                       // finding its feet
        if (luck(902) < level.dream) brain.wait += 30 + Math.round(40 * luck(903)); // looking out of the window
        brain.turnFirst = luck(904) < 0.6;
        brain.over = luck(905) < level.slip ? 1 : 0;
        if (brain.goal && luck(906) < level.miss) brain.goal.x += luck(907) < 0.5 ? -1 : 1;
        brain.slams = luck(908) < level.slam;
      }
    }

    // trouble is seen after a moment, not at once
    brain.alarm = wantsItem(E, match, me, p, level) ? (brain.alarm || 0) + 1 : 0;
    if (brain.alarm > level.notice) { brain.alarm = -60; out.pressed = A.USE; return out; }
    // left and right swapped: the first presses go wrong, then it catches on
    var flipped = !!(me.prank && me.prank.id === 'flip');
    brain.dizzy = flipped ? (brain.dizzy || 0) + 1 : 0;
    var side = function (right) { return right !== (flipped && brain.dizzy > level.notice) ? A.RIGHT : A.LEFT; };

    // Down stays held until the piece has landed
    if (brain.down) { out.held = A.SOFT; return out; }

    var goal = brain.goal;
    if (!goal) { out.pressed = A.SLAM; return out; }
    // a long way to go: keep the key down and let go on arrival
    if (brain.slide) {
      var there = brain.slide > 0 ? piece.x >= goal.x : piece.x <= goal.x;
      if (!there && brain.slid++ < 40 && brain.slidFor === n) { out.held = side(brain.slide > 0); return out; }
      brain.slide = 0;
      brain.wait = span(level.press, 40 + brain.step++);
      return out;
    }
    if (--brain.wait > 0) return out;
    brain.wait = span(level.press, 10 + brain.step++);

    var turn = (goal.rot - piece.rot + 4) % 4, way = goal.x - piece.x;
    if (++brain.tries > 22) { out.pressed = A.SLAM; return out; } // stuck: let it go
    if (turn && (brain.turnFirst || !way)) { out.pressed = turn === 3 ? A.TURNL : A.TURN; return out; }
    if (way) {
      out.pressed = side(way > 0);
      if (level.hold && Math.abs(way) > 2) {
        out.held = out.pressed;
        brain.slide = way > 0 ? 1 : -1;
        brain.slid = 0;
        brain.slidFor = n;
      } else if (Math.abs(way) === 1 && brain.over) { // one too many, and back again
        brain.over = 0;
        brain.wait = 1 + (level.press[0] >> 1);
        brain.again = out.pressed;
      }
      return out;
    }
    if (brain.again) { out.pressed = brain.again; brain.again = 0; brain.wait = level.press[1] + 4; return out; }
    if (turn) { out.pressed = turn === 3 ? A.TURNL : A.TURN; return out; }
    if (!brain.sure) { brain.sure = true; brain.wait = span(level.check, 950); return out; }
    if (brain.slams) { out.pressed = A.SLAM; return out; }
    brain.down = true;
    out.pressed = out.held = A.SOFT;
    return out;
  }

  var RowdyBot = { think: think, LEVELS: ['easy', 'normal', 'hard', 'expert'] };
  root.RowdyBot = RowdyBot;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyBot;
})();
